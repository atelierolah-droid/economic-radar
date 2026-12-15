import urllib.request, hashlib, base64, json, concurrent.futures
from pathlib import Path
targets=[
("20171030133413","ipoteci_pe_fiecare_judet_2009-2016.xlsx","WBHWFUBGOGTPH7X7IB7MBLXZET4QV3SR"),
("20200410115700","ipoteci_pe_fiecare_judet_2009-2016_2.xlsx","JEQOKM7K4QVEU4LNT2NRZ7I2BX7SMHA5"),
("20200410114629","DINAMICA_IPOTECI_2017.xlsx","SQVTUSRX3YZCETESPO5WH45LLTPDCC4W")]
root=Path("ancpi-priority");root.mkdir(exist_ok=True)
def recover(t):
 stamp,name,digest=t
 original="http://www.ancpi.ro:80/files/Presa/statistici/"+name
 urls=["https://web.archive.org/web/"+stamp+"id_/"+original,"https://web.archive.org/web/"+stamp+"id_/http://www.ancpi.ro/files/Presa/statistici/"+name,"https://www.ancpi.ro/files/Presa/statistici/"+name]
 attempts=[]
 for url in urls:
  try:
   with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"EconomicRadar historical data research"}),timeout=25) as r: raw=r.read(20000000)
   actual=base64.b32encode(hashlib.sha1(raw).digest()).decode()
   if actual!=digest: raise ValueError("digest mismatch: "+actual)
   (root/name).write_bytes(raw)
   return {"name":name,"source":url,"sha256":hashlib.sha256(raw).hexdigest(),"attempts":attempts,"published":None,"engineEligible":False}
  except Exception as e: attempts.append({"url":url,"error":str(e)})
 return {"name":name,"attempts":attempts,"engineEligible":False}
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool: report=list(pool.map(recover,targets))
(root/"report.json").write_text(json.dumps(report,indent=2))
print(json.dumps(report))
if not any("sha256" in r for r in report):raise SystemExit("No verified priority files recovered")
