# VănFlow — nền tảng học Ngữ văn đa vai trò

Đồ án môn **Phát triển ứng dụng Web cơ bản (CSE122)** · nhóm Vodoi · Trường Đại học Thủy lợi.

VănFlow giúp học sinh đọc hiểu tác phẩm, lập dàn ý, viết bài và luyện tập; giúp giáo viên giao bài có hạn nộp và chấm bài minh bạch; giúp quản trị viên cấu hình toàn bộ website.

## Link nhanh

- **Demo trực tuyến (GitHub Pages):** https://nguyenhoangminhduc191.github.io/cse122-vanflow-nhomvodoi/ *(sống sau khi bật Pages từ nhánh `gh-pages`)*
- **Thiết kế gốc Canva:** xem `design/canva-link.txt`
- **Demo trong repo:** [`demo/index.html`](demo/index.html) — mở trực tiếp bằng trình duyệt, không cần cài gì.

## Cấu trúc repo

```
.
├── README.md
├── docs/
│   ├── project-proposal.md        # đề xuất dự án
│   ├── screen-list.md             # danh sách màn hình + người phụ trách
│   ├── team-assignment.md         # phân công nhiệm vụ nhóm
│   └── current-project-audit.md   # kiểm kê hiện trạng trước mỗi mốc
├── design/
│   ├── canva-link.txt             # link file thiết kế Canva
│   ├── vanflow-homepage-mockup.svg
│   ├── sitemap.svg                # sơ đồ phân cấp màn hình
│   ├── user-flow.svg              # luồng tương tác giữa 3 vai trò
│   ├── ui-design/
│   │   ├── design-system.svg      # màu, chữ, thành phần
│   │   ├── ui-student.svg         # mockup học sinh
│   │   ├── ui-shared-01.svg       # đăng nhập + thư viện tác phẩm
│   │   └── ui-teacher-admin.svg   # mockup giáo viên + quản trị
│   ├── wireframe/
│   │   ├── wireframe-student.svg
│   │   ├── wireframe-shared.svg
│   │   └── wireframe-teacher-admin.svg
│   └── screens/                   # 6 ảnh xuất từ Canva (5 desktop + 1 mobile)
└── demo/                          # bản demo tương tác (HTML/CSS/JS thuần)
    ├── README.md                  # tài khoản demo + giới hạn của bản demo
    ├── index.html
    ├── css/style.css
    └── js/main.js
```

Nhánh `gh-pages` chứa bản đóng gói của `demo/` để GitHub Pages phục vụ trực tiếp.

## Tài khoản demo

Mật khẩu chung: `demo123` (hoặc bấm nút chọn nhanh ngoài màn đăng nhập).

| Vai trò | Email | Thấy gì |
| --- | --- | --- |
| Học sinh | `minhanh@vanflow.local` | Lớp 10A1 + GV phụ trách, bài tập cần làm, hạn nộp, bảng điểm, thư viện |
| Giáo viên | `co.lan@vanflow.local` | Sửa bảng điểm, giao bài có hạn, chấm bài, quản lý lớp 10A1 & 11A3 |
| Quản trị | `admin@vanflow.local` | Người dùng, cấu hình tên/màu/thông báo web, khôi phục dữ liệu |

Dữ liệu demo lưu trong `localStorage` của từng trình duyệt: mỗi người xem có bản sao riêng, thao tác của người này không ảnh hưởng người khác.

## Công nghệ

HTML · CSS · JavaScript thuần (không framework) · Git/GitHub · GitHub Pages.
Mốc sau dự kiến nối JSON Server làm API giả lập theo `docs/project-proposal.md`.

## Hiện trạng nhóm

| Thành viên | Vai trò | Trạng thái |
| --- | --- | --- |
| Nguyễn Hoàng Minh Đức (`nguyenhoangminhduc191`) | SV1 — Guest/Student + giao diện chung | Đã xác nhận |
| Đỗ Hoàng Anh (`hoanganh2007cv-cmyk`) | SV2 — Teacher + dữ liệu/review | Đã xác nhận |
| Đồng Văn Hữu Phát (`TLUxTLA`) | SV3 — Admin + tích hợp/release | Đã xác nhận |

Chi tiết phân công và việc từng mốc: `docs/team-assignment.md`, `docs/current-project-audit.md`.
