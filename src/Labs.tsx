import {sitePath} from './paths'
import {Steps} from './Timeline'
import {labFor,labQuestion} from './labRoutes'
import {Inks} from './Inks'
import {useState,useEffect} from 'react'
import {dict,topics,questions} from './data'
import {db,article,runURL,go} from './store'
import {line,clip,transform,xy,outcode,fmt,type Point} from './math'
import {Compare} from './Compare'
import {Plot,Table} from './Diagram'
import {MoreLab,more} from './MoreLabs'
const labs=[
 ['bresenham','Vẽ đoạn thẳng','Hàng của pixel tiếp theo có thay đổi không?'],
 ['order','Tịnh tiến và xoay','Nếu đảo thứ tự, điểm cuối sẽ ở đâu?'],
 ['rgb','Phối màu RGB','Khi tăng đỏ và xanh lá cùng lúc, ta được màu gì?'],
 ['code','Cắt đoạn thẳng','Hai đầu ở ngoài có luôn bị loại?'],
 ['axis','Xoay khối 3D','Điểm nằm trên trục quay sẽ đi đâu?'],
 ['gouraud','So sánh tô bóng','Đốm sáng có biến mất khi chỉ tính sáng ở các đỉnh?'],
 ['bezier','Đường cong Bézier','Kéo điểm điều khiển giữa, đường có đi qua nó không?'],
 ['begin','Trạng thái OpenGL','Đổi màu sau khi đưa đỉnh có ảnh hưởng đến đỉnh cũ?'],
 ['perspective','Chiếu phối cảnh','Tăng gấp đôi độ sâu làm kích thước ảnh đổi ra sao?'],
 ['midcircle','Đường tròn','Phản chiếu một điểm qua các trục cho bao nhiêu điểm phân biệt?'],...more
]
function Ball({angle}:{angle:number}){
 // Chung một lưới các điểm trên bán cầu, cùng phép chiếu trực giao và đèn định hướng.
 const a=angle*Math.PI/180,L=[Math.sin(a),.32,Math.cos(a)]
 function normal(x:number,y:number){return [x,y,Math.sqrt(Math.max(0,1-x*x-y*y))]}
 function shade(n:number[],spec=true){
 const d=n.reduce((s,k,i)=>s+k*L[i],0)/(Math.hypot(...n)*Math.hypot(...L))||0
 return .14+.66*Math.max(0,d)+(spec&&d>0?.65*Math.pow(Math.max(0,2*d*n[2]/Math.hypot(...n)-L[2]/Math.hypot(...L)),24):0)
 }
 const paths:string[][]=[[],[],[]]
 for(let j=0;j<96;j++)for(let i=0;i<96;i++){
 const x=(i-47.5)/48,y=(47.5-j)/48
 if(x*x+y*y>=1)continue
 const u=Math.floor(x*3)/3,v=Math.floor(y*3)/3,r=(x-u)*3,s=(y-v)*3
 const A=normal(u+1/3,v),B=normal(u,v+1/3),C=r+s<1?normal(u,v):normal(u+1/3,v+1/3)
 const weights=r+s<1?[r,s,1-r-s]:[1-s,1-r,r+s-1]
 const mix=(a:number,b:number,c:number)=>weights[0]*a+weights[1]*b+weights[2]*c
 const values=[shade(A.map((k,h)=>(k+B[h]+C[h])/3),false),mix(shade(A),shade(B),shade(C)),shade(A.map((k,h)=>mix(k,B[h],C[h])))]
 values.forEach((z,m)=>{let k=Math.min(79,Math.round(z*60));paths[m][k]=(paths[m][k]||'')+'M'+i+' '+j+'h1v1h-1Z'})
 }
 return <><svg viewBox="0 0 330 120" className="plot">{paths.map((ps,m)=><g key={m} transform={'translate('+(7+110*m)+' 2)'}>{ps.map((d,k)=><path key={k} d={d} fill={'hsl(229 78% '+k*1.22+'%)'} shapeRendering="crispEdges"/>)}<text x="48" y="111" textAnchor="middle">{['Lambert phẳng','Gouraud','Phong'][m]}</text></g>)}</svg><p>Trái dùng khuếch tán theo từng mặt. Hai hình còn lại cùng mô hình sáng có phản xạ gương. Ở giữa nội suy mức sáng đỉnh. Bên phải nội suy rồi chuẩn hóa pháp tuyến trước khi tính sáng, nên có thể thấy đốm sáng nằm giữa các đỉnh.</p></>
}
export default function Labs({id}:{id:string}){
 const url=new URLSearchParams(location.search),q=questions[url.get('q')||''],r=db.runs[url.get('tu')||''],t=dict[id]
 id=labFor(id)||id
 const k=Math.max(0,labs.findIndex(l=>l[0]===id))
 const initial=q&&labQuestion(q)===id?q.params:undefined
 return <><div className="heading"><h1>Phòng mô phỏng</h1>{r&&<a href={sitePath(runURL(r))}>← Quay lại câu {r.i+1}</a>}</div>
 <div className="actions lablist">{labs.map(([id,s],i)=><button key={id} className={i===k?'primary':'outline'} onClick={()=>go('/mo-phong/'+id+(r?'?tu='+r.id:''))}>{s}</button>)}</div>
 {k>=10?<MoreLab key={k+':'+q?.id} i={k-10} initial={initial}/>:<Lab key={k+':'+q?.id} k={k} initial={initial}/>}</>
}
function Lab({k,initial}:{k:number,initial?:number[]}){
 const origin:Point=[initial?.[5]??0,initial?.[6]??0]
 const [scale,setScale]=useState(1),[center,setCenter]=useState<Point>(origin),[reset,resetInk]=useState(0)
 const init=initial||[[2,1,8,5],[2,3,4,1,90],[55,97,236],[0,1,10,7],[35,1,2,1],[32],[50,12,50],[0],[3,6],[5]][k]
 const [p,P]=useState(init),[flag,F]=useState(false),[n,N]=useState(0),[run,R]=useState(false),[speed,S]=useState(650)
 const [a,b,c,d,e]=p,rows=k===0?line([a,b],[c,d],!flag):[],cuts=k===3?clip([a,b],[c,d]):[]
 const circle:Point[][]=[]
 if(k===9){let x=0,y=a,d=1-a;while(x<=y){
 circle.push([[x,y],[y,x],[-x,y],[-y,x],[x,-y],[y,-x],[-x,-y],[-y,-x]])
 if(d<0)d+=2*x+3;else{d+=2*(x-y)+5;y--}x++
 }}
 const max=({0:rows.length-1,3:cuts.length-1,7:5,9:circle.length-1} as Record<number,number>)[k]||0
 const step=Math.min(n,max)
 useEffect(()=>{if(!run)return;if(n>=max){R(false);return}const timer=setTimeout(()=>N(n+1),speed);return()=>clearTimeout(timer)},[run,n,max,speed])
 const sliders=(s:string,min=0,max=10)=><div className="formgrid">{s.split('|').map((name,i)=><label key={i}>{name} · {p[i]}<input type="range" min={k===1&&i===4?-180:k===4&&i===0?0:min} max={k===1&&i===4?180:k===4&&i===0?360:max} value={p[i]} onChange={ev=>{P(p.map((v,j)=>i===j?+ev.target.value:v));N(0);R(false)}}/></label>)}</div>
 const toggle=(s:string)=><label><input type="checkbox" checked={flag} onChange={()=>{F(!flag);N(0)}}/> {s}</label>
 let view
 if(k===0)view=<>{sliders('Ax|Ay|Bx|By',-10,Math.max(12,...init))}{toggle('Khi d = 0 giữ trục phụ theo lưu đồ')}<Compare limit={Math.max(12,...init)} rows={rows} p={p} n={step} hold={flag} set={next=>{R(false);P(next);N(0)}}/><p>Bresenham · {rows[step].step} · d = {rows[step].d}. Trục dài luôn tiến một ô. Khi d {flag?'<':'≤'} 0, trục ngắn cũng tiến một ô. Dấu bước theo chiều từ A đến B.</p><Table rows={rows} step={step} pick={i=>{N(i);R(false)}}/></>
 if(k===1){const pts=transform([a,b],[c,d],e,flag,center,scale);view=<>{sliders('Px|Py|Dịch x|Dịch y|Góc (°)',-18,18)}<div className="formgrid">{center.map((val,i)=><label key={i}>Tâm {i?'y':'x'} · {val}<input type="range" min="-16" max="16" value={val} onChange={e=>setCenter(i?[center[0],+e.target.value]:[+e.target.value,center[1]])}/></label>)}<label>Co giãn đều · {scale}<input type="range" min="0.25" max="2" step="0.25" value={scale} onChange={e=>setScale(+e.target.value)}/></label></div>{toggle('Xoay và co giãn trước khi tịnh tiến')}<Plot points={pts} center={center} moveCenter={setCenter}/><small>Kéo vòng C để đổi tâm quay và co giãn. Với vectơ cột, tích tác động từ phải sang trái.</small><p>{flag?"T(d) T(C) R S T(−C) P":"T(C) R S T(−C) T(d) P"}</p><p>{pts.map(xy).join(' → ')}</p>Trục y hướng lên, góc dương ngược chiều kim đồng hồ. Khi dịch trước, vectơ dịch cũng bị quay theo điểm.</>}
 if(k===2)view=<Inks key={reset} initial={init}/>
 if(k===3){const row=cuts[step],code=(p:Point)=>outcode(...p).toString(2).padStart(4,'0');view=<>{sliders('Ax|Ay|Bx|By',-2,12)}<svg className="plot" viewBox="-3 -3 16 16" aria-label="Kéo hai đầu A và B qua cửa sổ cắt"><g transform="translate(0 10) scale(1 -1)" strokeWidth=".08"><rect x="2" y="2" width="6" height="4" stroke="#5468eb" fill="#5266ff22"/><line x1={a} y1={b} x2={c} y2={d} stroke="gray" strokeDasharray=".2 .1"/><line x1={row.a[0]} y1={row.a[1]} x2={row.b[0]} y2={row.b[1]} stroke="orange" strokeWidth=".15"/>{[0,2].map(j=><circle key={j} cx={p[j]} cy={p[j+1]} r=".42" fill={j?'#e87723':'#4869e0'} style={{touchAction:'none',cursor:'grab'}} onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={ev=>{
 if(!ev.currentTarget.hasPointerCapture(ev.pointerId))return
 const pt=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ev.currentTarget.getScreenCTM()!.inverse())
 const clamp=(v:number)=>Math.min(12,Math.max(-2,Math.round(v)))
 P(p.map((v,h)=>h===j?clamp(pt.x):h===j+1?clamp(pt.y):v));N(0);R(false)
 }}/> )}</g></svg><Steps label="Điểm, mã vùng và thao tác" rows={cuts.map(r=>'A'+xy(r.a)+' '+code(r.a)+' · B'+xy(r.b)+' '+code(r.b)+' · '+r.action)} index={step} seek={i=>{N(i);R(false)}}/>
 <p>{row.action} · A{xy(row.a)} {code(row.a)} · B{xy(row.b)} {code(row.b)}</p>Cửa sổ [2,8] × [2,6]. Thứ tự bit trên, dưới, phải, trái. Hai mã 0 thì nhận. Có bit chung bằng 1 thì loại. Nếu chưa quyết định được, thay đầu ngoài bằng giao điểm.</>}
 if(k===4){
 const u=[b,c,d].map(x=>x/(Math.hypot(b,c,d)||1)),ang=a*Math.PI/180,cos=Math.cos(ang),sin=Math.sin(ang)
 const pts=Array.from({length:8},(_,i)=>{const v=[1,2,4].map(h=>i&h?1:-1),dot=v.reduce((s,x,i)=>s+x*u[i],0);return v.map((x,j)=>{const m=(j+1)%3,l=(j+2)%3;return x*cos+u[j]*dot*(1-cos)+(u[m]*v[l]-u[l]*v[m])*sin})})
 const project=([x,y,z]:number[])=>[160+45*(x-.5*z),120-45*(y-.3*z)]
 view=<>{sliders('Góc °|Trục x|Trục y|Trục z',-4,4)}{Math.hypot(b,c,d)?<><svg className="plot" viewBox="0 0 320 240">{pts.map((pt,i)=>[1,2,4].map(m=><polyline key={i+':'+m} points={project(pt).join(',')+' '+project(pts[i^m]).join(',')} fill="none" stroke="#5067e8" strokeWidth="2"/>))}<polyline points={[project(u.map(x=>-2*x)),project(u.map(x=>2*x))].map(v=>v.join(',')).join(' ')} stroke="orange" strokeWidth="2"/></svg><p>(1,1,1) → {xy(pts[7])}. Trục màu cam qua O, quy tắc tay phải. Thành phần song song với trục giữ nguyên.</p></>:<p>Hãy chọn trục khác vectơ không.</p>}</>}
 if(k===5)view=<>{sliders('Góc đèn (°)',-90,90)}<Ball angle={a}/></>
 if(k===6){const f=c/100,pt=(u:number,v:number,w:number)=>u*(1-f)**2+2*v*f*(1-f)+w*f*f;view=<>{sliders('Tay nắm x|Tay nắm y|Tham số t (%)',0,100)}<svg viewBox="-4 -4 108 108" className="plot" style={{touchAction:'none',cursor:'crosshair'}} onPointerDown={event=>{event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={event=>{if(event.buttons){const q=new DOMPoint(event.clientX,event.clientY).matrixTransform(event.currentTarget.getScreenCTM()!.inverse());const f=(v:number)=>Math.round(Math.max(0,Math.min(100,v)));P([f(q.x),f(q.y),c])}}}><polyline points={'0,90 '+a+','+b+' 100,90'} fill="none" stroke="currentColor" strokeWidth=".5" strokeDasharray="2 1"/><path d={'M0 90 Q'+a+' '+b+' 100 90'} fill="none" stroke="#465cf0"/><circle cx={a} cy={b} r="2" fill="currentColor"/><circle cx={pt(0,a,100)} cy={pt(90,b,90)} r="2" fill="orange"/></svg><p>B({f}) = {xy([pt(0,a,100),pt(90,b,90)])} · y hướng xuống. Trọng số tay nắm là 2t(1 − t), lớn nhất bằng 1/2. Hai đầu luôn cố định.</p></>}
 const commands=['glBegin(GL_TRIANGLES)',flag?'glColor3f(0,0,1)':'glColor3f(1,0,0)','glVertex2f(-1,-1)','glVertex2f(1,-1)','glVertex2f(0,1)','glEnd()']
 if(k===7)view=<>{toggle('Chọn màu xanh thay cho đỏ')}<Steps rows={commands.map((cmd,i)=>cmd+' · '+['Mở nhóm',flag?'Đặt lam':'Đặt đỏ','1 đỉnh','2 đỉnh','3 đỉnh','Đóng nhóm'][i])} index={step} label="Lệnh và trạng thái" seek={i=>{N(i);R(false)}}/><svg className="plot" viewBox="0 0 200 120"><g fill={flag?'blue':'red'}>{step>=5?<path d="M30 100L170 100L100 10Z"/>:[[30,100],[170,100],[100,10]].slice(0,Math.max(0,step-1)).map(([x,y])=><circle key={x} cx={x} cy={y} r="3"/>)}</g></svg>Mô phỏng trạng thái OpenGL cổ điển. Chấm tròn chỉ đánh dấu đỉnh đã gửi. Mỗi đỉnh nhận màu hiện thời lúc gọi glVertex. Hình hoàn chỉnh được minh họa sau glEnd.</>
 if(k===8)view=<>{sliders('Độ sâu A|Độ sâu B',1,12)}{toggle('Chiếu song song')}<svg className="plot" viewBox="0 0 240 120">{[a,b].map((z,i)=><circle key={i} cx={60+i*120} cy={60} r={flag?30:55/z} fill={i?'#f49541':'#5572ff'}/>)}</svg>Hai vật cùng bán kính. Khi chiếu phối cảnh, bán kính ảnh tỷ lệ nghịch với khoảng cách dọc trục nhìn. Chiếu song song giữ tỉ lệ ở hai độ sâu.</>
 if(k===9)view=<>{sliders('Bán kính',1,16)}<Plot trace circle active={8*step+7} points={circle.flat()}/><Steps label="Điểm và F tại trung điểm kế" rows={circle.map(([[x,y]])=>xy([x,y])+' · F = '+((x+1)**2+(y-.5)**2-a*a))} index={step} seek={i=>{N(i);R(false)}}/><p>Tâm O, điểm đang xét {xy(circle[step][0])}. Đổi dấu và hoán vị sinh {new Set(circle[step].map(xy)).size} điểm phân biệt.</p></>
 return <section className="card lab"><h2>{labs[k][1]}</h2><p>{labs[k][2]}</p><div className="actions">{max>0&&<><button disabled={!n} onClick={()=>{R(false);N(step-1)}}>Lùi</button><button className="primary" onClick={()=>{if(step===max)N(0);R(!run)}}>{run?'Tạm dừng':'Chạy'}</button><button disabled={step>=max} onClick={()=>{R(false);N(step+1)}}>Tiến</button><span>{step+1}/{max+1}</span><select aria-label="Tốc độ" value={speed} onChange={e=>S(+e.target.value)}>{[1300,650,325].map((v,i)=><option key={v} value={v}>{[0.5,1,2][i]}×</option>)}</select></>}<button className="outline" onClick={()=>{R(false);P(init);N(0);F(false);setScale(1);setCenter(origin);resetInk(reset+1)}}>Đặt lại</button></div>{view}<p>{dict[labs[k][0]]&&<a href={sitePath(article(dict[labs[k][0]]))}>Xem lý thuyết →</a>}</p></section>
}
