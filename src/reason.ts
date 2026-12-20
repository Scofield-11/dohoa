export const reasoning=`
graphics|Từ cùng một mô hình căn hộ, chuyển camera sang ban công có bắt buộc phải dựng lại dữ liệu hình học của toàn bộ đồ đạc không?|0|Camera thay đổi hệ quan sát. Tọa độ vật trong thế giới có thể giữ nguyên, chỉ cần tính lại ảnh từ góc nhìn mới.
vision|Nếu đầu ra là tọa độ ba người đi bộ trong ảnh, bài toán đã vượt quá yêu cầu chỉ cải thiện độ tương phản của ảnh.|1|Muốn trả về tọa độ phải nhận biết đâu là người. Đổi độ tương phản chỉ thay đổi giá trị mẫu, chưa giải quyết việc nhận biết.
processing|Bộ lọc làm trơn luôn bảo toàn tuyệt đối những nét mảnh một pixel.|0|Lấy trung bình điểm trắng với tám điểm đen cho mức 1/9. Chính nét mảnh cũng có thể bị giảm tương phản như nhiễu.
history|Một màn hình chỉ chiếu lại chuỗi ảnh cố định là đủ để người xem trực tiếp điều khiển một điểm trên bản vẽ.|0|Cần tiếp nhận sự kiện, cập nhật trạng thái hình và vẽ lại theo dữ liệu vừa thay đổi.
dimension|Một ảnh phẳng duy nhất luôn xác định duy nhất kích thước khối gốc trong không gian.|0|Trong phối cảnh, một hộp nhỏ ở gần và một hộp lớn ở xa có thể có cùng kích thước ảnh. Thiếu độ sâu hoặc vật chuẩn sẽ thiếu thông tin.
flat2|Thay đổi thứ tự vẽ hai hình phẳng chồng nhau có thể làm ảnh thay đổi mà tọa độ đỉnh vẫn giữ nguyên.|1|Với hai vùng tô đục, vùng vẽ cuối phủ vùng vẽ trước tại phần giao. Không cần thêm tọa độ z cho mỗi đỉnh.
application|Khi sửa đường kính chi tiết để kiểm tra lắp ráp, chỉ kéo giãn ảnh chụp bản vẽ bao giờ cũng tương đương sửa mô hình CAD.|0|Ảnh chụp không nhất thiết chứa kích thước và ràng buộc giữa các bộ phận. Sửa pixel có thể làm sai tỉ lệ các phần khác.
dataviz|Dữ liệu đo ở giờ 0, 1 và 10 có thể gây hiểu nhầm về tốc độ thay đổi nếu ba điểm được đặt cách đều trên trục thời gian tuyến tính.|1|Khoảng thời gian thứ hai dài gấp chín lần. Vẽ hai khoảng bằng nhau làm sai độ dốc, dù độ cao các mẫu đúng.
simulation|Hai lần chạy mô phỏng xuất phát cùng vị trí có thể cho hình khác nhau nếu người học đưa lệnh lái khác nhau.|1|Mô hình cập nhật trạng thái theo tín hiệu nhập. Góc lái khác dẫn đến vị trí và hướng camera khác.
gui|Nút chuyển nền tối chỉ có thể hoạt động bằng chuột, vì giao diện đồ họa luôn loại trừ bàn phím.|0|Nút là cách biểu diễn hành động. Sự kiện kích hoạt có thể đến từ bàn phím hoặc chuột.
wire|Chỉ nối các cạnh của khối hộp tự động loại được các nét bị mặt trước che.|0|Cạnh không tự mang thông tin diện tích che. Muốn loại nét khuất phải xét quan hệ độ sâu với mặt.
ar|Nhãn ảo đặt lên ảnh thực có thể trượt khỏi vật nếu hệ thống ước lượng sai tư thế camera.|1|Vị trí trên màn hình được chiếu từ vị trí trong cảnh theo hệ camera. Sai hệ quan sát làm sai vị trí chiếu.
vr|Trong môi trường ảo, góc nhìn giữ nguyên khi người đeo quay đầu có thể gây mâu thuẫn giữa hình nhìn thấy và chuyển động.|1|Người xem dự kiến thấy góc khác khi đổi hướng đầu. Nếu camera không cập nhật, thế giới ảo vẫn chiếm cùng vị trí trên ảnh.
crt|Nếu lớp phosphor mất sáng gần như tức thì, vẫn có thể giữ nguyên độ sáng liên tục chỉ bằng một lần quét chùm tia.|0|Khi không còn kích thích, độ sáng giảm. Cần quay lại kích thích trước khi hình mờ quá nhiều.
vector|Ở tốc độ đi nét cố định, tăng số cạnh có thể làm giảm số lần vẽ lại toàn cảnh của màn hình vectơ.|1|Danh sách nét dài hơn đòi hỏi thời gian quét dài hơn. Nghịch đảo thời gian mỗi lượt vì thế giảm.
raster|Với cùng chế độ quét raster, một khung hình trống có ít hàng quét hơn khung hình nhiều chi tiết.|0|Nội dung chỉ làm đổi giá trị của từng mẫu. Kích thước lưới quét vẫn do chế độ hiển thị quy định.
pixel|Hai màn hình cùng độ phân giải luôn có cùng kích thước vật lý của một pixel.|0|Nếu một màn hình rộng gấp đôi và số cột không đổi, khoảng cách giữa hai cột liên tiếp cũng tăng gấp đôi.
refresh|Nâng tần số màn hình lên 120 Hz tự động biến 30 khung hình do ứng dụng tạo mỗi giây thành 120 khung nội dung khác nhau.|0|Màn hình có thể lặp cùng khung nhiều chu kỳ. Tạo khung mới còn phụ thuộc phần mềm và khả năng xử lý.
lcd|Tắt đèn nền trên màn hình LCD truyền sáng có thể khiến ảnh rất khó thấy dù lớp tinh thể vẫn được điều khiển.|1|Tinh thể điều tiết lượng sáng đi qua. Khi nguồn sáng phía sau bị tắt, lượng sáng tới mắt giảm mạnh.
plasma|Trong ô plasma màu, tia tử ngoại do phóng điện kích thích một lớp khác phát ánh sáng nhìn thấy.|1|Lớp phosphor chuyển năng lượng kích thích thành thành phần màu nhìn thấy. Không đồng nhất tia tử ngoại với màu đầu ra.
oled|Để hiển thị một pixel đen, OLED luôn phải giữ một đèn nền chung sáng rồi dùng tinh thể lỏng chặn lại.|0|Điểm phát sáng hữu cơ có thể giảm dòng kích thích của chính nó. Kịch bản đèn nền và tinh thể mô tả LCD.
led|Nhãn LED trên sản phẩm luôn chứng minh tấm nền không sử dụng tinh thể lỏng.|0|LED có thể là nguồn đèn nền trong LCD. Cần phân biệt bộ phận chiếu sáng và lớp tạo ảnh.
dotprint|Lực cơ học là lý do máy in kim phù hợp với một số biểu mẫu nhiều liên.|1|Kim tác động lên băng mực và ép các lớp liên giấy cùng lúc. Chỉ đặt mực lên mặt trên không tạo lực tương đương.
laser|Bột mực bong sau khi in là dấu hiệu có thể liên quan khâu cố định mực bằng nhiệt.|1|Khâu tạo ảnh điện tích và khâu gắn bột mực lên giấy là hai công đoạn khác nhau. Hình có thể đúng nhưng bám kém.
gpu|Một thuật toán mà mỗi phần tử chỉ tính được sau khi phần tử trước hoàn tất luôn tận dụng hết các đơn vị xử lý song song của GPU.|0|Quan hệ phụ thuộc dạng chuỗi hạn chế số phép có thể chạy đồng thời. Nhiều bộ tính không tự loại bỏ sự phụ thuộc đó.
buffer|Độ phân giải tăng gấp đôi theo cả hai chiều, số byte mỗi pixel giữ nguyên thì dung lượng tối thiểu chỉ tăng gấp đôi.|0|Số hàng tăng hai lần và mỗi hàng dài gấp đôi. Tích số vị trí tăng bốn lần.
palette|Hai vùng có mã khác nhau vẫn có thể hiện cùng màu khi dùng bảng tra.|1|Hai ô bảng được phép chứa cùng bộ ba màu. Không thể suy ngược chỉ số duy nhất từ màu nếu bảng lặp.
mode|Một chế độ 256 màu đồng thời luôn bắt buộc mỗi pixel phải lưu ít nhất 24 bit màu trực tiếp.|0|Tám bit chỉ số đã chọn được 256 ô nếu dùng bảng màu. Mỗi ô bảng có thể lưu nhiều hơn 8 bit.
access|Với mỗi pixel chiếm ba byte và mỗi hàng có phần đệm, dùng stride = 3 × chiều rộng luôn tìm đúng đầu hàng tiếp theo.|0|Phần đệm chiếm chỗ giữa hai hàng. Bỏ qua nó làm sai địa chỉ từ hàng thứ hai.
rgb|Giảm đều cả ba kênh của một màu xám một lượng bằng nhau, khi chưa bị chặn biên, vẫn giữ màu trên trục xám.|1|Ba thành phần vẫn bằng nhau. Mức sáng thay đổi nhưng không kênh nào trội hơn.
cmy|Trong mô hình lý tưởng, cyan mạnh nhất khi kênh đỏ đạt cực đại.|0|Theo C = 1 − R, R = 1 cho C = 0. Cyan là thành phần bù hấp thụ ánh sáng đỏ.
cmyk|Khi K = 1, có thể áp dụng trực tiếp phép chia cho 1 − K để tìm ba kênh mực màu.|0|Mẫu số bằng 0. Trường hợp đen hoàn toàn được xử lý riêng bằng bộ (0,0,0,1).
hsv|Tăng H của màu xám có S = 0, trong khi giữ nguyên S và V, có làm thay đổi màu hiển thị không?|0|Khi không có độ bão hòa, mọi hướng sắc đều quy về cùng giá trị xám. H không còn xác định duy nhất.
yiq|Hai tín hiệu khác I và Q vẫn có thể trùng mức xám nếu thiết bị chỉ hiển thị Y.|1|Thiết bị bỏ các kênh sắc nên không thể phân biệt hai tín hiệu có thành phần Y giống nhau.
fade|Nếu A và B đều là 80, nội suy tuyến tính giữa chúng giữ nguyên 80 ở mọi t trong đoạn đơn vị.|1|Tổng trọng số bằng 1 nên (1 − t)80 + 80t = 80. Đây là phép thử hữu ích khi cài đặt.
dither|Ảnh nhị phân sau dithering nhất thiết lưu thêm một mức xám thực tại từng ô.|0|Cảm giác xám do mắt tổng hợp nhiều ô. Từng ô vẫn chỉ lưu đen hoặc trắng.
dda|Trong DDA tổng quát, đoạn thẳng đứng có Δx = 0 bắt buộc gây chia cho 0 dù hai đầu khác nhau.|0|N = max(|Δx|,|Δy|) = |Δy| dương. Gia số x bằng 0, còn y tăng hoặc giảm một đơn vị.
bresenham|Đổi dấu cả tham số quyết định lẫn điều kiện rẽ nhánh, đồng thời đổi dấu các lượng cập nhật và giữ quy tắc hòa, có thể giữ nguyên dãy điểm.|1|Nếu p = −d thì p < 0 tương đương d > 0. Mọi bước cộng vào d phải thành phép trừ tương ứng ở p.
tie|Luôn chọn đi chéo khi hòa sẽ tự bảo đảm đảo hai đầu mút chỉ làm đảo thứ tự pixel.|0|Từ (0,0) đến (2,1) chọn (1,1). Đi ngược từ (2,1), đi chéo khi hòa cho (1,0). Muốn bất biến cần chuẩn hóa hướng duyệt.
circle|Điểm (a,a) với a dương sinh đúng tám điểm khác nhau nhờ hoán vị và đổi dấu.|0|Hoán vị hai tọa độ bằng nhau không tạo điểm mới. Chỉ còn bốn tổ hợp dấu.
ellipse|Với a khác b, đổi x và y luôn biến mọi điểm của elip thành điểm trên cùng elip.|0|Điểm (a,0) đổi thành (0,a), nhưng đỉnh trên phải là (0,b). Chỉ đối xứng qua hai trục được bảo đảm.
arc|Một cung từ 350° đến 10° theo chiều tăng đi qua góc 180° trước khi kết thúc vòng ngắn.|0|Góc đi qua mốc 360° rồi về 0°. Khoảng này chỉ gồm phần cuối và đầu vòng.
polyline|Một đường gấp khúc tự cắt nhất thiết là một đa giác đơn.|0|Đa giác đơn yêu cầu đường biên khép kín và không có giao của các cạnh không kề. Tự cắt đã vi phạm điều kiện sau.
code|Hai mã vùng có AND bằng 0 luôn đủ để chấp nhận toàn bộ đoạn.|0|Điểm bên trái và bên phải có thể cho AND bằng 0 trong khi hai đầu đều nằm ngoài. Muốn nhận ngay cần OR bằng 0.
intersection|Đoạn song song với biên x = 2 có thể nằm hoàn toàn trên biên đó.|1|Nếu cả hai đầu đều có x = 2 thì mọi tổ hợp trên đoạn đều thỏa điều kiện. Không tồn tại giao điểm duy nhất để chia cho Δx.
polygon|Khi duyệt cạnh từ ngoài vào trong một nửa mặt phẳng, chỉ xuất đỉnh cuối là đủ để bảo toàn đường biên cắt.|0|Cần xuất giao điểm trước khi xuất đỉnh cuối. Nếu bỏ qua, cạnh nối tới đỉnh trước có thể đi sai vị trí.
crossing|Một tia chỉ tiếp xúc tại cực trị cục bộ của đường bao nên làm trạng thái trong và ngoài đảo đúng một lần.|0|Hai cạnh kề cùng nằm một phía của tia. Quy ước nửa mở tính cả hai hoặc không cạnh nào nên tính chẵn lẻ giữ nguyên.
flood|Thay liên thông 4 thành 8 có thể làm màu lan sang vùng trước đây bị cô lập.|1|Hai ô cùng màu chỉ chạm ở góc trở thành láng giềng hợp lệ. Cần kiểm tra các khe chéo của đường biên.
scan|Đếm cả hai đầu của mọi cạnh không ngang có thể làm sai thứ tự ghép cặp khi hàng quét xuyên qua đỉnh.|1|Hai cạnh kề cùng báo giao tại đúng một lần xuyên qua biên. Quy ước một đầu đóng, một đầu mở tránh tính hai lần tại đỉnh kiểu này.
glyph|Cùng mã văn bản có thể được vẽ bằng các hình glyph khác nhau khi đổi phông.|1|Mã định danh ký tự không cố định hình học nét. Mỗi phông ánh xạ mã vào bộ hình riêng.
matrix|Tích của ma trận 2 × 3 với ma trận 3 × 4 có kích thước 3 × 3.|0|Hai kích thước trong cùng bằng 3 để phép nhân hợp lệ. Hai kích thước ngoài quyết định kết quả 2 × 4.
homogeneous|Nhân cả ba thành phần của một điểm thuần nhất với cùng hệ số khác 0 không làm đổi vị trí Descartes.|1|Khi chuẩn hóa, hệ số chung bị khử ở cả x/w lẫn y/w. Phải giả sử w khác 0 đối với điểm hữu hạn.
translate|Một phép dịch khác 0 có thể biểu diễn cho mọi điểm phẳng chỉ bằng ma trận tuyến tính 2 × 2 nhân vectơ tọa độ gốc.|0|Mọi ma trận tuyến tính đưa O tới O, còn phép dịch khác 0 đưa O tới vectơ dịch. Cần thêm thành phần thuần nhất hoặc phép cộng.
rotate|Áp dụng công thức góc dương của hệ y hướng lên trực tiếp lên tọa độ màn hình y hướng xuống sẽ cho cùng chiều quay nhìn thấy.|0|Điểm (1,0) thành (0,1). Trên màn hình y xuống, vị trí này nằm dưới gốc nên người xem thấy quay theo kim đồng hồ.
order|Phép co giãn đều quanh O và phép quay quanh O luôn có thể đổi chỗ cho nhau.|1|Nhân cả hai thành phần với cùng số k trước hoặc sau ma trận quay đều cho kRp. Điều này không tự mở rộng sang co giãn khác hệ số.
scale|Khi sx = 0, vẫn có thể tìm duy nhất x ban đầu từ ảnh kết quả của mọi điểm.|0|Mọi hoành độ đều bị đưa về cùng giá trị. Thông tin bị mất nên không thể khôi phục duy nhất.
pivot|Một phép quay bất kỳ quanh C phải giữ chính C bất động.|1|Đặt P = C thì P − C = 0. Vectơ không vẫn bằng 0 sau quay và cộng lại tâm cho C.
mirror|Hai lần phản chiếu liên tiếp qua cùng một đường thẳng khôi phục hình ban đầu.|1|Mỗi lần đổi dấu thành phần vuông góc. Sau hai lần đổi dấu, cả hai thành phần đều trở về giá trị cũ.
shear|Trượt ngang x′ = x + ky với y giữ nguyên luôn làm tăng diện tích hình chữ nhật.|0|Các hàng chỉ tịnh tiến ngang mà không thay đổi chiều dài hay khoảng cách dọc. Hình bình hành mới có cùng đáy và chiều cao.
vec|Có thể chuẩn hóa vectơ không bằng cách chia ba thành phần cho độ dài của nó.|0|Độ dài bằng 0 nên phép chia không xác định. Phải kiểm tra độ dài và chọn cách xử lý suy biến.
dot|Nếu nhân một vectơ khác 0 với số 2 thì tích vô hướng với vectơ thứ hai cũng nhân đôi, còn góc giữa chúng giữ nguyên.|1|Phép nhân với số dương chỉ đổi độ dài. Tích vô hướng tuyến tính theo từng đối số và cần chia độ dài để lấy cosin.
cross|Hai vectơ song song khác 0 luôn có tích có hướng khác 0.|0|Diện tích hình bình hành suy biến bằng 0 vì sin góc bằng 0. Không thể dùng hai cạnh này để tìm pháp tuyến đơn vị.
axis|Khi đổi dấu hướng trục quay đồng thời đổi dấu góc, phép quay trong không gian giữ nguyên.|1|Đổi chiều trục đảo chiều dương theo tay phải. Đổi thêm dấu góc sẽ bù đúng sự đảo chiều đó.
scale3|Nếu chỉ co giãn theo x với hệ số âm, hướng của thứ tự đỉnh mặt có thể bị đảo.|1|Biến đổi này chứa một phản chiếu. Định thức phần tuyến tính âm nên tính thuận tay của cơ sở bị đổi.
cull|Mọi mặt vượt qua phép lọc mặt sau đều chắc chắn có ít nhất một pixel nhìn thấy.|0|Mặt quay về phía mắt có thể nằm hoàn toàn sau một vật đục khác. Kiểm tra hướng là chưa đủ để xác định che khuất.
painter|Một lần sắp xếp các mặt theo độ sâu trung bình luôn giải được cả các đa giác giao nhau.|0|Hai đa giác có thể luân phiên nằm trước ở hai phía giao tuyến. Không có thứ tự toàn mặt nào đúng cho cả hai vùng.
zbuffer|Với kiểm tra LESS, hai mảnh cùng độ sâu mang hai màu khác nhau có thể cho màu cuối phụ thuộc thứ tự gửi.|1|Mảnh đầu qua kiểm tra và ghi độ sâu. Mảnh sau có độ sâu bằng giá trị đã lưu nên không qua phép nhỏ hơn nghiêm ngặt.
bsp|Có thể đổi vị trí mắt và duyệt lại cây BSP đã dựng cho một cảnh tĩnh mà không nhất thiết dựng lại cây.|1|Cách phân hoạch hình học được giữ. Thứ tự thăm hai nhánh mới phụ thuộc phía của mắt.
lambert|Giữ nguyên điểm bề mặt, hướng đèn, vật liệu và pháp tuyến, chỉ đổi hướng nhìn sẽ đổi cường độ khuếch tán Lambert lý tưởng.|0|Tích N·L không chứa hướng nhìn. Hướng mắt có thể ảnh hưởng phản xạ gương hoặc khả năng nhìn thấy mặt.
gouraud|Gouraud có thể bỏ sót một điểm lóe sáng rất hẹp nằm giữa ba đỉnh có cùng cường độ thấp.|1|Nội suy ba số thấp bằng nhau luôn cho chính số đó. Đỉnh sáng không xuất hiện nếu không lấy mẫu ánh sáng tại vị trí phù hợp.
phong|Sau khi lấy trung bình hai pháp tuyến đơn vị khác hướng, kết quả chắc chắn vẫn có độ dài 1.|0|Hai hướng vuông góc cho độ dài trung bình √2/2. Cần chuẩn hóa lại trước khi tính chiếu sáng và xử lý riêng trường hợp tổng bằng 0.
frustum|Một vật nằm đúng trên trục nhìn phải được giữ lại kể cả khi ở gần mắt hơn mặt cắt gần.|0|Điều kiện theo chiều sâu độc lập với điều kiện ngang và dọc. Vật có thể nằm giữa ảnh nhưng ngoài khoảng gần và xa.
perspective|Với camera tại gốc và mặt ảnh z = f, hai điểm cùng nằm trên một tia xuất phát từ mắt cho cùng tọa độ chiếu nếu z dương.|1|Nhân đồng thời x, y và z với hệ số dương không làm đổi x/z và y/z. Chúng có thể khác độ sâu nhưng trùng vị trí ảnh.
camera|Một vectơ hướng lên song song hướng nhìn luôn xác định được duy nhất trục ngang camera.|0|Tích có hướng của hai vectơ song song bằng 0. Cần chọn hướng lên không cùng phương để có cơ sở quan sát hợp lệ.
ortho|Dịch một vật theo hướng vuông góc mặt ảnh làm thay đổi kích thước ảnh chiếu trực giao khi vật vẫn nằm trọn trong khối nhìn.|0|Dịch dọc tia chiếu giữ nguyên giao điểm với mặt ảnh. Kích thước không phụ thuộc độ sâu trong trường hợp này.
hermite|Hai đường Hermite có cùng hai mút luôn trùng khít dù chọn các đạo hàm đầu cuối tùy ý.|0|Hai mút chỉ ràng buộc vị trí. Vectơ tiếp tuyến điều chỉnh cách rời điểm đầu và tiến tới điểm cuối nên có thể làm thay đổi quỹ tích.
bezier|Kéo riêng tay nắm bên trong của đường Bézier bậc ba sẽ di chuyển ít nhất một điểm mút.|0|Ở t bằng 0 hoặc 1, trọng số của cả hai tay nắm trong đều bằng 0. Hình dạng bên trong thay đổi nhưng điểm mút giữ nguyên.
hull|Mọi điểm trong bao lồi của các điểm điều khiển đều bắt buộc nằm trên đường Bézier.|0|Tính chất bao lồi chỉ là một chiều. Một đường cong có thể nằm bên trong tam giác mà không đi qua hầu hết phần diện tích đó.
patch|Bốn góc của mảnh Bézier chữ nhật chuẩn trùng bốn điểm góc tương ứng của lưới điều khiển.|1|Tại mỗi đầu tham số, chỉ một trọng số theo mỗi chiều bằng 1. Tích hai trọng số chỉ giữ lại đúng một điểm điều khiển.
voronoi|Với nhiều hơn hai điểm sinh, toàn bộ đường trung trực của một cặp luôn là cạnh Voronoi của chúng.|0|Một phần đường trung trực có thể gần điểm thứ ba hơn cả hai điểm đang xét. Phần đó không thuộc biên chung của cặp.
tess|Tăng số tam giác lấy mẫu một mặt Bézier tự động làm thay đổi các điểm điều khiển gốc.|0|Độ chia thay đổi cách xấp xỉ bề mặt khi hiển thị. Biểu thức toán học và lưới điều khiển ban đầu vẫn có thể giữ nguyên.
glut|Truyền display vào glutDisplayFunc đồng nghĩa gọi display ngay tại dòng đăng ký.|0|Đối số là hàm sẽ được gọi khi thư viện xử lý sự kiện vẽ lại. Đăng ký không phải yêu cầu gọi trực tiếp ngay tại đó.
clear|Chỉ gọi glClearColor là đủ để thay toàn bộ màu khung đã vẽ.|0|Lệnh chỉ sửa trạng thái màu dùng cho lần xóa. Cần glClear với cờ bộ đệm màu để thực hiện.
vertex|Trong chế độ tức thời không chiếu sáng, glColor đặt sau một glVertex có thể hồi tố đổi màu chính đỉnh đã gửi.|0|Đỉnh nhận thuộc tính hiện hành khi glVertex được gọi. Đổi trạng thái sau đó ảnh hưởng tới đỉnh tiếp theo.
glmatrix|Gọi glMatrixMode(GL_PROJECTION) tự đặt ma trận chiếu thành đơn vị.|0|Lệnh chỉ đổi đích thao tác. Phải nạp đơn vị nếu muốn xóa phép chiếu tích lũy trước đó.
identity|Nạp ma trận đơn vị khi đang ở GL_MODELVIEW không trực tiếp xóa ma trận GL_PROJECTION.|1|Hai chế độ có ngăn xếp riêng. Thao tác chỉ thay ma trận trên đỉnh đang chọn.
stack|Sau glPushMatrix, thay đổi ma trận rồi gọi glPopMatrix đúng cùng ngăn xếp, ma trận trước push được phục hồi.|1|Push tạo bản làm việc trên đỉnh. Pop bỏ bản vừa sửa, để lộ giá trị cũ ở phía dưới.
rgba|Chỉ đặt alpha bằng 0.5 bảo đảm mọi cấu hình OpenGL đều trộn hình với nền theo tỉ lệ một nửa.|0|Phải bật hòa trộn và chọn hệ số nguồn, đích phù hợp. Giá trị alpha đơn độc không quy định toàn bộ phép trộn.
glpersp|Giữ cố định tỉ số ngang dọc khi cửa sổ đổi từ vuông sang rất rộng có thể khiến hình tròn bị kéo thành elip.|1|Ánh xạ qua cửa sổ mới thay tỉ lệ hai trục. Cần cập nhật phép chiếu theo kích thước vùng vẽ.
names|Ngay sau glInitNames, có thể dùng glLoadName để thay phần tử đỉnh dù chưa đẩy tên nào.|0|Sau khởi tạo, ngăn xếp tên rỗng. Cần glPushName để tạo phần tử trước khi thay nó.
hit|Tất cả các bản ghi chọn luôn dài bốn số nguyên dù đối tượng được đặt tên theo nhiều cấp.|0|Bản ghi có ba trường đầu cố định và n trường tên. Bốn phần tử chỉ đúng khi n = 1.
`
