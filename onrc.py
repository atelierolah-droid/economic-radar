import time, csv, datetime as dt, json, pathlib, re, tempfile, unicodedata, urllib.request, urllib.parse, shutil
BASE='https://data.gov.ro'
F='c2c88c9d-4824-45f1-90ec-656f1c0d8785'; N='238b4f02-19a5-446d-b4dc-780c4f3e88aa'
IDS={'od_firme':(F,'869eac01-8480-4ac6-a18d-d0f044b0db80'),'od_caen_autorizat':(F,'7fb7f999-fb50-41cb-9a7e-ca3c8fb28a7c'),'od_stare_firma':(F,'6cf3a51a-aac2-42e5-aee1-41326b3a9aaa'),'n_versiune_caen':(N,'b4fc3a40-9bc3-47fd-898a-1a1063338d2f'),'n_stare_firma':(N,'90bb0080-6caf-4cda-88e3-25e01681648b'),'n_caen':(N,'d48734e4-8961-49f9-ba6f-2e208161ce55')}
def norm(s): return re.sub(r'[^A-Z0-9]+','_',unicodedata.normalize('NFKD',str(s).upper()).encode('ascii','ignore').decode()).strip('_')
def request(url, timeout=60): return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'EconomicRadar/4'}),timeout=timeout)
def discover():
    urls={k:f'{BASE}/dataset/{p}/resource/{r}/download/{k}.csv' for k,(p,r) in IDS.items()}; date='2026-11-04'
    try:
        q=urllib.parse.urlencode({'q':'organization:onrc','rows':100,'sort':'metadata_modified desc'})
        with request(BASE+'/api/3/action/package_search?'+q) as r: packages=json.load(r)['result']['results']
        groups={}
        for p in packages:
            m=re.search(r'(\d{2})[.\-](\d{2})[.\-](\d{4})',p.get('title','')+' '+p.get('name',''))
            if not m: continue
            day=f'{m[3]}-{m[2]}-{m[1]}'
            for res in p.get('resources',[]):
                k=norm(res.get('name','')).removesuffix('_CSV').lower()
                if k in IDS and res.get('url','').startswith('https://data.gov.ro/'): groups.setdefault(day,{})[k]=res['url']
        for day,links in sorted(groups.items(),reverse=True):
            if day>=date and set(links)==set(IDS): return day,links,None
        return date,urls,'No newer complete matching edition discovered; using supplied snapshot.'
    except Exception as e: return date,urls,'Discovery failed: '+str(e)
def rows(path):
    with open(path,'rb') as f: sample=f.read(65536)
    if sample.startswith((b'\xff\xfe',b'\xfe\xff')): enc='utf-16'
    else:
        for enc in ('utf-8-sig','cp1250','latin1'):
            try: sample.decode(enc,errors='strict'); break
            except UnicodeDecodeError: pass
    with open(path,encoding=enc,newline='') as f:
        header=f.readline()
        if not header.strip() or header.lstrip().startswith('<'):
            raise ValueError(f'{path.name}: empty file or HTML response')
        options=[(len(next(csv.reader([header],delimiter=d))),d) for d in ('^',';','|',',','\t')]
        count,delimiter=max(options,key=lambda item:(item[0],item[1]=='^'))
        if count<2: raise ValueError(f'{path.name}: unrecognized CSV header: {header[:250]!r}')
        f.seek(0)
        reader=csv.DictReader(f,delimiter=delimiter)
        headers=[norm(x) for x in reader.fieldnames or []]
        print(path.name,'delimiter:',repr(delimiter),'encoding:',enc,'columns:',headers,flush=True)
        yield headers
        for r in reader:
            if None in r or any(v is None for v in r.values()):
                raise ValueError(f'{path.name}: malformed CSV record at line {reader.line_num}')
            yield {norm(k):str(v or '').strip() for k,v in r.items()}
def col(headers,*names):
    for n in names:
        if n in headers:return n
    raise ValueError(f'Expected {names}; actual columns {headers}')
def read(path):
    it=rows(path); return next(it),it
ID=('COD_INMATRICULARE','NR_INMATRICULARE','NUMAR_INMATRICULARE','NR_REG_COM','CUI','COD_UNIC_INREGISTRARE','ID_FIRMA')
STATE=('COD_STARE_FIRMA','COD_STARE','STARE_FIRMA','COD')
CAEN=('COD_CAEN','CAEN','CLASA_CAEN','COD_CLASA_CAEN','CLASA','COD')
DESC=('DENUMIRE','DENUMIRE_STARE_FIRMA','DENUMIRE_STARE','DESCRIERE','DESCRIERE_STARE','STARE_FIRMA','DENUMIRE_CAEN','DENUMIRE_CLASA_CAEN')
def classify(s):
    return {'INSOLVENTA':'Insolvency','FALIMENT':'Bankruptcy','REORGANIZARE_JUDICIARA':'Reorganization'}.get(norm(s))
