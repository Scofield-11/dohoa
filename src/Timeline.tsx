import {useEffect,useState,useRef} from 'react'
export function Steps({rows,index,seek,label}:{rows:string[],index:number,seek:(n:number)=>void,label:string}){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{const box=root.current,row=box?.querySelector('tr.selected')
 if(box&&row)box.scrollTop+=row.getBoundingClientRect().top-box.getBoundingClientRect().top-85},[index])
 return <div ref={root} className="scroll trace"><table><thead><tr><th>Bước</th><th>{label}</th></tr></thead>
 <tbody>{rows.map((s,i)=><tr key={i} className={index===i?'selected':''} onClick={()=>seek(i)}><td><button aria-current={i===index?'step':undefined} onClick={()=>seek(i)}>{i+1}</button></td><td>{s}</td></tr>)}</tbody></table></div>
}
export function Timeline({rows,n,change,label}:{rows:string[],n:number,change:(n:number)=>void,label:string}){
 const [play,P]=useState(false),[speed,S]=useState(650),max=rows.length
 useEffect(()=>{
 if(!play)return
 if(n>=max){P(false);return}
 const timer=setTimeout(()=>change(n+1),speed)
 return()=>clearTimeout(timer)
 },[play,n,max,speed,change])
 function seek(i:number){P(false);change(i)}
 return <><div className="actions"><button disabled={n<=1} onClick={()=>seek(n-1)}>Lùi</button>
 <button className="primary" onClick={()=>{if(n>=max)change(1);P(!play)}}>{play?'Tạm dừng':'Chạy'}</button>
 <button disabled={n>=max} onClick={()=>seek(n+1)}>Tiến</button><button onClick={()=>seek(max)}>Xem hết</button>
 <select aria-label="Tốc độ" value={speed} onChange={e=>S(+e.target.value)}>{[1300,650,325].map((v,i)=><option key={v} value={v}>{[0.5,1,2][i]}×</option>)}</select>
 <span>{n} / {max}</span></div><Steps label={label} index={n-1} rows={rows} seek={i=>seek(i+1)}/></>
}
