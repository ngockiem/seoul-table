# SEOUL TABLE — Korean Dining, Saigon

Website giới thiệu nhà hàng ẩm thực Hàn Quốc cao cấp phong cách kể chuyện toàn màn hình (**Scrollytelling**), là **dự án demo thiết kế & phát triển web của NK làm web**.

- **Live Demo:** [https://seoul-table.nklamweb.com](https://seoul-table.nklamweb.com)
- **Đơn vị thực hiện:** NK làm web

---

## Điểm nổi bật

- **Trải nghiệm kể chuyện 7 phân cảnh (Full-Viewport Scrollytelling):** Điều hướng mượt mà qua từng chương (Trang chủ, Câu chuyện di sản, Đặc sắc ẩm thực, Thực đơn quỹ đạo bán nguyệt, Không gian kiến trúc, Địa điểm & Đặt bàn).
- **Đa ngôn ngữ (VI / KO / EN):** Chuyển đổi trực tiếp giữa Tiếng Việt, Tiếng Hàn và Tiếng Anh trên toàn bộ giao diện.
- **Thực đơn quỹ đạo & Modal 3D:** Chọn nhóm món trên vòng cung bán nguyệt với hiệu ứng thu – bung nhịp nhàng, tải trước hình ảnh không giật trắng, kèm hộp thoại xem toàn bộ thực đơn dạng thẻ xếp lớp 3D.
- **Tối ưu hiệu năng & triển khai tĩnh (Static Export):** Toàn bộ tài nguyên ảnh WebP, hình động nền và font chữ được tối ưu để chạy nhanh trên GitHub Pages và Cloudflare CDN.

---

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router, Static Export)
- **Ngôn ngữ:** TypeScript
- **Giao diện & Animation:** Tailwind CSS v4, CSS Choreography, Motion, Lucide React

---

## Chạy dự án ở môi trường local

```bash
# Cài đặt thư viện
npm install

# Khởi chạy dev server (http://localhost:3000)
npm run dev

# Kiểm tra bản build tĩnh cho GitHub Pages (xuất ra thư mục out/)
npm run build:gh
```

---

## Cấu trúc thư mục chính

```text
├── app/                # Trang chính, layout, cấu hình font & CSS toàn cục
├── components/         # Thành phần giao diện và 7 scene scrollytelling
├── lib/                # Dữ liệu thực đơn, bản dịch đa ngôn ngữ và tiện ích đường dẫn
├── public/
│   ├── CNAME           # Tên miền tùy chỉnh seoul-table.nklamweb.com (bắt buộc để dùng root path /)
│   ├── .nojekyll       # Giữ nguyên thư mục _next/ khi deploy GitHub Pages
│   ├── images/         # Hình ảnh tĩnh (WebP/JPG), logo NK.svg và bộ favicon (.ico, .png)
│   └── video/          # Hình động nền cho phân cảnh Câu chuyện
└── .github/workflows/  # GitHub Actions tự động build & deploy lên GitHub Pages
```

---

## Triển khai GitHub Pages & tên miền Cloudflare (`seoul-table.nklamweb.com`)

1. Push mã nguồn lên nhánh `main` (hoặc `master`) trên GitHub (đảm bảo đã có sẵn file `public/CNAME` chứa `seoul-table.nklamweb.com`).
2. Trong repository GitHub, vào **Settings → Pages → Source**, chọn **GitHub Actions**.
3. Khi trỏ tên miền `seoul-table.nklamweb.com` qua **Cloudflare**:
   - Tạo bản ghi DNS **CNAME** cho subdomain `seoul-table` trỏ về `<username>.github.io` (nên tắt Proxy / để DNS only khi GitHub cấp chứng chỉ SSL lần đầu, sau đó bật Enforce HTTPS).
   - Nhập `seoul-table.nklamweb.com` vào mục **Custom domain** trong **Settings → Pages**.
4. **Lưu ý lỗi mất CSS / ảnh khi dùng tên miền riêng:** Khi có `public/CNAME`, workflow `.github/workflows/deploy.yml` sẽ tự động build với đường dẫn gốc (`/`) thay vì subpath `/<tên-repo>/` của GitHub Pages, giúp toàn bộ CSS (`/_next/...`), ảnh (`/images/...`), favicon và video tải chính xác trên `https://seoul-table.nklamweb.com/`. Nếu sau này chuyển sang chạy thử bằng link `https://<username>.github.io/<tên-repo>/`, chỉ cần xóa file `public/CNAME` trước khi push.

---

*Dự án demo được thiết kế và xây dựng bởi **NK làm web**.*
