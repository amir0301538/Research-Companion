"""Reviewed feature-specific refinements. Ongoing changes belong in the JSX files."""
from pathlib import Path
import re
import json

root=Path(__file__).resolve().parents[1]
for path in (root/'src').rglob('*.jsx'):
 source=path.read_text(encoding='utf-8')
 updated=source
 if 'ResearcherDetailsPage' in path.name:
  updated=updated.replace('to="/universities/hamdard"','to={"/universities/" + page.entity.universityId}')
  updated=updated.replace('page.entityText("5")','page.entity?.areaIds.length ?? 0')
 if 'PublicationDetailsPage' in path.name or 'UniversityDetailsPage' in path.name:
  updated=updated.replace('to="/researchers/umar-khan"','to={"/researchers/" + page.entity.researcherId}')
 if 'favourite-btn' in updated or 'favourite-side-btn' in updated:
  kind='publications' if 'PublicationDetailsPage' in path.name else 'researchers'
  pattern=r'<button\b[^>]*id="(?:favourite-btn|favourite-side-btn)"[\s\S]*?</button>'
  def favourite(match):
   classes=re.search(r'className="([^"]*)"',match[0])
   return f'<FavouriteButton type="{kind}" className="{classes[1] if classes else "rc-button primary"}" />'
  updated=re.sub(pattern,favourite,updated)
  if updated!=source and '<FavouriteButton ' in updated:
   depth='../../../' if path.parent.name=='components' else '../../'
   updated=f'import FavouriteButton from "{depth}components/ui/FavouriteButton";\n'+updated
 if path.name=='FavouritesPage.jsx':
  counts=iter(['researchers','publications','researchers','publications'])
  updated=re.sub(r'\{"0"\}',lambda _: '{page.favouriteCounts.'+next(counts)+'}',updated)
  updated=updated.replace('Synced with Cloud Scholar Index','Saved in this browser')
 if path.name=='PublicationCard.jsx':
  updated=updated.replace('{" Record #1042 "}','{record.id.toUpperCase()}')
  updated=updated.replace('{"T. Vance, M. K. Al-Husseini"}','{"Additional author information unavailable"}')
  updated=updated.replace('{"Not assigned"}','{page.areaName(record.areaId) || "Not assigned"}')
  updated=updated.replace('Illustrative publication preview — metadata loaded from database','Illustrative publication preview — local sample metadata')
 if path.name=='ResearcherCard.jsx':
  updated=updated.replace('{"+3 more"}','{`+${Math.max(0, record.areaIds.length - 2)} more`}')
 if path.name=='Navbar.jsx':updated=updated.replace('src="/favicon.svg"','src="/book-logo.svg"')
 def tab_attrs(match):
  button=match[0]
  target=re.search(r'page.setTab\("([^"]+)"\)',button)
  if target:button=re.sub(r'aria-selected="(?:true|false)"',f'aria-selected={{page.tab === "{target[1]}"}}',button)
  return button
 updated=re.sub(r'<button\b[\s\S]*?>',tab_attrs,updated)
 if updated!=source:path.write_text(updated,encoding='utf-8')

labels=set()
for path in (root/'src').rglob('*.jsx'):
 labels.update(re.findall(r'page.act\("demo",\s*\{\s*label:\s*"([^"]*)',path.read_text(encoding='utf-8')))
(root/'docs/demo-controls.json').write_text(json.dumps(sorted(labels),indent=2),encoding='utf-8')
print(f'Applied reviewed bindings and recorded {len(labels)} backend/demo-only control labels.')
