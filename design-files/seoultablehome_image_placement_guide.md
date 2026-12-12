# Hướng Dẫn Quản Lý & Gắn Ảnh — SEOUL TABLE (`SeoulTableHome.html`)

Tài liệu này tổng hợp toàn bộ **43 tài nguyên ảnh** đang sử dụng trong trang `screens/seoul-table-home/SeoulTableHome.html`, đã được xuất thành các node ảnh độc lập trên canvas (đặt tên tiếng Anh theo quy chuẩn, tách thành lưới riêng bên dưới khu vực thiết kế chính) với kích thước **tối thiểu 1600×1200px hoặc đạt chuẩn 2× Retina** để đảm bảo độ sắc nét khi export và in ấn.

---

## 1. Quy chuẩn kích thước Retina & Export

| Nhóm ảnh | Tỷ lệ | Kích thước file / node (Retina) | Mục đích sử dụng |
| :--- | :---: | :---: | :--- |
| **Ảnh nền toàn màn hình (Full-bleed BG)** | 16:9 | `2560 × 1440 px` | Ảnh nền Hero (Scene 01), Craftsmanship (Scene 03), Reservation (Scene 07) |
| **Ảnh không gian & Bản đồ ngang (Wide Content)** | 16:9 | `2134 × 1200 px` | Ảnh chi tiết 3 khu vực không gian (Scene 05) & Bản đồ 2D (Scene 06) |
| **Ảnh minh họa & Không gian (4:3)** | 4:3 | `1600 × 1200 px` | Artwork tách nền Scene 01, ảnh mặt tiền & slide không khí Scene 06 |
| **Ảnh món ăn, Orb & Icon nút bấm (1:1)** | 1:1 | `1600 × 1600 px` | Toàn bộ 20 ảnh món ăn (Scene 04), 3 Orb & 3 Icon Scene 05, 3 Icon Scene 06 |
| **Keyframe Poster Video (Scene 02)** | 16:9 | `1376 × 768 px` | Poster tĩnh cho video loop câu chuyện (đã có sẵn trong lưới Flow Keyframes) |

> **Lưu ý khi xuất file từ Canvas:** Chọn từng node ảnh trên lưới mới (hoặc chọn hàng loạt) → nhấn **Download (`Shift + D`)** hoặc **Export (`Cmd/Ctrl + Shift + E`)**. Các file PNG có hậu tố `_transparent.png` giữ nguyên kênh trong suốt (RGBA).

---

## 2. Danh sách chi tiết ảnh theo từng Scene

### Scene 01 — Trang chủ & Câu chuyện thương hiệu (`#scene-01`)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước Export |
| :--- | :--- | :--- | :---: |
| `Scene 01 — Hero Charcoal BBQ Background` | `images/scene01_hero_bbq.jpg` | Thẻ `<img>` nền đầu Scene 01 (dòng ~683) | `2560 × 1440` |
| `Scene 01 — Story Slide 01 Onggi Artwork` | `images/scene01_art_01_transparent.png` | `#slide-art` mặc định & mảng `SLIDES[0].img` | `1600 × 1200` |
| `Scene 01 — Story Slide 02 Brazier Artwork` | `images/scene01_art_02_transparent.png` | Mảng `SLIDES[1].img` (tự động chuyển mỗi 2s) | `1600 × 1200` |
| `Scene 01 — Story Slide 03 Dining Table Artwork` | `images/scene01_art_03_transparent.png` | Mảng `SLIDES[2].img` (tự động chuyển mỗi 2s) | `1600 × 1200` |

### Scene 02 — Dòng chảy di sản (`#scene-02`)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước Export |
| :--- | :--- | :--- | :---: |
| `Flow Keyframe 01 — Past Heritage` *(lưới Flow Keyframes)* | `images/scene02_flow_01_past.jpg` | Thuộc tính `poster="..."` của `<video>` Scene 02 | `1376 × 768` |

