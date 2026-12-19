from fig import *
from docx import Document
from docx.shared import Pt,Inches,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
import shutil,json,csv,re,ast
B=F.parent;S=B/'Source';E=B/'Evidence';S.mkdir(exist_ok=True);E.mkdir(exist_ok=True)
for n in ['src','public','backend','Stitch']:
 shutil.copytree('../'+n,S/n,dirs_exist_ok=True,ignore=shutil.ignore_patterns('__pycache__','*.pyc'))
for n in 'README.md package.json package-lock.json tsconfig.json next.config.ts eslint.config.mjs AGENTS.md .gitignore'.split():shutil.copy2('../'+n,S/n)
shutil.copy2('probe.py',S);shutil.copy2('observations.json',E);shutil.copy2('tests.txt',E)
obs=json.loads(Path('observations.json').read_text(encoding='utf8'))
with open(E/'results.csv','w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f);w.writerow('case question date format expected observed match language ids'.split())
 for i,r in enumerate(obs,1):
  a=r['input'];o=r['output'];w.writerow([i,a['question'],a['incident_date'],a.get('document_format'),r['expected'],o['status'],r['match'],o['language'],', '.join(t['id'] for t in o['sources'])])
rows=sum([json.loads(p.read_text(encoding='utf8')) for p in sorted((S/'backend/data').glob('*.json'))],[])
(E/'Source-register.md').write_text('# Corpus provenance\n\nDates and excerpts are transcribed from the project snapshot. Check currency before publication.\n\n'+'\n'.join(f"## {r['id']}\n\n[{r['citation']}]({r['url']})\n\nRecorded interval from {r['effective_from'] or 'unspecified'} to {r['effective_to'] or 'unspecified'}.\n\n> {r['excerpt']}\n" for r in rows),encoding='utf8')
guide='# Implementation walkthrough\n\nRead in request order. Paths refer to Source. The original designs under Stitch and static demonstrations are illustrative. The live path starts in AskView.\n'
for file,keys,why in [('src/views/ask/AskView.tsx',[],'The form retains the question for clarification and sends only relevant context. Inspect the rendering branches for citation links and service errors.'),('src/app/api/ask/route.ts',[],'The same-origin proxy maps upstream errors and prevents response caching.'),('backend/api.py',[],'FastAPI shares an initialized service across requests.'),('backend/language.py',['answer_language','normalize_question'],'Output selection and query normalization are separate. Changing the display language need not change the evidence plan.'),('backend/traffic.py',['plan_evidence'],'Topic matches and explicit references define the allowed search space. Compare the exclusions with cases 17–20.'),('backend/rag.py',['Query','__init__','retrieve','answer','model_order'],'Follow validation, index creation, filtered search, mandatory inclusion, model validation and localization. The model sees titles. Full wording comes from the corpus.'),('backend/test_rag.py',['test_model_cannot_inject_or_remove_citations'],'Mocked responses isolate selection validation from inference.'),('backend/__main__.py',[],'The CLI bypasses HTTP and supports indexing and evidence-only checks.')]:
 t=(S/file).read_text(encoding='utf8');lines=t.splitlines();guide+=f'\n## {file}\n\n{why}\n'
 spans=[(n.lineno,n.end_lineno) for n in ast.walk(ast.parse(t)) if getattr(n,'name','') in keys] if keys else [(1,len(lines))]
 if 'AskView' in file:
  start=next(i for i,l in enumerate(lines,1) if 'async function submit' in l);spans=[(start,next(i for i,l in enumerate(lines,1) if i>start and l=='  }'))]
 for a,b in spans:guide+=f'\nLines {a}–{b}\n\n```{("python" if file.endswith(".py") else "tsx")}\n'+'\n'.join(lines[a-1:b])+'\n```\n'
(B/'Code-guide.md').write_text(guide,encoding='utf8')
doc=Document();sec=doc.sections[0];sec.page_width=Inches(8.27);sec.page_height=Inches(11.69);sec.left_margin=sec.right_margin=Inches(.92);sec.top_margin=sec.bottom_margin=Inches(.92)
for name,size in [('Normal',12),('Heading 1',17),('Heading 2',14),('Title',19)]:
 st=doc.styles[name];st.font.name='Times New Roman';st.font.size=Pt(size);st.font.color.rgb=RGBColor.from_string('142D42' if name!='Normal' else '15191B')
 for k in ['asciiTheme','hAnsiTheme']:st.element.rPr.rFonts.attrib.pop(qn('w:'+k),None)
 pf=st.paragraph_format;pf.space_before=Pt(8 if name=='Heading 2' else 0);pf.space_after=Pt(7);pf.line_spacing=1.1
sec.header.paragraphs[0].add_run('NYAYAGUIDE     /     SYSTEMS RESEARCH                                      DECEMBER 2026').font.size=Pt(9)
ft=sec.footer.paragraphs[0];ft.alignment=2;ft.add_run('Engineering study     /     ').font.size=Pt(9);el=OxmlElement('w:fldSimple');el.set(qn('w:instr'),'PAGE');ft._p.append(el)
lines=Path('paper.txt').read_text(encoding='utf8').splitlines();md=''
for i,l in enumerate(lines):
 if l.startswith('# '):
  p=doc.add_heading(l[2:],1 if i else 0);p.paragraph_format.page_break_before=bool(i)
 elif l.startswith('## '):doc.add_heading(l[3:],2)
 elif l.startswith('%'):
  n,cap=l[1:].split('|');path=next(F.glob(n+'*.png'));p=doc.add_paragraph();p.alignment=1;p.add_run().add_picture(str(path),width=Inches(6.35));doc.add_paragraph().add_run(cap).italic=True;l=f'![{cap}](Figures/{path.name})'
 elif l.startswith('@'):
  data=[l[1:].split('|')];j=i+1
  while '|' in lines[j]:data.append(lines[j].split('|'));j+=1
  t=doc.add_table(rows=len(data),cols=len(data[0]));t.style='Table Grid'
  for a,row in enumerate(data):
   for b,v in enumerate(row):
    cell=t.cell(a,b);p=cell.paragraphs[0];p.paragraph_format.space_before=Pt(4);p.paragraph_format.space_after=Pt(4);r=p.add_run(v);r.font.size=Pt(10.5);r.bold=not a
    sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'D4E5EF' if not a else ('F1F6F8' if a%2 else 'FFFFFF'));cell._tc.get_or_add_tcPr().append(sh)
  l='\n'.join(['|'.join(data[0]),'|'.join(['---']*len(data[0]))]+['|'.join(r) for r in data[1:]])
 elif '|' in l:continue
 elif l.startswith('!'):
  v=l[1:].replace('\\n','\n');r=doc.add_paragraph().add_run(v);r.font.name='Consolas';r.font.size=Pt(9);l='\n```\n'+v+'\n```'
 else:doc.add_paragraph(l)
 md+=l+'\n\n'
doc.core_properties.author='';doc.core_properties.title=lines[0][2:];doc.save(B/'NyayaGuide.docx');(B/'Paper.md').write_text(md,encoding='utf8')

