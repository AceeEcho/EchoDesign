import {previews} from './previews.js'

async function load(path){
 if(typeof bundled!=='undefined')return bundled[path]
 const res=await fetch(path)
 if(!res.ok)throw Error('Missing file')
 return path.endsWith('.json')?res.json():res.text()
}
const $=s=>document.querySelector(s)
const el=(tag,cls='',txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n}
const icons={
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M4 5h2m4 0h10M4 12h2m4 0h10M4 19h2m4 0h10',
 heart:'M20.8 5.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.1 8.8-8.1a5.5 5.5 0 0 0 0-7.8Z',
 search:'M17 17l4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
 down:'M6 9l6 6 6-6',sort:'M3 6h18M3 12h12M3 18h6',
 close:'M6 6l12 12M6 18 18 6',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 replay:'M3 4v6h6M3 10a9 9 0 1 1 .9 7',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 git:'M9 22v-3c0-1 .1-1.7.6-2.1-3.2-.4-6.6-1.5-6.6-7 0-1.6.5-2.8 1.4-3.8-.2-.5-.6-1.9.2-4 0 0 1.2-.4 4.2 1.5a15 15 0 0 1 6.4 0c3-1.9 4.2-1.5 4.2-1.5.8 2.1.4 3.5.2 4 .9 1 1.4 2.2 1.4 3.8 0 5.5-3.4 6.6-6.6 7 .5.4.6 1.1.6 2.1v3M9 20c-4 1-4-2-6-2'
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(n=>n.innerHTML=icon(n.dataset.i))
const collection=$('#collection'),query=$('input'),sort=$('#sort'),dialog=$('dialog'),panel=$('#panel')
const previewsByCard=previews(frame,dialog)
const tiles=new Map(),searchText=new Map()
let items=[],category='All',favorites=false,entry,mode,tab,color,duration,version=0
const saved=new Set(JSON.parse(localStorage.getItem('echo.likes')||'[]'))
function btn(name,label,action){
 const b=el('button','icon');b.innerHTML=icon(name);b.title=label;b.setAttribute('aria-label',label);b.onclick=action;return b
}
function syncHeart(b,x){
 b.innerHTML=icon('heart')
 b.classList.toggle('liked',saved.has(x.id));b.setAttribute('aria-pressed',saved.has(x.id))
 b.title=(saved.has(x.id)?'Remove from favorites':'Add to favorites')
 b.setAttribute('aria-label',b.title+' • '+x.title)
 b.onclick=()=>{
   if(saved.has(x.id))saved.delete(x.id);else saved.add(x.id)
   localStorage.setItem('echo.likes',JSON.stringify([...saved]))
   syncHeart(b,x)
   if(dialog.open&&tiles.has(x))syncHeart(tiles.get(x).querySelector('.foot .icon'),x)
   if(favorites)render()
 }
}
function frame(x,custom=false){
 if(x.status==='pending')return el('div','pending','Waiting for footage')
 const f=el('iframe');f.title=x.title+' demo';f.setAttribute('sandbox','allow-scripts')
 const url='/'+x.path+'/'+(custom?mode:'faithful')+'/index.html'+(custom&&mode==='adaptive'?'?color='+color.slice(1)+'&duration='+duration:'')
 if(typeof bundled==='undefined')f.src=url
 else {
   const [path,args='']=url.split('?')
   f.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:">'+bundled[path].replace('new URLSearchParams(location.search)','new URLSearchParams('+JSON.stringify(args)+')')
 }
 return f
}
function createTile(x){
 const tile=el('article','tile'),pic=el('div','picture'),foot=el('div','foot'),name=el('button','',x.title)
 const open=()=>location.hash=x.id
 const expand=btn('expand','Inspect '+x.title,open);expand.classList.add('expand')
 pic.append(expand)
 if(x.status==='pending')pic.prepend(frame(x))
 else previewsByCard.watch(pic,x)
 name.onclick=open;name.append(el('small','',x.category+'  ·  '+(x.status==='ready'?x.stack[0]:x.status==='refine'?'Needs refinement':'Pending')))
 const heart=btn('heart','Favorite');syncHeart(heart,x)
 foot.append(name,heart);tile.append(pic,foot)
 return tile
}
function render(){
 const words=query.value.toLowerCase().trim().split(/\s+/)
 const visible=items.filter(x=>(!favorites||saved.has(x.id))&&(category==='All'||category===x.category)&&words.every(w=>searchText.get(x).includes(w)))
 // The registry is newest first. Filtering preserves its date and batch order.
 switch(sort.value){
  case 'newest':break
  case 'oldest':visible.reverse();break
  case 'title':visible.sort((a,b)=>a.title.localeCompare(b.title,'en'));break
  case 'duration':visible.sort((a,b)=>(a.duration??Infinity)-(b.duration??Infinity))
 }
 $('.count').textContent=visible.length
 $('.empty').hidden=visible.length>0
 $('.empty p').textContent=favorites&&!saved.size?'Use the heart on any entry to keep it here.':'Try a different category or search term.'
 for(const b of $('.filters').children){
   const selected=b.textContent===category
   b.classList.toggle('selected',selected)
   b.setAttribute('aria-pressed',selected)
 }
 const keep=new Set(visible)
 for(const [x,tile] of tiles){
   if(keep.has(x))continue
   previewsByCard.forget(tile.firstChild)
   tile.remove()
   tiles.delete(x)
 }
 let next=collection.firstChild
 for(const x of visible){
   let tile=tiles.get(x)
   if(!tile){tile=createTile(x);tiles.set(x,tile)}
   if(tile===next)next=next.nextSibling
   else if(tile.isConnected&&collection.moveBefore)collection.moveBefore(tile,next)
   else collection.insertBefore(tile,next)
 }
}
function page(fav){
 favorites=fav;category='All';query.value=''
 $('h1').textContent=fav?'Favorites':'Motion library'
 $('#favorites').classList.toggle('current',fav);$('#library').classList.toggle('current',!fav)
 render()
}
$('#favorites').onclick=()=>page(true)
$('#library').onclick=$('#clear').onclick=()=>page(false)
query.oninput=sort.onchange=render
for(const view of ['list','grid'])$('#'+view).onclick=()=>{
 collection.classList.toggle('list',view==='list')
 for(const v of ['list','grid']){
  $('#'+v).classList.toggle('on',v===view);$('#'+v).setAttribute('aria-pressed',v===view)
 }
}
document.addEventListener('keydown',e=>{
 if(!dialog.open&&(e.key==='/'||(e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)))&&e.target!==query){e.preventDefault();query.focus()}
})
async function copy(text,b){
 try{await navigator.clipboard.writeText(text);const before=b.innerHTML;b.textContent='Copied';b.disabled=true;setTimeout(()=>{b.innerHTML=before;b.disabled=false},1300)}
 catch{prompt('Copy this text',text)}
}
function play(){$('.stage').replaceChildren(frame(entry,true))}
async function inspect(next){
 tab=next
 const token=++version,x=entry
 for(const t of ['inspect','code','notes'])$('#'+t).classList.toggle('current',tab===t)
 panel.replaceChildren();panel.scrollTop=0
 if(tab==='inspect'){
   panel.append(el('p','',x.description))
   const tags=el('div','tags');for(const t of [...x.stack,...x.techniques])tags.append(el('small','',t));panel.append(tags)
   if(x.status==='pending'){panel.append(el('p','',x.validation));return}
   if(mode==='faithful'){panel.append(el('small','',duration+' ms • Switch to Adaptive to customize.'));return}
   const range=el('input'),picker=el('input'),a=el('label','','Duration'),b=el('label','','Accent'),out=el('output','',duration+' ms')
   range.type='range';range.min=100;range.max=Math.min(20000,Math.max(2000,x.duration*2));range.step=1;range.value=duration
   picker.type='color';picker.value=color
   range.oninput=()=>{out.textContent=range.value+' ms'}
   range.onchange=()=>{duration=+range.value;play()}
   picker.onchange=()=>{color=picker.value;play()}
   a.append(range,out);b.append(picker);panel.append(a,b)
   const reset=el('button','','Restore defaults');reset.onclick=()=>setMode('adaptive');panel.append(reset)
   return
 }
 async function read(path){return load('/'+x.path+'/'+path)}
 try{
  if(tab==='code'){
    const text=await read(mode+'/index.html');if(token!==version)return
    const b=el('button','','Copy HTML');b.onclick=()=>copy(text,b);panel.append(b,el('pre','',text));return
  }
  panel.append(el('p','',x.validation+'\n\n'))
  for(const s of x.sources){const a=el('a','',s.creator+' · '+s.time);a.href=s.url;a.target='_blank';a.rel='noopener';panel.append(a)}
  if(x.status!=='pending'){
    const info=await Promise.all(['analysis.md','usage.md'].map(read));if(token!==version)return
    panel.append(el('p','',info.join('\n').replace(/^# /gm,'')))
  }
 }catch{if(token===version)panel.append(el('p','','Could not load entry details.'))}
}
function setMode(m){
 mode=m;color=entry.color;duration=entry.duration
 for(const v of ['faithful','adaptive'])$('#'+v).classList.toggle('on',v===m)
 play();inspect(tab||'inspect')
}
for(const v of ['faithful','adaptive'])$('#'+v).onclick=()=>setMode(v)
for(const v of ['inspect','code','notes'])$('#'+v).onclick=()=>inspect(v)
$('#reset').onclick=play
$('#fullscreen').onclick=()=>$('.stage').requestFullscreen()
function showInspector(show){
 $('#inspector').setAttribute('aria-expanded',show)
 $('#details').hidden=!show
}
$('#inspector').onclick=()=>{
 const details=$('#details')
 showInspector(details.hidden)
 if(!details.hidden)details.scrollIntoView({block:'nearest'})
}
$('#copy').onclick=e=>{
 const detail=entry.status==='pending'?'Pending. Inspect the original before implementation.':mode+' mode, '+duration+' ms, accent '+color+'. Read usage.md and motion.json.'
 copy('Use EchoDesign / '+entry.title+' ('+entry.id+'). '+detail+' Follow AGENTS.md in https://github.com/AceeEcho/EchoDesign/tree/main/'+entry.path+' (repository root for instructions).',e.currentTarget)
}
function route(){
 entry=items.find(x=>x.id===location.hash.slice(1))
 if(!entry){dialog.close();return}
 $('#category').textContent=entry.category+'  /  '+({study:'Reference study',variant:'Variant',original:'Original demo'})[entry.kind]
 $('dialog h2').textContent=entry.title
 const workspace=entry.workspace===true && entry.status!=='pending'
 dialog.classList.toggle('workspace',workspace)
 showInspector(!workspace || matchMedia('(min-height: 680px)').matches)
 syncHeart($('#save'),entry)
 $('.under').hidden=entry.status==='pending';$('#code').hidden=entry.status==='pending'
 tab='inspect';setMode('faithful')
 if(!dialog.open){dialog.showModal();previewsByCard.refresh()}
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{
 if(dialog.open)return
 if(location.hash)history.replaceState(null,'',location.pathname)
 $('.stage').replaceChildren()
 previewsByCard.refresh()
}
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
window.onhashchange=route
try{
 items=await load('/registry/index.json')
 for(const item of items)searchText.set(item,JSON.stringify(Object.values(item)).toLowerCase())
 for(const c of new Set(['All',...items.map(x=>x.category)])){
   const b=el('button','',c)
   b.onclick=()=>{category=c;render()}
   $('.filters').append(b)
 }
 render();route()
}catch(e){collection.textContent='Library could not load. Run npm run index and refresh.';console.error(e)}
