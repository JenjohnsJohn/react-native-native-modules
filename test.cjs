const assert = require('node:assert/strict');
const model = require('./model');
(async()=>{
  assert.equal(await model(null),'Module unavailable');
  assert.equal(await model({level:async()=>0.4}),'40%');
  assert.equal(await model({level:async()=>-1}),'Unknown');
})();
