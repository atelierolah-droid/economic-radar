import json
from pathlib import Path
p=Path('ancpi-originals/report.json')
report=json.loads(p.read_text())
out=[]
for item in report:
    for sheet,rows in item.get('sheets',{}).items():
        selected=[]
        for i,row in enumerate(rows,1):
            if any(v is not None and str(v).strip().lower() in ('total','total general','romania','românia','total tara','total țară') for v in row) or i<=12:
                selected.append({'row':i,'cells':row})
        out.append({'source':item['source'],'sha256':item['sha256'],'sheet':sheet,'rowCount':len(rows),'selected':selected,'engineEligible':False})
Path('ancpi-originals/inspection.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
for item in out:print(json.dumps(item,ensure_ascii=False))
assert out,'No workbook cells recovered'
