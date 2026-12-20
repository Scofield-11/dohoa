import {Timeline} from './Timeline'
import {useState,useRef} from 'react'
import {xy,fmt,type Point} from './math'
export const more=[
 ['dither','Dithering và bán sắc','Điều gì xảy ra khi giảm số mức mà vẫn giữ độ sáng trung bình?'],
 ['ellipse','Elip hai miền','Khi nào phải chuyển từ tăng x sang giảm y?'],
 ['flood','Tô tràn','Đường chéo có cho phép màu đi qua không?'],
 ['scan','Tô theo đường quét','Số khoảng cần tô thay đổi ra sao ở phần lõm?'],
 ['glyph','Phóng chữ','Nét nào vẫn giữ được cạnh xiên khi phóng to?'],
 ['zbuffer','Z-buffer','Đảo thứ tự vẽ có làm thay đổi điểm ảnh cuối không?'],
 ['bsp','Duyệt BSP','Mắt đổi phía mặt phân chia thì nhánh nào được vẽ trước?'],
 ['hermite','Đường Hermite','Đổi hướng đạo hàm đầu có làm đổi điểm cuối?'],
 ['patch','Lưới mặt Bézier','Điểm giữa lưới điều khiển kéo mặt lên bao nhiêu?'],
 ['voronoi','Voronoi và TIN','Ở đâu khoảng cách đến hai trạm bằng nhau?'],
 ['polygon','Cắt đa giác','Khi tam giác dịch qua biên, phần còn lại có mấy đỉnh?'],
 ['frustum','Khối nhìn','Vật nào nằm ngoài giới hạn camera?']
]
const samples=[[60],[8,4],[2,3],[4],[5],[70,30,48],[1],[135,100,50],[60,10],[95,60],[0,0],[60,3,8,6,2]]
const titles=['Độ sáng trung tâm (%)','Bán trục ngang|Bán trục dọc','Cột hạt|Hàng hạt','Hàng quét','Độ phóng','Sâu đỏ (%)|Sâu lam (%)|Sâu lục (%)','Vị trí mắt','Hướng đầu (°)|Hướng cuối (°)|Tham số t (%)','Độ cao tay nắm|Số khoảng chia','Trạm C · x|Trạm C · y','Dịch x|Dịch y','Góc mở (°)|Mặt gần|Mặt xa|Độ sâu điểm|Độ lệch ngang']
const span=[[0,100],[1,12],[0,9],[0,9],[1,8],[1,99],[-8,8],[-180,180],[-90,90],[10,190],[-75,75],[5,100]]
const purple='#5266eb',orange='#ef833b',green='#1ab887',blue='#3182ea'
function ellipse(a:number,b:number){
 let x=0,y=b
 const pts:{x:number,y:number,r:number}[]=[]
 const F=(x:number,y:number)=>b*b*x*x+a*a*y*y-a*a*b*b
 while(b*b*x<a*a*y){
 pts.push({x,y,r:1})
 if(F(x+1,y-.5)>=0)y--
 x++
 }
 while(y>=0){
 pts.push({x,y,r:2})
 if(F(x+.5,y-1)<0)x++
 y--
 }
 return pts
}
function fill(x:number,y:number,eight:boolean){
 const wall=(x:number,y:number)=>x===y, todo=[[x,y]], seen=new Set<number>()
 while(todo.length){
 const [u,v]=todo.shift()!,i=u+v*10
 if(u<0||u>9||v<0||v>9||wall(u,v)||seen.has(i))continue
 seen.add(i)
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if((a||b)&&(eight||!a||!b))todo.push([u+a,v+b])
 }
 return Array.from(seen)
}
function cut(points:Point[],axis:number,bound:number,sign:number){
 const out:Point[]=[]
 points.forEach((p,i)=>{
 const a=points[(i+points.length-1)%points.length],inside=(p[axis]-bound)*sign>=0
 if(inside!==((a[axis]-bound)*sign>=0)){
 const t=(bound-a[axis])/(p[axis]-a[axis])
 out.push([a[0]+t*(p[0]-a[0]),a[1]+t*(p[1]-a[1])])
 }
 if(inside)out.push(p)
 })
 return out.filter((p,i)=>!out.slice(0,i).some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<.000001))
}
export function MoreLab({i,initial}:{i:number,initial?:number[]}){
 const [revision,revise]=useState(0)
 const init=initial||samples[i]
 const drag=useRef<Point>([0,0])
 const [p,P]=useState(init),[flag,F]=useState(false),[n,N]=useState(1)
 const [a,b,c,d,e]=p
 const arr=(n:number)=>Array.from({length:n},(_,j)=>j)
 const toggle=(s:string)=><label><input type="checkbox" checked={flag} onChange={()=>{F(!flag);N(1)}}/> {s}</label>
 const step=(rows:string[],label:string)=><Timeline key={p.join()+'-'+flag+'-'+revision} rows={rows} label={label} n={n} change={N}/>
 const range=(j:number)=>i===1?[1,Math.max(12,init[j])]:i===7&&j===2?[0,100]:i===8&&j===1?[2,20]:i===9&&j===1?[10,110]:i===11&&j>0?[1,10]:i===11?[20,110]:span[i]
 let body
 if(i===0){
 const thresholds=[.125,.625,.875,.375]
 body=<><svg className="plot" viewBox="0 0 320 118">{['Gốc','Dither 2 × 2','Bán sắc'].map((s,j)=><g key={s} transform={'translate('+(4+j*106)+' 6)'}><rect width="100" height="90" fill="white"/>{arr(360).map(k=>{
 const x=k%20,y=Math.floor(k/20),z=Math.max(0,Math.min(1,a/100+(x-9.5)/20))
 return j===2?<circle key={k} cx={2.5+5*x} cy={2.5+5*y} r={2.5*Math.sqrt(1-z)} fill="black"/>:<rect key={k} x={x*5} y={y*5} width="5" height="5" fill={'hsl(0 0% '+(j?(z>thresholds[x%2+2*(y%2)]?100:0):z*100)+'%)'}/>
 })}<text x="50" y="105" textAnchor="middle">{s}</text></g>)}</svg>Ảnh giữa so từng mẫu với ma trận ngưỡng. Bên phải đường kính chấm đen thay đổi theo căn bậc hai mức tối. Mẫu này giữ chấm trong ô, nên vùng tối nhất còn khe trắng.</>
 }
 if(i===1){
 const pts=ellipse(a,b),t=pts[n-1]||pts[0]
 body=<>{step(pts.map(t=>'Miền '+t.r+' · '+xy([t.x,t.y])+' · '+(a*a*t.y-b*b*t.x)),'Điểm và a²y − b²x')}<svg className="plot" viewBox={[-1,-1,2,2].map(v=>v*(Math.max(a,b,5)*10+12)).join(' ')}><ellipse rx={10*a} ry={10*b} stroke="currentColor" opacity=".55" fill="none"/>{pts.slice(0,n).flatMap(({x,y,r},j)=>[1,-1].flatMap(u=>[1,-1].map(v=><rect key={j+'-'+u+'-'+v} x={10*u*x-4} y={10*v*y-4} width="8" height="8" fill={r===1?purple:orange}/>)))}</svg>Miền {t.r} · (x, y) = {xy([t.x,t.y])}. b²x = {b*b*t.x}, a²y = {a*a*t.y}. Lam tăng x mỗi bước, cam giảm y mỗi bước. Các điểm còn lại do đối xứng qua hai trục.</>
 }
 if(i===2){
 const cells=fill(a,b,flag)
 body=<>{toggle('Liên thông 8')}{cells.length?step(cells.map((v,h)=>xy([v%10,Math.floor(v/10)])+' · '+(h+1)+' ô'),'Ô vừa tô và số ô đã tô'):<p>Hạt nằm trên tường. Chọn một ô khác.</p>}<div className="flood">{arr(100).map(j=><button key={j} aria-label={'Ô '+j%10+' '+Math.floor(j/10)} onClick={()=>{P([j%10,Math.floor(j/10)]);N(1)}} style={{background:j%11===0?'#707992':cells.slice(0,n).includes(j)?purple:undefined}}>{a+b*10===j?'●':''}</button>)}</div>Chọn hạt trên lưới. Cột tăng sang phải, hàng tăng xuống dưới. Các ô xám chạm góc. Với 4 hướng, màu bị chặn. Với 8 hướng, màu có thể đi chéo qua khe.</>
 }
 if(i===3){
 const spans=a<1||a>=9?[]:a<4?[[1,9]]:[[1,3],[6,9]]
 body=<><svg className="plot" viewBox="0 0 200 200"><path d="M20 20H180V180H120V80H60V180H20Z" fill="#617ff430" stroke={purple}/><path d={'M0 '+a*20+'h200'} stroke="currentColor" strokeDasharray="2 3"/>{spans.map(([l,r])=><line key={l} x1={20*l} x2={20*r} y1={20*a} y2={20*a} stroke={orange} strokeWidth="4"/>)}</svg>Trục y hướng xuống. Nhận đầu trên và loại đầu dưới mỗi cạnh. Hàng {a} có {spans.length} khoảng tô {spans.map(([l,r])=>'['+l+', '+r+')').join(' ')}. Bỏ cạnh ngang để không đếm hai lần.</>
 }
 if(i===4)body=<><svg className="plot" viewBox="0 0 180 104">{[0,1].map(j=><g key={j} transform={'translate('+(15+j*90)+' 5) scale('+a+')'} fill={purple}>{j?<path d="M0 10L3 0H5L8 10H6L4 3L2 10ZM2 6H6V7.5H2Z"/>:arr(80).map(k=>{let x=k%8,y=Math.floor(k/8),w=Math.floor(y/3);return Math.abs(x-3.5-w-.5)<1||Math.abs(x-3.5+w+.5)<1||y===6&&x>1&&x<6?<rect key={k} x={x} y={y} width="1" height="1"/>:null})}</g>)}<text x="16" y="98">Bitmap</text><text x="104" y="98">Vectơ</text></svg>Hai cách dựng chữ A. Lặp ô raster phóng cả bậc thang, còn đường bao được lấy mẫu lại ở độ phân giải đích.</>
 if(i===5){
 let z=100
 const layers=[[a,'Đỏ','#e05255'],[b,'Lam',blue],[c,'Lục',green]] as const
 const rows=(flag?[...layers].reverse():[...layers]).map(([v,s,col])=>{const before=z;if(v<z)z=v;return [s,before/100,v/100,z/100]})
 body=<>{toggle('Đảo thứ tự')}{step(rows.map(([s,b,v,z])=>s+' · '+b+' → '+v+' → '+z),'Mảnh · trước → thử → sau')}<div className="swatch" style={{background:rows.slice(0,n).reduce((prev,[s,b,v])=>v<b?layers.find(l=>l[1]===s)![2]:prev,'transparent')}}/>Chỉ ghi nếu mới nhỏ hơn trước. Giá trị bằng nhau giữ màu đến trước. Đây là một pixel được phóng to.</>
 }
 if(i===6)body=<>{a!==0&&step((a>0?['A','B','C']:['C','B','A']).map((x,j)=>x+' · '+['Nhánh xa','Mặt chia','Nhánh gần'][j]),'Thứ tự duyệt')}<svg className="plot" viewBox="0 0 250 120">{[-4,0,4].map((x,j)=><g key={x}><rect x={120+x*12} y="15" width="5" height="70" opacity={a===0||(a>0?j:2-j)<n?1:.25} fill={[orange,purple,green][j]}/><text x={120+x*12} y="99">{'ABC'[j]}</text></g>)}<circle cx={120+12*a} cy="7" r="5" fill="currentColor"/></svg>Mắt ở x = {a}, mặt chia B tại 0, A ở nhánh âm và C ở nhánh dương. {a===0?'Mắt nằm trên mặt chia, cần quy ước xử lý.':a>0?'Xa tới gần theo cây là A → B → C.':'Xa tới gần theo cây là C → B → A.'} Nhánh khác phía mắt được duyệt trước, rồi tới mặt chia và nhánh cùng phía.</>
 if(i===7){
 const f=(u:number)=>{const t=u*Math.PI/180;return [100*Math.cos(t),-100*Math.sin(t)]}
 const A=f(a),B=f(b),h=(t:number)=>[18,78].map((v,j)=>(2*t**3-3*t*t+1)*v+(t**3-2*t*t+t)*A[j]+(-2*t**3+3*t*t)*[172,36][j]+(t**3-t*t)*B[j])
 const pt=h(c/100)
 body=<><svg className="plot" viewBox="-24 -10 244 140"><polyline points={arr(101).map(j=>h(j/100).join(',')).join(' ')} strokeWidth="2" stroke={purple} fill="none"/>{[A,B].map((v,j)=><line key={j} x1={h(j)[0]} y1={h(j)[1]} x2={h(j)[0]+v[0]/3} y2={h(j)[1]+v[1]/3} stroke="currentColor"/>)}<circle cx={pt[0]} cy={pt[1]} r="4" fill={orange}/></svg>H({c/100}) = {xy(pt)} theo tọa độ màn hình. Đoạn ngắn chỉ hướng tiếp tuyến. Hệ số của hai đạo hàm là t(1 − t)² và t²(t − 1), đều bằng 0 ở hai đầu.</>
 }
 if(i===8){
 const mesh=(u:number,v:number)=>[150+116*(u-v),124+68*(u+v-1)-4*u*(1-u)*v*(1-v)*a]
 body=<><svg className="plot" viewBox="0 0 300 225">{arr(b+1).flatMap(k=>[0,1].map(j=><polyline key={j+'-'+k} fill="none" stroke={j?purple:green} points={arr(b+1).map(h=>mesh((j?h:k)/b,(j?k:h)/b).join(',')).join(' ')}/>))}<line x1="150" x2="150" y1={124-a} y2={124-a/4} stroke="currentColor" strokeDasharray="3 2"/><circle cx="150" cy={124-a} r="4" fill={orange}/></svg>Mặt bậc hai theo cả u và v, chỉ nâng điểm điều khiển giữa. Tại tâm trọng số là 0.5 × 0.5 nên độ cao thật bằng {a/4}. Chia {b} khoảng mỗi chiều được {2*b*b} tam giác nếu tách đôi từng ô.</>
 }
 if(i===9){
 const sites=[[25,100],[175,100],[a,b]]
 body=<>{toggle('Nối ba điểm thành TIN')}<svg className="plot" viewBox="0 0 200 120">{arr(2400).map(k=>{
 const x=k%60*200/60,y=Math.floor(k/60)*3,dist=sites.map(([u,v])=>Math.hypot(x-u,y-v))
 return <rect key={k} x={x} y={y} width="3.5" height="3.1" fill={[purple,green,orange][dist.indexOf(Math.min(...dist))]} opacity=".5"/>
 })}{flag&&b!==100&&<polygon points={sites.map(s=>s.join(',')).join(' ')} fill="none" stroke="currentColor"/>}{sites.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="2" fill="currentColor"/><text x={x-3} y={y-4}>{'ABC'[i]}</text></g>)}</svg>Gần đúng theo lưới mẫu Euclid, hòa ưu tiên A rồi B. {b===100?'Ba điểm thẳng hàng, không tạo tam giác có diện tích dương.':'Ba điểm không thẳng hàng cho một tam giác, các vùng màu biểu diễn trạm gần nhất.'}</>
 }
 if(i===10){
 const tri:Point[]=[[a+33,b+84],[a+93,b+9],[a+165,b+94]]
 const states=[tri]
 for(const [ax,v,s] of [[0,45,1],[0,155,-1],[1,25,1],[1,90,-1]])states.push(cut(states.at(-1)!,ax,v,s))
 const result=states[n-1]
 body=<>{step(states.map((pts,j)=>['Ban đầu','x ≥ 45','x ≤ 155','y ≥ 25','y ≤ 90'][j]+' · '+pts.length+' đỉnh'),'Nửa mặt phẳng vừa xét')}<svg className="plot" viewBox="-52 -76 304 256" aria-label="Kéo tam giác để dịch qua cửa sổ" style={{touchAction:'none',cursor:'grab'}}
 onPointerDown={ev=>{const pt=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ev.currentTarget.getScreenCTM()!.inverse());drag.current=[pt.x-a,pt.y-b];ev.currentTarget.setPointerCapture(ev.pointerId)}}
 onPointerMove={ev=>{if(!ev.currentTarget.hasPointerCapture(ev.pointerId))return
 const pt=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ev.currentTarget.getScreenCTM()!.inverse());P([pt.x,pt.y].map((v,j)=>Math.max(-75,Math.min(75,Math.round(v-drag.current[j])))));N(5)}}><rect x="45" y="25" width="110" height="65" fill="none" stroke="currentColor"/><polygon points={tri.map(s=>s.join(',')).join(' ')} stroke={purple} fill="none" strokeDasharray="3 2"/><polygon points={result.map(s=>s.join(',')).join(' ')} fill={orange} opacity=".7"/></svg>Miền giữ lại có {result.length} đỉnh. {result.map(xy).join(' → ')}. Màu cam thể hiện trạng thái ở bước đã chọn. Cắt lần lượt theo biên trái, phải, trên và dưới. Trục y hướng xuống.</>
 }
 if(i===11){
 const slope=Math.tan(a*Math.PI/360),z=(v:number)=>15+12*v,w=(v:number)=>160-v*10*slope
 body=b>=c?<p>Mặt gần phải ở trước mặt xa. Hãy giảm giá trị mặt gần.</p>:<><svg className="plot" viewBox="0 0 320 158"><polygon points={[[w(b),z(b)],[w(c),z(c)],[320-w(c),z(c)],[320-w(b),z(b)]].map(s=>s.join(',')).join(' ')} stroke={purple} fill="#5266eb30"/><path d={'M'+w(c)+' '+z(c)+'L160 15L'+(320-w(c))+' '+z(c)} fill="none" stroke="currentColor" strokeDasharray="4 3"/><circle cx={160+10*e} cy={z(d)} r="4" fill={orange}/><text x="150" y="12">Mắt</text></svg>Mặt cắt nhìn từ trên. Độ sâu phải thuộc [{b},{c}] và độ lệch ngang không vượt quá {fmt(d*slope)}. Điểm {b<=d&&d<=c&&e<=d*slope+1e-9?'ở trong':'ở ngoài'} miền nhìn.</>
 }
 return <section className="card lab"><h2>{more[i][1]}</h2><p>{more[i][2]}</p><button className="outline" onClick={()=>{revise(revision+1);P(init.slice());F(false);N(1)}}>Đặt lại</button>
 <div className="formgrid">{titles[i].split('|').map((s,j)=><label key={s}>{s} · {p[j]}<input type="range" min={range(j)[0]} max={range(j)[1]} value={p[j]} onChange={ev=>{P(p.map((v,l)=>l===j?+ev.target.value:v));N(1)}}/></label>)}</div>{body}</section>
}
