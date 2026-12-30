import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
test('guard rejects main including multi-ref pushes and accepts topic refs',()=>{
 const hook=input=>spawnSync(process.execPath,['.githooks/pre-push'],{input,encoding:'utf8'}).status
 const topic='refs/heads/main abc refs/heads/entry/test def\n'
 assert.equal(hook(topic),0)
 assert.equal(hook(topic+'refs/heads/other abc refs/heads/main def\n'),1)
})
