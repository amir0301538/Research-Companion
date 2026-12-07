from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Developers_Profiles V2.docx"
LOGO = ROOT / "AAA Nexus Technologies Logo.png"
OUT = ROOT / "output" / "pdf"

MEMBERS = [
    {
        "name": "Syed Agha Shah Hussain",
        "slug": "syed-agha-shah-hussain",
        "role": "Team Leader & Developer",
        "photo": "word/media/image1.png",
        "summary": "Leads the Final Year Project development team and is responsible for full-stack web application development and web application integration.",
        "responsibilities": ["Team leadership", "Full-stack web application development", "Web application integration"],
        "focus": ["Team Leadership", "Full-Stack Development", "System Integration"],
    },
    {
        "name": "Muhammad Aamir",
        "slug": "muhammad-aamir",
        "role": "Developer",
        "photo": "word/media/image2.png",
        "summary": "Designs, implements, and manages the project database and applies natural language processing techniques to textual research data.",
        "responsibilities": ["Database design and implementation", "Database management", "Natural language processing for research data"],
        "focus": ["Database Engineering", "Natural Language Processing", "Research Data"],
    },
    {
        "name": "Abdullah Ahmed",
        "slug": "abdullah-ahmed",
        "role": "Developer",
        "photo": "word/media/image3.png",
        "summary": "Collects required researcher and publication data, develops the mobile application, and connects the mobile experience with the backend system.",
        "responsibilities": ["Researcher and publication data scraping", "Mobile application development", "Mobile-to-backend integration"],
        "focus": ["Data Acquisition", "Mobile Development", "Backend Integration"],
    },
]


def font_name():
    candidates = [Path("C:/Windows/Fonts/arial.ttf"), Path("C:/Windows/Fonts/segoeui.ttf")]
    for candidate in candidates:
        if candidate.exists():
            pdfmetrics.registerFont(TTFont("ProfileSans", str(candidate)))
            return "ProfileSans"
    return "Helvetica"


def draw_wrapped(c, text, x, y, width, size=10, color="#8CA1BE", leading=15, bold=False):
    style = ParagraphStyle(
        "profile",
        fontName="Helvetica-Bold" if bold else FONT,
        fontSize=size,
        leading=leading,
        textColor=HexColor(color),
        alignment=TA_LEFT,
    )
    p = Paragraph(text, style)
    _, h = p.wrap(width, 200)
    p.drawOn(c, x, y - h)
    return y - h


def create_profile(member, photo_bytes):
    path = OUT / f"{member['slug']}-professional-profile.pdf"
    c = canvas.Canvas(str(path), pagesize=A4, pageCompression=1)
    width, height = A4
    navy = HexColor("#061126")
    panel = HexColor("#0C1C37")
    cyan = HexColor("#1FE6EF")
    white = HexColor("#F4F8FF")
    muted = HexColor("#91A6C3")

    c.setFillColor(navy)
    c.rect(0, 0, width, height, fill=1, stroke=0)
    c.setFillColor(HexColor("#0A234A"))
    c.circle(width - 40, height - 10, 180, fill=1, stroke=0)
    c.setFillColor(HexColor("#08346A"))
    c.circle(width - 20, height + 30, 105, fill=1, stroke=0)

    c.drawImage(str(LOGO), 40, height - 92, width=122, height=76, preserveAspectRatio=True, mask="auto")
    c.setFillColor(cyan)
    c.setFont("Helvetica-Bold", 7)
    c.drawRightString(width - 40, height - 48, "AAA NEXUS TECHNOLOGIES")
    c.setFillColor(muted)
    c.setFont(FONT, 6.5)
    c.drawRightString(width - 40, height - 61, "PUBLIC PROFESSIONAL PROFILE")

    photo_x, photo_y, photo_size = 40, height - 305, 142
    c.saveState()
    path_obj = c.beginPath()
    path_obj.roundRect(photo_x, photo_y, photo_size, photo_size, 18)
    c.clipPath(path_obj, stroke=0, fill=0)
    c.drawImage(ImageReader(BytesIO(photo_bytes)), photo_x, photo_y, width=photo_size, height=photo_size, preserveAspectRatio=True, anchor="c", mask="auto")
    c.restoreState()
    c.setStrokeColor(HexColor("#1D5F9C"))
    c.roundRect(photo_x, photo_y, photo_size, photo_size, 18, fill=0, stroke=1)

    text_x = 205
    c.setFillColor(cyan)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(text_x, height - 177, "CO-FOUNDER")
    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 22)
    c.drawString(text_x, height - 208, member["name"])
    c.setFillColor(muted)
    c.setFont(FONT, 10)
    c.drawString(text_x, height - 228, member["role"])
    c.setStrokeColor(cyan)
    c.setLineWidth(2)
    c.line(text_x, height - 246, width - 40, height - 246)

    box_y = height - 515
    c.setFillColor(panel)
    c.roundRect(40, box_y, width - 80, 170, 18, fill=1, stroke=0)
    c.setFillColor(cyan)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(60, box_y + 143, "PROFESSIONAL FOCUS")
    y = draw_wrapped(c, member["summary"], 60, box_y + 125, width - 120, size=11, color="#F4F8FF", leading=17)
    c.setFillColor(muted)
    c.setFont(FONT, 8)
    c.drawString(60, y - 22, "BS Computer Science - Riphah International University, Islamabad")

    left_x, right_x = 40, 318
    section_y = box_y - 48
    c.setFillColor(cyan)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(left_x, section_y, "VERIFIED RESPONSIBILITIES")
    c.drawString(right_x, section_y, "CORE WORKSTREAMS")
    y_left = section_y - 24
    for item in member["responsibilities"]:
        c.setFillColor(cyan)
        c.circle(left_x + 4, y_left + 3, 2, fill=1, stroke=0)
        y_left = draw_wrapped(c, item, left_x + 14, y_left + 9, 235, size=9, color="#C8D8EC", leading=13) - 11
    y_right = section_y - 26
    for item in member["focus"]:
        c.setFillColor(HexColor("#102B50"))
        c.roundRect(right_x, y_right - 9, 210, 25, 8, fill=1, stroke=0)
        c.setFillColor(white)
        c.setFont(FONT, 8.5)
        c.drawString(right_x + 11, y_right, item)
        y_right -= 36

    c.setStrokeColor(HexColor("#173052"))
    c.line(40, 65, width - 40, 65)
    c.setFillColor(muted)
    c.setFont(FONT, 6.8)
    c.drawString(40, 48, "Derived from the supplied team profile document. Phone numbers are intentionally omitted.")
    c.drawRightString(width - 40, 48, "Connecting Ideas. Engineering the Future.")
    c.save()
    return path


if __name__ == "__main__":
    FONT = font_name()
    OUT.mkdir(parents=True, exist_ok=True)
    with ZipFile(SOURCE) as archive:
        generated = [create_profile(member, archive.read(member["photo"])) for member in MEMBERS]
    print("\n".join(str(path) for path in generated))
