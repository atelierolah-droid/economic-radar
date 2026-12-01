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
    today=datetime.datetime.now(datetime.timezone.utc).date()
    try: cutoff=today.replace(year=today.year-6)
    except ValueError: cutoff=today.replace(year=today.year-6,day=28)
    start=int(datetime.datetime.combine(cutoff,datetime.time.min,tzinfo=datetime.timezone.utc).timestamp())
    end=int(datetime.datetime.now(datetime.timezone.utc).timestamp())+86400
    def validate(out):
        out=sorted((r for r in out if cutoff.isoformat()<=r['date']<=today.isoformat() and math.isfinite(r['price']) and r['price']>0),key=lambda r:r['date'])
        if not out or datetime.date.fromisoformat(out[0]['date'])>cutoff+datetime.timedelta(days=14) or datetime.date.fromisoformat(out[-1]['date'])<today-datetime.timedelta(days=10): raise ValueError('Incomplete six-year gold history')
        return out
    errors=[]
    for host in ['query1.finance.yahoo.com','query2.finance.yahoo.com']:
        try:
            j=json.loads(get('https://'+host+'/v8/finance/chart/GC%3DF?period1='+str(start)+'&period2='+str(end)+'&interval=1d'))['chart']['result'][0]
            out=[{'date':datetime.datetime.fromtimestamp(t,datetime.timezone.utc).date().isoformat(),'price':p} for t,p in zip(j['timestamp'],j['indicators']['quote'][0]['close']) if p is not None and math.isfinite(p) and p>0]
            if not out: raise ValueError('Empty futures history')
            return validate(out),'Yahoo Finance GC=F · gold futures, USD/oz'
        except Exception as e: errors.append(str(e))
    try:
        rows=csv.DictReader(io.StringIO(get('https://stooq.com/q/d/l/?s=xauusd&i=d')))
        out=[{'date':r['Date'],'price':float(r['Close'])} for r in rows if r.get('Close') not in (None,'','N/D')]
        if not out: raise ValueError('Empty spot history')
        return validate(out),'Stooq XAU/USD · spot, USD/oz'
    except Exception as e: raise ValueError('Gold sources unavailable: '+ '; '.join(errors+[str(e)]))
def banks():
    from html.parser import HTMLParser
    import re
    errors=[]
    def parsedate(value):
        for fmt in ('%m/%d/%Y','%Y-%m-%d','%B %d, %Y','%b %d, %Y'):
            try: return datetime.datetime.strptime(value.strip(),fmt).date()
            except ValueError: pass
        raise ValueError('Unknown FDIC date: '+value)
    records={}
    def add(row):
        dt=parsedate(row['FAILDATE'])
        if dt.year<2024: return
        cert=int(row['CERT'])
        row={**row,'CERT':cert,'FAILDATE':dt.isoformat(),'RESTYPE':'FAILURE'}
        records[(cert,dt)]=row
    for row in d.get('banks',{}).get('data') or []:
        add(row)
    sources=[]
    try:
        q=urllib.parse.urlencode({'fields':'NAME,CITY,STATE,FAILDATE,CERT,RESTYPE','sort_by':'FAILDATE','sort_order':'DESC','limit':1000,'format':'json'})
        obj=json.loads(get('https://api.fdic.gov/banks/failures?'+q))
        for x in obj['data']:
            row=x['data']
            if row.get('RESTYPE')=='FAILURE': add(row)
        sources.append('FDIC BankFind API')
    except Exception as e: errors.append('API: '+str(e))
    class Tables(HTMLParser):
        def __init__(self):
            super().__init__(convert_charrefs=True)
            self.rows=[]; self.row=None; self.cell=None
        def handle_starttag(self,tag,attrs):
            if tag=='tr': self.row=[]
            elif tag in ('td','th') and self.row is not None: self.cell=[]
        def handle_data(self,data):
            if self.cell is not None: self.cell.append(data)
        def handle_endtag(self,tag):
            if tag in ('td','th') and self.cell is not None:
                self.row.append(' '.join(''.join(self.cell).split())); self.cell=None
            elif tag=='tr' and self.row is not None:
                self.rows.append(self.row); self.row=None
    try:
        parser=Tables(); parser.feed(get('https://www.fdic.gov/bank-failures/failed-bank-list'))
        header=None; found=[]
        for row in parser.rows:
            normalized=[re.sub(r'[^a-z]','',x.lower()) for x in row]
            if all(any(k in x for x in normalized) for k in ('bankname','city','cert','closingdate')):
                header=[next(i for i,x in enumerate(normalized) if k in x) for k in ('bankname','city','cert','closingdate')]
                continue
            if header is None or len(row)<=max(header): continue
            name,city,cert,closed=(row[i] for i in header)
            if not cert.isdigit(): continue
            dt=parsedate(closed)
            if dt.year>=2024: found.append({'NAME':name,'CITY':city,'CERT':int(cert),'FAILDATE':dt.isoformat(),'RESTYPE':'FAILURE'})
        if not found: raise ValueError('No recent rows parsed from official FDIC table')
        for row in found: add(row)
        sources.append('lista oficială FDIC')
    except Exception as e: errors.append('Lista oficială: '+str(e))
    if not sources: raise ValueError('; '.join(errors))
    if not records: raise ValueError('Empty FDIC results')
    if errors: print('FDIC partial coverage:', '; '.join(errors))
    return sorted(records.values(),key=lambda r:r['FAILDATE'],reverse=True),' + '.join(sources)+' · din 2024'+(' · verificare incompletă: '+'; '.join(errors) if errors else '')
