const {test}=require('node:test');
const assert=require('node:assert/strict');
const {diagnostics}=require('../scripts/lib/acceptance-diagnostics.cjs');

test('missing API fields retain the exact failed comparison after JSON serialization',()=>{
 const report={},d=diagnostics(report);let failure;
 try{d.equal(undefined,7,{endpoint:'/catalog/universities',entityId:'12',field:'scholars'});}catch(error){failure=d.error(error);}
 assert.equal(failure.name,'AssertionError');assert.equal(failure.expected,7);
 assert.deepEqual(JSON.parse(JSON.stringify(failure)).actual,{type:'undefined'});
 assert.equal(failure.checkpoint.endpoint,'/catalog/universities');assert.equal(failure.checkpoint.field,'scholars');assert.match(failure.assertionMessage,/scholars/);
});
test('the existing strict h-index tolerance is retained with numeric expected and actual',()=>{
 const d=diagnostics({});d.close(3.0000000001,3,{endpoint:'/analytics/universities/12',field:'averageScholarHIndex'});
 let failure;try{d.close(3.01,3,{endpoint:'/analytics/universities/12',field:'averageScholarHIndex'});}catch(error){failure=d.error(error);}
 assert.equal(failure.actual,3.01);assert.equal(failure.expected,3);assert.equal(failure.operator,'absolute difference < 1e-9');
});
test('private connection errors and configured secrets are omitted from diagnostics',()=>{
 const secret='private-diagnostic-test-value',report={},d=diagnostics(report,[secret]);
 const error=d.error(Object.assign(new Error('ORA-01017 '+secret),{code:'ORA-01017'}));assert.ok(!JSON.stringify(error).includes(secret));assert.deepEqual(error.codes,['ORA-01017']);
 let failure;try{d.equal(secret,'public',{endpoint:'/catalog/publications',field:'sourceUrl'});}catch(e){failure=d.error(e);}
 assert.ok(!JSON.stringify(failure).includes(secret));assert.equal(failure.actual,'[REDACTED]');
});
test('genuine zero and unavailable null remain distinct and inequalities still fail',()=>{
 const d=diagnostics({});d.equal(0,0,{endpoint:'/catalog/research-areas',field:'publications'});
 assert.throws(()=>d.equal(null,0,{endpoint:'/catalog/research-areas',field:'publications'}),{code:'ERR_ASSERTION'});
});
