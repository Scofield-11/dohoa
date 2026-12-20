import {practiceItems} from './practicals.ts'
import {concepts} from './concepts.ts'
import {workshops} from './workshops.ts'
import {supplement} from './supplement.ts'
import {sequences,tables} from './extra.ts'
import {reasoning} from './reason.ts'
import {exercises} from './exercises.ts'
export const titles=['Tổng quan đồ họa máy tính','Hệ thống đồ họa trên PC','Màu và phối màu','Thuật toán vẽ cơ sở','Kỹ thuật đồ họa 2D','Phép biến đổi 2D','Phép biến đổi 3D','Quan sát 3D','Mô hình hóa bề mặt','OpenGL cơ bản']
export const pad=(n:number)=>String(n).padStart(2,'0')
export const levels=['Nhận biết','Thông hiểu','Vận dụng','Vận dụng cao']
export type Topic={id:string,ch:number,ref:string,name:string,en:string,def:string,example:string,ask:string}
export type Q={ref?:string,method?:string,detail?:{values:number[],result:number[],labels:string[],rule:string,first:string,why:string},fields?:string[],id:string,topic:string,ch:number,prompt:string,options:{value:string,why:string}[],key:string[],explain:string,level:number,kind:string,origin:string,version:number,variant?:boolean,params?:number[],links:string[]}
export function parse(files:string[]){
 const topics:Topic[]=[],bank:Q[]=[]
 files.forEach((f,i)=>f.trim().split(/\r?\n/).filter(Boolean).forEach(l=>{
 const [id,ref,name,en,def,example,ask]=l.split('|')
 topics.push({id,ch:i+1,ref,name,en,def,example,ask})
 }))
 let chapter=0
 for(const row of supplement.trim().split(/\r?\n/)){
 if(/^\d+$/.test(row)){chapter=+row;continue}
 const [id,ref,name,en,def,example,ask]=row.split('|')
 topics.push({id,ch:chapter,ref,name,en,def,example,ask})
 }
 const dict=Object.fromEntries(topics.map(t=>[t.id,t]))
 const groups=['primitive coord segment polyline stroke line','dda bresenham midpoint midcircle ellipse','decision update tie circle arc','gouraud phong flat lambert','rgb cmyk hsv yiq cie cmy','translate rotate scale shear pivot order','crt lcd plasma oled led','dotprint laser thermal print','cull bsp painter zbuffer','iso oblique ortho perspective','flood scan polygon clipping','glyph bitmap outline truetype','bezier hermite voronoi tin']
 for(const t of topics){
 const group=groups.find(g=>g.split(' ').includes(t.id))?.split(' ')||[]
 const others=topics.filter(o=>o.ch===t.ch&&o!==t).sort((a,b)=>Number(group.includes(b.id))-Number(group.includes(a.id))||Math.abs(topics.indexOf(a)-topics.indexOf(t))-Math.abs(topics.indexOf(b)-topics.indexOf(t)))
 const opts=others.slice(0,3),k=(topics.indexOf(t)*7+t.id.length)%4
 opts.splice(k,0,t)
 bank.push({id:t.id+'-case',ch:t.ch,topic:t.id,version:1,prompt:t.ask,options:opts.map(o=>({value:o.name,why:o===t?t.example:o.def})),key:[String(k)],explain:t.name+' — '+t.def,level:t.ask?.length>85?1:0,kind:'Một lựa chọn',origin:t.id==='shear'?'Mở rộng':'Trong slide',links:opts.map(o=>o.id)})
 }
 function add(topic:string,id:string,prompt:string,ans:string,explain:string,choices:string[]=[],level=2,params?:number[],links:string[]=[],variant=false,origin='Giải thích bổ sung'){
 if(!dict[topic])return
 const options=choices.map(s=>{const [value,why]=s.split('~');return {value,why}})
 const key=ans.split(';')
 bank.push({topic,id,ch:dict[topic].ch,prompt,options,key,explain,kind:!options.length?'Điền số':key.length>1?'Nhiều lựa chọn':options.length===2?'Đúng / Sai':'Một lựa chọn',level,params,links:[topic,...links],variant,origin,version:1})
 }
 add('order','A','Hệ Descartes, y hướng lên. Tịnh tiến P(2,3) theo (4,1), sau đó xoay 90° ngược chiều kim đồng hồ quanh O. Điểm cuối là gì?','1','Thứ tự biến đổi quyết định kết quả. Tịnh tiến cho (2 + 4, 3 + 1) = (6,4). Xoay quanh gốc tọa độ theo (x,y) → (−y,x), được (−4,6). Kiểm tra bằng khoảng cách đến O, cả trước và sau xoay đều có bình phương độ dài 52.',['(6,4)~Đây mới là vị trí sau bước dịch, còn thiếu phép quay.','(−4,6)~Đổi chỗ hai tọa độ rồi đổi dấu hoành độ mới. Điểm nằm ở góc phần tư II.','(1,3)~Đây là kết quả xoay trước rồi mới tịnh tiến. (2,3) → (−3,2) → (1,3).','(4,−6)~Quy tắc (y,−x) ứng với 90° theo chiều kim đồng hồ.'],2,[2,3,4,1,90],['translate','rotate'])
 add('decision','B','Bresenham từ A(2,1) đến B(8,5). Dùng d₀ = Δx − 2Δy, d > 0 giữ y, d ≤ 0 tăng y. Giá trị đầu và điểm kế tiếp là gì?','2','Bresenham dùng tham số quyết định để chọn điểm ảnh tiếp theo. Δx = 8 − 2 = 6, Δy = 5 − 1 = 4. Vậy d₀ = 6 − 2 × 4 = −2. Ta đi chéo, d₁ = −2 − 8 + 12 = 2. Cột sau giữ y. Quy tắc hòa theo phần chữ trang 18.',['2 và (3,2)~Dùng 2Δy − Δx sẽ được 2 nhưng dấu này ngược quy ước đề.','−2 và (3,1)~Tính đúng d nhưng giữ hàng khi đường thật đã cao hơn trung điểm.','−2 và (3,2)~Đường thật đạt y = 1 + 4/6, gần hàng 2 hơn hàng 1.','−4 và (3,2)~Phải lấy hiệu hai hoành độ là 6. Dùng Δy thay cho Δx ở số hạng đầu sẽ cho −4.'],2,[2,1,8,5],['bresenham','pixel','update','tie'])
 add('gouraud','C','Trên cùng một tam giác, nguồn sáng và camera, điều gì phân biệt tô bóng Gouraud với tô bóng Phong?','1','Gouraud tính ánh sáng tại đỉnh rồi nội suy cường độ hoặc màu. Tô bóng Phong nội suy pháp tuyến, chuẩn hóa lại rồi tính ánh sáng tại điểm. Mô hình phản xạ Phong mô tả cách cộng các thành phần sáng, có thể dùng với cả hai cách tô.',['Gouraud nội suy pháp tuyến~Đây là thao tác đặc trưng của tô bóng Phong.','Gouraud nội suy màu, Phong nội suy pháp tuyến~Một đốm sáng nằm giữa các đỉnh có thể bị bỏ lỡ nếu chỉ tính ánh sáng tại đỉnh.','Phong luôn tô cả mặt một màu~Một màu cho mỗi mặt là tô phẳng.','Chỉ Phong mới tính được phản xạ gương~Gouraud vẫn có thể tính thành phần gương tại các đỉnh.'],1,undefined,['phong','normal','flat','lambert'],false,'Trong slide')
 add('tie','boundary','Dùng d₀ = Δx − 2Δy, hòa đi chéo. Từ (0,0) đến (2,1), tung độ ở cột 1 bằng bao nhiêu?','1','Δx = 2, Δy = 1 nên d₀ = 2 − 2 = 0. Quy tắc hòa của đề tăng y từ 0 lên 1. Lưu đồ giữ y sẽ ra 0, nhưng đề chọn theo phần chữ.',[],2,[0,0,2,1])
 add('dda','special','Với DDA cho hai đầu mút nguyên, chọn các phát biểu đúng.','0;2','DDA lấy số bước theo trục dài nhất để không bỏ qua hàng hay cột. Hai điểm trùng nhau cần được xử lý trước khi chia.',['Đoạn đứng vẫn vẽ được~Lấy N = |Δy| khi Δx = 0 và Δy khác 0.','Phải chia cho Δx trong mọi trường hợp~Với đoạn đứng phép chia này không xác định.','Hai đầu trùng nhau chỉ cần xuất một pixel~Không tính gia số nếu N = 0.','Làm tròn biến tích lũy sau mỗi lần cộng~Sai số sẽ tích lũy và có thể làm mất toàn bộ độ dịch theo trục ngắn.'],1)
 add('midpoint','sign','Trong góc phần tám đầu, 2F ở trung điểm và d = Δx − 2Δy ban đầu luôn cùng dấu khi d khác 0.','1','Tại điểm thử đầu tiên, F = Δy − Δx/2 nên 2F = −d. Hai quy ước có thể chọn cùng pixel nếu đảo cả điều kiện.',['Đúng~Kết quả vẽ trùng nhau chưa đủ suy ra dấu trùng nhau.','Sai~Chẳng hạn với (Δx, Δy) = (6,4), hai giá trị là 2 và −2.'],1)
 for(const l of reasoning.trim().split(/\r?\n/)){
 const [id,prompt,truth,reason]=l.split('|')
 const yes=truth==='1'
 add(id,id+'-logic',prompt,yes?'0':'1',reason,['Đúng~'+(yes?dict[id].def:reason),'Sai~'+(yes?reason:dict[id].example)],1,undefined,[],false,id==='shear'?'Mở rộng':'Giải thích bổ sung')
 }
 add('diffuse','light72','A(0,0,1), B(1,0,0), C(0,1,0). Pháp tuyến theo AB × AC. Đèn cường độ 9 theo hướng từ mặt tới đèn (2,3,0). Hệ số Lambert 0,35. Chỉ tính khuếch tán và làm tròn đến ba chữ số sau dấu phẩy.','2.522',dict.diffuse.example,[],3,undefined,['lambert','normal','cross','dot'],false,'Trong slide')
 add('bezier-tangent','derive37','Với Bézier bậc ba có các điểm (0,0,0), (4,2,2), (8,6,4), (12,0,0), tìm thành phần y của đạo hàm tại t = 1/4.','6.75','Ba hiệu tung độ là 2, 4, −6. Dùng trọng số bậc hai và nhân 3. Ta có y′ = 3(9 × 2 + 6 × 4 − 6)/16 = 108/16 = 6.75. Không lấy tung độ vị trí thay cho độ dốc.',[],3,undefined,['bez3','bezier'],false,'Trong slide')
 add('center-project','project31','Tâm chiếu P(11,11,11), mặt ảnh z = 0. Tính hoành độ ảnh của D(5,5,9).','-22','Đặt z = 11 + t(9 − 11) = 0. Vậy t = 11/2. Thay vào x = 11 + t(5 − 11) = 11 − 33 = −22. D không nằm trên mặt ảnh nên cần kéo dài tia qua D.',[],3,undefined,['perspective'],false,'Trong slide')
 add('triangle','scale26','A(3,1), B(1,3), C(3,3). Phóng tam giác gấp đôi quanh C. Tung độ của A mới bằng bao nhiêu?','-1','Tịnh tiến gốc tới C, ta có A − C = (0,−2). Nhân đôi thành (0,−4) rồi cộng lại C được (3,−1). Khoảng cách AC tăng từ 2 lên 4.',[],2,undefined,['scale','translate'],false,'Trong slide')
 for(const [topic,id,prompt,values,explain] of sequences){
 const parts=values.split('|')
 add(topic,id,prompt,parts.map((_,i)=>i).join(';'),explain,parts.map((s,i)=>s+'~Bước '+(i+1)+' trong trình tự.'),2)
 bank.at(-1)!.kind='Sắp xếp'
 }
 for(const [topic,id,prompt,fields,values,explain] of tables){
 add(topic,id,prompt,values.split('|').join(';'),explain,[],3)
 bank.at(-1)!.kind='Điền bảng'
 bank.at(-1)!.fields=fields.split('|')
 if(id==='table-update')bank.at(-1)!.params=[0,0,7,3]
 }
 exercises(add)
 concepts(bank,dict)
 practiceItems(bank,dict)
 workshops(bank,dict)
 for(const q of bank){
 const i=Number(q.id.match(/-v(\d+)$/)?.[1]||0)
 const family=q.id.split('-v')[0]
 if(q.id==='B')q.ref='3:16-19'
 if(q.id==='C')q.ref='8:74-78'
 if(q.id==='trace-three')q.params=[2,1,8,5]
 if(q.detail&&q.method?.startsWith('raster.'))q.params=[0,0,...q.detail.values]
 if(q.detail&&q.method?.startsWith('window.'))q.params=[...q.detail.values,5,4]
 if(q.detail&&q.method?.startsWith('color.'))q.params=q.detail.values.map(x=>x*255)
 if(q.detail&&q.method?.startsWith('plane.')&&q.topic==='pivot')q.params=[...q.detail.values,0,0,-90,1,-2]
 if(family==='quarter')q.params=[4,i+4,0,0,90]
 if(family==='rotation-center')q.params=[i+5,7,0,0,90,i+2,2]
 if(family==='dda-steps')q.params=[2,i+4,i+4,0]
 if(family==='dda-point')q.params=[0,i+1,8,i+4]
 if(family==='mid-test')q.params=[0,0,i+7,i+2]
 if(q.id==='table-dda')q.params=[1,1,5,4]
 if(family==='circle-init')q.params=[i+4]
 if(family==='ellipse-boundary')q.params=[2*(i+2),i+2]
 if(family==='depth')q.params=[90,(i+2)*5,80]
 if(q.id==='table-z')q.params=[70,80,10]
 }
 topics.sort((a,b)=>a.ch-b.ch)
 return {topics,dict,bank}
}
