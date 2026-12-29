'use strict';

// Live, read-only reconciliation against the official BNR quarterly ABE NPL table.
// No interpolation, vintage inference, ingestion, or engine eligibility changes.
const { observations, source, seriesCode } = require('./stress_v55_bnr_quarterly_history');

async function main() {
  const response = await fetch(source, { headers: { 'user-agent': 'economic-radar-bnr-source-check/1.0' } });
  if (!response.ok) throw new Error('BNR source returned HTTP ' + response.status);
  const html = await response.text();

  // Validate the rendered table semantically. BNR may HTML-entity encode
  // Romanian diacritics or alter markup without changing the published data.
  const text = html
    .replace(/<script[\\s\\S]*?<\\/script>/gi, ' ')
    .replace(/<style[\\s\\S]*?<\\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&ndash;|&#8211;/g, '-')
    .replace(/&acirc;|&#226;/gi, 'â')
    .replace(/&icirc;|&#238;/gi, 'î')
    .replace(/&atilde;|&#227;/gi, 'ã')
    .replace(/&scedil;|&#537;/gi, 'ș')
    .replace(/&tcedil;|&#539;/gi, 'ț')
    .replace(/\\s+/g, ' ');
  const identifiesSeries = text.includes(seriesCode)
    || /Rata creditelor neperformante potrivit defini.{0,4} ABE/i.test(text);
  if (!identifiesSeries) {
    throw new Error('BNR page does not identify the expected ABE NPL table');
  }

  const cells = new Map();
  const pattern = /(\d{4})-T([1-4])\s+(-|\d{1,2},\d{2})/g;
  for (const match of text.matchAll(pattern)) {
    const key = match[1] + '-Q' + match[2];
    const value = match[3] === '-' ? null : Number(match[3].replace(',', '.'));
    if (cells.has(key)) throw new Error('Duplicate period in BNR source: ' + key);
    cells.set(key, value);
  }

  if (cells.size !== 76) throw new Error('Expected 76 quarterly source cells (2007-Q4..2026-Q3), got ' + cells.size);
  const expected = new Map(observations.map(row => [row.period, row.value]));
  let verified = 0;
  let explicitMissing = 0;
  for (const [period, value] of cells) {
    if (expected.has(period)) {
      if (value === null || value !== expected.get(period)) {
        throw new Error('BNR mismatch ' + period + ': source=' + value + ', archive=' + expected.get(period));
      }
      verified++;
    } else {
      if (value !== null) throw new Error('Unexpected numeric value outside qualified archive: ' + period + '=' + value);
      explicitMissing++;
    }
  }
  if (verified !== 49 || explicitMissing !== 27 || expected.size !== 49) {
    throw new Error('Unexpected coverage: verified=' + verified + ', explicitMissing=' + explicitMissing + ', archive=' + expected.size);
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
