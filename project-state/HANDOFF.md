# Bàn giao cổng hỗ trợ giáo viên VnDoc

Tiếp tục trong repo `https://github.com/vndoc69/vndoc-teacher-support`, nhánh `main`. Đọc theo thứ tự `project-state/CURRENT.md`, `JOURNAL.md`, tệp này, rồi `HUONG_DAN_DU_AN.md`.

## Mục tiêu

Hoàn thiện cổng công cụ dạy học, game giáo dục, học liệu cho giáo viên lớp 1–12. Triển khai tự động GitHub Actions → Cloudflare Pages.

## Đã làm

- Đã đẩy preview, workflow và tài liệu bàn giao lên repository GitHub.
- Workflow tự chuẩn bị `dist/`, tạo Cloudflare Pages project `vndoc-teacher-support` nếu cần rồi deploy.
- Lỗi YAML ban đầu đã sửa ở commit `ef21cbfb5ca174a4e7f274c433f16b41fb7c9b20`.

## Trạng thái triển khai / blocker

- Workflow run `47038196029`: checkout và `cp index.html dist/index.html` thành công.
- Bước Cloudflare API trả `Authentication error`; deploy step bị skip. Chưa có URL production.
- GitHub log mask cả hai secrets; chúng có giá trị nhưng không đọc được. Không đoán hoặc in secret.
- Cần cập nhật `CLOUDFLARE_API_TOKEN` trong GitHub Actions bằng token value mới có scope Account → Cloudflare Pages → Edit, gắn với account đúng; đối chiếu `CLOUDFLARE_ACCOUNT_ID` cùng account.

## Tiếp tục

Sau khi người dùng cập nhật secrets, re-run run `47038196029` trong GitHub Actions hoặc dùng API/tool phù hợp. Nếu lỗi tiếp diễn, đọc job logs để phân biệt token sai, quyền thiếu hay account mismatch. Khi thành công, ghi URL thật vào CURRENT/JOURNAL/HANDOFF. Không bao giờ ghi token vào repo hoặc trạng thái.
