from pathlib import Path
import re,json,subprocess
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth
from docx import Document
from docx.shared import Inches,Pt
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.enum.section import WD_SECTION
out=Path('Paper');out.mkdir(exist_ok=True)
def fig(n,nodes):
 f=str(out/f'fig{n}');c=Canvas(f+'.pdf',pagesize=(250,129));c.setStrokeColor(HexColor('#233e50'));c.setLineWidth(.8)
 for i,(x,y) in enumerate([(1,94),(138,94),(138,48),(1,48),(1,2),(138,2)]):
  c.setFillColor(HexColor('#e5edf2' if i in [0,5] else '#ffffff'));c.rect(x,y,111,32,fill=1);c.setFillColor(HexColor('#162a39'))
  for j,t in enumerate(nodes[i].split(';')):
   font=['Helvetica-Bold','Helvetica'][j];size=min(9,103/stringWidth(t,font,1));c.setFont(font,size);c.drawCentredString(x+55.5,y+19-11*j,t)
 for x,y,dx,dy in [(112,110,25,0),(193,94,0,-13),(138,64,-25,0),(56,48,0,-13),(112,18,25,0)]:
  X=x+dx;Y=y+dy;c.line(x,y,X,Y)
  for sign in [-1,1]:c.line(X,Y,X-dx/5+sign*dy/7,Y-dy/3+sign*dx/9)
 c.save();subprocess.run(['pdftoppm','-singlefile','-png','-r','400',f+'.pdf',f],check=True)
d=Document();s=d.sections[0];s.page_width=Inches(8.5);s.page_height=Inches(11);s.left_margin=s.right_margin=Inches(.65);s.top_margin=Inches(.72);s.bottom_margin=Inches(.83)
st=d.styles['Normal'];st.font.name='Times New Roman';st.font.size=Pt(10);pf=st.paragraph_format;pf.space_after=Pt(0);pf.line_spacing=1
def p(t,size=10,align=3,b=False,it=False,keep=False,before=0,indent=0):
 a=d.add_paragraph();a.alignment=align;r=a.add_run(t);r.font.size=Pt(size);r.bold=b;r.italic=it;z=a.paragraph_format;z.keep_with_next=keep;z.space_before=Pt(before);z.first_line_indent=Pt(indent);return a
title='Sentinel AI – Real-Time Road Safety and Accident Prevention System'
aff=['Department of Artificial Intelligence and Data Science (AI&DS)','M.G.R. College, Koyambedu, Chennai, Tamil Nadu, India']
p(title,23,1);p('Mahizhan B                                  Manuvanth S',12,1,before=12);p('Reg. No. 231191101096                  Reg. No. 231191101099',10,1)
for t in aff:p(t,10,1,it=True)
p('',7);s=d.add_section(WD_SECTION.CONTINUOUS);cols=s._sectPr.find(qn('w:cols'));cols.set(qn('w:num'),'2');cols.set(qn('w:space'),'360')
d.core_properties.author='Mahizhan B, Manuvanth S';d.core_properties.title=title
def esc(t):
 t=t.replace('&',r'\&').replace('%',r'\%').replace('Δ',r'$\Delta$').replace('–','--').replace('’',"'").replace('‐','-').replace('\xa0',' ').replace('“',"‘‘").replace('”',"''").replace('‘','\x60')
 return re.sub(r'\[(\d+)\]',r'\\cite{r\1}',t)
lines=Path('paper.txt').read_text(encoding='utf-8-sig').splitlines()
tex=[r'''\documentclass[conference]{IEEEtran}
\usepackage{graphicx,amsmath,booktabs}
\usepackage[hidelinks]{hyperref}
\begin{document}
\title{Sentinel AI -- Real-Time Road Safety and Accident Prevention System}
\author{\IEEEauthorblockN{Mahizhan B\hspace{3em}Manuvanth S}
\IEEEauthorblockA{Reg. No. 231191101096\hspace{2em}Reg. No. 231191101099\\
\textit{Department of Artificial Intelligence and Data Science (AI\&DS)}\\
\textit{M.G.R. College, Koyambedu, Chennai, Tamil Nadu, India}}}
\maketitle''']
for i,env in enumerate(['abstract','IEEEkeywords']):
 p(['Abstract—','Index Terms—'][i]+lines[i],9,b=True,before=4);tex.append('\\begin{'+env+'}'+esc(lines[i])+'\\end{'+env+'}')
