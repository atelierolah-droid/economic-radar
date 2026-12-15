import json, unicodedata, re
from pathlib import Path
def norm(s):
    return re.sub(r'[^A-Z]','',unicodedata.normalize('NFKD',str(s).upper()).encode('ascii','ignore').decode())
COUNTIES=set('ALBA ARAD ARGES BACAU BIHOR BISTRITANASAUD BOTOSANI BRAILA BRASOV BUCURESTI BUZAU CALARASI CARASSEVERIN CLUJ CONSTANTA COVASNA DAMBOVITA DOLJ GALATI GIURGIU GORJ HARGHITA HUNEDOARA IALOMITA IASI ILFOV MARAMURES MEHEDINTI MURES NEAMT OLT PRAHOVA SALAJ SATUMARE SIBIU SUCEAVA TELEORMAN TIMIS TULCEA VALCEA VASLUI VRANCEA'.split())
def count(v):
    if type(v) not in (int,float) or v<0 or int(v)!=v: raise ValueError(f'Invalid count {v}')
    return int(v)
def extract(item,n):
    rows=item['rows']; months=[str(x)[:7] for x in rows[2][1:]]
    assert months==[f'{2009+i//12}-{1+i%12:02}' for i in range(n)]
    data={}
    for row in rows[3:]:
        key=norm(row[0])
        if key not in COUNTIES:continue
        assert key not in data
        data[key]=[count(v) for v in row[1:n+1]]
        assert len(data[key])==n
    assert set(data)==COUNTIES
    return months,data
def reconcile(items):
    a,b,c=items
    ma,da=extract(a,93);mb,db=extract(b,96)
    diffs=[{'county':k,'month':m,'first':da[k][i],'second':db[k][i]} for k in sorted(COUNTIES) for i,m in enumerate(ma) if da[k][i]!=db[k][i]]
    series=[{'period':m,'value':sum(db[k][i] for k in COUNTIES),'firstEdition':sum(da[k][i] for k in COUNTIES) if i<93 else None,'outsideTitle':i>=93,'engineEligible':False} for i,m in enumerate(mb)]
    annual={}
    for r in c['rows']:
        if len(r)<6:continue
        k=norm(r[4])
        if k not in COUNTIES:continue
        assert k not in annual
        annual[k]=count(r[5])
    assert set(annual)==COUNTIES
    return {'definition':'registrations of mortgages/privileges; 2017 annual definition not yet reconciled','published':None,'engineEligible':False,'sources':[{k:x[k] for k in ('file','sha256','sheet')} for x in items],'monthly':series,'countyDifferences':diffs,'annual2017':sum(annual.values()),'annual2017ExpectedSecondary':254405}
if __name__=='__main__':
    items=json.loads(Path('mortgage-cells.json').read_text())
    out=reconcile(items)
    Path('mortgage-national.json').write_text(json.dumps(out,indent=2))
    print(json.dumps(out))
