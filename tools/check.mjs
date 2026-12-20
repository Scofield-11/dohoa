import {verify} from './verify.mjs'
import {verifyNumbers} from './numerical.mjs'
import {classify} from './crosswalk.mjs'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {parse,pad,titles,levels} from '../src/course.ts'
import {dda,midpoint,line,clip,transform,fmt} from '../src/math.ts'
const read=p=>readFileSync(p,'utf8'),json=p=>JSON.parse(read('reports/'+p+'.json')),save=(p,x)=>writeFileSync('reports/'+p+'.json',JSON.stringify(x,null,1))
const files=titles.map((_,i)=>read('src/'+pad(i+1)+'.txt'))
const {bank,dict,topics}=parse(files)
const sources=json('sources'),pages=json('pages'),originals=bank.filter(q=>!q.variant)
assert.equal(sources.length,18);assert.equal(new Set(sources.map(s=>s.sha256)).size,13)
assert.equal(pages.length,557);assert.equal(new Set(pages.map(x=>x.id)).size,557)
for(const f of ['room.png','devices.png','logo.svg'])assert(existsSync('public/'+f))
for(const list of [bank,topics])assert.equal(new Set(list.map(x=>x.id)).size,list.length)
assert.equal(new Set(bank.map(q=>q.prompt)).size,bank.length)
const inspected=['S08-71','S08-72','S06-26','S07-21','S07-22','S03-55','S03-18','S08-75','S08-78','S06-16','S06-25','S08-53','S10-33','S06-11','S07-6','S09-37','S08-69','S10-21']
for(const p of pages)Object.assign(p,classify(p,pages,dict,inspected))
for(const t of topics){
 assert(t.ask&&t.name&&t.example&&t.def&&t.ref)
 assert(bank.some(q=>q.topic===t.id&&!q.variant))
 t.pages=[]
 for(const r of t.ref.split(',')){
 const [sid,part]=r.split(':'),[from,to=from]=part.split('-').map(Number)
 for(let j=from;j<=to;j++){const page=pages.find(p=>p.id==='S'+pad(+sid)+'-'+j);assert(page,r);t.pages.push(page.id)}
 }}
const pairs=verify(bank),numbers=verifyNumbers(bank)
const objectives=[]
for(const q of bank){
 const t=dict[q.topic]
 assert(t&&q.links.length&&q.links.every(id=>!!dict[id]),q.id)
 assert(q.prompt&&q.explain&&q.key.length&&q.options.every(o=>o.value&&o.why),q.id)
 assert(new Set(q.options.map(o=>o.value)).size===q.options.length,q.id)
 if(q.options.length)assert(q.key.every(k=>q.options[k]),q.id)
 else assert(Number.isFinite(Number(q.key[0])),q.id)
 if(q.variant)continue
 const id='obj-'+q.id
 for(const p of pages)if(p.subjects.includes(t.id))p.objectives.push(id)
 objectives.push({id,ch:q.ch,source:pages.filter(p=>p.subjects.includes(t.id)).map(p=>p.id),reading:t.pages,direct:t.id,mentioned:q.links.filter(x=>x!==q.topic),task:q.prompt,lesson:'/ly-thuyet/'+pad(q.ch)+'/'+t.id+'#'+t.id,example:t.example,question:q.id,variants:bank.filter(x=>x.variant&&x.id.startsWith(q.id+'-v')).map(x=>x.id),level:levels[q.level],origin:q.origin,review:'Kiểm tra cấu trúc. Chưa xác nhận độc lập toàn bộ ngữ nghĩa.'})
}
save('pages',pages);save('matrix',objectives)
save('course-qa',originals.filter(q=>q.kind==='Một lựa chọn').map(q=>({id:q.id,prompt:q.prompt,value:q.options[Number(q.key[0])].value})))
const b=line([2,1],[8,5]);assert.deepEqual(b.map(p=>[p.x,p.y]),[[2,1],[3,2],[4,2],[5,3],[6,4],[7,4],[8,5]])
assert.deepEqual(b.map(p=>p.d),[-2,2,-6,-2,2,-6,-2])
assert.equal(line([0,0],[2,1])[1].y,1);assert.equal(line([0,0],[2,1],false)[1].y,0)
let tests=0
for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++){
 const m=Math.max(Math.abs(u-x),Math.abs(v-y))
 for(const tie of [true,false]){
 const points=line([x,y],[u,v],tie),mid=midpoint([x,y],[u,v],tie),approx=dda([x,y],[u,v])
 assert.equal(points.length,m+1)
 for(let i=0;i<=m;i++){
 const coord=(a,b)=>a+Math.sign(b-a)*Math.floor((2*i*Math.abs(b-a)+m-(tie?0:1))/(2*m||1))
 assert.deepEqual(mid[i].point,[points[i].x,points[i].y]);assert(mid[i].value===-points[i].d)
 if(tie)assert.deepEqual(approx[i].point,mid[i].point)
 assert.equal(points[i].x,coord(x,u));assert.equal(points[i].y,coord(y,v))
 }tests++
 }}
for(const reverse of [true,false])assert.deepEqual(transform([2,3],[4,1],90,reverse).at(-1).map(fmt),reverse?[1,3]:[-4,6])
assert.deepEqual(clip([0,4],[10,4]).at(-1),{a:[2,4],b:[8,4],action:'Nhận'})
assert.equal(clip([0,1],[0,9]).at(-1).action,'Loại')
for(const [id,key] of Object.entries({A:'1',B:'2',C:'1'}))assert.equal(bank.find(q=>q.id===id).key[0],key)
const counts=titles.map((name,i)=>{
 const qs=bank.filter(q=>q.ch===i+1),os=qs.filter(q=>!q.variant)
 return {chapter:i+1,name,topics:topics.filter(t=>t.ch===i+1).length,original:os.length,variant:qs.length-os.length,levels:levels.map((_,i)=>os.filter(q=>q.level===i).length)}
})
const results={pages:pages.length,inspected:inspected.length,mapped:pages.filter(p=>p.objectives.length).length,topics:topics.length,original:originals.length,variants:bank.length-originals.length,tests,counts}
save('totals',results)
writeFileSync('reports/coverage.md',['# Độ phủ hiện tại','','Đã kiểm tra '+tests+' lượt chạy thuật toán đường thẳng, gồm cả hai quy tắc hòa. Đã kiểm tra mã, khóa, phương án, đích nội bộ và mã trang.','',results.mapped+'/557 trang có liên kết nguồn trực tiếp tới ít nhất một câu hoặc chủ đề. Đây là số trang có liên kết, không đo độ phủ kiến thức. Đã mở riêng '+inspected.length+' hình trang trọng điểm.','',results.topics+' chủ đề, '+results.original+' câu gốc, '+results.variants+' biến thể thay số. So với dự trù 1.700 câu gốc còn thiếu '+(1700-results.original)+'.','','Mục tiêu toàn môn chưa tách xong. Tỷ lệ có lý thuyết, tỷ lệ có câu được kiểm định nội dung độc lập và tỷ lệ có cả hai đều chưa xác định. Mẫu số không được lấy từ riêng ngân hàng hiện tại.','','| Chương | Chủ đề | Gốc | Biến thể | Nhận biết | Hiểu | Vận dụng | Nâng cao |','|---|---:|---:|---:|---:|---:|---:|---:|',...counts.map(c=>'| '+[c.name,c.topics,c.original,c.variant,...c.levels].join(' | ')+' |')].join('\n'))
console.log(results)
