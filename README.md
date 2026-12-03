# Góc giáo viên VnDoc

[Thư viện dạy học](https://vndoc-teacher-support.pages.dev/) tập hợp công cụ, trò chơi và học liệu cho giáo viên. Danh mục dùng HTML tĩnh. Trình duyệt tìm kiếm, lọc và lưu sao trên thiết bị. Không cần tạo tài khoản tại cổng.

## Bảo trì

- `index.html` chứa các thẻ. Mỗi mục có một đường dẫn thật, mã ổn định, nhóm, môn, khối lớp và từ khóa tiếng Việt. Giữ mã khi đổi tên để bảo toàn mục đã lưu.
- `assets/portal.css` và `assets/portal.js` điều khiển giao diện và bộ lọc. Tham số tìm kiếm được giữ trong URL.
- `apps/` chứa bản dùng trên cổng của Gọi tên học sinh và Tra cứu tổ hợp xét tuyển. Bịt mắt bắt dê được lấy từ một phiên bản cố định của repo công khai khi đóng gói.
- Xem [báo cáo audit](AUDIT.md) và [trạng thái hiện tại](project-state/CURRENT.md).

## Chạy và triển khai

Phục vụ thư mục dự án bằng `python3 -m http.server 4173`, sau đó mở `http://localhost:4173/`. Để thử Bịt mắt bắt dê ở máy phát triển, chuẩn bị `dist/` theo bước Prepare static site trong workflow và chạy máy chủ với `--directory dist`.

GitHub Actions đóng gói khi mã trên `main` thay đổi, kiểm tra bằng Chrome, triển khai Cloudflare Pages rồi mở lại địa chỉ công khai. Kiểm tra trình duyệt ở `scripts/audit-portal.mjs`. Tài liệu Markdown không kích hoạt deploy.
