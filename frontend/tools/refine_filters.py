from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
p=root/'src/pages/Researchers/components/ResearchersPageFilterScholarsSection.jsx'
s=p.read_text(encoding='utf-8')
metrics=iter(['hIndexMin','hIndexMax','citationsMin','citationsMax','publicationsMin','publicationsMax'])
def numeric(match):
 block=match[0]
 if 'type="number"' not in block:return block
 return re.sub('publications(?:Min|Max)',next(metrics),block)
s=re.sub(r'<input\b[\s\S]*?/>',numeric,s)
s=s.replace('{" 4 scholars found "}','{`${page.count("researchers")} scholars found`}')
p.write_text(s,encoding='utf-8')
p=root/'src/pages/Publications/components/PublicationsPagePublicationResultsSection.jsx'
s=p.read_text(encoding='utf-8')
for index,name in enumerate(['yearMin','yearMax','includeUnknownYear','citationsMin','citationsMax','includeUnknownCitations','venue'],1):s=s.replace(f'"field-{index}"',f'"{name}"')
s=s.replace('not-assigned-178','unassigned')
s=s.replace('<option value="unassigned">{"Not Assigned (178)"}</option>','<option value="unassigned">{"Not Assigned"}</option>{page.researchAreas.map(area => <option value={area.id} key={area.id}>{area.name}</option>)}')
s=s.replace('<strong className="font-semibold text-primary">{"178"}</strong>','<strong className="font-semibold text-primary">{page.count("publications")}</strong>')
p.write_text(s,encoding='utf-8')
for p in (root/'src/pages').rglob('*.jsx'):
 s=p.read_text(encoding='utf-8')
 def sort_option(match):
  block=match[0]
  return block.replace('value="name"','value="name-desc"') if re.search(r'Z\s*[-–→]\s*A',block) else block
 s=re.sub(r'<option value="name">[\s\S]*?</option>',sort_option,s)
 p.write_text(s,encoding='utf-8')
print('Connected separate metric inputs, range filters and sort directions.')
