import {sitePath,routePath} from './paths'
import {Guide,Contents,WorkDiagram,foundation} from './Guide'
import {useEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowRight,BookOpen,ChevronLeft,ChevronRight,Check,X,Star,SlidersHorizontal,ArrowLeft,Search,Boxes,Copy,Maximize,Highlighter,NotebookPen} from 'lucide-react'
import {db,save,go,start,change,submit,article,runURL,here} from './store'
import {titles,pad,levels,type Q,type Topic} from './course'
import {topics,dict,questions,bank,originals,summary,stats,source,fold,shuffled,causes,type Run} from './data'
import {Badge} from './Art'
import {Diagram} from './Diagram'
const modes=['Theo chương','Theo chủ đề','Lần lượt toàn bộ','Ngẫu nhiên','Câu tính toán','Câu từng sai','Điểm yếu','Ôn ngắt quãng']
const params=()=>new URLSearchParams(location.search)
import {labFor as labTopic,labQuestion} from './labRoutes'
const rank=(a:Q,b:Q)=>a.level-b.level||Number(!!a.detail)-Number(!!b.detail)
const byCh=(c:number)=>originals.filter(q=>q.ch===c).sort(rank)
const byTopic=(t:string)=>originals.filter(q=>q.topic===t).sort(rank)
const btn=(s:string,fn:()=>void,cls='outline')=><button className={cls} onClick={fn}>{s}</button>
const section=(s:string,info?:string)=><div className="heading"><h1>{s}</h1>{info&&<p>{info}</p>}</div>
function Select({label,options,value,set}:{label:string,options:string[],value:string,set:(v:string)=>void}){
 return <label>{label}<select value={value} onChange={e=>set(e.target.value)}>{options.map(s=><option key={s}>{s}</option>)}</select></label>
}
function Resume({run}:{run?:Run}){
 return run?<div className="card row between resume"><div><small>{run.done?'Lượt gần nhất':'Đang làm'} · Câu {run.i+1}/{run.list.length}</small><h3>{run.title}</h3></div><a className="primary" href={sitePath(runURL(run))}>{run.done?'Xem lại':'Tiếp tục'}<ArrowRight size={17}/></a></div>:null
}
function Scope({exam=false}){
 const [mode,M]=useState(modes[Number(params().get('mode'))||0]),[lvl,L]=useState('Tất cả'),[type,T]=useState('Tất cả'),[origin,O]=useState('Tất cả'),[chs,C]=useState<number[]>([]),[ts,S]=useState<string[]>([])
 const [n,N]=useState(20),[minutes,D]=useState(30),[mix,B]=useState(true),[rand,R]=useState(true)
 const idx=modes.indexOf(mode)
 const list=originals.filter(q=>{
 if(chs.length&&!chs.includes(q.ch)||ts.length&&!ts.includes(q.topic)||lvl!=='Tất cả'&&levels[q.level]!==lvl||type!=='Tất cả'&&type!==q.kind||origin!=='Tất cả'&&origin!==q.origin)return false
 const s=stats(db,q.id)
 return idx===4?q.kind==='Điền số'||q.kind==='Điền bảng'||!!q.detail||['A','B'].includes(q.id):idx===5?s.wrong.length>0:idx===6?s.review:idx===7?s.due<=Date.now():true
 })
 return <div className="card filters"><div className="formgrid">
 {!exam&&<Select label="Cách luyện" options={modes} value={mode} set={M}/>}
 <Select label="Độ khó" options={['Tất cả',...levels]} value={lvl} set={L}/>
 <Select label="Loại câu" options={['Tất cả',...new Set(originals.map(q=>q.kind))]} value={type} set={T}/>
 <Select label="Phạm vi" options={['Tất cả','Trong slide','Giải thích bổ sung','Mở rộng']} value={origin} set={O}/></div>
 <details open={idx===1||exam}><summary>Chọn chương và chủ đề · {chs.length?chs.map(pad).join(', '):'Tất cả chương'}</summary>
 <div className="formgrid">{titles.map((t,i)=><label className="row" key={t}><input type="checkbox" checked={chs.includes(i+1)} onChange={e=>{C(e.target.checked?[...chs,i+1]:chs.filter(c=>c!==i+1));S([])}}/>{pad(i+1)}. {t}</label>)}</div>
 <details open={idx===1}><summary>Chọn nhiều chủ đề ({ts.length})</summary><div className="formgrid">{topics.filter(t=>!chs.length||chs.includes(t.ch)).map(t=><label key={t.id} className="row"><input type="checkbox" checked={ts.includes(t.id)} onChange={e=>S(e.target.checked?[...ts,t.id]:ts.filter(id=>id!==t.id))}/>{t.name}</label>)}</div></details></details>
 {exam&&<><div className="formgrid">{[['Số câu',n,N,[20,30,40,50,60]],['Số phút',minutes,D,[15,30,45,60]]].map(([s,v,fn,nums]:any)=><label key={s}>{s}<input type="number" value={v||''} onChange={e=>fn(+e.target.value)} min="1"/><div className="actions">{nums.map((a:number)=><button key={a} className="soft" onClick={()=>fn(a)}>{a}</button>)}</div></label>)}</div>
 <div className="actions"><label><input type="checkbox" checked={rand} onChange={()=>R(!rand)}/> Trộn câu</label><label><input type="checkbox" checked={mix} onChange={()=>B(!mix)}/> Trộn đáp án</label></div></>}
 {idx===7&&<p>Câu trả lời sai hoặc chưa chắc đến hạn sau một ngày. <a href={sitePath('/cai-dat')}>Xem lịch và cách tính</a></p>}
 <div className="row between"><span role="status">{list.length} câu phù hợp {exam&&n>list.length?'· Không đủ câu cho đề này':''}</span>
 <button className="primary" disabled={!list.length||exam&&(n>list.length||n<1||minutes<1||!Number.isInteger(n)||!Number.isInteger(minutes))} onClick={()=>start((exam?rand?shuffled(list):list:idx===3?shuffled(list):list.sort((a,b)=>a.ch-b.ch||rank(a,b))).slice(0,exam?n:list.length),exam?'Đề thi '+n+' câu':mode,exam?minutes:0,exam?mix:idx===3)}>Bắt đầu {exam?'thi':'luyện'}<ArrowRight size={17}/></button></div></div>
}
export function Practice(){
 return <>{section('Trắc nghiệm','Chọn chương để làm từng câu và xem lời giải ngay sau khi trả lời.')}<Resume run={db.runs[db.learn||'']}/>
 <details className="choose" open={params().has('mode')}><summary><SlidersHorizontal size={18}/> Tùy chỉnh cách luyện và bộ lọc</summary><Scope/></details>
 <div className="two">{titles.map((name,i)=>{const  qs=byCh(i+1),s=summary(db,qs),r=db.runs[db.learn||'']
 const prior=Object.values(db.runs).reverse().find(o=>!o.exam&&!o.done&&!o.parent&&o.title===name),resume=!!prior
 return <section className="card" key={name}><div className="row"><Badge ch={i+1}/><div><small>CHƯƠNG {pad(i+1)}</small><h3>{name}</h3></div></div>
 <progress value={s.percent} max="100"/><div className="row between"><span>{s.done}/{s.total} câu</span><small>{s.done?'Đúng lần đầu '+s.first:'Chưa làm'}</small></div><p className="muted">{s.wrong} câu sai · {s.unsure} chưa chắc</p>
 <div className="actions"><button className="primary" onClick={()=>resume?go(runURL(prior!)):start(qs,name)}>{resume?'Tiếp tục':s.done?'Làm lại':'Bắt đầu'}<ArrowRight size={17}/></button>{s.review>0&&btn('Ôn lại',()=>start(qs.filter(q=>stats(db,q.id).review),name+' · Ôn lại'))}</div>
 <details><summary>{topics.filter(t=>t.ch===i+1).length} chủ đề</summary>{topics.filter(t=>t.ch===i+1).map(t=><button className="wide between" key={t.id} onClick={()=>start(byTopic(t.id),t.name)}>{t.name}<span>{byTopic(t.id).length} câu</span></button>)}</details></section>})}</div></>
}
export function Exam(){
 const current=db.runs[db.exam||'']
 return <>{section('Thi thử','Bạn có thể đổi đáp án và đánh dấu câu cần xem lại. Lời giải chỉ hiện sau khi nộp bài.')}
 {current?<Resume run={current}/>:<Scope exam/>}
 <h2>Lịch sử thi</h2>{!Object.values(db.runs).some(r=>r.exam&&r.done)&&<p>Chưa có bài thi đã nộp.</p>}{Object.values(db.runs).reverse().filter(r=>r.exam&&r.done).map(r=><a key={r.id} className="card row between" href={sitePath(runURL(r)+'?ket-qua')}>{new Date(r.done!).toLocaleString('vi')} · {r.list.filter(id=>r.answers[id].ok).length}/{r.list.length} đúng<ChevronRight/></a>)}</>
}
function Note({id}:{id:string}){
 return <details id={"note-"+id} className="note"><summary><NotebookPen size={17}/> Ghi chú {db.notes[id]?'· Đã lưu':''}</summary><textarea id={"text-"+id} aria-label="Ghi chú" key={id} defaultValue={db.notes[id]} placeholder="Viết điều bạn muốn nhớ…" onChange={e=>{db.notes[id]=e.target.value;save(false)}}/></details>
}
function StarBtn({id}:{id:string}){
 return <button title="Đánh dấu" aria-label="Đánh dấu" aria-pressed={!!db.stars[id]} onClick={()=>{db.stars[id]=!db.stars[id];save()}}><Star size={22} fill={db.stars[id]?'#ffb935':'none'}/></button>
}
function Keyword({t,children,id}:{t:Topic,children:ReactNode,id:string}){
 return <a id={id} className="keyword" href={sitePath(article(t))} data-tip={t.def} onClick={e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();e.currentTarget.focus({preventScroll:true});go(routePath()+'?doc='+t.id,false,true)}}>{children}</a>
}
function Linked({text,q}:{text:string,q:Q}){
 const assoc:Record<string,string>={'xoay quanh gốc tọa độ':'rotate','điểm ảnh':'pixel','pháp tuyến':'normal','tham số quyết định':'decision','tô bóng phong':'phong','quy tắc hòa':'tie'}
 for(const id of q.links)if(dict[id])assoc[dict[id].name.toLowerCase()]=id
 const re=new RegExp('(?<![\\p{L}\\p{N}])('+Object.keys(assoc).filter(k=>dict[assoc[k]]).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^$()|[\]\\{}]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','giu')
 return <>{text.split(re).map((s,i)=>i%2?<Keyword key={i} t={dict[assoc[s.toLowerCase()]]} id={'kw'+i}>{s}</Keyword>:s)}</>
}
function Panel({t,r}:{t:Topic,r:Run}){
 const leave=()=>go(runURL(r),true)
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){if(history.state?.hops)history.back();else leave()} if(e.key==='Tab'){const links=[...document.querySelectorAll<HTMLElement>('.panel button,.panel a')],a=links[0],b=links.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();b?.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a?.focus()}}};addEventListener('keydown',close);return()=>removeEventListener('keydown',close)},[])
 return <aside key={t.id} className="panel" role="dialog" aria-modal="true" aria-label={t.name}><div className="row between"><button onClick={leave}><ArrowLeft/> Quay lại câu {r.i+1}</button>{history.state?.hops>1&&<button onClick={()=>history.back()}>Mục trước</button>}<button aria-label="Đóng" onClick={leave}><X/></button></div><small>CHƯƠNG {pad(t.ch)} · {t.en}</small><h2>{t.name}</h2><p>{t.def}</p><div className="example">{t.example}</div><Diagram topic={t.id}/><p className="muted">{source(t.ref)}</p>
 <a id="open-lesson" className="primary" href={sitePath(article(t).replace('#','?tu='+r.id+'#'))}>Mở bài giảng đầy đủ<ArrowRight size={17}/></a><h3>Cùng chương</h3>{topics.filter(x=>x.ch===t.ch&&t.id!==x.id).map(x=><button id={'neighbor-'+x.id} className="wide between" key={x.id} onClick={()=>go(runURL(r)+'?doc='+x.id,false,true)}>{x.name}<ChevronRight size={17}/></button>)}</aside>
}
const letter=(n:number)=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[n]
function Clock({end}:{end:number}){
 const [now,tick]=useState(Date.now())
 useEffect(()=>{const id=setInterval(()=>tick(Date.now()),500);return()=>clearInterval(id)},[])
 const secs=Math.max(0,Math.ceil((end-now)/1000))
 return <strong>{pad(Math.floor(secs/60))}:{pad(secs%60)}</strong>
}
function Results({r}:{r:Run}){
 const ok=r.list.filter(id=>r.answers[id].ok).length
 return <div className="card">{section('Kết quả · '+ok+'/'+r.list.length+' câu đúng',r.list.filter(id=>!r.answers[id].values.length).length+' câu bỏ trống')}<div className="actions">{btn('Làm lại',()=>start(r.list.map(id=>questions[id]),r.title),'primary')}<a href={sitePath(r.exam?'/thi-thu':'/trac-nghiem')}>Về danh sách</a></div>
 <h2>Phân tích chủ đề</h2><p>{[...causes,'Chưa phân loại'].map(s=>[s,r.list.filter(id=>!r.answers[id].ok&&(db.causes[id]||'Chưa phân loại')===s).length]).filter(a=>a[1]).map(a=>a.join(' · ')).join(' / ')}</p>{[...new Set(r.list.map(id=>questions[id].topic))].map(id=>{const ids=r.list.filter(x=>questions[x].topic===id);return <div className="result" key={id}><a href={sitePath(article(dict[id]))}>{dict[id].name}</a> · {ids.filter(x=>r.answers[x].ok).length}/{ids.length} đúng<div className="actions">{ids.map(x=><button key={x} className={r.answers[x].ok?'good':'bad'} onClick={()=>{r.i=r.list.indexOf(x);save();go(runURL(r))}}>Câu {r.list.indexOf(x)+1} · {r.answers[x].ok?'Đúng':db.causes[x]||'Xem lại'}</button>)}</div></div>})}</div>
}
export function Quiz({id,direct}:{id:string,direct:boolean}){
 const r=db.runs[id],q=r&&(db.attempts.find(h=>h.run===r.id&&h.qid===r.list[r.i])?.q||questions[r.list[r.i]]),panel=dict[params().get('doc')||''],result=params().has('ket-qua')
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(direct&&Object.hasOwn(questions,id))start([questions[id]],dict[questions[id].topic].name)},[direct,id])
 useEffect(()=>{function key(e:KeyboardEvent){
 if(panel||result||!q||e.repeat||e.ctrlKey||e.altKey||e.metaKey||(e.target as Element).matches('input,textarea,select'))return
 if(/^[1-5a-e]$/i.test(e.key)){const i=Number(e.key)-1;document.getElementById('opt'+(isNaN(i)?'abcde'.indexOf(e.key.toLowerCase()):i))?.click()}
 }addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[panel,result,q])
 if(direct)return Object.hasOwn(questions,id)?null:<p>Không tìm thấy câu hỏi.</p>
 if(!Object.hasOwn(db.runs,id)||!r||!q)return <a href={sitePath('/trac-nghiem')}>Không tìm thấy lượt trên thiết bị này. Mở trắc nghiệm</a>
 if(result&&(!r.exam||r.done))return <Results r={r}/>
const a=r.answers[q.id],t=dict[q.topic],order=r.orders[q.id],locked=!!a.at,multi=q.key.length>1,sorting=q.kind==='Sắp xếp',idx=r.i
 const mark=(values:string[],check=false)=>{if(locked)return;change(r,q,{values},check);if(check&&!r.exam)requestAnimationFrame(()=>{const el=ref.current;if(el&&el.getBoundingClientRect().top>innerHeight-170)el.scrollIntoView({block:'start'})})}
 const move=(n:number)=>{r.i=n;delete r.scroll;history.replaceState({},'');save();window.scrollTo(0,0);requestAnimationFrame(()=>document.querySelector<HTMLElement>('.quiz h2')?.focus({preventScroll:true}))}
 const choices=order.map((k,i)=>({k,i,...q.options[+k]}))
 const family=q.id.replace(/-v\d+$/,'')
const variants=bank.filter(x=>x.variant&&x.topic===q.topic&&x.id!==q.id&&(x.id.startsWith(family+'-v')||!q.detail&&(q.kind!=='Điền số'||q.id==='boundary')))
 const similar=variants.length?variants:originals.filter(x=>x.topic===q.topic&&x.id!==q.id&&(!q.detail||x.detail))
const back=r.parent&&db.runs[r.parent]
 return <div className={'quiz '+(panel?'withpanel':'')} key={q.id}>
 <div className="row between"><a href={sitePath(r.exam?'/thi-thu':'/trac-nghiem')}><ChevronLeft size={17}/>{!locked&&!r.exam?titles[q.ch-1]:r.title}</a>{back&&<a href={sitePath(runURL(back))}>Về câu gốc</a>}{r.exam&&!r.done&&<Clock end={r.end!}/>}</div>
 <details id="numbers" className="numbers"><summary>Câu {idx+1} / {r.list.length} · Bảng câu hỏi</summary><div className="actions">{r.list.map((id,i)=><button key={id} className={idx===i?'primary':r.answers[id].at?r.answers[id].ok?'good':'bad':r.answers[id].values.length?'soft':'outline'} onClick={()=>move(i)}>{i+1}{r.answers[id].flag?' ★':''}</button>)}</div></details>
 <progress value={idx+1} max={r.list.length}/>
 <article className="card"><div className="row between"><small>CHƯƠNG {pad(t.ch)} · {q.kind} · {levels[q.level]}</small>{r.exam?<button aria-label="Gắn cờ" onClick={()=>change(r,q,{flag:!a.flag})}><Star fill={a.flag?'orange':'none'}/></button>:<StarBtn id={q.id}/>}</div>
 <h2 tabIndex={-1}>{q.prompt.split(/(SAI|KHÔNG)/).map((s,i)=>i%2?<mark key={i}>{s}</mark>:s)}</h2>
 <p className="muted">{sorting?'Chọn từng bước theo thứ tự thực hiện. Bấm lại để bỏ một bước.':q.fields?'Điền đầy đủ các ô. Mỗi ô nhận một số.':multi?'Chọn đúng '+q.key.length+' phương án rồi kiểm tra.':order.length?'Chọn một đáp án · Phím A–'+letter(order.length-1)+' hoặc 1–'+order.length:'Nhập số, chấp nhận dấu phẩy hoặc dấu chấm.'}</p>
 {choices.map(({k,i,value})=>{const hit=a.values.includes(k),right=sorting?a.values.indexOf(k)===+k:q.key.includes(k)
 return <button key={k} id={'opt'+i} disabled={locked} aria-pressed={hit} className={'option '+(locked&&right?'good':hit?locked?'bad':'selected':'')} onClick={()=>mark(multi?hit?a.values.filter(v=>v!==k):[...a.values,k]:[k],!multi)}><b>{letter(i)}</b><span>{value}</span>{hit&&<small>{sorting?'Bước '+(a.values.indexOf(k)+1):'Đã chọn'}</small>}{locked&&right&&<span><Check size={17}/> Đúng</span>}{locked&&hit&&!right&&<span><X size={17}/> Sai</span>}</button>})}
 {q.fields&&<div className="formgrid">{q.fields.map((field,j)=><label key={field}>{field}<input inputMode="decimal" disabled={locked} value={a.values[j]||''} onChange={e=>mark(q.fields!.map((_,h)=>j===h?e.target.value:a.values[h]||''))}/></label>)}</div>}
 {!order.length&&!q.fields&&<input inputMode="decimal" placeholder="Nhập kết quả" aria-label="Kết quả" disabled={locked} value={a.values[0]||''} onKeyDown={e=>{if(e.key==='Enter'&&a.values[0]?.trim())mark(a.values,true)}} onChange={e=>mark([e.target.value])}/>}
 {!r.exam&&!locked&&(multi||!order.length)&&<button className="primary" disabled={q.fields?q.fields.some((_,j)=>!a.values[j]?.trim()):multi?a.values.length!==q.key.length:!a.values[0]?.trim()} onClick={()=>mark(a.values,true)}>Kiểm tra</button>}
 <div ref={ref} role="status">{locked&&<div className={'feedback '+(a.ok?'good':'bad')}>{a.ok?<Check/>:<X/>}{a.ok?'Chính xác!':a.values.length?'Chưa đúng.':'Bỏ trống.'} Đáp án đúng là {sorting?q.key.map(k=>letter(order.indexOf(k))).join(' → '):q.fields?q.key.join(' · '):order.length?choices.filter(o=>q.key.includes(o.k)).map(o=>letter(o.i)).join(', '):q.key[0]}.</div>}</div>
 {locked&&<div className="explanation"><h3>Lời giải chi tiết</h3>{q.detail&&<p>Áp dụng <Keyword t={dict[q.detail.first]} id="first-step">{dict[q.detail.first].name}</Keyword> để tìm dữ liệu đầu vào, sau đó dùng <Keyword t={t} id="last-step">{t.name}</Keyword>.</p>}
 {q.detail?<ol>{q.explain.split('\n').map((s,i)=><li key={i}>{s}</li>)}</ol>:<p><Linked text={q.explain.split('\n')[0]} q={q}/></p>}
 <WorkDiagram q={q}/>
 {(!q.detail||q.method?.startsWith('raster.'))&&(q.params||!q.method)&&<Diagram topic={t.id} p={q.params}/>}
 {(sorting?[...choices].sort((a,b)=>+a.k-Number(b.k)):choices).map(({k,i,value,why})=><p key={k}><b className={q.key.includes(k)&&!sorting?'yes':''}>{letter(i)}. {value}</b> — {why}</p>)}
 <div className="example">Ghi nhớ về <Keyword t={t} id="main-key">{t.name}</Keyword><p>{t.def}</p></div>
 <small>{q.origin} · {source(t.ref)}{q.detail&&q.detail.first!==t.id&&" · "+source(dict[q.detail.first].ref)}</small>
 <details id="more-help"><summary>Tôi vẫn chưa hiểu</summary>{q.detail&&<p>{dict[q.detail.first].example}</p>}<p>{q.id.endsWith('-case')?'Hãy so với trường hợp gần nhất. '+q.options.find((_,i)=>!q.key.includes(String(i)))!.why+' Trong bài này, dấu hiệu quyết định là '+t.def:t.example}</p>{topics.find(o=>o.ch===t.ch&&o!==t)&&<a href={sitePath(article(t).replace('#','?tu='+r.id+'#'))}>Đọc trong ngữ cảnh chương {pad(t.ch)}</a>}</details>
 <div className="actions"><a id="go-lesson" className="soft" href={sitePath(article(t).replace('#','?tu='+r.id+'#'))}><BookOpen size={18}/>Xem bài giảng đầy đủ</a>{!r.exam&&btn('Làm lại',()=>start([questions[q.id]],t.name,0,false,r.id))}{labQuestion(q)&&<a id="lab-link" className="soft" href={sitePath('/mo-phong/'+labQuestion(q)+'?tu='+r.id+'&q='+q.id)}><Boxes size={18}/>Mở mô phỏng</a>}{similar.length>0&&btn('Làm câu tương tự',()=>start([shuffled(similar)[0]],'Luyện thêm',0,false,r.id))}</div>
 </div>}
 {!r.exam&&<><div className="actions confidence" >{['Chắc chắn','Chưa chắc','Mình đang đoán'].map(s=><button key={s} className={a.confidence===s?'selected':''} aria-pressed={s===a.confidence} onClick={()=>change(r,q,{confidence:s})}>{s}</button>)}</div><Note id={q.id}/></>}
 </article><div className="actions between controls"><button className="outline" disabled={!idx} onClick={()=>move(idx-1)}><ChevronLeft size={17}/>Câu trước</button>
 {r.exam&&!r.done&&btn('Nộp bài',()=>{if(confirm('Nộp bài và kết thúc lượt thi?'))submit(r)},'primary')}
 {idx<r.list.length-1?<button className="primary" onClick={()=>move(idx+1)}>Câu tiếp theo<ChevronRight size={17}/></button>:(!r.exam||r.done)&&btn('Tổng kết',()=>{r.done??=Date.now();save();go(runURL(r)+'?ket-qua')},'primary')}</div>
 {panel&&locked&&<Panel t={panel} r={r}/>}</div>
}
export function Reader({ch,id}:{ch:number,id?:string}){
 const [full,F]=useState(false) ,[hide,H]=useState(()=>innerWidth<=760),[zoom,Z]=useState(false)
 const list=topics.filter(t=>t.ch===ch),t=dict[id||'']||list[0],r=db.runs[params().get('tu')||'']
 useEffect(()=>{Z(false);if(t){db.read[t.id]=Date.now();db.last=t.id;save(false)}},[t])
 if(!t)return <a href={sitePath('/ly-thuyet/01')}>Mở chương 01</a>
 const qs=byTopic(t.id),related=originals.filter(q=>q.detail?.first===t.id&&q.topic!==t.id),s=summary(db,qs),prev=topics[topics.indexOf(t)-1],next=topics[topics.indexOf(t)+1]
 const img=['system','graphics','crt','rgb','cmyk','perception','laser','output','raster'].includes(t.id)?'devices':['dimension','application','perspective','fov','vanish','camera','lambert','render','frustum','light','ray'].includes(t.id)?'room':''
 const alt=img==='room'?'Nhìn dọc các hàng gạch và so kích thước biểu kiến của khối hộp ở gần và xa.':'Đối chiếu hình trên màn hình phát sáng với mực màu phản xạ ánh sáng trên giấy.'
 const back=r?<a className="primary" href={sitePath(runURL(r))}><ArrowLeft size={16}/>Quay lại câu {r.i+1}</a>:null
 return <div className={full?'fullscreen':''}><div className="actions toolbar">{back}<button className="outline" onClick={()=>H(!hide)}>Mục lục</button><a className="outline" href={sitePath('/tra-cuu')}><Search size={17}/>Tìm</a>
 <button title="Giảm cỡ chữ" onClick={()=>{db.size=Math.max(16,db.size-1);save()}}>A−</button><button title="Tăng cỡ chữ" onClick={()=>{db.size=Math.min(28,db.size+1);save()}}>A+</button>
 <button title="Giãn dòng" onClick={()=>{db.leading=db.leading===1.8?2.2:1.8;save()}}>Giãn dòng</button><button title="Đọc toàn màn hình" onClick={()=>F(!full)}><Maximize size={18}/></button>
 <button title="Sao chép liên kết" onClick={async e=>{const b=e.currentTarget,url=location.origin+sitePath(article(t)).split('#')[0]+(location.hash||'#'+t.id);try{await navigator.clipboard.writeText(url);b.title='Đã sao chép'}catch{prompt('Sao chép liên kết bài học',url)}}}><Copy size={18}/></button></div>
 <div className={'reader '+(hide?'hiddenTree':'')}>
 {!hide&&<nav className="tree card">{titles.map((name,i)=><details key={name} open={ch===i+1}><summary>{pad(i+1)}. {name}</summary>{topics.filter(x=>x.ch===i+1).map(x=><a href={sitePath(article(x))} className={x===t?'active':''} key={x.id}>{x.name}{db.read[x.id]?' ✓':''}</a>)}</details>)}</nav>}
 <article data-topic={t.id} className="card reading" key={t.id} style={{fontSize:db.size,lineHeight:db.leading}}>
 <div id={t.id} className="row between"><small>CHƯƠNG {pad(ch)} · {titles[ch-1]}</small><div className="row"><button title="Tô sáng định nghĩa" aria-pressed={!!db.highlights[t.id]} onClick={()=>{db.highlights[t.id]=!db.highlights[t.id];save()}}><Highlighter size={18}/></button><StarBtn id={'topic-'+t.id}/></div></div>
 <h1>{t.name}</h1><small>{t.en}</small>
 <h3>Thử suy nghĩ</h3><p>{t.ask}</p><h3>Nguyên lý</h3>
 <p className={db.highlights[t.id]?'highlight':''}>{t.def}</p>
 <div id="vi-du" className="example"><strong>Ví dụ</strong><p>{t.example}</p></div>
 <Diagram topic={t.id}/>
 {img&&<figure><button aria-label="Phóng to hình" onClick={()=>Z(true)}><img className="scene" src={sitePath('/'+img+'.png')} alt={alt}/></button><figcaption>{alt} Minh họa AI.</figcaption></figure>}
 {zoom&&<button className="zoom" aria-label="Đóng hình" onClick={()=>Z(false)}><img src={sitePath('/'+img+'.png')} alt={alt}/></button>}
 {labTopic(t.id)&&<a className="soft" href={sitePath('/mo-phong/'+t.id+(r?'?tu='+r.id:''))}><Boxes size={18}/>Khám phá mô phỏng chương {pad(ch)}</a>}
 <p><small>{t.id==='shear'?'Mở rộng':'Trong slide'} · {source(t.ref)}</small></p><Note id={'topic-'+t.id}/>
 <Guide t={t} qs={qs}/><h3 id="luyen">Tự kiểm tra</h3><p>{s.total} câu liên quan · {s.done} đã làm · {s.right} đúng lần đầu · {s.review} cần ôn</p>
 <div className="actions">{btn('Luyện mục này',()=>start(qs,t.name),'primary')}{s.wrong>0&&btn('Ôn câu sai',()=>start(qs.filter(q=>stats(db,q.id).wrong.length),t.name))}{back}</div>
 {related.length>0&&<details id="ung-dung"><summary>{related.length} bài sử dụng kiến thức này ở bước đầu</summary>{related.map(q=><button key={q.id} className="related" onClick={()=>start([q],'Vận dụng · '+t.name)}>{q.prompt}</button>)}</details>}
 <details id="lien-quan"><summary>Chọn câu liên quan</summary>{qs.map(q=><button className="related" key={q.id} onClick={()=>start([q],t.name)}>{q.prompt}</button>)}</details>
 <div className="actions between controls">{prev&&<a href={sitePath(article(prev))}>← {prev.name}</a>}{next&&<a href={sitePath(article(next))}>{next.name} →</a>}</div>
 </article><Contents t={t} qs={qs}/></div></div>
}
export function Lookup(){
 const [query,Q]=useState(params().get('q')||'')
 const term=fold(query.trim())
 const list=topics.filter(t=>!term||fold([t.name,t.en,t.def,t.example,t.ask,t.id,...foundation(t),...byTopic(t.id).flatMap(q=>[q.prompt,q.explain])].join(' ')).includes(term))
 return <>{section('Tra cứu')}<input className="lookup" aria-label="Tìm kiếm" autoFocus value={query} onChange={e=>Q(e.target.value)} placeholder="Từ khóa, hàm OpenGL, thuật toán…"/><p>{list.length} chủ đề</p>
 {list.map(t=><div key={t.id} className="card result"><small>CHƯƠNG {pad(t.ch)} · {t.en}</small><h3><a href={sitePath(article(t))}>{t.name}</a></h3><p>{t.def}</p><div className="actions"><a href={sitePath(article(t).split('#')[0]+'#vi-du')}>Đọc ví dụ</a>{btn('Luyện '+byTopic(t.id).length+' câu',()=>start(byTopic(t.id),t.name),'soft')}</div></div>)}</>
}
export function Errors(){
 const [group,G]=useState(params().has('star')?'Đã đánh dấu':'Từng sai'),[cause,C]=useState('Tất cả')
 const list=bank.filter(q=>{const s=stats(db,q.id);return (cause==='Tất cả'||(db.causes[q.id]||'Chưa phân loại')===cause)&&(group==='Đã đánh dấu'?db.stars[q.id]:group==='Đã khắc phục'?s.wrong.length&&!s.review:group==='Cần ôn'?s.review:group==='Lịch ôn'?s.last:s.wrong.length)})
 return <>{section('Sổ tay lỗi sai')}<div className="actions">
 <Select label="Danh sách" options={['Từng sai','Cần ôn','Đã khắc phục','Đã đánh dấu','Lịch ôn']} value={group} set={G}/>
 <Select label="Nguyên nhân" options={['Tất cả',...causes]} value={cause} set={C}/>{!!list.length&&btn('Luyện lại '+list.length+' câu',()=>start(list,group),'primary')}</div>
 {group==='Đã đánh dấu'&&topics.filter(t=>db.stars['topic-'+t.id]).map(t=><p key={t.id}><a href={sitePath(article(t))}>{t.name}</a></p>)}
 {!list.length&&<div className="card empty"><h2>Chưa có câu trong nhóm này</h2><a href={sitePath('/trac-nghiem')}>Mở trắc nghiệm →</a></div>}
 {list.map(q=>{const s=stats(db,q.id),h=s.wrong.at(-1)||s.history.at(-1),t=dict[q.topic]
 return <section key={q.id} className="card result"><div className="row between"><a href={sitePath(article(t))}>{t.name}</a><StarBtn id={q.id}/></div><h3>{q.prompt}</h3>
{h&&<><p>{new Date(h.answer.at!).toLocaleString('vi')} · Sai {s.wrong.length} lần · {s.review?s.unsure?'Chưa chắc':'Cần ôn':s.wrong.length?'Đã khắc phục':'Đã đúng'}</p>
 <p>Lượt {h.answer.ok?'gần nhất':'sai gần nhất'} chọn {h.answer.values.map(v=>h.q.options[+v]?.value||v).join(', ')||'bỏ trống'}. Đáp án đúng là {h.q.key.map(v=>h.q.options[+v]?.value||v).join(', ')}.</p>
 <p>{h.q.explain}</p><small>{source(t.ref)} · Ôn ngày {new Date(s.due).toLocaleDateString('vi')}</small>
 <Select label="Nguyên nhân tự đánh giá" options={['Chưa phân loại',...causes]} value={db.causes[q.id]||'Chưa phân loại'} set={c=>{if(c==='Chưa phân loại')delete db.causes[q.id];else db.causes[q.id]=c;save()}}/>
<a href={sitePath(runURL(db.runs[h.run]))} onClick={()=>{const r=db.runs[h.run];r.i=r.list.indexOf(q.id);save()}}>Xem lời giải đầy đủ</a></>}
 <Note id={q.id}/></section>})}</>
}
