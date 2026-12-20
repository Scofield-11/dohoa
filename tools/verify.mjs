import assert from 'node:assert/strict'
import {clip,line,midpoint,outcode} from '../src/math.ts'
const {hypot,sqrt,round,min,max,abs,floor,ceil}=Math
// Mốc tự giải cho mỗi đầu vào. Kiểm tra riêng phần diễn giải trước khi đối chiếu phép thứ hai.
const space=[[4-1,1-2,5+1],[2*3,-3,1],[3-2,4-1,2+3],[1-2,6,1+9],[2,-3,4],[2-4,2,8-5],[4,2+2,3],[1-2+8,-2,4],[3+5/2,1,2+5/2],[-1,3,7]]
const reference={
 display:[[640,480],[799+1,599+1],[1280,360*2],[3*300,2*300],[321*3,240],[831-30,653-50],[1024,768-24]],
 color:[[.8,.4,.2],[.8,.8/2,.75*.8],[.2,.8,.5],[.5,.3,.3],[51/255,153/255,204/255],[3/4,2/4,1/4],[.4,.8,.2],[.25,0,.75],[.5-.2,.5+.1,.5-.1]],
 raster:[[12*.75,4*.75],[3,10-2],[7-3,-2-5],[-5,12],[0,-6],[-18/3,-9],[24/3,12/3],[-8,0],[6,-sqrt(25*.64)],[-7,2],[-6,-6]],
 window:[[1,9],[8+3,2-2],[4-5,4-4],[5+5,4+4],[8/2,9],[-1,5],[7,4-3],[3*3,2*3],[8,3]],
 plane:[[2+3,4-1],[-5,3],[1+6,2+9],[-2-1,4+1],[6,-4],[-2-2,7],[3+2,1+2],[1-6,-3],[4,-3],[3,8]],
 space,view:space,shade:[[10*.6*.5,1,2],[0,4*.25,0],[8/4,3,4/4],[5*.8,2,1],[5,2,1],[1,0,3],[4+3,1,0]],
 curve:[[6-1,4/2],[6,4],[4,4-6],[2,8-2],[2*3/2,3],[-4/2,1],[7,3],[4,8],[10/2,10-7]],
 gl:[[2+1,2+2],[1+1,2],[1-2,2+1],[1+2,2],[1-1,2-1],[-2,1+1]]
}
function expected(unit,t,x,y,z){
 const v=[x,y,z],N=hypot(...v),a=x*y,d=x+y+z
 const mat=(...m)=>m.map(r=>r.reduce((s,c,i)=>s+c*v[i],0))
 switch(unit){
 case 'display':{
 const stride=x*3,groups=(n)=>floor((n+15)/16),k=groups(x)*groups(y)
 return {buffer:[y*(stride+(4-stride%4)%4)],palette:[(x+x%2)*y/2+16*3],access:[2*a-2],banked:[(a-1)>>16,(a-1)&65535],controller:[a*4*60],memory:[floor((a*2+1023)/1024)],gpu:[k,256*k-a]}[t]}
 case 'color':{
 const c=v.map(i=>1-i),g=min(...c),V=1-g
 return {yiq:mat([.299,.587,.114]),chroma:mat([-.147,-.289,.436]),hsv:[(V-min(...v))/V,V],cmyk:[g,c[1]-g],fade:v.map(i=>i+(1-i)/5),rgb:v.map((i,k)=>round(i*(k===1?63:31))),dither:v.map((i,k)=>+(i>[.3,.55,.45][k])),diffusion:v.map(i=>i>=.5?i-1:i)}[t]}
 case 'raster':{
 const trace=line([0,0],[x,y]),m=trace.length-1,steps=trace.filter(r=>r.step==='Đi chéo').length
 const lit=trace.filter((_,i)=>'11010'[i%5]==='1').length
 return {dda:[x/m,y/m],decision:[trace[0].d,steps],update:[trace[1].d,trace[2].d],midpoint:[midpoint([0,0],[x,y])[1].value],bresenham:[trace[3].x,trace[3].y],dash:[lit,m+1-lit],stroke:[trace.length*3],tie:[trace.slice(0,-1).filter(p=>!p.d).length],line:[max(...trace.map(p=>abs(x*p.y-y*p.x)/m))],polyline:[m+line([x,y],[0,5]).length]}[t]}
 case 'window':{
 const [u,w]=clip([x,y],[5,4]).at(-1).a,len=hypot(u-x,w-y),h=min(6,max(y,4))-max(2,min(y,4)),b=min(8,max(x,5))-max(2,min(x,5)),test=k=>k>=min(y,4)&&k<max(y,4)
 const g=5+(x-5)*3/(5-x)
 return {code:[outcode(x,y),outcode(x,y)|outcode(5,4)],intersection:[len/hypot(5-x,4-y)],clipping:[len],polygon:x>=2?[1,4]:[2,4+(y-4)*3/(5-x)],scan:[[2,3,4,5,6].filter(test).length],region:[b*h],crossing:[[3,5].filter(k=>test(k)&&5+(x-5)*(k-4)/(y-4)>0).length],polymeet:[2*b+2*h]}[t]}
 case 'plane':return {matrix:mat([2,-1],[1,3]),affine:[2*x+3-y,2*y+1+x],translate:[4-(x+y)/2,4-(x+y)/2],pivot:[1+(y+2),-2-(x-1)],'line-reflect':[y-2,x+2],scale:[x-(3-x),y+2*(2-y)],directional:mat([.8,.4],[.4,.2]),shear:[x-(y+2*x),y+2*x],triangle:[1*3+4*y+2*x-2*4-3*x-y],'inverse-matrix':mat([.2,.4],[.4,-.2])}[t]
 case 'space':{
 const total=x+y+z,f=2*(1-total/3),l=(3*y+4*z)/5
 return {dot:[2*x-y+z*3,N*N],cross:mat([0,-1,-2],[1,0,1],[2,-1,0]),direction:v.map(i=>i/N),rotate3:[-y,z,-x],axis:mat([0,0,1],[1,0,0],[0,1,0]),mirror3:v.map(i=>i+f),shear3:mat([1,0,1],[-2,1,0],[0,0,1]),align:[l,x*x+((4*y-3*z)/5)**2],scale3:[abs((-2*x)*(3*y)*(.5*z))],move3:[1-x,2-y,3-z]}[t]}
 case 'view':{
 const c=(4-x)+2*(5-y)-(6-z)
 return {perspective:[x/(z/2),y/(z/2)],divide:[(12-z)/12,12*x/(12-z)],'center-project':[1+3/z*(x-1),2+3/z*(y-2)],oblique:mat([1,0,.5],[0,1,-1]),ortho:[x-(x+y)/2,y-(x+y)/2,z],iso:mat([1/sqrt(2),-1/sqrt(2)],[1/sqrt(6),1/sqrt(6),-2/sqrt(6)]),camera:[y-3,z-1,x-2],frustum:[[z+x,z-x,z+y,z-y,z-2,8-z].filter(i=>i<0).length],cull:[c,+(c<0)],lambert:[8*.5*(z/N)]}[t]}
 case 'shade':return {flat:[d*4],gouraud:[d+(8-d)/4],ambient:[d+y,y],attenuate:[(d-y)/4+y],phong:[(z/2)/(d-z/2)],lambert:[d-x],rasterize:[(3*d+2)/4],zbuffer:[d,1]}[t]
 case 'curve':{
 const f=t=>(1-t)*t*2*x+t*t*y
 return {quadratic:[1,f(.25)],'bezier-tangent':[(f(1)-f(.5))/2],linear:[x/4,x+(y-x)/4],bez3:[x*2/3,y+2*(x-y)/3],hermite:[x,y-x],hull:[abs((2*y-4*x)/2)],tess:[abs(f(.5)-y/2)],voronoi:[(16+y*y-4-x*x)/4],patch:[f(.5)*.75]}[t]}
 case 'gl':return {viewport:[110+20*x,70+10*y],projection:[x/4,y/4-.5],glpersp:[x*.0625,y*.125],glmouse:[50+5*x,59-4*y],pick:[abs(2*x),abs(2*y),+(2*x>=-3&&2*x<=3&&2*y>=-4&&2*y<=4)],multiply:mat([1,2],[-1,1]),glcolor:[.5+x*.1,.5+y*.1]}[t]
 }
}
export function verify(bank){
 const groups={},ids=new Set(),compare=(a,b,id,e=1e-8)=>assert(a&&a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&abs(v-b[i])<e),id+' '+a+' vs '+b)
 for(const q of bank){
 if(!q.options.length){assert(q.key.every(k=>k.trim()&&Number.isFinite(+k)),q.id);assert.equal(q.key.length,q.fields?.length||1,q.id)}
 if(!q.detail)continue
 const [unit,first,last]=q.method.split('.'),g=groups[unit]??=new Set()
 assert(!ids.has(q.method));ids.add(q.method)
 g.add(first)
 assert.equal(last,q.topic)
 const v=reference[unit][[...g].indexOf(first)]
 compare(q.detail.values,v,q.id)
 const result=expected(unit,last,...q.detail.values)
 compare(q.detail.result,result,q.id,.000050001)
 const val=q.options.length?q.options[+q.key[0]].value.slice(1,-1).split(' / ').map(Number):q.key.map(Number)
 compare(val,result,q.id,.000050001)
 assert.equal(q.detail.labels.length,result.length,q.id)
 }
 return ids.size
}
