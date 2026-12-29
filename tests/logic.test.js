import test from 'node:test';import assert from 'node:assert/strict';
import {parseStatus,canRun} from '../src/utils/statusMapper.js';import {verify} from '../src/utils/verify.js';
const seq=a=>async()=>a.length>1?a.shift():a[0];
test('START and STOP succeed only on the target state',async()=>{
  assert.equal(await verify({target:'RUNNING',getStatus:seq(['STOPPED',null,'STARTING','RUNNING']),interval:1,timeout:500}),true);
  assert.equal(await verify({target:'STOPPED',getStatus:seq(['STOPPING','STOPPED']),interval:1,timeout:500}),true);
  assert.equal(await verify({target:'RUNNING',getStatus:seq(['STARTING']),interval:2,timeout:20}),false);
});
test('status parsing and action guards',()=>{
  assert.equal(parseStatus({body:'{"state":"pending"}'}).status,'STARTING');
  assert.throws(()=>parseStatus({message:'ok'}));
  assert.throws(()=>parseStatus({state:'running',instanceId:'a'},'b'));
  assert.equal(canRun('START','STOPPED'),true);assert.equal(canRun('STOP','STARTING'),false);
  assert.equal(canRun('START','UNKNOWN',true),true);
  assert.equal(canRun('STOP','UNKNOWN',true),true);
});
