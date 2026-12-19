"""One-time design migration helper. Produces real JSX; never used at runtime.

The original directory is strictly read-only. Runtime behavior lives in React hooks,
components and Redux, rather than in the original imperative prototype script.
"""
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString, Comment, Tag
import json
import re
import hashlib
import urllib.request
from copy import deepcopy

HERE = Path(__file__).resolve().parents[1]
ROOT = Path(r'C:\Users\Muhammad Aamir\Desktop\FYP\stitch_research_companion_web_platform')
MANIFEST = json.loads((HERE/'tools/screen-manifest.json').read_text())
PAGES = {x['name']:x for x in MANIFEST}
ROUTES = {x['source'].split('/')[0]:x['route'] for x in MANIFEST}
DEFAULTS = {'areaId':'artificial-intelligence','researcherId':'umar-khan','publicationId':'pub-1042','universityId':'hamdard'}
ALIASES = {'dashboard':'/dashboard','research-areas':'/research-areas','area-details':'/research-areas/artificial-intelligence','scholars':'/researchers','scholar-profiles':'/researchers','publications':'/publications','universities':'/universities','influential-scholars':'/rankings/researchers','influential-universities':'/rankings/universities','research-analytics':'/analytics','trending-areas':'/trends','recommendations':'/recommendations','favourites':'/favourites','my-research-interests':'/interests','my-profile':'/profile','admin-login':'/admin/login','scholar-login':'/login','scholar-signup':'/register','manage-scholars':'/admin/researchers','manage-publications':'/admin/publications','manage-universities':'/admin/universities','manage-research-areas':'/admin/research-areas','google-scholar-data-acquisition':'/admin/acquisition','dataset-import':'/admin/import','data-quality-review':'/admin/quality','publication-area-assignment':'/admin/assignments','analytics-recommendation-management':'/admin/processing','public-portal':'/'}
def write(path, text):
 p=HERE/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(text,encoding='utf-8')
def slug(text):
 return re.sub(r'[^a-z0-9]+','-',text.lower()).strip('-')
def text(node):
 return node.get_text(' ',strip=True) if isinstance(node,Tag) else str(node)
def js(value):return json.dumps(value,ensure_ascii=False)
def soup(name):return BeautifulSoup((ROOT/PAGES[name]['source']).read_text(encoding='utf-8'),'html.parser')
def resolve(path):
 for key,route in ROUTES.items():
  if key in path:
   for param,default in DEFAULTS.items():route=route.replace(':'+param,default)
   return route
 return None

# Extract the central, internally consistent sample catalog from current public cards.
scholar_names=['Prof. Dr. Umar Shahbaz Khan','Dr. Muhammad Sajid Qureshi','Takreem Haider','Dr Mansoor Ahmed Khan']
scholar_ids=['umar-khan','sajid-qureshi','takreem-haider','mansoor-khan']
uni_names=['Hamdard University','Riphah International University','National University of Sciences and Technology (NUST)','Air University']
uni_ids=['hamdard','riphah','nust','air']
area_defs=[('Artificial Intelligence','psychology'),('Business & Management','business_center'),('Cyber Security','security'),('Data Science','monitoring'),('Education & Pedagogy','school'),('Engineering','engineering'),('Environmental Sciences','eco'),('Medicine & Healthcare','medical_services'),('Robotics','smart_toy'),('Social Sciences','groups'),('Computer Vision','visibility'),('Software Engineering','code')]
area_alias={'ai':'artificial-intelligence','medicine-healthcare':'medicine-healthcare','business-management':'business-management','cyber-security':'cyber-security'}
area_ids=[slug(n) for n,_ in area_defs]
scholar_areas=[['artificial-intelligence','robotics','engineering','medicine-healthcare','computer-vision'],['data-science','software-engineering','education-pedagogy'],['artificial-intelligence','data-science','cyber-security'],['engineering','cyber-security','robotics']]
researchers=[]
for i,(name,record_id) in enumerate(zip(scholar_names,scholar_ids)):
 researchers.append(dict(id=record_id,name=name,initials=['UK','SQ','TH','MK'][i],universityId=uni_ids[i],universityName=uni_names[i],publications=[145,3,17,13][i],citations=[2375,30,235,221][i],hIndex=[28,3,8,7][i],areaIds=scholar_areas[i],areaNames=[n for n,_ in area_defs if slug(n) in scholar_areas[i]],status=['Expert','Novice','Senior','Senior'][i],sourceUrl=None))
universities=[dict(id=uni_ids[i],name=n,researcherId=scholar_ids[i],researcherName=scholar_names[i],scholars=1,publications=researchers[i]['publications'],citations=researchers[i]['citations'],hIndex=researchers[i]['hIndex'],areaIds=scholar_areas[i],city=['Karachi','Islamabad','Islamabad','Islamabad'][i],country='Pakistan',sourceUrl=None) for i,n in enumerate(uni_names)]
areas=[]
area_soup=soup('explore_research_areas')
for name,icon in area_defs:
 heading=next((h for h in area_soup.select('h3') if text(h)==name),None)
 desc=text(heading.find_next('p')) if heading else f'Explore {name.lower()} and related academic scholarship.'
 areas.append(dict(id=slug(name),name=name,icon=icon,description=desc,scholars=sum(slug(name) in r['areaIds'] for r in researchers),publications=0,velocity=None,keywords=[name]))
