from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
p=root/'src/pages/Admin/components/DataQualityPageSection4Section.jsx'
s=p.read_text(encoding='utf-8')
s=re.sub(r'<table\b[\s\S]*?</table>','<QualityReviewTable />',s,count=1)
s='import QualityReviewTable from "./QualityReviewTable";\n'+s
s=s.replace('Displaying 5 Critical Archetypes','Editable sample findings')
p.write_text(s,encoding='utf-8')

for name in ['src/pages/Profile/ResearchInterestsPage.jsx','src/pages/Auth/components/OnboardingPageWhatAreYouInterestedInResearchingSection.jsx']:
 p=root/name;s=p.read_text(encoding='utf-8')
 def clear_button(match):
  block=match[0]
  if 'Clear All' in block:return block.replace('page.reset()', 'page.setDraftInterests([])')
  return block
 s=re.sub(r'<button\b[\s\S]*?</button>',clear_button,s)
 s=s.replace('<span id="selected-counter">{"3"}</span>','<span id="selected-counter">{page.interests.length}</span>')
 p.write_text(s,encoding='utf-8')

# A homepage URL is not an academic profile source; keep the honest unavailable state.
for p in (root/'src/pages/Researchers').rglob('*.jsx'):
 s=p.read_text(encoding='utf-8')
 def source_button(match):
  block=match[0].replace('<a ', '<button type="button" onClick={() => page.act("source")} ',1).replace('</a>','</button>')
  return re.sub(r'\s+(?:href="https://scholar.google.com/?"|target="[^"]*"|rel="[^"]*")','',block)
 s=re.sub(r'<a\b[^>]*href="https://scholar.google.com/?"[\s\S]*?</a>',source_button,s)
 p.write_text(s,encoding='utf-8')
print('Completed sample quality corrections, interest clearing, and honest source controls.')
