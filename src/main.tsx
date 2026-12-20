import {sitePath,routePath} from './paths'
import React,{Suspense,useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {House,BookOpen,Boxes,ListChecks,Timer,NotebookPen,Search,Moon,Sun,PanelLeft,Menu,X,ArrowRight,ChevronRight,Layers3,BookOpenCheck,Settings2,Download,Upload,CloudDownload,Star,LayoutGrid,Rows3,GraduationCap,CalendarClock,Target,Play,Check,ChartNoAxesColumn} from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/jetbrains-mono/400.css'
import './style.css'
import {db,load,save,go,restore,start,useDB,article,runURL,warning,position,resumeURL} from './store'
import {questions,originals,topics,dict,stats,summary,fold} from './data'
import {titles,pad} from './course'
import {Hero,Badge} from './Art'
import {Quiz,Practice,Exam,Errors,Reader,Lookup} from './study'
const Labs=React.lazy(()=>import('./Labs'))
const nav=[['','Trang chủ',House],['ly-thuyet','Lý thuyết',BookOpen],['mo-phong','Phòng mô phỏng',Boxes],['trac-nghiem','Trắc nghiệm',ListChecks],['thi-thu','Thi thử',Timer],['loi-sai','Sổ tay lỗi sai',NotebookPen],['tra-cuu','Tra cứu',Search]] as const
function Home(){
 const [grid,setGrid]=useState(false)
 const r=db.runs[db.learn||''],t=dict[db.last||'']||topics[0],s=summary(db,originals)
 const due=originals.filter(q=>stats(db,q.id).due<=Date.now())
 const weak=originals.filter(q=>stats(db,q.id).review)
 const read=topics.filter(t=>db.read[t.id]).length
 return <>
 <section className="hero"><Hero/><div className="intro">
 <div className="eyebrow"><GraduationCap size={19}/> KHÓA HỌC</div>
 <h1>Đồ họa máy tính</h1>
 <div className="meta"><span><BookOpen/> {titles.length} chương</span><i/><span><Layers3/>{topics.length} chủ đề</span><i/><span><ListChecks/>{originals.length} câu hỏi</span></div>
 <div className="actions"><button className="primary" onClick={()=>go(r?runURL(r):resumeURL(t))}>{r||db.last?'Tiếp tục học':'Bắt đầu học'}<ArrowRight size={19}/></button><button className="outline" onClick={()=>go('/trac-nghiem')}><ListChecks size={20}/>Trắc nghiệm</button></div>
 </div></section>
 {db.last&&<div className="row between resume card"><a href={sitePath(resumeURL(t))}>Đọc tiếp · {t.name}</a>{r&&<a href={sitePath(runURL(r))}>Tiếp tục câu {r.i+1} · {r.title}</a>}</div>}
 <div className="dashboard"><section><div className="row between sectionhead"><h2>Lộ trình học</h2><div className="switch"><button aria-label="Danh sách" aria-pressed={!grid} onClick={()=>setGrid(false)}><Rows3 size={18}/></button><button aria-label="Lưới" aria-pressed={grid} onClick={()=>setGrid(true)}><LayoutGrid size={18}/></button></div></div>
 <div className={grid?'tiles':'chapters'}>{titles.map((title,i)=>{
 const ch=i+1,ts=topics.filter(t=>t.ch===ch),count=ts.filter(t=>db.read[t.id]).length,p=Math.round(count/ts.length*100)||0
 return <button key={ch} className="chapter" onClick={()=>go('/ly-thuyet/'+pad(ch))}><Badge ch={ch}/><div className="grow"><small>CHƯƠNG {pad(ch)}</small><strong>{title}</strong></div><span className="percent"><progress value={p} max="100"/>{p}%</span><ChevronRight size={19}/></button>})}</div></section>
 <aside className="rightcol"><div className="card"><h3><ChartNoAxesColumn size={21}/>Tiến độ học tập</h3>
 <div className="progressWrap"><div className="circle" style={{background:'conic-gradient(var(--blue) '+s.percent+'%,var(--track) 0)'}}><div><b>{s.percent}%</b><small>Đã làm</small></div></div>
 <div className="legend">{[['Đã đọc',read+' / '+topics.length],['Đã làm',s.done+' / '+s.total],['Đúng lần đầu',s.done?s.first:'—']].map(([l,n],i)=><div key={l}><span><i className={'dot d'+i}/>{l}</span><b>{n}</b></div>)}</div></div>
 <button className="soft wide" onClick={()=>go('/trac-nghiem')}>Luyện trắc nghiệm<ArrowRight size={17}/></button></div>
 <div className="card quick"><h3><Target size={21}/>Ôn tập hôm nay</h3>
 <button onClick={()=>due.length?start(due,'Đến hạn ôn'):go('/trac-nghiem?mode=7')}><CalendarClock/>Đến hạn ôn <b>{due.length}</b><ChevronRight/></button>
 <button onClick={()=>weak.length?start(weak,'Điểm yếu'):go('/loi-sai')}><NotebookPen/>Cần ôn lại<b>{weak.length}</b><ChevronRight/></button>
 <button onClick={()=>go('/loi-sai?star')}><Star/>Đã đánh dấu <b>{originals.filter(q=>db.stars[q.id]).length}</b><ChevronRight/></button></div>
 <div className="card quick"><h3><Play size={20}/>Thử một câu</h3>{['B','A','C'].map(id=>questions[id]&&<button key={id} onClick={()=>go('/trac-nghiem/cau/'+id)}>{({A:'Biến đổi 2D',B:'Bresenham',C:'Gouraud và Phong'} as Record<string,string>)[id]}<ChevronRight/></button>)}</div>
 </aside></div></>
}
function Settings(){
 const [msg,set]=useState(localStorage.offline||'')
 async function download(){
 try{set('Đang tải…');const reg=await navigator.serviceWorker.ready;await new Promise<void>((ok,bad)=>{const c=new MessageChannel();c.port1.onmessage=e=>e.data?ok():bad();reg.active!.postMessage('download',[c.port2])})
 localStorage.offline='Đã tải '+titles.length+' chương, hình và mô phỏng';set(localStorage.offline)
 }catch{set('Tải thất bại. Kiểm tra kết nối rồi thử lại.')}}
 return <div className="card reading"><h1>Cài đặt</h1><h2>Dữ liệu học tập</h2><p>Tiến độ được lưu riêng trên trình duyệt và thiết bị này. Hãy xuất bản sao khi đổi máy hoặc trước khi xóa dữ liệu duyệt web.</p><div className="actions"><button className="primary" onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='pixellab-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}}><Download/>Xuất bản sao</button>
 <button className="outline" onClick={()=>document.getElementById('import')?.click()}><Upload/>Nhập bản sao</button><input hidden aria-label="Chọn tệp bản sao JSON" id="import" type="file" accept=".json" onChange={async e=>{const file=e.target.files?.[0];if(file)try{await restore(JSON.parse(await file.text()))}catch{alert('Bản sao không hợp lệ hoặc khác phiên bản.')};e.target.value=''}}/></div>
 <h2>Học ngoại tuyến</h2>{import.meta.env.PROD&&'serviceWorker' in navigator?<button className="soft" onClick={download}><CloudDownload/>Tải toàn bộ khóa học</button>:<p>Mở bản build qua localhost để tải khóa học.</p>}<p role="status">{msg}</p>
 <h2>Cách tính tiến độ</h2><p>Tiến độ chương là tỷ lệ chủ đề đã mở. Vòng trên trang chủ tính tỷ lệ câu đơn và bài ghép đã làm, loại trừ biến thể thay số. Ví dụ, làm 5 trong 20 câu là 25%. Đúng lần đầu lấy số câu đúng ngay lượt đầu chia cho số câu đã làm trong nhóm trên.</p><p>Sai, chưa chắc hoặc đoán sẽ được nhắc sau 1 ngày. Chuỗi đúng liên tiếp được ôn sau 3, 7, 14 rồi 30 ngày. Câu vận dụng rút còn 75% thời gian, làm tròn đến ngày gần nhất. Chưa trả lời nghĩa là chưa đủ dữ liệu.</p>
 <h3>Mức thành thạo từng chủ đề</h3><p>Cần làm ít nhất 3 câu khác nhau. Tính trung bình có trọng số của tối đa 3 lượt gần nhất mỗi câu. Đúng được 1 điểm, đúng nhưng chưa chắc được 0,6, đoán đúng được 0,25 và sai được 0. Trọng số từ mới đến cũ là 1, 1/2, 1/4 nhân với hệ số độ khó lần lượt 1, 1,25, 1,5, 1,75 từ dễ đến khó. Chia tổng điểm có trọng số cho tổng trọng số rồi nhân 100 và làm tròn. Ví dụ ba câu cùng độ khó, mỗi câu làm một lần, đúng chắc, đoán đúng và sai đạt 42%.</p></div>
}
function App(){
 useDB()
 const [compact,toggle]=useState(false),[menu,open]=useState(false)
 const [,page,sub,id]=routePath().split('/'), item=nav.find(n=>n[0]===page)
 useEffect(()=>{document.documentElement.dataset.theme=db.dark?'dark':'light';document.title=(item?.[1]||'Cài đặt')+' · PixelLab'},[db.dark,page])
 useEffect(()=>{open(false)},[routePath()])
 useEffect(()=>{function key(e:KeyboardEvent){if(e.key==='Escape')open(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();go('/tra-cuu')}}addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[])
 let content=<Home/>
 if(page==='trac-nghiem'||page==='thi-thu')content=sub?<Quiz id={id} direct={sub==='cau'}/>:page==='thi-thu'?<Exam/>:<Practice/>
 if(page==='ly-thuyet')content=<Reader ch={Number(sub)||1} id={id}/>
 if(page==='tra-cuu')content=<Lookup/>
 if(page==='loi-sai')content=<Errors/>
 if(page==='mo-phong')content=<Suspense fallback={<p>Đang mở mô phỏng…</p>}><Labs id={sub}/></Suspense>
 if(page==='cai-dat')content=<Settings/>
 return <div className={'app '+(compact?'compact ':'')+(menu?'mobileOpen':'')}>
 <a href="#main" className="skip">Đến nội dung</a>
 {menu&&<button className="scrim" aria-label="Đóng menu" onClick={()=>open(false)}/>}
 <aside className="sidebar"><a href={sitePath('/')} className="brand"><img src={sitePath('/logo.svg')} alt=""/>Pixel<span>Lab</span></a>
 <nav>{nav.map(([path,label,Icon],i)=><React.Fragment key={path}>{[0,3,6].includes(i)&&<small>{i===0?'Học tập':i===3?'Luyện tập':'Tiện ích'}</small>}<a href={sitePath('/'+path)} onClick={()=>open(false)} className={path===page?'active':''}><Icon/>{label}</a></React.Fragment>)}</nav>
 <div className="sidefoot"><a href={sitePath('/cai-dat')} className={page==='cai-dat'?'active':''}><Settings2/>Cài đặt</a></div></aside>
 <div className="workspace"><header><button className="desktop" aria-label="Thu gọn điều hướng" onClick={()=>toggle(!compact)}><PanelLeft/></button><button className="mobile" aria-label="Mở menu" onClick={()=>open(true)}><Menu/></button><span className="crumb">{item?.[1]||'Cài đặt'}</span><button className="search" aria-label="Tìm bài học, thuật ngữ... Ctrl K" onClick={()=>go('/tra-cuu')}><Search size={18}/><span>Tìm bài học, thuật ngữ...</span><kbd>Ctrl K</kbd></button><button aria-label="Đổi giao diện" onClick={()=>{db.dark=!db.dark;save()}}>{db.dark?<Sun/>:<Moon/>}</button><button className="avatar" title="Dữ liệu cá nhân" onClick={()=>go('/cai-dat')}><GraduationCap/></button></header>
 <main id="main">{warning&&<p role="alert">{warning}</p>}{content}</main>
 <nav className="bottom">{nav.slice(0,4).map(([path,label,I],i)=><a key={path} href={sitePath('/'+path)} className={path===page?'active':''}><I/>{i===2?'Mô phỏng':label}</a>)}<button onClick={()=>open(true)}><Menu/>Thêm</button></nav></div></div>
}
document.addEventListener('click',e=>{const a=(e.target as Element).closest('a');if(!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&a?.getAttribute('href')?.startsWith('/')){e.preventDefault();go(routePath(a.getAttribute('href')!))}})
if(import.meta.env.PROD&&'serviceWorker' in navigator)navigator.serviceWorker.register(sitePath('/sw.js'))
load().then(()=>{createRoot(document.getElementById('root')!).render(<App/>);requestAnimationFrame(()=>requestAnimationFrame(position))})