roman='I II III IV V VI VII VIII IX X XI XII'.split();h=g=e=t=0
for l in lines[2:]:
 if not l:continue
 a=l[1:];k=l[0]
 if k=='#':
  p(roman[h]+'. '+a.upper(),10,1,keep=True,before=9);h+=1;j=0;tex.append(r'\section{'+esc(a)+'}')
 elif k==':':
  p(chr(65+j)+'. '+a,10,0,it=True,keep=True,before=6);j+=1;tex.append(r'\subsection{'+esc(a)+'}')
 elif k=='=':
  eq,word=a.rsplit('|',1);e+=1;z=p(word.replace('꜀','c').replace('pₜ₋Δ','p(t − Δ)').replace('Σℓ','Σ_l ').replace('Nℓ,ₜ','N(l,t)').replace('Lℓ','L(l)')+'     ('+str(e)+')',9,1,before=4);z.runs[0].font.name='Cambria Math';tex.append(r'\begin{equation}'+eq+r'\end{equation}')
 elif k=='%':
  cap,*nodes=a.split('|');g+=1;fig(g,nodes) if g!=1 else __import__("arch").architecture();p('',align=1,keep=True,before=6).add_run().add_picture(str(out/f'fig{g}.png'),width=Inches(3.38));p(f'Fig. {g}. '+cap+'.',8,0,before=3);tex.append(r'\begin{figure}[!htbp]\centering\includegraphics[width=\columnwidth]{fig'+str(g)+r'.pdf}\caption{'+esc(cap)+r'.}\end{figure}')
 elif k=='!':
  head,*body=a.split('|');p(head,9,0,b=True,keep=True,before=6)
  for i,v in enumerate(body):p(v.strip(),9,0,keep=i<len(body)-1,indent=5*(len(v)-len(v.lstrip())))
  tex.append(r'\par\smallskip\noindent\begin{minipage}{\columnwidth}\small\textbf{'+head+r'}\\'+'\\\\\n'.join(r'\hspace*{'+str((len(v)-len(v.lstrip()))*5)+'pt}'+v.strip() for v in body)+r'\end{minipage}\par\smallskip')
 elif k=='@':
  cap,*rows=a.split('|');rows=[v.split('/') for v in rows];m=len(rows[0]);p('TABLE '+roman[t]+'\n'+cap.upper(),8,1,keep=True,before=7);t+=1
  table=d.add_table(rows=0,cols=m);table.autofit=False;w=[.31,.32,.37] if m==3 else [.36,.21,.19,.24]
  for col,f in zip(table.columns,w):col.width=Inches(3.42*f)
  tab=[r'\begin{table}[!htbp]\caption{'+esc(cap)+r'}\centering\footnotesize\setlength{\tabcolsep}{2pt}\begin{tabular}{@{}'+''.join('p{%.3f\\columnwidth}'%(f*.94) for f in w)+r'@{}}\toprule']
  for i,row in enumerate(rows):
   assert len(row)==m,row
   for cell,v,f in zip(table.add_row().cells,row,w):
    cell.width=Inches(3.42*f);z=cell.paragraphs[0];z.paragraph_format.keep_with_next=i<len(rows)-1;z.paragraph_format.space_after=Pt(2);r=z.add_run(v);r.font.size=Pt(8);r.bold=i==0
    if not i:
     sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'E5EDF2');cell._tc.get_or_add_tcPr().append(sh)
   tab.append(' & '.join(r'\raggedright '+esc(v) for v in row)+r'\tabularnewline'+(r'\midrule' if not i else ''))
  tex.append('\n'.join(tab)+r'\bottomrule\end{tabular}\end{table}')
 else:p(l,indent=10);tex.append(esc(l))
venues=['IEEE Trans. Intell. Transp. Syst.','Proc. IEEE CVPR','IEEE Trans. Pattern Anal. Mach. Intell.','Proc. ECCV','Proc. IEEE ICIP','Proc. IEEE ICIP','Proc. ECCV','Proc. IJCNN','Proc. IJCNN','IEEE Trans. Pattern Anal. Mach. Intell.','Computer Vision – ACCV 2016, Springer','Proc. IEEE AVSS','IET Intell. Transp. Syst.','Proc. IEEE CVPR','Proc. IEEE CVPR','Int. J. Comput. Vis.','Proc. ECCV','Proc. IEEE CVPR','Proc. IEEE ICCV','Proc. IEEE/CVF CVPR']
p('REFERENCES',10,1,keep=True,before=10);tex.append(r'\begin{thebibliography}{99}');audit=[]
for i,n in enumerate([*range(1,14),20,18,14,19,15,17,16],1):
 x=json.loads(Path(f'r{n}.json').read_text());authors=[' '.join(v[0]+'.' for v in a.get('given','').replace('-',' ').split())+' '+a['family'] for a in x['author']];names=authors[0]+' et al.' if len(authors)>6 else ', '.join(authors[:-1])+' and '+authors[-1].strip()
 year=2021 if n==16 else x['published']['date-parts'][0][0];doi=x['DOI'];url='https://doi.org/'+doi
 v=venues[n-1];detail=(', vol. '+x['volume'] if x.get('volume') else '')+(', no. '+x['issue'] if x.get('issue') else '')+(', pp. '+x['page'].replace('-','–') if x.get('page') else ', Art. e70038')
 first=names+', “'+x['title'][0]+',” '+('in ' if v.startswith(('Proc','Computer')) else '')
 last=detail+', '+str(year)+'. '
 z=p('['+str(i)+'] '+first+v+last+url,8,0,before=2);z.paragraph_format.left_indent=Pt(14);z.paragraph_format.first_line_indent=Pt(-14);z.paragraph_format.keep_together=True
 tex.append(r'\bibitem{r%d}'%i+esc(first)+r'\textit{'+esc(v)+'}'+esc(last)+r'\href{'+url+r'}{doi: \nolinkurl{'+doi+'}}.')
 audit.append(f'[{i}] '+x['title'][0]+' | '+url)
tex.append(r'\end{thebibliography}\end{document}')
assert (h,g,t,e)==(12,7,5,10)
assert list(dict.fromkeys(map(int,re.findall(r'\\cite\{r(\d+)\}',' '.join(tex)))))==list(range(1,21))
(out/'Sentinel.tex').write_text('\n\n'.join(tex),encoding='utf8');d.save(out/'Sentinel.docx');(out/'Sources.txt').write_text('\n'.join(audit),encoding='utf8')
print(len(lines[0].split()),h,g,t,e)

