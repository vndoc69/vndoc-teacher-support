# Bàn giao chat mới – Cổng hỗ trợ giáo viên VnDoc

Tiếp tục dự án trong thư mục `vndoc-teacher-portal-preview`. Đọc `project-state/CURRENT.md`, `project-state/JOURNAL.md`, `project-state/HANDOFF.md`, sau đó `HUONG_DAN_DU_AN.md`.

## Mục tiêu

Hoàn thiện cổng tổng hợp công cụ dạy học, game dạy học, học liệu cho giáo viên lớp 1–12. Sau khi preview được duyệt, duy trì triển khai miễn phí từ GitHub Actions lên Cloudflare Pages.

## Preview đã triển khai

- **URL:** https://494596f7.vndoc-teacher-support.pages.dev
- **Repository:** https://github.com/vndoc69/vndoc-teacher-support (nhánh `main`)
- **GitHub Actions:** https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029 — run `47038196029`, lần chạy lại thứ hai thành công.
- Log xác nhận Pages upload 1 file và báo “Deployment complete”.
- Canva chỉnh sửa: https://www.canva.com/d/HI17gwsE2FjOqwL

## Việc tiếp theo cho chủ dự án

Mở URL preview trên máy tính và điện thoại, sau đó gửi các điểm muốn chỉnh. Khi cập nhật mã trên nhánh `main`, GitHub Actions tự deploy lên Cloudflare Pages. Có thể gắn domain riêng sau khi duyệt giao diện.

Không chia sẻ hoặc ghi Cloudflare secrets vào chat hay repo.


## Kết nối game và công cụ — 03/12/2026

Đã nối các thẻ trong giao diện tới cổng game `https://games.vndoc.edu.vn/`, English Tank `https://vndoc-tank-english.pages.dev/`, đề thi/ôn thi `https://vndoc-on-thi.vndoc-reports-094bdb.workers.dev/`, Trường Làng `https://vndoc-truong-lang.vndoc-reports-094bdb.workers.dev/`, và luyện viết `https://hoclieu.app/tap-viet-chu`. Công cụ Toán chưa có URL chạy công khai xác minh nên được gắn trạng thái “Chưa có link”. Commit cập nhật `0974c19df6a06848cca83f3bd490d0c8a341d5a6`; kiểm tra workflow Actions để xác nhận deploy.

Deploy sau cập nhật liên kết đã hoàn tất: preview https://85333e8a.vndoc-teacher-support.pages.dev; GitHub Actions run https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47040945780 thành công.


Đã bổ sung thẻ English 9 Vocabulary Quest: https://vndoc-english9.vndoc-reports-094bdb.workers.dev/. Commit `0b9a8b2e5a9f5b28a01c101a1c40a2b70afcc37c`; run `47041165557` chờ xác nhận deploy.

Run `47041165557` đã hoàn tất thành công. Bản mới nhất: https://6a4150f6.vndoc-teacher-support.pages.dev.
