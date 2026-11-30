import datetime as dt, json, pathlib, re, unicodedata, urllib.request, xml.etree.ElementTree as ET
from collections import defaultdict
NS='portalquery.just.ro'
SOAP='http://schemas.xmlsoap.org/soap/envelope/'
XSI='http://www.w3.org/2001/XMLSchema-instance'
SOURCE='https://portal.just.ro/SitePages/dosare.aspx'
def norm(s):
    return ' '.join(re.findall(r'[A-Z0-9]+',unicodedata.normalize('NFKD',s.upper()).encode('ascii','ignore').decode()))
def query(name,start,end):
    envelope=ET.Element('{'+SOAP+'}Envelope'); body=ET.SubElement(envelope,'{'+SOAP+'}Body'); op=ET.SubElement(body,'{'+NS+'}CautareDosare')
    for key,val in [('numeParte',name),('institutie',None),('dataStart',start+'T00:00:00'),('dataStop',end+'T23:59:59')]:
        e=ET.SubElement(op,'{'+NS+'}'+key)
        if val is None: e.set('{'+XSI+'}nil','true')
        else: e.text=val
    req=urllib.request.Request('https://portalquery.just.ro/query.asmx',data=ET.tostring(envelope,encoding='utf-8'),headers={'Content-Type':'text/xml; charset=utf-8','SOAPAction':'"portalquery.just.ro/CautareDosare"'})
    with urllib.request.urlopen(req,timeout=45) as r: root=ET.fromstring(r.read())
    for e in root.iter(): e.tag=e.tag.split('}')[-1]
    result=root.find('.//CautareDosareResult')
    if result is None: raise ValueError('Missing SOAP result')
    cases=result.findall('./Dosar')
    if len(cases)>=1000: raise ValueError('Query limit reached')
    if len(result) and not cases: raise ValueError('Unexpected SOAP schema')
    return cases

def collect(previous):
    today=dt.datetime.now(dt.timezone.utc).date(); start='2024-01-01'
    config=json.loads(pathlib.Path('developers.json').read_text()); companies=config['companies']
    if not companies: raise ValueError('Developer watchlist empty: add verified legal names in developers.json')
    rows={ (x.get('company'),x.get('case')):x for x in (previous or [])}; errors=[]; counts=0
    for company in companies:
        name=company['name']; new={}
        try:
            for case in query(name,start,today.isoformat()):
                f=lambda k: case.findtext(k,'')
                if 'INSOLVENT' not in norm(f('categorieCaz')+' '+f('categorieCazNume')+' '+f('obiectDosar')) and 'FALIMENT' not in norm(f('obiectDosar')): continue
                if not any(norm(p.findtext('nume',''))==norm(name) and norm(p.findtext('calitateParte',''))=='DEBITOR' for p in case.findall('.//DosarParte')): continue
                number=f('numar'); date=f('data')[:10]
                if not number or not date: continue
                # Conservative: no automated assertion of opening, reorganization or bankruptcy.
                new[(name,number)]={'company':name,'county':company.get('county',''),'date':date,'status':'Court case — legal status unverified','case':number,'source':SOURCE,'object':f('obiectDosar')}
            rows.update(new); counts+=1
        except Exception as e: errors.append(name+': '+str(e))
    if not counts: raise ValueError('; '.join(errors))
    return sorted(rows.values(),key=lambda x:x.get('date',''),reverse=True),f'Portal Just · watchlist: {counts}/{len(companies)} checked · not national coverage',errors
