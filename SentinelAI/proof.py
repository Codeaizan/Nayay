from PIL import Image
import subprocess,glob
for k,file in [('w','word.pdf'),('l','Paper/Sentinel.pdf')]:
 subprocess.run(['pdftoppm','-scale-to','480','-png',file,k],stderr=subprocess.DEVNULL)
 a=sorted(glob.glob(k+'-*.png'));im=Image.new('RGB',(1122,490*((len(a)+2)//3)),'gray')
 for i,f in enumerate(a):im.paste(Image.open(f),(374*(i%3),490*(i//3)))
 im.save(k+'.jpg',quality=90)
