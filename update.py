import json, urllib.request, urllib.parse, datetime, pathlib, csv, io
P=pathlib.Path('data.json')
d=json.loads(P.read_text()) if P.exists() else {}
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'EconomicRadar/1.0'}),timeout=40) as r: return r.read().decode('utf-8-sig')
def update(key,fn):
    try: d[key]={'data':fn(),'updated':datetime.datetime.now(datetime.timezone.utc).isoformat(),'error':None}
    except Exception as e: d.setdefault(key,{'data':None})['error']=str(e)
def gold():
    rows=list(csv.DictReader(io.StringIO(get('https://stooq.com/q/d/l/?s=xauusd&i=d'))))
    out=[{'date':r['Date'],'price':float(r['Close'])} for r in rows[-365:] if r.get('Close') and r['Close']!='N/D']
    if not out: raise ValueError('No gold data')
    return out
def banks():
    q=urllib.parse.urlencode({'filters':'FAILDATE:[2024-01-01 TO 2099-12-31]','fields':'NAME,CITY,STATE,FAILDATE,CERT,RESTYPE','sort_by':'FAILDATE','sort_order':'DESC','limit':1000,'format':'json'})
    obj=json.loads(get('https://api.fdic.gov/banks/failures?'+q))
    return [x['data'] for x in obj['data']]
update('gold',gold)
update('banks',banks)
d['insolvencies']={'data':json.loads(pathlib.Path('insolvencies.json').read_text()),'updated':None,'error':None}
P.write_text(json.dumps(d,ensure_ascii=False,indent=2))