def process(paths):
    h,it=read(paths['n_stare_firma']); k=col(h,*STATE); v=col(h,*DESC); states={r[k]:r[v] for r in it}; print('State labels:',states,flush=True)
    if not any(classify(x) for x in states.values()):raise ValueError('No recognizable insolvency labels')
    h,it=read(paths['n_caen']); k=col(h,*CAEN); v=col(h,*DESC); codes={r[k] for r in it if r[k] in ('4110','6812') and 'DEZVOLT' in norm(r[v])};
    if not codes:raise ValueError('No verified development CAEN codes')
    h,it=read(paths['n_versiune_caen']); list(it)
    h,it=read(paths['od_caen_autorizat']); ident=col(h,*ID); code=col(h,*CAEN); candidates={r[ident] for r in it if r[code] in codes and r[ident]}
    if not candidates:raise ValueError('No matching authorized companies')
    h,it=read(paths['od_stare_firma']); sid=col(h,ident); sc=col(h,*STATE); affected={}; unknown=set(); priority={'Insolvency':1,'Reorganization':2,'Bankruptcy':3}
    for r in it:
        if r[sid] not in candidates:continue
        label=states.get(r[sc]);
        if label is None:unknown.add(r[sc]);continue
        status=classify(label)
        if status and priority[status]>priority.get(affected.get(r[sid],{}).get('status'),0):affected[r[sid]]={'status':status,'label':label}
    if unknown:raise ValueError('Unknown state codes: '+str(sorted(unknown)[:30]))
    h,it=read(paths['od_firme']); fid=col(h,ident); name=col(h,'DENUMIRE','DENUMIRE_FIRMA','NUME_FIRMA'); county=next((x for x in ('JUDET','DENUMIRE_JUDET','COD_JUDET','JUDET_SEDIU_SOCIAL') if x in h),None); found=set(); out=[]
    for r in it:
        i=r[fid]
        if i not in candidates or i in found:continue
        found.add(i)
        if i in affected:out.append({'id':i,'company':r[name],'county':r[county] if county else '',**affected[i]})
    if len(found)<len(candidates)*.95 or set(affected)-found:raise ValueError(f'Incomplete company join: {len(found)}/{len(candidates)}')
    return {'total':len(found),'authorized_ids':len(candidates),'rows':sorted(out,key=lambda r:r['company']),'counts':{s:sum(r['status']==s for r in out) for s in priority},'county_field':county,'codes':sorted(codes)}
def download(url, path):
    if path.exists() and path.stat().st_size:
        print('Reusing', path.name, flush=True)
        return
    partial=path.with_suffix('.part')
    for attempt in range(1,4):
        try:
            print(f'Downloading {path.name} ({attempt}/3)', flush=True)
            with request(url, timeout=300) as r, partial.open('wb') as f:
                expected=r.headers.get('Content-Length')
                shutil.copyfileobj(r,f, length=1024*1024)
            if not partial.stat().st_size or (expected and partial.stat().st_size!=int(expected)):
                raise ValueError('Empty or incomplete download')
            it=rows(partial)
            try: next(it)
            finally: it.close()
            partial.replace(path)
            return
        except Exception as e:
            partial.unlink(missing_ok=True)
            print(f'{path.name}: attempt {attempt}: {e}', flush=True)
            if attempt==3: raise RuntimeError(f'{path.name}: {e}') from e
            time.sleep(10*attempt)

def collect(old):
    day,urls,warning=discover()
    if old and old.get('edition','')>=day:
        if warning and warning.startswith('Discovery failed:'): raise RuntimeError(warning)
        return {**old,'discovery_warning':warning}
    with tempfile.TemporaryDirectory() as tmp:
        paths={}
        for k in ('n_stare_firma','n_caen','n_versiune_caen','od_caen_autorizat','od_stare_firma','od_firme'):
            p=pathlib.Path(tmp)/(k+'.csv')
            local=pathlib.Path(__file__).resolve().parent/'onrc_reference'/(k+'.csv')
            if day=='2026-11-04' and k.startswith('n_') and local.exists():
                shutil.copyfile(local,p)
                print('Using bundled reference',k,flush=True)
            else:
                download(urls[k],p)
            paths[k]=p
            if k=='n_stare_firma':
                h,it=read(p); a=col(h,*STATE); b=col(h,*DESC)
                if not any(classify(r[b]) for r in it): raise ValueError('No recognizable insolvency labels')
                it.close()
            elif k=='n_caen':
                h,it=read(p); a=col(h,*CAEN); b=col(h,*DESC)
                if not any(r[a] in ('4110','6812') and 'DEZVOLT' in norm(r[b]) for r in it): raise ValueError('No verified development CAEN codes')
                it.close()
        result=process(paths)
    previous={r['id'] for r in (old or {}).get('rows',[])}
    result.update(edition=day,discovery_warning=warning,new_count=sum(r['id'] not in previous for r in result['rows']) if old else None,history=((old or {}).get('history',[])+[{'date':day,'total':result['total'],**result['counts']}])[-120:])
    return result
