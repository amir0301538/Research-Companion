"""Project-selected HEC catalog. Ranks are configuration, never database IDs."""
import re
import unicodedata
from dataclasses import dataclass


@dataclass(frozen=True)
class University:
    rank: int
    name: str
    short: str
    city: str
    website: str
    aliases: tuple
    domains: tuple

    def metadata(self):
        return dict(hei_name=self.name, short_name=self.short, city=self.city,
                    country="Pakistan", website_url=self.website, target_university="1")


UNIVERSITIES = (
    University(1, "Quaid-e-Azam University, Islamabad", "QAU", "Islamabad", "https://www.qau.edu.pk/", ("Quaid-e-Azam University", "Quaid-i-Azam University", "Quaid e Azam University", "Quaid i Azam University", "QAU"), ("qau.edu.pk",)),
    University(2, "University of Agriculture, Faisalabad", "UAF", "Faisalabad", "http://www.uaf.edu.pk/", ("University of Agriculture Faisalabad", "Agriculture University Faisalabad", "UAF"), ("uaf.edu.pk",)),
    University(3, "University of the Punjab, Lahore", "PU", "Lahore", "http://www.pu.edu.pk/", ("University of the Punjab", "University of Punjab", "Punjab University", "Punjab University Lahore", "PU Lahore"), ("pu.edu.pk",)),
    University(4, "COMSATS Institute of Information Technology", "COMSATS", "", "https://www.comsats.edu.pk/", ("COMSATS", "COMSATS University", "COMSATS University Islamabad", "COMSATS Institute of Information Technology", "CIIT", "CUI"), ("comsats.edu.pk",)),
    University(5, "Aga Khan University", "AKU", "", "https://www.aku.edu/", ("Aga Khan University", "Aga Khan University Karachi", "AKU"), ("aku.edu",)),
    University(6, "National University of Science & Technology (NUST)", "NUST", "Islamabad", "http://www.nust.edu.pk/", ("NUST", "National University of Sciences and Technology", "National University of Science and Technology", "National University of Sciences & Technology", "National University of Science & Technology", "NUST Islamabad", "NUST Pakistan"), ("nust.edu.pk",)),
    University(7, "University of Karachi", "UOK", "Karachi", "http://www.uok.edu.pk/", ("University of Karachi", "Karachi University", "UOK"), ("uok.edu.pk",)),
    University(8, "Pakistan Institute of Engineering and Applied Sciences (PIEAS), Islamabad", "PIEAS", "Islamabad", "http://www.pieas.edu.pk/", ("PIEAS", "Pakistan Institute of Engineering and Applied Sciences", "Pakistan Institute of Engineering & Applied Sciences"), ("pieas.edu.pk",)),
    University(9, "University of Veterinary & Animal Sciences, Lahore", "UVAS", "Lahore", "http://www.uvas.edu.pk/", ("UVAS", "University of Veterinary and Animal Sciences", "University of Veterinary & Animal Sciences", "Veterinary University Lahore"), ("uvas.edu.pk",)),
    University(10, "University of Health Sciences, Lahore", "UHS", "Lahore", "http://www.uhs.edu.pk/", ("UHS", "University of Health Sciences", "University of Health Sciences Lahore"), ("uhs.edu.pk",)),
)


def normalize_affiliation(value):
    value = unicodedata.normalize("NFKC", value or "").casefold().replace("&", " and ")
    return " ".join(re.sub(r"[^\w]+", " ", value).split())


@dataclass
class UniversityMatch:
    status: str
    raw: str
    candidates: tuple = ()
    university: University = None
    keyword: str = ""
    method: str = ""


TITLES = {"OUTSIDE_TARGET": "University Outside Target List", "MISSING": "University Affiliation Not Found",
          "AMBIGUOUS": "Ambiguous University Affiliation", "CONFLICT": "Conflicting Affiliation Evidence"}
MESSAGES = {
    "OUTSIDE_TARGET": "The researcher's university does not match any university in the configured HEC Top 10 catalog. This scholar cannot be added to the target dataset.",
    "MISSING": "No university affiliation was available or could be reliably identified on this Google Scholar profile.",
    "AMBIGUOUS": "Multiple target universities match this researcher's affiliation. A unique university could not be determined.",
    "CONFLICT": "The affiliation text and verified institutional domain identify different universities. No university was assigned.",
}


class UniversityEligibilityError(ValueError):
    def __init__(self, match, header=None, google_id=""):
        self.match = match
        self.status = "UNIVERSITY_" + match.status
        self.title = TITLES[match.status]
        header = header or {}
        super().__init__(MESSAGES[match.status] + f"\nScholar: {header.get('scholar_name', '')}\nGoogle Scholar ID: {google_id}\nOriginal affiliation: {match.raw}\nReason: {match.status}\nCandidates: {', '.join(match.candidates)}")


def resolve_university(affiliation_text, verified_email_domain=None):
    raw = affiliation_text or ""
    text = normalize_affiliation(raw)
    matches = []
    for university in UNIVERSITIES:
        hits = [alias for alias in (university.name, *university.aliases)
                if f" {normalize_affiliation(alias)} " in f" {text} "]
        if hits:
            matches.append((university, max(hits, key=lambda s: len(normalize_affiliation(s)))))
    names = tuple(u.name for u, _ in matches)
    if not text:
        return UniversityMatch("MISSING", raw)
    if len(matches) > 1:
        return UniversityMatch("AMBIGUOUS", raw, names)
    if not matches:
        return UniversityMatch("OUTSIDE_TARGET", raw)
    university, keyword = matches[0]
    domain = (verified_email_domain or "").strip().lower().rstrip(".")
    domain_matches = [u for u in UNIVERSITIES if any(domain == d or domain.endswith("." + d) for d in u.domains)]
    if domain_matches and university not in domain_matches:
        return UniversityMatch("CONFLICT", raw, names + tuple(u.name for u in domain_matches))
    method = "EXACT" if text == normalize_affiliation(university.name) else "ACRONYM" if len(keyword.split()) == 1 else "ALIAS"
    return UniversityMatch("MATCHED", raw, names, university, keyword, method + ("+VERIFIED_DOMAIN" if domain_matches else ""))


def require_university(header, google_id=""):
    verification = header.get("verification_text") or ""
    domain = header.get("verified_email_domain")
    if not domain:
        found = re.search(r"Verified email at\s+([a-z0-9.-]+\.[a-z]{2,})", verification, re.I)
        domain = found.group(1) if found else ""
    result = resolve_university(header.get("affiliation_text"), domain)
    if result.status != "MATCHED":
        raise UniversityEligibilityError(result, header, google_id)
    return result