### Scene 03 — Nghệ thuật nướng than hoa (`#scene-03`)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước Export |
| :--- | :--- | :--- | :---: |
| `Scene 03 — Charcoal Galbi Craft Background` | `images/scene03_charcoal_galbi.jpg` | `<img id="s3-bg-0">` (ảnh nền tab Nướng Than Hoa) | `2560 × 1440` |

*(Ghi chú: `#s3-bg-1`, `#s3-bg-2`, `#s3-bg-3` dùng lại các ảnh món ăn `menu_02_bibimbap.jpg`, `menu_stew_bulgogi.jpg`, `menu_drink_makgeolli.jpg` ở độ phân giải `1600 × 1600`.)*

### Scene 04 — Thực đơn (`#scene-04` & `MENU_CATEGORIES` trong JS)
Tất cả 20 món ăn đều dùng tỷ lệ `1:1` (`1600 × 1600 px`), hiển thị ở danh sách orb desktop, `#mobile-dish-img` trên di động và modal chi tiết món ăn:

**Nhóm 01 — Nướng Than Hoa (Charcoal BBQ):**
| Tên Node (Tiếng Anh) | Đường dẫn file | Khóa dữ liệu JS (`MENU_CATEGORIES.bbq`) | Kích thước |
| :--- | :--- | :--- | :---: |
| `Menu — Hanwoo Galbi` | `images/menu_01_hanwoo_galbi.jpg` | `items[0]` — HANWOO GALBI (cũng là `#mobile-dish-img` mặc định) | `1600 × 1600` |
| `Menu — Iberico Samgyeopsal` | `images/menu_05_samgyeopsal.jpg` | `items[1]` — SAMGYEOPSAL | `1600 × 1600` |
| `Menu — Chadolbagi Brisket` | `images/menu_bbq_chadolbagi.jpg` | `items[2]` — CHADOLBAGI | `1600 × 1600` |
| `Menu — Yangnyeom Galbi` | `images/menu_bbq_yangnyeom.jpg` | `items[3]` — YANGNYEOM GALBI | `1600 × 1600` |
| `Menu — Daewang King Galbi` | `images/menu_bbq_daewang.jpg` | `items[4]` — DAEWANG GALBI | `1600 × 1600` |

**Nhóm 02 — Lẩu & Canh Truyền Thống (Stews & Hotpot):**
| Tên Node (Tiếng Anh) | Đường dẫn file | Khóa dữ liệu JS (`MENU_CATEGORIES.stew`) | Kích thước |
| :--- | :--- | :--- | :---: |
| `Menu — Aged Kimchi Jjigae` | `images/menu_03_kimchi_jjigae.jpg` | `items[0]` — KIMCHI JJIGAE | `1600 × 1600` |
| `Menu — Ttukbaegi Bulgogi` | `images/menu_stew_bulgogi.jpg` | `items[1]` — BULGOGI JEONGOL (kiêm `#s3-bg-2`) | `1600 × 1600` |
| `Menu — Doenjang Jjigae` | `images/menu_stew_doenjang.jpg` | `items[2]` — DOENJANG JJIGAE | `1600 × 1600` |
| `Menu — Royal Galbitang` | `images/menu_stew_galbitang.jpg` | `items[3]` — GALBITANG | `1600 × 1600` |
| `Menu — Seoul Budae Jjigae` | `images/menu_stew_budae.jpg` | `items[4]` — BUDAE JJIGAE | `1600 × 1600` |

