# Cổng hỗ trợ giáo viên VnDoc

Cập nhật: 03/12/2026

## Trạng thái

- Preview và mã nguồn đã được đẩy lên repo công khai [vndoc69/vndoc-teacher-support](https://github.com/vndoc69/vndoc-teacher-support), nhánh `main`.
- Thiết kế Canva chỉnh sửa: https://www.canva.com/d/HI17gwsE2FjOqwL
- GitHub Actions workflow `.github/workflows/pages-deployment.yml` đã chạy thành công sau khi cập nhật GitHub Actions secrets Cloudflare.
- Cloudflare Pages đã nhận và phát hành bản preview: [https://494596f7.vndoc-teacher-support.pages.dev](https://494596f7.vndoc-teacher-support.pages.dev). Log Wrangler xác nhận “Deployment complete”.
- Run GitHub Actions: [https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029) (run ID `47038196029`, lần chạy lại thứ hai).
- Pages project: `vndoc-teacher-support`; deployment ID subdomain: `494596f7`.
- Secrets chỉ được dùng qua GitHub Actions; không đọc hoặc ghi secret vào mã nguồn/trạng thái.

## Bước tiếp theo

1. Mở [bản preview Cloudflare Pages](https://494596f7.vndoc-teacher-support.pages.dev) và rà soát giao diện trên máy tính/điện thoại.
2. Gửi góp ý chỉnh sửa giao diện/nội dung; các cập nhật tiếp theo trên nhánh `main` sẽ tự chạy workflow deploy.
3. Nếu muốn dùng tên miền riêng, sau khi duyệt giao diện mới gắn domain trong Cloudflare Pages.

## Bằng chứng

- Repo: https://github.com/vndoc69/vndoc-teacher-support
- Workflow run: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029
- Log triển khai: Wrangler báo `Deployment complete` và trả URL trên.


## Kết nối sản phẩm vào danh mục — 03/12/2026

Các thẻ đã chuyển thành liên kết mở sản phẩm ở tab mới:
- Đề thi & ôn tập → https://vndoc-on-thi.vndoc-reports-094bdb.workers.dev/
- Ai là triệu phú, Đường đua tri thức, Vòng quay thử thách, Khu vườn trên mây → https://games.vndoc.edu.vn/
- English Tank → https://vndoc-tank-english.pages.dev/
- Trường làng VnDoc → https://vndoc-truong-lang.vndoc-reports-094bdb.workers.dev/
- Luyện viết chữ → https://hoclieu.app/tap-viet-chu
- English 9 Vocabulary Quest → https://vndoc-english9.vndoc-reports-094bdb.workers.dev/
- Công cụ Toán học chưa có URL triển khai công khai được xác minh; thẻ hiển thị “Chưa có link” để tránh đưa người dùng tới địa chỉ sai.

Commit cập nhật giao diện: `0974c19df6a06848cca83f3bd490d0c8a341d5a6`. Workflow Cloudflare đang được kích hoạt từ commit này; cập nhật URL deployment sau khi Actions hoàn tất.


## Deploy sau khi kết nối liên kết — hoàn tất 03/12/2026

- Preview mới nhất: https://85333e8a.vndoc-teacher-support.pages.dev
- GitHub Actions: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47040945780 — run 4, trạng thái success. Wrangler xác nhận deploy hoàn tất.
- Bản đã deploy có các liên kết tới sản phẩm đã xác minh.


## Bổ sung English 9

Đã thêm thẻ English 9 Vocabulary Quest, liên kết tới https://vndoc-english9.vndoc-reports-094bdb.workers.dev/. Commit `0b9a8b2e5a9f5b28a01c101a1c40a2b70afcc37c`; Cloudflare workflow run `47041165557` đang chạy.

Bản đã gồm thẻ English 9 được deploy thành công: https://6a4150f6.vndoc-teacher-support.pages.dev. Workflow run https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47041165557 kết thúc success.
