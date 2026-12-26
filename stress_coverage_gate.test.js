const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('app.js', 'utf8');

test('economic stress score requires the fixed 75% nominal coverage threshold', () => {
  assert.match(source, /const score=coverage>=75&&parts\.filter\(g=>g\.used\)\.length>=3\?mean\(valid\):null;/);
  assert.doesNotMatch(source, /coverage\s*(?:>=|<)\s*60/);
  assert.match(source, /coverage<75\?'Istoric insuficient'/);
});
