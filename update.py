import json, urllib.request, urllib.parse, datetime, pathlib, csv, io, math
P=pathlib.Path('data.json')
d=json.loads(P.read_text()) if P.exists() else {}
def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=40) as r: return r.read().decode('utf-8-sig')
def update(key,fn):
    try:
        data,source=fn(); d[key]={'data':data,'source':source,'updated':now(),'error':None}
    except Exception as e:
        d.setdefault(key,{'data':None})['error']=str(e); print(key, str(e))
def gold():
    errors=[]
    for host in ['query1.finance.yahoo.com','query2.finance.yahoo.com']:
        try:
            j=json.loads(get('https://'+host+'/v8/finance/chart/GC%3DF?range=1y&interval=1d'))['chart']['result'][0]
            out=[{'date':datetime.datetime.fromtimestamp(t,datetime.timezone.utc).date().isoformat(),'price':p} for t,p in zip(j['timestamp'],j['indicators']['quote'][0]['close']) if p is not None and math.isfinite(p) and p>0]
            if not out: raise ValueError('Empty futures history')
            return out,'Yahoo Finance GC=F · gold futures, USD/oz'
        except Exception as e: errors.append(str(e))
    try:
        rows=csv.DictReader(io.StringIO(get('https://stooq.com/q/d/l/?s=xauusd&i=d')))
        out=[{'date':r['Date'],'price':float(r['Close'])} for r in rows if r.get('Close') not in (None,'','N/D')]
        if not out: raise ValueError('Empty spot history')
        return sorted(out,key=lambda r:r['date'])[-365:],'Stooq XAU/USD · spot, USD/oz'
    except Exception as e: raise ValueError('Gold sources unavailable: '+ '; '.join(errors+[str(e)]))
def banks():
    q=urllib.parse.urlencode({'fields':'NAME,CITY,STATE,FAILDATE,CERT,RESTYPE','sort_by':'FAILDATE','sort_order':'DESC','limit':1000,'format':'json'})
    obj=json.loads(get('https://api.fdic.gov/banks/failures?'+q))
    out=[]
    for x in obj['data']:
        r=x['data']; date=r.get('FAILDATE','')
        try: dt=datetime.datetime.strptime(date,'%m/%d/%Y')
        except ValueError: dt=datetime.datetime.fromisoformat(date)
        if dt.year>=2024 and r.get('RESTYPE')=='FAILURE': out.append(r)
    if not out: raise ValueError('Empty FDIC results')
    return out,'FDIC BankFind API · failures since 2024'
update('gold',gold); update('banks',banks)
from monitor_ro import collect
old=d.get('insolvencies',{})
try:
    last=old.get('updated')
    if not last or datetime.datetime.fromisoformat(last).date()!=datetime.datetime.now(datetime.timezone.utc).date() or old.get('error'):
        rows,source,errors=collect(old.get('data'))
        d['insolvencies']={'data':rows,'source':source,'updated':now(),'error':'; '.join(errors) or None}
except Exception as e:
    d['insolvencies']={**old,'error':str(e)}
from onrc import collect as collect_onrc
old_onrc=d.get('onrc',{})
try:
    last=old_onrc.get('attempted','')[:10]
    if last!=now()[:10] or old_onrc.get('error') or not old_onrc.get('data'):
        print('ONRC: starting import', flush=True)
        old_onrc['attempted']=now()
        result=collect_onrc(old_onrc.get('data'))
        d['onrc']={'data':result,'updated':now(),'attempted':now(),'error':None}
    else:
        print('ONRC: already updated today', flush=True)
except Exception as e:
    d['onrc']={**old_onrc,'error':str(e)}; print('ONRC:',e)
P.write_text(json.dumps(d,ensure_ascii=False,indent=2))
