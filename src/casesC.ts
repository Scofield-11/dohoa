export const casesC=`
render|Đâu là dữ liệu ra sau cùng của quá trình dựng ảnh lên màn hình raster|Lưới màu 2D|Danh sách mô hình chưa chiếu|Thiết bị hiển thị nhận ảnh đã lấy mẫu dù cảnh gốc ba chiều
render|Một chiếc ghế dùng lặp nhiều nơi trong phòng, bước nào đặt mỗi bản sao tại vị trí thế giới|Biến đổi mô hình|Thử độ sâu|Mỗi bản sao có thể dùng một ma trận đặt vật khác nhau
render|Dùng phương trình x² + y² + z² = r² thay danh sách tam giác là dạng mô tả nào|Mặt ẩn|Ảnh raster|Mặt được xác định bằng điều kiện trên các tọa độ
clip3|Tam giác có một đỉnh trước mặt gần và hai đỉnh ở trong cần làm gì|Cắt lấy phần trong|Loại hẳn tam giác|Hai cạnh qua mặt gần có thể sinh hai đỉnh mới
clip3|Cả ba đỉnh đều vi phạm cùng một mặt phẳng của khối lồi. Có cần tạo mảnh cho tam giác không|Không|Có|Mọi tổ hợp lồi ba đỉnh cũng nằm ở phía bị loại
clip3|Vì sao cắt gần giúp tránh lỗi khi hình đi xuyên tâm chiếu|Loại vùng có phép chia suy biến|Làm mọi pháp tuyến dài 1|Tâm chiếu có mẫu phối cảnh bằng 0
rasterize|Một mảnh được tạo tại pixel đã chắc chắn thay màu pixel chưa|Chưa|Rồi|Phép thử độ sâu phía sau có thể bác mảnh
rasterize|Tam giác chiếu thành đoạn do nhìn dọc mặt có diện tích ảnh bằng gì|0|Diện tích tam giác gốc|Ba đỉnh ảnh thẳng hàng không tạo vùng trong hai chiều
projector|Tia song song mặt ảnh và không nằm trên mặt có bao nhiêu giao hữu hạn|0|1|Khoảng cách có dấu đến mặt giữ nguyên khác 0
projector|Chiếu một điểm đã nằm trên mặt ảnh với đường chiếu cắt mặt duy nhất cho vị trí nào|Chính điểm đó|Tâm chiếu|Giao điểm đã biết ngay từ điều kiện thuộc mặt
parallel|Chuỗi các điểm cách đều trên đường không song song hướng chiếu sẽ ra sao sau chiếu song song|Vẫn cách đều|Dồn dần về một điểm tụ|Mọi vectơ bước bằng nhau nhận cùng một ánh xạ tuyến tính
parallel|Một cạnh cùng hướng với tia chiếu song song sẽ hiện thành gì|Một điểm|Cạnh giữ nguyên độ dài|Hai mút đi theo cùng đường chiếu và cùng gặp mặt ảnh
ortho|Để đọc đúng độ dài một cạnh qua hình chiếu vuông góc, cạnh phải thế nào với mặt ảnh|Song song mặt ảnh|Vuông góc mặt ảnh|Thành phần dọc hướng chiếu bị bỏ nên không được có phần đó
ortho|Vì sao bản vẽ kỹ thuật thường cần nhiều hình chiếu|Mỗi hình bỏ một phương sâu|Mỗi hình chỉ dùng một màu|Hai điểm khác độ sâu có thể trùng ảnh trong một hướng
iso|Ba trục dương trong hình trục đo đều đối xứng cách nhau góc nào|120°|90°|Ba góc bằng nhau cùng chia trọn vòng 360°
iso|Nhìn vuông góc theo hướng (1,1,1), chiều dài ảnh của cạnh đơn vị dọc Ox bằng bao nhiêu|√(2/3)|1|Bình phương thành phần bị bỏ là 1/3 nên còn 2/3
iso|Đoạn chéo song song hướng nhìn có cùng hệ số co với ba trục chính không|Không|Có|Trục đo đều chỉ cam kết hệ số bằng nhau cho ba hướng trục
oblique|Chiếu xiên lên Oxy với độ dời L theo góc 0°, thành phần nào tăng khi L dương|x|y|Cosin 0 bằng 1 và sin 0 bằng 0
oblique|Trong công thức x′ = x + L cosφ, y′ = y + L sinφ, chiều dài độ lệch trên ảnh bằng gì khi L ≥ 0|L|L²|Căn tổng bình phương dùng cos²φ + sin²φ = 1
oblique|Muốn cạnh sâu dài 8 được vẽ thành 4 trên ảnh, chọn hệ số rút gọn nào|1/2|2|Tỉ số độ dài ảnh trên độ dài vật là 4/8
perspective|Mắt O, nhìn +z. Giữ f, tăng cả độ sâu lẫn chiều rộng vật phẳng song song mặt ảnh gấp đôi. Kích thước ảnh đổi thế nào|Giữ nguyên|Tăng gấp đôi|Trong fW/z, hai thừa số 2 triệt tiêu
perspective|Hai cây cùng cao, cây xa có chiều cao ảnh bằng 1/3 cây gần. Tỉ số độ sâu xa trên gần khi cùng tiêu cự là gì|3|1/3|Kích thước ảnh tỉ lệ nghịch với độ sâu trục nhìn
perspective|Thay đổi tiêu cự khi giữ tâm chiếu có tạo ra thị sai do đổi vị trí mắt không|Không|Có|Tia đi từ mắt qua từng vật không đổi, chỉ vị trí trên mặt ảnh đổi
vanish|Một họ đường song song mặt ảnh có điểm tụ hữu hạn không|Không|Có|Hướng không có thành phần sâu nên các hình chiếu song song vẫn song song
vanish|Hộp có đúng hai phương cạnh song song mặt ảnh. Còn bao nhiêu điểm tụ hữu hạn của ba hướng chính|1|2|Chỉ phương còn lại có thành phần sâu
vanish|Ba điểm tụ của hình hộp có đòi hỏi ba camera khác nhau không|Không|Có|Một tâm chiếu vẫn tạo các điểm tụ khác nhau theo hướng cạnh
divide|Mắt ở (0,0,c), mặt ảnh z = 0. Khi z = c thì w bằng gì|0|1|Thế vào 1 − z/c được 0 nên không chia hữu hạn
divide|Với w = 0,25, thao tác chia x cho w tương đương gì|Nhân x với 4|Chia x cho 4|Lấy nghịch đảo 1/0,25 = 4
center-project|Bài chóp trang 31, tâm (11,11,11), đáy z = 5. Tham số từ tâm tới mặt z = 0 cho mọi đỉnh đáy là gì|11/6|6/11|Giải 11 + t(5−11) = 0
center-project|Ở bài chóp, A(5,5,5) và tâm (11,11,11) cho ảnh A trên z = 0 tại đâu|Gốc O|(5,5,0)|Đường ngắm có x = y = z nên khi z bằng 0 cả hai thành phần cũng bằng 0
camera|Vectơ từ vị trí mắt E tới điểm nhìn T được tính thế nào|T − E|E + T|Dịch gốc về mắt làm điểm đích có tọa độ T − E
camera|Giữ nguyên vị trí và hướng nhìn, chỉ xoay hướng lên quanh trục nhìn. Ảnh thay đổi ra sao|Xoay quanh tâm khung|Mọi vật xa dần|Hai trục trên mặt ảnh xoay trong khi khoảng cách nhìn giữ nguyên
camera|Nếu cả cảnh và camera cùng dịch một vectơ, các điểm trong hệ camera có đổi không|Không|Có|Hiệu vị trí vật trừ mắt giữ nguyên, cơ sở vẫn như trước
volume|Một cửa sổ chữ nhật được kéo theo hướng vuông góc giữa hai mặt cắt song song sinh khối gì|Hộp chữ nhật|Hình chóp có đỉnh tại mắt|Mọi tiết diện có cùng hình và tâm nằm trên đường vuông góc
volume|Đổi giới hạn xa của khối trực giao có đổi tỉ lệ x,y khi giữ cửa sổ không|Không|Có|Hai giới hạn sâu chỉ thay khoảng z được chấp nhận và chuẩn hóa
frustum|Vì sao mặt gần của khối phối cảnh thường đặt cách mắt một khoảng dương|Tránh tiết diện suy biến tại mắt|Để tia chiếu thành song song|Bề rộng lát ở khoảng cách 0 bằng 0
frustum|Ở cùng góc mở và tâm chiếu, độ sâu tăng gấp ba thì diện tích lát song song mặt ảnh gấp mấy lần|9|3|Cả chiều rộng và chiều cao gấp ba
fov|Giữ nguyên cảm biến, tăng tiêu cự làm góc nhìn thế nào|Hẹp hơn|Rộng hơn|Nửa góc có tan bằng nửa kích thước cảm biến chia cho tiêu cự
fov|Góc nhìn dọc 60°, trong công thức nửa chiều cao phải dùng tan của góc nào|30°|60°|Trục giữa chia lát đối xứng thành hai tam giác vuông
fov|Khung tỉ lệ 16/9 có chiều cao lát là 9, chiều rộng là gì|16|9/16|Lấy chiều cao nhân tỉ lệ rộng trên cao
normal|Hai cạnh cho tích có hướng bằng 0. Có nên chia kết quả cho độ dài để lấy pháp tuyến không|Không|Có|Tam giác suy biến không cho hướng pháp tuyến duy nhất
normal|Lấy trung bình các pháp tuyến đỉnh ở hai mặt gặp nhau tại cạnh sắc có thể gây gì|Làm cạnh trông tròn|Tách đôi hình học|Chia sẻ hướng trung gian làm ánh sáng biến đổi mượt qua cạnh
normal|Muốn pháp tuyến đơn vị theo hướng (1,1,1), phải chia vectơ cho gì|√3|3|Độ dài là căn của 1 + 1 + 1
cull|Mặt có N·V = 0 với V từ mặt tới mắt. Góc giữa hai hướng khác 0 là gì|90°|180°|Tích bằng 0 báo vuông góc, tức trường hợp nhìn lướt
cull|Bài trang 49, A(1,0,0), mắt (5,5,5), N(1,1,1). N chấm vectơ từ A tới mắt bằng bao nhiêu|14|−14|Vectơ đúng là (4,5,5), cộng ba thành phần được 14
cull|Mô hình là một tờ giấy mỏng cần hiện cả hai phía, có nên bỏ vô điều kiện mọi mặt quay lưng không|Không|Có|Chỉ một mặt hình học có thể biểu diễn cả hai phía cần thấy
hidden|Lọc mặt sau có đủ để loại một biển báo quay về mắt nhưng nằm sau bức tường không|Không|Có|Phải kiểm tra che khuất giữa hai đối tượng
hidden|Xét từng vị trí mẫu để so sánh ứng viên thuộc nhóm phương pháp nào|Không gian ảnh|Chỉ không gian đối tượng|Đơn vị so sánh là pixel sau chiếu
painter|Không dùng kiểm tra sâu, hai mặt đục cùng phủ một điểm, muốn thấy mặt gần thì vẽ mặt nào cuối|Mặt gần|Mặt xa|Lần ghi cuối thay màu lần trước
painter|Ba vật che nhau theo chu kỳ, cách nào có thể phá chu kỳ để sắp thứ tự|Chia mặt thành các mảnh|Chỉ đổi màu nền|Các phần của một mặt có thể cần nằm ở các vị trí khác nhau trong thứ tự vẽ
zbuffer|Dùng LESS và độ sâu hợp lệ 0 đến 1. Khởi tạo 0 gây hậu quả gì|Mọi mảnh hợp lệ đều trượt|Mọi mảnh đều qua|Không có độ sâu hợp lệ nào nhỏ hơn 0
zbuffer|Đổi từ LESS sang LEQUAL, hai mảnh bằng sâu và cùng qua, mảnh nào giữ màu khi bật ghi|Mảnh sau|Mảnh trước|Phép so mới cho phép ghi đè khi bằng nhau
zbuffer|Mỗi khung mới chỉ xóa màu, giữ nguyên sâu của khung cũ. Rủi ro là gì|Vật cũ vô hình vẫn chặn vật mới|Màu tự pha trộn đúng|Độ sâu cũ vẫn tham gia phép so
zbuffer|Bộ đệm sâu 16 bit cho 1000 pixel không đệm chiếm bao nhiêu byte|2000|16000|16 bit tương đương 2 byte cho mỗi vị trí
bsp|Một đa giác có đỉnh ở cả hai phía mặt chia thì phải làm gì|Tách theo đường giao|Đưa nguyên vào cả hai nhánh|Mỗi nhánh chỉ đại diện cho một nửa không gian
bsp|Tại sao chọn mặt chia cân đối thường có lợi|Giảm độ sâu cây trong trường hợp thuận lợi|Tăng độ phân giải màu|Chia đều giúp tránh một chuỗi nút chỉ có một con dài
bsp|Theo cây trang 57, đa giác 5 sau khi chia bởi 3 được ký hiệu ra sao|5a và 5b|1 và 2|Hai phần của cùng đa giác được đặt ở hai nửa không gian đối nhau
bsp-order|Mắt ở trước mặt chia, muốn vẽ xa trước. Nhánh nào được duyệt đầu|Sau mặt chia|Cùng phía mắt|Mọi tia từ mắt tới nhánh đối diện phải qua mặt chia
bsp-order|Khi đệ quy xuống nút con cần phân loại mắt theo mặt nào|Mặt chia của nút con|Chỉ mặt gốc|Mỗi nút định nghĩa cặp nửa không gian riêng
bsp-order|Cây có một nút giữa và hai lá. Đổi mắt sang phía đối diện tại gốc làm hai lá đổi gì trong thứ tự xa trước|Đổi vị trí đầu và cuối|Luôn giữ nguyên|Nhánh xa và gần đổi vai trò, mặt gốc vẫn nằm giữa
ambient|Nếu Ia khác 0 nhưng vật liệu ka bằng 0 thì thành phần nền là gì|0|Ia|Tích Ia nhân ka triệt tiêu
ambient|Mô hình chỉ có nền hằng và một vật liệu đồng nhất có thể hiện độ cong qua biến thiên ánh sáng không|Không|Có|Công thức nền không chứa pháp tuyến từng điểm
attenuate|Tại khoảng cách 0 có thể áp dụng trực tiếp công thức chia D² không|Không|Có|Mẫu số triệt tiêu, phải giới hạn miền mô hình hoặc có quy tắc khác
attenuate|Nguồn được mô hình hóa bằng hướng song song cố định. Có tự động chia cho độ dài vectơ hướng bình phương để làm yếu đèn không|Không|Có|Độ dài vectơ biểu diễn hướng không phải khoảng cách vật lý
lambert|Khi L và N đơn vị ngược nhau, vì sao không giữ giá trị −1 làm hệ số sáng|Đèn ở sau mặt, phần trực tiếp bằng 0|Vì phải lấy trị tuyệt đối thành 1|Chặn dưới bằng 0 tránh ánh sáng âm ở mặt không nhận đèn
lambert|Giữ cường độ và vật liệu, phần khuếch tán lớn nhất ở góc nào giữa N và L|0°|90°|Cosin đạt 1 khi hai hướng trùng nhau
diffuse|Tại sao có thể thay AB × AC bằng AB × BC khi tìm pháp tuyến tam giác|BC = AC − AB|BC luôn bằng AC|Khai triển theo phân phối và dùng AB × AB bằng 0
diffuse|Trong ví dụ hướng (√2,3,4), độ dài dùng để chuẩn hóa là bao nhiêu|3√3|√29|Tổng bình phương là 2 + 9 + 16 = 27
flat|Cùng một mặt phẳng tô phẳng, số lần cần đánh giá màu đại diện nếu chỉ một vật liệu là bao nhiêu|Một lần cho mặt|Bắt buộc mỗi pixel một lần|Mọi điểm trên mặt dùng chung kết quả đại diện
gouraud|Bài trang 76, bốn góc hình chữ nhật có cường độ 8,9,2,4. Nội suy song tuyến tại tâm được bao nhiêu|5,75|11,5|Lấy trung bình hai cặp rồi lấy trung bình lần nữa, mỗi góc có trọng số 1/4
gouraud|Nội suy tuyến tính các màu đỉnh trên miền trong tam giác có vượt cực đại kênh ở đỉnh không|Không|Có|Mỗi kênh là tổ hợp có trọng số không âm tổng bằng 1
phong|Hai pháp tuyến đối nhau nội suy đều. Có thể chuẩn hóa kết quả trực tiếp không|Không|Có|Tổng hai vectơ đối nhau bằng 0, cần tách mặt hoặc quy định hướng thay thế
phong|Một chương trình tính mô hình phản xạ Phong ở đỉnh rồi nội suy màu. Cách tô đang dùng là gì|Gouraud|Tô bóng Phong|Tên mô hình phản xạ không quyết định nơi đánh giá ánh sáng
control|Dời mọi điểm điều khiển của một đường Bézier cùng vectơ v, đường dịch thế nào|Cùng v|Nhân v với số điểm|Tổng các trọng số bằng 1 nên các phần dịch cộng thành v
control|Điểm đo có nhiễu mạnh, muốn làm trơn thay vì đi qua mọi mẫu nên ưu tiên gì|Xấp xỉ|Nội suy bắt buộc từng điểm|Xấp xỉ cho phép sai lệch nhỏ để giảm dao động
interpolate|Hai dữ kiện khác vị trí nhưng gán cùng giá trị t có thể cùng được nội suy bởi một hàm đơn trị P(t) không|Không|Có|Mỗi giá trị tham số chỉ trả về một điểm
interpolate|Nội suy tuyến tính giữa hai điểm khác nhau tại t = 0 cho điểm nào|Điểm đầu|Điểm cuối|Trọng số đầu bằng 1, trọng số cuối bằng 0
cubic|Đạo hàm của đa thức bậc ba thật sự có bậc mấy|2|3|Hạng at³ trở thành 3at²
cubic|Một đường đa thức bậc ba trong 3D viết riêng x,y,z có bao nhiêu hệ số vô hướng trước khi ràng buộc|12|4|Mỗi tọa độ có bốn hệ số độc lập
cubic|Với p(t) = k₀ + k₁t + k₂t² + k₃t³, hệ số nào bằng đạo hàm tại 0|k₁|k₀|Đạo hàm là k₁ + 2k₂t + 3k₃t²
hermite|Khi đạo hàm đầu của Hermite bằng vectơ không, có thể suy hướng tiếp tuyến duy nhất chỉ từ đạo hàm bậc nhất không|Không|Có|Vectơ không không xác định được hướng, cần xét thông tin bậc cao hơn
hermite|Giữ hướng đạo hàm đầu và tăng độ dài gấp đôi thay đổi gì tại đầu đoạn|Tốc độ theo tham số|Vị trí điểm mút|Độ lớn đạo hàm đo tốc độ đi dọc đường theo t
hermite|Nối hai đoạn Hermite cùng thang tham số để liên tục C¹ tại điểm chung, cần thêm gì ngoài trùng vị trí|Đạo hàm hai phía bằng nhau|Chỉ cùng độ dài cung|Ghép C¹ cần cả hướng và độ lớn đạo hàm khớp
hermite|Đa thức cơ sở nhân vị trí đầu của Hermite chuẩn có giá trị nào tại t = 1|0|1|Tại cuối chỉ hệ số của vị trí cuối mới bằng 1
bezier|Bảy điểm điều khiển cho biểu diễn Bézier chuẩn bậc danh định nào|6|7|Chỉ số đầu là 0 nên chỉ số cuối là 6
bezier|Dựng de Casteljau bậc ba cần bao nhiêu phép nội suy hai điểm cho một t|6|3|Ba tầng lần lượt cần 3, 2 và 1 phép
bezier|Đảo ngược danh sách điểm điều khiển làm đổi tham số ra sao|t thành 1 − t|t thành t²|Các trọng số Bernstein đối xứng khi đảo chỉ số và thay t bằng 1 − t
linear|Đạo hàm Bézier tuyến tính có phụ thuộc t không|Không|Có|Đạo hàm của P₀ + t(P₁ − P₀) là vectơ cố định
linear|Hai điểm điều khiển tuyến tính trùng nhau, độ dài quỹ tích bằng gì|0|1|Mọi giá trị t đều cho cùng một vị trí
quadratic|Trọng số tay nắm giữa 2t(1−t) đạt lớn nhất tại đâu|t = 1/2|t = 1|Viết lại thành 1/2 − 2(t − 1/2)²
quadratic|Dời tay nắm giữa lên 10, hai mút giữ nguyên. Điểm tại t = 1/2 lên bao nhiêu|5|10|Tại giữa tham số, tay nắm chỉ có trọng số 1/2
bez3|Với Bézier bậc ba, vectơ tiếp tuyến cuối khi t tăng có hướng nào nếu hai điểm cuối khác nhau|P₃ − P₂|P₂ − P₃|Đạo hàm tại 1 bằng ba lần hiệu cuối trừ áp cuối
bez3|Từ Hermite có đạo hàm đầu T, tay nắm đầu của Bézier bậc ba đặt ở đâu|P₀ + T/3|P₀ + 3T|Giải 3(P₁ − P₀) = T
bez3|Hai tay nắm trong trùng nhau có bắt buộc hai mút trùng theo không|Không|Có|Các mút vẫn là hai dữ kiện riêng
bernstein|Bậc 4, hệ số tổ hợp C(4,2) bằng bao nhiêu|6|4|Có 4 × 3 cách chọn có thứ tự, chia 2 vì thứ tự không quan trọng
bernstein|Tổng trọng số Bernstein bậc n trên [0,1] bằng gì|1|n|Khai triển (t + 1 − t)ⁿ cho tổng đó
bernstein|Tại t = 0 với n dương, trọng số duy nhất khác 0 có chỉ số nào|0|n|Mọi hạng chứa t mũ dương đều bằng 0
hull|Bao lồi toàn bộ tay nắm nằm bên trái cửa sổ. Có thể loại cả đường Bézier chuẩn trên [0,1] không|Có|Không|Đường nằm trọn trong bao lồi nên không thể tới cửa sổ
hull|Ngoại suy Bézier tại t lớn hơn 1 còn được bảo đảm nằm trong bao lồi không|Không|Có|Một số trọng số có thể âm, ngay đường tuyến tính cũng có thể vượt mút
surface|Giữ v cố định và thay u, quỹ tích trên mảnh mặt thường là gì|Đường đẳng tham số|Toàn bộ mảnh hai chiều|Chỉ còn một biến độc lập
surface|Đường cong trong 3D cần mấy tham số độc lập để lần theo một nhánh thông thường|1|3|Ba tọa độ có thể là ba hàm của cùng một biến
patch|Trọng số điểm (i,j) của mặt Bézier tích tensor được ghép ra sao|Nhân hai trọng số một chiều|Cộng hai trọng số|Nội suy theo một hướng rồi theo hướng kia làm các hệ số nhân nhau
patch|Khi u = 0, nhóm điểm nào quyết định biên mặt chuẩn|Hàng chỉ số u bằng 0|Mọi hàng đều nhau|Mọi đa thức cơ sở theo u trừ chỉ số 0 đều triệt tiêu
patch|Mặt bậc ba theo cả hai phương, mỗi đường biên có mấy điểm điều khiển|4|16|Mỗi cạnh lưới chứa một hàng hoặc cột bốn điểm
roof|Ví dụ mái, từ z = 0 tới 100 cách 20, có mấy lớp kể cả hai đầu|6|5|Năm khoảng gồm sáu mốc
roof|Tại sao phải giải hệ để mái đi qua các điểm mẫu đã đo|Tay nắm trong không nhất thiết nằm trên đường|Mọi tay nắm đều là điểm nội suy|Dùng ma trận trọng số tại các tham số đo để tìm điểm điều khiển
tess|Muốn giảm sai số xấp xỉ với số mặt hạn chế, ưu tiên chia dày ở đâu|Vùng độ cong cao|Mặt phẳng đều|Dây cung dài lệch bề mặt nhiều hơn ở vùng cong mạnh
tin|Địa hình có đỉnh nhọn cục bộ phù hợp lưới nào nếu cần tăng mật độ riêng tại đỉnh|TIN|Lưới bước cố định bắt buộc|Tam giác không đều cho phép phân bố mẫu theo địa hình
tin|Ba điểm địa hình có hình chiếu đáy thẳng hàng có tạo được một ô TIN có diện tích đáy dương không|Không|Có|Định thức tọa độ đáy bằng 0 nên ô suy biến
voronoi|Ba điểm sinh không thẳng hàng và không có điểm khác. Điểm chung ba vùng là gì|Tâm đường tròn ngoại tiếp|Luôn là trọng tâm|Giao các trung trực có cùng khoảng cách tới ba điểm
voronoi|Khi thêm một điểm sinh mới, miền gần nhất của một điểm cũ có thể rộng hơn không|Không|Có|Miền cũ phải thỏa thêm một bất đẳng thức khoảng cách
bezier-tangent|Bài trang 37, ba hiệu hoành độ liên tiếp đều là 4. x′ tại t = 1/4 bằng bao nhiêu|12|4|Tổng trọng số bậc hai bằng 1, nhân kết quả 4 với bậc 3
gl|Tiền tố nào thuộc thư viện tiện ích GLU trong ví dụ hướng nhìn|glu|glut|gluLookAt thuộc GLU, glut dành cho bộ công cụ cửa sổ
gl|Mô phỏng web tô tam giác bằng SVG có trực tiếp thực thi lệnh OpenGL cổ điển không|Không|Có|Mô phỏng tính trạng thái tương đương rồi dựng hình trong trình duyệt
gltype|Trong glVertex2d, d chỉ điều gì|Kiểu double|Số chiều|Chữ số 2 mới cho biết có hai thành phần tọa độ
gltype|glColor3fv(p) nhận ba tham số số thực rời hay một con trỏ tới dãy|Một con trỏ|Ba số rời|Hậu tố v chọn phiên bản nhận mảng
glut|Thao tác nào phải làm trước khi gọi lệnh vẽ cần ngữ cảnh hiện hành trong ví dụ GLUT|Tạo cửa sổ|Đổi bộ đệm|Cửa sổ GLUT thiết lập ngữ cảnh để nhận các lệnh
glut|Sau khi đăng ký các callback, hàm nào bắt đầu vòng lặp sự kiện|glutMainLoop|glutInitWindowSize|Hàm đặt kích thước chỉ cấu hình cửa sổ sắp tạo
callback|Hàm nào đăng ký vẽ lại khi cửa sổ cần hiển thị|glutDisplayFunc|glutMouseFunc|Hàm chuột tiếp nhận nút và tọa độ, display chịu trách nhiệm vẽ
callback|Khi trạng thái thay đổi, glutPostRedisplay làm gì|Yêu cầu vẽ lại|Đặt ma trận về đơn vị|Vòng sự kiện sẽ gọi hàm hiển thị khi xử lý yêu cầu
callback|Muốn cập nhật viewport khi đổi kích thước cửa sổ thì đăng ký ở đâu|glutReshapeFunc|glutKeyboardFunc|Reshape nhận chiều rộng và chiều cao mới
double|Trong GLUT_DOUBLE, gọi gì sau khi dựng xong khung sau|glutSwapBuffers|Chỉ glClear|Đổi vai trò bộ đệm giúp ảnh vừa hoàn tất được trình bày
double|Nếu chương trình gọi glFlush thì có đồng nghĩa đã đổi hai vùng đệm không|Không|Có|Đẩy lệnh thực thi khác với yêu cầu đổi bộ đệm
clear|Muốn đặt lại cả màu lẫn độ sâu, ghép hai cờ GL_COLOR_BUFFER_BIT và GL_DEPTH_BUFFER_BIT bằng gì|OR theo bit|AND theo bit|Hai cờ dùng các bit riêng, OR giữ cả hai
clear|Đã xóa nền đen rồi mới đặt màu xóa đỏ. Vùng trống trước lần xóa tiếp còn màu gì|Đen|Đỏ|Thay trạng thái màu xóa không ghi lại các pixel vừa xóa
begin|GL_LINE_STRIP nhận 5 đỉnh phân biệt. Có bao nhiêu đoạn|4|5|Chỉ nối các cặp liên tiếp và không khép kín
begin|GL_LINE_LOOP với 5 đỉnh khác nhau thêm cạnh nào so với GL_LINE_STRIP|Cuối về đầu|Đầu đến đỉnh thứ ba|Chế độ vòng tự nối lại điểm xuất phát
begin|GL_TRIANGLE_STRIP với 6 đỉnh không suy biến tạo bao nhiêu tam giác|4|2|Sau hai đỉnh đầu, mỗi đỉnh mới hoàn thành một tam giác
begin|GL_TRIANGLE_FAN dùng chung đỉnh nào của chuỗi cho mọi tam giác|Đỉnh đầu|Đỉnh cuối|Mỗi tam giác gồm tâm đầu và hai đỉnh kế tiếp trên vành
vertex|glVertex2f(x,y) có z và w mặc định nào|(0,1)|(1,0)|Hai thành phần còn thiếu được hoàn thành để tạo một điểm hữu hạn trên Oxy
vertex|Có được gọi glLoadIdentity giữa glBegin và glEnd trong kiểu tức thời cổ điển không|Không|Có|Thay ma trận phải thực hiện ngoài khối gửi đỉnh
solid|Giữ bán kính cầu GLUT, tăng slices và stacks tác động chủ yếu đến gì|Độ mịn của lưới|Vị trí tâm|Hai tham số điều khiển độ chia theo hai hướng
solid|Vì sao kết quả trang 21 thấy lưới còn trang 33 là đĩa màu đặc ở hình chiếu cầu|Chọn Wire và Solid khác nhau|Chỉ vì thay bán kính|Kiểu Wire vẽ đường còn Solid phủ đa giác
glmatrix|Thiết lập chiếu xong, trước khi điều khiển vật cần chọn ngăn nào|GL_MODELVIEW|GL_PROJECTION|Nếu quên đổi, phép quay vật bị ghép vào ma trận chiếu
identity|Không nạp lại đơn vị đầu mỗi khung và cứ nhân thêm quay 10° cùng trục. Sau ba khung từ I, góc tích lũy là gì|30°|10°|Trạng thái ma trận còn giữa các lần vẽ
projection|glOrtho với left bằng right có tạo phép chiếu hợp lệ không|Không|Có|Khoảng ngang bằng 0 làm hệ số chuẩn hóa không xác định
glpersp|Đối số fovy của gluPerspective nhận đơn vị gì|Độ|Radian|Hàm GLU này quy định góc mở dọc theo độ
glpersp|Thiết lập gần 0 và xa 50 cho gluPerspective có hợp lệ không|Không|Có|Khoảng cách mặt gần phải dương và nhỏ hơn xa
viewport|Chia cửa sổ thành hai góc nhìn cạnh nhau, thao tác nào chọn vùng nhận của mỗi lần vẽ|glViewport|glColor|Viewport quy định hình chữ nhật ánh xạ từ NDC
stack|Nếu chỉ còn một ma trận trong ngăn hiện hành, gọi glPopMatrix gặp lỗi gì|Tràn dưới|Tràn trên|Không thể bỏ ma trận đáy
rgba|Sau glColor4f đặt alpha 0,2, gọi glColor3f hợp lệ thì alpha hiện hành là gì|1|0,2|Phiên bản ba kênh ngầm đặt kênh thứ tư về 1
glcolor|Không chiếu sáng, glColor3ub(255,0,0) tương ứng lệnh float nào|glColor3f(1,0,0)|glColor3f(0,1,0)|Chuẩn hóa từng byte cho 255, giữ thứ tự đỏ trước
shade|Ba đỉnh có cùng màu, GL_SMOOTH có tự tạo dải chuyển màu trong tam giác không|Không|Có|Nội suy của một đại lượng hằng vẫn là hằng
shade|GL_SMOOTH của tài liệu có tự biến thành tô Phong theo pixel không|Không|Có|Tuyến cố định nội suy màu đã tính ở đỉnh
select|Hàm nào cung cấp vùng nhớ nhận bản ghi trước khi vào chế độ chọn|glSelectBuffer|glClearColor|Bản ghi cần mảng số nguyên đủ chứa kết quả
pick|Sau khi nạp I cho phép chiếu chọn, ma trận vùng chọn cần nhân trước hay sau lệnh lập phép chiếu chính để có tích Pick × Projection|Trước|Sau|OpenGL ghép ma trận mới về phía phải
names|Ngăn tên [2,4] nhận glLoadName(9). Kết quả là gì|[2,9]|[2,4,9]|Load thay phần tử trên cùng, Push mới thêm cấp
hit|Khi cần chọn đối tượng trúng gần nhất theo độ sâu nhỏ là gần, so trường nào|Độ sâu cực tiểu|Số lượng tên|Số tên cho biết độ dài dữ liệu phân cấp, không phải khoảng cách
glmouse|Con trỏ GLUT có y = 0 ở đâu trong cửa sổ|Phía trên|Phía dưới|Khi đổi sang gốc dưới phải phân biệt tọa độ liên tục với chỉ số hàng
`
