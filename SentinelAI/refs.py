import requests,concurrent.futures as cf,json,pathlib
qs="""vision based vehicle detection and tracking a review Sivaraman
You only look once unified real time object detection
Faster R-CNN towards real time object detection
SSD single shot multibox detector
Simple online and realtime tracking
Simple online and realtime tracking with a deep association metric
ByteTrack multi object tracking by associating every detection box
Detection of motorcyclists without helmet using video convolutional neural network
A robust real time automatic license plate recognition based on the YOLO detector
An end to end trainable neural network for image based sequence recognition
Anticipating accidents in dashcam videos
DoTA unsupervised detection of traffic anomaly in driving videos
Traffic density estimation and vehicle classification for traffic surveillance systems
MobileNetsV2 inverted residuals and linear bottlenecks
Quantization and training of neural networks for efficient integer arithmetic only inference
HOTA a higher order metric for evaluating multi object tracking
Microsoft COCO common objects in context
Deep residual learning for image recognition
Quo vadis action recognition a new model
YOLOv7 trainable bag of freebies""".splitlines()
def get(t):
 i,q=t
 try:
  r=requests.get('https://api.crossref.org/works',params={'query.bibliographic':q,'rows':4},timeout=40);a=r.json()['message']['items'];pathlib.Path(str(i+1)+'.json').write_text(json.dumps(a));print(i+1,[x.get('title') for x in a][:2],flush=True)
 except Exception as e:print(i,e)
with cf.ThreadPoolExecutor(5) as ex:list(ex.map(get,enumerate(qs)))
