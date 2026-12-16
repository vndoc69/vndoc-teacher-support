# Gọi tên vui trên cổng iTeachers

Trong bộ lọc **Trò chơi**, bảy game từ Worker batde được gom dưới nhãn **Gọi tên vui**. Mỗi thẻ mở thẳng chế độ đã chọn trên cùng Worker; không nhúng game hay thay đổi code chơi.

| Game | URL |
|---|---|
| Bịt mắt bắt dê | https://batde.vndoc.edu.vn/?game=goat |
| Nông trại rượt bắt | https://batde.vndoc.edu.vn/?game=farm |
| Bắn trứng khủng long | https://batde.vndoc.edu.vn/?game=egg |
| Pháo hoa gọi tên | https://batde.vndoc.edu.vn/?game=fire |
| Lật thẻ bí mật | https://batde.vndoc.edu.vn/?game=cards |
| Đua vịt | https://batde.vndoc.edu.vn/?game=duck |
| Kéo co Giáng sinh | https://batde.vndoc.edu.vn/?game=tug |

Thẻ Bịt mắt bắt dê vẫn giữ mã lưu `bat-de` và fallback nội bộ `/apps/bat-de/` khi phát hiện danh sách học sinh cũ trên cùng origin. Sáu trò còn lại mở link Worker tương ứng. Lớp, danh sách học sinh và trạng thái game không được chuyển hay xoá bởi danh mục.

## Rollback

- Snapshot trước thay đổi: nhánh [backup/iteachers-before-game-links-20261216](https://github.com/vndoc69/vndoc-teacher-support/tree/backup/iteachers-before-game-links-20261216), tại commit `ac7301e43ee80e73b5449abae7e9e509f5055153`.
- Deployment production hiện tại trước thay đổi: `5609033f-07be-4cc8-9a89-6ae5c13fa1a6`. Nếu cần rollback sau phát hành, dùng Cloudflare Pages → project `vndoc-teacher-support` → deployments và quay lại deployment này; hoặc redeploy nhánh backup.
- Quy trình GitHub Actions triển khai từ `main` sau khi kiểm tra Chrome và mở lại production.

## Bằng chứng kiểm tra

Kiểm tra tại `scripts/audit-portal.mjs` xác nhận 16 thẻ, 7 URL game, nhãn nhóm chỉ hiện khi có game trong kết quả, bộ lọc Trò chơi, tìm kiếm, responsive ở 320/390/768/1024/1440px và không phát sinh lỗi JavaScript. Worker đích đã được kiểm tra độc lập tại production để xác nhận cả bảy slug mở đúng game.
