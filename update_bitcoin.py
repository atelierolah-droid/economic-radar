import datetime as dt
import json
import pathlib
import time
import urllib.parse
import urllib.request

OUT = pathlib.Path(__file__).with_name("bitcoin_history.json")
UTC = dt.timezone.utc
end = dt.datetime.now(UTC).replace(hour=0, minute=0, second=0, microsecond=0)
start = end - dt.timedelta(days=2192)
rows = {}
if OUT.exists():
    old = json.loads(OUT.read_text(encoding="utf-8"))
    rows = {r["date"]: r["price"] for r in old["data"]}
    if rows:
        start = max(start, dt.datetime.fromisoformat(max(rows)).replace(tzinfo=UTC)-dt.timedelta(days=2))
cursor = start
while cursor < end:
    stop = min(cursor + dt.timedelta(days=250), end)
    query = urllib.parse.urlencode({"start":cursor.isoformat(),"end":stop.isoformat(),"granularity":86400})
    req = urllib.request.Request("https://api.exchange.coinbase.com/products/BTC-USD/candles?"+query,headers={"User-Agent":"EconomicRadar/1.0"})
    with urllib.request.urlopen(req,timeout=60) as response:
        batch = json.load(response)
    if not isinstance(batch,list) or not batch:
        raise RuntimeError("Empty or invalid Coinbase response")
    for stamp, low, high, opening, close, volume in batch:
        day = dt.datetime.fromtimestamp(stamp,UTC)
        if cursor <= day < stop and close > 0:
            rows[day.date().isoformat()] = close
    cursor = stop
    time.sleep(0.4)
cutoff = (end-dt.timedelta(days=2192)).date().isoformat()
data = [{"date":d,"price":p} for d,p in sorted(rows.items()) if cutoff <= d < end.date().isoformat()]
if len(data)<2100 or data[-1]["date"] != (end-dt.timedelta(days=1)).date().isoformat():
    raise RuntimeError("Incomplete or stale BTC history; retaining previous file")
payload = {"source":"Coinbase Exchange · BTC-USD · închidere zilnică UTC","updated":dt.datetime.now(UTC).isoformat(),"data":data}
tmp = OUT.with_suffix(".tmp")
tmp.write_text(json.dumps(payload,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
tmp.replace(OUT)
