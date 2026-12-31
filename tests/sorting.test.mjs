import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {collect} from '../scripts/index.mjs'

test('the same-day reference batch precedes the original demos in sequence',()=>{
  const ids=collect().map(item=>item.id)
  const sequence=['reel-dhe3lchrsdh','tap-wave','reaction-drop','instagram-dhcsmf-xdhd',
    'instagram-dhf0ghetga9','orbit-menu','silk-field','phase-ring']
  assert.deepEqual(ids.filter(id=>sequence.includes(id)),sequence)
})

test('index preserves insertion batches across rebuilds, with date taking priority',t=>{
  const base=mkdtempSync(join(tmpdir(),'echo-sort-'))
  t.after(()=>rmSync(base,{recursive:true,force:true}))
  const day='2026-12-30'
  function add(id,added,order){
    const folder=join(base,'library','buttons',id)
    mkdirSync(folder,{recursive:true})
    const item={id,added,order,title:id,category:'Buttons',kind:'original',status:'pending',
      description:id,tags:['test'],techniques:['test'],stack:['CSS'],sources:[],validation:'Pending'}
    writeFileSync(join(folder,'manifest.json'),JSON.stringify(item))
  }
  const index=(...args)=>execFileSync(process.execPath,[resolve('scripts/index.mjs'),...args],{cwd:base,stdio:'pipe'})
  const ids=()=>collect(base).map(item=>item.id)
  add('first',day,0)
  add('tomorrow','2026-12-31',0)
  index()
  add('zulu',day,200)
  add('alpha',day,201)
  add('bravo',day,201)
  add('no-order',day)
  add('yesterday','2026-12-29',0)
  const expected=['tomorrow','zulu','alpha','bravo','no-order','first','yesterday']
  assert.deepEqual(ids(),expected)
  assert.throws(()=>index('--check'),/Rebuild/)
  index()
  add('latest',day)
  index()
  expected.splice(1,0,'latest')
  assert.deepEqual(ids(),expected)
  const file=join(base,'registry/index.json')
  const built=readFileSync(file,'utf8')
  assert.deepEqual(JSON.parse(built).map(item=>item.id),expected)
  rmSync(file)
  index()
  index('--check')
  assert.equal(readFileSync(file,'utf8'),built)
  add('invalid','2026-02-30')
  assert.throws(()=>collect(base),/added date/)
})
