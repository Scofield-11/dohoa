# Pixel Lab · Đồ họa máy tính

Ứng dụng tự học trên máy với Node.js 24 và npm 11. Trong PowerShell mở D:\do_hoa\web, chạy từng lệnh.

```powershell
npm.cmd ci --no-fund --no-audit
npm.cmd run build
npm.cmd run preview
```

Mở [Trắc nghiệm](http://127.0.0.1:4173/trac-nghiem) hoặc [bài Bresenham](http://127.0.0.1:4173/trac-nghiem/cau/B). Giữ cửa sổ máy chủ mở. Nếu cổng đã dùng cho bản preview của dự án, dùng lại địa chỉ trên. Ctrl+C để dừng. Máy đã có đủ gói trong bộ nhớ đệm npm có thể thêm --offline khi cài. Dùng npm.cmd run dev để sửa giao diện.

## Học cá nhân

Chọn chương, làm câu và bấm các từ gạch chân trong lời giải. Để nối tiếp, dùng nút Tiếp tục của lượt đã lưu. Đường dẫn mẫu A, B, C tạo lượt mới. Trong Cài đặt, tải dữ liệu ngoại tuyến khi đang chạy bản build qua localhost hoặc 127.0.0.1. Đợi thông báo thành công trước khi ngắt mạng. Mở lại đúng trình duyệt, hồ sơ và địa chỉ gồm cả cổng. Chrome lưu bài làm trong IndexedDB và học liệu trong Cache Storage. Đổi địa chỉ, xóa dữ liệu trang hoặc đóng cửa sổ riêng tư có thể làm mất tiến độ. Xuất JSON trong Cài đặt, giữ tệp riêng tư rồi nhập và xác nhận trên trình duyệt đích. Không có tài khoản, gửi bài lên máy chủ hay tự đồng bộ.

## Phát triển và kiểm thử

- npm.cmd run check kiểm tra TypeScript. npm.cmd test kiểm tra học liệu và phép tính, tái tạo báo cáo. npm.cmd run build chạy cả hai, tạo dist và service worker. Sau khi sửa cần build lại và tải lại bản ngoại tuyến.
- Mở preview, chạy npm.cmd run qa tại cửa sổ PowerShell thứ hai với Chrome đã cài. Xem reports/browser.json và reports/screens.
- src/01.txt đến 10.txt lưu mã, nguồn, tên Việt, tên Anh, định nghĩa, ví dụ, câu hỏi, phân tách bằng dấu |. Số trang là trang PDF tính từ 1. Giữ nguyên mã cũ khi thêm bài. src/course.ts kết hợp nội dung với reason.ts, extra.ts và exercises.ts. Dùng mã phương án cố định trước khi trộn.
- Để kiểm kê lại trên máy có hai thư mục tài liệu gốc, cần Python 3.12, PyMuPDF và Pillow trong ../audit/lib hoặc môi trường Python. Chạy python -X utf8 ../audit/read.py rồi python -X utf8 tools/map.py và npm.cmd test. Đối chiếu mã nguồn và hàm băm trước khi dùng bản PDF mới. Không sao chép audit hay PDF vào public hoặc dist. Không cần PDF để chạy web đã build.
- Xem reports/TIEN-DO.md, reports/coverage.md, reports/doi-chieu.md và design-system/computer-graphics-learning. Các báo cáo JSON do công cụ tạo có thể bị thay thế khi kiểm thử.
