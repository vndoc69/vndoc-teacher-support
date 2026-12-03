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
