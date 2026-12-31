import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,mkdirSync,rmSync,readFileSync,cpSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {collect} from '../scripts/index.mjs'
import {serve} from '../scripts/gallery.mjs'
import {bundle} from '../scripts/offline.mjs'
import {eligible} from '../scripts/submit.mjs'

test('registered previews and documentation load locally with sandbox restrictions',async t=>{
 const server=serve(false,0)
 await once(server,'listening')
 t.after(()=>server.close())
 const get=path=>fetch('http://127.0.0.1:'+server.address().port+'/'+path)
 for(const path of ['','gallery/app.js','gallery/previews.js','gallery/style.css','registry/index.json'])assert.equal((await get(path)).status,200)
 for(const path of ['.git/config','package.json','scripts/gallery.mjs','gallery/../.env'])assert.equal((await get(path)).status,404)
 for(const x of collect().filter(x=>x.status!=='pending')){
  for(const mode of ['adaptive','faithful']){
   const r=await get(x.path+'/'+mode+'/index.html?color=112233&duration=700')
   assert.equal(r.status,200)
   assert.match(r.headers.get('content-security-policy'),/sandbox allow-scripts/)
   assert.match(await r.text(),/<!doctype html>/i)
  }
 }
})
test('new categories, pending entries, missing previews, cycles, source media',t=>{
 const tmp=mkdtempSync(join(tmpdir(),'echodesign-'))
 t.after(()=>rmSync(tmp,{recursive:true,force:true}))
 mkdirSync(join(tmp,'library'));cpSync('templates',join(tmp,'templates'),{recursive:true})
 execFileSync(process.execPath,['scripts/new.mjs','spatial','prism','Prism'],{cwd:tmpWithScript(tmp)})
 const folder=join(tmp,'library/spatial/prism'),f=join(folder,'manifest.json')
 const m={...JSON.parse(readFileSync(f)),tags:['light'],techniques:['refraction'],stack:['GLSL'],description:'Spatial light',validation:'Waiting for clip',sources:[{url:'https://example.org/ui',creator:'unknown',time:'full'}]}
 const save=patch=>writeFileSync(f,JSON.stringify({...m,...patch}))
 for(const url of ['https://example.org/?invite=example','https://127.0.0.1/','https://chatgpt.com/c/example','https://example.org/#private','https://drive.google.com/file/d/example']){
  save({sources:[{url,creator:'unknown',time:'full'}]})
  assert.throws(()=>collect(tmp),/source metadata/)
 }
 save({});assert.equal(collect(tmp)[0].category,'Spatial')
 save({status:'ready'});assert.throws(()=>collect(tmp),/unfinished|missing/)
 save({parent:'prism',kind:'variant'});assert.throws(()=>collect(tmp),/cyclic/)
 save({});writeFileSync(join(folder,'source.mp4'),'');assert.throws(()=>collect(tmp),/reference media/)
})
function tmpWithScript(dir){
 mkdirSync(join(dir,'scripts'))
 for(const name of ['new.mjs','index.mjs'])cpSync('scripts/'+name,join(dir,'scripts',name))
 return dir
}
test('automatic merge requires the exact owner, head, clean PR and passing checks',()=>{
 const good={author:{login:'AceeEcho'},headRepositoryOwner:{login:'AceeEcho'},headRepository:{name:'EchoDesign'},headRefName:'entry/example',baseRefName:'main',headRefOid:'abc',state:'OPEN',mergeable:'MERGEABLE',mergeStateStatus:'CLEAN',statusCheckRollup:[{name:'validate',conclusion:'SUCCESS'}]}
 const check=delta=>eligible({...good,...delta},'entry/example','abc')
 assert(check({}))
 for(const delta of [{headRefOid:'def'},{isDraft:true},{author:{login:'other'}},{mergeStateStatus:'BLOCKED'},{reviewDecision:'CHANGES_REQUESTED'},{statusCheckRollup:[]},{statusCheckRollup:[{name:'validate',conclusion:'FAILURE'}]}])assert(!check(delta))
})

test('Pages bundle works under a project path and contains all gallery files',()=>{
 const html=bundle()
 assert.doesNotMatch(html,/(?:href|src)="\//i)
 assert.match(html,/<meta http-equiv="Content-Security-Policy"/)
 assert.match(html,/setAttribute\('sandbox','allow-scripts'\)/)
 const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
 assert.equal(scripts.length,1)
 const code=scripts[0][1]
 assert.doesNotMatch(code,/^import\s/m)
 execFileSync(process.execPath,['--input-type=module','--check'],{input:code})
 const data=JSON.parse(code.match(/^const bundled=(.+);$/m)[1])
 const entries=collect()
 assert.deepEqual(data['/registry/index.json'],entries)
 for(const item of entries.filter(x=>x.status!=='pending')){
  for(const part of ['faithful/index.html','adaptive/index.html','analysis.md','usage.md']){
   const path=item.path+'/'+part
   assert.equal(data['/'+path],readFileSync(path,'utf8'))
  }
 }
})
