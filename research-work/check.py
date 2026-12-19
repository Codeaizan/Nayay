import pypdfium2 as pdf
from PIL import Image
from pathlib import Path
p=pdf.PdfDocument('bundle/NyayaGuide.pdf')
print(len(p))
im=Image.new('RGB',(1100,395*((len(p)+3)//4)),'#ccc')
for i,page in enumerate(p):
 t=page.get_textpage().get_text_range();print(i+1,t[70:116],len(t));im.paste(page.render(scale=.455).to_pil(),(275*(i%4),395*(i//4)))
im.save('proof.jpg')

