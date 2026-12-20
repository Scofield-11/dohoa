import {useId} from 'react'
import {Box, Monitor, Blend, PenLine, Scan, RotateCw, Boxes, Aperture, Waypoints, CodeXml} from 'lucide-react'
const icons=[Box,Monitor,Blend,PenLine,Scan,RotateCw,Boxes,Aperture,Waypoints,CodeXml]
const hues=['#4662ed','#7953db','#da4776','#dc7a21','#128a88','#5264cd','#9155c8','#287aaa','#149267','#3658a2']
export function Badge({ch}:{ch:number}){
 const Icon=icons[ch-1],color=hues[ch-1]
 return <span className="badge" style={{color,background:color+'18'}}><Icon size={25} strokeWidth={1.9}/></span>
}
export function Hero(){
 const id=useId(), paint=(s:string)=>'url(#'+id+s+')'
 return <svg viewBox="0 0 490 270" aria-hidden className="heroArt">
 <defs>
 <pattern id={id+'dots'} width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#657cf5" opacity=".35"/></pattern>
 <linearGradient id={id+'fade'}><stop stopColor="white" stopOpacity="0"/><stop offset=".45" stopColor="white"/></linearGradient>
 <mask id={id+'mask'}><path fill={paint('fade')} d="M0 0h490v270H0z"/></mask>
 {['#5285ff #2835e5','#899dff #3d5bff','#c4e0ff #6d98ff','#b59aff #7652e0'].map((stops,i)=><linearGradient key={i} id={id+i} x2="0.65" y2="1">{stops.split(' ').map((s,j)=><stop key={s} offset={j} stopColor={s}/>)}</linearGradient>)}
 <radialGradient id={id+'sun'} cx=".3" cy=".22" r=".82"><stop stopColor="#ffe4a3"/><stop offset=".5" stopColor="#ffae54"/><stop offset="1" stopColor="#fa6850"/></radialGradient>
 <filter id={id+'shadow'} x="-100%" y="-200%" width="300%" height="500%"><feGaussianBlur stdDeviation="10"/></filter>
 </defs>
 <rect width="490" height="270" mask={paint('mask')} fill={paint('dots')}/>
 <g transform="translate(260 132)">
 <g stroke="#758ff4" strokeWidth=".8" opacity=".32">{Array.from({length:11},(_,i)=><path key={i} d={'M'+(-260+i*30)+' 147l340 -170 M'+(230-i*30)+' 150l-340 -170'}/>)}</g>
 <ellipse cy="91" rx="108" ry="19" filter={paint('shadow')} fill="#586bde" opacity=".28"/>
 <path d="M-210 42C-114 -144 140 -79 206 38M-182 -65L80 87 194 23" fill="none" stroke="#778cef" strokeDasharray="5 5"/>
 <path d="M-160 -7c4 -72 337 -50 327 45s-318 77-327-45" fill="none" stroke="#8e9bfc" strokeWidth="1.3" transform="rotate(-23)"/>
 <g transform="translate(-6 -9)">
 {['matrix(1 .52 0 1 -82 -47)','matrix(1 -.52 0 1 0 -4.36)','matrix(1 .52 -1 .52 0 -89.64)'].map((m,i)=><g key={m} transform={m} stroke="#eaf5ff" strokeLinejoin="round"><rect width="82" height="82" fill={paint(''+i)} strokeWidth="1.7"/>{[1,2,3,4].map(k=><path key={k} d={'M'+k*16.4+' 0v82M0 '+k*16.4+'h82'} opacity=".52" strokeWidth=".9"/>)}</g>)}
 </g>
 <path d="M-135 21Q9 86 184 -36" fill="none" stroke="#fff" strokeWidth="1.8"/>
 <circle cx="-119" cy="23" r="37" fill={paint('sun')}/>
 <circle cx="104" cy="-71" r="13" fill={paint('3')}/>
 <g transform="translate(99 42) rotate(-34) scale(1 .68)"><circle r="40" fill="none" stroke="#5943cd" strokeWidth="24" cy="7"/><circle r="40" fill="none" stroke={paint('3')} strokeWidth="24"/><circle r="47" fill="none" stroke="#d9cbff" strokeWidth="2"/></g>
 <path d="M-180 70C-125 95 80 106 175 -75" stroke="#5369df" strokeWidth="1.6" fill="none" strokeDasharray="4 6"/>
 {[[175,-75],[-180,70],[159,68],[-119,-75],[-51,88]].map(([x,y],i)=><g key={x} transform={'translate('+x+' '+y+')'}>{i<2?<rect width="8" height="8" x="-4" y="-4" fill="white" stroke="#4f62db" strokeWidth="2"/>:<path d="M-6 0H6M0 -6V6" stroke="#5066d9" strokeWidth="2"/>}</g>)}
 </g></svg>
}
