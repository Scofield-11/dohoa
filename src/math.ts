export type Point=[number,number]
export function line([x,y]:Point,[u,v]:Point,diag=true){
 const dx=Math.abs(u-x),dy=Math.abs(v-y),m=Math.max(dx,dy),n=Math.min(dx,dy),sx=Math.sign(u-x),sy=Math.sign(v-y)
 let d=m-2*n
 return Array.from({length:m+1},(_,i)=>{
   const cross=d<0 || (diag&&d===0)
   const row={x,y,d,step:i===m?'Dừng':cross?'Đi chéo':dx>=dy?'Ngang':'Dọc'}
   if(dx>=dy||cross)x+=sx
   if(dx<dy||cross)y+=sy
   d+=2*((cross?m:0)-n)
   return row
 })
}

/** Giải trực tiếp trên trục chính i và quãng đã đi trên trục phụ j.
 * Không dùng trạng thái d của Bresenham. */
export function midpoint([x,y]:Point,[u,v]:Point,diag=true){
 const dx=Math.abs(u-x),dy=Math.abs(v-y),m=Math.max(dx,dy),n=Math.min(dx,dy)
 let j=0
 return Array.from({length:m+1},(_,i)=>{
 const value=2*n*(i+1)-m*(2*j+1)
 const point:Point=[x+Math.sign(u-x)*(dx>=dy?i:j),y+Math.sign(v-y)*(dy>dx?i:j)]
 if(value>0||diag&&value===0)j++
 return {point,value}
 })
}
export function dda([x,y]:Point,[u,v]:Point){
 const m=Math.max(Math.abs(u-x),Math.abs(v-y))
 return Array.from({length:m+1},(_,i)=>{
 const real:Point=[x+(u-x)*i/(m||1),y+(v-y)*i/(m||1)]
 const nearest=(z:number,end:number)=>z+Math.sign(end-z)*Math.floor(Math.abs(end-z)*i/(m||1)+.5)
 const point:Point=[nearest(x,u),nearest(y,v)]
 return {point,real}
 })
}
export function transform([x,y]:Point,[tx,ty]:Point,deg:number,reverse=false,c:Point=[0,0],scale=1):Point[]{
 const a=deg*Math.PI/180,cos=Math.cos(a)*scale,sin=Math.sin(a)*scale
 function move([x,y]:Point):Point{return [x+tx,y+ty]}
 function spin([x,y]:Point):Point{return [c[0]+(x-c[0])*cos-(y-c[1])*sin,c[1]+(x-c[0])*sin+(y-c[1])*cos]}
 const p:Point=[x,y], q=(reverse?spin:move)(p)
 return [p,q,(reverse?move:spin)(q)]
}
export const fmt=(n:number)=>+n.toFixed(3)
export const xy=(p:number[])=>'('+p.map(fmt).join(', ')+')'
export function outcode(x:number,y:number){return (x<2?1:x>8?2:0)+(y<2?4:y>6?8:0)}
export function clip(a:Point,b:Point){
 const rows:{a:Point,b:Point,action:string}[]=[]
 for(let i=0;i<10;i++){
  const ca=outcode(...a),cb=outcode(...b),c=ca||cb
  rows.push({a,b,action:!c?'Nhận':ca&cb?'Loại':(ca?'Cắt A':'Cắt B')})
  if(!c||(ca&cb))break
  const k=c&12?1:0, bound=c&8?6:c&4?2:c&2?8:2,t=(bound-a[k])/(b[k]-a[k])
  const p:Point=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
  p[k]=bound
  if(ca)a=p;else b=p
 }
 return rows
}
