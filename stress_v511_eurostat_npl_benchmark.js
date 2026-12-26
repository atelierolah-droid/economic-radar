'use strict';

// Read-only Eurostat/ECB annual NPL benchmark. This is NOT the BNR national-legal-entity series.
const source = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tipsbd10?freq=A&geo=RO&unit=PC&sector=67&lang=EN';
const expected = Object.freeze({ dataset:'tipsbd10', geo:'RO', freq:'A', unit:'PC', sector:'67' });

function categoryCodes(dimension) {
  const index = dimension && dimension.category && dimension.category.index;
  if (Array.isArray(index)) return index;
  if (index && typeof index === 'object') return Object.keys(index).sort((a,b)=>index[a]-index[b]);
  throw new Error('Missing JSON-stat category index');
}

function extractSeries(json) {
  if (!json || !Array.isArray(json.id) || !Array.isArray(json.size) || !json.dimension || !(Array.isArray(json.value) || (json.value && typeof json.value === 'object'))) {
    const keys = json && typeof json === 'object' ? Object.keys(json).slice(0,20).join(',') : typeof json;
    throw new Error('Unexpected Eurostat JSON-stat structure; top-level keys='+keys);
  }
  const ids = json.id;
  const required = ['freq','geo','unit','sector','time'];
  if (ids.length !== required.length || required.some(id => !ids.includes(id))) {
    throw new Error('Unexpected Eurostat dimensions; refusing implicit selection of an unfiltered reporting sector');
  }
  const dims = ids.map(id => categoryCodes(json.dimension[id]));
  const wanted = {freq:'A',geo:'RO',unit:'PC',sector:'67'};
  const positions = {};
  for (const [key, code] of Object.entries(wanted)) {
    const d = ids.indexOf(key);
    if (d < 0 || !dims[d].includes(code)) throw new Error('Eurostat dimension mismatch: '+key+'='+code);
    positions[d] = dims[d].indexOf(code);
  }
  const timeDim = ids.indexOf('time');
  if (timeDim < 0) throw new Error('Eurostat time dimension missing');
  const strides = json.size.map((_,i)=>json.size.slice(i+1).reduce((a,b)=>a*b,1));
  const rows = [];
  for (let t=0;t<dims[timeDim].length;t++) {
    const coords = json.size.map(()=>0);
    for (const [d,p] of Object.entries(positions)) coords[Number(d)] = p;
    coords[timeDim] = t;
    const offset = coords.reduce((sum,c,i)=>sum+c*strides[i],0);
    const value = Array.isArray(json.value) ? json.value[offset] : json.value[String(offset)];
    const year = dims[timeDim][t];
    if (/^[0-9]{4}$/.test(year) && value !== null && value !== undefined) {
      if (!Number.isFinite(value)) throw new Error('Non-numeric Eurostat value for '+year);
      rows.push({period:year,value,unit:'percent',frequency:'annual',geo:'RO',source,dataset:'tipsbd10'});
    }
  }
  return rows;
}

async function main() {
  const retrievedAt = new Date().toISOString();
  const response = await fetch(source, {headers:{'user-agent':'economic-radar-eurostat-npl-benchmark/1.0'}});
  if (!response.ok) throw new Error('Eurostat API HTTP '+response.status);
  const json = await response.json();
  const rows = extractSeries(json);
  if (rows.length < 10 || rows[0].period !== '2014' || rows.at(-1).period !== '2025') {
    throw new Error('Unexpected Romania annual coverage: '+rows.length+' rows, '+rows[0]?.period+'..'+rows.at(-1)?.period);
  }
  for (let i=1;i<rows.length;i++) if (+rows[i].period !== +rows[i-1].period+1) throw new Error('Annual gap in Eurostat series');
  console.log(JSON.stringify({
    status:'verified',source,dataset:expected.dataset,dimensions:expected,
    sourceLastUpdated:json.updated || null,retrievedAt,
    observations:rows.length,first:rows[0],last:rows.at(-1),
    methodology:'ECB consolidated banking data; EBA-harmonised NPL definition since end-2014',
    scope:'domestic banking groups and stand-alone banks, foreign-controlled subsidiaries and foreign-controlled branches; all institutions',
    comparisonEligible:false,engineEligible:false,pointInTimeEligible:false,
    limitation:'Different reporting perimeter from BNR series for Romanian legal-person banks; annual benchmark only, not a splice or monthly score input. Eurostat API returns the latest dataset version, not a historical release vintage.'
  },null,2));
}
if (require.main === module) main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={extractSeries,source};
