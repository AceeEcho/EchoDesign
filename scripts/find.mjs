import {readFileSync} from 'node:fs'
const terms=process.argv.slice(2).join(' ').toLowerCase().split(/\s+/)
const items=JSON.parse(readFileSync('registry/index.json','utf8'))
for(const item of items){
  if(terms.every(term=>JSON.stringify(item).toLowerCase().includes(term)))
    console.log(item.title+' ['+item.status+'] • '+item.path+' • '+item.techniques.join(', '))
}
