from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
def replace_div(source,marker,replacement):
 start=source.index(marker);depth=0
 for token in re.finditer(r'<div\b|</div>',source[start:]):
  depth+=-1 if token[0].startswith('</') else 1
  if depth==0:return source[:start]+replacement+source[start+token.end():]
 raise ValueError('Unbalanced div')
def update(name,marker,replacement,component,import_path):
 p=root/name;s=p.read_text(encoding='utf-8')
 if marker not in s:return
 s=replace_div(s,marker,replacement)
 s=f'import {component} from "{import_path}";\n'+s
 s=s.replace('{"View all 4 scholars"}','{`View all ${page.count("researchers")} scholars`}')
 p.write_text(s,encoding='utf-8')

update('src/pages/Dashboard/components/DashboardPageDiscoverAcademicScholarsSection.jsx','<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">','<DashboardResearchers />','DashboardResearchers','./DashboardResearchers')
update('src/pages/Dashboard/components/DashboardPageWhatWouldYouLikeToExploreTodaySection.jsx','<div className="pt-space-md flex flex-wrap items-center gap-space-sm bg-surface-container-low/50 p-space-md rounded-lg">','<div className="pt-space-md flex flex-wrap items-center gap-space-sm bg-surface-container-low/50 p-space-md rounded-lg"><span className="text-label-sm text-outline uppercase">Your Research Interests:</span><InterestPicker chipsOnly /></div>','InterestPicker','../../../components/forms/InterestPicker')
update('src/pages/Profile/components/ProfilePageResearchInterestsTelemetrySection.jsx','<div id="activeInterestsWrapper"','<InterestPicker chipsOnly />','InterestPicker','../../../components/forms/InterestPicker')

p=root/'src/pages/Dashboard/components/DashboardPageMyResearchInterestsSection.jsx';s=p.read_text(encoding='utf-8')
marker='<div className="space-y-space-sm">'
if marker in s:
 s=replace_div(s,marker,'<SavedInterests />');s='import SavedInterests from "./SavedInterests";\n'+s;p.write_text(s,encoding='utf-8')

for folder in ['Recommendations','Rankings']:
 for p in (root/'src/pages'/folder).rglob('*.jsx'):
  s=p.read_text(encoding='utf-8');old=s
  s=re.sub(r'\{"((?:Recommended|Leading|Scholars in|Universities in)[^"]*)Artificial Intelligence"\}',lambda m:'{'+__import__('json').dumps(m[1])+' + (page.areaName(page.values.area || "artificial-intelligence") || "the selected research area")}',s)
  if s!=old and 'usePage' not in s:
   prefix='../../../' if p.parent.name=='components' else '../../'
   s=f'import {{ usePage }} from "{prefix}hooks/PageContext";\n'+s
   s=re.sub(r'(export default function \w+\(\) \{)',r'\1\nconst page = usePage();',s,count=1)
  p.write_text(s,encoding='utf-8')

# Replace the source's illustrative pagination with the real shared pagination.
for folder in ['Researchers','Publications','Universities','ResearchAreas']:
 for p in (root/'src/pages'/folder).rglob('*.jsx'):
  s=p.read_text(encoding='utf-8')
  for marker in ['{" Showing "}','{"Showing "}']:
   if marker not in s:continue
   at=s.index(marker);stack=[]
   for token in re.finditer(r'<div\b|</div>',s[:at]):
    if token[0]=='</div>':
     if stack:stack.pop()
    else:stack.append(token.start())
   for position in reversed(stack):
    depth=0;end=None
    for token in re.finditer(r'<div\b|</div>',s[position:]):
     depth+=-1 if token[0]=='</div>' else 1
     if depth==0:end=position+token.end();break
    if end:
     block=s[position:end]
     if 'page.paginate' in block and '<CatalogCollection' not in block and '<RelatedRecords' not in block:
      s=s[:position]+s[end:];break
  p.write_text(s,encoding='utf-8')
print('Connected dashboard data, saved interests, scoped headings and real pagination.')
