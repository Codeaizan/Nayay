import requests,json,time,pathlib,concurrent.futures as cf
ds="""10.1109/TITS.2013.2266661
10.1109/CVPR.2016.91
10.1109/TPAMI.2016.2577031
10.1007/978-3-319-46448-0_2
10.1109/ICIP.2016.7533003
10.1109/ICIP.2017.8296962
10.1007/978-3-031-20047-2_1
10.1109/ITSC.2016.7795643
10.1109/IJCNN.2018.8489629
10.1109/TPAMI.2016.2646371
10.1007/978-3-319-46448-0_9
10.1109/TPAMI.2022.3159766
10.1109/TITS.2011.2174355
10.1109/CVPR.2018.00474
10.1109/CVPR.2018.00286
10.1007/s11263-020-01375-2
10.1007/978-3-319-10602-1_48
10.1109/CVPR.2016.90
10.1109/CVPR.2017.502
10.1109/CVPR52729.2023.00721""".splitlines()
def f(t):
 i,d=t
 for host in ['https://api.crossref.org/works/','https://api.crossref.org/works/']:
  try:
   r=requests.get(host+d,timeout=20);x=r.json()['message'];pathlib.Path('r%d.json'%i).write_text(json.dumps(x));print(i,x['title']);return
  except:time.sleep(2)
 print(i,r.status_code,r.text[:60])
with cf.ThreadPoolExecutor(2) as e:list(e.map(f,enumerate(ds,1)))
