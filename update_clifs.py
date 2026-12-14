"""Refresh official ECB CLIFS Romania, retaining prior data on failure."""
import csv, io, json, math, re, urllib.request
from pathlib import Path
from datetime import date

URL = "https://data-api.ecb.europa.eu/service/data/CLIFS/M.RO._Z.4F.EC.CLIFS_CI.IDX?format=csvdata"
KEY = "CLIFS.M.RO._Z.4F.EC.CLIFS_CI.IDX"
TARGET = Path("stress-clifs-data.js")

def parse(raw):
    rows = {}
    for r in csv.DictReader(io.StringIO(raw.lstrip("\ufeff"))):
        if r.get("KEY") != KEY:
            raise ValueError("Unexpected ECB series key")
        month = r["TIME_PERIOD"]
        if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", month):
            raise ValueError("Invalid month")
        if not r.get("OBS_VALUE", "").strip():
            continue
        v = float(r["OBS_VALUE"])
        if not math.isfinite(v) or not 0 <= v <= 1 or month in rows:
            raise ValueError("Invalid or duplicate observation")
        if month >= date.today().strftime("%Y-%m"):
            raise ValueError("Incomplete or future month")
        rows[month] = v
    if len(rows) < 296 or min(rows) != "2002-03":
        raise ValueError("Incomplete history")
    serial = [12*int(m[:4])+int(m[5:]) for m in rows]
    if max(serial)-min(serial)+1 != len(rows):
        raise ValueError("Missing ECB month")
    return dict(sorted(rows.items()))

def main():
    old = json.loads(TARGET.read_text().split("=",1)[1].split(";",1)[0])
    req = urllib.request.Request(URL, headers={"Accept":"text/csv", "User-Agent":"EconomicRadar/1.0"})
    with urllib.request.urlopen(req, timeout=45) as response:
        rows = parse(response.read(5_000_000).decode("utf-8-sig"))
    if not set(old).issubset(rows):
        raise ValueError("ECB response loses historical observations")
    tmp = TARGET.with_suffix(".tmp")
    tmp.write_text("globalThis.radarClifs="+json.dumps(rows,separators=(",",":"))+";\n")
    tmp.replace(TARGET)
    print(f"ECB CLIFS verified: {len(rows)} observations, {min(rows)} to {max(rows)}; latest={rows[max(rows)]}; revised={sum(old[k]!=rows[k] for k in old)}")

if __name__ == "__main__":
    main()
