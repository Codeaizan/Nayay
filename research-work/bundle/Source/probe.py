"""Run from the source root with python -m probe. Fixed reference day for ordinary questions."""
import json,sys,platform,importlib.metadata as md
from pathlib import Path
from backend.rag import Query,TrafficRules
cases=[
('Must I wear a helmet on a motorcycle?', 'A',{}),
('क्या हेलमेट जरूरी है?', 'A',{}),
('Kya helmet pehenna zaroori hai?', 'A',{}),
('Do adults in the back seat need to buckle up?', 'A',{}),
('क्या पिछली सीट पर सीट बेल्ट पहननी पड़ती है?', 'A',{}),
('Car ki pichhe wali seat par belt lagani zaroori hai kya?', 'A',{}),
('Can I show my driving licence in DigiLocker?', 'A',{}),
('Explain Rule 139A', 'A',{}),
('Traffic police took my driving licence.', 'C',{'incident_date':None}),
('Traffic police took my driving licence.', 'A',{'document_format':'digital_validated'}),
('Traffic police took my driving licence.', 'R',{'document_format':'physical'}),
('How much is the helmet fine?', 'R',{}),
('Do kids need a seat belt?', 'R',{}),
('Explain Section 9999', 'R',{}),
('Do I need a motorcycle helmet?', 'R',{'incident_date':'2022-01-15'}),
('Can I show my licence on my phone?', 'A',{'language':'hinglish'}),
('Is a helmet required for cricket?', 'R',{}),
('Do I need a seat belt on an airplane?', 'R',{}),
('Must a motorcyclist protect their head?', 'A',{}),
('What about a helmet in France?', 'R',{})]
if __name__=='__main__':
 r=TrafficRules()
 out=[]
 for q,e,ctx in cases:
  data=dict(question=q,**({'incident_date':'2024-08-15'}|ctx))
  pred=r.answer(Query(**data),use_model=False)
  expected=dict(A='answered',C='needs_context',R='insufficient_evidence')[e]
  out.append(dict(input=data,expected=expected,match=expected==pred['status'],output=pred))
  print(len(out),out[-1]['match'],pred['status'],pred['language'],[s['id'] for s in pred['sources']])
 Path('observations.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
 print(platform.python_version(),[(m,md.version(m)) for m in ('chromadb','fastapi','uvicorn','onnxruntime')],r.index.name)

