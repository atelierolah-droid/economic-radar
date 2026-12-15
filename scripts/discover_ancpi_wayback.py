import json, urllib.request, urllib.parse
from pathlib import Path
out=[]
for host in ('www.ancpi.ro','ancpi.ro'):
    params=[('url',host+'/*'),('from','2017'),('to','2022'),('output','json'),('filter','statuscode:200'),('filter','original:.*(2017|2016|2015|2014|2013).*'),('filter','original:.*(statistic|ipoteci|vanzari|tranzact).*'),('collapse','urlkey'),('fl','timestamp,original,mimetype,digest'),('limit','10000')]
    url='https://web.archive.org/cdx/search/cdx?'+urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(url,timeout=60) as response:
            rows=json.load(response)
        out.append({'host':host,'rows':rows,'query':url,'error':None})
    except Exception as e:
        out.append({'host':host,'rows':[],'query':url,'error':str(e)})
Path('ancpi-wayback-manifest.json').write_text(json.dumps({'engineEligible':False,'captures':out},indent=2))
if not any(len(x['rows'])>1 for x in out):
    raise SystemExit('No original archive candidates recovered')
