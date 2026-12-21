const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('budget reconciles with the ledger',()=>{
  const a=m.totals(m.transactions,m.limits);
  assert.deepEqual([a.spent,a.budget,a.gap],[30000,28000,2000]);
  assert.deepEqual(a.parts.map(p=>p.gap),[0,1500,1000,-500]);
});
test('reclassification keeps total spending constant',()=>{
  const copy=structuredClone(m.transactions);
  copy[2].category='Other';
  const a=m.totals(copy,m.limits);
  assert.equal(a.spent,30000);
  assert.equal(a.parts[1].spent,5650);
});
test('suggestions are case insensitive and repeats require an amount match',()=>{
  assert.equal(m.classify('CAB ride'),'Travel');
  assert.deepEqual(m.recurring(m.transactions).map(t=>t.name),['Rent','Train pass','Internet']);
  for(const n of [0,-1,0.1,Infinity,'4e3','']) assert.throws(()=>m.rupees(n));
});
