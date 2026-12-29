"""Configured and Stored Universities; positions are never database IDs."""
import re
import csv
import os
from pathlib import Path
import unicodedata
from dataclasses import dataclass


@dataclass(frozen=True)
class University:
    position: int
    name: str
    short: str
    city: str
    website: str
    aliases: tuple
    domains: tuple
    country: str = "Pakistan"

    def metadata(self):
        return dict(hei_name=self.name, short_name=self.short, city=self.city,
                    country=self.country, website_url=self.website, target_university="1")


CATALOG_LABEL = "Configured and Stored Universities"
UNIVERSITIES = (
    University(1, "National University of Sciences and Technology", "NUST", "Islamabad", "https://nust.edu.pk", ("NUST", "NUST Islamabad", "National University of Science and Technology", "National University of Sciences & Technology", "National University of Science & Technology"), ("nust.edu.pk",)),
    University(2, "COMSATS University Islamabad", "COMSATS", "Islamabad", "https://comsats.edu.pk", ("COMSATS", "COMSATS University", "COMSATS Institute of Information Technology", "CIIT", "CUI", "COMSATS Islamabad", "COMSATS Lahore Campus", "COMSATS Abbottabad Campus"), ("comsats.edu.pk",)),
    University(3, "University of Engineering and Technology, Lahore", "UET Lahore", "Lahore", "https://uet.edu.pk", ("UET Lahore", "UET, Lahore", "University of Engineering and Technology Lahore", "University of Engineering & Technology Lahore", "UET"), ("uet.edu.pk",)),
    University(4, "University of the Punjab", "PU", "Lahore", "https://pu.edu.pk", ("University of Punjab", "Punjab University", "Punjab University Lahore", "PU Lahore", "PUCIT", "Punjab University College of Information Technology", "FCIT", "Faculty of Computing and Information Technology"), ("pu.edu.pk",)),
    University(5, "Lahore University of Management Sciences", "LUMS", "Lahore", "https://lums.edu.pk", ("LUMS", "LUMS Lahore"), ("lums.edu.pk",)),
    University(6, "Quaid-i-Azam University", "QAU", "Islamabad", "https://qau.edu.pk", ("QAU", "Quaid-e-Azam University", "Quaid i Azam University", "Quaid e Azam University", "QAU Islamabad", "Quaid-i-Azam University Islamabad"), ("qau.edu.pk",)),
    University(7, "Bahria University", "BU", "Islamabad", "https://bahria.edu.pk", ("Bahria University Islamabad", "Bahria University Islamabad Pakistan", "Bahria University Karachi", "Bahria University Lahore", "BU Islamabad"), ("bahria.edu.pk",)),
    University(8, "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology", "GIKI", "Topi", "https://giki.edu.pk", ("GIKI", "GIK Institute", "GIK", "Ghulam Ishaq Khan Institute", "Ghulam Ishaq Khan (GIK), Institute of Engineering Sciences and Technology", "Ghulam Ishaq Khan Institute of Engineering Sciences & Technology"), ("giki.edu.pk",)),
    University(9, "The University of Lahore", "UOL", "Lahore", "https://uol.edu.pk", ("University of Lahore", "UOL", "UOL Lahore", "The University of Lahore, Pakistan", "University of Lahore Pakistan"), ("uol.edu.pk",)),
    University(10, "Air University", "AU", "Islamabad", "https://au.edu.pk", ("Air University Pakistan", "Air University Islamabad", "Air University Multan", "Air University Aerospace and Aviation Campus", "AU Islamabad", "AU"), ("au.edu.pk",)),
    University(11, "Riphah International University", "RIU", "Islamabad", "https://riphah.edu.pk", ("Riphah", "Riphah University", "Riphah International", "Riphah Islamabad", "Riphah Rawalpindi", "Riphah Lahore", "Riphah International University Islamabad", "Riphah International University Lahore", "RIU", "RIU Islamabad", "RIU Lahore"), ("riphah.edu.pk",)),
)

# Evidence only: these domains never make a removed institution eligible.
NON_TARGET_DOMAINS = {"nu.edu.pk": "FAST-NUCES", "itu.edu.pk": "ITU", "pieas.edu.pk": "PIEAS",
                      "neduet.edu.pk": "NED", "iba.edu.pk": "IBA Karachi", "uaf.edu.pk": "UAF",
                      "aku.edu": "AKU", "uok.edu.pk": "UOK", "uvas.edu.pk": "UVAS", "uhs.edu.pk": "UHS"}


def normalize_affiliation(value):
    value = unicodedata.normalize("NFKC", value or "").casefold().replace("&", " and ")
    return " ".join(re.sub(r"[^\w]+", " ", value).split())


