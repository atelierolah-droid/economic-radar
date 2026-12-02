import csv, io, json, urllib.request, collections, pathlib
BASE='https://api-ins.gov2.ro'
def get(path):
    with urllib.request.urlopen(BASE+path,timeout=120) as r: return r.read()
generation=json.loads(get('/api/health'))['generation']['id']
specs=[('LOC108A_judete_lunar_numar','CATEGORY','Cladiri rezidentiale (exclusiv cele pentru colectivitati)'),('LOC108A_judete_lunar_metri_patrati_suprafata_utila','CATEGORY','Cladiri rezidentiale (exclusiv cele pentru colectivitati)'),('LOC104A_judete','SURSE_DE_FINANTARE',None)]
series=collections.defaultdict(lambda:[[],[],[]])
for i,(code,col,category) in enumerate(specs):
    rows=list(csv.DictReader(io.StringIO(get('/api/datasets/'+code+'/download?format=csv').decode('utf-8-sig'))))
    if len(rows)<[60660,60662,7303][i]: raise ValueError('Incomplete export '+code)
    sums=collections.defaultdict(int); seen=set()
    for r in rows:
        if r[col] not in ([category] if category else ['Din fonduri private','Din fonduri publice']): continue
        if r['RESIDENCE'] not in ['Urban','Rural']: continue
        k,p=r['REF_AREA'],r['TIME_PERIOD']
        key=(k,p,r['RESIDENCE'],r[col])
        if key in seen: raise ValueError('Duplicate '+str(key))
        seen.add(key)
        v=float(r['OBS_VALUE'])
        if not v.is_integer() or v<0: raise ValueError('Invalid observation')
        sums[k,p]+=int(v)
    # Historical Bucharest including SAI is a distinct geography. Reject overlapping national aggregation.
    byperiod=collections.defaultdict(set)
    for k,p in sums: byperiod[p].add(k)
    for p,areas in byperiod.items():
        if 'Mun. Bucuresti -incl. SAI' in areas and ('Municipiul Bucuresti' in areas or 'Ilfov' in areas):
            raise ValueError('Overlapping historical geography '+p)
    national=collections.defaultdict(int)
    for (k,p),v in sorted(sums.items()):
        series[k][i].append([p,v]);national[p]+=v
    series['NATIONAL'][i]=sorted(national.items())
    print(code,len(rows),len(national),min(national),max(national))
if json.loads(get('/api/health'))['generation']['id']!=generation: raise ValueError('Generation changed during export')
out={'generation':generation,'series':dict(series)}
pathlib.Path('ins_history.json.tmp').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
pathlib.Path('ins_history.json.tmp').replace('ins_history.json')
