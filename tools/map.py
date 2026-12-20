from pathlib import Path
import json, re, csv
out=Path(__file__).resolve().parents[1]/'reports'
root=out.parents[1]/'audit'
def read(f):return json.loads((root/(f+'.json')).read_text('utf8'))
def save(f,data): (out/(f+'.json')).write_text(json.dumps(data,ensure_ascii=False,indent=1),'utf8')
save('sources',read('sources'))
# Các khoảng bao gồm hai đầu, theo thứ tự trang PDF. Trang riêng của hai bản Quan sát không đánh đồng.
plan={
1:'4 graphics 5 vision 6 history 14 dimension 15 application 22 exercise 23 thanks',
2:'4 system 5 output 6 crt 7 vector 8 raster 10 crt 13 lcd 15 plasma 17 led 19 oled 20 print 21 dotprint 22 laser 23 thermal 24 gpu 26 mode 29 gpu 30 pipeline 31 gpu 32 buffer 33 palette 35 memory 36 access 37 palette 38 api 39 exercise 40 thanks',
3:'4 primitive 5 coord 6 segment 7 polyline 8 stroke 9 line 10 dda 15 bresenham 17 decision 18 tie 19 update 20 midpoint 26 stroke 27 circle 29 midcircle 33 ellipse 38 clipping 39 code 41 intersection 42 polygon 44 crossing 46 fill 47 flood 48 scan 50 font 52 bitmap 53 outline 54 truetype 55 exercise 56 thanks',
4:'4 perception 6 space 7 rgb 9 cmyk 11 cie 12 cmy 13 hsv 16 yiq 19 fade 20 dither 24 half 27 exercise',
5:'4 clipping 6 code 8 polygon 13 intersection 15 crossing 17 exercise 18 fill 20 flood 21 scan 24 fill 25 exercise 26 font 29 bitmap 31 outline 32 truetype 33 ttf 36 glyph 37 truetype 39 glyph 41 exercise',
6:'4 matrix 6 transform 9 affine 10 translate 12 homogeneous 16 translate 17 rotate 18 order 19 scale 21 pivot 23 directional 25 shear 26 exercise',
7:'4 vec 5 dot 6 cross 7 move3 8 scale3 9 rotate3 10 basis 11 axis 13 align 18 mirror3 20 shear3 21 exercise',
8:'4 render 6 model 7 clip3 8 view 9 rasterize 10 project 14 parallel 17 ortho 18 iso 20 oblique 22 perspective 24 vanish 26 divide 31 exercise 32 camera 33 plane 36 volume 39 frustum 40 fov 41 view 42 exercise 43 hidden 44 cull 45 normal 47 facing 50 painter 52 zbuffer 54 bsp 58 browse 61 exercise 63 light 66 lambert 69 diffuse 72 exercise 73 flat 74 gouraud 77 phong 79 exercise',
9:'4 surface 5 curve 8 control 10 interpolate 11 cubic 12 hermite 15 bezier 19 degree 20 linear 21 quadratic 22 bez3 23 bernstein 24 hull 25 patch 29 grid 33 tess 35 tin 36 voronoi 37 exercise',
10:'2 gl 3 gltype 4 glut 5 double 6 callback 8 clear 9 begin 10 vertex 11 solid 12 glmatrix 14 identity 15 multiply 16 projection 17 glpersp 18 viewport 19 stack 21 result 22 rgba 23 glcolor 24 shade 26 select 27 pick 28 names 29 hit 30 sample 33 result',
11:'4 graphics 5 application 13 system 15 output 16 crt 18 vector 20 raster 22 pixel 23 refresh 24 interlace 25 spectrum 26 crt 27 raster 28 lcd 31 plasma 33 oled 37 led 38 print 39 dotprint 40 laser 41 thermal 42 gpu 44 mode 45 system 46 mode 47 memory 48 buffer 49 palette 52 memory 53 vesa 54 access 55 palette 56 api',
12:'4 primitive 5 coord 6 segment 7 polyline 8 stroke 9 fill 10 line 13 dda 16 bresenham 18 decision 20 update 21 tie 22 midpoint 26 stroke 27 exercise 28 circle 31 midcircle 35 ellipse 41 arc'}
plan[13]=plan[8].split(' 42 exercise')[0]+' 42 hidden 43 cull 44 normal 46 facing 49 painter 51 zbuffer 53 bsp 57 browse 60 exercise 62 light 64 lambert 67 diffuse 70 exercise'
rows=[]
for x in read('pages'):
 n=x['page'];s=int(x['source'][1:])
 key=next((k for a,k in reversed(re.findall(r'(\d+) (\w+)',plan[s])) if n>=int(a)), 'cover' if n==1 else 'index')
 kind={'cover':'Bìa và tên học phần','index':'Đề cương, mục lục hoặc tên chương','thanks':'Lời cảm ơn','exercise':'Bài tập cần giải riêng','result':'Trang kết quả cần xem hình'}.get(key,'Nội dung')
 sid=x['id']
 rows.append(dict(id=sid,source=x['source'],page=n,slide=n if (x['slideCandidate']==n or re.search(r'(?m)^(Page )?'+str(n)+r'\s*$',x['text'])) else None,topic=key,kind=kind,review='Đã xem hình trọng điểm' if sid in ['S03-18','S08-75','S08-78','S06-16'] else 'Cần đối chiếu trực quan',objectives=[]))
save('pages',rows)
print(len(rows),'trang',len(set(x['topic'] for x in rows)),'nhóm')
