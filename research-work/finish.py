import json,hashlib,zipfile,re
from pathlib import Path
b=Path('bundle');refs=(b/'Paper.md').read_text(encoding='utf8').split('## Research literature')[-1]
rows=sum([json.loads(p.read_text(encoding='utf8')) for p in sorted((b/'Source/backend/data').glob('*.json'))],[])
bib=''
for i,(author,year,url) in enumerate(zip(['Lewis, Patrick and others','Reimers, Nils and Gurevych, Iryna','Wang, Wenhui and others','Dahl, Matthew and others','Yang, An and others'],[2020,2019,2020,2024,2025],['2005.11401','1908.10084','2002.10957','2401.01301','2505.09388']),1):
 line=next(t for t in refs.splitlines() if t.startswith(f'[{i}]'))
 title=line.split('). ',1)[1].split('. ')[0]
 bib+='@misc{study%d, author={%s}, title={{%s}}, year={%d}, url={https://arxiv.org/abs/%s}}\n'%(i,author,title,year,url)
for r in rows:
 bib+='@misc{%s, title={{%s}}, url={%s}, note={%s}}\n'%(r['id'],r['citation'],r['url'],r['title'])
(b/'References.bib').write_text(bib,encoding='utf8')
files=sorted(p for p in b.rglob('*') if p.is_file() and p.name!='SHA256SUMS.txt')
manifest=b/'SHA256SUMS.txt';manifest.write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.relative_to(b).as_posix()+'\n' for p in files),encoding='utf8')
z=Path('../NyayaGuide-Research.zip')
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as f:
 for p in files+[manifest]:f.write(p,'NyayaGuide/'+p.relative_to(b).as_posix())
with zipfile.ZipFile(z) as f:
 assert f.testzip() is None
 for l in manifest.read_text().splitlines():
  h,n=l.split('  ',1);assert hashlib.sha256(f.read('NyayaGuide/'+n)).hexdigest()==h
 print(len(f.namelist()),z.stat().st_size,[n for n in f.namelist() if re.search(r'\.env|\.pem|\.key|__pycache__|node_modules',n)])

