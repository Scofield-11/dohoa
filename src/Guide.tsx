import {sitePath,routePath} from './paths'
import {Highlighter} from 'lucide-react'
import {useEffect,useState} from 'react'
import {dict,originals,mastery,stats} from './data'
import {db,article,save,start} from './store'
import {pad,type Topic,type Q} from './course'
import {Plot} from './Diagram'
const foundations=[
 ['Từ dữ liệu đến ảnh','Hãy hình dung một chiếc bàn. Danh sách tọa độ chân bàn là mô hình. Bức hình nhìn từ cửa là một kết quả hiển thị. Khi chuyển sang nhìn từ trên, bạn đổi cách quan sát, còn chiều dài chân bàn trong mô hình vẫn giữ nguyên.','Dữ liệu → mô hình → hình ảnh','Muốn tìm đúng loại bài toán, hãy nhìn vào cả đầu vào và đầu ra. Phục hồi một bức ảnh vẫn trả về ảnh. Tìm trong ảnh có bao nhiêu ghế lại trả về thông tin về cảnh.'],
 ['Theo dấu một điểm ảnh','Trong ảnh rộng W, mỗi hàng có W vị trí. Chỉ số tính từ 0, hàng y có y hàng đầy đủ đứng trước. Nếu mỗi pixel chiếm b byte và mỗi hàng thực chiếm S byte, ta phải nhảy theo S, kể cả phần đệm.','Độ lệch byte = yS + xb','Ảnh RGB24 rộng 5 có 15 byte màu mỗi hàng. Nếu đầu hàng căn theo 4 byte thì S = 16. Điểm (2,1) bắt đầu ở 16 + 6 = 22. Với ảnh dùng bảng màu, dữ liệu tại đó là chỉ số phải tra tiếp.'],
 ['Xác định nguồn sáng và thang đo','Màn hình cộng các luồng ánh sáng, còn mực hấp thụ một phần ánh sáng tới giấy. Để đổi kênh 8 bit thành tỉ phần, chia cho 255. Từ tỉ phần trở về mã, nhân 255 rồi làm tròn một lần ở cuối.','RGB → CMY = (1−R, 1−G, 1−B)','Ví dụ kênh đỏ 51 tương ứng 0,2. Muốn phản xạ còn 0,2 đỏ trong mô hình lý tưởng thì cyan phải hấp thụ 0,8. Khi đọc công thức có Y, kiểm tra nó chỉ vàng trong CMY hay độ sáng tín hiệu trong YIQ.'],
 ['Từ nét bút đến lưới ô','Phóng to một nét bút. Tại cột kế bên, đường thật thường nằm giữa hai hàng. Hãy đặt một chấm giữa hai tâm ứng viên. Đường thật ở phía nào thì chọn tâm ở phía đó. Nếu qua đúng chấm, quy ước hòa quyết định lựa chọn.','M = max(|Δx|, |Δy|) · N = min(|Δx|, |Δy|)','Đi M bước dọc trục dài, mỗi bước chỉ cần quyết định có tiến thêm trên trục ngắn hay không. Với M > 0, độ lệch sau cột đầu là 1/2 − N/M. Nhân 2M để khử mẫu mà giữ dấu, ta được d₀ = M − 2N. Với M = 0 chỉ xuất một pixel.'],
 ['Giữ đúng phần cần hiển thị','Một cửa sổ chữ nhật là giao bốn nửa mặt phẳng. Vẽ phác và xem thành phần nào của điểm vượt biên. Tìm giao bằng cách đi từ A một phần t quãng đường đến B, trong đó t = 0 là A và t = 1 là B.','P(t) = (1 − t)A + tB','Ví dụ A(0,1), B(6,4) chạm biên x = 2 ở t = 1/3, nên y = 1 + (4−1)/3 = 2. Muốn tô theo hàng, cần thống nhất cách nhận đầu mút trước khi sắp các giao. Với chữ, cần đổi đường bao sang đúng cỡ rồi mới lấy mẫu.'],
 ['Đọc phép nhân trước khi tính','Hàng (a,b) nhân cột (x,y) cho ax + by. Trong hệ y hướng lên, trục Ox sau khi quay góc θ có hướng (cos θ,sin θ). Trục Oy vuông góc với nó nên có hướng (−sin θ,cos θ). Lấy x lần hướng thứ nhất cộng y lần hướng thứ hai.','x′ = x cos θ − y sin θ · y′ = x sin θ + y cos θ','Với 90°, cos bằng 0 và sin bằng 1. Vì thế (x,y) thành (−y,x). Vectơ cột có phép đầu ở bên phải tích. Slide dùng vectơ hàng, cần chuyển vị ma trận và đảo thứ tự tích khi đổi quy ước.'],
 ['Tách vị trí và hướng','Từ A đến B, lấy B − A. Chuẩn hóa nghĩa là giữ hướng nhưng đưa độ dài về 1 bằng cách chia từng thành phần cho độ dài. Hãy kiểm tra độ dài khác 0. Một hướng không cần điểm gốc, một trục quay cần cả hướng và một điểm nằm trên trục.','|v| = √(x² + y² + z²) · u = v/|v|','Khi quay quanh đường qua A hướng u đơn vị, tách P − A thành phần song song a = ((P−A)·u)u và phần còn lại b. Chỉ b quay trong mặt vuông góc. Ghép A + a + b cos θ + (u × b) sin θ. Dùng quy tắc tay phải để kiểm tra dấu.'],
 ['Nhìn qua khung cửa','Giữ mắt đứng yên, một ô cửa càng xa càng chiếm góc nhỏ. Với mắt ở O nhìn +z, tia qua P(x,y,z) đi qua tP. Mặt ảnh z = f yêu cầu tz = f. Từ đó suy ra t = f/z với z dương.','(x′, y′) = (fx/z, fy/z)','Hai điểm cùng tia có thể cùng tọa độ ảnh. Cần độ sâu để chọn mặt đục gần nhất. Màu sau đó phụ thuộc vật liệu và hướng sáng. Lambert cho thành phần khuếch tán. Gouraud nội suy kết quả sáng, Phong nội suy pháp tuyến rồi tính sáng.'],
 ['Tay nắm của một đường cong','Thử thiết kế nét cong cho quai cốc. Gọi hai mút là A, C và tay nắm là B. Cho t chạy từ 0 đến 1. Đi t phần đoạn AB để được U và cùng t phần đoạn BC để được V. Tiếp tục lấy t phần đoạn UV.','B(t) = (1−t)²A + 2t(1−t)B + t²C','Hệ số giữa xuất hiện hai lần, từ U và V. Với t = 1/2, ba trọng số là 1/4, 1/2, 1/4. Nâng tay nắm 6 đơn vị chỉ nâng điểm giữa 3 đơn vị. Lặp nguyên tắc này theo hai hướng để dựng một mảnh mặt.'],
 ['Đọc chương trình như một bảng trạng thái','Mỗi dòng hoặc đổi trạng thái, hoặc dùng trạng thái hiện tại. Khi gặp glVertex, ghi lại màu và ma trận đang tác động lên đỉnh. Khi gặp glEnd, nhóm các đỉnh theo loại đã chọn. Ví dụ dưới đây mô tả OpenGL cổ điển trong tài liệu thực hành.','glColor3f(1,0,0) → glVertex2f(0,1)','Khi tắt chiếu sáng, đỉnh vừa gửi nhận màu đỏ. Lệnh đổi xanh sau đó chỉ ảnh hưởng các đỉnh tiếp theo. Mô phỏng SVG trên web tính lại kết quả theo các quy tắc này.']
]
export const foundation=(t:Topic)=>foundations[t.ch-1]
export function Guide({t,qs}:{t:Topic,qs:Q[]}){
 const steps=foundation(t),example=qs.find(q=>q.detail),checks=qs.filter(q=>q.id.startsWith('check-'))
 const part=(key:string,s:string)=>{
 const toggle=()=>{db.highlights[key]=!db.highlights[key];save()}
 return <div className="passage"><button title="Tô sáng đoạn" aria-label={'Tô sáng '+(key.endsWith('basic')?'đoạn nền tảng':'đoạn giải thích')} aria-pressed={!!db.highlights[key]} onClick={toggle}><Highlighter size={17}/></button><p className={db.highlights[key]?'highlight':''} onDoubleClick={toggle}>{s}</p></div>
 }
 return <>
 <h3 id="nen">{steps[0]}</h3>
 <p><small>Giải thích bổ sung · Nền tảng chương {pad(t.ch)}</small></p>
 {part(t.id+'-basic',steps[1])}<div className="equation">{steps[2]}</div>{part(t.id+'-rule',steps[3])}
 {!!checks.length&&<><h3 id="luu-y">Điều dễ nhầm</h3>{checks.map(q=><details id={q.id} className="selfcheck" key={q.id}><summary>{q.prompt}</summary><p><b>{q.options[+q.key[0]].value}.</b> {q.options[+q.key[0]].why}</p></details>)}</>}
 {example&&<><h3 id="vi-du-ghep">Ví dụ giải từng bước</h3><p>{example.prompt.replace(/ Chọn kết quả theo thứ tự .+$/,'')}</p>
 <ol>{example.explain.split('\n').map(s=><li key={s}>{s}</li>)}</ol><WorkDiagram q={example}/>
 <p>Ôn lại bước đầu trong bài <a href={sitePath(article(dict[example.detail!.first]))}>{dict[example.detail!.first].name}</a>.</p></>}
 </>
}
export function WorkDiagram({q}:{q:Q}){
 const d=q.detail
 if(!d)return null
 const [x,y]=d.values,[u,v]=d.result
 if(q.method?.startsWith('plane.')&&d.result.length===2&&!['affine','translate','scale','inverse-matrix'].includes(q.topic))
 return <figure><Plot points={[[x,y],[u,v]]}/><figcaption>P là kết quả trung gian, Q là ảnh sau bước cuối. Trục y hướng lên.</figcaption></figure>
 if(q.method?.startsWith('color.'))return <figure><div className="swatch" style={{background:'rgb('+d.values.map(k=>Math.round(255*k)).join(',')+')'}}/><figcaption>Màu RGB sau bước đầu · {d.values.join(' / ')}</figcaption></figure>
 if(q.method?.startsWith('curve.'))return <figure><svg className="plot" role="img" aria-label="Đường Bézier theo ba điểm đã tìm" viewBox="0 0 248 212"><g transform="translate(76,150) scale(24,-18)" strokeWidth=".12" fill="none"><polyline points={'0,0 2,'+x+' 4,'+y} stroke="currentColor" strokeDasharray=".2 .2"/><path d={'M0 0 Q2 '+x+' 4 '+y} stroke="var(--blue)"/></g></svg><figcaption>Đường liền qua hai mút. Đường đứt nối tay nắm (2, {x}) với (0, 0) và (4, {y}).</figcaption></figure>
 return null
}
export function Contents({t,qs}:{t:Topic,qs:Q[]}){
 const [active,A]=useState(t.id)
 const parts=[[t.id,'Nguyên lý'],['vi-du','Ví dụ'],['nen','Kiến thức nền'],...(qs.some(q=>q.id.startsWith('check-'))?[['luu-y','Điều dễ nhầm']]:[]),...(qs.some(q=>q.detail)?[['vi-du-ghep','Giải từng bước']]:[]),['luyen','Tự kiểm tra']]
 useEffect(()=>{
 function scroll(){A(parts.filter(([id])=>(document.getElementById(id)?.getBoundingClientRect().top??999)<=160).at(-1)?.[0]||t.id)}
 scroll();addEventListener('scroll',scroll,true);return()=>removeEventListener('scroll',scroll,true)
 },[t])
 const m=mastery(db,qs)
 return <aside className="toc card"><h3>Trong bài</h3>{parts.map(([id,name])=><a key={id} aria-current={active===id?'location':undefined} href={sitePath(routePath()+location.search+'#'+id)}>{name}</a>)}
 <hr/><b>Thành thạo</b><p>{m.score}</p><small>{m.count} câu đã làm · {m.guesses} đúng chưa chắc · {m.recovered} đã sửa</small>
 <a href={sitePath('/cai-dat')}>Cách tính</a><button className="soft" onClick={()=>start(qs,t.name)}>Luyện {qs.length} câu</button>
 {qs.some(q=>stats(db,q.id).review)&&<button onClick={()=>start(qs.filter(q=>stats(db,q.id).review),'Ôn '+t.name)}>Ôn điểm yếu</button>}
 </aside>
}
