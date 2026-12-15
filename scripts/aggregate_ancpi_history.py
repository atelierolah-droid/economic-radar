import json,re,hashlib
from pathlib import Path
COUNTIES=set("ALBA ARAD ARGES BACAU BIHOR BOTOSANI BRAILA BRASOV BUZAU CALARASI CARAS-SEVERIN CLUJ CONSTANTA COVASNA DAMBOVITA DOLJ GALATI GIURGIU GORJ HARGHITA HUNEDOARA IALOMITA IASI ILFOV MARAMURES MEHEDINTI MURES NEAMT OLT PRAHOVA SALAJ SATU-MARE SIBIU SUCEAVA TELEORMAN TIMIS TULCEA VALCEA VASLUI VRANCEA BISTRITA-NASAUD BUCURESTI".split())
def norm(v):
    import unicodedata
    return re.sub(r'[ -]+','-', ''.join(c for c in unicodedata.normalize('NFKD',str(v).strip().upper()) if not unicodedata.combining(c)))
def aggregate(rows):
    header=rows[2]
    dates=[f'{y}-{m:02}' for y in range(2009,2017) for m in range(1,13)]
    assert [v[:7] for v in header[1:97]]==dates
    counties={}
    for row in rows[3:]:
        key=norm(row[0])
        if key not in COUNTIES:continue
        assert key not in counties,key
        assert len(row)>=97 and all(re.fullmatch(r'[0-9]+',str(v)) for v in row[1:97]),key
        counties[key]=list(map(int,row[1:97]))
    assert set(counties)==COUNTIES, sorted(COUNTIES-set(counties))
    return [{'period':d,'value':sum(v[i] for v in counties.values()),'territories':42,'published':None,'engineEligible':False,'titlePeriodConflict':d>'2016-09'} for i,d in enumerate(dates)]
if __name__=='__main__':
    root=Path('ancpi-originals')
    report=json.loads((root/'report.json').read_text())
    item=next(x for x in report if x.get('sha256')=='b695112396228000a510fe675795e08156231d5a278162bc90303d2b2c829805')
    assert hashlib.sha256((root/item['file']).read_bytes()).hexdigest()==item['sha256']
    observations=aggregate(item['sheets']['Sheet1'])
    result={'source':item['source'],'sha256':item['sha256'],'definition':'intabulare drepturi reale principale','frequency':'monthly','engineEligible':False,'observations':observations}
    (root/'national-history.json').write_text(json.dumps(result,indent=2))
    print(json.dumps(result))
