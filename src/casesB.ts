export const casesB=`
primitive|Lưu một điểm màu trên mặt phẳng cần tách gì khỏi vị trí|Thuộc tính màu|Hoành độ|Màu có thể đổi trong khi cả hai tọa độ giữ nguyên
primitive|Ba điểm thẳng hàng có tạo được tam giác diện tích dương|Không|Có|Chiều cao ứng với cạnh bất kỳ bằng 0
primitive|Biểu diễn hình hộp bằng danh sách đỉnh dùng chung giúp giảm gì|Lặp tọa độ|Số cạnh hình học|Nhiều cạnh có thể tham chiếu cùng một vị trí
coord|Tăng x thế giới một đơn vị, ảnh dịch sang trái. Dấu tỉ lệ ngang là gì|Âm|Dương|Hai chiều tăng ngược nhau nên hệ số đổi trục âm
coord|Đổi chiều y bằng cách chỉ lấy −y có đủ khi gốc cũng đổi từ dưới lên trên của ảnh cao 100 không|Không|Có|Cần thêm độ dời để hàng dưới chuyển tới 99
coord|Ánh xạ [10,30] vào [0,100]. Giá trị 15 đi về đâu|25|75|Trừ 10 trước khi nhân tỉ lệ 100/20
coord|Tỉ lệ theo x gấp đôi tỉ lệ y có thể biến hình tròn thành gì|Elip|Mọi hình vẫn tròn|Hai bán kính bằng nhau trong thế giới thành khác nhau trên màn
segment|Khi t ngoài [0,1] và hai mút khác nhau, P(t) thuộc đâu|Đường kéo dài|Nội đoạn|Một trọng số nội suy trở thành âm
segment|Sửa thứ tự hai mút mà muốn giữ đúng điểm P(t), dùng tham số nào|1 − t|−t|Phần đường đi từ đầu cũ trở thành phần còn lại từ đầu mới
segment|Phương trình y = mx + b với m hữu hạn bỏ sót đoạn nào|Đứng|Ngang|Một x có thể đi kèm nhiều y trên đường đứng
segment|A trùng B, P(t) mô tả gì|Một điểm|Một đường thẳng vô hạn|Vectơ B − A bằng 0 nên t không còn tác dụng
polyline|Đóng kín đường A,B,C,D với bốn đỉnh khác nhau cần thêm đoạn nào|DA|AC|Đóng kín nối mút cuối về đầu, AC chỉ là đường chéo
polyline|Ghi hai đỉnh liên tiếp trùng nhau tạo cạnh thế nào|Độ dài 0|Độ dài 1|Cả hai hiệu tọa độ bằng 0, cần tránh chia cho độ dài
polyline|Khi pha màu bán trong suốt, vì sao nên tránh ghi hai lần đỉnh nối|Độ phủ có thể thay đổi|Số tọa độ không đủ|Trộn hai lần thay đổi màu đã lưu sau lần đầu
stroke|Muốn nét dốc đứng dày lên theo phương ngang, bổ sung điểm theo trục nào|x|y|Độ dày phải trải ngang thay vì kéo dài dọc nét
stroke|Nét có bề rộng chẵn trên lưới tâm nguyên cần công bố thêm gì|Cách phân bố hai phía|Tần số CPU|Không thể chia đều số mẫu bổ sung lẻ sang hai bên tâm
stroke|Đổi màu đường biên có tự động đổi màu miền bên trong không|Không|Có|Kiểu tô miền và thuộc tính biên được đặt riêng
line|Tại cột có y lý tưởng 2,8, giữ hàng 2 gây sai số theo y bao nhiêu|0,8|0,2|Lấy trị tuyệt đối 2,8 − 2, còn 0,2 ứng với hàng 3
line|Vì sao không luôn tăng x đúng một khi độ dốc lớn hơn 1|Có thể bỏ qua hàng|Làm x không còn nguyên|Mỗi bước x sẽ vượt hơn một đơn vị y
line|Nếu ảnh lý tưởng dài chưa tới một pixel, hai đầu có thể cùng rơi vào một mẫu không|Có|Không|Ánh xạ sang lưới hữu hạn có thể gộp các vị trí gần nhau
dda|Tại sao ép kiểu số thực sang số nguyên sau khi cộng 0,5 có thể sai ở −1,7|Kết quả cắt về 0 là −1|Luôn ra −2|−1,7 + 0,5 là −1,2, cắt phần lẻ khác làm tròn gần nhất
dda|Vòng lặp x tăng và điều kiện x ≤ x cuối có xử lý trực tiếp đường từ phải sang trái không|Không|Có|Khi x đầu lớn hơn x cuối, vòng không chạy lần nào
dda|Gia số 1/3 lưu dấu phẩy động có thể gây vấn đề nào sau nhiều bước|Tích lũy sai số|Đổi dấu trục chắc chắn|Phần sai số biểu diễn có thể cộng dồn qua từng lần cập nhật
dda|Khi Δx = −Δy khác 0, độ lớn hai gia số DDA là gì|Đều 1|Đều 1/2|Số bước bằng trị tuyệt đối của từng hiệu
bresenham|Sau khi đổi trục cho đoạn dốc, cần làm gì khi ghi ảnh|Đổi lại thứ tự tọa độ|Giữ thứ tự tạm|Bộ đệm dùng hệ gốc, nếu không sẽ phản chiếu qua đường chéo
bresenham|Trong đoạn dốc âm đi sang phải, nhánh chéo tác động thế nào lên y|Giảm 1|Tăng 1|Trục phụ phải đi cùng dấu Δy
bresenham|Với hai đầu nguyên cực lớn, biến sai số nguyên có rủi ro gì|Tràn số|Tự tăng độ chính xác|Các lượng cộng chứa hai lần hiệu tọa độ, có thể vượt miền kiểu
bresenham|Tại sao chỉ xét hai ứng viên khi dốc từ 0 đến 1|Đường thật tăng tối đa một hàng mỗi cột|Đường thật luôn trùng lưới|Các hàng gần nhất liên tiếp chỉ giữ hoặc tăng một
decision|Quy ước d₀ = Δx − 2Δy với 0 ≤ Δy ≤ Δx. Khi d₀ dương, dốc so với 1/2 thế nào|Nhỏ hơn|Lớn hơn|Chia bất đẳng thức Δx > 2Δy cho 2Δx dương
decision|Vì sao có thể nhân chênh lệch khoảng cách với 2Δx khi Δx dương|Giữ dấu và khử mẫu|Đảo chiều so sánh|Nhân một lượng dương không đổi thứ tự hai số
decision|Đổi biến từ d sang −d nhưng giữ nguyên dấu bất đẳng thức sẽ gây gì khi hai ứng viên không hòa|Chọn nhánh ngược|Không thay đổi|Phải đảo phép so khi đảo dấu biểu thức
decision|Tịnh tiến cả hai mút cùng vectơ nguyên có đổi d₀ không|Không|Có|Hai hiệu tọa độ không phụ thuộc gốc
update|Với d = M − 2N ban đầu, hiệu giữa lượng cập nhật nhánh chéo và nhánh thẳng là gì|2M|2N|Nhánh thẳng cộng −2N, nhánh chéo cộng thêm 2M
update|Khi đoạn nằm ngang, d thay đổi ra sao theo quy ước M − 2N|Giữ nguyên|Giảm 2M|N bằng 0 và không đi chéo
update|Nếu chỉ cộng −2N ở mọi bước kể cả bước chéo thì sao với d âm và N dương|Dấu sẽ tiếp tục âm|Tự trở lại dương|Thiếu lượng bù nên tham số càng giảm và tiếp tục chọn chéo
update|Sau M bước có N bước chéo, tổng thay đổi d theo quy tắc −2N và bù 2M là bao nhiêu|0|2MN|M lần trừ 2N triệt tiêu N lần cộng 2M
tie|Đảo hai đầu đoạn có đúng một lần hòa và luôn tiến trục phụ khi hòa thì tập điểm có thể đổi không|Có|Không|Từ hai phía, bước tiến trục phụ mang hai dấu ngược nhau
tie|Đường y = x từ O có gặp hòa giữa hai hàng nguyên kề ở cột nguyên không|Không|Có|Mọi độ cao lý tưởng đều nguyên
tie|Trong đoạn độ dài trục chính M lẻ, mút nguyên, có thể có iN/M đúng bán nguyên không|Không|Có|Phương trình 2iN = M(2k+1) có hai vế chẵn lẻ khác nhau
midpoint|Với F = Δy·x − Δx·y cho đoạn qua O, F tại một điểm trên đường là gì|0|1|Thay tọa độ thỏa Δy·x = Δx·y làm hai hạng triệt tiêu
midpoint|Điểm thử giữa (x+1,y) và (x+1,y+1) là gì|(x+1,y+0,5)|(x+0,5,y+1)|Hai ứng viên chung cột nên chỉ lấy trung bình tung độ
midpoint|Với F = Δy·x − Δx·y, đi ngang một ô làm 2F tăng bao nhiêu|2Δy|2Δx|Chỉ x tăng một đơn vị nên hệ số của x quyết định sai phân
midpoint|Đi chéo (1,1), thay đổi F = Δy·x − Δx·y là gì|Δy − Δx|Δy + Δx|Cả hai biến tăng nhưng hệ số y mang dấu âm
midpoint|Khi đổi gốc tới A để tính F của đoạn AB, dữ kiện nào phải trừ A|Tọa độ điểm thử|Chỉ hệ số góc|Đường trong hệ mới đi qua O nên điểm thử phải ở cùng hệ
circle|Từ một điểm (a,a) với a dương, đổi dấu và hoán vị tạo bao nhiêu vị trí khác nhau|4|8|Hai thành phần bằng nhau nên đổi chỗ không sinh vị trí mới
circle|Điểm nằm ngoài trục và đường chéo cho bao nhiêu ảnh phân biệt nếu tính cả chính nó|8|4|Có hai hoán vị và bốn cách đặt dấu
circle|Đường tròn tâm C khác O nên thực hiện phép đối xứng ở hệ nào trước|Gốc tại C|Gốc màn hình bất kỳ|Đổi dấu phải tác động lên độ lệch so với tâm
circle|Tại r = 0, kết quả hợp lý của vẽ đường tròn nguyên là gì|Một điểm|Tám điểm phân biệt|Tất cả các ảnh đối xứng cùng trùng tâm
circle|Tại sao dừng tính cung đầu khi x vượt y|Đã sang cung có thể sinh đối xứng|Đã hết góc phần tư|Đường x = y chia góc phần tư thành hai phần tám
circle|Bán kính âm nhập từ người dùng nên được xử lý thế nào nếu miền quy định r ≥ 0|Báo giá trị không hợp lệ|Lặp tới khi y dương|Khởi tạo y = r giả thiết độ dài không âm
circle|Hai điểm có bình phương khoảng cách tới tâm bằng nhau luôn nằm trên cùng một đường tròn tâm ấy khi khoảng cách dương không|Có|Không|Khoảng cách không âm có cùng bình phương thì bằng nhau
bcircle|Bresenham tròn khởi tạo tại đỉnh trên, y hướng lên. Tọa độ nào ban đầu bằng 0|x|y nếu r dương|Bán kính thẳng đứng không có độ lệch ngang
bcircle|Với p = 3 − 2r và r nguyên, p đầu có thể bằng 0 không|Không|Có|Ba trừ một số chẵn luôn lẻ
bcircle|Ở (1,4), p dương. Theo Bresenham tròn tăng x, ứng viên tiếp là gì|(2,3)|(2,5)|Đi chéo về phía trục x làm giảm y
bcircle|Nhánh giữ y dùng tọa độ cũ x = 2. Lượng cộng 4x + 6 bằng bao nhiêu|14|18|Thế 2 trước khi tăng x
bcircle|Ở x = 2, y = 6, lượng cộng nhánh chéo 4(x−y)+10 là gì|−6|26|Hiệu x − y âm bốn, không lấy giá trị tuyệt đối
bcircle|Nếu tăng x trước khi tính 4x cũ + 6 thì phải dùng biểu thức nào theo x mới|4x mới + 2|4x mới + 10|Thay x cũ bằng x mới trừ 1
bcircle|Các lượng cộng của p tròn có giữ tính lẻ của p khởi tạo không|Có|Không|Cả 4x + 6 và 4(x−y) + 10 đều chẵn
midcircle|Hai ứng viên từ (x,y) trên cung đầu có hoành độ chung nào|x + 1|x|Đường được duyệt sang phải từng cột
midcircle|Với F = x² + y² − r², F âm mô tả điểm ở đâu|Trong đường tròn|Ngoài đường tròn|Bình phương khoảng cách tới tâm nhỏ hơn r²
midcircle|Điểm thử đúng giữa ứng viên E và SE có tung độ nào|y − 1/2|y + 1/2|Hai hàng là y và y − 1
midcircle|Từ F đầu = 5/4 − r, trừ hằng nào để được h đầu = 1 − r|1/4|1/2|Hiệu giữa hai biểu thức là 5/4 − 1
midcircle|Khi h nguyên bằng 0 và F = h + 1/4 thì chọn nhánh nào theo F âm mới giữ y|Giảm y|Giữ y|F bằng một phần tư, nằm ngoài đường tròn
midcircle|Tại sao gia số sau bước ngang là 2x + 3 theo x cũ|Lấy (x+2)² − (x+1)²|Lấy (x+1)² − x²|Điểm thử đầu đã nằm ở cột x + 1
midcircle|Sai phân của bình phương tung độ khi điểm thử từ y−1/2 xuống y−3/2 là gì|−2y + 2|2y − 2|Khai triển bình phương mới trừ cũ cho −3y + y + 2
midcircle|Đặt h = 1 − r, sau nhánh chéo ở điểm cũ (2,5), lượng cập nhật 2(x−y)+5 là bao nhiêu|−1|1|Giữ thứ tự x trừ y vì y giảm
midcircle|Miền duyệt x ≤ y có cần xét vị trí x = y nếu xuất điểm ở đầu vòng không|Có|Không|Nếu chạm đúng đường chéo, bỏ dấu bằng có thể mất các điểm trên đó
ellipse|Vì sao đổi chỗ x,y không phải đối xứng chung của elip a khác b|Hai trục có hệ số khác nhau|Đường bao không kín|x² và y² mang trọng số b² và a² khác nhau
ellipse|Điểm tổng quát ngoài hai trục của elip trục chuẩn cho mấy điểm khi chỉ đổi dấu|4|8|Có hai khả năng dấu mỗi trục, không tự hoán vị
ellipse|Với a ngang, b dọc, điểm bắt đầu phía trên của elip tâm O là gì|(0,b)|(0,a)|Thế x = 0 vào phương trình chuẩn thu được y² = b²
ellipse|Trong F = b²x² + a²y² − a²b², thành phần đạo hàm theo x là gì|2b²x|2a²x|Lấy đạo hàm riêng, hai hạng không chứa x biến mất
ellipse|Khi a²y = b²x tại điểm góc phần tư đầu có x,y dương, độ dốc tiếp tuyến bằng gì|−1|1|Vi phân ẩn cho y′ = −b²x/(a²y)
ellipse|Ở miền gần đỉnh trên, trục nào luôn tăng một ô theo chiều đi về phải|x|y|Tiếp tuyến nông nên tăng theo cột và chọn giữa hai hàng
ellipse|Ở miền gần đỉnh phải, trục nào luôn giảm một ô khi đi xuống|y|x|Tiếp tuyến dốc nên tiến theo hàng để không bỏ mẫu
ellipse|Trung điểm dùng cho miền hai khi chọn giữa S và SE là gì|(x+1/2,y−1)|(x+1,y−1/2)|Hai ứng viên chung hàng kế dưới và cách nhau một cột
ellipse|Nếu F tại điểm thử miền hai âm thì nên chọn gì khi đi về phía phải|SE|S|Trung điểm còn trong elip nên cần ra xa hơn theo x
ellipse|Tại bước chuyển miền có giữ nguyên điểm thử cũ để quyết định luôn không|Không|Có|Hai ứng viên đổi hướng nên phải tính lại giá trị tại trung điểm mới
ellipse|Với a = b dương, đường elip trở thành gì|Đường tròn|Đường thẳng|Chia phương trình cho a² được x² + y² = a²
ellipse|Nếu bán trục dọc bằng 0, nên xử lý giới hạn hình học nào|Đoạn ngang|Đoạn đứng|Mọi điểm giới hạn có y bằng 0 và x từ −a đến a
ellipse|Nếu tâm (3,4) và độ lệch (2,1), ảnh đối xứng qua trục đứng của elip là gì|(1,5)|(−5,5)|Đổi dấu độ lệch x trước rồi cộng tâm
ellipse|Với a = 4 và b = 2, F tại x = 1 và y = 1,5 bằng bao nhiêu|−24|24|Thay vào 4 × 1 + 16 × 2,25 − 64
arc|Muốn kiểm tra góc điểm với tâm C, vectơ nào làm đối số cho atan2|Điểm trừ C|C trừ điểm|Đảo vectơ làm lệch góc nửa vòng
arc|Tại sao dùng atan2(y,x) thay cho arctan(y/x) khi lọc cung|Phân biệt góc phần tư|Tăng bán kính|Tỉ số không phân biệt hai vectơ đối và còn gặp x bằng 0
arc|Góc −30° tương đương góc nào trong [0°,360°)|330°|30°|Cộng trọn một vòng vào góc âm
arc|Trùng hai góc đầu cuối có đủ để biết cung rỗng hay cả vòng không|Không|Có|Cần biết độ quét hoặc quy ước về vòng đầy
arc|Hai cung kề cùng ghi cả hai đầu có nguy cơ gì khi ghép|Lặp điểm nối|Đổi tâm tự động|Nên dùng khoảng nửa mở nếu chỉ muốn ghi mỗi đầu một lần
arc|Trong hệ màn hình y xuống, dùng trực tiếp atan2(y,x) khiến góc dương nhìn theo chiều nào|Kim đồng hồ|Ngược kim đồng hồ|Từ phải đi về y dương tức đi xuống
arc|Elip x = a cos t, y = b sin t. Khi a khác b, tham số t có luôn bằng góc cực nhìn từ tâm không|Không|Có|Tỉ số y/x có thêm hệ số b/a nên hai góc thường khác
arc|Độ dài cung tròn bán kính 4 và góc π/2 radian bằng bao nhiêu|2π|4π|Nhân bán kính với góc đo bằng radian
dash|Chuỗi mặt nạ 111000 có chu kỳ cơ bản bao nhiêu mẫu|6|3|Ba mẫu tiếp theo đảo trạng thái nên phải đi hết sáu mới lặp
dash|Nối hai đoạn, giữ nhịp mẫu dài 5 sau khi đã tiêu thụ 7 vị trí. Bit tiếp có chỉ số từ 0 nào|2|3|Lấy 7 chia dư cho 5
dash|Dùng cùng chu kỳ đếm pixel cho đường ngang và chéo 45° có cho cùng độ dài Euclid mỗi nhịp không|Không|Có|Bước chéo dài √2 trong khi bước ngang dài 1
dash|Khi muốn cả bề dày có chỗ đứt thẳng hàng, dùng bit cho từng dải ra sao|Cùng một bit cho cả dải|Dịch pha sau mỗi pixel ngang dải|Mỗi bit chỉ ứng với một bước trên đường tâm
dash|Mặt nạ toàn bit 1 tạo ra nét gì|Liền|Ẩn toàn bộ|Mọi mẫu đều được phép ghi
dash|Bắt đầu vẽ đoạn đã cắt mà muốn giữ nhịp nét gốc cần biết gì|Số bước đã bị bỏ ở đầu|Chỉ màu đường viền|Lấy số bước bị cắt theo modulo chu kỳ để xác định pha
clipping|Cắt xén có làm thay đổi mô hình gốc nếu chỉ dùng kết quả tạm để hiển thị|Không|Có|Mỗi khung nhìn có thể lấy một phần khác nhau từ cùng nguồn
clipping|Tại sao nên cắt đoạn trước khi sinh hàng triệu điểm ngoài màn hình|Tránh rời rạc hóa phần không hiện|Để thay đổi màu đoạn|Có thể bỏ phần ngoài bằng vài phép thử hình học
clipping|Hai đầu cùng thuộc một cửa sổ lồi thì phần giữa thế nào|Thuộc cửa sổ|Có thể ra ngoài|Định nghĩa tập lồi giữ mọi tổ hợp lồi của hai điểm
clipping|Hai đầu trong vùng chữ U có bảo đảm đoạn nối nằm trọn vùng không|Không|Có|Đoạn có thể đi qua khe giữa hai nhánh của miền lõm
clipping|Đoạn chỉ chạm góc cửa sổ đóng, phần giao là gì|Một điểm|Luôn rỗng|Góc thuộc miền và hai đầu sau cắt có thể trùng nhau
clipping|Giao đoạn và cửa sổ lồi có thể gồm hai đoạn rời có độ dài dương không|Không|Có|Giao của hai tập lồi vẫn lồi
code|AND hai mã bằng 0, OR khác 0. Có thể kết luận nhận ngay không|Không|Có|Không có biên vi phạm chung nhưng đoạn vẫn có thể lướt ngoài góc
code|Tại sao hai mã có bit trái cùng bật thì đoạn bị loại|Toàn đoạn nằm bên trái|Hai điểm cùng tung độ|Mọi hoành độ nội suy cũng nhỏ hơn biên trái
code|Với cửa sổ hợp lệ có thể có mã điểm bật đồng thời trái và phải không|Không|Có|Một số không thể vừa nhỏ hơn cận dưới vừa lớn hơn cận trên
code|Bốn đường biên chữ nhật chia mặt phẳng thành bao nhiêu vùng mở có mã khả dĩ|9|16|Ba trạng thái theo mỗi trục kết hợp thành 3 × 3
code|Sau khi thay mút bằng giao điểm, phải cập nhật gì trước lần thử OR tiếp theo|Mã vùng mút vừa thay|Thứ tự bit toàn hệ|Vị trí mới có thể còn vi phạm một biên khác
code|Bài trang 17, cửa sổ [−1,2] × [0,3], A(1,−2), B(1,4). Dùng bit trên 8, dưới 4. Cặp mã thập phân theo A,B là gì|(4,8)|(8,4)|Hai x đều ở trong, A vi phạm dưới và B vi phạm trên
code|Hai mã 1001 và 1010 cho AND bằng gì|1000|1011|Chỉ bit trên xuất hiện đồng thời nên loại ngay
intersection|Cắt đoạn đứng x = 1 từ y = −2 tới 4 vào [−1,2] × [0,3], hai đầu còn lại là gì|(1,0) và (1,3)|(0,1) và (3,1)|Giữ hoành độ và chặn tung độ vào khoảng cho phép
intersection|Đường song song biên x = c có hoành độ khác c. Số giao với đường biên vô hạn là bao nhiêu|0|1|Hoành độ không đổi nên không đạt giá trị c
intersection|Khi hai đoạn thẳng hàng chồng nhau, chỉ tìm một nghiệm bằng chia định thức có đủ không|Không|Có|Định thức bằng 0 và giao có thể là cả khoảng
intersection|Tìm giao hai đoạn theo hai tham số t,u, điều kiện nào cần sau khi giải hai đường không song song|Cả t,u trong [0,1]|Chỉ t trong [0,1]|Điểm có thể thuộc đoạn thứ nhất nhưng ngoài đoạn thứ hai
intersection|Cắt theo biên ngang, thành phần nào dùng làm mẫu trong t = (y biên − yA)/Δ|Δy|Δx|Giải phương trình yA + tΔy = y biên
polygon|Theo một biên, cạnh từ trong đi ra ngoài xuất gì|Chỉ giao điểm|Giao điểm và mút ngoài|Mút ngoài không thuộc phần giữ
polygon|Theo một biên, cạnh từ ngoài đi vào trong xuất theo thứ tự nào|Giao rồi mút trong|Mút trong rồi giao|Thứ tự đầu ra bám theo hướng đi của cạnh
polygon|Nếu cả hai đỉnh ở trong cùng nửa mặt giữ thì xuất gì cho cạnh có hướng|Đỉnh cuối|Cả hai đỉnh|Đỉnh đầu đã do cạnh trước xử lý
polygon|Nếu cả hai đỉnh ở ngoài cùng nửa mặt giữ thì xuất gì|Không có đỉnh|Hai giao điểm|Đoạn nằm hoàn toàn trong nửa mặt bị loại
polygon|Sau khi xử lý biên trái, dữ liệu vào bước biên phải là gì|Danh sách vừa xuất|Danh sách gốc chưa cắt|Dùng lại danh sách gốc sẽ bỏ mất ràng buộc vừa áp dụng
polygon|Tại sao phải xét cạnh từ đỉnh cuối về đầu|Đa giác đóng kín|Để đảo thứ tự mọi đỉnh|Cạnh đóng cũng có thể sinh giao điểm
polygon|Nếu danh sách trung gian rỗng, có cần tiếp tục tìm giao các biên còn lại không|Không|Có|Cắt tiếp tập rỗng luôn cho tập rỗng
polygon|Tam giác cắt mất một đỉnh, hai cạnh kề bị cắt tại hai điểm mới khác nhau. Còn mấy đỉnh|4|2|Giữ hai đỉnh cũ và thêm hai giao điểm
polymeet|Hai hình chữ nhật lồng hẳn nhau, không có giao cạnh. Giao hai miền là gì|Hình nhỏ|Tập rỗng|Cần thử chứa nhau khi không có đường biên cắt nhau
polymeet|Nhiều giao điểm trên một cạnh cần chèn theo thứ tự nào|Tham số tăng dọc cạnh|Độ lớn tung độ luôn tăng|Cạnh có thể đi xuống nên y tăng không phản ánh chiều duyệt
polymeet|Đoạn con không cắt thêm biên nào, thử trung điểm để làm gì|Phân loại trong hay ngoài|Đổi số cạnh của cửa sổ|Giữa hai giao liên tiếp, trạng thái giữ nguyên nếu không trùng biên
polymeet|Hai đa giác lõm giao nhau có thể tạo nhiều miền rời không|Có|Không|Các nhánh tách biệt có thể cắt cùng một dải ở các chỗ khác nhau
polymeet|Một cạnh nằm đúng trên cạnh kia cần xử lý ra sao|Tách trường hợp trùng biên|Giả sử luôn có một giao duy nhất|Có thể có vô số điểm chung hay đoạn chồng lấn
crossing|Tia từ điểm không thuộc biên cắt ngang 5 cạnh khác nhau, không qua đỉnh. Điểm ở đâu theo chẵn lẻ|Trong|Ngoài|Đi từ ngoài vào đảo trạng thái năm lần
crossing|Tia chỉ chạm đỉnh cực đại địa phương. Số lần đổi trạng thái theo modulo 2 là bao nhiêu|0|1|Tiếp xúc không xuyên từ bên này sang bên kia
crossing|Khi tia nằm dọc một cạnh, có nên đếm mọi điểm trên cạnh là một giao|Không|Có|Loại cạnh ngang khỏi phép đếm và xử lý điểm thuộc biên riêng
crossing|Nếu đỉnh có hai cạnh ở hai phía hàng thử, quy ước nửa mở tính đỉnh mấy lần|1|2|Một cạnh nhận đầu thấp và cạnh kia bỏ đầu cao
winding|Với đa giác đơn, điểm trong và thứ tự đỉnh thuận chiều kim đồng hồ, tổng góc theo quy ước dương ngược kim đồng hồ là gì|−360°|0°|Các tia thực hiện một vòng theo chiều âm
winding|Đảo thứ tự toàn bộ đỉnh làm gì với tổng góc có hướng|Đảo dấu|Luôn đưa về 0|Mỗi góc từ tia trước đến tia sau bị đảo chiều
winding|Cùng đường bao được đi hai lần cùng chiều quanh P. Số vòng khác 0 và luật chẵn lẻ có đồng ý không|Không|Có|Số vòng là 2 nhưng tính chẵn lẻ cho 0
winding|Điểm thử trùng đỉnh thì tại sao cần kiểm tra biên trước|Có vectơ độ dài 0|Tổng luôn là 180°|Tia từ điểm đến chính nó không có hướng xác định
flood|Hạt giống rơi đúng lên tường trong mô hình tô theo biên. Bước đầu nên làm gì|Dừng|Xóa tường|Màu biên là điều kiện chặn
flood|Tô thay màu cũ bằng chính nó, không có bảng đã thăm. Cần xử lý thế nào|Trả về ngay|Tiếp tục đệ quy|Ghi lại màu cũ không giúp phân biệt điểm đã xử lý
flood|Khi nào nên đánh dấu đã thăm để tránh nhiều lần đưa cùng ô vào hàng đợi|Ngay khi đưa vào|Sau khi xử lý hết miền|Hai ô láng giềng có thể cùng đề xuất một ô chưa đánh dấu
flood|Ô trung tâm lưới đủ lớn có thêm mấy láng giềng khi chuyển từ liên thông 4 sang 8|4|8|Bốn hướng chéo bổ sung cho bốn hướng cũ
flood|Vùng rất rộng khiến đệ quy lỗi dù còn bộ nhớ cấp phát động. Thay thế nào hợp lý|Dùng hàng đợi tường minh|Tăng số hướng tới vô hạn|Hàng đợi tránh chuỗi gọi hàm sâu trên ngăn xếp
flood|Chế độ tô theo màu hạt có đi qua một vệt khác màu không|Không|Có|Chỉ các ô cùng màu đích mới được mở rộng
flood|Một vùng trắng có đảo đỏ ở giữa. Muốn giữ nguyên đảo đỏ thì chọn phép thử nào|Chỉ nhận ô trắng|Nhận mọi ô không phải biên đen|Thử màu đích ngăn đổi các ô của đảo
flood|Khi hạt ở góc ảnh, cần kiểm tra gì trước khi đọc màu láng giềng|Chỉ số trong ảnh|Độ dài mọi cạnh đa giác|Một số hướng dẫn ra ngoài bộ đệm
scan|Hàng quét có các giao 9,1,6,4. Hai khoảng theo chẵn lẻ là gì|1–4 và 6–9|1–9 và 4–6|Sắp xếp tăng rồi ghép từng cặp
scan|Quét đa giác lồi, không chạm đỉnh và không trùng cạnh. Tối đa có mấy khoảng tô trên một hàng|1|2|Giao với một đường của miền lồi vẫn lồi
scan|Cạnh có Δx = 3 và Δy = 6. Sang hàng y+1, hoành độ giao tăng bao nhiêu|0,5|2|Độ tăng theo hàng là nghịch đảo hệ số góc, tức Δx/Δy
scan|Tại sao loại cạnh ngang khỏi công thức cập nhật giao theo hàng|Không thể chia cho Δy bằng 0|Cạnh ngang luôn nằm ngoài|Cạnh ngang còn có thể trùng cả đường quét
scan|Hoành độ hai giao là 2,2 và 5,8. Lấy tâm nguyên trong [trái,phải). Có bao nhiêu pixel|3|4|Chỉ 3,4,5 thuộc khoảng
scan|Cạnh có y từ 2 đến 6, nhận dưới bỏ trên theo hệ y lên. Hàng lớn nhất còn dùng cạnh là gì|5|6|Cận trên 6 bị loại để giao tại đỉnh chỉ được tính đúng một lần
scan|Tô miền lớn đã biết đầy đủ đường bao và không có hạt. Thuật toán nào dùng trực tiếp danh sách cạnh|Đường quét|Tô tràn bắt buộc có hạt|Đường quét xác định khoảng trong từ giao với cạnh
region|Nếu chỉ đổi họa tiết bên trong, dữ liệu nào còn dùng được|Đường bao gốc|Chỉ màu từng điểm cũ|Biên xác định hình học độc lập mẫu tô
region|Tô vùng tròn bằng quét ngang ở tung độ y so với tâm. Nửa chiều dài dây khi bán kính 5 và y = 3 là bao nhiêu|4|8|Căn của 25 − 9 bằng 4, còn 8 là toàn dây
bitmap|Glyph 12 × 16 một bit mỗi điểm, đóng gói chặt liên tục. Dung lượng bao nhiêu|24 byte|32 byte|192 bit chia 8, chưa làm tròn riêng từng hàng
bitmap|Nếu lưu 16 byte cho mỗi glyph và chỉ số đầu là 0, glyph số 65 bắt đầu cách gốc bao nhiêu byte|1040|1024|Bỏ qua đúng 65 khối, mỗi khối 16 byte
bitmap|Một hàng 8 bit có mã 3Ch. Có mấy điểm sáng nếu bit 1 là sáng|4|3|3Ch viết nhị phân là 00111100
bitmap|Đọc bit từ cao xuống thấp, byte 80h đặt điểm nào|Đầu hàng|Cuối hàng|10000000 có bit cao nhất duy nhất bằng 1
bitmap|Tại sao lưu nhiều cỡ bitmap cho cùng mặt chữ tốn thêm bộ nhớ|Mỗi cỡ có lưới riêng|Chỉ đổi tên tệp|Mỗi lưới cần tập mẫu của chính nó
outline|Chữ lưu lệnh Line và Curve, khi phóng lớn cần làm gì trước khi phủ pixel|Biến đổi hình học nét|Nhân các mã ký tự|Kích thước mới tác động lên tọa độ dựng nét
outline|Một nét trục đơn có tự mô tả đầy đủ độ dày khi in không|Không|Có|Cần quy tắc bút hoặc bề rộng để biến đường tâm thành vùng
outline|Phông nét phù hợp với máy vẽ bút vì lý do nào|Có thể lần theo quỹ đạo|Mỗi điểm cần bảng tra màu|Đường lệnh mô tả trực tiếp chuyển động của đầu vẽ
truetype|Đoạn Bézier bậc hai đầy đủ của đường bao TrueType có bao nhiêu điểm điều khiển kể cả hai đầu|3|4|Hai mút và một tay nắm trung gian tạo đoạn toàn phương
truetype|Điểm điều khiển ngoài đường bao có bắt buộc được tô như một điểm trên đường cong không|Không|Có|Nó chi phối độ cong qua trọng số
truetype|Tệp TTF ngoài hình dạng còn có thể lưu gì theo bài|Tên phông và thông tin nhà sản xuất|Chỉ ảnh chụp màn hình|Tệp có bảng dữ liệu mô tả phông bên cạnh đường bao
truetype|Đường bao khép kín ngoài và một lỗ bên trong thường cần bao nhiêu contour riêng|2|1|Mỗi đường bao kín độc lập tạo một contour
glyph|Theo hình chữ B ở trang 34, hai lỗ và một đường ngoài có tổng bao nhiêu contour|3|2|Phải tính cả vòng ngoài và hai vòng trong
glyph|Một em ở 18 pt trên thiết bị 72 dpi chiếm bao nhiêu pixel theo công thức trong bài|18|72|Số pixel trên em bằng pointSize × dpi/72
glyph|550 FUnit, 18 pt, 72 dpi và 2048 đơn vị mỗi em cho bao nhiêu pixel trước hinting, làm tròn hai chữ số|4,83|9,67|Lấy 550 × 18 × 72 chia cho 72 × 2048
glyph|Tăng gấp đôi dpi và giữ nguyên pointSize, số pixel của cùng chiều dài thiết kế thay đổi ra sao|Gấp đôi|Giảm nửa|Dpi ở tử của hệ số đổi FUnit sang pixel
glyph|Hai kiểu chữ khác nhau dùng chung mã Unicode có thể hiển thị hình khác nhau không|Có|Không|Mã định danh ký tự, mỗi mặt phông có bản vẽ riêng
font|Light và Bold chủ yếu phân biệt thuộc tính nào|Độ đậm|Góc nhìn camera|Weight quyết định thân chữ mảnh hay dày
font|Serif và sans-serif khác nhau ở dấu hiệu nào|Chân chữ|Chiều cao bắt buộc|Serif có các nét chân đặc trưng tại đầu nét
font|Italic biểu thị gì trong phân loại kiểu chữ|Dáng nghiêng|Mật độ điểm in|Tư thế mặt chữ tách khỏi cỡ và thiết bị
hinting|Cỡ nhỏ, hai thân cùng độ dày lý tưởng lệch nhau một pixel. Nên kiểm tra khâu nào|Căn nét vào lưới|Đổi bảng mã ký tự|Sai lệch có thể do vị trí tương đối giữa biên và tâm mẫu
hinting|Trong quy trình TrueType, bước nào cần biết trước khi căn nét theo lưới đích|Tỉ lệ sang đơn vị thiết bị|Màu vỏ thiết bị|Không thể điều chỉnh theo lưới khi chưa xác định kích thước pixel
hinting|Sau khi chỉnh đường bao, bước nào tạo lưới mẫu ký tự|Scan conversion|Tra tên họ chữ|Bộ quét chuyển các contour đã chỉnh thành độ phủ pixel
matrix|Hai ma trận 2 × 3 và 3 × 2 cộng trực tiếp được không|Không|Có|Phép cộng yêu cầu cùng số hàng và cùng số cột
matrix|Ma trận 2 × 3 nhân 3 × 4 có kết quả kích thước nào|2 × 4|3 × 3|Hai kích thước trong trùng nhau, hai kích thước ngoài xác định kết quả
matrix|Mỗi phần tử của tích (3 × 5)(5 × 2) cộng mấy tích vô hướng của các số thành phần|5|6|Hàng thứ nhất và cột thứ hai đều trải qua 5 vị trí ghép
matrix|Chuyển vị tích AB cho biểu thức nào|BᵀAᵀ|AᵀBᵀ|Hàng trở thành cột nên thứ tự hai thừa số đổi
inverse-matrix|Định thức ma trận có hai hàng tỉ lệ nhau là bao nhiêu|0|1|Các hàng phụ thuộc, phép biến đổi làm mất một chiều
inverse-matrix|Nghịch đảo của tích AB khả nghịch là gì|B⁻¹A⁻¹|A⁻¹B⁻¹|Nhân AB với B⁻¹A⁻¹ làm hai B triệt tiêu trước rồi đến A
inverse-matrix|Phần bù đại số tại hàng 1 cột 2 mang dấu nào trước định thức con|Âm|Dương|Lũy thừa (−1)^(1+2) bằng −1
inverse-matrix|Khi đảo ma trận chéo với hai phần tử 2 và −4, đường chéo mới là gì|(1/2,−1/4)|(−2,4)|Mỗi hệ số nhân với nghịch đảo của nó phải cho 1
homogeneous|Hai bộ (2,4,2) và (−1,−2,−1) có cùng điểm hữu hạn không|Có|Không|Cả hai chia cho w đều về (1,2)
homogeneous|Một hướng thuần nhất khác 0 có w = 0 có thể chuẩn hóa thành w = 1 bằng nhân hệ số hữu hạn không|Không|Có|Nhân 0 với mọi số hữu hạn vẫn bằng 0
homogeneous|Đồng nhất hóa đường ax + by + c = 0 trong (X,Y,W) cho gì|aX + bY + cW = 0|aX + bY + c = 0 với mọi W|Thế x = X/W, y = Y/W rồi nhân toàn phương trình với W
homogeneous|Đồng nhất hóa x² + y² = 9 cần thay vế phải bằng gì|9W²|9W|Các hạng phải cùng bậc hai sau khi khử mẫu
translate|Theo vectơ hàng (x,y,1), tx và ty của phép dịch nằm ở đâu|Hàng cuối|Cột cuối|Khi nhân bên phải, 1 nhân hàng cuối rồi cộng vào x,y
translate|Hai phép dịch liên tiếp có thể đổi chỗ cho nhau không|Có|Không|Hai vectơ dịch cộng giao hoán
translate|Dịch đều mọi đỉnh có làm thay đổi vectơ cạnh không|Không|Có|Khi trừ hai đầu mút, cùng độ dời bị khử
rotate|Kiểm tra ma trận quay tại góc 0 cần được gì|Ma trận đơn vị|Ma trận không|Cosin bằng 1 và sin bằng 0 nên mọi điểm giữ nguyên
rotate|Trong hệ y lên, quay +90° đưa vectơ (0,1) về đâu|(−1,0)|(1,0)|Chiều dương từ trên chuyển sang trái
rotate|Quay quanh O biến đổi khoảng cách giữa hai điểm ra sao|Giữ nguyên|Nhân cos góc quay|Hai thành phần trộn nhau nhưng tổng bình phương được bảo toàn
rotate|Với ma trận quay trực chuẩn R, phép nào bằng R⁻¹|Rᵀ|−R cho mọi góc|Các cột trực chuẩn nên RᵀR = I
order|Dùng vectơ cột, dịch T trước rồi quay R được tích nào đặt trước điểm|RT|TR|Thừa số gần điểm nhất tác động trước
order|Hai phép quay phẳng cùng tâm góc 30° và 50° gộp ra sao|Quay 80°|Quay 1500°|Các góc có hướng cùng tâm cộng lại
order|Phóng đều hệ số 2 quanh O rồi dịch vectơ t. Muốn dịch trước rồi phóng, dùng vectơ nào|t/2|2t|Độ dời trước khi phóng sẽ bị nhân 2
scale|Co giãn hệ số (2,−3) làm diện tích hình phẳng tăng mấy lần|6|−6|Diện tích dùng trị tuyệt đối của định thức
scale|Hệ số x bằng 0 làm mất khả năng nào|Khôi phục duy nhất x ban đầu|Xác định tung độ khi sy = 1|Các điểm cùng y bị ép về cùng vị trí
scale|Hai lần co giãn cùng tâm, cùng trục theo (2,3) rồi (4,5) cho hệ số nào|(8,15)|(6,8)|Nhân từng cặp hệ số cùng phương
pivot|Điểm nào dùng làm phép thử nhanh cho ma trận quay quanh C|Chính C|Một điểm bất kỳ phải đứng yên|Độ lệch của tâm luôn bằng 0
pivot|Quay nửa vòng quanh C để P thành Q. Tìm C bằng cách nào|Lấy trung điểm PQ|Lấy hiệu Q trừ P|Hai độ lệch so với C có cùng độ lớn và ngược dấu
pivot|Với ma trận quay R, phần dịch của phép quay quanh C theo cột là gì|C − RC|RC − C|Khai triển C + R(P − C) rồi gom hạng không chứa P
directional|Dãn theo hướng góc α bằng co giãn theo Ox, bước quay căn hướng đầu tiên dùng góc nào|−α|+α|Phải đưa hướng α về góc 0 rồi mới đổi tỉ lệ
directional|Hai hệ số co giãn theo hai trục trực giao cùng bằng s. Xoay hệ trục trước có ảnh hưởng kết quả khi xoay trả không|Không|Có|Phép nhân đều s giao hoán với mọi phép quay quanh gốc
directional|Dãn theo hướng u và giữ phần vuông góc có thay đổi nếu thay u đơn vị bằng −u không|Không|Có|Trong (P·u)u có hai lần xuất hiện u nên hai dấu âm khử nhau
mirror|Đối xứng qua Ox giữ tọa độ nào|x|y|Thành phần dọc trục giữ nguyên, thành phần vuông góc đổi dấu
mirror|Phản chiếu qua Ox rồi Oy tương đương phép nào|Quay 180° quanh O|Quay 90° quanh O|Cả x lẫn y đều đổi dấu một lần
mirror|Một lần phản chiếu qua đường thẳng tác động thế nào tới hướng quấn tam giác không suy biến|Đảo hướng|Luôn giữ hướng|Định thức âm làm diện tích có dấu đổi dấu
shear|Trượt x′ = x + ky giữ nguyên đại lượng nào của hình bình hành|Diện tích|Mọi góc|Ma trận tam giác có hai phần tử chéo bằng 1 nên định thức bằng 1
shear|Phép ngược của trượt ngang hệ số k là gì|Trượt ngang −k|Trượt ngang 1/k|Y giữ nguyên nên cộng rồi trừ ky triệt tiêu
line-reflect|Phản chiếu qua y = −x cho công thức nào|(−y,−x)|(y,x)|Đổi tọa độ rồi đảo cả hai dấu để mọi điểm trên y = −x giữ nguyên
line-reflect|Muốn phản chiếu qua y = mx + c, chọn một điểm nào chắc chắn thuộc trục|(0,c)|(c,0) với mọi m|Đặt x bằng 0 được y bằng c
line-reflect|Kiểm tra một cặp P và P′ khác nhau đã đối xứng qua đường d cần hai điều kiện nào|Trung điểm thuộc d và PP′ vuông góc d|Chỉ cần PP′ song song d|Trục gương là đường trung trực của đoạn nối ảnh
triangle|Bài trang 26, quay A(3,1) quanh (2,2) dương 90°. Tung độ mới bằng gì|3|1|Độ lệch (1,−1) thành (1,1) rồi cộng tâm
triangle|Giữ C cố định, nhân đôi khoảng cách mọi đỉnh tới C theo cùng tia. Diện tích mới gấp mấy lần|4|2|Cả đáy và chiều cao đều nhân 2
triangle|Tâm trọng lực một tam giác biến đổi affine được xác định bằng gì|Trung bình ba đỉnh ảnh|Tổng không chia|Ba trọng số bằng 1/3 có tổng 1 nên phần dịch chỉ xuất hiện một lần
affine|Phép tuyến tính thuần túy có thể đưa O sang một điểm khác không|Không|Có|A nhân vectơ không luôn bằng vectơ không
affine|Phép affine khả nghịch có bảo toàn tính song song của hai đường phân biệt không|Có|Không|Hai hướng tỉ lệ vẫn tỉ lệ và tính khả nghịch ngăn sập đường
affine|Một phép affine có bắt buộc bảo toàn góc vuông không|Không|Có|Trượt ngang biến hình vuông thành hình bình hành nghiêng
affine|Cần tối thiểu bao nhiêu cặp điểm nguồn và ảnh để xác định ánh xạ affine phẳng tổng quát khi nguồn không thẳng hàng|3|2|Một điểm gốc và hai hướng độc lập xác định được phần dịch và cả hai cột tuyến tính
vec|Độ dời từ B về A so với từ A về B có gì khác|Ngược dấu|Gấp đôi độ dài|Đảo vị trí hai điểm trong phép trừ đảo cả ba dấu
vec|Hai vectơ cùng phương ngược chiều và cùng độ dài cộng lại cho gì|Vectơ không|Vectơ đơn vị|Từng cặp thành phần đối nhau
vec|Có thể chuẩn hóa vectơ không thành một hướng duy nhất không|Không|Có|Độ dài bằng 0 nên phép chia không xác định
dot|Hai vectơ khác 0 có tích vô hướng âm. Góc giữa chúng có thể là 60° không|Không|Có|Cosin góc giữa hai hướng phải âm
dot|Với u đơn vị, hệ số chiếu có dấu của v lên u bằng gì|v·u|Độ dài v trong mọi trường hợp|Nhân độ dài v với cosin góc tạo thành phần dọc trục
dot|Độ dài của v được suy từ tích v·v thế nào|Lấy căn bậc hai|Bình phương lần nữa|Tích với chính mình bằng tổng bình phương tọa độ
dot|Có thể dùng trực tiếp tích của hai vectơ dài 2 và 3 làm cosin không|Không|Có|Phải chia tích cho 6
cross|Trong hệ tay phải, e_z × e_x bằng gì|e_y|−e_y|Chu kỳ x,y,z giữ dấu dương
cross|Tại sao đổi thứ tự đỉnh tam giác có thể đảo mặt nhìn thấy|Hai vectơ cạnh đổi chỗ làm pháp tuyến đảo dấu|Độ dài cạnh đổi|Tích có hướng phản giao hoán
cross|Hai vectơ song song có diện tích hình bình hành bao nhiêu|0|Tích hai độ dài dương|Chiều cao theo hướng vuông góc bằng 0
cross|Độ dài tích có hướng của hai cạnh chung gốc là 12. Diện tích tam giác là bao nhiêu|6|12|Tam giác chiếm một nửa hình bình hành
move3|Ma trận dịch thuần nhất 3D có kích thước nào|4 × 4|3 × 3|Bổ sung tọa độ w để mang phần dịch
move3|Dịch điểm và vectơ hướng đều theo ma trận thuần nhất. Đối tượng nào giữ nguyên khi w = 0|Hướng|Điểm hữu hạn|Độ dời nhân hệ số w nên bị triệt tiêu với hướng
move3|Dịch (2,−1,5) rồi dịch ngược cần vectơ nào|(−2,1,−5)|(1/2,−1,1/5)|Tổng hai vectơ dịch phải bằng 0
scale3|Ma trận co giãn 3D có đúng một hệ số âm, hai hệ số dương. Định thức có dấu gì|Âm|Dương|Tích có lẻ số thừa số âm
scale3|Giữ thể tích, đặt sx = 2, sy = 3. Chọn sz dương nào|1/6|6|Tích ba hệ số dương phải bằng 1
scale3|Co giãn có một hệ số 0 và hai hệ số khác 0 đưa khối hộp về đâu|Một miền phẳng|Một khối thể tích dương|Mất đúng một hướng độc lập
scale3|Co giãn không đều có thể làm hai cạnh vuông góc thành không vuông góc không|Có|Không|Hai hướng (1,1,0) và (1,−1,0) sau khi nhân đôi x có tích bằng 3
rotate3|Quay quanh Oy dương 90° trong hệ tay phải đưa +Ox về đâu|−Oz|+Oz|Dùng thứ tự vòng z tới x rồi tới âm z
rotate3|Đổi thứ tự quay 90° quanh Ox và Oy có thể đổi kết quả không|Có|Không|Với e_z, quay x trước được −e_y rồi giữ nguyên, quay y trước được e_x rồi giữ nguyên
rotate3|Phép quay quanh Ox giữ khoảng cách nào trên mọi điểm|Khoảng cách đến Ox|Khoảng cách đến mặt Oxy|Cặp y,z quay trên đường tròn bán kính cố định
rotate3|Định thức một phép quay không gian thuần túy bằng bao nhiêu|1|−1|Quay giữ thể tích và giữ hướng
axis|Đường trục xác định bởi A và B cần điều kiện nào|A khác B|A trùng B|B − A phải là hướng khác vectơ không
axis|Đảo hướng trục nhưng muốn giữ nguyên phép quay, nên thay góc θ thế nào|Đổi thành −θ|Giữ mọi θ|Quy tắc bàn tay phải đảo chiều dương theo trục
axis|Chọn điểm mốc khác trên cùng đường trục có làm đổi phép quay không|Không|Có|Hai mốc chỉ khác nhau một thành phần dọc trục mà phép quay giữ nguyên
axis|Mọi điểm không thuộc trục chuyển động trong mặt phẳng nào khi thay góc quay|Vuông góc trục|Chứa cả đường trục|Thành phần dọc trục cố định và bán kính quay không đổi
mirror3|Phản chiếu qua mặt yz làm đổi dấu gì|x|z|Ox là pháp tuyến của mặt yz
mirror3|Đối xứng qua tâm O trong không gian đổi dấu bao nhiêu thành phần tọa độ|3|1|Vectơ vị trí ảnh đối với vectơ ban đầu
mirror3|Hai lần phản chiếu qua cùng mặt tương đương gì|Đồng nhất|Dịch theo pháp tuyến|Thành phần pháp tuyến đổi dấu hai lần
mirror3|Phản chiếu lần lượt qua Oxy và Oyz tương đương quay nửa vòng quanh đâu|Oy|Ox|x và z đổi dấu, y được bảo toàn
shear3|Với x′ = x + 3z, lớp nào đứng yên|z = 0|x = 0 trong mọi trường hợp|Độ dời chỉ phụ thuộc z
shear3|Trượt x theo y và z, hai điểm cùng y,z có thay đổi hiệu hoành độ không|Không|Có|Chúng nhận đúng cùng một số cộng
shear3|Cập nhật đồng thời x′ = x + y và y′ = y + x có khả nghịch không|Không|Có|Hai tọa độ đầu ra luôn trùng, không phân biệt được hoán vị đầu vào
stretch3|Hướng MN từ (2,1,1) tới (2,2,2) có thành phần x bằng gì|0|2|Hiệu hai hoành độ là 2 − 2
stretch3|Dãn dọc u gấp 2 quanh O giữ hai phương vuông góc. Thể tích gấp mấy lần|2|8|Chỉ một trục trong cơ sở thích hợp được nhân 2
stretch3|Dãn đôi theo u đơn vị, thành phần cần cộng thêm vào P bằng gì|(P·u)u|2(P·u)u|Trong P đã có một bản thành phần song song
direction|Ba cosin chỉ phương đều bằng 1 có thể thuộc cùng một hướng không|Không|Có|Tổng bình phương phải là 1 thay vì 3
direction|Hướng đơn vị trong góc phần tám dương tạo ba góc bằng nhau với trục có mỗi thành phần bằng gì|1/√3|1/3|Giải 3a² = 1 với a dương
direction|Góc với Oz bằng 90° thì thành phần nào triệt tiêu|z|Cả x và y|Cosin 90° bằng 0 nên hướng nằm trong mặt xy
align|Với hướng đơn vị (a,b,c), độ dài chiếu lên yz bằng gì|√(b²+c²)|√(a²+b²)|Hình chiếu bỏ thành phần theo x
align|Đã dịch gốc và căn hướng bằng R. Sau khi quay chính, bước nào làm trước|Áp dụng R⁻¹|Dịch trả mốc ngay|Phải hoàn tác theo thứ tự ngược để tránh quay cả độ dời
align|Trục đã là Oz dương qua O, cần thêm mấy phép căn chỉnh khác đơn vị|0|2|Không còn sai lệch vị trí hay hướng
box3|Trong hộp có ba cạnh kề u,v,w từ A, đỉnh đối xác định ra sao|A + u + v + w|3A + u + v + w|Chỉ cộng vị trí mốc một lần
box3|Sau biến đổi affine, để tìm vectơ cạnh từ hai đỉnh ảnh cần làm gì|Lấy hiệu hai đỉnh ảnh|Cộng hai đỉnh ảnh|Phép trừ loại bỏ phần dịch chung
box3|Muốn xác định ảnh của cả tứ diện đơn vị dưới ánh xạ affine, có đủ nếu biết ảnh O và ba đỉnh đơn vị không|Có|Không|Hiệu từng ảnh với ảnh O cho ba cột tuyến tính và ảnh O cho phần dịch
`
