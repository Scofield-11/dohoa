export const casesA=`
graphics|Phần nào cho phép tạo thêm góc nhìn của chiếc ghế bị che trong một ảnh|Mô hình đủ các mặt|Tệp ảnh nhìn chính diện|Mặt sau phải có dữ liệu hình học trước khi chiếu
graphics|Chỉ đổi nguồn sáng trong cảnh, điều gì có thể thay đổi ngay|Màu pixel|Số cạnh trong mô hình gốc|Tính sáng thay đổi kết quả tô bề mặt mà không cần sửa lưới
vision|Từ video tìm quỹ đạo bóng, đại lượng nào cần suy ra|Vị trí theo thời gian|Độ sáng màn hình phát|Theo dõi yêu cầu gắn vị trí quả bóng với từng khung
vision|Dữ liệu nào dùng kiểm tra kết quả phân đoạn vật thể|Mặt nạ vùng chuẩn|Tần số làm tươi|Đối chiếu các điểm được gán nhãn với vùng đã biết
processing|Khi ghép hai ảnh chụp thành ảnh toàn cảnh cần tìm gì trước khi hòa màu biên|Các vùng ảnh tương ứng|Độ dày của màn hình|Phải căn trùng cấu trúc chung để không xuất hiện bóng đôi
processing|Tăng tương phản có bảo đảm khôi phục chữ đã mất hoàn toàn trong vùng trắng bão hòa|Không|Có|Các mức khác nhau đã bị lưu thành cùng một mã trắng
history|Thiết bị nào từng hỗ trợ vẽ bản kỹ thuật bằng bút di chuyển theo lệnh|Plotter|Máy quét ảnh|Máy vẽ đưa nét ra giấy còn máy quét đưa dữ liệu vào
history|Theo trình tự bài giảng, cột mốc nào sớm hơn|Đồ họa trên máy lớn|Phổ cập PC trong gia đình|Máy lớn được dùng từ giai đoạn sơ khai, PC phổ biến về sau
dimension|Khi lưu mô hình có bề dày, thông tin nào giúp quyết định vật ở gần mắt hơn|Độ sâu sau đổi hệ nhìn|Thứ tự đặt tên tệp|Khoảng cách phải được xét trong hệ quan sát
dimension|Khối 3D có thể cho đường viền tròn lẫn hình chữ nhật khi đổi hướng nhìn không|Có|Không|Hình trụ nhìn dọc trục và nhìn ngang cho hai đường viền này
flat2|Bóng đổ vẽ sẵn trong một biểu tượng phẳng có bắt buộc cung cấp tọa độ z|Không|Có|Màu và hình phẳng cũng tạo được ảo giác chiều sâu
flat2|Trong bản vẽ mặt bằng, cần thêm gì để đổi độ dài trên giấy thành thực tế|Tỉ lệ bản vẽ|Tốc độ phát khung|Tỉ lệ liên kết đơn vị biểu diễn và đơn vị thực
application|Muốn lỗ luôn nằm giữa tấm khi thay đổi chiều rộng, nên lưu gì|Ràng buộc hình học|Màu nền|Ràng buộc tâm liên kết vị trí lỗ với kích thước của tấm
application|Phát hiện hai linh kiện xuyên nhau trước chế tạo cần so gì|Thể tích chiếm chỗ|Tên hai vật liệu|Hai chi tiết có thể giao nhau dù mang tên khác nhau
dataviz|Để so độ lớn bằng chiều dài cột, mốc gốc nào tránh phóng đại chênh lệch|Mốc 0 chung|Mỗi cột một mốc|Cùng điểm gốc và cùng tỉ lệ mới cho phép so trực tiếp chiều dài
dataviz|Muốn đọc đúng màu trên bản đồ nhiệt cần gì|Chú giải thang giá trị|Tăng kích thước chữ tiêu đề|Màu chỉ có nghĩa định lượng khi biết khoảng dữ liệu tương ứng
simulation|Trong buồng lái ảo, bộ phận nào quyết định máy bay đổi độ cao ra sao|Mô hình chuyển động|Tệp màu của mây|Mô hình tính trạng thái kế tiếp từ trạng thái hiện tại và thao tác lái
simulation|Đánh giá mô phỏng đường đi của xe cần đối chiếu với gì|Quỹ đạo đo cùng điều kiện|Số đa giác vỏ xe|Hình đẹp không bảo đảm sai số chuyển động nhỏ
gui|Nút lưu đã bị vô hiệu hóa cần truyền đạt điều gì|Lệnh hiện chưa dùng được|Đã lưu thành công|Khả năng thao tác và kết quả thao tác là hai trạng thái khác nhau
gui|Người dùng nhấn một điểm trong cửa sổ. Cần phép kiểm tra nào để biết nút nhận lệnh|Điểm thuộc vùng nút|Kích thước tệp biểu tượng|Vùng tương tác được xác định trong hệ tọa độ của giao diện
wire|Hai khối cùng cạnh nhưng khác màu mặt có phân biệt được nếu chỉ vẽ mọi cạnh cùng màu|Không|Có|Thông tin màu mặt không được đưa vào ảnh khung dây
wire|Khung dây của hình hộp chữ nhật cần lưu tối thiểu bao nhiêu cạnh hình học nếu dùng chung cạnh kề|12|24|Sáu mặt có 24 lượt cạnh nhưng mỗi cạnh nằm trên hai mặt
commercial|Yếu tố nào đưa đồ họa tới người dùng cá nhân theo bài giảng|PC phổ biến|Chỉ chạy trên máy lớn|PC giảm phụ thuộc thiết bị tập trung để sử dụng phần mềm đồ họa
commercial|Theo mốc trong bài, phần mềm vẽ kỹ thuật trên PC hay đồ họa XR phổ biến trước|Vẽ kỹ thuật trên PC|XR|Bài xếp thương mại hóa PC trước giai đoạn XR
boom|Trong giai đoạn bùng nổ 3D, API đồ họa hỗ trợ gì trực tiếp|Gọi các thao tác dựng hình|Số hóa chất liệu bằng máy quét|API cho chương trình một giao diện gửi lệnh dựng hình
boom|Khi tăng yêu cầu tương tác thời gian thực, đại lượng nào bị giới hạn cho mỗi khung|Thời gian dựng|Tổng thời lượng tác phẩm|Ở 25 khung mỗi giây chỉ có trung bình 40 ms cho một khung
ray|Tia nhìn xuyên qua nhiều vật đục. Giao nào quyết định mặt nhìn thấy đầu tiên|Giao dương gần nhất|Giao cuối cùng|Vật đục đầu tiên chặn phần đường đi phía sau
ray|Kiểm tra bóng của đèn điểm, vật chắn nằm xa hơn đèn trên cùng tia có che đèn đó không|Không|Có|Chỉ đoạn từ bề mặt đến nguồn ảnh hưởng tầm nhìn nguồn
ar|Đặt nhãn ảo lên một vật thật đang di chuyển, cần cập nhật gì|Tư thế tương đối của vật và camera|Chỉ độ đậm chữ|Hình chiếu vị trí nhãn phụ thuộc quan hệ giữa vật và máy ảnh
vr|Để tạo thị sai hai mắt trong kính, cần kết xuất từ đâu|Hai điểm nhìn hơi lệch nhau|Hai nguồn sáng khác màu tại một mắt|Hai mắt nhận hai hình chiếu có tâm khác nhau
animate|Phát 120 khung ở 24 khung mỗi giây mất bao lâu|5 giây|24 giây|Lấy số khung chia số khung phát mỗi giây
animate|Cùng quãng đường trong cùng thời lượng, khoảng cách giữa các khung liên tiếp tăng dần biểu thị gì nếu nhịp phát đều|Nhanh dần|Đứng yên|Cùng khoảng thời gian nhưng quãng đường đi được mỗi lần lớn hơn
interactive|Độ trễ từ lúc kéo tới khi hình thay đổi lớn sẽ ảnh hưởng trực tiếp tới gì|Điều khiển chính xác|Số điểm điều khiển lưu sẵn|Người dùng có thể kéo quá đích trước khi thấy phản hồi
science|Hai lát cắt cách nhau 5 mm nhưng các điểm trên lát chỉ cách 1 mm. Có nên dựng lưới khối với bước bằng nhau nếu muốn giữ đúng tỉ lệ|Không|Có|Trục qua các lát có khoảng lấy mẫu gấp năm lần
science|Bề mặt cùng nhiệt độ biểu diễn tập điểm nào|Các điểm đạt ngưỡng nhiệt đã chọn|Mọi điểm nằm trên một mặt phẳng ngang|Các điểm cùng nhiệt độ có thể nằm trên một mặt cong
art|Dùng nhiều lớp khi vẽ giúp thao tác nào dễ hơn|Đổi nền mà giữ nét trên lớp riêng|Khôi phục vô hạn chi tiết từ ảnh nhỏ|Lớp tách riêng dữ liệu nên sửa nền không làm mất nét ở lớp khác
art|Để tiếp tục chỉnh hình dáng từng nét, nên giữ bản nào|Tệp gốc còn đường vẽ|Ảnh xem trước thu nhỏ|Ảnh thu nhỏ chỉ lưu mẫu hiển thị sau khi đã gộp đường nét
system|Chuột trong sơ đồ hệ đồ họa chuyển dữ liệu theo chiều nào|Vào máy|Ra màn hình|Chuột báo dịch chuyển và thao tác để ứng dụng cập nhật cảnh
system|Ứng dụng yêu cầu vẽ đường tròn qua thư viện. Ai xác định tâm theo ý người dùng|Ứng dụng|Mặt nạ màn hình|Ứng dụng diễn giải đầu vào rồi gửi tham số vẽ
crt|Trong CRT, bộ phận nào hội tụ electron thành chùm hẹp|Hệ hội tụ|Bảng màu|Độ tập trung chùm tia chi phối kích thước vệt
crt|Muốn đổi vị trí vệt tia trên phosphor cần điều khiển gì|Độ lệch tia|Bộ đệm bàn phím|Hệ làm lệch tia quyết định nơi electron chạm màn
vector|Lệnh MOVE trong danh sách vẽ kiểu bút nhấc lên tạo ra gì|Đổi vị trí không để nét|Đoạn thẳng sáng|Phải đưa tia về điểm đầu mà không vẽ đường nối thừa
vector|Với màn hình đi nét, nguyên nhân nào khiến tô kín hình lớn tốn nhiều lệnh|Phải quét nhiều nét phủ miền|Chỉ cần đi một vòng biên|Đường viền chưa phủ diện tích bên trong
raster|Hàng quét trong ảnh 800 × 600 chứa bao nhiêu vị trí điểm|800|600|Số đầu là chiều ngang, số sau đếm hàng
raster|Đường chéo bị bậc thang dù phương trình đúng. Nguyên nhân gần nhất|Lấy mẫu trên lưới hữu hạn|Đã mất một trục của hệ màu|Các tâm pixel rời rạc không phủ chính xác mọi đường liên tục
pixel|Ảnh rộng W đánh số cột từ 0. Chỉ số cuối là gì|W − 1|W|Cột đầu đã chiếm chỉ số 0
refresh|Một chu kỳ ở 100 Hz dài bao lâu|10 ms|100 ms|Chu kỳ bằng 1/100 giây, nhân 1000 để đổi sang ms
refresh|Ứng dụng đều 30 fps và màn hình đều 90 Hz, đồng bộ lý tưởng. Một khung nội dung kéo dài bao nhiêu lượt quét|3|1|Tỉ số 90/30 là số lần đọc lặp mỗi khung
interlace|Hai trường của một khung xen kẽ chứa các hàng nào|Hai tập hàng chẵn và lẻ|Cùng toàn bộ các hàng|Mỗi trường chỉ đi qua một nửa số dòng
interlace|Ghép hai trường ghi ở hai lúc khác nhau, cạnh vật đang chuyển động dễ có dạng gì|Răng lược|Một màu đồng nhất|Vị trí cạnh ở hàng chẵn và lẻ có thể khác nhau
lcd|Tấm lọc màu trong LCD màu đảm nhiệm gì|Chọn dải màu cho điểm con|Tự phát chùm electron|Đèn nền cấp ánh sáng, bộ lọc chọn phần phổ truyền qua
lcd|Khi điểm ảnh đổi trạng thái quá chậm so với nhịp khung thì hiện tượng nào dễ xảy ra|Vệt nhòe chuyển động|Mất vĩnh viễn bảng màu|Điểm chưa kịp đạt mức mới khi khung sau xuất hiện
plasma|Thành phần nào bị ion hóa trong ô plasma|Khí|Tinh thể lỏng|Điện áp gây phóng điện trong khí và tạo tia tử ngoại
plasma|Tấm plasma có cần nguồn sáng nền truyền qua toàn bộ tinh thể như LCD không|Không|Có|Từng ô kích thích phosphor phát sáng tại chỗ
oled|Thành phần nào phát sáng trong OLED|Lớp hữu cơ|Lớp giấy nhạy nhiệt|Hạt tải tái hợp trong vật liệu hữu cơ phát ra ánh sáng
oled|Cảnh phần lớn màu đen trên OLED cho phép làm gì tại vùng đen lý tưởng|Tắt phát sáng cục bộ|Bật hết các kênh|Màu đen ứng với không phát ánh sáng
dotprint|Đầu in kim truyền lực qua đâu để tạo chấm mực|Băng mực|Gương quét laser|Kim đập lên băng tạo dấu tại điểm tiếp xúc
laser|Trong in laser, thành phần nào mang ảnh điện tích trước khi chuyển mực lên giấy|Trống quang dẫn|Đầu kim|Ánh sáng thay đổi điện tích bề mặt trống để tạo mẫu hút mực
thermal|Giấy thường không có lớp cảm nhiệt có phù hợp với máy nhiệt trực tiếp không|Không|Có|Máy cần lớp vật liệu đổi màu khi đầu in gia nhiệt
gpu|Dữ liệu đỉnh và ảnh kết cấu trên card rời thường đặt ở đâu để GPU đọc nhanh|VRAM|Màng phosphor|VRAM phục vụ dữ liệu đồ họa ngoài chính ảnh đang hiển thị
pipeline|Khâu nào biến tam giác đã chiếu thành các mảnh ứng viên|Rasterization|Đổi bảng màu|Rời rạc hóa xác định vị trí mẫu thuộc tam giác
pipeline|Tính vị trí đỉnh trong hệ nhìn diễn ra trước hay sau phủ mẫu màn hình|Trước|Sau|Cần vị trí đã biến đổi để xác định hình chiếu và miền phủ
buffer|Với 8 mặt phẳng bit, số bit cho mỗi điểm là bao nhiêu|8|256|Mỗi mặt phẳng đóng góp một bit, 256 là số tổ hợp
buffer|Nếu khung 24 bit chiếm 3 MiB đóng gói chặt thì có bao nhiêu điểm|1 048 576|3 145 728|Ba byte mỗi điểm nên số điểm bằng 3 × 1024² chia 3
palette|Ảnh 8 bit chỉ số và bảng RGB24 có thể dùng bao nhiêu mục khác nhau cùng lúc|256|16 777 216|Mã điểm ảnh có 256 khả năng, độ dài mục chỉ định dải màu có thể chọn
palette|Muốn đổi riêng một trong hai vật đang dùng chung chỉ số thì làm gì|Gán một chỉ số khác cho một vật|Chỉ sửa mục dùng chung|Sửa mục chung làm cả hai đổi theo
mode|Trong chế độ chữ cổ điển, một ô thường lưu gì|Mã ký tự và thuộc tính|Một mô hình khối 3D|Bộ sinh ký tự lấy mẫu glyph từ mã để hiển thị
mode|Màn hình 1920 × 1080 có tỉ số chiều ngang trên dọc tối giản nào|16/9|4/3|Chia hai kích thước cho 120
led|Muốn màn lớn ngoài trời với mỗi điểm con tự phát sáng bằng diode vô cơ, chọn gì|LED trực tiếp|LCD đèn nền LED|Chỉ hệ trực tiếp dùng các diode ấy tạo từng điểm ảnh
memory|RGB555 trong một từ 16 bit còn bao nhiêu bit ngoài màu|1|0|Ba nhóm 5 bit chỉ dùng 15 trong 16 bit
memory|RGB565 ưu tiên thêm một bit cho kênh nào|Lục|Lam|Số giữa trong thứ tự RGB là 6 nên lục có 64 mức
access|Stride 1024 byte, 1 byte mỗi điểm. Pixel (5,2) lệch bao nhiêu byte từ gốc 0|2053|5122|Bỏ hai hàng đầy đủ rồi thêm năm byte
api|Đâu là thao tác mức ứng dụng cao hơn|Vẽ toàn bộ sơ đồ|Ghi một điểm|Sơ đồ cần phối hợp nhiều hình cơ sở và quy tắc bố trí
api|Tại sao cần khôi phục chế độ hiển thị sau chương trình BIOS cổ điển|Để giao diện tiếp theo có đúng chế độ|Để nén dữ liệu ảnh|Chế độ màn hình là trạng thái có thể còn sau khi ứng dụng kết thúc
phosphor|Ba súng màu có tạo ba loại electron đỏ lục lam khác nhau không|Không|Có|Màu do loại phosphor bị kích thích quyết định
backlit|Chia đèn nền thành nhiều vùng nhỏ giúp kiểm soát gì|Độ sáng cục bộ|Số đỉnh hình học|Lệnh làm tối từng vùng ảnh hưởng ánh sáng lọt qua LCD
printer|Máy in 600 dpi bố trí được bao nhiêu bước chấm trên 0,5 inch|300|1200|Nhân mật độ theo inch với chiều dài đo bằng inch
transfer|Đổi từ truyền sáp sang nhiệt trực tiếp, vật tư nào có thể bỏ|Băng sáp|Giấy nhận ảnh|Nhiệt tác động trực tiếp lên lớp nhạy nhiệt của giấy
controller|Tại sao tăng nhịp quét mà giữ kích thước khung làm tăng băng thông đọc lý tưởng|Đọc nhiều khung hơn mỗi giây|Thêm bit vào mỗi màu|Số byte mỗi khung giữ nguyên nhưng tần suất đọc tăng
vesa|Trong ví dụ VBE, hỏi thông tin mode trước khi đặt dùng hàm nào|4F01h|4F02h|Chức năng 01h hỏi thông tin, 02h đổi chế độ
banked|Cửa sổ 64 KiB, bước bank cũng 64 KiB. Byte cuối bank 0 có độ lệch nào|65535|65536|Đếm từ 0 nên 65536 là đầu bank sau
banked|Vùng ánh xạ nhỏ hơn ảnh có làm giảm số điểm logic của khung không|Không|Có|Chuyển bank để truy cập các phần khác nhau của cùng ảnh
lutwrite|Trong ví dụ VGA, sau khi đặt chỉ số cần ghi bao nhiêu thành phần cho một mục RGB|3|1|Cổng dữ liệu nhận liên tiếp đỏ, lục, lam
lutwrite|Thay đổi palette để tạo hiệu ứng luân phiên màu có cần sửa các chỉ số của ảnh không|Không|Có|Cùng chỉ số được giải mã thành màu khác khi bảng đổi
perception|Tế bào nào hỗ trợ phân biệt màu khi đủ sáng|Tế bào nón|Tế bào que|Các nhóm tế bào nón đáp ứng khác nhau theo phổ
perception|Trong sơ đồ phổ nhìn thấy, phía có bước sóng dài hơn là màu nào|Đỏ|Tím|Đỏ gần mốc 700 nm, tím gần 400 nm
perception|Khi tốc độ truyền không đổi, tăng bước sóng gấp đôi thì tần số thế nào|Giảm nửa|Tăng đôi|Tích bước sóng và tần số không đổi
perception|Chiếu ánh sáng chỉ có lam lên vật lý tưởng chỉ phản xạ đỏ thì vật nhìn ra sao|Tối|Đỏ rực|Nguồn không cung cấp phần phổ mà vật phản xạ
rgb|Trong khối RGB chuẩn hóa, đường chéo từ đen tới trắng chứa gì|Các mức xám|Chỉ màu bão hòa|Ba kênh dọc đường chéo luôn bằng nhau
rgb|Bật tối đa lục và lam, tắt đỏ cho màu gì|Cyan|Magenta|Cyan là màu cộng của hai kênh thiếu đỏ
rgb|Kênh 8 bit có bao nhiêu mức kể cả 0|256|255|Chỉ số cuối bằng 255 nhưng có thêm mức 0
rgb|Màu bù cộng với magenta để tạo trắng là gì|Lục|Vàng|Magenta đã có đỏ và lam, chỉ còn thiếu lục
cmy|Mực vàng lý tưởng hấp thụ kênh nào|Lam|Đỏ|Đỏ và lục còn lại tạo cảm giác vàng
cmy|Trộn cyan và vàng lý tưởng trên giấy trắng cho màu gì|Lục|Lam|Cyan loại đỏ và vàng loại lam, chỉ còn lục
cmy|Giấy trắng không phủ mực ứng với bộ CMY nào|(0,0,0)|(1,1,1)|Mỗi kênh đo lượng mực hấp thụ nên không có mực là 0
cmyk|Khi một trong ba lượng CMY thô bằng 0 thì phần đen chung tối đa bằng bao nhiêu|0|1|Lượng chung bị giới hạn bởi kênh ít nhất
cmyk|K = 0,5 và phần dư cyan bằng 0,25. Dạng chuẩn hóa ghi C bao nhiêu|0,5|0,25|Chia phần dư cho 1 − K bằng 0,5
cmyk|Vì sao mã mực lý tưởng không đủ để bảo đảm hai bản in trùng màu|Giấy và mực có đặc tính riêng|Mọi giấy đều phản xạ như nhau|Thành phần phổ phản xạ phụ thuộc vật liệu thật
cie|Tìm tọa độ sắc x khi X = 2, Y = 3 và Z = 5|0,2|0,4|Lấy X chia tổng 10
cie|Khi X + Y + Z bằng 0, có thể tính trực tiếp x,y bằng phép chia chuẩn hóa không|Không|Có|Tổng dùng làm mẫu số bằng 0
cie|Tăng đồng thời X,Y,Z với cùng hệ số dương thì tọa độ sắc x,y đổi ra sao|Giữ nguyên nếu tổng khác 0|Tăng cùng hệ số|Hệ số chung triệt tiêu giữa tử và mẫu
cie|Biết x = 0,3 và y = 0,4. Tọa độ sắc z bằng bao nhiêu|0,3|0,7|Ba tỉ phần chuẩn hóa cộng thành 1
hsv|H bao nhiêu độ ứng với lam thuần trong vòng màu bắt đầu đỏ, qua lục rồi lam|240°|120°|Các màu cơ bản cách nhau 120°, lam là bước thứ hai
hsv|Điều kiện nào khiến mọi góc sắc cho màu đen|V = 0|S = 0 và V = 1|V là kênh lớn nhất, bằng 0 thì cả ba kênh đều tắt
hsv|Đường ngắn nhất từ 350° đến 10° dài bao nhiêu|20°|340°|Góc sắc tính theo chu kỳ 360° nên đi qua 0°
hsv|S = 0, V = 0,7. Ba kênh RGB có giá trị nào|Đều 0,7|Chỉ đỏ 0,7|S bằng 0 làm cực đại bằng cực tiểu
hsv|Giữ V dương và tăng S, kênh nhỏ nhất thay đổi thế nào|Giảm|Tăng|Từ S = 1 − min/V suy ra min = V(1−S)
yiq|Trong công thức Y = 0,299R + 0,587G + 0,114B, kênh nào có trọng số lớn nhất|G|B|Hệ số của G là 0,587 lớn hơn hai hệ số kia
yiq|Với tín hiệu xám R = G = B = 0,6 thì Y bằng bao nhiêu theo bộ hệ số cộng thành 1|0,6|1,8|Tách thừa số chung 0,6 khỏi tổng có trọng số
yiq|Nếu chỉ truyền Y có thể suy ngược duy nhất bộ RGB bất kỳ không|Không|Có|Một phương trình tuyến tính không xác định được ba ẩn độc lập
yiq|Chữ Y trong YIQ có nghĩa vàng như trong CMY không|Không|Có|Trong YIQ đây là tín hiệu độ sáng
fade|Chuyển từ 100 về 20 trong 4 khoảng đều. Mỗi khoảng cộng bao nhiêu|−20|−25|Lấy mức cuối trừ đầu rồi chia số khoảng
fade|Tạo 9 khung gồm cả đầu và cuối. Bước t đều bằng bao nhiêu|1/8|1/9|Chín mốc tạo tám khoảng thời gian
fade|Nội suy từ A tới B, lấy t = 1,25 khi A khác B là gì|Ngoại suy|Trung điểm|Trọng số của A đã âm nên kết quả vượt đầu B
fade|Để đưa mọi tín hiệu YIQ về đen, chỉ giảm Y và Q về 0 có đủ không|Không|Có|I còn khác 0 vẫn đóng góp vào các kênh màu sau đổi ngược
dither|Ô 2 × 2 nhị phân có bao nhiêu mức trung bình khác nhau|5|16|Số ô sáng chạy từ 0 tới 4, nhiều cách xếp có cùng trung bình
dither|Ô n × n mỗi điểm có m mức đều, số tổng mức có thể đạt là gì|n²(m−1)+1|m mũ n²|Tổng chỉ số chạy liên tiếp từ 0 tới n²(m−1)
dither|Ngưỡng 0,625, quy ước bật khi lớn hơn. Mức 0,6 cho đầu ra nào|Đen|Trắng|Giá trị chưa vượt ngưỡng
dither|Tăng ô mẫu trên lưới cố định đánh đổi điều gì|Chi tiết không gian để thêm mức trung bình|Độ sâu thành độ phân giải cao hơn|Mỗi ô lớn tiêu thụ nhiều vị trí hơn cho một giá trị biểu kiến
dither|Trong ma trận ngưỡng lặp, vị trí (5,6) ứng với ô nào của mẫu 4 × 4, đánh số x,y từ 0|(1,2)|(2,1)|Lấy phần dư từng tọa độ khi chia 4
half|Một chấm đen phủ 30% ô trên nền trắng lý tưởng, phần giấy lộ bao nhiêu|70%|30%|Tỉ phần không phủ bằng 1 trừ độ phủ
half|Muốn tăng gấp đôi diện tích chấm tròn chưa chạm nhau, nhân đường kính với gì|√2|2|Diện tích tỉ lệ bình phương đường kính
half|Vì sao nhìn gần bản in báo thấy chấm mà nhìn xa thấy mảng|Mắt khó tách các chấm nhỏ ở xa|Mực tự đổi màu theo khoảng cách|Kích thước góc của chấm giảm khi người xem lùi ra
half|Trong bán sắc điều biên, hai vùng cùng mật độ tâm nhưng một vùng tối hơn thường có gì|Chấm đen to hơn|Chấm đen nhỏ hơn|Chấm to hơn che nhiều diện tích trắng hơn
space|Một bộ số (0,1,1) có đủ để khẳng định màu cyan khi chưa biết mô hình không|Không|Có|Trong RGB đó là cyan nhưng trong CMY lý tưởng đó là đỏ
space|Biểu diễn tiện lợi để thay đổi riêng góc sắc là gì|HSV|Ba kênh mực CMY|H là biến góc sắc tách khỏi S và V
chroma|Nếu U tỉ lệ dương với B − Y thì U âm cho biết gì|B nhỏ hơn Y|B lớn hơn Y|Hệ số dương giữ dấu hiệu
chroma|Để khôi phục G sau khi đã có R,B,Y và các hệ số Y, cần điều kiện nào|Hệ số G khác 0|R bằng B|Chuyển hai hạng đã biết sang trái rồi chia hệ số G
diffusion|Điểm giá trị 0,3 bị đưa về 0. Sai số truyền đi có dấu nào|Dương|Âm|Lấy giá trị cũ trừ giá trị mới
diffusion|Vì sao truyền sai số tới các điểm chưa xử lý|Còn có thể điều chỉnh mức đầu ra của chúng|Để tô lại điểm vừa cố định vô hạn|Thuật toán một lượt chỉ thay đổi quyết định sắp tới
diffusion|Chia sai số 16 theo trọng số 7/16 cho điểm bên phải. Điểm đó nhận bao nhiêu|7|9|Nhân sai số có dấu với phần trọng số của riêng láng giềng
diffusion|Tổng trọng số của bốn láng giềng là (7+3+5+1)/16. Khi không ở biên, bao nhiêu phần sai số được phân phối|Toàn bộ|Một nửa|Tổng các hệ số là 1
diffusion|Thiết bị có 8 màu là các đỉnh khối RGB. Chọn gần nhất theo khoảng cách Euclid cho (0,8 / 0,2 / 0,9) được gì|(1,0,1)|(1,1,1)|Mỗi kênh chọn đầu 0 hoặc 1 gần hơn độc lập
perception|Đèn trắng đổi sang nguồn đơn sắc, bề mặt khác nhau có thể trở nên khó phân biệt không|Có|Không|Thông tin phản xạ ở những bước sóng nguồn không phát đã bị mất
`