**Nhóm 03 — Cơm & Mì Nghệ Nhân (Rice & Noodles):**
| Tên Node (Tiếng Anh) | Đường dẫn file | Khóa dữ liệu JS (`MENU_CATEGORIES.noodle`) | Kích thước |
| :--- | :--- | :--- | :---: |
| `Menu — Dolsot Bibimbap` | `images/menu_02_bibimbap.jpg` | `items[0]` — BIBIMBAP (kiêm `#s3-bg-1`) | `1600 × 1600` |
| `Menu — Pyongyang Naengmyeon` | `images/menu_noodle_naengmyeon.jpg` | `items[1]` — MUL NAENGMYEON | `1600 × 1600` |
| `Menu — Royal Japchae` | `images/menu_noodle_japchae.jpg` | `items[2]` — JAPCHAE | `1600 × 1600` |
| `Menu — Haemul Pajeon` | `images/menu_04_haemul_pajeon.jpg` | `items[3]` — HAEMUL PAJEON | `1600 × 1600` |
| `Menu — Handmade Kalguksu` | `images/menu_noodle_kalguksu.jpg` | `items[4]` — HAEMUL KALGUKSU | `1600 × 1600` |

**Nhóm 04 — Rượu & Trà (Drinks & Tea):**
| Tên Node (Tiếng Anh) | Đường dẫn file | Khóa dữ liệu JS (`MENU_CATEGORIES.drink`) | Kích thước |
| :--- | :--- | :--- | :---: |
| `Menu — Artisanal Makgeolli` | `images/menu_drink_makgeolli.jpg` | `items[0]` — MAKGEOLLI (kiêm `#s3-bg-3`) | `1600 × 1600` |
| `Menu — Craft Soju` | `images/menu_drink_soju.jpg` | `items[1]` — SOJU CHEONGPO | `1600 × 1600` |
| `Menu — Bokbunja Berry Wine` | `images/menu_drink_bokbunja.jpg` | `items[2]` — BOKBUNJA | `1600 × 1600` |
| `Menu — Yuja Highball` | `images/menu_drink_yuzu_highball.jpg` | `items[3]` — YUZU HIGHBALL | `1600 × 1600` |
| `Menu — Omija Tea` | `images/menu_drink_omijacha.jpg` | `items[4]` — OMIJACHA | `1600 × 1600` |

### Scene 05 — Không gian & Trải nghiệm (`#scene-05` & `S5_ZONES` trong JS)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước |
| :--- | :--- | :--- | :---: |
| `Scene 05 — Hanok Private Room Zone` | `images/scene05_zone_hanok.jpg` | `S5_ZONES.hanok.photo` (ảnh chi tiết phòng VIP) | `2134 × 1200` |
| `Scene 05 — Hanok Zone Orb Thumbnail` | `images/scene05_orb_hanok.jpg` | `S5_ZONES.hanok.orb` (vòng tròn chọn khu vực) | `1600 × 1600` |
| `Scene 05 — Hanok Zone Icon` | `images/scene05_icon_hanok_transparent.png` | `S5_ZONES.hanok.icon` (icon tách nền trong nút) | `1600 × 1600` |
| `Scene 05 — Charcoal Main Hall Zone` | `images/scene05_zone_hall.jpg` | `S5_ZONES.hall.photo` & `#s5-zone-detail-img` mặc định | `2134 × 1200` |
| `Scene 05 — Main Hall Zone Orb Thumbnail` | `images/scene05_orb_hall.jpg` | `S5_ZONES.hall.orb` (vòng tròn chọn khu vực) | `1600 × 1600` |
| `Scene 05 — Main Hall Zone Icon` | `images/scene05_icon_hall_transparent.png` | `S5_ZONES.hall.icon` (icon tách nền trong nút) | `1600 × 1600` |
| `Scene 05 — Open Courtyard Garden Zone` | `images/scene05_zone_courtyard.jpg` | `S5_ZONES.courtyard.photo` (ảnh sân vườn) | `2134 × 1200` |
| `Scene 05 — Courtyard Zone Orb Thumbnail` | `images/scene05_orb_courtyard.jpg` | `S5_ZONES.courtyard.orb` (vòng tròn chọn khu vực) | `1600 × 1600` |
| `Scene 05 — Courtyard Zone Icon` | `images/scene05_icon_courtyard_transparent.png` | `S5_ZONES.courtyard.icon` (icon tách nền trong nút) | `1600 × 1600` |

