# Bàn giao chat mới – Cổng hỗ trợ giáo viên VnDoc

Tiếp tục dự án ở thư mục `vndoc-teacher-portal-preview`. Đọc `project-state/CURRENT.md`, `project-state/JOURNAL.md`, `project-state/HANDOFF.md`, sau đó `HUONG_DAN_DU_AN.md`.

## Mục tiêu

Hoàn thiện cổng tổng hợp công cụ dạy học, game dạy học, học liệu cho giáo viên lớp 1–12. Sau khi preview được duyệt, tự động triển khai miễn phí từ GitHub Actions lên Cloudflare Pages.

## Đã chuẩn bị

- `index.html`: preview tương tác và responsive.
- Canva edit: https://www.canva.com/d/HI17gwsE2FjOqwL
- `.github/workflows/pages-deployment.yml`: tự chuẩn bị static `dist/`, tạo Pages project `vndoc-teacher-support` nếu thiếu, rồi deploy.
- `README.md`, `DEPLOYMENT.md`, `HUONG_DAN_DU_AN.md`, ba hồ sơ project-state đã cập nhật.

## Trạng thái triển khai

Chưa có GitHub repository chuyên cho dự án; connector hiện không có chức năng tạo repo. Chưa có `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN` trong GitHub Actions secrets. Chưa push, chưa chạy workflow, chưa có URL production.

Cần tạo repo riêng `vndoc-teacher-support` trong `vndoc69`, thêm secrets theo `DEPLOYMENT.md`, rồi push nhánh `main`. Token Cloudflare cần quyền Account → Cloudflare Pages → Edit. URL dự kiến `https://vndoc-teacher-support.pages.dev` phải được xác minh sau deploy.

Không đẩy vào repo dự án khác và không ghi secrets vào mã hoặc hồ sơ trạng thái.

Ghi nhận lần thử mới nhất: trang GitHub không mở được trong trình duyệt tích hợp, repository chưa được tạo và không có thay đổi bên ngoài. Chưa có công cụ/API cục bộ thay thế.

Bản bàn giao chưa được lưu thành file Library do thao tác upload không hoàn tất; file này trong thư mục dự án là bản dùng để copy sang chat mới.

## Cập nhật triển khai 03/12/2026

Mã nguồn đã được đẩy lên `https://github.com/vndoc69/vndoc-teacher-support` nhánh `main`. Lỗi YAML đã sửa. Run `47038196029` checkout/chuẩn bị static site thành công nhưng Cloudflare API trả `Authentication error`, nên chưa deploy. Cần cập nhật secret `CLOUDFLARE_API_TOKEN` bằng token value hợp lệ có quyền Account → Cloudflare Pages → Edit, đối chiếu Account ID cùng tài khoản rồi chạy lại. GitHub che giá trị secrets; không đọc/đưa token vào chat.
