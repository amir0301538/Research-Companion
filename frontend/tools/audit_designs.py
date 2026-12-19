"""Read-only audit of the supplied Stitch exports. Run from the frontend folder."""
from pathlib import Path
from bs4 import BeautifulSoup
import hashlib
import json
import re

ROOT = Path(r'C:\Users\Muhammad Aamir\Desktop\FYP\stitch_research_companion_web_platform')
DEST = Path(__file__).resolve().parents[1]
SCREENS = [
 ('landing_page','Home','HomePage','/','Main'),
 ('scholar_login','Auth','LoginPage','/login','Auth'),
 ('scholar_signup','Auth','RegisterPage','/register','Auth'),
 ('research_interest_onboarding','Auth','OnboardingPage','/onboarding','Auth'),
 ('research_dashboard','Dashboard','DashboardPage','/dashboard','Dashboard'),
 ('explore_research_areas','ResearchAreas','ResearchAreasPage','/research-areas','Dashboard'),
 ('research_area_details','ResearchAreas','ResearchAreaDetailsPage','/research-areas/:areaId','Dashboard'),
 ('scholar_search','Researchers','ResearchersPage','/researchers','Dashboard'),
 ('scholar_profile_details','Researchers','ResearcherDetailsPage','/researchers/:researcherId','Dashboard'),
 ('publication_search','Publications','PublicationsPage','/publications','Dashboard'),
 ('publication_details','Publications','PublicationDetailsPage','/publications/:publicationId','Dashboard'),
 ('universities_directory','Universities','UniversitiesPage','/universities','Dashboard'),
 ('university_profile_details','Universities','UniversityDetailsPage','/universities/:universityId','Dashboard'),
 ('influential_scholars','Rankings','ScholarRankingsPage','/rankings/researchers','Dashboard'),
 ('influential_universities','Rankings','UniversityRankingsPage','/rankings/universities','Dashboard'),
 ('research_analytics','Analytics','AnalyticsPage','/analytics','Dashboard'),
 ('trending_research_areas','ResearchAreas','TrendingAreasPage','/trends','Dashboard'),
 ('research_recommendations','Recommendations','RecommendationsPage','/recommendations','Dashboard'),
 ('my_favourites','Favourites','FavouritesPage','/favourites','Dashboard'),
 ('my_research_interests','Profile','ResearchInterestsPage','/interests','Dashboard'),
 ('my_profile_and_account_settings','Profile','ProfilePage','/profile','Dashboard'),
 ('admin_login','Auth','AdminLoginPage','/admin/login','Auth'),
 ('admin_dashboard','Admin','AdminDashboardPage','/admin','Admin'),
 ('manage_scholars','Admin','ManageResearchersPage','/admin/researchers','Admin'),
 ('manage_publications','Admin','ManagePublicationsPage','/admin/publications','Admin'),
 ('manage_universities','Admin','ManageUniversitiesPage','/admin/universities','Admin'),
 ('manage_research_areas','Admin','ManageResearchAreasPage','/admin/research-areas','Admin'),
 ('google_scholar_data_acquisition','Admin','DataAcquisitionPage','/admin/acquisition','Admin'),
 ('dataset_import_and_validation','Admin','DatasetImportPage','/admin/import','Admin'),
 ('data_quality_review','Admin','DataQualityPage','/admin/quality','Admin'),
 ('publication_research_area_review','Admin','PublicationAssignmentPage','/admin/assignments','Admin'),
 ('analytics_and_recommendation_management','Admin','ProcessingPage','/admin/processing','Admin'),
]

