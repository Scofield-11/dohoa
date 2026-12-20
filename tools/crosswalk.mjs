// Mỗi từ là một trang PDF, theo thứ tự vật lý. Dấu + nối các mục trong cùng một trang.
const pages = [
'',
'- - - graphics graphics+vision+processing history history wire commercial boom ray ray+ar+vr art+interactive dimension+flat2+animate dataviz+simulation animate application science simulation ar+vr art graphics+history+interactive+application+dimension+flat2+dataviz+simulation -',
'- - - system printer crt vector raster pixel perception phosphor raster lcd lcd plasma plasma backlit+led led+backlit oled+backlit printer dotprint laser thermal+transfer controller gpu mode mode vesa gpu pipeline buffer buffer palette palette memory access+banked lutwrite api controller+gpu+refresh+lcd+oled+led -',
'- - - primitive coord segment+polyline segment+polyline stroke+region line dda dda dda dda dda bresenham decision update tie update+bresenham midpoint midpoint midpoint midpoint midpoint midpoint dash circle bcircle midcircle midcircle midcircle midcircle ellipse ellipse ellipse ellipse ellipse clipping code code intersection polygon polygon crossing+intersection winding region flood scan flood+scan font font bitmap outline truetype dash+arc+scan+flood+polygon+bitmap -',
'- - - perception perception space rgb rgb cmyk cmyk cie cmy+cmyk hsv hsv hsv yiq yiq chroma fade dither dither dither diffusion+dither half half half fade+hsv+half+diffusion+dither',
'- - - - clipping code code+intersection polygon polygon polymeet polymeet polymeet intersection intersection crossing winding code+intersection+polymeet - region flood scan scan scan flood+scan flood+scan - font font bitmap bitmap outline truetype truetype glyph glyph glyph hinting hinting glyph hinting bitmap',
'- - - matrix inverse-matrix affine affine+shear mirror affine translate+scale rotate homogeneous homogeneous homogeneous homogeneous translate order+rotate order scale scale pivot pivot directional directional mirror line-reflect+triangle glview',
'- - - vec+dot cross cross+direction move3+scale3 rotate3 rotate3 rotate3+move3+scale3 axis axis axis align align align axis mirror3 mirror3 shear3 align+box3+axis box3+affine stretch3+align+axis glview',
'- - - render render render clip3 camera rasterize projector projector parallel parallel parallel parallel parallel ortho iso iso oblique oblique perspective perspective vanish vanish divide divide divide divide divide center-project camera camera camera camera volume volume volume frustum fov render glview hidden cull normal normal cull cull cull painter painter zbuffer zbuffer bsp bsp bsp bsp bsp-order bsp-order bsp-order bsp-order bsp-order ambient ambient lambert lambert attenuate attenuate diffuse diffuse diffuse diffuse flat gouraud gouraud gouraud phong phong glview+glpersp+projection',
'- - - surface surface interpolate control control control interpolate cubic hermite hermite hermite bezier bezier bez3 bez3 bernstein linear quadratic bez3 bernstein hull surface patch patch patch roof roof roof roof tess+tin tess+tin voronoi+tin voronoi bezier-tangent',
'- gl gltype glut double callback callback clear begin vertex solid glmatrix glview identity multiply glview+projection glpersp viewport stack stack+solid solid rgba glcolor shade shade select pick names hit hit+solid glmouse glmouse solid',
'- - - graphics application dataviz animate simulation gui interactive science science - system crt+lcd+plasma crt crt vector vector raster raster pixel refresh interlace perception phosphor raster lcd lcd lcd plasma plasma oled oled oled oled backlit printer dotprint laser transfer controller gpu mode banked vesa banked buffer palette palette palette memory vesa access+banked lutwrite api vesa api',
'- - - - coord segment polyline stroke region - segment line dda dda dda bresenham bresenham decision update decision tie midpoint midpoint midpoint midpoint dash dash - circle bcircle midcircle midcircle midcircle midcircle ellipse ellipse ellipse ellipse ellipse ellipse arc'
].map(s=>s.split(' '))
for(const [s,total] of [0,23,40,56,27,41,27,24,79,37,33,58,41].entries())if(s&&pages[s].length!==total)throw Error('Sai số trang S'+s)
const canonical=(s,n)=>s===13?'S08-'+(n<=41?n:n<=61?n+1:n<=70?n+2:79):s===3&&n===7?'S03-6':null
const exercise=['S01-22','S02-39','S03-14','S03-19','S03-25','S03-55','S04-27','S05-17','S05-25','S05-41','S06-26','S06-27','S07-21','S07-22','S07-23','S07-24','S08-31','S08-42','S08-61','S08-62','S08-72','S08-76','S08-79','S09-37','S12-27','S12-41']
export function classify(p,all,dict,full){
 const s=Number(p.source.slice(1)),n=p.page,to=n>3&&canonical(s,n),ref=to?all.find(q=>q.id===to):p
 const code=s===13&&n<=3?'-':pages[Number(ref.source.slice(1))][ref.page-1]
 if(!code||code.split('+').some(id=>id!=='-'&&!dict[id]))throw Error(p.id+' '+code)
 const subjects=code==='-'?[]:code.split('+')
 const kind=code==='-'?(n===1?'Bìa và thông tin tài liệu':p.id==='S01-23'||p.id==='S02-40'||p.id==='S03-56'?'Lời cảm ơn':'Mục lục hoặc trang chuyển phần'):exercise.includes(ref.id)?'Bài tập':s===10&&[21,33].includes(n)?'Ảnh kết quả chạy chương trình':'Nội dung'
 return {...p,kind,topic:subjects[0]||null,subjects,slide:p.slide||(['S08-62','S08-69','S13-61','S13-67'].includes(p.id)?n:null),printed:['S08-62','S08-69','S13-61','S13-67'].includes(p.id)?n+'/59':p.slide,
 canonical:to||null,reason:to?'Cùng kiến thức và hình minh họa với '+to+' về '+dict[subjects[0]].name:subjects.length?subjects.map(id=>dict[id].name).join(' · '):kind+' không phát sinh mục tiêu chuyên môn riêng',
 review:full.includes(p.id)?'Đã phóng riêng hình trang':'Đã rà bảng ảnh thu nhỏ và phân loại',objectives:[]}
}
