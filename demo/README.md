# Demo tương tác VănFlow

Bản demo HTML/CSS/JS thuần, chạy thẳng bằng trình duyệt (mở `index.html`, không cần server hay cài đặt).
Bản đóng gói của thư mục này nằm trên nhánh `gh-pages` để phục vụ qua GitHub Pages.

## Chạy thử

1. Mở `index.html` bằng Chrome/Edge/Cốc Cốc.
2. Bấm một trong ba nút chọn nhanh, hoặc nhập email + mật khẩu `demo123`.

| Vai trò | Email |
| --- | --- |
| Học sinh Lê Minh Anh (10A1) | minhanh@vanflow.local |
| Giáo viên Nguyễn Thị Lan (10A1, 11A3) | co.lan@vanflow.local |
| Quản trị viên Đỗ Quản Trị | admin@vanflow.local |

## Những gì bấm được thật

- Học sinh: lọc bài tập theo trạng thái, làm bài viết/dàn ý, trắc nghiệm 3 câu tự chấm, xem bảng điểm + nhận xét + điểm trung bình, tìm/lọc thư viện tác phẩm.
- Giáo viên: chọn lớp + bài để sửa điểm và nhận xét từng học sinh (validate 0–10), giao bài mới có hạn nộp, chấm bài đã nộp, xem danh sách lớp và ngăn chi tiết từng học sinh, xoá bài giao có hoàn tác.
- Quản trị: thêm/sửa/xoá người dùng (có hoàn tác), đổi tên web/tiêu đề/khẩu hiệu/màu chủ đạo áp dụng ngay mọi vai trò, bật/tắt thanh thông báo và thư viện, khôi phục dữ liệu mẫu có xác nhận.

## Giới hạn đã ghi rõ

- Dữ liệu là mẫu seeded, lưu `localStorage` từng trình duyệt (`vanflow-demo-v2`), chưa có backend/API thật.
- Không có đăng ký / quên mật khẩu: demo dùng tài khoản cố định để người chấm bấm được ngay.
- Các màn Guest và màn phụ (hồ sơ, thông báo, 403/404) thuộc mốc sau, xem `../docs/screen-list.md`.