import {useState} from 'react'
import {fmt,xy} from './math'
function separate(rgb:number[]){
 const m=Math.max(...rgb)
 return [...rgb.map(v=>m?1-v/m:0),1-m/255]
}
export function Inks({initial}:{initial:number[]}){
 const [ink,I]=useState(()=>separate(initial))
 const rgb=ink.slice(0,3).map(v=>255*(1-v)*(1-ink[3]))
 const standard=separate(rgb),k=standard[3]
 return <>
 <div className="formgrid">{['Đỏ · R','Lục · G','Lam · B'].map((name,i)=><label key={i}>{name} · {fmt(rgb[i])}<input type="range" min="0" max="255" step="0.01" value={rgb[i]} onChange={ev=>I(separate(rgb.map((v,j)=>i===j?+ev.target.value:v)))}/></label>)}</div>
 <div className="swatch" style={{background:'rgb('+rgb.join(',')+')'}}/>
 <div className="formgrid">{['Cyan · C','Magenta · M','Vàng · Y','Đen · K'].map((name,i)=><label key={i}>{name} · {fmt(100*ink[i])}%<input type="range" min="0" max="100" step="0.1" value={100*ink[i]} onChange={ev=>I(ink.map((v,j)=>i===j?+ev.target.value/100:v))}/></label>)}</div>
 <p>RGB chuẩn hóa {xy(rgb.map(x=>x/255))}. Độ sáng Y theo YIQ bằng {Number((rgb.reduce((s,v,i)=>s+v*[.299,.587,.114][i],0)/255).toFixed(4))}.</p>
 <p>CMYK tách đen tối đa {xy(standard)}. Trên thang dư của slide 12, bộ mực là {xy([...standard.slice(0,3).map(v=>v*(1-k)),k])}.</p>
 Mực lý tưởng, bỏ qua gamma. R = (1 − C)(1 − K), tương tự với G, B. Nhiều bộ mực có thể cho cùng một màu. Kéo RGB để tách lại K = 1 − max(R,G,B) trên thang chuẩn hóa. Với đen hoàn toàn, đặt C = M = Y = 0 khi tách.
 </>
}