pub_soup=soup('publication_search')
publications=[]
for i,article in enumerate(pub_soup.select('main article')):
 h=article.find('h3')
 if not h:continue
 full=text(article)
 year=re.search(r'Year\s+(20\d\d)',full)
 citations=re.search(r'(\d+) citations',full)
 venue=article.find('span',attrs={'title':True})
 rid=[0,0,2,3][min(i,3)]
 publications.append(dict(id=['pub-1042','pub-0894','pub-0315','pub-0118'][min(i,3)],title=text(h),name=text(h),year=int(year[1]) if year else None,citations=int(citations[1]) if citations else None,venue=venue['title'] if venue else None,researcherId=scholar_ids[rid],researcherName=scholar_names[rid],universityId=uni_ids[rid],universityName=uni_names[rid],areaId=None,abstract=None,sourceUrl=None))
for name,records in [('researchers',researchers),('universities',universities),('researchAreas',areas),('publications',publications)]:
 write(f'src/data/mock/{name}.js',f'// Illustrative sample records from the supplied designs; not verified academic data.\nexport const {name} = '+json.dumps(records,indent=2,ensure_ascii=False)+';\n')
write('src/data/mock/dashboard.js','export const dashboard = { demo: true, sourceCoverage: { universities: 4, researchers: 4, publications: 178, researchAreas: 10 }, yearlyTimeline: [], rankings: [], recommendations: [] };\n')
write('src/data/mock/users.js',"export const demoUsers = [{ role: 'scholar', email: 'scholar@example.test' }, { role: 'admin', email: 'admin@example.test' }];\n// Forms accept valid demo values. Passwords are never persisted or transmitted.\n")
write('src/constants/screenManifest.js','export const screenManifest = '+json.dumps(MANIFEST,indent=2)+';\n')

# Tailwind v4 CSS tokens are derived from the actual exported Tailwind configuration.
config=soup('landing_page').find('script',id='tailwind-config').get_text().split('=',1)[1].strip().rstrip(';')
config=re.sub(r'([{,]\s*)([A-Za-z_][\w-]*)\s*:',r'\1"\2":',config)
theme=json.loads(config)['theme']['extend']
css=['@import "tailwindcss";','@theme {']
for key,value in theme['colors'].items():css.append(f'  --color-{key}: {value};')
for key,value in theme['spacing'].items():css.append(f'  --spacing-{key}: {value};')
for key,value in theme['fontFamily'].items():css.append(f'  --font-{key}: "Inter Variable", Inter, sans-serif;')
for key,value in theme['fontSize'].items():
 css+=[f'  --text-{key}: {value[0]};',f'  --text-{key}--line-height: {value[1]["lineHeight"]};',f'  --text-{key}--letter-spacing: {value[1]["letterSpacing"]};',f'  --text-{key}--font-weight: {value[1]["fontWeight"]};']
css+=['}','']
write('src/styles/tokens.css','\n'.join(css))
write('src/styles/landing.css',(ROOT/'research_companion_landing_page/landing-interactions.css').read_text())
write('src/styles/feedback.css',(ROOT/'shared/research-companion.css').read_text().split('.rc-collapsed')[0])

# The only remote app asset in the supplied exports is the logo, shared by 4 pages.
url=soup('landing_page').find('img')['src']
logo=HERE/'public/assets/research-companion-logo.png';logo.parent.mkdir(parents=True,exist_ok=True)
asset_status=''
if not logo.exists():
 try:
  request=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
  with urllib.request.urlopen(request,timeout=15) as response:blob=response.read()
  if not blob.startswith(b'\x89PNG'):raise ValueError('Response was not a PNG')
  logo.write_bytes(blob);asset_status='Original exported logo downloaded and bundled locally.'
 except Exception as error:asset_status=f'Original exported logo unavailable ({type(error).__name__}); use local book-mark favicon as a semantic fallback.'
else:asset_status='Original exported logo is bundled locally.'
write('docs/assets.md','# Asset provenance\n\n'+asset_status+'\n\nThe logo URL is recorded in source-inspection.json. The 64 screen PNGs remain references in the original directory and are not rendered as application pages. Fonts and icons are npm-bundled Inter Variable and Material Symbols Outlined. No runtime CDN requests are required.\n')
LOGO='/assets/research-companion-logo.png' if logo.exists() else '/favicon.svg'

ATTR={'class':'className','for':'htmlFor','tabindex':'tabIndex','readonly':'readOnly','maxlength':'maxLength','minlength':'minLength','autocomplete':'autoComplete','autofocus':'autoFocus','colspan':'colSpan','rowspan':'rowSpan','viewbox':'viewBox','preserveaspectratio':'preserveAspectRatio','stroke-width':'strokeWidth','stroke-linecap':'strokeLinecap','stroke-linejoin':'strokeLinejoin','stroke-dasharray':'strokeDasharray','stroke-dashoffset':'strokeDashoffset','fill-rule':'fillRule','clip-rule':'clipRule','stop-color':'stopColor','stop-opacity':'stopOpacity','fill-opacity':'fillOpacity','stroke-opacity':'strokeOpacity','gradientunits':'gradientUnits','gradienttransform':'gradientTransform','xlink:href':'xlinkHref','xmlns:xlink':'xmlnsXlink','contenteditable':'contentEditable','spellcheck':'spellCheck','font-size':'fontSize','font-weight':'fontWeight','font-family':'fontFamily','text-anchor':'textAnchor','dominant-baseline':'dominantBaseline','marker-end':'markerEnd'}
TAGS={'lineargradient':'linearGradient','radialgradient':'radialGradient','clippath':'clipPath','foreignobject':'foreignObject'}
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr','Icon','CatalogCollection','InterestPicker','FavouritesCollection','ManagementTable','DatasetWorkflow','AcquisitionWorkflow','ComparisonPanel','AnalyticsCharts'}

