import {readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {collect} from './index.mjs'
const read=file=>readFileSync(file,'utf8')
export function bundle(){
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
  return read('gallery/index.html')
  .replace('href="/" class="brand"', 'href="#" class="brand"')
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; frame-src 'self' about:; base-uri 'none'; form-action 'none'">`)
  .replaceAll('/gallery/echo.svg',logo)
  .replace('<link rel="stylesheet" href="/gallery/style.css">',()=>'<style>'+read('gallery/style.css')+'</style>')
  .replace('<script type="module" src="/gallery/app.js"></script>',()=>'<script type="module">'+embed+
    read('gallery/app.js').replace("import {previews} from './previews.js'",()=>read('gallery/previews.js'))+'</script>')
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  writeFileSync('EchoDesign.html',bundle())
  console.log('Offline gallery written to EchoDesign.html')
}
