from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
F=Path('bundle/Figures');F.mkdir(parents=True,exist_ok=True)
def fig(name,nodes,edges):
 low=min(i[1] for i in nodes);nodes=[(x,y-low,t,u,k) for x,y,t,u,k in nodes]
 im=Image.new('RGB',(1800,410*max(i[1] for i in nodes)+190),'white');d=ImageDraw.Draw(im)
 font=lambda s,b=False:ImageFont.truetype('C:/Windows/Fonts/arial'+('bd' if b else '')+'.ttf',s)
 m=['flowchart TB']
 for i,(x,y,t,u,k) in enumerate(nodes):
  a=300+x*1200;b=95+y*410
  c=['#e7eff7','#dcf3ed','#fff0d9'][k]
  d.rounded_rectangle((a-291,b-84,a+291,b+84),[46,5,3][k],c,'#254761',4)
  if k==1:d.line((a-275,b-81,a-275,b+81),'#254761',4)
  for s,v,h in [(t,-29,True),(u,31,False)]:
   f=font(44 if h else 36,h)
   assert d.textlength(s,font=f)<540,s
   d.text((a,b+v),s,font=f,anchor='mm',fill='#112e45')
  m.append(f'N{i}["{t}<br/>{u}"]')
 for i,j,t in edges:
  x,y=nodes[i][:2];X,Y=nodes[j][:2];dx=X-x;dy=Y-y
  a,b=300+x*1200+dx*292,95+y*410+dy*85;c,e=300+X*1200-dx*292,95+Y*410-dy*85
  d.line((a,b,c,e),'#236276',5);d.polygon([(c,e),(c-24*dx+12*dy,e-24*dy+12*dx),(c-24*dx-12*dy,e-24*dy-12*dx)],'#236276')
  lines=t.split('/');f=font(36)
  for l,s in enumerate(lines):
   p=((a+c)/2,(b+e)/2+(l-(len(lines)-1)/2)*47)
   assert d.textlength(s,font=f)<525,s
   d.rectangle((p[0]-d.textlength(s,font=f)/2-9,p[1]-24,p[0]+d.textlength(s,font=f)/2+9,p[1]+24),'white')
   d.text(p,s,font=f,anchor='mm',fill='#12465a')
  m.append(f'N{i} -->|{" ".join(lines)}| N{j}')
 def extra(i,j,x,top,bottom,labels):
  a=300+nodes[i][0]*1200;b=95+410*top;c=95+410*bottom
  h=1 if x>a else -1;end=300+nodes[j][0]*1200;g=1 if x>end else -1
  d.line([(a+h*291,b),(x,b),(x,c),(end+g*291,c)],'#236276',5)
  z=end+g*291;d.polygon([(z,c),(z+24*g,c-12),(z+24*g,c+12)],'#236276')
  for l,s in enumerate(labels):
   p=(x,(b+c)/2+47*(l-(len(labels)-1)/2));w=d.textlength(s,font=font(35))/2
   d.rectangle((x-w-6,p[1]-23,x+w+6,p[1]+23),'white');d.text(p,s,font=font(35),anchor='mm',fill='#12465a')
  m.append(f'N{i} -->|{" ".join(labels)}| N{j}')
 if name.startswith('01'):extra(2,7,910,2.14,0.14,['Optional ordering'])
 if name.startswith('03'):
  d.polygon([(1208,1325),(1184,1313),(1184,1337)],'#236276');m.append('N2 -->|Query and filters| N8')
  extra(8,2,900,3,2.16,['Query and filters','Ranked IDs back'])
 if name.startswith('01'):
  d.rectangle((600,874,1199,951),'white')
  d.line((594,915,1205,915),'#236276',5)
  d.line((910,874,910,901),'#236276',5)
  d.line((910,929,910,975),'#236276',5)
  d.arc((896,901,924,929),270,450,'#236276',5)
  d.text((760,880),'Records',font=font(36),anchor='mm',fill='#12465a')
 if name.startswith('01'):d.polygon([(592,915),(616,903),(616,927)],'#236276')
 im.save(F/(name+'.png'));(F/(name+'.mmd')).write_text('\n'.join(m),encoding='utf8')
fig('01-architecture',[(0,0,'Browser','React Ask workspace',2),(0,1,'Next.js proxy','POST /api/ask',0),(0,2,'FastAPI service','POST /ask on 8000',0),(0,3,'Evidence planner','Language, scope and date',0),(1,3,'Chroma + MiniLM','Local cosine search',1),(1,2,'Corpus loader','JSON files and index setup',0),(1,1,'Source records','Nine multilingual passages',1),(1,0,'Optional Ollama','Qwen3 8B on 11434',0)],[(0,1,'Question down, result back'),(1,2,'Validated at API boundary'),(2,3,'Plan and assemble'),(3,4,'Filter and rank IDs'),(6,5,'Load at startup'),(5,4,'Build or reuse index'),(5,2,'In-memory records')])
fig('02-context',[(0,0,'Reader','Person asking a question',2),(1,0,'0   NyayaGuide','Traffic information system',0),(1,1,'Reader','Same person receives result',2),(1,-1,'Maintainer','Offline editorial role',2)],[(0,1,'Question, language,/date and document format'),(1,2,'Cited answer, request for/details or coverage notice'),(3,1,'Curated source records')])
fig('03-level1',[(0,0,'Reader','External participant',2),(0,1,'1   Interpret request','Validate, normalize, plan',0),(0,2,'2   Find evidence','Check dates and rank IDs',0),(0,3,'3   Assemble result','Validate optional ordering',0),(0,4,'4   Present outcome','Return status and sources',0),(1,0,'Maintainer','Offline editorial role',2),(1,1,'D1   Corpus','JSON records',1),(1,2,'5   Prepare index','Load records and embed',0),(1,3,'D2   Chroma','Vectors and metadata',1),(1,4,'Reader','Same participant',2)],[(0,1,'Question and context'),(1,2,'Plan or early outcome'),(2,3,'Ranked IDs and records/or early outcome'),(3,4,'Localized result'),(4,9,'Response or clarification'),(5,6,'Curated records'),(6,7,'Text, dates and citations'),(7,8,'Vectors and fields'),(7,2,'Loaded records')])
fig('04-level2',[(0,0,'From process 2','Eligible plan and records',2),(0,1,'3.1   Keep required IDs','Add optional candidates',0),(0,2,'3.2   Choose order','Default to required list',0),(1,2,'Ollama','Optional internal service',0),(1,3,'3.3   Check model IDs','Reject omissions or repeats',0),(0,3,'3.4   Resolve IDs','Read localized summaries',0),(0,4,'To process 4','Message and cited records',2)],[(0,1,'Question, IDs and language'),(1,2,'Numbered evidence'),(2,3,'Question and titles'),(3,4,'Proposed numbers'),(4,5,'Valid order or fallback'),(2,5,'Direct order if disabled/or service fails'),(5,6,'Localized result')])


