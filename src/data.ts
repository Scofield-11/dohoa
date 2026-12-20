import {parse,type Q} from './course'
import sources from '../reports/sources.json'
const files=import.meta.glob('./??.txt',{query:'?raw',import:'default',eager:true}) as Record<string,string>
export const {bank,dict,topics}=parse(Array.from({length:10},(_,i)=>files['./'+String(i+1).padStart(2,'0')+'.txt']||''))
export const originals=bank.filter(q=>!q.variant)
export const questions=Object.fromEntries(bank.map(q=>[q.id,q]))
export const source=(ref:string)=>ref.split(',').map(s=>{let [d,p]=s.split(':');return sources.find(f=>f.source==='S'+d.padStart(2,'0'))?.file+' · tr. '+p}).join(' · ')
export const fold=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d')
export const shuffled=<T,>(data:T[])=>{const a=data.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const correct=(q:Q,values:string[]):boolean=>q.fields?q.key.every((k,i)=>correct({...q,fields:undefined,key:[k]},[values[i]])):q.kind==='Sắp xếp'?values.join(',')===q.key.join(','):q.options.length?new Set(values).size===values.length&&values.length===q.key.length&&values.every(v=>q.key.includes(v)):!!values[0]?.trim()&&/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(values[0].trim())&&Math.abs(Number(values[0].replace(',','.'))-Number(q.key[0]))<.000001
export const causes=['Quên kiến thức','Hiểu sai','Nhầm công thức','Sai tính toán','Bỏ dữ kiện','Lẫn khái niệm']
export type Answer={values:string[],at?:number,ok?:boolean,confidence?:string,flag?:boolean}
export type Run={id:string,exam:boolean,title:string,list:string[],i:number,orders:Record<string,string[]>,answers:Record<string,Answer>,versions?:Record<string,number>,scroll?:{i:number,y:number,focus:string},end?:number,done?:number,parent?:string}
export type Attempt={qid:string,run:string,answer:Answer,q:Q}
export type DB={schema:1,positions?:Record<string,number>,runs:Record<string,Run>,attempts:Attempt[],learn?:string,exam?:string,notes:Record<string,string>,stars:Record<string,boolean>,causes:Record<string,string>,read:Record<string,number>,last?:string,highlights:Record<string,boolean>,dark:boolean,size:number,leading:number}
export const empty:DB={schema:1,runs:{},attempts:[],notes:{},stars:{},causes:{},read:{},highlights:{},dark:false,size:18,leading:1.8}
export function stats(db:DB,id:string){
 const history=historyById(db).get(id)||[],last=history.at(-1)?.answer,wrong=history.filter(a=>!a.answer.ok)
 const unsure=!!last?.confidence&&last.confidence!=='Chắc chắn'
 const review=!!last&&(!last.ok||unsure)
 let streak=0
 for(const a of history.slice().reverse()){if(!a.answer.ok||(a.answer.confidence&&a.answer.confidence!=='Chắc chắn'))break;streak++}
 const days=review?1:Math.min(30,Math.round([3,7,14,30][Math.min(3,Math.max(0,streak-1))]*(questions[id]?.level>=2?.75:1)))
 const due=last?.at?last.at+days*86400000:Infinity
 return {history,last,wrong,review,unsure,due,first:history[0]?.answer.ok}
}
export function summary(db:DB,qs:Q[]){
 const list=qs.map(q=>stats(db,q.id)),done=list.filter(x=>x.last).length,total=qs.length,right=list.filter(x=>x.first).length
 return {done,total,right,first:done?Math.round(100*right/done)+'%':'Chưa đánh giá',percent:total?Math.round(100*done/total):0,unsure:list.filter(x=>x.unsure).length,wrong:list.filter(x=>x.last&&!x.last.ok).length,review:list.filter(x=>x.review).length}
}

let size=-1,known:DB|undefined
const histories=new Map<string,Attempt[]>()
function historyById(db:DB){
 if(known!==db||size!==db.attempts.length){
 histories.clear();known=db;size=db.attempts.length
 for(const a of db.attempts){
 if(!histories.has(a.qid))histories.set(a.qid,[])
 histories.get(a.qid)!.push(a)
 }
 }
 return histories
}
export function mastery(db:DB,qs:Q[]){
 let count=0,weight=0,points=0,guesses=0,recovered=0
 for(const q of qs){
 const s=stats(db,q.id)
 if(!s.last)continue
 count++
 if(s.last.ok&&s.unsure)guesses++
 if(s.last.ok&&!s.unsure&&s.wrong.length)recovered++
 const w=1+q.level/4
 s.history.slice(-3).reverse().forEach((a,i)=>{
 const scale=w/(2**i)
 weight+=scale
 points+=scale*(a.answer.ok?a.answer.confidence==='Mình đang đoán'?.25:a.answer.confidence==='Chưa chắc'?.6:1:0)
 })
 }
 return {score:count>=3?Math.round(points/weight*100)+'%':'Chưa đủ dữ liệu',count,guesses,recovered}
}
