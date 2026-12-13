import json, re, html, concurrent.futures
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from urllib.request import Request, urlopen
from urllib.parse import urlencode, urlsplit
from xml.etree import ElementTree as ET
from pathlib import Path
SOURCES={'Ziarul Financiar':'zf.ro','Economica.net':'economica.net','Profit.ro':'profit.ro','Economedia':'economedia.ro','HotNews':'hotnews.ro','Money.ro':'money.ro'}
TOPICS={'Imobiliare și construcții':'imobiliare|construc|autoriza|locuin|dezvoltator','Companii și insolvențe':'insolven|faliment|compani|firme','Bănci și creditare':'banc|credit|dobând|robor|bnr','Macroeconomie':'economie|pib|recesi|infla|deficit|șomaj|consum|industri'}
def collect(item):
 name,domain=item
 q='site:'+domain+' (economie OR insolvență OR imobiliare OR inflație OR PIB OR creditare) when:14d'
 url='https://news.google.com/rss/search?'+urlencode({'q':q,'hl':'ro','gl':'RO','ceid':'RO:ro'})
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
  if topics:rows.append({'title':title,'url':link,'source':name,'published':date.isoformat(),'topics':topics})
 return rows
def main():
 p=Path('press.json')
 try: old=json.loads(p.read_text())
 except (OSError,ValueError):old={}
 items=[]; status={}
 with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
  futures={pool.submit(collect,x):x[0] for x in SOURCES.items()}
  for f in concurrent.futures.as_completed(futures):
   name=futures[f]
   try:
    rows=f.result();items.extend(rows);status[name]={'ok':True,'count':len(rows)}
   except Exception as e:
    status[name]={'ok':False,'error':str(e)[:180]}
    for row in old.get('items',[]):
     if row.get('source')==name:
      try:
       if datetime.fromisoformat(row['published'])>=datetime.now(timezone.utc)-timedelta(days=14):items.append(row)
      except (ValueError,KeyError):pass
 unique={}
 for row in sorted(items,key=lambda x:x['published'],reverse=True):unique.setdefault(row['title'].casefold(),row)
 p.write_text(json.dumps({'updated':datetime.now(timezone.utc).isoformat(),'sources':status,'items':list(unique.values())[:150]},ensure_ascii=False,indent=2))
 print('Press:',len(unique),'articles;',status)
if __name__=='__main__':main()
