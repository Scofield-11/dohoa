import {sitePath,routePath} from './paths'
import {get,set} from 'idb-keyval'
import {useSyncExternalStore} from 'react'
import {correct,causes,dict,empty,questions,shuffled,type DB,type Run,type Answer} from './data'
import type {Q,Topic} from './course'
import {pad} from './course'
export let db:DB=empty
export let warning=''
const watch=new Set<()=>void>()
let version=0
export async function load(){
 try{db=(await get('pixel-course-v1'))||structuredClone(empty)}
 catch{warning='Không thể truy cập IndexedDB. Hãy xuất bản sao trước khi đóng trang.'}
}
export function useDB(){
 useSyncExternalStore(fn=>{watch.add(fn);return ()=>{watch.delete(fn)}},()=>version)
 return db
}
function notify(){version++;watch.forEach(fn=>fn())}
export function save(refresh=true){
 if(refresh)notify()
 set('pixel-course-v1',db).catch(()=>{warning='Không lưu được tiến độ. Hãy xuất bản sao.';notify()})
}
const object=(x:unknown)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).every(k=>!['__proto__','constructor','prototype'].includes(k))
export function validate(data:DB){
 const require=(test:unknown)=>{if(!test)throw Error('Bản sao không hợp lệ')}
 require(object(data)&&data.schema===1&&Array.isArray(data.attempts)&&[data.runs,data.notes,data.stars,data.read,data.causes,data.highlights].every(object))
 require(Number.isFinite(data.size)&&data.size>=16&&data.size<=28&&[1.8,2.2].includes(data.leading)&&typeof data.dark==='boolean')
 require(Object.values(data.notes).every(n=>typeof n==='string')&&Object.values(data.read).every(Number.isFinite)&&Object.values(data.causes).every(n=>causes.includes(n)))
 for(const d of [data.highlights,data.stars])require(Object.values(d).every(n=>typeof n==='boolean'))
 require(!data.positions||object(data.positions)&&Object.entries(data.positions).every(([id,y])=>Object.hasOwn(dict,id)&&Number.isFinite(y)&&y>=0))
 require(!data.last||Object.hasOwn(dict,data.last))
 require(!data.exam||data.runs[data.exam]?.exam&&!data.runs[data.exam].done)
 require(!data.learn||data.runs[data.learn]?.exam===false)
 const seen=new Set<string>()
 for(const [k,r] of Object.entries(data.runs)){
 require(object(r)&&r.id===k&&/^[a-z0-9]+$/i.test(k)&&typeof r.title==='string'&&typeof r.exam==='boolean'&&object(r.answers)&&object(r.orders))
 require(!r.scroll||object(r.scroll)&&Number.isFinite(r.scroll.y)&&Number.isInteger(r.scroll.i)&&typeof r.scroll.focus==='string')
 require(!r.versions||object(r.versions)&&Object.values(r.versions).every(n=>Number.isInteger(n)&&n>0))
 require(Array.isArray(r.list)&&new Set(r.list).size===r.list.length&&Number.isInteger(r.i)&&r.i>=0&&r.i<r.list.length)
 require((!r.exam||Number.isFinite(r.end))&&(r.done===undefined||Number.isFinite(r.done)))
 for(const id of r.list){
 const q=questions[id],a=r.answers[id],o=r.orders[id]
 require(Object.hasOwn(questions,id)&&Array.isArray(o)&&o.length===q.options.length&&q.options.every((_,i)=>o.includes(String(i))))
 require(object(a)&&Array.isArray(a.values)&&a.values.every(v=>typeof v==='string'&&(!o.length||o.includes(v))))
 require(o.length||a.values.length<=(q.fields?.length||1))
 require(!o.length||a.values.length<=o.length&&new Set(a.values).size===a.values.length)
 require(a.confidence===undefined||['Chắc chắn','Chưa chắc','Mình đang đoán'].includes(a.confidence))
 require(a.at===undefined||Number.isFinite(a.at)&&a.at>0&&typeof a.ok==='boolean')
 require(!r.exam||!!r.done===!!a.at)
 if(a.at)seen.add(k+'/'+id)
 }}
 for(const a of data.attempts){
 const saved=data.runs[a.run]?.answers[a.qid],q=a.q
 require(seen.delete(a.run+'/'+a.qid)&&saved?.at&&saved.at===a.answer.at&&saved.ok===a.answer.ok&&JSON.stringify(saved.values)===JSON.stringify(a.answer.values))
 require(q.id===a.qid&&q.topic===questions[q.id].topic&&Number.isInteger(q.version)&&typeof q.explain==='string'&&typeof q.prompt==='string'&&Array.isArray(q.links)&&q.links.every(l=>Object.hasOwn(dict,l)))
 require(Array.isArray(q.options)&&q.options.length===data.runs[a.run].orders[q.id].length&&q.options.every(o=>typeof o.value==='string'&&typeof o.why==='string')&&Array.isArray(q.key)&&q.key.every(v=>typeof v==='string'))
 require(!q.fields||Array.isArray(q.fields)&&q.fields.every(v=>typeof v==='string'))
 require(!q.params||JSON.stringify(q.params)===JSON.stringify(questions[q.id].params))
 require(!q.detail||JSON.stringify(q.detail)===JSON.stringify(questions[q.id].detail))
 require(typeof q.kind==='string'&&typeof q.origin==='string'&&correct(q,saved.values)===saved.ok)
 a.answer=saved
 }
 require(seen.size===0)
}
export async function restore(data:DB){
 validate(data)
 if(confirm('Thay dữ liệu trên trình duyệt này bằng bản sao có '+data.attempts.length+' lượt trả lời? Bản hiện tại được lưu dự phòng.')){
 await set('pixel-previous',db)
 await set('pixel-course-v1',data)
 db=data;history.replaceState({},'',sitePath('/'));notify();scrollTo(0,0)
 }
}
export const article=(t:Topic)=>'/ly-thuyet/'+pad(t.ch)+'/'+t.id+'#'+t.id
export const here=()=>routePath()+location.search+location.hash
export const runURL=(r:Run)=>'/'+(r.exam?'thi-thu':'trac-nghiem')+'/luot/'+r.id
export const resumeURL=(t:Topic)=>article(t).replace('#','?tiep=1#')
const panel=()=>document.querySelector<HTMLElement>('.panel')
function remember(){
 const [,part,route,id]=routePath().split('/')
 if(route==='luot'&&db.runs[id]&&!location.search){
 const r=db.runs[id]
 r.scroll={i:r.i,y:scrollY,focus:document.activeElement?.id||r.scroll?.focus||''}
 }else if(part==='ly-thuyet'){
 const key=document.querySelector('.reading')?.getAttribute('data-topic')
 if(key&&(!id||key===id)){
 db.positions??={}
 db.positions[key]=Math.max(0,scrollY)
 }
 }
}
export function capture(){
 remember()
 const y=scrollY
 history.replaceState({...history.state,y,focus:document.activeElement?.id||undefined,inner:panel()?.scrollTop,expanded:Array.from(document.querySelectorAll<HTMLDetailsElement>('main details[id][open]')).map(d=>d.id)},'')
 save(false)
}
let timer=0
addEventListener('scroll',()=>{
 clearTimeout(timer)
 remember()
 timer=window.setTimeout(()=>save(false),220)
},{passive:true})
export function position(){
 const state=history.state,target=document.getElementById(location.hash.slice(1)),p=panel()
 for(const key of state?.expanded||[]){
 const details=document.getElementById(key)
 if(details instanceof HTMLDetailsElement)details.open=true
 }
 const r=db.runs[routePath().split('/')[3]]
 const old=r?.scroll?.i===r?.i&&!location.search?r?.scroll:undefined
 const focus=document.getElementById(state?.focus||old?.focus||'')
 if(p){
 p.scrollTop=state?.inner||0
 const el=focus&&p.contains(focus)?focus:p.querySelector('button')
 el?.focus({preventScroll:true})
 }else focus?.focus({preventScroll:true})
 const y=old?.y??state?.y??(location.search.includes('tiep=1')?db.positions?.[location.hash.slice(1)]:undefined)
 if(y!=null)scrollTo(0,y)
 else if(target)target.scrollIntoView({block:'start'})
 else scrollTo(0,0)
}
export function go(url:string,replace=false,preserve=false){
 capture()
 const next=new URL(url,location.origin)
 if(history.state?.originRun&&next.pathname.startsWith('/ly-thuyet/')&&!next.searchParams.has('tu')){
 next.searchParams.set('tu',history.state.originRun)
 url=next.pathname+next.search+next.hash
 }
 const run=routePath().split('/')[3]
 const from=history.state?.originRun||(routePath().includes('/luot/')&&!location.search?run:undefined)
 const linked=from&&(next.searchParams.get('tu')===from||next.searchParams.has('doc')&&next.pathname===routePath())
 if(from&&next.pathname.endsWith('/luot/'+from)&&!next.search&&history.state?.hops){history.go(-history.state.hops);return}
 history[replace?'replaceState':'pushState']({y:preserve?scrollY:undefined,originRun:linked?from:undefined,hops:linked?(history.state?.hops||0)+1:0},'',sitePath(url))
 notify()
 requestAnimationFrame(position)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
addEventListener('popstate',()=>{notify();requestAnimationFrame(position)})
addEventListener('pagehide',capture)
document.addEventListener('visibilitychange',()=>{if(document.hidden)capture()})
export function start(qs:Q[],title:string,minutes=0,mix=false,parent?:string){
 if(!qs.length)return
 const id=Date.now().toString(36),list=qs.map(q=>q.id),orders:Run['orders']={},answers:Run['answers']={}
 for(const q of qs){const ord=q.options.map((_,i)=>String(i));orders[q.id]=mix||q.kind==='Sắp xếp'?shuffled(ord):ord;if(q.kind==='Sắp xếp'&&orders[q.id].join()===ord.join())orders[q.id].reverse();answers[q.id]={values:[]}}
 const r:Run={id,versions:Object.fromEntries(qs.map(q=>[q.id,q.version])),title,exam:minutes>0,list,orders,answers,i:0,end:minutes?Date.now()+minutes*60000:undefined,parent}
 db.runs[id]=r
 if(minutes)db.exam=id;else if(!parent)db.learn=id
 save(false);go(runURL(r),routePath().includes("/cau/"))
}
export function grade(r:Run,q:Q){
 const a=r.answers[q.id]
 if(a.at)return
 a.at=Date.now();a.ok=correct(q,a.values)
 db.attempts.push({run:r.id,qid:q.id,q,answer:a})
}
export function submit(r:Run){
 if(r.done)return
 r.done=Date.now()
 for(const id of r.list)grade(r,questions[id])
 if(db.exam===r.id)delete db.exam
 save()
 if(routePath()===runURL(r))go(runURL(r)+'?ket-qua',true)
}
export function change(r:Run,q:Q,patch:Partial<Answer>,check=false){
 if(r.end&&!r.done&&Date.now()>=r.end)return submit(r)
 if(r.answers[q.id].at&&(patch.values||check||r.exam))return
 Object.assign(r.answers[q.id],patch)
 if(check&&!r.exam)grade(r,q)
 save()
}
setInterval(()=>{for(const r of Object.values(db.runs))if(!r.done&&r.end&&Date.now()>=r.end)submit(r)},500)