# Existing local HEIs extend the configured targets. Preserve their stored
# name/country so the registry reuses existing HEI IDs.
def active_universities():
    result = list(UNIVERSITIES)
    path = Path(os.environ.get("RC_OUTPUT_DIR", str(Path(__file__).resolve().parent.parent / "output"))) / "csv" / "heis.csv"
    extras = {
        "cust": (("CUST", "Capital University of Science & Technology"), ("cust.edu.pk",)),
        "fast": (("FAST-NUCES", "NUCES", "National University of Computer and Emerging Sciences"), ("nu.edu.pk",)),
        "szabist": (("SZABIST", "SZABIST Islamabad", "Shaheed Zulfikar Ali Bhutto Institute of Science and Technology"), ("szabist.edu.pk",)),
        "hu": (("Hamdard University Islamabad", "Hamdard University Karachi"), ("hamdard.edu.pk",)),
    }
    if not path.is_file():
        return tuple(result)
    with path.open(encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            name = (row.get("hei_name") or "").strip()
            short = (row.get("short_name") or "").strip()
            if not name:
                continue
            key = normalize_affiliation(name)
            existing = next((i for i,u in enumerate(result)
                             if key == normalize_affiliation(u.name)), None)
            if existing is not None:
                u = result[existing]
                result[existing] = University(u.position, name, u.short,
                    row.get("city") or u.city, row.get("website_url") or u.website,
                    u.aliases, u.domains, row.get("country") or "")
                continue
            aliases, domains = extras.get(short.casefold(), ((), ()))
            if short and len(short) >= 4:
                aliases = (*aliases, short)
            result.append(University(len(result)+1, name, short,
                row.get("city") or "", row.get("website_url") or "",
                tuple(aliases), tuple(domains), row.get("country") or ""))
    return tuple(result)


@dataclass
class UniversityMatch:
    status: str
    raw: str
    candidates: tuple = ()
    university: University = None
    keyword: str = ""
    method: str = ""


TITLES = {"OUTSIDE_TARGET": "University Outside Target List", "MISSING": "University Affiliation Not Found",
          "AMBIGUOUS": "Ambiguous University Affiliation", "CONFLICT": "Conflicting University Information",
          "AFFILIATION_CHANGED": "University Affiliation Changed — Review Required"}
MESSAGES = {
    "OUTSIDE_TARGET": "This researcher's affiliation does not match any configured or stored university. The scholar has not been added to the dataset.",
    "MISSING": "No university affiliation could be reliably identified on this Google Scholar profile.",
    "AMBIGUOUS": "Multiple universities match this researcher's affiliation. A unique university could not be determined.",
    "CONFLICT": "The affiliation text and verified institutional domain identify different universities. No university was assigned.",
    "AFFILIATION_CHANGED": "The current university differs from the stored institution. Existing records were preserved for manual review.",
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
    domain = (verified_email_domain or "").strip().lower().rstrip(".")
    catalog = active_universities()
    domain_matches = [u for u in catalog if any(domain == d or domain.endswith("." + d) for d in u.domains)]
    matches = []
    for university in catalog:
        # ITU's explicit name contains another university's name as a suffix.
        # Remove only that complete phrase when looking for independent PU evidence.
        search_text = (text.replace("information technology university of the punjab", " ")
                       if university.short == "PU" else text)
        hits = [alias for alias in (university.name, *university.aliases)
                if f" {normalize_affiliation(alias)} " in f" {search_text} "]
        # Weak acronyms/constituent-unit names need independent context.
        strong = [h for h in hits if normalize_affiliation(h) not in
                  {"au", "uol", "riu", "uet", "cust", "fast", "szabist", "fcit", "faculty of computing and information technology"}]
        contextual = (university in domain_matches or bool(strong))
        if university.short in ("AU", "UOL", "RIU", "UET Lahore"):
            context = {"AU": r"\b(?:islamabad|multan)\b", "UOL": r"\b(?:lahore|pakistan|faculty of information technology|department of computer science)\b",
                       "RIU": r"\b(?:islamabad|rawalpindi|lahore)\b", "UET Lahore": r"\blahore\b"}
            contextual = contextual or bool(re.search(context[university.short], text))
        hits = [h for h in hits if h in strong or contextual]
        excluded = ((university.short == "UET Lahore" and re.search(r"\b(?:taxila|peshawar)\b", text)) or
                    (university.short == "UOL" and re.search(r"\b(?:london|lincoln|leicester)\b", text)) or
                    (university.short == "IBA Karachi" and re.search(r"\bsukkur\b", text)) or
                    (university.short == "ITU" and re.search(r"\b(?:istanbul|copenhagen|international telecommunication union)\b", text)))
        if excluded:
            if university in domain_matches or hits:
                return UniversityMatch("CONFLICT", raw, (university.name, "Explicit non-target institution/city"))
            continue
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
    removed_domains = [name for d, name in NON_TARGET_DOMAINS.items() if (domain == d or domain.endswith("." + d)) and not domain_matches]
    if removed_domains:
        return UniversityMatch("CONFLICT", raw, names + tuple(removed_domains))
    if domain_matches and university not in domain_matches:
        return UniversityMatch("CONFLICT", raw, names + tuple(u.name for u in domain_matches))
    method = "EXACT" if text == normalize_affiliation(university.name) else "ACRONYM" if len(keyword.split()) == 1 else "ALIAS"
    return UniversityMatch("MATCHED", raw, names, university, keyword, method + ("+VERIFIED_DOMAIN" if domain_matches else ""))


def verified_domain(header):
    verification = header.get("verification_text") or ""
    domain = header.get("verified_email_domain")
    if not domain:
        found = re.search(r"Verified email at\s+([a-z0-9.-]+\.[a-z]{2,})", verification, re.I)
        domain = found.group(1) if found else ""
    return domain or ""


def require_university(header, google_id=""):
    result = resolve_university(header.get("affiliation_text"), verified_domain(header))
    if result.status != "MATCHED":
        raise UniversityEligibilityError(result, header, google_id)
    return result
