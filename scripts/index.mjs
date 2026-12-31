import {readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Script} from 'node:vm'
export const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const str=x=>typeof x==='string' && x.trim().length>0
const list=x=>Array.isArray(x)&&x.length>0&&x.every(str)
function requireThat(value,reason){if(!value)throw Error(reason)}
function validDate(value){
  const date=new Date(value)
  return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value
}
function files(dir){
  return readdirSync(dir,{withFileTypes:true}).flatMap(d=>{
    const path=join(dir,d.name)
    requireThat(!d.isSymbolicLink(),'Symbolic link '+path)
    requireThat(!/\.(mov|mp4|webm|mkv|avi|m4v|gif|apng)$/i.test(d.name),'Remove reference media '+path)
    return d.isDirectory()?files(path):[path]
  })
}
// Each index run groups newly seen IDs into one batch. Keep this history
// separate from the generated index so a clean rebuild preserves same-day ties.
function orderEntries(base,items) {
  const file=join(base,'registry/batches.json')
  const batches=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):[]
  requireThat(Array.isArray(batches),'Invalid registry batches')
  const batchById=new Map()
  for(const [batch,ids] of batches.entries()){
    requireThat(Array.isArray(ids)&&ids.length>0,'Invalid registry batch')
    for(const id of ids){
      requireThat(str(id)&&slug.test(id)&&!batchById.has(id),'Invalid or repeated batch ID: '+id)
      batchById.set(id,batch)
    }
  }
  const batchOf=item=>batchById.get(item.id)??batches.length
  items.sort((a,b)=>b.added.localeCompare(a.added)
    || batchOf(b)-batchOf(a)
    || (a.order??Infinity)-(b.order??Infinity)
    || a.id.localeCompare(b.id,'en'))
  const additions=items.filter(item=>!batchById.has(item.id))
  if(additions.length)batches.push(additions.map(item=>item.id))
  return {items,batches}
}

function catalog(base) {
  const library=join(base,'library'),items=[],ids=new Set()
  for(const file of files(library).filter(p=>p.endsWith('manifest.json')).sort()){
    const m=JSON.parse(readFileSync(file,'utf8'))
    const check=(test,msg)=>requireThat(test,file+' • '+msg)
    check(['id','title','category','kind','status','description','added'].every(k=>str(m[k])),'missing metadata')
    check(slug.test(m.id)&&!ids.has(m.id),'invalid or duplicate id')
    ids.add(m.id)
    check(validDate(m.added),'added date')
    check(m.order===undefined||Number.isFinite(m.order),'order must be a number')
    check(['original','study','variant'].includes(m.kind),'kind')
    check(['ready','refine','pending'].includes(m.status),'status')
    check(list(m.tags)&&list(m.techniques)&&list(m.stack),'tags, techniques and stack must be lists')
    check(Array.isArray(m.sources)&&(m.kind==='original'||m.sources.length>0||m.parent),'missing attribution')
    for(const source of m.sources) {
      const u=new URL(source.url)
      check(u.protocol==='https:' && !u.username && !u.password && !u.port && !u.hash &&
        !/(^|\.)(localhost|local|internal|chatgpt\.com|chat\.openai\.com|drive\.google\.com|docs\.google\.com|discord\.com|discordapp\.com|dropbox\.com|icloud\.com|onedrive\.live\.com|1drv\.ms)\.?$/i.test(u.hostname) &&
        !/^\[|^[\d.]+$/.test(u.hostname) && u.hostname.includes('.') &&
        (!u.search || (/^(www\.)?youtube\.com$/.test(u.hostname) && u.pathname==='/watch' && /^\?v=[\w-]{11}$/.test(u.search))) &&
        str(source.time) && str(source.creator),'source metadata must use a public HTTPS link without credentials or tracking parameters')
    }
    if(m.kind==='variant')check(str(m.parent),'missing parent')
    const parts=file.slice(library.length+1).split(/[\\/]/).slice(0,-1)
    check(parts.length>=2&&parts.every(s=>slug.test(s))&&parts.at(-1)===m.id,'use library/<category>/<id>')
    const folder=join(library,...parts)
    check(str(m.validation),'record checks or blockers')
    if(m.status!=='pending'){
      check(Number.isInteger(m.duration)&&m.duration>0&&/^#[0-9a-f]{6}$/i.test(m.color),'duration/color')
      for(const doc of ['analysis.md','usage.md','motion.json','faithful/index.html','adaptive/index.html']){
        const f=join(folder,doc)
        check(existsSync(f)&&lstatSync(f).isFile(),'missing '+doc)
        const s=readFileSync(f,'utf8')
        check(str(s)&&!s.includes('TODO'),'unfinished '+doc)
        if(doc==='motion.json'){
          const motion=JSON.parse(s)
          check(str(motion.easing)&&list(motion.phases),'motion specification')
        }
        if(doc.endsWith('.html')){
          check(/<!doctype html>/i.test(s)&&!/<script[^>]+src\s*=|<iframe|<object|<embed/i.test(s),'preview must be self-contained')
          for(const [,code] of s.matchAll(/<script>([\s\S]*?)<\/script>/gi))new Script(code,{filename:f})
        }
      }
    }
    items.push({...m,path:'library/'+parts.join('/')})
  }
  for(const x of items){
    const visited=new Set([x.id])
    for(let p=x.parent;p;p=items.find(y=>y.id===p).parent){
      requireThat(ids.has(p)&&!visited.has(p),'missing or cyclic parent for '+x.id)
      visited.add(p)
    }
  }
  return orderEntries(base,items)
}
export function collect(base='.') {
  return catalog(base).items
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const {items,batches}=catalog('.')
  const check=process.argv.includes('--check')
  if(!check)mkdirSync('registry',{recursive:true})
  for(const [file,data] of [['registry/batches.json',batches],['registry/index.json',items]]){
    const json=JSON.stringify(data,null,2)+'\n'
    if(check)requireThat(existsSync(file)&&readFileSync(file,'utf8')===json,'Rebuild with npm run index')
    else writeFileSync(file,json)
  }
  console.log(items.length+' entries validated')
}
