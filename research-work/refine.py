from pathlib import Path
p=Path('fig.py')
s=p.read_text().replace('2.16,0.14','2.14,0.14').replace('Proposed numbers and/required set from planner','Proposed numbers').replace("['Filtered IDs']","['Query and filters','Ranked IDs back']").replace("if name.startswith('03'):extra","if name.startswith('03'):\n  d.polygon([(1208,1325),(1184,1313),(1184,1337)],'#236276');m.append('N2 -->|Query and filters| N8')\n  extra").replace(' im.save(F',""" if name.startswith('01'):
  d.rectangle((600,874,1199,951),'white')
  d.line((594,915,1205,915),'#236276',5)
  d.line((910,874,910,901),'#236276',5)
  d.line((910,929,910,975),'#236276',5)
  d.arc((896,901,924,929),270,450,'#236276',5)
  d.text((760,880),'Records',font=font(36),anchor='mm',fill='#12465a')
 im.save(F""")
p.write_text(s)

