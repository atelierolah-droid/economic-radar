import json, urllib.request, hashlib, base64, io
from pathlib import Path
from openpyxl import load_workbook
root=Path('ancpi-originals');root.mkdir(exist_ok=True)
manifest=json.loads(Path('ancpi-wayback-manifest.json').read_text())
report=[];seen=set()
def get(url):
    with urllib.request.urlopen(url,timeout=35) as r:return r.read()
for capture in manifest['captures']:
    for stamp,url,mime,digest in capture['rows'][1:]:
        if not url.lower().endswith('.xlsx') or not any(x in url.lower() for x in ('ipoteci','vanzari','tranzactii')) or digest in seen:continue
        seen.add(digest)
        item={'source':url,'capture':stamp,'published':None,'engineEligible':False,'expectedDigest':digest}
        try:
            raw=get('https://web.archive.org/web/'+stamp+'id_/'+url)
            actual=base64.b32encode(hashlib.sha1(raw).digest()).decode()
            if actual!=digest:raise ValueError('CDX digest mismatch')
            name=digest+'.xlsx';(root/name).write_bytes(raw)
            book=load_workbook(io.BytesIO(raw),read_only=True,data_only=True)
            item.update(file=name,sha256=hashlib.sha256(raw).hexdigest(),sheets={s.title:[[str(v) if v is not None else None for v in row] for row in s.values] for s in book})
        except Exception as e:item['error']=str(e)
        report.append(item)
try:
    raw=get('https://data.gov.ro/api/3/action/package_show?id=2cd9fd3d-bc11-4dc1-aa86-6fa50b07971d')
    pkg=json.loads(raw)['result'];(root/'catalogue.json').write_bytes(raw)
    for r in pkg['resources']:
        item={'source':r['url'],'resourceId':r['id'],'published':None,'engineEligible':False}
        try:
            raw=get(r['url']);name=r['id']+'.bin';(root/name).write_bytes(raw);item.update(file=name,sha256=hashlib.sha256(raw).hexdigest())
        except Exception as e:item['error']=str(e)
        report.append(item)
except Exception as e:report.append({'catalogueError':str(e)})
(root/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps([{k:v for k,v in x.items() if k!='sheets'} for x in report],ensure_ascii=False))
if not any('sheets' in x for x in report):raise SystemExit('No verified workbook recovered')
