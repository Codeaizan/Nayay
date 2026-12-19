from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
import subprocess
def architecture():
 f='Paper/fig1';c=Canvas(f+'.pdf',pagesize=(250,166));ink=HexColor('#183747');c.setStrokeColor(ink);c.setLineWidth(.8)
 def box(x,y,w,a,b):
  c.setFillColor(HexColor('#e6eef2' if w>100 else '#ffffff'));c.rect(x-w/2,y,w,28,fill=1);c.setFillColor(ink);c.setFont('Helvetica-Bold',8.5);c.drawCentredString(x,y+17,a);c.setFont('Helvetica',8);c.drawCentredString(x,y+6,b)
 def down(x,y,z):
  c.line(x,y,x,z);c.line(x,z,x-2.4,z+4);c.line(x,z,x+2.4,z+4)
 box(125,137,244,'Fixed CCTV and edge processing','OpenCV buffer, YOLO detections and camera-local tracks')
 for x,a,b in [(41,'Collision review','Motion and clips'),(125,'Road monitoring','Direction, density'),(209,'Rider evidence','Helmet, plate OCR')]:
  box(x,88,78,a,b);down(x,126,116);c.line(x,88,x,78)
 c.line(41,126,209,126);c.line(125,137,125,126);c.line(41,78,209,78);down(125,78,68)
 box(125,40,244,'FastAPI and PostgreSQL','Event queue, review history and restricted evidence links')
 down(125,40,29);box(125,1,244,'React operator dashboard','Live alerts, authorized referral and confirmed-incident GIS map')
 c.save();subprocess.run(['pdftoppm','-singlefile','-png','-r','400',f+'.pdf',f],check=True)
