// Run with: node tests/township-model.test.js
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const start=html.indexOf('const townGroups='),end=html.indexOf('function townInputInit()',start);
assert.ok(start>=0&&end>start,'Model source must exist');
const {townModel,townFields}=new Function(html.slice(start,end)+'return {townModel,townFields}')();
const defaults=Object.fromEntries(townFields.map(([k,label,value])=>[k,value]));
const p=townModel(defaults);
assert.equal(p.occupied,1900);assert.equal(p.residents,7600);assert.equal(p.pupils,1520);
assert.equal(p.capital,332800000);assert.equal(p.taxRevenue,13406400);
assert.ok(Math.abs(p.publicBalance+3162940.16)<0.01);
assert.ok(Math.abs(p.totalMonthly-2758.318683646836)<0.01);
assert.ok(Math.abs(p.jobGap-636.8351117647059)<0.01);
assert.equal(p.commerceBalance,-28000);assert.equal(p.utilityBalance,104000);
assert.equal(p.powerDemand,19152000);assert.equal(p.waterDemand,841320);
assert.equal(townModel({...defaults,aid:0}).publicBalance,-18374480);
assert.equal(townModel({...defaults,occupancy:0}).taxBreakEven,null);
assert.equal(townModel({...defaults,collect:0}).taxBreakEven,null);
assert.equal(townModel({...defaults,leaseOcc:0}).breakEvenRent,null);
assert.equal(townModel({...defaults,down:100}).mortgage,0);
assert.ok(Math.abs(townModel({...defaults,interest:0}).mortgage-96000/360)<1e-8);
assert.equal(townModel({...defaults,exportPayroll:0}).additionalSales,null);
for(const patch of [{occupancy:0},{aid:0},{interest:0},{down:100},{collect:0},{leaseOcc:0},{wage:0},{privateFte:1},{solarMW:0,waterCap:0}]){
  const q=townModel({...defaults,...patch});
  assert.ok(Object.values(q).every(v=>v===null||Number.isFinite(v)));
}
console.log('Township 003 baseline and edge cases pass');
