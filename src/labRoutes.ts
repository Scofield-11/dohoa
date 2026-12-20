import type {Q} from './course'
const routes:Record<string,string>={}
for(const group of [
 'bresenham line dda decision update tie midpoint','order pivot rotate translate scale','rgb cmy cmyk','code clipping intersection','axis rotate3','gouraud diffuse lambert phong flat','bezier control quadratic','begin vertex glcolor','perspective parallel ortho','midcircle circle','dither half','ellipse','flood','scan crossing','glyph bitmap outline truetype','zbuffer','bsp bsp-order','hermite','patch tess','voronoi tin','polygon','frustum camera fov clip3 glpersp'
]){
 const ids=group.split(' ')
 for(const id of ids)routes[id]=ids[0]
}
export const labFor=(id:string)=>Object.hasOwn(routes,id)?routes[id]:undefined
export function labQuestion(q:Q){
 if(!q.detail)return labFor(q.topic)
 const unit=q.method?.split('.')[0]
 if(unit==='raster')return 'bresenham'
 if(unit==='window'&&['intersection','clipping','code'].includes(q.topic))return 'code'
 if(unit==='color')return 'rgb'
 if(unit==='plane'&&q.topic==='pivot')return 'order'
 return undefined
}
