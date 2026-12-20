import type {Q,Topic} from './course'
type Item=[string,string,string,string,string,string,string[],string[]]
export const practicals:Item[]=[
 ['map-layers','interactive','1:22','02','Một bản đồ phẳng cho phép kéo để di chuyển và bấm vào khu vực để xem số liệu. Những nhận xét nào đúng?',
 'Số chiều mô tả hình học. Tính tương tác mô tả cách ứng dụng phản hồi người dùng. Hai tiêu chí này độc lập, nên bản đồ 2D hoàn toàn có thể tương tác.',
 ['Có thể dùng tọa độ hai chiều|Mỗi vị trí trên mặt bản đồ xác định bằng một cặp tọa độ.','Kéo bản đồ đòi hỏi mô hình 3D|Chỉ cần cộng cùng một độ dời phẳng cho các điểm.','Nội dung hiển thị phản hồi thao tác|Chọn một khu vực làm xuất hiện đúng số liệu của khu vực đó.','Chỉ cần có màu là đã có tương tác|Một bản in màu vẫn giữ nguyên khi người xem chạm vào giấy.'],['flat2','dataviz']],
 ['screen-choice','refresh','2:39','13','Một mô phỏng xuất đều 60 khung khác nhau mỗi giây, màn hình quét đều ở 120 Hz. Bỏ qua nội suy khung. Những kết luận nào đúng?',
 'Chu kỳ quét là 1/120 giây, còn chu kỳ thay nội dung nguồn là 1/60 giây. Nếu đồng bộ và giữ từng ảnh đến ảnh kế tiếp, hai lần quét có thể đọc cùng bộ đệm.',
 ['Độ trễ toàn hệ thống luôn bằng 1/120 giây|Còn thời gian đọc đầu vào, dựng khung và phản hồi của điểm ảnh.','Khoảng cách hai lần bắt đầu quét xấp xỉ 8,33 ms|Chia 1000 ms cho 120 lần quét.','Có 120 hình mới khác nhau mỗi giây|Ứng dụng chỉ cung cấp 60 hình mới, không có bước tạo khung trung gian.','Một hình có thể được quét hai lần|Hai chu kỳ quét vừa bằng một chu kỳ xuất hình.'],['buffer','gpu']],
 ['gray-levels','half','4:27','12','Trong ô bán sắc 3 × 3, mỗi điểm có thể nhận mức 0, 1, 2 hoặc 3. Mắt chỉ phân biệt trung bình cộng của cả ô. Chọn các phát biểu đúng.',
 'Tổng nhỏ nhất là 0, lớn nhất là 9 × 3 = 27. Mỗi lần tăng một điểm lên một nấc, tổng tăng đúng 1. Có đủ mọi tổng nguyên ở giữa. Tổng quát, ô n × n với m mức cách đều cho n²(m−1)+1 mức trung bình.',
 ['Có 36 mức trung bình|Nhân số ô với số mức đã tính lại mốc 0 cho từng ô.','Có 28 mức trung bình|Đếm các tổng từ 0 đến 27 gồm cả hai đầu.','Hoán đổi hai điểm không làm đổi mức xám trung bình|Tổng không phụ thuộc vị trí các số hạng.','Có 4⁹ mức trung bình|Đây là số cách bố trí. Nhiều cách có cùng tổng.'],['dither']],
 ['trace-three','dda','3:14,3:19,3:25','03','Đoạn A(2,1) đến B(8,5), DDA làm tròn gần nhất. So với Bresenham dùng d₀ = Δx − 2Δy và Midpoint dùng F = Δy(x−2) − Δx(y−1). Kết luận nào đúng?',
 'Có 6 bước từ A. Tại x = 4, y thật là 1 + 2 × 4/6 = 7/3. Tại điểm thử đầu (3,1.5), F = 4 − 3 = 1. Dãy tung độ ba phương pháp cùng cho là 1, 2, 2, 3, 4, 4, 5.',
 ['Cột x = 4 chọn (4,2)|7/3 gần 2 hơn 3.','Chỉ xuất 6 pixel tính cả hai đầu|Sáu lần tiến cộng vị trí xuất phát cho bảy pixel.','Giá trị d₀ và 2F đầu đều bằng −2|d₀ bằng −2 nhưng 2F bằng 2 vì hai hàm dùng dấu ngược nhau.','Không gặp hòa tại các cột nguyên|Phần lẻ của 2i/3 chỉ có thể bằng 0, 1/3 hoặc 2/3.'],['bresenham','midpoint','decision']],
 ['glyph-pitch','bitmap','5:41,3:55','13','Glyph 12 × 16, một bit mỗi điểm. Hàng đầu ở trên, đầu mỗi hàng căn byte và bit cao nhất ở trái. Mẫu (9,2) tính từ 0 nằm ở đâu?',
 'Mỗi hàng cần hai byte vì 12 bit vượt quá một byte. Có 4 byte của hai hàng trước, thêm một byte để đến nhóm cột 8–11. Cột 9 là bit thứ hai tính từ trái.',
 ['Độ lệch 4 byte|Đây là byte đầu của hàng 2, chỉ chứa các cột 0 đến 7.','Độ lệch 5 byte|Tính 2 × 2 + ⌊9/8⌋ = 5.','Mặt nạ 0x02|Mặt nạ này ứng với bit thứ hai tính từ phía thấp.','Mặt nạ 0x40|Dịch 0x80 sang phải 9 mod 8 = 1 vị trí.'],['glyph']],
 ['vertical-window','code','5:17','02','Cho A(1,−2), B(1,4) và cửa sổ đóng [−1,2] × [0,3]. Dùng trọng số trên 8, dưới 4, phải 2, trái 1. Chọn các kết luận đúng.',
 'Cả đoạn có x = 1 trong cửa sổ. Với y = −2 + 6t, biên dưới ứng với t = 1/3 và biên trên với t = 5/6. Đoạn còn lại từ (1,0) tới (1,3).',
 ['Mã A = 0100, mã B = 1000|A vi phạm biên dưới và B vi phạm biên trên.','Loại vì cả hai đầu ở ngoài|Chúng vi phạm hai biên đối diện. AND bằng 0, cần tiếp tục kiểm tra.','Phần giữ lại dài 3|Hiệu tung độ hai giao là 3 và hoành độ không đổi.','Phải chia cho Δx để tìm giao|Đây là đoạn đứng. Giao với biên ngang dùng Δy = 6.'],['clipping','intersection']],
 ['mirror-pair','line-reflect','6:26','12','Trong hệ trục vuông góc, phản chiếu điểm (2,−3) qua y = x rồi phản chiếu tiếp qua y = −x. Những kết luận nào đúng?',
 'Hai phép phản chiếu có quy tắc (x,y) → (y,x) và (x,y) → (−y,−x). Ghép lại được (−x,−y). Tổng quát, với đường y = mx + c, đặt h = (mx − y + c)/(m² + 1). Trừ hai lần thành phần pháp tuyến bằng cách lấy (x − 2mh, y + 2h).',
 ['Sau lần đầu được (3,−2)|Đổi chỗ và đảo cả hai dấu là phản chiếu qua y = −x.','Sau lần đầu được (−3,2)|Đường y = x hoán đổi hai tọa độ.','Kết quả cuối là (−2,3)|Đây cũng là phép quay nửa vòng quanh O.','Hai lần luôn trở lại điểm đầu|Điều này đúng khi phản chiếu hai lần qua cùng một trục.'],['mirror','order']],
 ['hinge-axis','axis','7:21','03','Quay tứ diện A(0,0,0), B(1,0,0), C(0,1,0), D(0,0,1) một góc +45° quanh trục qua C hướng (0,1,1), theo tay phải. Đặt s = √2/2. Chọn các khẳng định đúng.',
 'Lấy u = (0,s,s). Với mỗi đỉnh X, đặt v = X − C. Ảnh là C + sv + s(u × v) + (1−s)(u·v)u. Thay lần lượt cho A′ = (1/2,(1−s)/2,(s−1)/2), B′ = (1/2+s,1−s/2,s/2−1), C′ = C, D′ = (1,1−s,s).',
 ['C đứng yên|Với X = C thì v bằng 0, mọi số hạng sau C đều bằng 0.','A vẫn ở gốc|Trục qua C không chứa A. Tích có hướng tạo độ dời x bằng 1/2.','D cách C một đơn vị sau quay|Ban đầu CD bằng √2. Phép quay bảo toàn khoảng cách ấy.','D′ có x bằng 1|Với v = (0,−1,1), u × v = (2s,0,0), nên x′ = 2s².'],['cross','direction']],
 ['bsp-split','bsp-order','8:62','13','Trong sơ đồ cắt ngang, lấy 3 làm gốc BSP. Mắt ở phía chứa 1, 2. Đa giác 5 bị tách thành 5a cùng phía mắt và 5b khác phía. Duyệt từ xa đến gần có ràng buộc nào?',
 'Duyệt trọn nhánh xa gồm 4 và 5b, sau đó vẽ 3, cuối cùng duyệt nhánh gần gồm 1, 2 và 5a. Thứ tự trong từng nhánh còn phụ thuộc các mặt chia tiếp theo.',
 ['Luôn vẽ 5a và 5b liền nhau|Nút 3 nằm giữa hai lượt thăm nhánh, nên hai mảnh bị ngăn cách.','4 phải đi trước 3|4 nằm phía đối diện mắt qua đường chứa 3.','1 phải đi trước 5b|1 thuộc nhánh gần, còn 5b thuộc nhánh xa.','5a phải đi sau 3|Mảnh 5a ở cùng nửa mặt phẳng với mắt.'],['bsp']],
 ['project-pyramid','center-project','8:31','02','Chiếu A(5,5,5), B(7,5,5), C(5,8,5), D(5,5,9) lên z = 0 từ mắt (11,11,11). Chọn các kết luận đúng về tọa độ ảnh.',
 'Viết tia M + t(X − M). Từ 11 + t(z − 11) = 0 suy ra t = 11/(11−z). Ba đỉnh đáy dùng 11/6, đỉnh D dùng 11/2. Tọa độ ảnh lần lượt là (0,0), (11/3,0), (0,11/2), (−22,−22).',
 ['A′ trùng gốc tọa độ|Đường x = y = z đi qua cả mắt, A và O.','Mọi đỉnh dùng cùng t|Chỉ những điểm có cùng z mới cho cùng mẫu số.','B′ nằm trên trục Ox|Tung độ là 11 + (11/6)(5−11) = 0.','D′ nằm giữa mắt và D|Tham số 11/2 lớn hơn 1, tia phải đi qua D rồi mới gặp mặt ảnh.'],['perspective','divide']],
 ['tin-height','tin','9:33-35','12','Một tam giác địa hình TIN có A(0,0,2), B(2,0,6), C(0,2,10). Nội suy trên mặt phẳng tại (0.5,0.5). Những phát biểu nào đúng?',
 'Hai phương trình 2wB = 0.5 và 2wC = 0.5 cho wB = wC = 1/4. Tổng trọng số bằng 1 nên wA = 1/2. Độ cao z = 2/2 + 6/4 + 10/4 = 5.',
 ['Ba trọng số đều bằng 1/3|Chỉ trọng tâm mới có ba trọng số bằng nhau.','Trọng số đỉnh A bằng 1/2|Phần còn lại sau hai trọng số 1/4 thuộc về A.','Độ cao bằng 5|Thay vào phương trình mặt z = 2 + 2x + 4y cũng được 5.','Cần chọn độ cao của trạm gần nhất|Cách đó cho một giá trị hằng theo từng vùng, không nội suy trên mặt tam giác.'],['interpolate','voronoi']],
 ['gl-state','stack','10:18-20,10:22-24','03','OpenGL cổ điển, MODELVIEW ban đầu đơn vị, tắt chiếu sáng. Đọc đoạn lệnh sau rồi chọn các phát biểu đúng.',
 'glPushMatrix sao chép ma trận dịch T. Phần trong ngăn dùng T S, nên x mắt của đỉnh thứ nhất là 2 × 3 + 1 = 7. Sau glPopMatrix còn T, đỉnh tiếp theo có x = 4. Màu hiện hành vẫn là đỏ.',
 ['Đỉnh đầu có x mắt bằng 7|Tích T S tác động lên vectơ cột từ phải sang trái.','Đỉnh sau có x mắt bằng 3|Pop phục hồi T, vì thao tác đẩy diễn ra sau phép dịch.','Pop tự phục hồi màu trắng|Ngăn xếp ma trận không giữ trạng thái màu.','Đỉnh thứ hai vẫn nhận màu đỏ|Không có lệnh đổi màu sau glColor3f.'],['multiply','glcolor']]
]
export function practiceItems(bank:Q[],dict:Record<string,Topic>){
 for(const [id,topic,ref,key,prompt,explain,rows,links] of practicals){
 const options=rows.map(s=>{const [value,why]=s.split('|');return {value,why}})
 bank.push({id,topic,ch:dict[topic].ch,ref,prompt,explain,options,links:[topic,...links],key:key.split(''),version:1,kind:'Nhiều lựa chọn',origin:'Giải thích bổ sung',level:['hinge-axis','project-pyramid','gl-state'].includes(id)?3:['map-layers','screen-choice'].includes(id)?1:2})
 }
}
