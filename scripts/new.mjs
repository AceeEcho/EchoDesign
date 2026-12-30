import {readFileSync,mkdirSync,writeFileSync,copyFileSync,existsSync} from 'node:fs'
import {slug,collect} from './index.mjs'
const [category,id,...parts]=process.argv.slice(2)
if(!category||!id||!slug.test(category)||!slug.test(id)||!parts.length)throw Error('npm run new -- category-slug entry-id "Display name"')
const path='library/'+category+'/'+id
if(existsSync(path)||collect().some(m=>m.id===id))throw Error('Choose a unique id')
const m=JSON.parse(readFileSync('templates/manifest.json','utf8'))
Object.assign(m,{id,category:category.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '),title:parts.join(' '),added:new Date().toISOString().slice(0,10)})
mkdirSync(path+'/adaptive',{recursive:true})
mkdirSync(path+'/faithful')
writeFileSync(path+'/manifest.json',JSON.stringify(m,null,2)+'\n')
for(const name of ['analysis.md','motion.json','usage.md'])copyFileSync('templates/'+name,path+'/'+name)
console.log('Complete '+path+' and both standalone HTML previews, or keep only the pending manifest.')