class Converter:
 def __init__(self, screen, card_type=None):
  self.screen=screen;self.page=PAGES[screen];self.card_type=card_type;self.overrides={};self.parts=[];self.serial=0;self.field_count=0
  self.allowed_tabs=set()
 def style(self,value):
  pairs={}
  for item in value.split(';'):
   if ':' not in item:continue
   key,val=item.split(':',1);key=key.strip();val=val.strip()
   if not key:continue
   key=key if key.startswith('--') else re.sub(r'-([a-z])',lambda m:m[1].upper(),key)
   pairs[key]=val
  return js(pairs)
 def nearest_record(self,node):
  p=node
  for _ in range(9):
   if p is None:break
   t=text(p)
   for kind,records in [('researchers',researchers),('universities',universities),('researchAreas',areas),('publications',publications)]:
    matches=[r for r in records if (r.get('title') or r['name']) in t]
    if len(matches)==1 and (p.name in ['article','tr'] or 'rounded-xl' in p.get('class',[]) or p.get('data-id')):return kind,matches[0]['id']
   p=p.parent
  if 'publication' in self.screen:return 'publications','pub-1042'
  if 'university' in self.screen:return 'universities','hamdard'
  if 'area' in self.screen:return 'researchAreas','artificial-intelligence'
  return 'researchers','umar-khan'
 def infer_link(self,node):
  href=node.get('href','');label=text(node).lower();path=node.get('data-path')
  if path in ALIASES:return ALIASES[path]
  if resolve(href):return resolve(href)
  if href.startswith('#') and len(href)>1:return href
  if href.startswith(('https://','mailto:')):return href
  rules=[('admin portal','/admin/login'),('admin login','/admin/login'),('back to home','/'),('back to website','/'),('create account','/register'),('sign up','/register'),('log in','/login'),('forgot password',None),('back to research areas','/research-areas'),('back to publications','/publications'),('back to scholars','/researchers'),('back to universities','/universities'),('browse scholars','/researchers'),('view scholars','/researchers'),('all scholars','/researchers'),('discover scholars','/researchers'),('all publications','/publications'),('browse publications','/publications'),('view publications','/publications'),('explore research areas','/research-areas'),('manage interests','/interests'),('my research interests','/interests'),('recommendations','/recommendations'),('full analytics','/analytics'),('research analytics','/analytics'),('research trends','/trends'),('rankings','/rankings/universities'),('favourites','/favourites'),('my profile','/profile'),('import dataset','/admin/import'),('manage scholars','/admin/researchers'),('manage publications','/admin/publications'),('manage universities','/admin/universities'),('manage research areas','/admin/research-areas')]
  for term,dest in rules:
   if term in label:return dest
  kind,record_id=self.nearest_record(node)
  if 'view university' in label:return '/universities/'+(record_id if kind=='universities' else 'hamdard')
  if 'view profile' in label:return '/researchers/'+(record_id if kind=='researchers' else 'umar-khan')
  if label in ['details','view details'] or 'view details' in label:return '/publications/'+(record_id if kind=='publications' else 'pub-1042')
  if 'explore area' in label:return '/research-areas/'+(record_id if kind=='researchAreas' else 'artificial-intelligence')
  for records,base in [(researchers,'/researchers/'),(universities,'/universities/'),(areas,'/research-areas/')]:
   match=next((r for r in records if text(node)==r['name']),None)
   if match:return base+match['id']
  return None
 def action(self,node):
  label=text(node);key=label.lower();ident=node.get('id','');handler=node.get('onclick','');kind,rid=self.nearest_record(node)
  if self.card_type:return None
  target=node.get('data-target') or node.get('data-tab-target') or node.get('data-switch-to')
  if target:return f'page.setTab({js(target)})'
  if 'switchTab' in handler or 'switchTableTab' in handler:
   found=re.findall(r"'([^']+)'",handler)
   if found:
    target=found[-1]
    if self.screen=='my_favourites':target='tab-'+target+'-content'
    if self.screen=='research_analytics':target='tab-panel-'+target
    return f'page.setTab({js(target)})'
  if 'visibility' in key or node.get('data-for'):
   field=node.get('data-for')
   if not field:
    inp=node.parent.find('input')
    field=inp.get('id') if inp else 'password'
   return f'page.togglePassword({js(field)})'
  if key=='logout' or node.get('data-path')=='logout':return 'page.act("logout")'
  if 'bookmark' in key or key in ['favorite','favorite_border'] or 'favourite' in key and ('add to' in key or 'remove' in key):return f'page.favourite({js(kind if kind in ["researchers","publications"] else "researchers")}, {js(rid)})'
  if 'toggleInterest' in handler or 'removeSavedInterest' in handler:
   m=re.search(r"\('([^']+)'",handler);aid=area_alias.get(m[1],m[1]) if m else 'artificial-intelligence';return f'page.toggleInterest({js(aid)})'
  if 'to interests' in key or 'my interests' in key and ('added' in key or 'add' in key):return f'page.toggleInterest({js(rid if kind=="researchAreas" else "artificial-intelligence")})'
  if 'skip for now' in key:return 'page.go("/dashboard")'
  if 'save interests' in key:return 'page.act("save-interests")'
  if key in ['visibility','visibility_off']:return 'page.togglePassword("password")'
  if 'log in' in key and self.screen=='scholar_login' or 'sign in to admin' in key or 'create account' in key and self.screen=='scholar_signup':return 'page.act("authenticate")'
  if re.search(r'grid_view|view_list|view_agenda',key):return 'page.setView("list")' if 'list' in key or 'agenda' in key else 'page.setView("grid")'
  if 'setFilter' in handler:
   m=re.search(r"'([^']+)'",handler);return f'page.setField("selected", {js(m[1])})'
  if 'reset' in key or 'clear all' in key or 'clear filters' in key or 'clear search' in key or 'cancelchanges' in handler.lower():return 'page.reset()'
  if 'close'==key or 'understood'==key or 'dismiss' in key or 'keep current' in key or 'cancel'==key or 'classList.add' in handler or '.close()' in handler:return 'page.closeDialog()'
  if any(term in handler for term in ['openDrawer','populateDrawer','classList.remove','classList.toggle','showModal','triggerSafeguardModal','selectAuditRecord']):
   m=re.search(r"getElementById\('([^']+)'",handler)
   if m:return f'page.openDialog({js(m[1])})'
   return f'page.act("edit", {{ type: {js(kind)}, id: {js(rid)} }})'
  if any(term in key for term in ['save changes','save feed','update password','save verified','save research area','confirm assignment','save publication','save institution']):return f'page.act("save", {{ label: {js(label)} }})'
  if 'add scholar' in key or 'add publication' in key or 'add university' in key or 'add research area' in key or ident=='openNewDrawerBtn':return f'page.act("create", {{ type: {js({"manage_scholars":"researchers","manage_publications":"publications","manage_universities":"universities","manage_research_areas":"researchAreas"}.get(self.screen,kind))} }})'
  if 'delete' in key:return f'page.act("delete", {{ type: {js(kind)}, id: {js(rid)} }})'
  if key.isdigit() or key in ['chevron_left','chevron_right','next','previous','chevron_left previous','next chevron_right']:return f'page.paginate({js(key)})'
  if re.search(r'\bsearch\b|\bapply\b',key):return 'page.act("search")'
  if 'compare' in key:return f'page.openDialog("comparison")'
  if 'line chart' in key or 'bar chart' in key:return f'page.setField("chartType", {js("bar" if "bar" in key else "line")})'
  if 'setScholarMetric' in handler or 'setUniMetric' in handler:
   metric=re.findall(r"'([^']+)'",handler)[0];return f'page.setField({js("scholarMetric" if "Scholar" in handler else "universityMetric")}, {js(metric)})'
  if self.screen=='scholar_profile_details' and key in ['overview','publications (145)','research areas (5)','research analytics']:
   return 'page.setTab('+js({'overview':'overview','publications (145)':'publications','research areas (5)':'areas','research analytics':'analytics'}[key])+')'
  dest=self.infer_link(node)
  if dest:return f'page.go({js(dest)})'
  if any(term in key for term in ['how ','methodology','guidelines','formula','why recommended','spec','algorithm','governance','trouble','forgot']):return f'page.act("explain", {{ label: {js(label)} }})'
  if any(term in key for term in ['original','source','doi','crossref']):return 'page.act("source")'
  if 'download' in key or 'export' in key:return 'page.act("export")'
  if 'selectCategory' in handler:
   m=re.findall(r"'([^']+)'",handler);return f'page.setField("entity", {js(m[0])})'
  return f'page.act("demo", {{ label: {js(label)} }})'
 def field_key(self,node):
  ident=node.get('id');placeholder=node.get('placeholder','').lower();typ=node.get('type','')
  if typ in ['text','search'] and any(w in placeholder for w in ['search','filter']):return 'q'
  if node.name=='select':
   options=text(node).lower()
   if any(w in options for w in ['name a','highest','most recent','sort by','oldest saved','university name']):return 'sort'
   if 'all research areas' in options or ident in ['select-area','discovery-area-select','discipline-select']:return 'area'
   if 'all universities' in options:return 'university'
   if 'all scholars' in options:return 'researcher'
   if ident=='select-limit':return 'limit'
   if options.startswith('10 20') or options.startswith('10 25'):return 'pageSize'
  if typ=='checkbox' and self.screen in ['scholar_search','publication_search']:
   label=text(node.parent)
   for record in universities:
    if record['name'] in label or record['id']=='nust' and ('NUST' in label or 'National University' in label):return 'university:'+record['id']
   for record in areas:
    if record['name'].lower() in label.lower():return 'area:'+record['id']
   for status in ['Novice','Senior','Expert']:
    if status in label:return 'status:'+status
  if typ=='number' and self.screen=='scholar_search':
   label=text(node.parent.parent)
   metric='hIndex' if 'H-index' in label else 'citations' if 'Citations' in label else 'publications'
   return metric+('Min' if 'min' in placeholder else 'Max')
  if ident:return ident
  self.field_count+=1;return 'field-'+str(self.field_count)
 def option_value(self,option,field):
  label=text(option)
  if field=='sort':
   k=label.lower()
   if 'z' in k and ('a' in k) and ('z-a' in k or 'z–a' in k or 'z–a' in k or 'z→a' in k):return 'name-desc'
   if 'recent' in k:return 'recent'
   if 'oldest' in k:return 'oldest'
   if 'h-index' in k:return 'h-index'
   if 'citation' in k:return 'citations'
   if 'pub' in k:return 'publications'
   return 'name'
  if field in ['area','university','researcher']:
   records={'area':areas,'university':universities,'researcher':researchers}[field]
   for record in records:
    if record['name'] in label:return record['id']
   aliases={'robotics & mechatronics':'robotics','cybersecurity':'cyber-security','signal processing':'engineering','distributed computing':'software-engineering','computer science & ai':'artificial-intelligence','biomedical engineering':'medicine-healthcare','clinical medicine':'medicine-healthcare','applied physics':'engineering','data science & analytics':'data-science'}
   return '' if label.lower().startswith(('all ','select ','choose ','-- select')) else aliases.get(label.lower(),slug(label))
  return option.get('value',label)
 def render(self,node,depth=0):
  if id(node) in self.overrides:return self.overrides[id(node)]
  if isinstance(node,Comment):return ''
  if isinstance(node,NavigableString):
   value=re.sub(r'\s+',' ',str(node))
   if not value.strip():return ''
   if self.card_type:
    rec={'researchers':researchers[0],'universities':universities[0],'researchAreas':areas[0],'publications':publications[0]}[self.card_type]
    bindings={rec.get('name'):'record.name',rec.get('title'):'record.title'}
    if self.card_type=='researchers':bindings.update({'UK':'record.initials','145':'record.publications','2,375':'formatNumber(record.citations)','28':'record.hIndex','Hamdard University':'record.universityName','Expert (50+ pubs)':'record.status','5 Research Areas':'`${record.areaIds.length} Research Areas`','Robotics & Mechatronics':'record.areaNames[0]','Biomedical Engineering':'record.areaNames[1]'})
    if self.card_type=='universities':bindings.update({'Prof. Dr. Umar Shahbaz Khan':'record.researcherName','145':'record.publications','2,375':'formatNumber(record.citations)','28':'record.hIndex'})
    if self.card_type=='researchAreas':bindings.update({areas[0]['description']:'record.description','2 active':'`${record.scholars} active`'})
    if self.card_type=='publications':bindings.update({'2023':'record.year ?? "Not available"','IEEE Transactions on Robotics':'record.venue ?? "Not available"','14 citations':'`${record.citations ?? "Unavailable"} citations`','Prof. Dr. Umar Shahbaz Khan (Linked Scholar)':'`${record.researcherName} (Linked Scholar)`'})
    if value.strip() in bindings:return '{'+bindings[value.strip()]+'}'
   detail={'scholar_profile_details':('researchers',researchers[0]),'university_profile_details':('universities',universities[0]),'publication_details':('publications',publications[0]),'research_area_details':('researchAreas',areas[0])}.get(self.screen)
   if detail:
    kind,base=detail
    bindings={base.get('name'):'page.entity?.name',base.get('title'):'page.entity?.title'}
    if kind=='publications':bindings['Publication Title from Database']='page.entity?.title'
    if kind=='researchers':bindings.update({'UK':'page.entity?.initials','Hamdard University':'page.entity?.universityName','145':'page.entity?.publications','2,375':'formatNumber(page.entity?.citations)','28':'page.entity?.hIndex','5 Associated Research Areas':'`${page.entity?.areaIds.length ?? 0} Associated Research Areas`'})
    if kind=='universities':bindings.update({'145':'page.entity?.publications','2,375':'formatNumber(page.entity?.citations)','28':'page.entity?.hIndex','Prof. Dr. Umar Shahbaz Khan':'page.entity?.researcherName'})
    if value.strip() in bindings:return '{'+bindings[value.strip()]+'}'
    return '{page.entityText('+js(value)+')}'
   return '{'+js(value)+'}'
  if not isinstance(node,Tag) or node.name in ['script','style','link','meta']:return ''
  tag=TAGS.get(node.name,node.name)
  attrs=[];classes=' '.join(node.get('class',[]));ident=node.get('id','');is_icon='material-symbols-outlined' in node.get('class',[])
  if is_icon:
   name=text(node)
   if self.card_type=='researchAreas' and name==areas[0]['icon']:attrs.append('name={record.icon}')
   else:attrs.append('name='+js(name))
   tag='Icon'
  # Original exported inline dialogs use React state instead of classList mutation.
  dialog_ids={'methodologyModal','methodology-modal','methodology-dialog','guidelines-modal','import-success-modal','workflow-dialog','analyticsInfoModal','governance-modal','safeguardModal','drawerPanel','editDrawer','edit-drawer-modal','breakdown-drawer'}
  is_dialog=ident in dialog_ids or node.name=='dialog'
  if is_dialog:
   classes=' '.join(c for c in classes.split() if c not in ['hidden','opacity-0','pointer-events-none','translate-x-full','fixed','inset-0','z-50','z-[100]'])
   if tag=='dialog':tag='div'
  tab_panel=ident in ['panel-personal','panel-security','panel-preferences','tab-overview','tab-scholars','tab-publications','tab-universities','tab-trends','tab-pubs','tab-unis','tab-scholars-content','tab-publications-content','tab-panel-scholars','tab-panel-universities','tab-panel-areas']
  if tab_panel:classes=' '.join(c for c in classes.split() if c!='hidden')
  field=self.field_key(node) if node.name in ['input','select','textarea'] else None
  password=node.get('type')=='password'
  if node.name=='a':
   destination=self.infer_link(node)
   if destination:
    if self.card_type:
     if '/researchers/' in destination and self.card_type=='researchers':destination='EXPR:/researchers/'
     if '/universities/' in destination and self.card_type=='universities':destination='EXPR:/universities/'
     if '/publications/' in destination and self.card_type=='publications':destination='EXPR:/publications/'
     if '/research-areas/' in destination and self.card_type=='researchAreas':destination='EXPR:/research-areas/'
    if destination.startswith('EXPR:'):tag='Link';attrs.append('to={'+js(destination[5:])+' + record.id}')
    elif destination.startswith('/') and not destination.startswith('//'):tag='Link';attrs.append('to='+js(destination))
    else:attrs.append('href='+js(destination))
   else:tag='button';attrs.append('type="button"')
  for key,val in node.attrs.items():
   if key.startswith('on') or key in ['data-active-classes','data-path','href','style','class','selected','checked','value','hidden','open']:continue
   if key=='type' and (tag=='button' or password):continue
   if key=='target' and tag in ['Link','button']:continue
   if key=='src' and node.name=='img':val=LOGO
   if key=='aria-hidden' and is_icon:continue
   if key=='title' and self.card_type=='publications' and val==publications[0].get('venue'):attrs.append('title={record.venue || "Not available"}');continue
   key=ATTR.get(key,key)
   if isinstance(val,list):val=' '.join(val)
   if val=='' and key in ['required','disabled','multiple','readOnly','autoFocus']:attrs.append(key)
   else:attrs.append(key+'='+js(val))
  if classes:attrs.append('className='+js(classes))
  if node.has_attr('hidden') and not is_dialog:attrs.append('hidden')
  if node.get('style'):attrs.append('style={'+self.style(node['style'])+'}')
  if password:attrs.append('type={page.visiblePasswords['+js(field)+'] ? "text" : "password"}')
  if tab_panel:attrs.append('hidden={page.tab !== '+js(ident)+'}')
  if node.name in ['input','select','textarea']:
   if node.name=='input' and node.get('type')=='file':attrs.append('onChange={page.selectFile}')
   elif node.get('type') in ['checkbox','radio']:
    attrs.append('checked={Boolean(page.values['+js(field)+'])}')
    attrs.append('onChange={event => page.setField('+js(field)+', event.target.checked)}')
   else:
    default=node.get('value','')
    if node.name=='select':
     opts=node.find_all('option');chosen=next((x for x in opts if x.has_attr('selected')),opts[0] if opts else None)
     default=self.option_value(chosen,field) if chosen else ''
     for opt in opts:opt['value']=self.option_value(opt,field)
    if field=='fullName':default='Research Scholar'
    attrs.append('value={page.values['+js(field)+'] ?? '+js(default)+'}')
    attrs.append('onChange={event => page.setField('+js(field)+', event.target.value)}')
   if not node.get('aria-label') and not node.get('id'):attrs.append('aria-label='+js(node.get('placeholder') or field.replace('-',' ').title()))
   attrs.append('name='+js(field))
  if node.name=='option':attrs.append('value='+js(node.get('value',text(node))))
  if node.name=='form':attrs.append('onSubmit={event => { event.preventDefault(); page.submit(); }}')
  if tag=='button':
   if node.name=='button':attrs.append('type="button"')
   if self.card_type:
    key=text(node).lower()
    if 'bookmark' in key or 'favourite' in key:attrs.append('onClick={() => page.favourite('+js(self.card_type)+', record.id)}');attrs.append('aria-pressed={page.isFavourite('+js(self.card_type)+', record.id)}')
    elif 'interests' in key:attrs.append('onClick={() => page.toggleInterest(record.id)}');attrs.append('aria-pressed={page.interests.includes(record.id)}')
    elif 'explore area' in key:attrs.append('onClick={() => page.go("/research-areas/" + record.id)}')
    elif 'view profile' in key:attrs.append('onClick={() => page.go("/researchers/" + record.id)}')
    elif self.infer_link(node):
     dest=self.infer_link(node)
     if self.card_type=='publications' and '/publications/' in dest:attrs.append('onClick={() => page.go("/publications/" + record.id)}')
     else:attrs.append('onClick={() => page.go('+js(dest)+')}')
    else:attrs.append('onClick={() => page.act("source")}')
   else:
    action=self.action(node)
    if action:attrs.append('onClick={() => '+action+'}')
    if action and action.startswith('page.setTab('):
     target=action[len('page.setTab('):-1]
     attrs.append('aria-pressed={page.tab === '+target+'}')
     attrs.append('data-page-tab="true"')
   if not node.get('aria-label') and not re.search('[A-Za-z]{2}',re.sub(r'\b[a-z]+_[a-z_]+\b','',text(node))):attrs.append('aria-label='+js(node.get('title') or text(node).replace('_',' ')))
  children='' if is_icon else '\n'.join(filter(None,(self.render(child,depth+1) for child in node.children)))
  if self.card_type=='researchAreas' and tag=='button' and 'Interests' in text(node):children='<Icon name={page.interests.includes(record.id) ? "check_circle" : "add"} className="text-[16px]" />{page.interests.includes(record.id) ? "Added to Interests" : "Add to Interests"}'
  rendered='<'+tag+(' '+' '.join(attrs) if attrs else '')+(' />' if tag in VOID else '>\n'+children+'\n</'+tag+'>')
  if is_dialog:rendered='<SourceDialog id='+js(ident or 'dialog')+' title='+js(text(node.find(['h2','h3'])) if node.find(['h2','h3']) else 'Research Companion')+'>\n'+rendered+'\n</SourceDialog>'
  if node.name=='table':rendered='<div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable data table">'+rendered+'</div>'
  return rendered
 def module(self,name,markup):
  imports=[]
  candidates={'Icon':'../../../components/common/Icon','SourceDialog':'../../../components/ui/SourceDialog','Link':'react-router-dom','CatalogCollection':'../../../components/cards/CatalogCollection','InterestPicker':'../../../components/forms/InterestPicker','FavouritesCollection':'../../../pages/Favourites/components/FavouritesCollection','ManagementTable':'../../../components/tables/ManagementTable','DatasetWorkflow':'../../../pages/Admin/components/DatasetWorkflow','AcquisitionWorkflow':'../../../pages/Admin/components/AcquisitionWorkflow','ComparisonPanel':'../../../pages/Rankings/components/ComparisonPanel','AnalyticsCharts':'../../../components/charts/AnalyticsCharts','FeaturesCarousel':'../../../pages/Home/components/FeaturesCarousel','ResearchTicker':'../../../pages/Home/components/ResearchTicker','RelatedRecords':'../../../components/cards/RelatedRecords','AssignmentWorkbench':'../../../pages/Admin/components/AssignmentWorkbench','AssignmentTable':'../../../pages/Admin/components/AssignmentTable'}
  for symbol,path in candidates.items():
   if re.search(r'<'+symbol+r'\b',markup):imports.append(('import { Link }' if symbol=='Link' else f'import {symbol}')+f' from {js(path)};')
  if 'page.' in markup:imports.append('import { usePage } from "../../../hooks/PageContext";')
  if 'formatNumber(' in markup:imports.append('import { formatNumber } from "../../../utils/format";')
  return '\n'.join(imports)+f'\n\nexport default function {name}('+('{ record }' if self.card_type else '')+') {\n'+('const page = usePage();\n' if 'page.' in markup else '')+'return (\n'+markup+'\n);\n}\n'

