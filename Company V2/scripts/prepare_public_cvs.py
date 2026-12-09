"""Create sanitized viewing copies; never modify supplied originals."""
from pathlib import Path
import fitz

root = Path(__file__).resolve().parents[1]
out = root / 'output' / 'pdf'
for source, slug, removals in [
    ('aamir cv.pdf', 'muhammad-aamir', ['Date of birth: 01/04/2005', 'Place of birth: Rawalpindi, Pakistan', 'Nationality: Pakistani', 'Pakistan (Home)']),
    ('abdullah_ahmed_resume.pdf', 'abdullah-ahmed', ['03303111201', 'theabdullahahmed12@gmail.com', 'LinkedIn:Abdullah Ahmed']),
]:
    doc = fitz.open(root / source)
    for page in doc:
        for text in removals:
            for rect in page.search_for(text):
                page.add_redact_annot(rect, fill=(1, 1, 1))
        page.apply_redactions()
        for link in page.get_links():
            page.delete_link(link)
    doc.set_metadata({})
    target = out / f'{slug}-public-cv.pdf'
    doc.save(target, garbage=4, deflate=True)
    doc.close()
    check = fitz.open(target)
    text = ''.join(page.get_text() for page in check)
    assert all(value not in text for value in removals)
    review = root / 'tmp' / 'pdfs'
    review.mkdir(parents=True, exist_ok=True)
    for i, page in enumerate(check):
        page.get_pixmap(matrix=fitz.Matrix(1.3, 1.3)).save(review / f'{slug}-public-{i+1}.png')
    print(f'{slug}: {len(check)} page(s), {target.stat().st_size} bytes; sensitive text removed')
