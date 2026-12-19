from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
count=0
for p in (root/'src').rglob('*.jsx'):
 s=p.read_text(encoding='utf-8')
 def label(match):
  global count
  block=match[0]
  if 'aria-label=' in block or 'aria-labelledby=' in block or 'title=' in block:return block
  icon=re.search(r'<Icon\s+name="([^"]+)"',block)
  if not icon:return block
  before=block[:icon.start()]
  after=block[icon.start():]
  if '</span>' in before or '<span' in before or '<div' in before or '<h' in before:return block
  if not re.fullmatch(r'<Icon\b[\s\S]*?/>\s*</button>',after):return block
  count+=1
  return block.replace('<button',f'<button aria-label="{icon[1].replace("_"," ").title()}"',1)
 s=re.sub(r'<button\b[\s\S]*?</button>',label,s)
 p.write_text(s,encoding='utf-8')
print(f'Added explicit names to {count} source icon controls.')