### Scene 06 — Địa điểm & Liên hệ (`#scene-06` & `S6_SLIDES` trong JS)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước |
| :--- | :--- | :--- | :---: |
| `Scene 06 — Saigon Restaurant Facade` | `images/scene06_facade_saigon.jpg` | Thẻ `<img>` mặt tiền nhà hàng tại Sala | `1600 × 1200` |
| `Scene 06 — Dining Guests Atmosphere` | `images/scene06_slide_guests.jpg` | `S6_SLIDES[3].src` (slide không khí thực khách) | `1600 × 1200` |
| `Scene 06 — Hospitality Team Portrait` | `images/scene06_slide_staff.jpg` | `S6_SLIDES[0].src` (slide đội ngũ phục vụ) | `1600 × 1200` |
| `Scene 06 — Illustrated District 1 Map` | `images/scene06_map_2d.jpg` | Thẻ `<img>` bản đồ 2D minh họa đường đi | `2134 × 1200` |
| `Scene 06 — Book Table Button Icon` | `images/scene06_btn_book_transparent.png` | Icon nút "Đặt Bàn" | `1600 × 1600` |
| `Scene 06 — Contact Button Icon` | `images/scene06_btn_contact_transparent.png` | Icon nút "Liên Hệ" | `1600 × 1600` |
| `Scene 06 — Directions Button Icon` | `images/scene06_btn_directions_transparent.png` | Icon nút "Chỉ Đường" | `1600 × 1600` |

### Scene 07 — Đặt bàn (`#scene-07`)
| Tên Node (Tiếng Anh) | Đường dẫn file | Vị trí gắn trong HTML / JS | Kích thước |
| :--- | :--- | :--- | :---: |
| `Scene 07 — Korean Feast Reservation Background` | `images/scene07_feast_table.jpg` | Thẻ `<img>` nền mờ bàn tiệc (opacity 15%) | `2560 × 1440` |

---

## 3. Hướng dẫn gắn & thay ảnh vào trang `SeoulTableHome.html`

1. **Quy tắc đường dẫn tương đối:** File HTML nằm tại `screens/seoul-table-home/SeoulTableHome.html`, nên mọi đường dẫn ảnh đều bắt đầu bằng tiền tố `../../images/<ten-file>`.
2. **Thay ảnh tĩnh (HTML trực tiếp):**
   - Tìm đến thẻ `<img>` có `id` hoặc `src` tương ứng (ví dụ `#s3-bg-0`, `#s5-zone-detail-img`, `#mobile-dish-img`, hoặc ảnh nền Scene 01 / Scene 07).
   - Thay giá trị `src="../../images/..."` bằng tên file mới.
3. **Thay ảnh động (JavaScript Data Arrays):**
   - **Slide câu chuyện (Scene 01):** Sửa thuộc tính `img` trong mảng `SLIDES`.
   - **Thực đơn 20 món (Scene 04):** Sửa thuộc tính `img` trong object `MENU_CATEGORIES` (`bbq`, `stew`, `noodle`, `drink`). Ảnh này tự động cập nhật cho cả danh sách orb desktop, thẻ di động và modal phóng to.
   - **Không gian 3 khu vực (Scene 05):** Sửa `icon`, `orb`, và `photo` trong object `S5_ZONES` (`courtyard`, `hall`, `hanok`).
   - **Slide địa điểm (Scene 06):** Sửa thuộc tính `src` trong mảng `S6_SLIDES`.
4. **Giữ đúng tỷ lệ khung hình & tách nền:**
   - Các ảnh icon và artwork có hậu tố `_transparent.png` cần giữ định dạng **PNG (nền trong suốt)** để hiệu ứng ánh sáng nền và đổ bóng hoạt động đúng.
   - Khi thay ảnh mới, nên giữ tối thiểu kích thước Retina tương ứng (`1600×1600`, `1600×1200`, `2134×1200`, hoặc `2560×1440`) để không bị vỡ nét trên màn hình HiDPI/Retina.
