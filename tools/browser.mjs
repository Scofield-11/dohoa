import {chromium} from 'playwright'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const build=readFileSync('dist/sw.js','utf8').match(/pixellab-[a-f0-9]+/)[0]
const audits=[]
const b=await chromium.launch({channel:'chrome',headless:true}), c=await b.newContext({viewport:{width:1440,height:920},baseURL:'http://127.0.0.1:4173'})
const p=await c.newPage(),fail=[],check=[],axe=[],overflow=[]
p.setDefaultTimeout(10000)
p.on('pageerror',err=>{console.error(err);fail.push(err.message)})
const l=s=>p.locator(s),wait=s=>l(s).first().waitFor(),click=s=>l(s).first().click(),press=s=>p.getByText(s,{exact:true}).first().click()
const goto=async s=>{await p.goto(s);await wait('main');await p.evaluate(()=>document.fonts.ready)}
const log=s=>{check.push(s);console.log(s)}
const shot=async file=>{await p.screenshot({path:'reports/screens/'+file+'.png',animations:'disabled'})}
mkdirSync('reports/screens',{recursive:true})
async function widthCheck(name){const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(over>0)overflow.push([name,p.viewportSize().width,over])}
async function audit(name){
 audits.push(name)
 await p.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
 const errors=await p.evaluate(async()=> (await window.axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary]))
 if(errors.length)axe.push([name,errors])
}
const openQ=async id=>{await goto('/trac-nghiem/cau/'+id);await wait('.quiz article')}
try{
 await goto('/');assert((await p.evaluate(()=>document.querySelector('script[type=module]').getAttribute('src')))&&readFileSync('dist/index.html','utf8').includes(await p.evaluate(()=>document.querySelector('script[type=module]').getAttribute('src'))))
 await shot('home');await audit('home')
 await openQ('A')
 assert.equal(await l('.explanation').count(),0)
 await l('#opt2').dblclick();await wait('.feedback.bad')
 assert.match(await l('.explanation').innerText(),/xoay trước/)
 for(const target of ['translate','order','rotate']){
 await click('.keyword[href*="/'+target+'#"]');await wait('.panel')
 await p.keyboard.press('Escape');await l('.panel').waitFor({state:'hidden'})
 }
 await openQ('A');await p.keyboard.press('b');await wait('.feedback.good')
 await click('.keyword');await press('Mở bài giảng đầy đủ');await press('Quay lại câu 1');await wait('.feedback.good')
 await p.reload();await wait('.feedback.good');log('A · sai C, nhấp đúp, 3 từ khóa, Escape, đúng B bàn phím, bài đầy đủ, quay lại, tải lại')
 await openQ('B');await click('#opt2');await wait('.feedback.good')
 assert.equal(await l('tbody tr').count(),7);await audit('quiz')
 await press('Mở mô phỏng');await wait('.lab');await press('Tiến');assert.equal(await l('tr.selected td').first().innerText(),'1')
 await press('← Quay lại câu 1');await wait('.feedback.good');await shot('B');log('B · 7 hàng, đổi bước và trở về')
 await openQ('C');await click('#opt1');await wait('.feedback.good');assert.match(await l('.explanation').innerText(),/phản xạ Phong/)
 await press('Mở mô phỏng');await wait('.lab svg');await shot('C');log('C · phân biệt màu và pháp tuyến, mở hình so sánh')
 await openQ('B');await click('#opt0');await wait('.feedback.bad')
 const kw=l('#main-key')
 await kw.scrollIntoViewIfNeeded();await kw.focus()
 const y=await p.evaluate(()=>scrollY)
 await p.keyboard.press('Enter');await wait('.panel');await audit('quick')
 await click('#neighbor-bresenham');await wait('#neighbor-decision');await p.goBack();await wait('#neighbor-bresenham')
 await p.keyboard.press('Escape');await l('.panel').waitFor({state:'hidden'})
 await p.waitForFunction(()=>document.activeElement.id==='main-key')
 assert(Math.abs(await p.evaluate(()=>scrollY)-y)<4)
 await click('#go-lesson');await wait('.reading')
 await p.getByRole('button',{name:'Tô sáng đoạn nền tảng'}).press('Enter');await wait('.passage .highlight')
 await click('.toc a[href$="#nen"]');await wait('.reading')
 await p.getByText('Quay lại câu 1',{exact:false}).first().click();await wait('.feedback.bad')
 await press('Làm câu tương tự');await wait('input[inputmode]')
 await press('Về câu gốc');await wait('.feedback.bad')
 log('Tra nhiều cấp, Back, Escape, tiêu điểm và cuộn, tô sáng bằng bàn phím, về từ bài tương tự')
 await openQ('table-update')
 for(let j=0;j<3;j++)await l('.quiz input').nth(j).fill(['1','-5','3'][j])
 await press('Kiểm tra');await wait('.feedback.good')
 await openQ('steps-pivot')
 for(const term of ['Trừ C khỏi P','Quay quanh O','Cộng C vào kết quả'])await press(term)
 await press('Kiểm tra');await wait('.feedback.good')
 log('Điền bảng và xếp trình tự')
 await openQ('special');await click('#opt0');assert.equal(await l('.feedback').count(),0)
 await click('#opt2');await press('Kiểm tra');await wait('.feedback.good')
 await openQ('dda-point');await l('input[inputmode]').fill('3,0');await press('Kiểm tra');await wait('.feedback.good')
 await press('Mình đang đoán');await goto('/loi-sai');await wait('.result');log('Chọn nhiều, số dùng dấu phẩy, đánh dấu đoán, sổ tay')
 const matrix=JSON.parse(readFileSync('reports/matrix.json'))
 for(let ch=1;ch<=10;ch++){
 const item=matrix.find(q=>q.ch===ch);await goto(item.lesson);await wait('.reading h1');await p.waitForFunction(key=>{const top=document.getElementById(key)?.getBoundingClientRect().top;return top>=60&&top<250},item.direct);assert.equal(await l('.reading [id="'+item.direct+'"]').count(),1)
 }
 log('Đường dẫn trực tiếp vào một mục trong mỗi chương')
 await goto('/mo-phong');await wait('.lab')
 for(let i=0;i<await l('.lablist button').count();i++){await l('.lablist button').nth(i).click();await wait('.lab h2');await p.locator('.lab input[type=range]').first().press('ArrowRight',{timeout:500}).catch(()=>{});await widthCheck('lab-'+i)}
 log('Mở các mô phỏng')
 for(const [id,expected] of [['ellipse-boundary-v11',[26,13]],['depth-v3',[90,25,80]],['dda-point-v11',[0,12,8,15]],['rotation-center-v11',[16,7,0,0,90,13,2]]]){
 await openQ(id);await l('input[inputmode]').fill('999');await press('Kiểm tra');await press('Mở mô phỏng');await wait('.lab input')
 const vals=await l('.lab input[type=range]').evaluateAll(els=>els.map(e=>+e.value))
 assert.deepEqual(vals.slice(0,expected.length),expected)
 if(id.startsWith('ellipse')){await press('Tiến');await press('Chạy');await press('Tạm dừng');await press('Xem hết');await press('Đặt lại');assert.equal(await l('tr.selected button').innerText(),'1')}
 }
 await goto('/mo-phong/rgb');await wait('.lab input')
 assert.equal(await l('.lab input').count(),7);await l('.lab input').last().press('End');assert.equal(await l('.lab input').first().inputValue(),'0')
 await goto('/mo-phong/decision');await wait('.lab svg');await audit('lab')
 for(const [path,tag] of [['/ly-thuyet/04/decision#decision','reader'],['/loi-sai','errors'],['/trac-nghiem','scope'],['/tra-cuu','lookup'],['/cai-dat','settings'],['/thi-thu','exam']]){await goto(path);await audit(tag)}
 log('Tham số biến thể và CMYK, chạy và đặt lại, quét axe các khu vực')

 await goto('/thi-thu')
 await p.getByLabel('Loại câu').selectOption({label:'Một lựa chọn'})
 await press('Bắt đầu thi');await wait('.quiz')
 const choices=await l('.option span').allInnerTexts()
 const all=JSON.parse(readFileSync('reports/course-qa.json','utf8'))
 const awaited=await l('.quiz h2').innerText()
 const ref=all.find(x=>x.prompt===awaited)
 assert(ref)
 await click('#opt'+choices.indexOf(ref.value))
 assert.equal(await l('.explanation').count(),0)
 const timer=await l('.quiz strong').first().innerText()
 await p.reload();await wait('.quiz strong')
 assert((await l('.quiz strong').first().innerText())<=timer)
 p.once('dialog',d=>d.accept());await press('Nộp bài');await wait('main .result');assert.match(await l('main h1').innerText(),/1\/20/)
 await p.clock.install();await goto('/thi-thu');await wait('a.card')
 await p.getByRole('spinbutton').nth(0).fill('1')
 await p.getByRole('spinbutton').nth(1).fill('1')
 await press('Bắt đầu thi');await wait('.quiz')
 await p.clock.fastForward(62000);await wait('main .result')
 log('Thi thử · giữ giờ khi tải lại, ẩn đáp án, nộp, lịch sử, tự nộp với đồng hồ mô phỏng')
 await goto('/cai-dat');const down=p.waitForEvent('download');await press('Xuất bản sao')
 const copy=await down, file=await copy.path(), data=JSON.parse(readFileSync(file))
 assert.equal(data.attempts.filter(x=>x.qid==='A'&&!data.runs[x.run].exam).length,2)
 const corrupt=structuredClone(data);corrupt.attempts[0].answer.ok=!corrupt.attempts[0].answer.ok
 const dialog=p.waitForEvent('dialog')
 await l('#import').setInputFiles({name:'corrupt.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(corrupt))})
 const alert=await dialog;assert.equal(alert.type(),'alert');await alert.dismiss()
 p.once('dialog',d=>d.accept());await l('#import').setInputFiles(file);await wait('.hero')
 await goto('/cai-dat');await press('Tải toàn bộ khóa học');await p.getByText(/Đã tải 10/).waitFor()
 await c.setOffline(true)
 await goto('/trac-nghiem/cau/B');await click('#opt0');await wait('.feedback.bad');await press('Mở mô phỏng');await wait('.lab')
 await c.setOffline(false);log('Bản sao xuất nhập, kiểm đếm nhấp đúp, tải ngoại tuyến, làm bài B và mô phỏng khi mất mạng')
 for(const w of [360,390,768,1024,1440]){
 await p.setViewportSize({width:w,height:840})
 for(let theme=0;theme<2;theme++){
 for(const route of ['/','/trac-nghiem','/ly-thuyet/04/decision#decision','/mo-phong/bresenham','/thi-thu','/loi-sai','/tra-cuu']){
 await goto(route);if(route.startsWith('/mo-phong'))await wait('.lab')
 await widthCheck(route)
 if(route==='/'&&(w===390||w===768||w===1440))await shot('home-'+w+'-'+theme)
 }
 await openQ('A');await click('#opt1');await wait('.feedback.good');await widthCheck('A')
 if(w===390){await shot('quiz-'+theme);await click('.keyword');await wait('.panel');await widthCheck('panel');await p.goBack();await wait('.feedback.good')}
 await click('button[aria-label="Đổi giao diện"]')
 }}
 log('Kiểm tra chiều rộng 7 khu vực và bài A, sáng tối, 360/390/768/1024/1440')
 assert.equal(axe.length,0);console.log({fail,overflow,axe:JSON.stringify(axe)})
 assert.equal(fail.length+overflow.length,0)
} catch(e){await shot('error');console.error(p.url(),(await l('body').innerText()).slice(0,500));throw e}
finally{writeFileSync('reports/browser.json',JSON.stringify({build,check,fail,overflow,axe,audits},null,2));await b.close()}
