const assert=require('node:assert/strict');
const {rank,generate,metrics,record}=require('./dist/training.js');
assert.deepEqual(metrics(200,204,200,60),{wpm:40,acc:98});
assert.deepEqual(metrics(250,250,250,30),{wpm:100,acc:100});
assert.deepEqual(metrics(0,0,0,0),{wpm:0,acc:100});
