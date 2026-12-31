'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const manifest=require('./stress_v58_fixed_basket_manifest.candidate.json');
const {registry}=require('./stress_v41');
const {domains}=require('./stress_v4');

test('candidate manifest preserves the 20-indicator production registry exactly',()=>{
 assert.equal(manifest.status,'recovered_candidate_pending_v42_baseline_reconciliation');
 assert.equal(manifest.engineEligible,false);
 assert.equal(manifest.indicators.length,20);
 assert.deepEqual(manifest.baselineReconciliation,{
  baselineCommit:'7f825396388c86e5d45b9d6322c17b208f3ad4e7',
  checkedFiles:['stress_v4.js','stress_v41.js'],
  registryIndicatorIdsMatch:true,
  registryDomainsMatch:true,
  sixDomainWeightsMatch:true,
  perIndicatorNominalWeightsVerified:false,
  engineEligible:false,
  note:'The V4.2 baseline contains the same 20 indicator IDs/domains and six domain weights. It does not define the individual nominal weights; those remain sourced from the later V5.14 production audit and are not certified as V4.2-origin weights.'
 });
 assert.equal(new Set(manifest.indicators.map(x=>x.id)).size,20);
 assert.deepEqual(
  manifest.indicators.map(({id,domain})=>({id,domain})).sort((a,b)=>a.id.localeCompare(b.id)),
  registry.map(({id,domain})=>({id,domain})).sort((a,b)=>a.id.localeCompare(b.id))
 );
});

test('candidate nominal weights reconcile exactly to the existing six domain weights',()=>{
 assert.deepEqual(manifest.domainWeights,domains);
 for(const [domain,weight] of Object.entries(domains)){
  const sum=manifest.indicators.filter(x=>x.domain===domain).reduce((a,x)=>a+x.weight,0);
  assert.ok(Math.abs(sum-weight)<1e-12,domain+' nominal weight mismatch');
 }
 assert.ok(Math.abs(manifest.indicators.reduce((a,x)=>a+x.weight,0)-1)<1e-12);
});

test('manifest provenance and release hold remain explicit',()=>{
 assert.equal(manifest.sourceEvidence.workflowRunId,52119275951);
 assert.equal(manifest.sourceEvidence.artifactId,17980336515);
 assert.equal(manifest.sourceEvidence.inspectedHead,'9bdc9053670e3c4d544af32cf20c53085a615f9f');
 assert.match(manifest.sourceEvidence.note,/reconciled against the immutable V4\.2 baseline/);
 assert.equal(manifest.engineEligible,false);
});
