"""Reproduce the previous edition before adding another aggregate. Raw files stay outside git."""
from pathlib import Path
from collections import Counter,defaultdict
import hashlib,json,sys,datetime
codes={'radiere':[1084],'functionare':[1048],'faliment':[1070],'incidenta_legii_insolventei':[1083,1139],'dizolvare':[1049],'lichidare':[1052],'insolventa':[1107],'activitate_suspendata':[1074],'reorganizare_judiciara':[1057]}
def read(prefix):
    package=json.loads(Path(prefix).read_text())['result']
    dig=hashlib.sha256()
    def rows(name):
        filename='od_'+name+'.csv'
        f=Path(prefix+filename)
        resource=next(x for x in package['resources'] if x['url'].endswith('/'+filename))
        if f.stat().st_size!=resource['size']: raise ValueError(filename)
        with f.open('rb') as stream:
            for i,line in enumerate(stream):
                dig.update(line)
                if i:yield line.rstrip(b'\r\n')
    seen=set()
    dev={l.split(b'^')[0] for l in rows('caen_autorizat') if l.endswith((b'^4110^2',b'^6812^3'))}
    status=defaultdict(set)
    events={1107:set(),1070:set()}
    for line in rows('stare_firma'):
        rid,c=line.split(b'^');code=int(c)
        seen.add(rid)
        if rid in dev:status[rid].add(code)
        if code in events:events[code].add(rid)
    matched={rid for rid in dev if rid in seen}
    if matched!=dev:raise ValueError('Missing status')
    counties={}
    unique=set()
    for line in rows('firme'):

        a=line.split(b'^',8)
        if len(a)>7 and a[2]:
            unique.add(a[2])
            if a[2] in dev:counties.setdefault(a[2],a[7].decode().upper() or 'NECUNOSCUT')
    total=len(unique)
    del unique
    if dev!=counties.keys():raise ValueError(len(dev-counties.keys()))
    counters=defaultdict(Counter)
    for rid,county in counties.items():
        for key in ['national',county]:
            counters[key]['total']+=1
            for name,ids in codes.items():
                if status[rid].intersection(ids):counters[key][name]+=1
    national=counters.pop('national')
    print(package['name'],total,len(dev),national,Counter(c for s in status.values() for c in s).most_common(20),flush=True)
    return dict(total_firme_romania=total,total_identificatori_caen=len(dev),total_dezvoltatori_identificati=len(dev),identificatori_necorelati=0,statistici_nationale=national,statistici_judete=dict(sorted(counters.items())),dataset_id=package['id'],dataset_signature=dig.hexdigest(),source_url='https://data.gov.ro/dataset/'+package['id']),events,dev,seen
if __name__=='__main__':
    ref=json.load(open('onrc_2026_11_04.json'))
    prev,e1,d1,seen1=read(sys.argv[1])
    print('county differences',[(k,v['total'],prev['statistici_judete'].get(k,{}).get('total')) for k,v in ref['statistici_judete'].items() if v!=prev['statistici_judete'].get(k)][:5],flush=True)
    curr,e2,d2,seen2=read(sys.argv[2])
    # Only IDs present in both status editions count as changes.
    changes=[(e2[k]-e1[k])&seen1 for k in (1107,1070)]
    interval=['2026-11-04','2026-12-03',29,[len(c) for c in changes],[len(c&d2) for c in changes]]
    if interval not in json.load(open('onrc_monthly_v90.json'))['intervals']:raise ValueError(interval)
    if curr['dataset_id']!='23742402-21db-4b9d-a535-07edf8a4a63c' or prev['dataset_id']!=ref['dataset_id']:raise ValueError('Unexpected edition')
    for key in ['total_firme_romania','statistici_nationale','statistici_judete']:
        if prev[key]!=ref[key]:raise ValueError(key)
    out={**ref,**curr,'snapshot_date':'2026-12-03','generated_at':datetime.datetime.now(datetime.timezone.utc).isoformat()}
    Path(sys.argv[3]).write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
