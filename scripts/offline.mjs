import {readFileSync,writeFileSync} from 'node:fs'
import {collect} from './index.mjs'
const read=file=>readFileSync(file,'utf8')
const items=collect()
const files={'/registry/index.json':items}
for(const m of items.filter(m=>m.status!=='pending')){
  for(const suffix of ['adaptive/index.html','faithful/index.html','analysis.md','usage.md']){
    const path=m.path+'/'+suffix
    files['/'+path]=read(path)
  }
}
const embed='const bundled='+JSON.stringify(files).replaceAll('<','\\u003c')+';\n'
const logo='data:image/svg+xml;base64,'+Buffer.from(read('gallery/echo.svg')).toString('base64')
writeFileSync('EchoDesign.html',read('gallery/index.html')
.replaceAll('/gallery/echo.svg',logo)
.replace('<link rel="stylesheet" href="/gallery/style.css">',()=>'<style>'+read('gallery/style.css')+'</style>')
.replace('<script type="module" src="/gallery/app.js"></script>',()=>'<script type="module">'+embed+read('gallery/app.js')+'</script>'))
console.log('Offline gallery written to EchoDesign.html')
