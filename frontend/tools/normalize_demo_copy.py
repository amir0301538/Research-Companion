from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]

def remove_div(source,start):
 index=source.index(start)
 depth=0
 for token in re.finditer(r'<div\b|</div>',source[index:]):
  depth+=-1 if token[0].startswith('</') else 1
  if depth==0:return source[:index]+source[index+token.end():]
 raise ValueError('Unbalanced div')

p=root/'src/pages/Admin/components/DatasetImportPageContent1ChooseRelationalTargetEntitySection.jsx'
s=p.read_text(encoding='utf-8')
for marker in ['<div className="relative rounded-xl p-space-lg flex flex-col items-center justify-center text-center bg-surface-container-low transition-colors group cursor-pointer hover:bg-surface-container">','<div className="mt-space-md p-space-sm rounded-lg bg-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">']:
 if marker in s:s=remove_div(s,marker)
p.write_text(s,encoding='utf-8')

replacements={
 'Oracle 21c Enterprise':'Future Oracle target (demo)',
 'Available (python-oracledb)':'Not connected in this frontend',
 'Completed (385 records)':'Illustrative baseline: 385',
 ' Bridge: Node.js API Ready ':' Demo mode: API not connected ',
 ' The standalone Python importer executed the initial 6-CSV baseline import. Web-based file parsing, staging, and direct commit triggers will stream through the Node.js database connector. ':' These are source-design examples of a future integration. This frontend has no Oracle connection or Python importer. The CSV panel performs browser-local structural validation only. ',
 'Active in DB':'Source example total',
 '100% verified domains':'Illustrative domain coverage',
 'Google Scholar synced':'Illustrative source coverage',
 '3. Automated Record Validation Suite':'3. Planned Validation Suite — Demo Checklist',
 '12 Active Rules':'12 planned rules',
 'Pre-Insertion Record Staging Table':'Illustrative Source Staging Table',
 'Final Import Confirmation':'Simulated Import Confirmation',
 'Null citation fields default to':'Missing citation fields remain unavailable; example value:',
}
for p in (root/'src/pages/Admin').rglob('*.jsx'):
 s=p.read_text(encoding='utf-8')
 for old,new in replacements.items():s=s.replace(old,new)
 p.write_text(s,encoding='utf-8')

p=root/'src/pages/Publications/components/PublicationDetailsPagePublicationInformationSection.jsx'
s=p.read_text(encoding='utf-8')
s=s.replace('{page.entityText("Not available")}','{page.entity?.citations ?? "Not available"}',2)
p.write_text(s,encoding='utf-8')
print('Removed duplicated ingestion controls and labelled source examples as demo workflows.')