update('gold',gold)
def gold_ron():
    import bisect
    rows=d.get('gold',{}).get('data')
    if not rows: raise ValueError('Gold history unavailable')
    start=datetime.date.fromisoformat(rows[0]['date'])-datetime.timedelta(days=10)
    end=datetime.date.fromisoformat(rows[-1]['date'])
    url='https://api.frankfurter.dev/v1/'+start.isoformat()+'..'+end.isoformat()+'?base=USD&symbols=RON'
    rates=json.loads(get(url))['rates']
    days=sorted(k for k,v in rates.items() if isinstance(v.get('RON'),(int,float)) and v['RON']>0)
    out=[]
    for row in rows:
        i=bisect.bisect_right(days,row['date'])-1
        if i<0 or (datetime.date.fromisoformat(row['date'])-datetime.date.fromisoformat(days[i])).days>7: raise ValueError('Missing historical USD/RON rate: '+row['date'])
        rate=rates[days[i]]['RON']
        out.append({'date':row['date'],'price':row['price']*rate/31.1034768,'usd_price':row['price'],'fx_rate':rate,'fx_date':days[i]})
    if d['gold'].get('error'): raise ValueError(d['gold']['error'])
    return out,d['gold']['source']+' · Frankfurter USD/RON (ECB reference rates)'
update('gold_ron',gold_ron)
update('banks',banks)
def market_window():
    end=datetime.datetime.now(datetime.timezone.utc).date()
    try: start=end.replace(year=end.year-6)
    except ValueError: start=end.replace(year=end.year-6,day=28)
    return start,end
def brent():
    start,end=market_window()
    a=int(datetime.datetime.combine(start,datetime.time.min,tzinfo=datetime.timezone.utc).timestamp())
    b=int(datetime.datetime.now(datetime.timezone.utc).timestamp())+86400
    errors=[]
    for host in ('query1.finance.yahoo.com','query2.finance.yahoo.com'):
        try:
            j=json.loads(get('https://'+host+'/v8/finance/chart/BZ%3DF?period1='+str(a)+'&period2='+str(b)+'&interval=1d'))['chart']['result'][0]
            rows=[{'date':datetime.datetime.fromtimestamp(t,datetime.timezone.utc).date().isoformat(),'price':p} for t,p in zip(j['timestamp'],j['indicators']['quote'][0]['close']) if p is not None and math.isfinite(p) and p>0]
            if not rows: raise ValueError('Empty Brent history')
            return rows,'Yahoo Finance BZ=F · contracte futures Brent'
        except Exception as e: errors.append(str(e))
    raise ValueError('; '.join(errors))
def fuel(symbol, label):
    start,end=market_window()
    a=int(datetime.datetime.combine(start,datetime.time.min,tzinfo=datetime.timezone.utc).timestamp())
    b=int(datetime.datetime.now(datetime.timezone.utc).timestamp())+86400
    errors=[]
    for host in ('query1.finance.yahoo.com','query2.finance.yahoo.com'):
        try:
            j=json.loads(get('https://'+host+'/v8/finance/chart/'+urllib.parse.quote(symbol,safe='')+'?period1='+str(a)+'&period2='+str(b)+'&interval=1d'))['chart']['result'][0]
            rows=[{'date':datetime.datetime.fromtimestamp(t,datetime.timezone.utc).date().isoformat(),'price':p/3.785411784} for t,p in zip(j['timestamp'],j['indicators']['quote'][0]['close']) if p is not None and math.isfinite(p) and p>0]
            if len(rows)<2: raise ValueError('Empty fuel history')
            return rows,'Yahoo Finance '+symbol+' · '+label+' · USD/litru, conversie din USD/galon SUA'
        except Exception as e: errors.append(str(e))
    raise ValueError('; '.join(errors))
