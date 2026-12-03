# Audit cổng hỗ trợ giáo viên VnDoc · 03/12/2026

Phạm vi gồm mã giao diện, nội dung và đích đến của từng thẻ, bộ lọc, bàn phím, lưu hoạt động, bố cục ở năm chiều rộng, cách đóng gói và quy trình GitHub → Cloudflare. Danh mục được đối chiếu với các repo giáo dục của vndoc69, bản bàn giao MathLab, bản phát hành Nét chữ và nhánh công cụ Gọi tên. Các sản phẩm có đăng nhập vẫn thực hiện đăng nhập tại ứng dụng sở hữu dữ liệu.

## Phát hiện và cách xử lý

| Mức | Phát hiện | Thay đổi đã thực hiện |
|---|---|---|
| Cao | Luyện viết dẫn đến trang mẫu bên ngoài, công cụ Toán báo thiếu link dù đã có bản chạy. | Đưa Nét chữ VnDoc, MathLab và Geometry Studio vào ba thẻ riêng. |
| Cao | Bốn thẻ game đều mở cùng một trang. Lối tắt tạo đề lại mở cổng ôn thi. | Đảo Mây đi thẳng tới bản đồ. Ba trò kiến thức dùng chung bộ chọn gốc, có một thẻ ghi tên cả ba. Phòng thi đua, soạn đề và làm đề có lối vào riêng. |
| Cao | “Đã lưu” và một số nút chỉ cuộn trang hoặc hiện thông báo. | Nút sao lưu ngay trên thiết bị, có số lượng, bỏ lưu, danh sách rỗng và khôi phục sau tải lại. Các thẻ là liên kết thật và dùng được khi JavaScript tắt. |
| Vừa | Thanh bên, lời chào, banner, lối tắt và 12 nút khối đẩy danh mục xuống sâu. | Đưa tìm kiếm và lọc ngay dưới tiêu đề. Chọn một môn, một lớp từ menu gọn. Lưới tự đổi từ một tới bốn cột. |
| Vừa | Tìm kiếm yêu cầu đúng dấu, mất bộ lọc khi chia sẻ. | Tìm theo nhiều từ không dấu, hỗ trợ đ/d, lưu bộ lọc trong URL, có kết quả rỗng và nút xóa lọc. |
| Vừa | Trường Làng bị gắn liên môn mọi lớp, bộ soạn đề gắn cả tiểu học. | Phân loại Trường Làng là Tiếng Việt 1–5, Nét chữ 1–3, soạn đề 6–12 và Vocabulary Quest lớp 9. Bài theo trình độ có nhãn riêng. |
| Vừa | Quy trình cũ chỉ xuất index.html và báo URL. | Đóng gói CSS, JS, linh vật, ứng dụng tĩnh và tài nguyên game. Kiểm tra điều hướng bằng Chrome trước khi phát hành, sau đó mở lại cổng công khai. |
| Thao tác | Trên điện thoại khó nhìn ra phần có thể nhấn. | Cả thẻ mở hoạt động, nút sao tách riêng. Bộ lọc và nút có vùng nhấn từ 44px, tiêu điểm bàn phím rõ, bộ đếm báo cho trình đọc màn hình. |

## Kiểm kê 16 lối vào