def card_node(screen):
 s=soup(screen)
 if screen=='publication_search':return s.select_one('main article')
 if screen=='explore_research_areas':return s.select_one('#researchCardsGrid > div')
 if screen=='universities_directory':return s.select_one('#universities-grid > div')
 h=s.select_one('main h3');p=h
 while p and not ('rounded-xl' in p.get('class',[]) and len(p.select('h3'))==1):p=p.parent
 return p

for screen,kind,component in [('scholar_search','researchers','ResearcherCard'),('publication_search','publications','PublicationCard'),('universities_directory','universities','UniversityCard'),('explore_research_areas','researchAreas','ResearchAreaCard')]:
 c=Converter(screen,kind);markup=c.render(card_node(screen));module=c.module(component,markup).replace('../../../','../../')
 write(f'src/components/cards/{component}.jsx',module)

# Public navbar/footer retain the actual landing markup; shared dashboard chrome is hand-authored.
for node_name,component in [('header','Navbar'),('footer','PublicFooter')]:
 c=Converter('landing_page');node=soup('landing_page').find(node_name)
 if node:write(f'src/components/common/{component}.jsx',c.module(component,c.render(node)).replace('../../../','../../'))

for item in MANIFEST:
 name=item['name'];s=soup(name);c=Converter(name);main=s.find('main')
 # Replace copied entity grids with data-driven reusable cards.
 if name in ['scholar_search','publication_search','universities_directory','explore_research_areas']:
  kind={'scholar_search':'researchers','publication_search':'publications','universities_directory':'universities','explore_research_areas':'researchAreas'}[name]
  if name=='scholar_search':grid=card_node(name).parent
  elif name=='publication_search':grid=s.select_one('main article').parent
  else:grid=s.select_one('#'+('universities-grid' if kind=='universities' else 'researchCardsGrid'))
  # card_node creates another soup; select a card in this tree for scholar search.
  if name=='scholar_search':
   heading=next(h for h in s.select('main h3') if text(h)==scholar_names[0]);card=heading
   while not ('rounded-xl' in card.get('class',[]) and len(card.select('h3'))==1):card=card.parent
   grid=card.parent
  c.overrides[id(grid)]='<CatalogCollection type='+js(kind)+' className='+js(' '.join(grid.get('class',[])))+' />'
 if name=='my_favourites':
  for ident,kind in [('tab-scholars-content','researchers'),('tab-publications-content','publications')]:
   node=s.find(id=ident)
   if node:c.overrides[id(node)]='<div hidden={page.tab !== '+js(ident)+'}><FavouritesCollection type='+js(kind)+' /></div>'
 if name in ['my_research_interests','research_interest_onboarding']:
  for ident,selected in [('all-areas-grid',False),('cards-container',False),('saved-cards-container',True)]:
   node=s.find(id=ident)
   if node:c.overrides[id(node)]='<InterestPicker savedOnly={'+str(selected).lower()+'} />'
  for ident in ['selection-chips-row','chips-container']:
   node=s.find(id=ident)
   if node:c.overrides[id(node)]='<InterestPicker chipsOnly />'
 if name in ['manage_scholars','manage_publications','manage_universities','manage_research_areas']:
  kind={'manage_scholars':'researchers','manage_publications':'publications','manage_universities':'universities','manage_research_areas':'researchAreas'}[name]
  table=main.find('table')
  if table:c.overrides[id(table)]='<ManagementTable type='+js(kind)+' />'
 if name=='dataset_import_and_validation':
  # Preserve the full export as reference sections and replace ingestion with an actual CSV workflow.
  target=main.find('h2',string=re.compile('2\\. CSV'))
  if target:
   section=target.find_parent('section') or target.parent.parent
   c.overrides[id(section)]='<DatasetWorkflow />'
 if name=='google_scholar_data_acquisition':
  form=s.find(id='acquisition-form')
  if form:c.overrides[id(form)]='<AcquisitionWorkflow />'
 if name=='research_analytics':
  for ident,kind,field in [('uni-bar-hamdard','universities','universityMetric'),('sch-bar-umar','researchers','scholarMetric')]:
   bars=s.find(id=ident)
   if bars:c.overrides[id(bars.parent.parent.parent)]='<AnalyticsCharts type='+js(kind)+' metric={{ pubs: "publications", cites: "citations", h: "hIndex", scholars: "scholars" }[page.values.'+field+'] || "publications"} />'
 if name=='publication_research_area_review':
  table=main.find('table')
  if table:c.overrides[id(table)]='<AssignmentTable />'
  target=s.find(id='drawer-paper-title')
  if target:
   parent=target.parent.parent
   c.overrides[id(parent)]='<AssignmentWorkbench />'
 if name in ['scholar_profile_details','university_profile_details','research_area_details']:
  tables=main.find_all('table')
  table=tables[-1] if name=='scholar_profile_details' and tables else main.find('table')
  if table:c.overrides[id(table)]='<RelatedRecords type='+js('researchers' if name=='research_area_details' else 'publications')+' />'
 if name in ['influential_scholars','influential_universities']:
  heading=main.find(['h2','h3'],string=re.compile('Compare'))
  if heading:
   section=heading.find_parent('section') or heading.parent.parent
   c.overrides[id(section)]='<ComparisonPanel type='+js('universities' if 'universities' in name else 'researchers')+' />'
 if name=='landing_page':
  for selector,component in [('.rc-features','FeaturesCarousel'),('.rc-headlines','ResearchTicker')]:
   node=s.select_one(selector)
   if node:c.overrides[id(node)]=f'<{component} />'
 # Split sizeable sections into feature-owned components while retaining all wrappers/order.
 candidates=[]
 def gather(node):
  if not isinstance(node,Tag) or node.name in ['script','style'] or id(node) in c.overrides:return
  children=[x for x in node.children if isinstance(x,Tag) and x.name not in ['script','style']]
  if node is not main and node.name in ['section','article'] and len(str(node))>1800:candidates.append(node);return
  if len(children)>=3 and node is not main:
   for child in children:
    if len(str(child))>3000 and child.name not in ['table','form'] and id(child) not in c.overrides:
     candidates.append(child)
   if any(child in candidates for child in children):return
  for child in children:gather(child)
 gather(main)
 used=set()
 for index,node in enumerate(candidates):
  heading=node.find(['h1','h2','h3']);label=text(heading) if heading else f'Section {index+1}'
  component=''.join(w.title() for w in re.findall('[A-Za-z0-9]+',label)[:7])+'Section'
  if not component or component[0].isdigit():component='Content'+component
  if component in used:component+=str(index+1)
  used.add(component)
  markup=c.render(node)
  write(f'src/pages/{item["feature"]}/components/{item["component"]}{component}.jsx',c.module(component,markup))
  c.overrides[id(node)]=f'<{component} />'
  c.parts.append((component,f'./components/{item["component"]}{component}'))
 markup=c.render(main)
 imports=[]
 # Page-level imports are one directory shallower than feature components.
 module=c.module(item['component'],markup).replace('../../../','../../')
 for component,path in c.parts:imports.append(f'import {component} from {js(path)};')
 module='\n'.join(imports)+'\n'+module
 write(f'src/pages/{item["feature"]}/{item["component"]}.jsx',module)
 # Source embedded styles are scoped so variants do not leak into other screens.
 styles=[]
 for style in s.select('style'):
  val=style.get_text()
  if '@layer base' in val:continue
  val=re.sub(r'\bbody\b',f'.screen-{name}',val)
  val=re.sub(r'\bhtml\b',':root',val)
  if val.strip():styles.append(f'.screen-{name} {{\n{val}\n}}')
 write(f'src/styles/screens/{name}.css','\n'.join(styles))

features=soup('landing_page').select('.rc-features__track > div')
feature_data=[]
destinations=['/research-areas','/researchers','/publications','/analytics','/universities','/recommendations']
for i,card in enumerate(features):feature_data.append(dict(title=text(card.find('h3')),description=text(card.find('p')),icon=text(card.select_one('.material-symbols-outlined')),label=text(card.find('a').find('span')),to=destinations[i]))
write('src/pages/Home/components/features.js','export const features = '+json.dumps(feature_data,indent=2)+';\n')
write('src/styles/screens.css','\n'.join(f'@import "./screens/{x["name"]}.css";' for x in MANIFEST)+'\n')
print(f'Converted {len(MANIFEST)} screens into feature-owned JSX, extracted cards, theme tokens, and centralized catalog data.')
