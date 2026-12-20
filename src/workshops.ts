import type {Q,Topic} from './course.ts'
type Step=[string,string,number[],string]
type Result=[string,string,string[],(x:number,y:number,z:number)=>number[],string]
const show=(a:number[])=>'('+a.map(x=>Number(x.toFixed(6))).join(' / ')+')'
const rounded=(a:number[])=>a.map(x=>Number(x.toFixed(4)))

const max=Math.max,min=Math.min,abs=Math.abs,floor=Math.floor,ceil=Math.ceil
export function workshops(bank:Q[],dict:Record<string,Topic>){
 function series(unit:string,context:string,inputs:Step[],outputs:Result[]){
  for(const [i,[first,task,data,why]] of inputs.entries()){
   for(const [j,[topic,query,labels,solve,rule]] of outputs.entries()){
    const id=['work',unit,first,topic].join('-')
    const [x,y,z=0]=data
    const answer=rounded(solve(x,y,z)),key=answer.map(String)
    const calc=rule.replaceAll('{x}',String(x)).replaceAll('{y}',String(y)).replaceAll('{z}',String(z))
    const steps=[why+' Kết quả trung gian theo thứ tự đề bài là '+show(data)+'.',calc,labels.map((s,h)=>s+' = '+key[h]).join(' · ')+'.']
    const base=context+' '+task+' '+query
    const q:Q={id,topic,ch:dict[topic].ch,version:1,links:[topic,...(first!==topic?[first]:[])],prompt:base+(answer.some(n=>!Number.isInteger(n))?' Nếu cần, làm tròn đến 4 chữ số thập phân.':''),key,fields:labels.length>1?labels:undefined,kind:labels.length>1?'Điền bảng':'Điền số',options:[],explain:steps.join('\n'),origin:[first,topic].includes('shear')?'Mở rộng':'Giải thích bổ sung',level:(i+j)%3===0?3:2,
       method:unit+'.'+first+'.'+topic,detail:{values:data,result:answer,labels,rule:calc,first,why}}
    const flip=rounded(solve(y,x,z))
    const alternatives:[number[],string][]=[
     [flip,'Bạn sẽ nhận kết quả này nếu đổi chỗ hai thành phần đầu của dữ liệu trung gian. Phải giữ thứ tự '+show(data)+'.'],
     [rounded(solve(x,0,z)),'Kết quả này đã bỏ qua thành phần thứ hai, trong khi giá trị cần dùng là '+y+'.'],
     [rounded(solve(0,y,z)),'Bước đầu chưa thể bỏ thành phần đầu tiên. Nó đóng góp với giá trị '+x+'.'],
     [rounded(solve(x,y,0)),'Phương án này đặt thành phần thứ ba bằng 0. Ở đây thành phần đó bằng '+z+'.']
    ]
    // Chỉ dùng nhiễu hữu hạn, khác nhau và sinh từ một lỗi xác định.
    const items=[{value:show(answer),why:calc}]
    for(const [a,w] of alternatives)if(a.every(Number.isFinite)&&!items.some(v=>v.value===show(a)))items.push({value:show(a),why:w})
    if(items.length>=3&&(i+j)%2===0){
     const k=(i*3+j*7+unit.length)%items.length
     items.splice(k,0,items.shift()!)
     q.key=[String(k)];q.options=items;q.fields=undefined
     q.kind='Một lựa chọn';q.prompt+=' Chọn kết quả theo thứ tự '+labels.join(' / ')+'.'
    }
    bank.push(q)
   }
  }
 }
 series('display','Bộ đệm không nén, chiều rộng W và chiều cao H tính bằng pixel.',[
 ['mode','Dùng chế độ VGA 640 × 480.',[640,480],'Chế độ đã ấn định số cột và hàng.'],
 ['pixel','Lấy đúng một mẫu tại mỗi cặp tọa độ nguyên trong [0,799] × [0,599].',[800,600],'Đếm cả hai mút mỗi khoảng. 799 − 0 + 1 = 800 và 599 − 0 + 1 = 600.'],
 ['interlace','Mỗi trường có 360 hàng rộng 1280, hai trường chẵn lẻ ghép thành một ảnh.',[1280,720],'Hai trường chứa những hàng khác nhau, nên H = 2 × 360. Không nhân đôi chiều ngang.'],
 ['printer','Xuất ảnh cho vùng in 3 × 2 inch, lấy mẫu 300 pixel/inch theo hai chiều.',[900,600],'Nhân từng chiều vật lý với mật độ tương ứng. 3 × 300 = 900 và 2 × 300 = 600.'],
 ['raster','Ghép liền ba ô ảnh 321 × 240 theo hàng ngang, không chồng lấn.',[963,240],'Chỉ chiều ngang tăng gấp ba. 3 × 321 = 963.'],
 ['viewport','Vùng đích trải từ biên (30,50) tới biên (831,653), hai biên lớn không lấy.',[801,603],'Dùng hiệu tọa độ biên, W = 831 − 30, H = 653 − 50.'],
 ['vesa','Chế độ 1024 × 768 dành 24 hàng trên cho thanh công cụ. Chỉ cấp vùng vẽ còn lại.',[1024,744],'Bề ngang giữ nguyên, H = 768 − 24.']
 ],[
 ['buffer','Dùng RGB24, đầu mỗi hàng căn lên bội số 4 byte. Tính dung lượng cả ảnh kể cả đệm hàng cuối.',['byte'],(w,h)=>[ceil(3*w/4)*4*h],'Một điểm dùng 3 byte. Làm tròn 3 × {x} lên bội số của 4 trước, rồi mới nhân {y} hàng.'],
 ['palette','Lưu 4 bit chỉ số mỗi pixel, mỗi hàng bắt đầu ở byte mới, thêm 16 màu RGB24. Cần tất cả bao nhiêu byte?',['byte'],(w,h)=>[ceil(w/2)*h+48],'Hai chỉ số vừa một byte. Lấy trần của {x}/2 rồi nhân {y}, cộng đúng một bảng 16 × 3 byte.'],
 ['access','Dùng 2 byte/pixel, hàng liên tiếp. Tìm độ lệch byte đầu của pixel cuối cùng so với đầu ảnh.',['offset'],(w,h)=>[2*(w*h-1)],'Có {x} × {y} điểm nhưng đánh số từ 0. Nhân chỉ số cuối với 2, không cộng byte thứ hai.'],
 ['banked','Lưu 1 byte/pixel liên tiếp, chia bank 65536 byte, số bank từ 0. Pixel cuối ở đâu?',['bank','độ lệch'],(w,h)=>[floor((w*h-1)/65536),(w*h-1)%65536],'Địa chỉ cuối là {x} × {y} − 1. Chia nguyên cho 65536 để tìm bank. Phần dư là vị trí trong bank.'],
 ['controller','Quét 60 khung/s, mỗi điểm 4 byte, bỏ qua thời gian trống. Cần đọc tối thiểu bao nhiêu byte/s?',['byte/s'],(w,h)=>[240*w*h],'Mỗi lượt quét đọc {x} × {y} × 4 byte. Nhân 60 ngay cả khi khung hình không đổi.'],
 ['memory','RGB565, một bộ đệm. Tính số KiB tối thiểu nếu cấp phát nguyên KiB, đóng gói chặt.',['KiB'],(w,h)=>[ceil(w*h/512)],'5 + 6 + 5 = 16 bit. Lấy {x} × {y} × 2 chia 1024 rồi làm tròn lên.'],
 ['gpu','Chia việc thành khối 16 × 16, cho phép khối biên thiếu pixel. Tính số khối và số vị trí dư.',['khối','dư'],(w,h)=>{const n=ceil(w/16)*ceil(h/16);return[n,n*256-w*h]},'Chia {x} và {y} riêng cho 16 rồi lấy trần từng chiều. Nhân hai số khối. Phần dư bằng 256 lần số khối trừ số pixel thật.']
 ])
 series('color','Xét RGB chuẩn hóa theo thứ tự R, G, B. Không sửa gamma.',[
 ['cmy','Đầu vào CMY lý tưởng (0,2 / 0,6 / 0,8).',[.8,.4,.2],'Lấy 1 trừ lượng mực tương ứng của từng kênh.'],
 ['cmyk','Mực CMYK dạng chuẩn hóa (0 / 0,5 / 0,25 / 0,2).',[.8,.4,.6],'RGB = (1 − C, 1 − M, 1 − Y) nhân chung với 1 − K = 0,8.'],
 ['hsv','Chuyển HSV (150°, 75%, 80%) về RGB.',[.2,.8,.5],'Giá trị lớn nhất 0,8, nhỏ nhất 0,8 × 0,25 = 0,2. 150° ở nửa đường từ lục tới cyan nên lam là 0,5.'],
 ['fade','Lấy khung giữa khi đổi tuyến tính từ đỏ thuần sang cyan cường độ 0,6.',[.5,.3,.3],'Trung bình hai bộ (1,0,0) và (0 / 0,6 / 0,6) với trọng số bằng nhau.'],
 ['rgb','Giải mã bộ 8 bit (51,153,204).',[.2,.6,.8],'Chia riêng từng kênh cho 255 vì 255 ứng với mức 1.'],
 ['dither','Một ô gồm 2 điểm vàng, 1 điểm lam và 1 điểm đỏ, đều màu nguyên cấp hoặc màu cộng tối đa. Dùng trung bình kênh.',[.75,.5,.25],'Đếm số lần bật từng kênh. Hai vàng và một đỏ cho 3 lần đỏ, hai vàng cho 2 lần lục, một lam cho 1 lần lam. Chia 4.'],
 ['palette','Bảng tra từ 0 gồm đen, đỏ, (0,4 / 0,8 / 0,2), trắng. Điểm mang mã 2.',[.4,.8,.2],'Chỉ số 2 chọn mục thứ ba, không lấy giá trị chỉ số làm độ sáng.'],
 ['rgba','Trộn nguồn đỏ thuần với alpha 0,25 trên nền lam thuần đục theo công thức nguồn × alpha + nền × (1 − alpha).',[.25,0,.75],'Nguồn đóng góp một phần tư đỏ, nền giữ lại ba phần tư lam.'],
 ['diffusion','Điểm ban đầu (0,5 / 0,5 / 0,5) nhận thêm sai số đã phân bổ (−0,2 / 0,1 / −0,1).',[.3,.6,.4],'Cộng sai số có dấu trước khi lượng tử hóa lần tiếp theo.']
 ],[
 ['yiq','Tìm Y của YIQ theo hệ số (0,299 / 0,587 / 0,114).',['Y'],(r,g,b)=>[.299*r+.587*g+.114*b],'Nhân kênh theo đúng thứ tự. Y = 0,299 × {x} + 0,587 × {y} + 0,114 × {z}.'],
 ['chroma','Lấy U theo bộ hệ số RGB (−0,147 / −0,289 / 0,436).',['U'],(r,g,b)=>[-.147*r-.289*g+.436*b],'Độ lệch màu có thể âm. Tính −0,147 × {x} − 0,289 × {y} + 0,436 × {z}.'],
 ['hsv','Đổi sang HSV và báo S, V theo thang 0 đến 1.',['S','V'],(r,g,b)=>[1-min(r,g,b)/max(r,g,b),max(r,g,b)],'Từ {x}, {y}, {z}, lấy V bằng kênh lớn nhất. V khác 0 nên S = 1 − min/V.'],
 ['cmyk','Tách đen tối đa theo dạng dư ở trang 12, không chia lại. Tìm K và phần magenta còn lại.',['K','M dư'],(r,g,b)=>[1-max(r,g,b),max(r,g,b)-g],'K = 1 − max({x}, {y}, {z}). Lượng magenta thô là 1 − {y}. Trừ K để lấy phần dư.'],
 ['fade','Nội suy 20% từ màu vừa tìm về trắng. Cho ba kênh kết quả.',['R','G','B'],(...v)=>v.map(t=>.8*t+.2),'Đích là (1,1,1). Giữ 80% từng kênh trong ({x} / {y} / {z}) rồi cộng 0,2 vào mỗi kênh.'],
 ['rgb','Mã hóa RGB565, lấy nguyên gần nhất, đúng nửa làm tròn lên. Nhập ba giá trị nguyên riêng.',['R5','G6','B5'],(r,g,b)=>[Math.round(31*r),Math.round(63*g),Math.round(31*b)],'Mã lớn nhất của k bit là 2ᵏ − 1. Làm tròn 31 × {x}, 63 × {y} và 31 × {z}.'],
 ['dither','Ba ngưỡng tại vị trí hiện tại là (0,3 / 0,55 / 0,45). Kênh chỉ bật nếu lớn hơn hẳn ngưỡng. Ghi ba bit.',['R','G','B'],(r,g,b)=>[+(r>.3),+(g>.55),+(b>.45)],'So {x} với 0,3, {y} với 0,55 và {z} với 0,45. Bằng ngưỡng vẫn tắt.'],
 ['diffusion','Đưa mỗi kênh về 0 hoặc 1 ở ngưỡng 0,5, hòa chọn 1. Cho sai số từng kênh trước khi phân phối.',['eR','eG','eB'],(...v)=>v.map(t=>t-Math.round(t)),'Với từng mức trong ({x} / {y} / {z}), lấy giá trị trước lượng tử hóa trừ mức đã chọn. Kênh làm tròn lên có thể để lại sai số âm.']
 ])
 const rasterSources:Step[]=[
 ['segment','Mút cuối ở vị trí bằng 3/4 quãng từ O đến (12,4).',[9,3],'Nhân hai tọa độ mút xa với 3/4.'],
 ['coord','Ảnh cao 11 hàng, chỉ số từ 0, gốc trái trên. Mút cuối trên ảnh là cột 3, hàng 2. Đổi về gốc trái dưới.',[3,8],'Trục x giữ nguyên. Tung độ là 11 − 1 − 2 = 8.'],
 ['polyline','Vẽ dây nối từ O đến cuối đường gấp khúc có hai vectơ cạnh (7,−2), (−3,−5).',[4,-7],'Dây nối có vectơ bằng tổng hai cạnh. Hoành độ 7 − 3, tung độ −2 − 5.'],
 ['circle','Mút cuối là ảnh đối xứng của (5,12) qua Oy.',[-5,12],'Phản chiếu qua Oy đảo hoành độ nhưng giữ tung độ. Cả hai nằm trên đường tròn bán kính 13.'],
 ['arc','Mút cuối của bán kính dài 6 ở góc 270° so với Ox dương, đo ngược chiều kim đồng hồ.',[0,-6],'270° chỉ thẳng xuống. Cosin bằng 0 và sin bằng −1.'],
 ['line','Mút cuối là giao của 3x − 2y = 0 với y = −9.',[-6,-9],'Thế y = −9 được 3x = −18, tức x = −6.'],
 ['primitive','Mút cuối là trọng tâm tam giác (3,2), (9,7), (12,3).',[8,4],'Lấy trung bình từng tọa độ. Tổng x là 24, tổng y là 12, mỗi tổng chia 3.'],
 ['stroke','Đường tâm của nét rộng 3 pixel nằm ngang. Tại cột cuối x = −8, nét phủ các hàng −1, 0, 1. Lấy mút cuối trên đường tâm.',[-8,0],'Hàng trung tâm là trung bình hai mép, tức 0. Độ dày không cộng vào độ dài.'],
 ['ellipse','Mút nằm trên x²/100 + y²/25 = 1, x = 6, y âm.',[6,-4],'Ta có y² = 25(1 − 36/100) = 16. Chọn nghiệm âm vì điểm dưới Ox.'],
 ['dda','Đi ngược từ mút cuối về O bằng 7 bước DDA, gia số thực (1,−2/7). Hãy khôi phục mút cuối.',[-7,2],'Tổng dịch chuyển ngược là (7,−2). Lấy O trừ vectơ này.'],
 ['midpoint','Biết trung điểm hình học của đoạn là (−3,−3).',[-6,-6],'Trung điểm bằng nửa tổng hai mút. Một mút là O nên mút kia bằng hai lần trung điểm.']
 ]
 series('raster','Vẽ đoạn từ O(0,0) trong hệ y lên, kể cả hai mút. M = độ dài hình chiếu lớn hơn, N = độ dài hình chiếu nhỏ hơn, đều không âm. Khi bằng nhau lấy x làm trục chính. Đúng nửa bước thì tiến cả hai trục.',rasterSources,[
 ['dda','Cho gia số thực của DDA theo đúng thứ tự trục.',['δx','δy'],(x,y)=>[x/max(abs(x),abs(y)),y/max(abs(x),abs(y))],'Lấy M = max(|{x}|, |{y}|). Chia cả hai hiệu có dấu cho M. Chỉ làm tròn khi xuất pixel.'],
 ['decision','Với d₀ = M − 2N, cho d₀ và số bước chéo của toàn đoạn.',['d₀','chéo'],(x,y)=>[max(abs(x),abs(y))-2*min(abs(x),abs(y)),min(abs(x),abs(y))],'Từ hai trị tuyệt đối của {x} và {y}, lấy số lớn trừ hai lần số bé. Mỗi bước chéo tiến một ô trục phụ nên có đúng N bước chéo.'],
 ['update','Dùng d₀ = M − 2N, d ≤ 0 đi chéo. Điền d₁, d₂.',['d₁','d₂'],(x,y)=>{const m=max(abs(x),abs(y)),n=min(abs(x),abs(y)),f=(d:number)=>d-2*n+(d<=0?2*m:0),d=f(m-2*n);return [d,f(d)]},'Dùng độ dài hai hình chiếu của ({x},{y}). Mỗi bước lấy d cũ trừ 2N. Nếu d cũ không dương, cộng bù 2M. Tính lại dấu trước bước thứ hai.'],
 ['midpoint','Trong hệ bước (chính, phụ) không âm, F(u,v)=Nu−Mv. Tính 2F tại điểm thử cho bước thứ hai sau khi đã vẽ pixel kế O.',['2F'],(x,y)=>{const m=max(abs(x),abs(y)),n=min(abs(x),abs(y));return [4*n-m*(1+2*+(2*n>=m))]},'Lấy M,N từ |{x}| và |{y}|. Sau bước đầu, v bằng 1 nếu 2N ≥ M, nếu không là 0. Điểm thử tiếp là (2,v+1/2), do đó 2F = 4N − M(2v+1).'],
 ['bresenham','Cho tọa độ pixel sau đúng ba bước rời O.',['x₃','y₃'],(x,y)=>{const m=max(abs(x),abs(y));return [x,y].map(v=>Math.sign(v)*floor(3*abs(v)/m+.5))},'Sau 3 bước, vị trí thực là 3({x},{y})/M. Lấy phần nguyên của độ lớn cộng 1/2 rồi gắn lại dấu. Với d₀ = M − 2N, đây là quy tắc d ≤ 0 đi chéo.'],
 ['dash','Mẫu bit 11010 lặp từ trái, bit đầu đặt ở O. Đếm pixel sáng và pixel bỏ qua trên đường tâm.',['sáng','bỏ'],(x,y)=>{const n=max(abs(x),abs(y))+1,k=floor(n/5)*3+[0,1,2,2,3][n%5];return[k,n-k]},'Có M+1 vị trí từ ({x},{y}) về O. Mỗi nhóm năm vị trí tính từ O có ba bit sáng. Đếm thêm các bit 1 trong phần đầu mẫu còn dư.'],
 ['stroke','Mỗi mẫu trên đường tâm tạo một dải 3 pixel vuông góc trục chính. Không cắt và không kéo dài đầu nét. Bao nhiêu pixel thuộc nét?',['pixel'],(x,y)=>[3*(max(abs(x),abs(y))+1)],'Các dải ở những tọa độ trục chính khác nhau nên rời nhau. Lấy 3 × (max(|{x}|, |{y}|) + 1).'],
 ['tie','Có bao nhiêu lần lý tưởng nằm đúng giữa hai ứng viên trước khi quyết định bước?',['lần hòa'],(x,y)=>{const m=max(abs(x),abs(y)),n=min(abs(x),abs(y));let k=0;for(let i=1;i<=m;i++)if(2*i*n%(2*m)===m)k++;return[k]},'Với M,N lấy từ |{x}|, |{y}|, tọa độ phụ lý tưởng sau i bước là iN/M. Chỉ đếm i từ 1 đến M khi phần dư của 2iN chia 2M bằng M. Đây là dấu hiệu của nửa ô.'],
 ['line','Tính sai lệch lớn nhất theo trục phụ giữa mẫu đã chọn và đường thực tại cùng tọa độ trục chính.',['độ lệch'],(x,y)=>{const m=max(abs(x),abs(y)),n=min(abs(x),abs(y));let e=0;for(let i=1;i<=m;i++)e=max(e,abs(Math.round(i*n/m)-i*n/m));return[e]},'Lấy M,N từ độ lớn của {x} và {y}. Tại cột bước i, so iN/M với số nguyên gần nhất. Lấy độ lệch tuyệt đối lớn nhất. Sai số không vượt 0,5.'],
 ['polyline','Nối thêm cạnh từ mút cuối về điểm (0,5), không lặp mẫu ở đỉnh nối. Nếu vẽ đè nơi khác vẫn tính lượt ghi. Cần bao nhiêu lần ghi?',['lượt ghi'],(x,y)=>[1+max(abs(x),abs(y))+max(abs(x),abs(5-y))],'Đoạn đầu đóng góp max(|{x}|, |{y}|) + 1 mẫu. Đoạn tiếp có hiệu (−({x}),5−({y})), chỉ cộng số bước vì đã có đỉnh đầu.']
 ])
 series('window','Cửa sổ đóng [2,8] × [2,6], y lên. Xét đoạn A → B với B(5,4).',[
 ['coord','A trên ảnh cao 10, gốc trái trên, chỉ số (1,0). Đổi sang gốc trái dưới.',[1,9],'Chỉ số hàng lớn nhất là 9. Đổi hàng bằng 9 − 0.'],
 ['code','Mã A báo phải và dưới. A cách biên phải 3 và cách biên dưới 2.',[11,0],'Cộng 3 vào 8 và trừ 2 khỏi 2.'],
 ['segment','Điểm (2,2) nằm chính giữa A và B.',[-1,0],'Hai lần trung điểm trừ B cho A = (4 − 5,4 − 4).'],
 ['polyline','Bước từ A đến B có vectơ (−5,−4).',[10,8],'Lấy B trừ độ dời. Không cộng thêm lần nữa.'],
 ['intersection','A là giao của y = 2x + 1 và y = 9.',[4,9],'Giải 2x + 1 = 9 được x = 4.'],
 ['translate','A là ảnh của (3,5) sau phép dịch (−4,0).',[-1,5],'Cộng độ dời vào hai tọa độ.'],
 ['mirror','A là ảnh của (7,3) qua y = 2.',[7,1],'Giữ x, tung độ mới là 2 × 2 − 3.'],
 ['scale','A là ảnh của (3,2) khi phóng gấp ba quanh O.',[9,6],'Nhân cả hai tọa độ với 3.'],
 ['rotate','A thu được khi quay (3,−8) quanh O một góc 90° ngược chiều kim đồng hồ.',[8,3],'Quy tắc (x,y) → (−y,x) đưa điểm lên biên phải.']
 ],[
 ['code','Mã trên, dưới, phải, trái có trọng số 8,4,2,1. Cho mã A dạng thập phân và giá trị OR hai mã.',['mã A','OR'],(x,y)=>{const a=(x<2?1:x>8?2:0)+(y<2?4:y>6?8:0);return[a,a]},'So ({x},{y}) với bốn biên bằng bất đẳng thức nghiêm ngặt. B trong cửa sổ có mã 0 nên OR giữ nguyên mã A.'],
 ['intersection','Viết P(t) = A + t(B − A). Tìm t nhỏ nhất trong [0,1] còn nhìn thấy.',['t vào'],(x,y)=>[enter(x,y)],'B ở trong. Với A({x},{y}), nếu x ngoài, tính (biên x − x)/(5 − x). Làm tương tự theo y với 4. Chọn số lớn nhất giữa 0 và các mốc này để thỏa đồng thời hai trục.'],
 ['clipping','Tính chiều dài Euclid phần bị cắt bỏ.',['độ dài'],(x,y)=>[Math.hypot(5-x,4-y)*enter(x,y)],'Tìm t vào bằng mốc cuối cùng vượt qua các biên vi phạm từ ({x},{y}) tới (5,4). Đoạn bị bỏ dài t vào × √((5 − x)² + (4 − y)²). Nếu A trong thì t vào bằng 0.'],
 ['polygon','Cắt riêng cạnh A → B theo nửa mặt x ≥ 2, chưa cắt các biên khác. Cho số đỉnh xuất ra và tung độ đỉnh xuất đầu tiên.',['số đỉnh','y đầu'],(x,y)=>x<2?[2,y+(4-y)*(2-x)/(5-x)]:[1,4],'B ở phía giữ. Nếu {x} < 2 thì xuất giao tại t = (2 − x)/(5 − x) với y = {y} + t(4 − y ban đầu), rồi xuất B. Nếu không, chỉ xuất B.'],
 ['scan','Xem AB là cạnh đa giác trước khi cắt. Lấy hàng nguyên y trong [2,6], nhận đầu dưới và bỏ đầu trên. Có bao nhiêu hàng mà cạnh hoạt động, chỉ xét điều kiện y?',['hàng'],(_,y)=>[max(0,min(7,max(y,4))-max(2,min(y,4)))],'Giao khoảng [min({y},4),max({y},4)) với [2,7). Hiệu cận trên và dưới, chặn dưới ở 0, là số hàng nguyên.'],
 ['region','Dùng A và B làm hai góc đối của hộp chữ nhật trục song song. Tính diện tích liên tục phần hộp trong cửa sổ.',['diện tích'],(x,y)=>[abs(min(8,max(2,x))-5)*abs(min(6,max(2,y))-4)],'Do B nằm trong, chặn {x} vào [2,8] và {y} vào [2,6]. Lấy độ lệch tuyệt đối so với (5,4) theo từng chiều rồi nhân.'],
 ['crossing','Coi AB là một cạnh trước khi cắt. Tia ngang từ (0,3) sang phải và tia từ (0,5) sang phải đóng góp mấy giao tất cả? Nhận đầu dưới, bỏ đầu trên.',['số giao'],(x,y)=>[[3,5].filter(v=>v>=min(y,4)&&v<max(y,4)&&x+(5-x)*(v-y)/(4-y)>0).length],'Với từng hàng k = 3,5, thử min({y},4) ≤ k < max({y},4). Nếu đạt, thử thêm x = {x} + (5 − x ban đầu)(k − y ban đầu)/(4 − y ban đầu) > 0. Mỗi lần thỏa cả hai mới tính một giao.'],
 ['polymeet','Dùng A và B làm hai góc đối của hình chữ nhật song song trục. Tính chu vi liên tục của giao với cửa sổ.',['chu vi'],(x,y)=>[2*(abs(min(8,max(2,x))-5)+abs(min(6,max(2,y))-4))],'Cạnh theo x dài |chặn({x},2,8) − 5|. Cạnh theo y dài |chặn({y},2,6) − 4|. Mỗi độ dài xuất hiện hai lần.']
 ])
 function enter(x:number,y:number){return max(0,x<2?(2-x)/(5-x):x>8?(8-x)/(5-x):0,y<2?(2-y)/(4-y):y>6?(6-y)/(4-y):0)}
 series('plane','Hệ Descartes y lên, góc dương ngược kim đồng hồ. Các thao tác tác động trực tiếp lên điểm theo thứ tự nêu.',[
 ['translate','Dịch (2,−1) theo (3,4) để có Q.',[5,3],'Cộng từng cặp, 2 + 3 = 5 và −1 + 4 = 3.'],
 ['rotate','Quay (3,5) quanh O góc 90° để có Q.',[-5,3],'Quy tắc (−y,x) cho (−5,3).'],
 ['scale','Từ (4,5), co giãn hệ số (2,3) quanh (1,2) thu Q.',[7,11],'Trừ tâm được (3,3), nhân theo từng trục thành (6,9), cộng lại (1,2).'],
 ['pivot','Q là ảnh của (1,−1) quay 180° quanh (−1,2).',[-3,5],'Tâm là trung điểm của cặp ảnh. Nhân đôi tâm rồi trừ điểm cũ.'],
 ['homogeneous','Q có biểu diễn thuần nhất (−12,8,−2).',[6,-4],'Chia cả hai tọa độ cho w = −2, kể cả dấu âm.'],
 ['mirror','Phản chiếu (2,7) qua đường x = −1 thành Q.',[-4,7],'Hoành độ mới là −2 − 2. Tung độ giữ nguyên.'],
 ['directional','Dãn (3,1) theo hướng (1,1) với hệ số 2 quanh O, giữ thành phần vuông góc để có Q.',[5,3],'Hình chiếu lên (1,1) là ((3+1)/2)(1,1) = (2,2). Cộng thêm đúng một bản chiếu.'],
 ['shear','Trượt điểm (1,−3) theo x với k = 2 thành Q.',[-5,-3],'x mới là 1 + 2(−3) = −5. Y không đổi.'],
 ['inverse-matrix','Q là nghiệm của 2x + y = 5 và x − y = 7.',[4,-3],'Cộng hai hàng cho 3x = 12, thay lại y = x − 7.'],
 ['order','Từ (2,1), dịch (−1,3) rồi co giãn hệ số (3,2) quanh O thành Q.',[3,8],'Điểm sau dịch là (1,4). Cả phần dịch cũng bị co giãn.']
 ],[
 ['matrix','Nhân cột Q với ma trận bên trái có hai hàng (2,−1), (1,3). Tìm ảnh.',['x′','y′'],(x,y)=>[2*x-y,x+3*y],'Nhân từng hàng với cột ({x},{y})ᵀ. Hàng trên cho 2x − y, hàng dưới cho x + 3y.'],
 ['affine','Đổi từ cơ sở e=(2,1), f=(−1,2), gốc C(3,1) sang hệ chuẩn. Xem Q là cặp tọa độ trong cơ sở này.',['x','y'],(x,y)=>[3+2*x-y,1+x+2*y],'Dựng C + {x}e + {y}f. Thành phần theo e và f là vectơ nên chỉ cộng gốc C một lần.'],
 ['translate','Tìm vectơ dịch nhỏ nhất đưa Q đến điểm gần nhất trên đường x + y = 8.',['tx','ty'],(x,y)=>[(8-x-y)/2,(8-x-y)/2],'Đoạn ngắn nhất vuông góc đường thẳng nên hai độ dời cùng bằng a. Từ {x} + {y} + 2a = 8, giải a.'],
 ['pivot','Quay Q thêm −90° quanh (1,−2). Tìm điểm cuối.',['x′','y′'],(x,y)=>[y+3,-1-x],'Trừ tâm được ({x} − 1,{y} + 2). Quay chiều kim đồng hồ theo (u,v) → (v,−u) rồi cộng lại (1,−2).'],
 ['line-reflect','Phản chiếu Q qua y = x + 2. Tìm ảnh.',['x′','y′'],(x,y)=>[y-2,x+2],'Hạ hệ đi 2 đơn vị theo y để đường thành y = x. Đổi chỗ {x} và ({y} − 2), sau đó cộng 2 vào tung độ mới.'],
 ['scale','Dùng Q làm tâm co giãn (−1,2) cho P(3,2). Tìm P mới.',['x′','y′'],(x,y)=>[2*x-3,4-y],'Độ lệch là (3 − {x},2 − {y}). Đổi dấu phần ngang, nhân đôi phần dọc và cộng tâm trở lại.'],
 ['directional','Chiếu vuông góc Q lên đường qua O hướng (2,1). Đây là phép co về 0 theo phương vuông góc.',['x′','y′'],(x,y)=>[2*(2*x+y)/5,(2*x+y)/5],'Hệ số chiếu là (2 × {x} + {y})/(2² + 1²). Nhân hệ số với (2,1).'],
 ['shear','Trượt Q theo y hệ số 2, rồi theo x hệ số −1. Cho hai tọa độ sau cùng.',['x′','y′'],(x,y)=>[-x-y,y+2*x],'Dùng y mới = {y} + 2 × {x}. Bước hai lấy x cũ trừ y mới. Dùng y cũ sẽ bỏ sót hiệu ứng ghép.'],
 ['triangle','Cho A(1,2), B(4,3). Tìm gấp đôi diện tích có dấu của ABQ theo thứ tự đỉnh ấy.',['2S'],(x,y)=>[3*(y-2)-(x-1)],'Định thức của AB và AQ là 3({y} − 2) − ({x} − 1). Dấu cho biết hướng nên không lấy trị tuyệt đối.'],
 ['inverse-matrix','Q là ảnh sau phép (u,v) → (u + 2v, 2u − v). Tìm điểm trước phép này.',['u','v'],(x,y)=>[(x+2*y)/5,(2*x-y)/5],'Kết hợp hai hàng để khử từng biến. 5u = {x} + 2 × {y} và 5v = 2 × {x} − {y}.']
 ])
 const spatial:Step[]=[
 ['vec','Dùng vectơ từ (1,2,−1) tới (4,1,5) làm tọa độ P.',[3,-1,6],'Lấy cuối trừ đầu. Thành phần z là 5 − (−1) = 6.'],
 ['cross','Lấy P có tọa độ là (1,2,0) × (0,1,3).',[6,-3,1],'Khai triển theo thứ tự yz, zx, xy, được 2×3, −1×3, 1×1.'],
 ['move3','P là ảnh của (3,−1,2) dịch (−2,4,3).',[1,3,5],'Mỗi trục nhận đúng độ dời cùng tên.'],
 ['scale3','Phóng (2,3,4) quanh (1,0,1) theo hệ số (−2,2,3) được P.',[-1,6,10],'Độ lệch (1,3,3) đổi thành (−2,6,9). Cộng lại tâm.'],
 ['rotate3','Quay (2,4,3) quanh Ox dương 90° thành P.',[2,-3,4],'Giữ x và đưa (y,z) thành (−z,y).'],
 ['axis','Quay (4,2,5) nửa vòng quanh đường song song Oy đi qua (1,0,4) được P.',[-2,2,3],'Giữ y, phản đảo độ lệch trong mặt xz. Hai tọa độ mới là 2 − 4 và 8 − 5.'],
 ['mirror3','P là ảnh của (4,−2,3) qua mặt y = 1.',[4,4,3],'Chỉ y đổi thành 2 × 1 − (−2).'],
 ['shear3','Trượt (1,−2,4) theo x bằng cách cộng y + 2z vào x được P.',[7,-2,4],'Thay x mới = 1 − 2 + 2×4. Hai trục còn lại giữ nguyên.'],
 ['stretch3','Từ (3,1,2), dãn gấp đôi theo hướng (1,0,1) quanh O. Giữ thành phần vuông góc. Gọi ảnh là P.',[5.5,1,4.5],'Hệ số chiếu là (3 + 2)/2 = 2,5. Cộng (2,5 / 0 / 2,5) vào điểm.'],
 ['box3','P là tâm hộp song song trục có hai đỉnh đối (−4,1,2) và (2,5,12).',[-1,3,7],'Trung điểm đường chéo là trung bình từng cặp tọa độ.']
 ]
 series('space','Hệ Oxyz thuận tay phải.',spatial,[
 ['dot','Tính tích vô hướng OP với (2,−1,3) và bình phương độ dài OP.',['tích','độ dài²'],(x,y,z)=>[2*x-y+3*z,x*x+y*y+z*z],'Tích đầu là 2 × {x} − ({y}) + 3 × {z}. Tích của OP với chính nó bằng tổng ba bình phương.'],
 ['cross','Tìm vectơ diện tích OP × (1,2,−1).',['x','y','z'],(x,y,z)=>[-y-2*z,z+x,2*x-y],'Từ ({x},{y},{z}), khai triển đúng thứ tự hai vectơ cho (−y−2z,z+x,2x−y). Kiểm tra tích với (1,2,−1) bằng 0.'],
 ['direction','Tính ba cosin chỉ phương của OP.',['cos α','cos β','cos γ'],(x,y,z)=>[x,y,z].map(n=>n/Math.hypot(x,y,z)),'Chia ({x},{y},{z}) cho căn bậc hai của tổng bình phương. Kiểm tra tổng bình phương ba kết quả trước khi làm tròn bằng 1.'],
 ['rotate3','Quay P lần lượt 90° quanh Oy rồi 90° quanh Oz cố định.',['x′','y′','z′'],(x,y,z)=>[-y,z,-x],'Lần quay đầu đưa ({x},{y},{z}) thành (z,y,−x). Lần hai tác động lên cặp đầu, cho (−y,z,−x).'],
 ['axis','Quay P quanh đường qua O hướng (1,1,1) góc dương 120°.',['x′','y′','z′'],(x,y,z)=>[z,x,y],'Theo tay phải Ox chuyển tới Oy, Oy tới Oz, Oz tới Ox. Phân phối lại ba hệ số của ({x},{y},{z}) thành (z,x,y). Tổng tọa độ không đổi.'],
 ['mirror3','Phản chiếu P qua mặt x + y + z = 3.',['x′','y′','z′'],(x,y,z)=>[x,y,z].map(v=>v-2*(x+y+z-3)/3),'Hướng pháp tuyến (1,1,1) có bình phương độ dài 3. Trừ 2({x} + {y} + {z} − 3)/3 khỏi từng tọa độ. Trung điểm phải thuộc mặt.'],
 ['shear3','Trượt đồng thời theo x và y với x′ = x + z, y′ = y − 2x. Tìm ảnh P.',['x′','y′','z′'],(x,y,z)=>[x+z,y-2*x,z],'Tất cả vế phải dùng dữ liệu cũ ({x},{y},{z}). Cộng z vào x, lấy y trừ hai lần x ban đầu và giữ z.'],
 ['align','Tách OP theo trục u=(0,3,4). Tìm độ dài có dấu song song và bình phương độ dài vuông góc.',['song song','vuông góc²'],(x,y,z)=>{const d=(3*y+4*z)/5;return [d,x*x+y*y+z*z-d*d]},'Chuẩn hóa u bằng cách chia 5. Tích với OP cho a = (3 × {y} + 4 × {z})/5. Từ tổng bình phương ({x},{y},{z}) trừ a².'],
 ['scale3','Xét hộp có đường chéo OP và cạnh song song trục. Đổi tỉ lệ (−2,3,1/2). Tính thể tích mới.',['thể tích'],(x,y,z)=>[abs(3*x*y*z)],'Lấy |{x} × {y} × {z}| cho thể tích ban đầu. Nhân với |−2 × 3 × 1/2| = 3.'],
 ['move3','Đổi gốc sang P, giữ trục song song, rồi tìm tọa độ của điểm thế giới (1,2,3) trong hệ mới.',['u','v','w'],(x,y,z)=>[1-x,2-y,3-z],'Trừ vị trí gốc mới ({x},{y},{z}) khỏi tọa độ thế giới (1,2,3). Cộng trở lại P để tự kiểm tra.']
 ])
 series('view','Hệ thế giới thuận tay phải. Các phép quay tuân theo quy tắc tay phải.',spatial,[
 ['perspective','Mắt O nhìn về +z, mặt ảnh z = 2. Tìm tọa độ phẳng ảnh P.',['u','v'],(x,y,z)=>[2*x/z,2*y/z],'Trên tia qua P, tham số chạm mặt ảnh là 2/{z}. Nhân cả {x} và {y} với cùng tham số.'],
 ['divide','Mắt (0,0,12), mặt ảnh z = 0. Tìm w = 1 − z/12 và hoành độ ảnh P.',['w','x′'],(x,y,z)=>[1-z/12,x/(1-z/12)],'Dùng w = 1 − {z}/12. Chia {x} cho w sau khi kiểm tra w khác 0. Không dùng công thức của mắt tại O.'],
 ['center-project','Mắt (1,2,0), mặt ảnh z = 3. Tìm hai tọa độ thế giới x,y tại giao điểm đường ngắm P với mặt ảnh.',['x′','y′'],(x,y,z)=>[1+3*(x-1)/z,2+3*(y-2)/z],'Đặt tia M + t(P − M). Từ t × {z} = 3, thay t vào 1 + t({x} − 1) và 2 + t({y} − 2).'],
 ['oblique','Chiếu song song theo (1,−2,−2) lên z = 0. Tìm ảnh P.',['x′','y′'],(x,y,z)=>[x+z/2,y-z],'Theo tia xiên, {z} − 2t = 0. Thay vào x′ = {x} + t, y′ = {y} − 2t.'],
 ['ortho','Chiếu trực giao P lên mặt x + y = 0. Báo tọa độ trong hệ thế giới.',['x′','y′','z′'],(x,y,z)=>[(x-y)/2,(y-x)/2,z],'Trừ thành phần dọc pháp tuyến (1,1,0), tức trừ ({x} + {y})/2 khỏi x và y. Giữ z = {z}.'],
 ['iso','Dùng cơ sở ảnh trực chuẩn (1,−1,0)/√2 và (1,1,−2)/√6 của phép chiếu trục đo đều. Tính hai tọa độ ảnh.',['u','v'],(x,y,z)=>[(x-y)/Math.SQRT2,(x+y-2*z)/Math.sqrt(6)],'Lấy tích vô hướng với từng trục ảnh. Tử số là {x} − ({y}) và {x} + {y} − 2 × {z}. Chia lần lượt cho √2 và √6.'],
 ['camera','Camera ở (2,3,1), cơ sở trực chuẩn lần lượt là +Oy, +Oz, +Ox. Tìm tọa độ P trong hệ camera.',['u','v','w'],(x,y,z)=>[y-3,z-1,x-2],'Trừ mắt khỏi ({x},{y},{z}) trước, sau đó đọc các thành phần theo thứ tự y, z, x.'],
 ['frustum','Mắt O nhìn +z, khung vuông, góc mở dọc 90°, gần 2, xa 8. Đếm số mặt giới hạn P vi phạm, biên được giữ.',['vi phạm'],(x,y,z)=>[+(abs(x)>z)+ +(abs(y)>z)+ +(z<2)+ +(z>8)],'Nửa bề rộng và nửa chiều cao bằng {z}. So |{x}|, |{y}| với {z}, rồi so z với 2 và 8. Mỗi bất đẳng thức bị vi phạm góp một mặt.'],
 ['cull','Mặt qua P có pháp tuyến ngoài (1,2,−1). Mắt tại (4,5,6). Tính tích với vectơ từ P tới mắt và cờ bỏ mặt nếu tích âm (1 bỏ, 0 giữ).',['tích','cờ'],(x,y,z)=>{const t=8-x-2*y+z;return[t,+(t<0)]},'Lấy V = (4 − {x},5 − {y},6 − {z}). Tính Vx + 2Vy − Vz. Tích 0 là trường hợp nhìn dọc mặt, quy ước đề giữ.'],
 ['lambert','Tại O, đèn ở hướng OP, pháp tuyến đơn vị hướng +Oz, cường độ 8, kd = 0,5. Chỉ tính khuếch tán, không suy giảm.',['I'],(x,y,z)=>[4*z/Math.hypot(x,y,z)],'Chuẩn hóa ({x},{y},{z}) trước khi lấy tích với (0,0,1). Vì z dương, nhân {z}/|OP| với 8 × 0,5.']
 ])
 series('shade','Điểm đang xét có cường độ khuếch tán D, thành phần nền A và thành phần gương S. Tính trong miền tuyến tính, chưa chặn trên.',[
 ['lambert','Đèn 10, kd = 0,6, góc 60°, không suy giảm. A = 1, S = 2.',[3,1,2],'D = 10 × 0,6 × cos60° = 3.'],
 ['ambient','Ia = 4, ka = 0,25, đèn trực tiếp phía sau mặt, không có gương.',[0,1,0],'Chặn cosin âm ở 0 nên D = 0. Riêng phần môi trường A = 4 × 0,25.'],
 ['attenuate','Ở khoảng cách 2, phần trực tiếp gồm D = 8, S = 4. Đưa nguồn điểm ra khoảng cách 4, hướng cố định, cả hai giảm theo nghịch đảo bình phương. Nền 3.',[2,3,1],'Khoảng cách gấp đôi nên chỉ hai phần trực tiếp chia cho 4.'],
 ['normal','N thô (0,3,4), đèn hướng +Oz, cường độ 5, kd = 1, không suy giảm. Nền 2, gương 1.',[4,2,1],'Pháp tuyến có độ dài 5. Tích chuẩn hóa với Oz là 4/5 nên D = 4.'],
 ['gouraud','Nội suy riêng từng thành phần tại trung điểm cạnh nối hai bộ (D,A,S) = (2,1,0) và (8,3,2).',[5,2,1],'Mỗi kênh lấy trung bình hai giá trị cùng loại vì đang ở trung điểm.'],
 ['phong','Nội suy đều hai pháp tuyến đơn vị (0,0,1) và (0,1,0) rồi chuẩn hóa. Đèn +Oz cường độ √2, kd = 1. A = 0, S = 3.',[1,0,3],'Nội suy cho (0,1/2,1/2), chuẩn hóa cho thành phần z bằng 1/√2. Vậy D = √2/√2.'],
 ['diffuse','Hai nguồn có tích N·L lần lượt 0,5 và 0,25, cường độ 8 và 12. kd = 1, không suy giảm. A = 1, S = 0.',[7,1,0],'Hai đèn cùng ở phía trước, tổng D = 8 × 0,5 + 12 × 0,25.']
 ],[
 ['flat','Nếu dùng tổng ở điểm đại diện để tô phẳng cho 4 mẫu, tính tổng cường độ bốn mẫu.',['tổng'],(d,a,s)=>[4*(d+a+s)],'Mỗi mẫu nhận cùng mức {x} + {y} + {z}. Có bốn mẫu nên nhân 4.'],
 ['gouraud','Dùng D + A + S làm cường độ đỉnh đầu cạnh. Đỉnh cuối có mức 8. Tính mức ở 1/4 cạnh tính từ đầu bằng nội suy tuyến tính.',['I'],(d,a,s)=>[.75*(d+a+s)+2],'Đỉnh đầu cho {x} + {y} + {z}. Nhân tổng này với 3/4 rồi cộng 8/4.'],
 ['ambient','Chỉ tăng hệ số môi trường gấp đôi, không giới hạn hệ số trong bài này. Tìm tổng mới và phần tăng.',['I mới','tăng'],(d,a,s)=>[d+2*a+s,a],'Chỉ A = {y} phụ thuộc hệ số ấy. Cộng lại {x} + 2A + {z}. Hiệu so với ban đầu bằng A.'],
 ['attenuate','Ở bước tiếp, áp dụng hệ số suy giảm 1/4 riêng cho cả hai phần trực tiếp. Tổng mới bằng bao nhiêu?',['I'],(d,a,s)=>[a+(d+s)/4],'Gộp hai thành phần trực tiếp ({x} + {z}), chia 4 rồi cộng {y}.'],
 ['phong','Với hướng nhìn mới, hệ số gương giảm một nửa, góc phản xạ so với mắt không đổi và các phần khác giữ nguyên. Cho tỉ lệ phần gương trong tổng mới, thang 0–1.',['tỉ lệ'],(d,a,s)=>[s/(2*d+2*a+s)],'Thành phần mới {z}/2 chia cho ({x} + {y} + {z}/2). Nhân cả tử và mẫu với 2.'],
 ['lambert','Nếu chỉ thay vật liệu thành khuếch tán thuần, giữ kd, bỏ môi trường và gương, tổng mất đi bao nhiêu so với ban đầu?',['mất'],(_,a,s)=>[a+s],'Phần D không thay đổi. Hiệu bằng phần nền {y} cộng gương {z}.'],
 ['rasterize','Mẫu này chiếm 3/4 diện tích pixel, nền ảnh ở phần còn lại có mức 2. Tính trung bình theo diện tích.',['I pixel'],(d,a,s)=>[.75*(d+a+s)+.5],'Nhân ({x} + {y} + {z}) với 3/4 rồi cộng 2 × 1/4. Nền ảnh bên ngoài khác ánh sáng môi trường A.'],
 ['zbuffer','Bộ đệm chứa màu mức 6 và z = 0,5. Mảnh này có z = 0,4, qua LESS và được ghi. Một mảnh nữa mức 9, z = 0,4 đến sau. Cho màu cuối và số lần ghi mới.',['màu','lần ghi'],(d,a,s)=>[d+a+s,1],'Mảnh đầu thay thế bằng {x} + {y} + {z}. Độ sâu bằng nhau không đủ qua LESS nên mảnh sau bị loại.']
 ])
 series('curve','Trong mặt phẳng y lên, ba điểm điều khiển Bézier bậc hai là P₀(0,0), P₁(2,h), P₂(4,k).',[
 ['control','Tay nắm giữa nằm trên y = 3x − 1, mút cuối trên y = x/2.',[5,2],'Thay hai hoành độ 2, 4 vào hai phương trình riêng.'],
 ['interpolate','Đường đi qua (2,4) tại t = 1/2 và kết thúc ở y = 4.',[6,4],'Tại 1/2, y = (2h + k)/4. Thay k = 4, giải 2h + 4 = 16.'],
 ['bezier-tangent','Đạo hàm tung độ đầu là 8, cuối là −12.',[4,-2],'Đạo hàm đầu 2h = 8. Đạo hàm cuối 2(k − h) = −12, nên k = h − 6.'],
 ['linear','Trung điểm P₀P₁ cao 1, trung điểm P₁P₂ cao 4.',[2,6],'h/2 = 1 rồi (h + k)/2 = 4. Giải lần lượt từ cặp đầu.'],
 ['cubic','Sau khi nâng bậc lên ba, tung độ bốn điểm là 0,2,3,3. Nâng bậc giữ mút và tay nắm thứ nhất mới có tung độ 2h/3.',[3,3],'Mút cuối vẫn là 3. Từ 2h/3 = 2 được h = 3.'],
 ['hermite','Cùng đường viết dạng Hermite trên [0,1] có tung độ cuối 1, đạo hàm đầu theo y bằng −4.',[-2,1],'Cùng tham số nghĩa là đạo hàm đầu bằng nhau. Từ 2h = −4 suy ra h, mút cuối cho k.'],
 ['patch','Đường là tiết diện ở giữa hai hàng có bộ (h,k) là (4,0) và (10,6), nội suy tuyến tính giữa các hàng.',[7,3],'Trọng số mỗi hàng là 1/2. Lấy trung bình hai tay nắm và hai mút tương ứng.'],
 ['hull','Ba điểm thẳng hàng. Mút cuối có tung độ 8.',[4,8],'Đường qua gốc và (4,8) có hệ số góc 2 nên tại x = 2 có y = 4.'],
 ['bernstein','Đa thức tung độ sau khai triển là 10t − 7t².',[5,3],'So hệ số bậc nhất 2h = 10. Tại t = 1 nhận k = 10 − 7.']
 ],[
 ['quadratic','Tìm điểm B(1/4).',['x','y'],(h,k)=>[1,(6*h+k)/16],'Trọng số lần lượt là 9/16, 6/16, 1/16. x = (6×2 + 4)/16. y = (6 × {x} + {y})/16.'],
 ['bezier-tangent','Tìm hệ số góc tiếp tuyến tại t = 3/4.',['dy/dx'],(h,k)=>[(3*k-2*h)/8],'x′ = 4, y′ = 2(1−t)h + 2t(k−h). Thay t = 3/4, chia y′ cho x′ để được (3 × {y} − 2 × {x})/8.'],
 ['linear','Dùng de Casteljau tại t = 1/4. Cho hai tung độ của lớp nội suy thứ nhất.',['y trái','y phải'],(h,k)=>[h/4,(3*h+k)/4],'Nội suy P₀P₁ cho {x}/4. Nội suy P₁P₂ cho (3 × {x} + {y})/4. Chưa nội suy lần hai.'],
 ['bez3','Biểu diễn cùng tham số bằng Bézier bậc ba. Cho tung độ hai tay nắm trong mới.',['y₁','y₂'],(h,k)=>[2*h/3,(2*h+k)/3],'Giữ hai đạo hàm ở mút. Từ 3y₁ = 2 × {x} và 3(k−y₂) = 2(k−h), suy ra y₂ = (2h + {y})/3.'],
 ['hermite','Đổi sang Hermite với biến u = 2t. Tìm hai đạo hàm tung độ theo u tại đầu và cuối.',['dy/du đầu','dy/du cuối'],(h,k)=>[h,k-h],'Theo t, hai đạo hàm là 2 × {x} và 2({y} − {x}). Do dt/du = 1/2, nhân cả hai với 1/2.'],
 ['hull','Tính diện tích tam giác bao lồi ba điểm, cho phép suy biến.',['diện tích'],(h,k)=>[abs(k-2*h)],'Định thức hai vectơ tính từ gốc là 2 × {y} − 4 × {x}. Lấy trị tuyệt đối và chia hai.'],
 ['tess','Xấp xỉ cả cung bằng dây P₀P₂. Tìm khoảng cách theo phương y lớn nhất giữa cung và dây ở cùng x.',['sai số'],(h,k)=>[abs(2*h-k)/4],'Vì x = 4t nên dây có y = kt. Hiệu tung độ là (2 × {x} − {y})t(1−t). Trên [0,1], t(1−t) đạt cực đại 1/4.'],
 ['voronoi','Chỉ lấy P₁ và P₂ làm hai điểm sinh. Trên trục Ox, tìm x của điểm cách đều hai điểm sinh.',['x'],(h,k)=>[(12+k*k-h*h)/4],'Bình phương hai khoảng cách bằng nhau, (x−2)² + ({x})² = (x−4)² + ({y})². Khử x², giải 4x = 12 + k² − h².'],
 ['patch','Nối đường đã cho với bản sao phẳng y = 0 bằng nội suy tuyến tính theo v, đường gốc tại v = 0. Tìm y mặt tại t = 1/2, v = 1/4.',['y'],(h,k)=>[3*(2*h+k)/16],'Trên đường gốc y giữa là (2 × {x} + {y})/4. Tại v = 1/4, còn 3/4 đóng góp của đường này.']
 ])
 series('gl','OpenGL cổ điển. Bắt đầu với MODELVIEW đơn vị, vectơ cột. Xét đỉnh (1,2,0,1).',[
 ['multiply','glTranslatef(1,2,0) rồi glScalef(2,1,1).',[3,4],'Tích T S tác động từ phải. Co giãn ra (2,2) rồi dịch.'],
 ['stack','glTranslatef(1,0,0), glPushMatrix(), glScalef(3,3,1), glPopMatrix().',[2,2],'Pop phục hồi ma trận ngay sau dịch. Phép co giãn trong nhánh con không còn tác dụng.'],
 ['identity','glScalef(2,2,1), glLoadIdentity(), glTranslatef(−2,1,0).',[-1,3],'Nạp đơn vị xóa phần co giãn. Dịch đỉnh gốc đi (−2,1).'],
 ['glmatrix','glTranslatef(2,0,0), chuyển sang PROJECTION, glLoadIdentity(), trở lại MODELVIEW.',[3,2],'Nạp đơn vị ở ngăn xếp chiếu không xóa phép dịch của MODELVIEW.'],
 ['glview','gluLookAt(1,1,5, 1,1,0, 0,1,0). Chỉ cần tọa độ x,y.',[0,1],'Hướng nhìn là −Oz và hướng lên +Oy nên hai trục ngang dọc giữ nguyên hướng. Trừ tọa độ mắt.'],
 ['vertex','glRotatef(90,0,0,1), glTranslatef(1,0,0).',[-2,2],'Dịch trước ra (2,2), quay quanh Oz dương thành (−2,2).']
 ],[
 ['viewport','Chiếu trực giao x,y từ [−5,5] ra viewport (10,20,200,100). Tìm tọa độ cửa sổ.',['u','v'],(x,y)=>[10+20*(x+5),20+10*(y+5)],'Chuẩn hóa từng trục bằng cách cộng 5 rồi chia 10. Nhân kích thước tương ứng và cộng gốc. u = 10 + 20({x}+5), v = 20 + 10({y}+5).'],
 ['projection','Dùng glOrtho(−4,4,−2,6,−10,10). Tìm x,y NDC.',['x NDC','y NDC'],(x,y)=>[x/4,(y-2)/4],'Cửa sổ có tâm (0,2) và nửa kích thước (4,4). Trừ tâm khỏi ({x},{y}) rồi chia 4.'],
 ['glpersp','Sau đó đặt lại riêng độ sâu mắt thành −8, giữ x,y. gluPerspective(90,2,1,20). Tìm x,y NDC.',['x NDC','y NDC'],(x,y)=>[x/16,y/8],'Nửa chiều cao ở độ sâu 8 là 8 tan45° = 8. Nửa chiều ngang là 16. Lấy {x}/16 và {y}/8.'],
 ['glmouse','Phép chiếu tiếp theo cho pixel cửa sổ (50 + 5x, 40 + 4y) từ x,y mắt. Cửa sổ cao 100. Cho cột và hàng chuột GLUT từ 0.',['cột','hàng'],(x,y)=>[50+5*x,99-40-4*y],'Cột bằng 50 + 5 × {x}. Hàng theo gốc trên là 99 − (40 + 4 × {y}), do hàng cuối mang chỉ số 99.'],
 ['pick','Sau phép chiếu riêng, vị trí cửa sổ là (30 + 2x,20 + 2y). Vùng chọn rộng 6, cao 8, tâm (30,20), tính cả viền. Cho độ lệch tuyệt đối và cờ trong vùng (1 có, 0 không).',['|Δx|','|Δy|','cờ'],(x,y)=>[abs(x*2),abs(y*2),+(abs(x)<=1.5&&abs(y)<=2)],'Tâm đã triệt tiêu. So |2 × {x}| với 3 và |2 × {y}| với 4. Phải qua cả hai phép thử.'],
 ['multiply','Trong hệ mắt, tác động thêm phép (x,y) → (x + 2y, y − x) đồng thời. Tìm kết quả.',['x mới','y mới'],(x,y)=>[x+2*y,y-x],'Dùng cả hai giá trị cũ ({x},{y}) cho hai hàng của phép biến đổi. Hàng thứ hai không được dùng x mới.'],
 ['glcolor','Shader được thay bằng quy tắc gán màu trên CPU, R=(x+5)/10, G=(y+5)/10, B=0 từ x,y mắt. Đặt glColor3f trước khi gửi đỉnh, tắt chiếu sáng. Tìm R,G tại đỉnh.',['R','G'],(x,y)=>[(x+5)/10,(y+5)/10],'Trước glVertex, ứng dụng tính ({x}+5)/10 và ({y}+5)/10. Màu hiện hành được gắn cho đỉnh lúc gửi.']
 ])
}
