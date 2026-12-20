import assert from 'node:assert/strict'
import {line,midpoint,dda,transform,outcode} from '../src/math.ts'

// Reconstruct the expected answer from each family's independent invariant.
export function verifyNumbers(bank){
 const verified=new Set()
 for(const q of bank){
 if(q.detail||q.options.length)continue
 const i=+(q.id.match(/-v(\d+)$/)?.[1]||0),id=q.id.replace(/-v\d+$/,'')
 const a=2+i,b=a+1,c=a+2,d=a+3,j=a-1
 const trace=q.params?.length===4?[q.params.slice(0,2),q.params.slice(2)]:[[0,0],[0,0]]
 const p=line(...trace),r=dda(...trace),m=midpoint(...trace)
 const z=q.params?.length===3?q.params.map(v=>v/100):[]
 const v={
 'sample-count':(160*a)*(120*b),packed:(100*a)*(100*b)*24/8,'double-depth':(100*a*100)*(4+4+2),address:2**a,lut:a*16*24/8,hz:b/(1/(30*a)),fields:c*(10*a)/2,
 colors:(2**a)**3,cyan:255*(1-15*a/255),black:100*(1-Math.max(a,b,j)/20),sat:(1-Math.min(200,10*a,180)/200)*100,blend:.75*d+.25*(d+160),binary:a/16*4*4,area:(Math.PI*a*a)/Math.PI,
 param:a/4+(a+12)*.75,open:c-1,'dda-steps':r.length-1,'dda-point':r[5]?.point[1],dstart:p[0].d,dnext:p[1]?.d,steep:p.length,'mid-test':m[0].value,reflect:Math.sqrt((5*a)**2-(3*a)**2),
 'circle-init':1+(q.params?.[0]-.5)**2-q.params?.[0]**2,'ellipse-boundary':q.params?.[0]**2*q.params?.[1],'arc-angle':(b-(360-a)+360)%360,
 'cross-x':.75*a+.25*(a+12),span:Array.from({length:d+4},(_,k)=>k).filter(x=>x>=1&&x<a||x>=d).length,'byte-rows':Math.ceil(13/8)*c,'fill-size':(a+1)*(a+2),
 row:[a,-2,1].reduce((s,v,h)=>s+v*[3,j,4][h],0),'divide-w':a*3/3,inverse:3-b,quarter:transform([4,c],[0,0],90)[2][0],center:3*c-2*a,'rotation-center':transform([a+3,7],[0,0],90,false,[a,2])[2][0],skew:3+j*(-2),
 norm:Math.hypot(3*a,0,4*a),dot:[a,-1,2].reduce((s,v,h)=>s+v*[3,d,-2][h],0),'cross-z':a*b-1*2,volume:Math.abs(-2*d*1*3),plane:4-(a-4),persp:(4*a/4)*3,'view-height':2*c*Math.tan(Math.PI/4),depth:Math.min(1,...z),diffuse:4*a*.5*Math.cos(Math.PI/3),intensity:.7*a+.3*(a+20),
 'quadratic-mid':(a+a)/2,tangent:3*c-3*2,net:(a+1)*(3+1),tess:(a-1)*(c-1)*2,bisector:j+(d-j)/2,vertices:Math.floor((a*3+2)/3),glorder:3*2+a,window:c+300+.5*300,record:a+1+2,
 boundary:p[1]?.y,light72:+(9*.35*5/Math.sqrt(39)).toFixed(3),derive37:3*(.75**2*2+2*.75*.25*4-.25**2*6),project31:11+11/(11-9)*(5-11),scale26:1+(1-3),
 'table-update':p.slice(0,3).map(e=>e.d),'table-dda':r.slice(1,4).map(e=>e.point[1]),'table-code':[[0,7],[8,6],[10,1]].map(v=>outcode(...v)),
 'table-z':z.map((_,h)=>Math.min(1,...z.slice(0,h+1))),'table-triangle':[[3,1],[1,3],[3,3]].map(v=>transform(v,[0,0],90,false,[2,2])[2][0]),
 'table-stretch':[0,1,0].map((x,k)=>x+[0,1,1][k]/2),'table-cmy':[.15,.4,1].map(x=>1-x)
 }[id]
 const expected=[v].flat()
 assert(expected.length===q.key.length&&expected.every((x,h)=>Number.isFinite(x)&&Math.abs(x-Number(q.key[h]))<1e-7),q.id+' '+expected+' / '+q.key)
 verified.add(q.id)
 }
 return verified
}
