# Cổng hỗ trợ giáo viên VnDoc

Trang tổng hợp công cụ dạy học, trò chơi giáo dục và học liệu cho giáo viên lớp 1–12. Đây là site tĩnh, không cần framework hoặc dịch vụ trả phí.

## Chạy preview

Mở trực tiếp `index.html` trong trình duyệt. Tìm kiếm và lọc theo nhóm, môn học, khối lớp chạy ngay trên trình duyệt.

## Triển khai

- Push nhánh `main` lên repository GitHub sẽ kích hoạt `.github/workflows/pages-deployment.yml`.
- Workflow tự tạo Cloudflare Pages project `vndoc-teacher-support` nếu chưa có, sau đó deploy thư mục `dist/`.
- Repository cần hai GitHub Actions secrets: `CLOUDFLARE_API_TOKEN` và `CLOUDFLARE_ACCOUNT_ID`.
- Token cần quyền **Account → Cloudflare Pages → Edit**. Không ghi token hoặc account ID nhạy cảm vào mã nguồn.
- URL mặc định sau lần deploy đầu tiên là `https://vndoc-teacher-support.pages.dev`. Domain tùy chỉnh có thể gắn trong Cloudflare sau khi deploy thành công.

Việc tạo repository GitHub và thêm secrets phụ thuộc quyền quản trị GitHub/Cloudflare; workflow không chứa credential.
