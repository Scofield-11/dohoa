import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const paths=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(d=>d.isFile()&&d.name!=='sw.js').map(d=>'/'+d.parentPath.replaceAll('\\','/').split('dist').pop().split('/').filter(Boolean).concat(d.name).join('/'))
const hash=createHash('sha256')
paths.forEach(p=>hash.update(readFileSync('dist'+p)))
const name='pixellab-'+hash.digest('hex').slice(0,12)
writeFileSync('dist/sw.js',`
const name=${JSON.stringify(name)},paths=${JSON.stringify(paths)}
async function download(){
 const c=await caches.open(name)
 await c.addAll(paths.map(s=>new Request(s,{cache:'reload'})))
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 if((await caches.keys()).some(k=>k.startsWith('pixellab-')))await download()
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k.startsWith('pixellab-')&&k!==name)await caches.delete(k)
})()))
self.addEventListener('message',e=>{if(e.data==='download')e.waitUntil(download().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))})
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||(e.request.mode!=='navigate'&&!paths.includes(u.pathname)))return
 e.respondWith((async()=>await caches.match(e.request.mode==='navigate'?'/index.html':e.request,{cacheName:name,ignoreVary:true})||fetch(e.request))())
})`)
console.log(name,paths.length,'assets')
