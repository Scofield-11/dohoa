# Sổ kiểm định Pixel Lab

## Mốc tiếp nhận
18 PDF, 13 bản khác nhau, 557 trang. 156 chủ đề, 330 câu gốc, 616 biến thể, 329 trang có liên kết vào nội dung. Đã thử build, chạy thuật toán và trình duyệt ở mốc trước. Không suy ra độ phủ ngữ nghĩa từ số liên kết. Ưu tiên rà trang và bài tập, bổ sung câu theo kỹ năng, kiểm tra luồng đọc và thi, chạy lại trên bản sạch. Xem kết quả mới nhất ở cuối tệp.

## Rà hình và nguồn
Đã kiểm kê lại 18 tệp, đã rà 557 hình trang theo bảng ảnh thu nhỏ tại audit/survey.py, phân biệt với 18 hình đã phóng riêng. S13 lệch 1 trang từ phần mặt khuất, lệch 2 từ phần nguồn sáng. Cần cập nhật liên kết, ghi quy ước CMYK và kiểm thử lại.

## Mốc bảng đối chiếu
196 chủ đề, 370 câu đơn, 616 biến thể. tools/crosswalk.mjs xác định 510 trang nội dung và 47 trang dẫn nhập hoặc kết thúc. Phân loại bằng bảng hình, đối chiếu số lượng từng tệp và ghi chú trang gộp. Đã đối chiếu độc lập DDA, Midpoint và Bresenham bằng 57.122 trường hợp có cả hai quy tắc hòa trong npm test. Đợt tiếp theo bổ sung bài ghép, kiểm tra từng phép toán, tách thống kê riêng.

## Mốc biên soạn
Đã thêm src/workshops.ts gồm 782 bài ghép theo cặp phép tính, có dữ kiện, kết quả trung gian và khóa. src/casesA.ts bổ sung 134 tình huống riêng cho chương 1–3. Cần so nghiệm độc lập, rà câu hỏi và cải tiến hiển thị bài ghép, tiếp tục tình huống 4–10.

## Mốc 10 chương
Đã biên soạn tiếp 414 tình huống cho chương 4–10. Dữ liệu bổ sung ở casesB.ts, casesC.ts. Cần xác thực mã, độ trùng và kết quả theo hai đường tính, phân biệt các bài ghép kỹ năng với các câu độc lập. Chưa xác nhận kiểm định ngữ nghĩa toàn bộ.