def eur_ron():
    start,end=market_window()
    url='https://data-api.ecb.europa.eu/service/data/EXR/D.RON.EUR.SP00.A?startPeriod='+start.isoformat()+'&endPeriod='+end.isoformat()+'&format=csvdata'
    rows=[{'date':r['TIME_PERIOD'],'price':float(r['OBS_VALUE'])} for r in csv.DictReader(io.StringIO(get(url))) if r.get('OBS_VALUE') and r.get('TIME_PERIOD')]
    if not rows: raise ValueError('Empty ECB exchange rate history')
    return sorted(rows,key=lambda r:r['date']),'BCE · curs de referință EUR/RON'
update('brent',brent)
update('eur_ron',eur_ron)
update('gasoline',lambda: fuel('RB=F','RBOB gasoline futures, NYMEX'))
update('diesel',lambda: fuel('HO=F','NY Harbor ULSD futures, NYMEX'))

old=d.get('insolvencies',{})
try:
    from monitor_ro import collect
    last=old.get('updated')
    if not last or datetime.datetime.fromisoformat(last).date()!=datetime.datetime.now(datetime.timezone.utc).date() or old.get('error'):
        rows,source,errors=collect(old.get('data'))
        d['insolvencies']={'data':rows,'source':source,'updated':now(),'error':'; '.join(errors) or None}
except Exception as e:
    d['insolvencies']={**old,'error':str(e)}
ONRC_URL = 'https://github.com/atelierolah-droid/economic-radar/blob/main/onrc_result.json'
ONRC_FILE = pathlib.Path(__file__).resolve().parent / 'onrc_result.json'
old_onrc = d.get('onrc', {})
try:
    result = json.loads(ONRC_FILE.read_text(encoding="utf-8-sig"))
    if result.get('status') == 'awaiting_first_analysis':
        previous = old_onrc.get('data')
        if isinstance(previous, dict) and previous.get('dataset_signature'):
            d['onrc'] = {**old_onrc, 'attempted': now(), 'error': 'Source awaiting analysis; previous snapshot retained'}
        else:
            d['onrc'] = {'data': None, 'status': 'awaiting_first_analysis', 'attempted': now(), 'error': None}
    else:
        for key in ('total_firme_romania', 'total_dezvoltatori_identificati'):
            if type(result.get(key)) is not int or result[key] < 0:
                raise ValueError('Invalid ONRC count: ' + key)
        for key in ('statistici_nationale', 'statistici_judete'):
            if not isinstance(result.get(key), dict):
                raise ValueError('Invalid ONRC statistics: ' + key)
        if not result.get('snapshot_date') or not result.get('dataset_signature'):
            raise ValueError('Missing ONRC snapshot metadata')
        d['onrc'] = {'data': result, 'source': ONRC_URL, 'updated': now(), 'attempted': now(), 'error': None}
except Exception as e:
    d['onrc'] = {**old_onrc, 'attempted': now(), 'error': str(e)}
    print('ONRC:', e)
# Preserve one aggregate snapshot per ONRC publication date.
# Stored in data.json so the existing workflow persists it automatically.
history = d.get('onrc_history', [])
if not isinstance(history, list):
    raise ValueError('Invalid ONRC history; refusing to overwrite it')
by_date = {row['snapshot_date']: row for row in history}
archive = ONRC_FILE.with_name('onrc_history.json')
if archive.exists():
    for row in json.loads(archive.read_text(encoding='utf-8-sig')):
        date = datetime.date.fromisoformat(row['snapshot_date']).isoformat()
        if row.get('dataset_signature') and all(type(row.get(k)) is int and row[k]>=0 for k in ('total_firme_romania','total_dezvoltatori_identificati','insolventa','faliment')):
            by_date.setdefault(date,row)
for snapshot in (old_onrc.get('data'), d.get('onrc', {}).get('data')):
    if not isinstance(snapshot, dict) or not snapshot.get('dataset_signature'):
        continue
    date = snapshot.get('snapshot_date')
    counts = snapshot.get('statistici_nationale')
    if not isinstance(counts, dict) or not date:
        continue
    try:
        date = datetime.date.fromisoformat(date).isoformat()
    except (ValueError, TypeError):
        continue
    row = {'snapshot_date': date, 'dataset_signature': snapshot['dataset_signature'],
           'total_firme_romania': snapshot.get('total_firme_romania'),
           'total_dezvoltatori_identificati': snapshot.get('total_dezvoltatori_identificati'),
           'insolventa': counts.get('insolventa', 0), 'faliment': counts.get('faliment', 0)}
    if all(type(row[k]) is int and row[k] >= 0 for k in ('total_firme_romania', 'total_dezvoltatori_identificati', 'insolventa', 'faliment')):
        by_date[date] = row
d['onrc_history'] = [by_date[k] for k in sorted(by_date)]

tmp = P.with_suffix('.tmp')
tmp.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding='utf-8')
tmp.replace(P)
