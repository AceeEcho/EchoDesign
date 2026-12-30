import {createServer} from 'node:http'
import {readFile,realpath} from 'node:fs/promises'
import {extname,relative,resolve,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'

const root=fileURLToPath(new URL('../',import.meta.url))
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.md':'text/plain','.svg':'image/svg+xml','.txt':'text/plain'}
export function serve(open=false,port=4173) {
  const app=createServer(async(req,res)=>{
    const fail=()=>{res.writeHead(404); res.end('Not found')}
    if (req.headers.host!=='127.0.0.1:'+app.address().port || !['GET','HEAD'].includes(req.method)) return fail()
    try {
      let path=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'gallery/index.html'
      if(!/^(gallery\/|registry\/|library\/|instructions\/)[a-zA-Z0-9.\/_-]+$/.test(path)||path.includes('..')||!types[extname(path)])return fail()
      const file=await realpath(resolve(root,path)), local=relative(await realpath(root),file)
      if (local.startsWith('..')||isAbsolute(local))return fail()
      const data=await readFile(file)
      res.writeHead(200,{'Content-Type':types[extname(file)]+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
        'Content-Security-Policy':path.startsWith('library/')?"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; frame-src 'self' about:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"})
      res.end(data)
    } catch { fail() }
  })
  app.once('error',err=>{
    if (port===4173 && err.code==='EADDRINUSE') return serve(open,0)
    throw err
  })
  app.listen(port,'127.0.0.1',()=>{
    const url='http://127.0.0.1:'+app.address().port+'/'
    console.log('EchoDesign  '+url+'   •   Ctrl+C to close')
    if(open)spawn('explorer.exe',[url],{windowsHide:true,detached:true,stdio:'ignore'}).unref()
  })
  return app
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))serve()
