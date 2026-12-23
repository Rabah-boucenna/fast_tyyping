const assert=require('node:assert/strict');
const {rank,generate,metrics,record}=require('./dist/training.js');
assert.deepEqual(metrics(200,204,200,60),{wpm:40,acc:98});
assert.deepEqual(metrics(250,250,250,30),{wpm:100,acc:100});
assert.deepEqual(metrics(0,0,0,0),{wpm:0,acc:100});
const profile={}, errors={};
record(profile,errors,'course',2,false);
record(profile,errors,'course',2,true);
assert.deepEqual(rank(profile),['ou','u']);
assert.deepEqual(errors,{u:1,ou:1});
for(let k=0;k<50;k++){
  const drill=generate('adaptive',profile).split(' ');
  assert.ok(drill[0].includes('ou'));
  assert.ok(drill.filter(w=>w.includes('ou')).length>120);
  assert.ok(generate('adaptive',{},['th']).split(' ')[0].includes('th'));
  assert.ok(generate('adaptive',{},[' ']).split(' ')[0].length<=3);
  assert.ok(generate('quotes',{},['?']).split('.')[0].includes('?'));
}
for(let i=0;i<12;i++)record(profile,errors,'course',2,true);
assert.equal(rank(profile).length,0);
assert.ok(generate('words',profile).length>2000);
console.log("Keyflow tests passed");