def audit():
 (DEST/'docs').mkdir(parents=True, exist_ok=True)
 results=[]
 hashes={p.relative_to(ROOT).as_posix():hashlib.sha256(p.read_bytes()).hexdigest() for p in ROOT.rglob('*') if p.is_file()}
 for name,feature,component,route,layout in SCREENS:
  p=ROOT/f'research_companion_{name}/code.html'
  s=BeautifulSoup(p.read_text(encoding='utf-8'),'html.parser')
  b=ROOT/'_original_export_backup'/p.relative_to(ROOT)
  backup=BeautifulSoup(b.read_text(encoding='utf-8'),'html.parser') if b.exists() else None
  results.append(dict(source=p.relative_to(ROOT).as_posix(),name=name,feature=feature,component=component,route=route,layout=layout,
   bodyClass=' '.join(s.body.get('class',[])),
   headings=[x.get_text(' ',strip=True) for x in s.select('h1,h2,h3,h4')],
   links=[dict(text=x.get_text(' ',strip=True),href=x.get('href'),path=x.get('data-path')) for x in s.select('a')],
   buttons=[dict(text=x.get_text(' ',strip=True),id=x.get('id'),handler=x.get('onclick')) for x in s.select('button')],
   forms=[dict(tag=x.name,id=x.get('id'),type=x.get('type'),placeholder=x.get('placeholder'),options=[o.get_text(' ',strip=True) for o in x.select('option')]) for x in s.select('input,select,textarea')],
   images=[dict(src=x.get('src'),alt=x.get('alt')) for x in s.select('img')],
   styles=[x.get_text() for x in s.select('style')],
   scripts=[dict(src=x.get('src'),code=x.get_text()) for x in s.select('script')],
   counts={k:len(s.select(k)) for k in ['header','aside','footer','table','svg','canvas','dialog','form']},
   backupDiffers=b.exists() and p.read_bytes()!=b.read_bytes(),
   contentDiffers=backup is not None and re.sub(r'\s+',' ',s.body.get_text())!=re.sub(r'\s+',' ',backup.body.get_text())))
 (DEST/'docs/source-inspection.json').write_text(json.dumps(results,indent=2,ensure_ascii=False),encoding='utf-8')
 (DEST/'docs/source-hashes.json').write_text(json.dumps(hashes,indent=2),encoding='utf-8')
 (DEST/'tools/screen-manifest.json').write_text(json.dumps([{k:r[k] for k in ['source','name','feature','component','route','layout','bodyClass']} for r in results],indent=2),encoding='utf-8')
 lines=['# Design audit','',f'Source directory: `{ROOT}`. Read-only inspection of every file, including backups and shared scripts.','',
  f'Found {len(list(ROOT.rglob("*.html")))} HTML files: **32 current application screens**, **32 original backup screens**, and **1 root redirect**. The redirect is represented by `/`; backup exports are historical variants, not extra routes. No original HTML has a document title; names below follow screen headings and SCREEN_MAPPING.md.','',
  '## Screen inventory','', '| Original HTML file | Screen | React component | Route | Layout | Reusable components | Status |','|---|---|---|---|---|---|---|']
 for r in results:
  reusable='Sidebar, AppHeader, Footer, Icon, Modal, DemoBadge' if r['layout'] in ['Dashboard','Admin'] else 'Icon, Button, FormField, DemoBadge'
  lines.append(f'| `{r["source"]}` | {r["name"].replace("_"," ").title()} | `{r["feature"]}/{r["component"]}.jsx` | `{r["route"]}` | {r["layout"]} | {reusable} | Audited; implementation pending |')
 lines+=['','## Visual system','',
  'The current exports take precedence over the brief’s expected colors. They use Material 3 Academic Intellect tokens: primary `#000a24`, primary-container `#14213d`, secondary `#0051d5`, secondary-container `#316bf3`, surface `#faf8ff`, surface-container-low `#f2f3ff`, teal/on-tertiary-container `#1a998d`. Inter is the body and heading font. Preserve the supplied 11–40px type scale, 24px gutters, 40px desktop margins, 256px scholar sidebar, and 256/288px administrator sidebar variants.',
  '','## Layouts and reusable patterns','',
  'Public landing: fixed top navigation, hero, discovery search, ticker, feature carousel, coverage, methodology, network and footer. Auth: two-column illustration/form, with separate admin presentation. Scholar: fixed sidebar and 72px header, discovery content, cards/tables, footer. Admin: management sidebar, header, filters, tables, drawers and governance dialogs. Preserve the 288px sidebar on the two wider admin exports.',
  '','## Behaviors and states','',
  'The shared legacy script is an imperative prototype using localStorage and DOM mutation. It must be replaced, not loaded into React. Inline handlers include forms, show/hide password, drawers, dialogs, table metrics, tabs, profile editing and interests. Source searches and pagination often only decorate static content; the React implementation must filter actual centralized records.',
  '','Landing has a **six-card carousel, three visible on desktop**, two at tablet and one at mobile, arrows, dots, touch gestures, and animated headline text derived from the six feature descriptions. Latest landing HTML/CSS/JS differs meaningfully from its backup. Keep the actual headline text, controls, and reduced-motion behavior. Shared prototype scripts add admin navigation and honest unavailable-source feedback at runtime.',
  '','Empty analytics/recommendation/classification states are intentional: publication areas, yearly citation timelines, rankings and recommendation results have not been computed. Keep these states and explain any additional sample visualizations. Do not imply algorithms have run. Original screens contain no comprehensive API error/loading state; add reusable loading/error/empty treatment at the service boundary.',
  '','Source includes responsive grids and hidden mobile navigation, but several fixed widths and sidebars need mobile corrections. Wide tables must have bounded horizontal scrolling. Original dialogs lack full focus management; implement keyboard focus trapping and Escape in React.',
  '','## Assets','',
  '64 screen PNGs are reference screenshots (32 current, 32 backup), not application illustrations. Application image URLs are remote Google-hosted exports; localize available images and document fallbacks for failed downloads. Inter and Material Symbols must be bundled from npm, with no runtime font/Tailwind CDN dependency. No canvas charting dependency is necessary: existing chart SVGs and honest unavailable states can be preserved.',
  '','## Backup comparison','', '| Current screen | Backup path | Bytes changed | Body text changed | Resolution |','|---|---|---|---|---|']
 for r in results:
  lines.append(f'| {r["name"]} | `_original_export_backup/{r["source"]}` | {r["backupDiffers"]} | {r["contentDiffers"]} | Use current export; preserve latest interactions |')
 lines+=['','## Detailed inspection','', 'See `source-inspection.json` for per-screen headings, every link, button, form field, inline handler, external script, embedded style, image URL, and visualization/layout counts. `source-hashes.json` captures SHA-256 for every original file, so final verification can prove the design directory remains unchanged.']
 (DEST/'docs/design-audit.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
 print(f'Audited {len(results)} screens and hashed {len(hashes)} original files.')

if __name__=='__main__':
 audit()
