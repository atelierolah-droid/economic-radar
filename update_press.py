import json, re, html, concurrent.futures
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from urllib.request import Request, urlopen
from urllib.parse import urlencode, urlsplit
from xml.etree import ElementTree as ET
from pathlib import Path
SOURCES={'Ziarul Financiar':'zf.ro','Economica.net':'economica.net','Profit.ro':'profit.ro','Economedia':'economedia.ro','HotNews':'hotnews.ro','Money.ro':'money.ro'}
INTERNATIONAL={'Reuters':'reuters.com','Financial Times':'ft.com','CNBC':'cnbc.com','BBC':'bbc.com','Associated Press':'apnews.com','IMF':'imf.org','ECB':'ecb.europa.eu'}
TOPICS={'Avertismente de recesiune':r'recesi|recession|economic contraction|contracți[ea] economic','Imobiliare și construcții':'imobiliare|construc|autoriza|locuin|dezvoltator|housing|property|real estate|mortgage','Companii și insolvențe':'insolven|faliment|compani|firme|bankrupt|default|layoff','Bănci și creditare':'banc|credit|dobând|robor|bnr|bank|interest rate|federal reserve|central bank','Macroeconomie':'economie|pib|recesi|infla|deficit|șomaj|consum|industri|econom|gdp|recession|unemployment|growth|tariff|trade','Energie și piețe':'energie|petrol|gaze|energy|oil|gas|brent|stocks|markets'}
def collect(item):
 name,domain=item
 international=name in INTERNATIONAL
 region='international' if international else 'romania'
 q='site:'+domain+' (economie OR insolvență OR imobiliare OR inflație OR PIB OR creditare OR recesiune) when:14d'
 if international:q='site:'+domain+' (economy OR recession OR inflation OR banking OR housing OR oil OR GDP) when:14d'
 url='https://news.google.com/rss/search?'+urlencode({'q':q,'hl':'en-US' if international else 'ro','gl':'US' if international else 'RO','ceid':'US:en' if international else 'RO:ro'})
 with urlopen(Request(url,headers={'User-Agent':'EconomicRadar/1.0'}),timeout=20) as r: root=ET.fromstring(r.read(3000000))
 rows=[]
 for node in root.findall('./channel/item'):
  title=html.unescape(node.findtext('title','')).strip()
  link=node.findtext('link','')
  source=node.find('source')
  host=urlsplit(source.get('url','')).hostname if source is not None else None
  if not host or not (host==domain or host.endswith('.'+domain)) or urlsplit(link).scheme!='https' or urlsplit(link).hostname!='news.google.com':continue
  try: date=parsedate_to_datetime(node.findtext('pubDate','')).astimezone(timezone.utc)
  except (ValueError,TypeError):continue
  now=datetime.now(timezone.utc)
  if not title or date<now-timedelta(days=14) or date>now:continue
  topics=[k for k,v in TOPICS.items() if re.search(v,title,re.I)]
  if topics:rows.append({'title':title,'url':link,'source':name,'published':date.isoformat(),'topics':topics,'region':region})
 return rows
def main():
 p=Path('press.json')
 try: old=json.loads(p.read_text())
 except (OSError,ValueError):old={}
 items=[]; status={}
 with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
  futures={pool.submit(collect,x):x[0] for x in {**SOURCES,**INTERNATIONAL}.items()}
  for f in concurrent.futures.as_completed(futures):
   name=futures[f]
   try:
    rows=f.result();items.extend(rows);status[name]={'ok':True,'count':len(rows)}
   except Exception as e:
    status[name]={'ok':False,'error':str(e)[:180]}
    for row in old.get('items',[]):
     if row.get('source')==name:
      try:
       if datetime.fromisoformat(row['published'])>=datetime.now(timezone.utc)-timedelta(days=14):items.append({**row,'region':'international' if name in INTERNATIONAL else 'romania'})
      except (ValueError,KeyError):pass
 for row in items:
  if re.search(TOPICS['Avertismente de recesiune'],row['title'],re.I):
   row['topics']=list(dict.fromkeys([*row.get('topics',[]),'Avertismente de recesiune']))
 unique={}
 for row in sorted(items,key=lambda x:x['published'],reverse=True):unique.setdefault(row['title'].casefold(),row)
 p.write_text(json.dumps({'updated':datetime.now(timezone.utc).isoformat(),'sources':status,'items':sorted([r for r in unique.values() if r.get('region')=='romania'][:100]+[r for r in unique.values() if r.get('region')=='international'][:100],key=lambda r:r['published'],reverse=True)},ensure_ascii=False,indent=2))
 print('Press:',len(unique),'articles;',status)
if __name__=='__main__':main()
