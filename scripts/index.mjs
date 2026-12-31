import {readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Script} from 'node:vm'
export const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const str=x=>typeof x==='string' && x.trim().length>0
const list=x=>Array.isArray(x)&&x.length>0&&x.every(str)
function requireThat(value,reason){if(!value)throw Error(reason)}
function files(dir){
  return readdirSync(dir,{withFileTypes:true}).flatMap(d=>{
    const path=join(dir,d.name)
    requireThat(!d.isSymbolicLink(),'Symbolic link '+path)
    requireThat(!/\.(mov|mp4|webm|mkv|avi|m4v|gif|apng)$/i.test(d.name),'Remove reference media '+path)
    return d.isDirectory()?files(path):[path]
  })
}
export function collect(base='.') {
  const library=join(base,'library'),items=[],ids=new Set()
  for(const file of files(library).filter(p=>p.endsWith('manifest.json')).sort()){
    const m=JSON.parse(readFileSync(file,'utf8'))
    const check=(test,msg)=>requireThat(test,file+' • '+msg)
    check(['id','title','category','kind','status','description','added'].every(k=>str(m[k])),'missing metadata')
    check(slug.test(m.id)&&!ids.has(m.id),'invalid or duplicate id')
    ids.add(m.id)
    check(/^\d{4}-\d\d-\d\d$/.test(m.added)&&Number.isFinite(Date.parse(m.added)),'added date')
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
  return items.sort((a,b)=>a.added===b.added?(a.order??100)-(b.order??100)||a.id.localeCompare(b.id,'en'):b.added.localeCompare(a.added))
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const entries=collect(),file='registry/index.json',json=JSON.stringify(entries,null,2)+'\n'
  if(process.argv.includes('--check'))requireThat(readFileSync(file,'utf8')===json,'Rebuild with npm run index')
  else {mkdirSync('registry',{recursive:true});writeFileSync(file,json)}
  console.log(entries.length+' entries validated')
}
