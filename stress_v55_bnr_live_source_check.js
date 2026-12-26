'use strict';

// Live, read-only reconciliation against the official BNR quarterly ABE NPL table.
// This checks source availability and exact published cells; it does not ingest,
// interpolate, infer publication vintages, or change engine eligibility.
const { observations, source, seriesCode } = require('./stress_v55_bnr_quarterly_history');

async function main() {
  const response = await fetch(source, { headers: { 'user-agent': 'economic-radar-bnr-source-check/1.0' } });
  if (!response.ok) throw new Error(\`BNR source returned HTTP \${response.status}\`);
  const html = await response.text();
  if (!html.includes(seriesCode) || !html.includes('definiției ABE')) {
    throw new Error('BNR page does not identify the expected ABE series');
  }

  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&ndash;|&#8211;/g, '-')
    .replace(/\s+/g, ' ');

  const cells = new Map();
  const pattern = /(\d{4})-T([1-4])\s+(-|\d{1,2},\d{2})/g;
  for (const match of text.matchAll(pattern)) {
    const key = \`\${match[1]}-Q\${match[2]}\`;
    const value = match[3] === '-' ? null : Number(match[3].replace(',', '.'));
    if (cells.has(key)) throw new Error(\`Duplicate period in BNR source: \${key}\`);
    cells.set(key, value);
  }

  if (cells.size !== 79) throw new Error(\`Expected 79 quarterly source cells (2007-Q1..2026-Q3), got \${cells.size}\`);
  const expected = new Map(observations.map(row => [row.period, row.value]));
  let verified = 0;
  let explicitMissing = 0;
  for (const [period, value] of cells) {
    if (expected.has(period)) {
      if (value === null || value !== expected.get(period)) {
        throw new Error(\`BNR mismatch \${period}: source=\${value}, archive=\${expected.get(period)}\`);
      }
      verified++;
    } else {
      if (value !== null) throw new Error(\`Unexpected numeric value outside qualified archive: \${period}=\${value}\`);
      explicitMissing++;
    }
  }
  if (verified !== 49 || explicitMissing !== 30 || expected.size !== 49) {
    throw new Error(\`Unexpected coverage: verified=\${verified}, explicitMissing=\${explicitMissing}, archive=\${expected.size}\`);
  }
  console.log(JSON.stringify({
    status: 'verified',
    source,
    seriesCode,
    quarterlyNumericObservations: verified,
    explicitUnavailableCells: explicitMissing,
    firstNumericPeriod: observations[0].period,
    lastNumericPeriod: observations.at(-1).period,
    monthlyCoverageEligible: false,
    pointInTimeEligible: false,
    note: 'BNR marks the table provisional/revisable; release vintage is not supplied by this endpoint.'
  }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
