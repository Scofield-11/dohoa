import {casesC} from './casesC.ts'
import {casesB} from './casesB.ts'
import type {Q,Topic} from './course.ts'
import {casesA} from './casesA.ts'
export function concepts(bank:Q[],dict:Record<string,Topic>){
 const seq:Record<string,number>={}
 for(const row of [casesA,casesB,casesC].join('\n').split(/\r?\n/).filter(Boolean)){
  const [topic,task,answer,wrong,why]=row.split('|')
  const t=dict[topic]
  if(!t||!why||!answer||!wrong)throw Error(row)
  const n=seq[topic]=(seq[topic]||0)+1
  const id='check-'+topic+'-'+n
  const k=Array.from(task).reduce((a,c)=>(a*31+c.charCodeAt(0))%997,0)%2
  const truth=answer==='+'||answer==='-'
  const correct=truth?(answer==='+'?'Đúng':'Sai'):answer
  const other=truth?(answer==='+'?'Sai':'Đúng'):wrong
  const side=truth?+(answer==='-'):k
  const options=[{value:correct,why:why+'.'},{value:other,why:truth?wrong+'.':'Điểm cần phân biệt ở lựa chọn “'+other+'” nằm ở điều kiện sau. '+why+'.'}]
  if(side)options.reverse()
  bank.push({id,topic,ch:t.ch,version:1,prompt:task+(truth?'. Đúng hay sai?':'?'),options,key:[String(side)],kind:truth?'Đúng / Sai':'Một lựa chọn',level:truth?1:task.length>75?2:n===1?0:1,
  links:[topic],origin:topic==='shear'?'Mở rộng':'Giải thích bổ sung',explain:why+'.\n'+t.def,method:'concept.'+topic+'.'+n})
 }
}
