import {useRef} from 'react'
import {dda,midpoint,xy,type line} from './math'

type Props={p:number[],rows:ReturnType<typeof line>,n:number,limit:number,hold:boolean,set:(p:number[])=>void}
export function Compare({p,rows,n,hold,set,limit}:Props){
 const [ax,ay,bx,by]=p,hi=limit,unit=306/(hi+10),x=(u:number)=>24+(u+10)*unit,y=(v:number)=>18+(hi-v)*unit
 const m=rows.length-1
 const drag=useRef(-1)
 function move(e:React.PointerEvent<SVGSVGElement>){
 if(drag.current===-1)return
 const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse())
 const clamp=(t:number)=>Math.min(limit,Math.max(-10,Math.round(t)))
 const next=[...p]
 next[drag.current]=clamp((q.x-24)/unit-10)
 next[drag.current+1]=clamp(hi-(q.y-18)/unit)
 set(next)
 }
 const mid=midpoint([ax,ay],[bx,by],!hold)
 const table=dda([ax,ay],[bx,by]).map(({point,real},i)=>({dda:point,real,r:rows[i],mid:mid[i].value}))
 return <><p>Kéo A hoặc B trên lưới, hoặc chỉnh thanh trượt. Trục y hướng lên. Vuông lam là Bresenham, vòng cam là DDA. Chấm lục là Midpoint khi dùng cùng quy tắc hòa với Bresenham.</p>
 <svg className="plot" viewBox="-14 -4 370 358" aria-label="Lưới so sánh ba thuật toán đường thẳng" style={{touchAction:'none'}} onPointerMove={move} onPointerUp={()=>drag.current=-1} onPointerCancel={()=>drag.current=-1}>
 {Array.from({length:hi+11},(_,i)=>i-10).map(t=><g key={t}><path d={'M'+x(t)+' 15V327 M20 '+y(t)+'H334'} stroke="currentColor" opacity={t===0?.48:.13}/><text x={x(t)} y={342} textAnchor="middle">{hi<=12||t%2===0?t:''}</text><text x={13} y={y(t)+3} textAnchor="end">{hi<=12||t%2===0?t:''}</text></g>)}
 <path d={'M'+x(ax)+' '+y(ay)+'L'+x(bx)+' '+y(by)} stroke="currentColor" opacity=".65"/>
 {table.map(({dda,r},i)=><g key={i} opacity={i>n?.15:1}><rect x={x(r.x)-unit*.4} y={y(r.y)-unit*.4} width={unit*.8} height={unit*.8} rx="2" fill="#4d67e8"/><circle cx={x(dda[0])} cy={y(dda[1])} r={unit*.28} stroke="#ffa43a" strokeWidth="2" fill="none"/><circle cx={x(mid[i].point[0])} cy={y(mid[i].point[1])} r={unit*.16} fill="#27d8ae"/></g>)}
 {[0,2].map(j=><g key={j} transform={'translate('+x(p[j])+' '+y(p[j+1])+')'}><text x="6" y="-8">{j?'B':'A'}</text><circle r="10" fill="transparent" stroke="currentColor" style={{cursor:'grab'}} onPointerDown={e=>{drag.current=j;e.currentTarget.ownerSVGElement!.setPointerCapture(e.pointerId)}}/></g>)}
 </svg>
 <div className="example">Bước {n}. DDA ở {xy(table[n].real)}, làm tròn nửa đơn vị theo chiều tiến thành {xy(table[n].dda)}. Bresenham ở {xy([rows[n].x,rows[n].y])}. {n===m?'Đã chạm điểm cuối.':'Midpoint có 2F = '+table[n].mid+' và d = '+rows[n].d+'. Hai số đối dấu theo quy ước đang dùng.'} {hold&&'Khi hòa, DDA có thể chọn pixel khác vì đang làm tròn theo chiều tiến.'}</div></>
}
