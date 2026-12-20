import {dda,midpoint,line,transform,xy,type Point} from './math'
export function Plot({points,trace=false,active=Infinity,center,moveCenter,circle=false}: {points:Point[],trace?:boolean,active?:number,center?:Point,moveCenter?:(v:Point)=>void,circle?:boolean}){
 const bounds=center?[...points,[-8,-8],[8,8]]:points,xs=bounds.map(p=>p[0]),ys=bounds.map(p=>p[1]),x1=Math.floor(Math.min(...xs,0))-1,x2=Math.ceil(Math.max(...xs,4))+1,y1=Math.floor(Math.min(...ys,0))-1,y2=Math.ceil(Math.max(...ys,3))+1
 const s=Math.min(460/(x2-x1),244/(y2-y1)),x=(v:number)=>250+(v-(x1+x2)/2)*s,y=(v:number)=>137-(v-(y1+y2)/2)*s
 return <svg viewBox="0 0 500 274" className="plot" role="img" aria-label={points.map(xy).join(' → ')}>
 {Array.from({length:x2-x1+1},(_,i)=>i+x1).map(i=><g key={i}><path d={'M'+x(i)+' '+y(y1)+'V'+y(y2)} stroke="currentColor" opacity={i===0?.5:.13}/>{i%Math.ceil(18/s)===0&&<text x={x(i)} y={y(y1)+13} textAnchor="middle">{i}</text>}</g>)}
 {Array.from({length:y2-y1+1},(_,i)=>i+y1).map(i=><g key={i}><path d={'M'+x(x1)+' '+y(i)+'H'+x(x2)} stroke="currentColor" opacity={i===0?.5:.13}/>{i%Math.ceil(16/s)===0&&<text x={x(x1)-6} y={y(i)+4} textAnchor="end">{i}</text>}</g>)}
 <text x={x(x2)+6} y={y(0)}>x</text><text x={x(0)+4} y={y(y2)}>y</text>
 {points.map(([u,v],i)=>trace?<rect key={i} x={x(u)-s*.45} y={y(v)-s*.45} width={s*.9} height={s*.9} rx="3" fill={i===active?'#e87930':'#4964eb'} opacity={i<=active?.8:.1}/>:<g key={i}><circle cx={x(u)} cy={y(v)} r="5" fill={i===0?'#e87930':'#475def'}/><text x={x(u)+7} y={y(v)-6}>{['P','Q','R'][i]}</text></g>)}
 {center&&moveCenter&&<g><text x={x(center[0])+8} y={y(center[1])+14}>C</text><circle cx={x(center[0])} cy={y(center[1])} r="10" fill="#ed91384d" stroke="currentColor" style={{cursor:'grab',touchAction:'none'}} onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{
 if(!e.currentTarget.hasPointerCapture(e.pointerId))return
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.ownerSVGElement!.getScreenCTM()!.inverse())
 const clamp=(v:number)=>Math.max(-16,Math.min(16,Math.round(v)))
 moveCenter([clamp((p.x-x(0))/s),clamp((y(0)-p.y)/s)])
 }}/></g>}
 {!circle&&<polyline points={(trace?[points[0],points[points.length-1]]:points).map(([u,v])=>x(u)+','+y(v)).join(' ')} stroke={trace?'#ec7731':'#5264ed'} strokeWidth="2" fill="none"/>}
 </svg>
}
export function Table({rows,step,pick}:{rows:ReturnType<typeof line>,step?:number,pick?:(n:number)=>void}){
 return <div className="scroll"><table><thead><tr>{['Bước','Pixel','d trước','Hướng tiếp','d sau'].map(s=><th key={s}>{s}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr className={i===step?'selected':''} key={i} onClick={()=>pick?.(i)}><td>{pick?<button onClick={()=>pick(i)}>{i}</button>:i}</td><td>{xy([r.x,r.y])}</td><td>{r.d}</td><td>{r.step}</td><td>{rows[i+1]?.d??'—'}</td></tr>)}</tbody></table></div>
}
export function Diagram({topic,p}:{topic:string,p?:number[]}){
 if(['dda','midpoint'].includes(topic)){
 const [x,y,u,v]=p||[2,1,8,5],a=dda([x,y],[u,v]),b=midpoint([x,y],[u,v])
 return <><Plot points={a.map(r=>r.point)} trace/><div className="scroll"><table><thead><tr><th>Bước</th><th>DDA trước làm tròn</th><th>Pixel</th><th>2F cho bước sau</th></tr></thead>
 <tbody>{a.map((r,i)=><tr key={i}><td>{i}</td><td>{xy(r.real)}</td><td>{xy(r.point)}</td><td>{i+1===a.length?'—':b[i].value}</td></tr>)}</tbody></table></div><small>Trục chính theo chiều đi, nửa ô tiến chéo. F được tính trong hệ bước không âm.</small></>
 }
 if(['decision','update','tie','bresenham'].includes(topic)||p?.length===4&&['dash','stroke','polyline','line'].includes(topic)){
 const [x,y,u,v]=p||[2,1,8,5], rows=line([x,y],[u,v])
 return <><Plot points={rows.map(r=>[r.x,r.y])} trace/><p>{rows.map(r=>xy([r.x,r.y])).join(' → ')}</p><Table rows={rows}/></>}
 if(topic==='order'){const [x,y,u,v,a]=p||[2,3,4,1,90],pts=transform([x,y],[u,v],a);return <><Plot points={pts}/><p>{pts.map(xy).join(' → ')}</p></>}
 return null
}
