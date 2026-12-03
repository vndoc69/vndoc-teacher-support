# Triển khai GitHub Actions → Cloudflare Pages

## Cơ chế

Push mã vào nhánh `main` chạy `.github/workflows/pages-deployment.yml`. Workflow chuẩn bị thư mục `dist/`, kiểm tra Pages project, tự tạo project `vndoc-teacher-support` khi chưa có rồi dùng Wrangler deploy lên Cloudflare Pages. Các thay đổi chỉ thuộc Markdown/project-state không kích hoạt deploy.

## GitHub secrets cần có

- `CLOUDFLARE_ACCOUNT_ID`: Account ID của Cloudflare.
- `CLOUDFLARE_API_TOKEN`: API Token với quyền **Account → Cloudflare Pages → Edit**.

Tạo tại repository: **Settings → Secrets and variables → Actions**. Không đặt giá trị trong mã, biến thường hoặc log.

## Lần triển khai đầu

Tạo repository riêng cho dự án, push nhánh `main` và thêm hai secrets. Khi có push, workflow tự tạo Pages project qua Cloudflare API, deploy site và ghi deployment URL vào GitHub Actions summary. URL mặc định: `https://vndoc-teacher-support.pages.dev`.

## Nguồn kỹ thuật

Thiết lập dựa trên tài liệu Cloudflare Pages Direct Upload with Continuous Integration và hướng dẫn chính thức của `cloudflare/wrangler-action`.