| Mục trên cổng | Trang mở |
|---|---|
| Nét chữ VnDoc | [Mở](https://vndoc-net-chu.pages.dev/) |
| Gọi tên học sinh | [Mở](https://vndoc-teacher-support.pages.dev/apps/goi-ten/) |
| Bịt mắt bắt dê | [Mở](https://batde.vndoc-reports-094bdb.workers.dev/) |
| Toán tư duy thông minh | [Mở](https://toan-tu-duy.vndoc-reports-094bdb.workers.dev/) |
| Trò chơi kiến thức | [Mở](https://games.vndoc.edu.vn/) |
| Đảo Mây Tri Thức | [Mở](https://games.vndoc.edu.vn/cloud-garden/) |
| Soạn đề kiểm tra | [Mở](https://vndoc-exam-builder.vndoc-reports-094bdb.workers.dev/) |
| Đề thi & ôn tập | [Mở](https://vndoc-on-thi.vndoc-reports-094bdb.workers.dev/) |
| MathLab · Đồ thị hàm số | [Mở](https://vndoc-mathlab.vndoc-reports-094bdb.workers.dev/) |
| Geometry Studio · Vẽ hình | [Mở](https://vndoc-mathlab.vndoc-reports-094bdb.workers.dev/geometry/) |
| English Tank | [Mở](https://english.vndoc.edu.vn/) |
| Trường Làng VnDoc | [Mở](https://vndoc-truong-lang.vndoc-reports-094bdb.workers.dev/) |
| Ai là triệu phú · Thi đua lớp học | [Mở](https://vndoc-classroom-preview.vndoc-reports-094bdb.workers.dev/) |
| Tiếng Anh 9 · Vocabulary Quest | [Mở](https://vndoc-english9.vndoc-reports-094bdb.workers.dev/) |
| Học tiếng Anh cùng VnDoc | [Mở](https://vndoc-learn-english.pages.dev/) |
| Tra cứu tổ hợp xét tuyển | [Mở](https://vndoc-teacher-support.pages.dev/apps/tuyen-sinh/) |

Thẻ Trò chơi kiến thức bao gồm **Ai là triệu phú**, **Đường đua tri thức** và **Vòng quay thử thách**. Ứng dụng gốc trên main bắt đầu ở màn hình chọn trò. Cổng đưa người dùng đến đúng bộ chọn. Đảo Mây và bản thi đua lớp học mở riêng.

Bản Bịt mắt bắt dê trong cổng để mở lại danh sách cũ dùng `vndoc69/batde@932c1c7`. Gọi tên học sinh dùng bốn tệp giao diện của phân hệ `game/goi-ten-hoc-sinh/`. Tra cứu tổ hợp dùng bản tra cứu tham khảo của dự án tuyển sinh, có nhãn dữ liệu mẫu. Bản QMTool cho Quantrimang cần AppID và token của bài viết bên hệ thống đó. Các màn quản trị nguồn câu hỏi và tạo game nội bộ cần quyền riêng. Các điểm vào đó không phải hoạt động công khai dành cho lớp học.

## Kiểm tra và giới hạn

Ở checkpoint đầu ngày, Chrome đã kiểm tra tìm “do thi”, lọc kết hợp, lưu/bỏ lưu, tải lại, mở ba ứng dụng đóng gói và quay về danh mục ở 320, 390, 768, 1024 và 1440px. Cả năm chiều rộng không tràn ngang trong lần kiểm tra. Chrome mở 12 trang đích bên ngoài, nhận HTTP 200 và tiêu đề sản phẩm tương ứng. Phép đọc ban đầu bằng Python trả 403 với nhiều tên miền Cloudflare. Kết quả mở trang trong trình duyệt được ghi riêng trong log. Phạm vi nghiệm thu kết thúc tại điểm vào từng sản phẩm, chưa bao gồm một lượt chơi hoàn chỉnh, đăng nhập giáo viên, in phiếu hay chấm đề trong từng ứng dụng.

## Hai cải tiến tiếp theo

1. Bổ sung đường dẫn mở thẳng từng trò vào EduGames ở lần phát hành của dự án game. Điều kiện nghiệm thu là URL mở đúng màn chọn chế độ và giữ luồng chọn lớp/khách.
2. Quan sát một giáo viên tiểu học và một giáo viên trung học sử dụng trên điện thoại thật. Đo thời gian từ trang chủ đến khi mở đúng hoạt động và kiểm tra VoiceOver/TalkBack. Dùng kết quả để quyết định thứ tự các thẻ.

## Bằng chứng phát hành

[Cổng hiện hành](https://vndoc-teacher-support.pages.dev/) · [Bản cố định](https://d14a28ea.vndoc-teacher-support.pages.dev) · [GitHub Actions và log Chrome](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47046589782). Trang công khai đã đạt bài kiểm tra ở 390px sau triển khai.

## Đối chiếu GitHub và Cloudflare ngày 03/12/2026

12 repo trong tài khoản GitHub được kết nối. Hai lượt đọc Cloudflare bằng quyền sẵn có trả về 4 dự án Pages và 14 Worker. Đã so khớp theo ứng dụng và màn hình sử dụng, vì một sản phẩm có thể có cả Worker công khai, Worker quản trị và bản thử.

| Nguồn GitHub | Lối vào trên cổng |
|---|---|
| batde | Bịt mắt bắt dê. Dùng Worker cho người mới. Nếu trình duyệt đã có dữ liệu batde:v1 của bản trong cổng, mở lại /apps/bat-de/ để giữ danh sách. |
| toan-tu-duy | Toán tư duy thông minh, môn Toán lớp 2–5, tìm theo tên hoặc mã repo. |
| vndoc-edugames | Bộ chọn ba trò kiến thức, Đảo Mây, phòng thi đua, Gọi tên học sinh, MathLab và Geometry Studio. |
| vndoc-teacher-portal | Nét chữ VnDoc. |
| vndoc69-vndoc-exam-builder | Soạn đề kiểm tra. Cổng cũng có lối riêng cho Worker VnDoc Ôn Thi. |
| vndoc-english9-vocab, vndoc-tank-english, vndoc-learn-english | Vocabulary Quest lớp 9, English Tank và Học tiếng Anh cùng VnDoc. |
| vndoc-truong-lang, vndoc-university-admissions | Trường Làng và tra cứu tổ hợp xét tuyển. |
| vndoc-teacher-support, vndoc-work-reports | Repo vận hành cổng và báo cáo nội bộ. |

Đối chiếu theo quyền đọc hiện có. Các đích quản trị, nhắn tin, báo cáo và bản thử kỹ thuật trùng sản phẩm nằm ngoài danh mục dạy học.

[Kiểm tra bản phát hành 16 mục trên trang công khai](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47159142973). Chrome mở đúng hai Worker và tạo được phiên Toán tư duy lớp 5. Bản cố định https://afdeec50.vndoc-teacher-support.pages.dev.
