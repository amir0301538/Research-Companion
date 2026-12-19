from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]

def replace_div(source,start,replacement):
 marker=source.index(start)
 depth=0
 for token in re.finditer(r'<div\b|</div>',source[marker:]):
  depth+=-1 if token[0].startswith('</') else 1
  if depth==0:return source[:marker]+replacement+source[marker+token.end():]
 raise ValueError('Unbalanced source div')

p=root/'src/pages/Admin/components/DatasetImportPageContent1ChooseRelationalTargetEntitySection.jsx'
s=p.read_text(encoding='utf-8')
if '<div id="category-cards"' in s:
 s=replace_div(s,'<div id="category-cards"','<RelationalTargetPicker />')
 s='import RelationalTargetPicker from "./RelationalTargetPicker";\n'+s
 s=s.replace('{"PUBLICATIONS"}','{page.values.entity || "PUBLICATIONS"}')
 s=s.replace('Select the specific Oracle table for this ingestion batch','Select a demo target entity for this local staging preview')
 p.write_text(s,encoding='utf-8')

for filename in ['PublicationDetailsPagePublicationTitleFromDatabaseSection.jsx','PublicationDetailsPagePublicationInformationSection.jsx']:
 p=root/'src/pages/Publications/components'/filename
 s=p.read_text(encoding='utf-8')
 fields=iter(['year','venue','citations'])
 # Only the first three occurrences are the bibliographic metadata fields.
 s=re.sub(r'\{page.entityText\("Not available"\)\}',lambda m:'{page.entity?.'+next(fields)+' ?? "Not available"}',s,count=3)
 if filename.endswith('PublicationInformationSection.jsx'):
  for old,new in [('{page.entityText(" 42 Publications ")}','{`${page.linkedResearcher?.publications ?? 0} Publications`}'),('{page.entityText(" 1,280 Citations ")}','{`${page.linkedResearcher?.citations ?? "Unavailable"} Citations`}'),('{page.entityText(" DR ")}','{page.linkedResearcher?.initials || "RS"}')]:s=s.replace(old,new)
 p.write_text(s,encoding='utf-8')

p=root/'src/pages/Researchers/components/ResearcherDetailsPageAcademicOverviewSection.jsx'
s=p.read_text(encoding='utf-8')
start='<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">'
if start in s and 'Area Slot #1' in s:
 s=replace_div(s,start,'<RelatedRecords type="researchAreas" />')
s=s.replace('{page.entityText(" 5 research-area associations are available. Research-area names will be loaded from the connected database. ")}','{`${page.entity?.areaIds.length ?? 0} research-area associations are included in this local sample.`}')
p.write_text(s,encoding='utf-8')
print('Connected relational targets and completed publication/detail metadata bindings.')
