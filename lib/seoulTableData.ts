import type { FallbackImageKey } from './fallbackImages';

export type Lang = 'vi' | 'ko' | 'en';

export interface LocalizedText {
  vi: string;
  ko: string;
  en: string;
}

export interface DishItem {
  num: string;
  title: string;
  kr: string;
  price: string;
  img: string;
  fallbackKey: FallbackImageKey;
  desc: LocalizedText;
}

export interface MenuCategory {
  id: string;
  kr: string;
  label: LocalizedText;
  dishes: DishItem[];
}

export interface StorySlide {
  id: 'onggi' | 'bbq' | 'hanok';
  img: string;
  fallbackKey: FallbackImageKey;
  tab: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ZoneItem {
  id: 'courtyard' | 'hall' | 'hanok';
  kr: string;
  icon: string;
  orb: string;
  photo: string;
  fallbackKey: FallbackImageKey;
  name: LocalizedText;
  summary: LocalizedText;
  desc: LocalizedText;
  seats: LocalizedText;
  tables: LocalizedText;
  highlight: LocalizedText;
}

export interface MarqueeSlide {
  src: string;
  fallbackKey: FallbackImageKey;
  caption: LocalizedText;
}

export interface SelectOption {
  value: string;
  label: LocalizedText;
}

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  zone: string;
  decor: string;
  createdAt: string;
}

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  vi: {
    'nav.story': 'Câu Chuyện',
    'nav.menu': 'Thực Đơn',
    'nav.experience': 'Trải Nghiệm',
    'nav.location': 'Địa Điểm',
    'nav.book': 'Đặt Bàn',
    's1.eyebrow': 'SEOUL TABLE — KOREAN DINING',
    's1.heading': 'TINH HOA ẨM THỰC HÀN GIỮA LÒNG SÀI GÒN.',
    's1.subtitle': 'Trải nghiệm nghệ thuật ẩm thực Hàn Quốc chuẩn vị giữa lòng Sài Gòn.',
    's1.cta': 'Khám Phá Câu Chuyện',
    's2.eyebrow': '02 — CÂU CHUYỆN',
    's2.heading': 'HÀNH TRÌNH BẾP SEOUL.',
    's2.step1.meta': '01 · SEOUL, 1998',
    's2.step1.title': 'Bếp Gia Truyền Chef Park',
    's2.step1.desc': 'Ba đời giữ bí quyết ủ tương chum Onggi và lửa than hoa tại Bukchon, Seoul.',
    's2.step2.meta': '02 · VIỆT NAM',
    's2.step2.title': 'Cảm Hứng Gia Vị Bản Địa',
    's2.step2.desc': 'Say mê thảo mộc tươi và nghệ thuật tẩm ướp đầy tinh tế khi đặt chân đến Việt Nam.',
    's2.step3.meta': '03 · HAI NĂM MÀY MÒ',
    's2.step3.title': 'Giao Thoa Tinh Hoa Hàn – Việt',
    's2.step3.desc': 'Hai năm thử nghiệm bên bếp lửa để vị thanh tao xứ Hàn hòa quyện cùng hương vị Việt.',
    's2.step4.meta': '04 · SÀI GÒN',
    's2.step4.title': 'Bàn Tiệc Sẻ Chia',
    's2.step4.desc': 'Seoul Table mở cửa tại Sala để gửi trọn tâm huyết ấy tới thực khách Sài Gòn.',
    's3.eyebrow': '03 — ĐẶC SẮC',
    's3.heading': 'TINH HOA BÀN TIỆC.',
    's3.step1.meta': '01 · NƯỚNG THAN HOA',
    's3.step1.title': 'Thịt Bò Tuyển Chọn & Than Hồng',
    's3.step1.desc': 'Từng lát thịt vân cẩm thạch được nướng trực tiếp trên than hoa tự nhiên, giữ trọn vị ngọt thanh và hương khói dịu.',
    's3.step2.meta': '02 · MÌ & CƠM',
    's3.step2.title': 'Cơm Thố Đá & Mì Thủ Công',
    's3.step2.desc': 'Gạo dẻo thơm giòn đáy thố đá Dolsot cùng sợi mì Kalguksu cán tay và nước dùng thanh tao chuẩn vị Seoul.',
    's3.step3.meta': '03 · LẨU & CANH',
    's3.step3.title': 'Nước Dùng Ninh Chậm Trọn Vị',
    's3.step3.desc': 'Tương ủ chum Onggi hòa quyện cùng nước hầm xương nhiều giờ, mang đến nồi lẩu Bulgogi và canh Jjigae ấm nồng.',
    's3.step4.meta': '04 · RƯỢU & TRÀ',
    's3.step4.title': 'Rượu Thủ Công & Trà Ngũ Vị',
    's3.step4.desc': 'Makgeolli ủ men truyền thống, Soju chưng cất tinh khiết và trà Omija thanh mát cân bằng hoàn hảo cho bữa tiệc nướng.',
    's4.eyebrow': '04 — THỰC ĐƠN ĐẶC TRƯNG',
    's4.heading': 'BỮA TIỆC CỦA MỌI GIÁC QUAN.',
    's4.viewAll': 'Xem Toàn Bộ Thực Đơn',
    's5.eyebrow': '05 — KHÔNG GIAN & SƠ ĐỒ KIẾN TRÚC',
    's5.heading': 'BA TẦNG KHÔNG GIAN. MỘT TRẢI NGHIỆM TRỌN VẸN.',
    'spec.seats': 'Số Ghế / Bàn',
    'spec.tables': 'Bàn Nướng',
    'spec.highlight': 'Đặc Trưng',
    's6.eyebrow': '06 — ĐIỂM HẸN TẠI SÀI GÒN',
    's6.heading': 'BÀN TIỆC HÀN QUỐC ĐANG CHỜ BẠN.',
    's6.infoLabel': 'ĐỊA CHỈ & THÔNG TIN LIÊN HỆ',
    's6.hours': 'Giờ mở cửa: 10:00 – 22:00 (Hàng ngày)',
    's6.phone': 'Hotline: (028) 0000 0000 · Concierge',
    's6.parking': 'Bãi đỗ ô tô rộng rãi & hỗ trợ đón khách tại sảnh',
    's6.btnBook': 'Đặt Bàn',
    's6.btnBookSub': 'Giữ bàn trước tại sảnh',
    's6.btnContact': 'Liên Hệ',
    's6.btnContactSub': 'Hotline (028) 0000 0000',
    's6.btnDir': 'Chỉ Đường',
    's6.btnDirSub': 'Lộ trình đến KĐT Sala',
    's6.copied': 'Đã sao chép số hotline: (028) 0000 0000',
    's7.eyebrow': '07 — LỜI MỜI ĐẶT BÀN',
    's7.heading': 'MỖI BỮA ĂN LÀ MỘT CÂU CHUYỆN.',
    's7.subtitle': 'Hãy kể câu chuyện của bạn với chúng tôi',
    'form.nameLabel': 'Họ và tên',
    'form.phoneLabel': 'Số điện thoại',
    'form.dateLabel': 'Ngày dùng bữa',
    'form.timeLabel': 'Khung giờ',
    'form.guestsLabel': 'Số lượng khách',
    'form.zoneLabel': 'Khu vực mong muốn',
    'form.decorLabel': 'Yêu cầu trang trí (không bắt buộc)',
    'form.decorPlaceholder': 'Trang trí sinh nhật, tiệc công ty, hoa bàn...',
    'form.submit': 'Gửi Lời Hẹn Đặt Bàn',
    'form.confirmed': 'Cảm ơn quý khách! Yêu cầu giữ bàn đã được tiếp nhận — Concierge sẽ liên hệ xác nhận trong ít phút.',
    'form.errorPhone': 'Vui lòng nhập số điện thoại hợp lệ (tối thiểu 8 chữ số).',
    'modal.title': 'Đặt Bàn Tại Seoul Table',
    'modal.name': 'Họ và Tên',
    'modal.phone': 'Số Điện Thoại',
    'modal.date': 'Ngày',
    'modal.time': 'Giờ',
    'modal.guests': 'Số Khách',
    'modal.cancel': 'Đóng',
    'modal.confirm': 'Xác Nhận Đặt Bàn',
    'modal.success': 'Yêu cầu đặt bàn của quý khách đã được ghi nhận. Chúng tôi sẽ liên hệ xác nhận trong ít phút.',
  },
  ko: {
    'nav.story': '브랜드 스토리',
    'nav.menu': '시그니처 메뉴',
    'nav.experience': '다이닝 공간',
    'nav.location': '오시는 길',
    'nav.book': '예약하기',
    's1.eyebrow': 'SEOUL TABLE — KOREAN DINING',
    's1.heading': '사이공의 중심, 서울의 미학을 담다.',
    's1.subtitle': '사이공의 중심에서 경험하는 정통 코리안 파인 다이닝.',
    's1.cta': '스토리 살펴보기',
    's2.eyebrow': '02 — 브랜드 스토리',
    's2.heading': '서울 부엌의 여정.',
    's2.step1.meta': '01 · SEOUL, 1998',
    's2.step1.title': '박태준 셰프의 가문 비법',
    's2.step1.desc': '서울 북촌에서 3대째 이어온 전통 옹기 장 숙성과 참숯 구이의 정수.',
    's2.step2.meta': '02 · VIETNAM',
    's2.step2.title': '현지 식재료와의 만남',
    's2.step2.desc': '베트남의 신선한 허브와 섬세한 마리네이드 기법에서 받은 깊은 영감.',
    's2.step3.meta': '03 · TWO YEARS',
    's2.step3.title': '2년의 연구, 한·베의 조화',
    's2.step3.desc': '2년간의 숯불 연구 끝에 완성한 한식의 정갈함과 베트남 풍미의 조화.',
    's2.step4.meta': '04 · SAIGON',
    's2.step4.title': '함께 나누는 식탁',
    's2.step4.desc': '살라의 서울 테이블에서 두 문화가 어우러진 진심을 전합니다.',
    's3.eyebrow': '03 — 시그니처',
    's3.heading': '서울 테이블의 정수.',
    's3.step1.meta': '01 · 참숯 구이',
    's3.step1.title': '최상급 마블링과 자연 숯불',
    's3.step1.desc': '섬세한 마블링의 육류를 은은한 참숯 위에서 정교하게 구워 육즙과 훈연의 깊은 풍미를 살립니다.',
    's3.step2.meta': '02 · 면 & 밥',
    's3.step2.title': '돌솥 비빔밥과 수타 칼국수',
    's3.step2.desc': '구수한 누룽지가 어우러진 돌솥 비빔밥과 손으로 빚은 면발, 맑고 깊은 육수의 정통 한식 한 그릇.',
    's3.step3.meta': '03 · 전골 & 찌개',
    's3.step3.title': '정성껏 우려낸 깊은 국물',
    's3.step3.desc': '전통 옹기 숙성 장류와 오랜 시간 고아낸 육수가 만나 불고기 전골과 찌개의 깊은 맛을 완성합니다.',
    's3.step4.meta': '04 · 전통주 & 차',
    's3.step4.title': '수제 막걸리와 오미자차',
    's3.step4.desc': '전통 누룩으로 빚은 막걸리와 증류식 소주, 상큼한 오미자차가 구이 요리의 여운을 우아하게 감쌉니다.',
    's4.eyebrow': '04 — 시그니처 메뉴',
    's4.heading': '오감을 채우는 미식의 향연.',
    's4.viewAll': '전체 메뉴 보기',
    's5.eyebrow': '05 — 공간과 아키텍처',
    's5.heading': '세 가지 공간, 하나의 깊은 여운.',
    'spec.seats': '테이블당 좌석',
    'spec.tables': '화로 테이블',
    'spec.highlight': '공간 특징',
    's6.eyebrow': '06 — 사이공에서의 만남',
    's6.heading': '당신의 테이블이 기다립니다.',
    's6.infoLabel': '위치 및 이용 안내',
    's6.hours': '영업시간: 10:00 – 22:00 (연중무휴)',
    's6.phone': '예약 문의: (028) 0000 0000 · 컨시어지',
    's6.parking': '넓은 전용 주차 공간 & 발렛 서비스 제공',
    's6.btnBook': '예약하기',
    's6.btnBookSub': '다이닝 테이블 사전 예약',
    's6.btnContact': '전화 문의',
    's6.btnContactSub': '직통 (028) 0000 0000',
    's6.btnDir': '길찾기',
    's6.btnDirSub': '살라 도심 오시는 길',
    's6.copied': '전화번호가 복사되었습니다: (028) 0000 0000',
    's7.eyebrow': '07 — 테이블 예약',
    's7.heading': '모든 식사는 하나의 이야기입니다.',
    's7.subtitle': '당신의 이야기를 저희에게 들려주세요',
    'form.nameLabel': '성함',
    'form.phoneLabel': '연락처',
    'form.dateLabel': '방문 날짜',
    'form.timeLabel': '방문 시간',
    'form.guestsLabel': '인원 수',
    'form.zoneLabel': '선호 공간',
    'form.decorLabel': '파티 / 데코레이션 요청 (선택)',
    'form.decorPlaceholder': '생일 파티, 기업 회식, 테이블 플라워 등...',
    'form.submit': '테이블 예약 신청',
    'form.confirmed': '예약 요청이 접수되었습니다. 컨시어지가 곧 연락드리겠습니다.',
    'form.errorPhone': '유효한 연락처를 입력해 주세요 (최소 8자리).',
    'modal.title': '서울 테이블 예약',
    'modal.name': '성함',
    'modal.phone': '연락처',
    'modal.date': '날짜',
    'modal.time': '시간',
    'modal.guests': '인원',
    'modal.cancel': '닫기',
    'modal.confirm': '예약 확정',
    'modal.success': '예약 요청이 접수되었습니다. 곧 확인 연락을 드리겠습니다.',
  },
  en: {
    'nav.story': 'Our Story',
    'nav.menu': 'Menu',
    'nav.experience': 'Experience',
    'nav.location': 'Location',
    'nav.book': 'Book a Table',
    's1.eyebrow': 'SEOUL TABLE — KOREAN DINING',
    's1.heading': 'SEOUL CULINARY CRAFT IN THE HEART OF SAIGON.',
    's1.subtitle': 'An Authentic Korean Dining Experience in Saigon.',
    's1.cta': 'Discover Our Story',
    's2.eyebrow': '02 — OUR STORY',
    's2.heading': 'THE SEOUL KITCHEN.',
    's2.step1.meta': '01 · SEOUL, 1998',
    's2.step1.title': 'Chef Park’s Family Legacy',
    's2.step1.desc': 'Three generations of Onggi fermentation and charcoal craft in Bukchon, Seoul.',
    's2.step2.meta': '02 · VIETNAM',
    's2.step2.title': 'Inspired by Local Craft',
    's2.step2.desc': 'Drawn to Vietnam’s vibrant herbs and nuanced marination techniques.',
    's2.step3.meta': '03 · TWO YEARS',
    's2.step3.title': 'Blending Korean & Vietnamese',
    's2.step3.desc': 'Two years of hearth trials uniting Korean clarity with Vietnamese depth.',
    's2.step4.meta': '04 · SAIGON',
    's2.step4.title': 'A Table to Share',
    's2.step4.desc': 'Seoul Table opened in Sala to share this heartfelt harmony across Saigon.',
    's3.eyebrow': '03 — SIGNATURES',
    's3.heading': 'THE SIGNATURE CRAFT.',
    's3.step1.meta': '01 · CHARCOAL BBQ',
    's3.step1.title': 'Marbled Cuts Over Natural Embers',
    's3.step1.desc': 'Hand-selected cuts seared over glowing natural charcoal to lock in delicate sweetness and subtle oak smoke.',
    's3.step2.meta': '02 · NOODLES & RICE',
    's3.step2.title': 'Sizzling Dolsot & Hand-Cut Noodles',
    's3.step2.desc': 'Crisp stone-pot bibimbap and hand-rolled kalguksu noodles served in clear, restorative Seoul-style broths.',
    's3.step3.meta': '03 · HOTPOT & STEW',
    's3.step3.title': 'Slow-Simmered Heritage Broths',
    's3.step3.desc': 'Onggi-aged pastes folded into hours-simmered stocks for comforting tabletop bulgogi hotpots and jjigae.',
    's3.step4.meta': '04 · SPIRITS & TEA',
    's3.step4.title': 'Artisanal Makgeolli & Five-Flavor Tea',
    's3.step4.desc': 'Small-batch rice wine, pure distilled soju, and chilled omija tea crafted to balance every charcoal course.',
    's4.eyebrow': '04 — OUR SIGNATURE MENU',
    's4.heading': 'A FEAST FOR THE SENSES.',
    's4.viewAll': 'View Full Menu',
    's5.eyebrow': '05 — ARCHITECTURAL FLOOR PLAN',
    's5.heading': 'THREE ZONES. ONE SEAMLESS DINING JOURNEY.',
    'spec.seats': 'Seats / Table',
    'spec.tables': 'Grill Tables',
    'spec.highlight': 'Signature',
    's6.eyebrow': '06 — FIND US IN SAIGON',
    's6.heading': 'YOUR KOREAN TABLE AWAITS.',
    's6.infoLabel': 'ADDRESS & CONCIERGE',
    's6.hours': 'Opening Hours: 10:00 – 22:00 (Daily)',
    's6.phone': 'Hotline: (028) 0000 0000 · Concierge',
    's6.parking': 'Spacious private parking & entrance valet assistance',
    's6.btnBook': 'Book a Table',
    's6.btnBookSub': 'Reserve your grill table',
    's6.btnContact': 'Contact Us',
    's6.btnContactSub': 'Hotline (028) 0000 0000',
    's6.btnDir': 'Directions',
    's6.btnDirSub': 'Route to Sala Urban Area',
    's6.copied': 'Hotline copied: (028) 0000 0000',
    's7.eyebrow': '07 — RESERVATION INVITATION',
    's7.heading': 'EVERY MEAL TELLS A STORY.',
    's7.subtitle': 'Share your story with us',
    'form.nameLabel': 'Full Name',
    'form.phoneLabel': 'Phone Number',
    'form.dateLabel': 'Dining Date',
    'form.timeLabel': 'Preferred Time',
    'form.guestsLabel': 'Party Size',
    'form.zoneLabel': 'Preferred Zone',
    'form.decorLabel': 'Decoration Request (Optional)',
    'form.decorPlaceholder': 'Birthday setup, corporate dinner, floral arrangement...',
    'form.submit': 'Confirm Reservation',
    'form.confirmed': 'Thank you! Your table request has been received — our concierge will confirm shortly.',
    'form.errorPhone': 'Please enter a valid phone number (at least 8 digits).',
    'modal.title': 'Book a Table',
    'modal.name': 'Full Name',
    'modal.phone': 'Phone Number',
    'modal.date': 'Date',
    'modal.time': 'Time',
    'modal.guests': 'Guests',
    'modal.cancel': 'Cancel',
    'modal.confirm': 'Confirm Reservation',
    'modal.success': 'Your reservation request has been received. Our concierge will confirm shortly.',
  },
};

export const SCENE01_BG_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrBANj9ISdhM179YkyM4FPIjNXWDLjx0_JMZkhftGAQVUX4L5O8PtCOFzMiZBFeK3GITiJ2LGXwsnzX1NP9-LJ-fk1Jm_vQJX_AUKA4dubvePqh1180-MVgRz8elmbLwBpWX81-K25PwYsRJUlGzFGhcCeEH6xPF1NjKU7JDr4GBq6gT7Vyxk3op7TkVr_wZh4z-P_hXlTYCK5yqBn6IkLRnD_qiRnzlSCj2QRaJHpJG7XWZbPPpcapiE2E';

export const SCENE02_POSTER_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrDBkENT5dkWIcX0gGoUzbac4M9F4CQjkaoyo45IuwFOU4D4lyh8XMdJ0zRCgY7xJkOROv7mJUQCCdhD6L0WxvE_tCp05W1SadlXIS-QyPNL5KaPymbjwnPtLUNe1WmXdyX-60orgj-WQUUIasnoMFQoH9Ik1bWBNXrzhRM3mEAo4CzQtxwYrSQG0S3Shn0ypV8vsrf4mDHpGrgx6Ux4S1rhRwxsSa0bC1VqAyRQi-wFLeOekiqUq8GBg1m2WFOt';

export const SCENE03_BACKGROUNDS: Array<{ src: string; alt: string; fallbackKey: FallbackImageKey }> = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCRHtx623SBYATI6u7_uPjrtb1H4jB2qeNeyTBQi9N77W78HYmoP8gYp7kF6deBJvvvBKlzQDE_9ET_eTmEQTSuKuR0fySf9VS7mKEwDz2VO_TQ_oNMQl8tejJPmXCo88mVUDUE9L9XBX4XzXKZQl_-QAdR3NgZBjgud5wsxszXd3JgFa1xbfM7FiaPPzy3Wh7GPpNmP988-PL8_ManBCRKBqfYcnJj8Z2M7Y06DZ005kQaUKgXBGkGlmcuPMRY7g',
    alt: 'Marbled Hanwoo beef searing on charcoal grill with natural flames and rising smoke',
    fallbackKey: 'heroBbq',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAJ8QjKElmybRGPXqHlsgARsK5Xxhd2oz-bZXmjqS014OIRHgJiu1fbU71W3erBOcm-vfr_CgYy6VB-WWl01bq4duwJa1QS5iUzzMJYVIxDQqwW73J5G9PNK6ieavkI6HpUPEuPjyK5yTsC4eDkxJF55_kGmvQAZAwmIU7dAzUeIfEyFnG_3lh-x0VB-WLJ7RON-wnFr9pTc4l9zENakYfyPJdDC7YQbKFt0Vbam5eFFVTaEC5NHOeD6D0',
    alt: 'Traditional Korean stone pot bibimbap with seasonal vegetables and egg yolk',
    fallbackKey: 'bibimbapPot',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDG-YKnS2xRlJMD0RQy0g5llqB3FqPDwdMWe9DFNg1qR0J5T_c8-cKmb5yXAWEib2yj8ceBkfW4-umY1n8xlvEM_T0vTvFuwwEeJLhR0CjZ_1cKLYa1ImC-o5T_vkP-xL76JWysSMvl3KEa8EGCwwurgaadb3SY9sQ0YGKHIjJJRELfNIK1QoLdUMXc4AdISFYvMkCa3gDjlbCmEX-i7IsQADgqVqWY2ANA373IHDqZyLsEqi9RFxHlNmo',
    alt: 'Simmering Korean bulgogi hotpot and broth in artisanal ceramic pot',
    fallbackKey: 'hanwooGalbi',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDrJ9JC2sG1wQQsCJr__8P2KOrdhiya7EhyuGLGaJYMLy-VdFsNyDpoMGNRSxwrJiJMzn9U3jXDQ8968s4D1b93qSKgM2UeRrvUcqTdP71gq26hl3mw3eC3M03lnErhjH9ju_kPqGY08LkYItRMW5lPuF23KngreTP9Z4Tls93DNoTmbbajJE-EFImXVN2x-EXvFPL-UlGXe_cWzd5tSsNAzU-bfe67ZNFizefYaGchm99Mt6Avzm9WdLCU9bNt',
    alt: 'Artisanal Korean makgeolli rice wine and traditional tea service',
    fallbackKey: 'storyHeritage',
  },
];

export const SCENE06_FACADE_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrCI_a3QFPs1HUoGDRx2UqRjAr4kIxoTyykGSXRQ7oLPiE8lY-c_dX-PD90gjQCLnKt7AzaatbKD2LDkVvLGi6PSpej86B0jCW4i5MJOpIIb-C4vVuEzXxqhHSYIPiKem_8FaEDNhZlVeeBH4Jnqua-I8gw9K4If9qCmuSsBXqOrqx4jLEJJwVUPFX17I05ajmEEajeyqVqzW-8ze-3NHIyyzdxTqccqwAvzLIDGPUu05HvTy_rc7lHI3sDZYsXSPQ';

export const SCENE06_MAP_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrCCTTdfJ5TzUcv5aH3_heqf8Gm2JTrRs61rB6R9iuSlmmPVgJ2zTxMpUdVv4x7ST47d4LU6B9v1GZ6WYvijtyQKZtMgCMPiEjd5g0eLlG7UsXZNPr-t4XNpG7lbw6msohAJ5zgupC8BsVhlUVj3lP0xOd14fpUZl6q6svGd7mpQQp9fVbiu6-sqwc7uKPc7XCjmmO_Yh9ZMvTLCLjIrsHWxW_lfdRVuzntLmtp9Gwl5GAHNhOtdT03w';

export const SCENE06_ACTION_ICONS = {
  book: 'https://lh3.googleusercontent.com/aida/ALJJyrAgZfEO_Fyg9lgMUvnTVzsoNn7ak2-eFNy1g-SpZwXKMW1_6scEqpXQq7BxFykGYBk-_hrfyuhsr4xlzkrmgqNhw1RzYwucHJpyavug2u7QfleS5Ad5C5P9-Ui-hFR7jV1buZLUXyFUZ66UAgLevsX8ded5S79hFM0S_6M-PDiNyJxtwxFM3K6g5E9fVZQglEYQXQEhTUHVxG50_Si8pQUvHy8GnIrzmzUYsgFUdzf-ywDx86TI9SSH4CxpGRQM3bJkwATGqy8',
  contact: 'https://lh3.googleusercontent.com/aida/ALJJyrBty2YPHqDE7L6E6xvzR29Q3wqlgAm0oTODCCpgZEQ2RRAMq9ACmm05SbKCe2YFCYur91OBi1F6mZj2inmcFfw0osPc5xUqR2ERN_9Dm_3eGyFmvIDI6rSMnQyMXLqFz2sOKP7MnYusOAaICfd7ylUHUECRXdX-2QDTkAA3m6Bi3rrd5hSh3OdD8EQ_-4I67Cg8sG-OyIDd6sXhcTHPctPOqfsk-rQlYAg-9S7rSDlRmglzhLIc2wUpV89mJss6eu8G_Isk9K305s4',
  directions: 'https://lh3.googleusercontent.com/aida/ALJJyrAoc66qezu6U3QBS8vkBQ5tAQfoYhNqPTea0duIApmc54mMBTpx4R4AImNjypm5eobHyRhQbk73GLjWFn68ds4CkfOCcgddyJ0gchrCjUtGi_1F4b7vBS5rgYlaHpzOczpVWPwhVL46hJO_upXovzNzAbpWisCxpNNgnWQxo5FHBliGvRUCbHAwv0mdPr58aVJrLf-9RU1vI9yEypOkOLsy29s8YygR4Ios0-echAQk5_LtFkDmMo9ZWWUNveQCN42LlNfwi_vspvg7vY_q',
};

export const SCENE07_BG_IMG =
  'https://lh3.googleusercontent.com/aida/ALJJyrBFmO1X_vXFvn_Hsrv32ckKh-h2P3pNJkaEiPhA2WoOGJKFes3LG_8JnDDKjockvtYtishnI9wNwX4tzmMJuSRfsFS7cwMAL2Q1kqzGDyB3Obq-dM6dNZwH4QtCpvIDewvGDfMYYjcd4sI3yi7cy3kMikNf8mQFowelbd3dPRlE4GWltVpsz710i-Bvvha7RpMDjQK-ZZCyv1yfAVwc5NW8guUTfdAYB2lw8dTuVU1ve1g_YESCRUxCisGlkYk';

export const STORY_SLIDES: StorySlide[] = [
  {
    id: 'onggi',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDAjGERQzU799psfJxUX2RzL48OBAqkMU4L3RMhiuWUBmNm10vRhkZLZYMtUSQE5HOxGHv1sv0zW0UQNJ5s8YESFAHDpb78w4y4QGWahYwQ6StNPCehEg534BaX2uLYyWyeaDfa2joTIUSMfcf2h5DA4Lzm884r1h2IYgxy4xzr-n0YRBa4CPeURRcdv2CLSb85LFztUC8vMUfqizdh_xCa9POs8VgueAjKMqQEFoW4oEbv3Xx4lpyRFFRYOvmHeT1S954U',
    fallbackKey: 'storyHeritage',
    tab: { vi: 'Di Sản', ko: '전통 유산', en: 'Heritage' },
    title: { vi: 'Ủ Chum Onggi & Kimjang', ko: '옹기 숙성과 김장', en: 'Onggi & Kimjang' },
    desc: {
      vi: 'Tinh hoa lên men tự nhiên trong chum gốm cổ, giữ trọn vị thanh khiết bốn mùa.',
      ko: '전통 옹기 발효로 계절의 깊은 풍미를 담아낸 한식의 정수.',
      en: 'Natural fermentation in breathable earthenware jars, preserving seasonal depth.',
    },
  },
  {
    id: 'bbq',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBPML89xXxxEwSqfsyOKfqRiM3f56t6RmXvOmieshTm1Xu2-Al2kgGX39BE9nG-rIUrpU2x57BhncBfohXDztZ6tJlWCQG0zPJsz-_KoUzSnDAGbDzuDJm2BFYfO_udotC3py7T2BruYgWidRtF8bJONE2xtKb7mSqLJQ5zcjT5MZjUoFeVCNPRYceVfhHsd7CSn38ZUFDVmzdy-SPKrthxxRH4jnQUGiD4eZDln8flKreitpzuysupv38a1i8LC6LRFbY',
    fallbackKey: 'heroBbq',
    tab: { vi: 'Lịch Sử', ko: '브랜드 역사', en: 'History' },
    title: { vi: 'Bí Quyết Bếp Seoul', ko: '서울 가문의 비법', en: 'Seoul Family Craft' },
    desc: {
      vi: 'Tương Gochujang ủ lâu năm, sốt lê tươi và nghệ thuật nướng than hoa chuẩn mực.',
      ko: '오랜 시간 숙성한 고추장과 배 양념, 참숯 직화 구이의 전통.',
      en: 'Aged gochujang, fresh pear marinades, and disciplined live-charcoal grilling.',
    },
  },
  {
    id: 'hanok',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBJns2SUEoQjcB1wjERxCAbhjKdjhg-coM-krXn-ah8Hjmf8wDpNZyVRRy9sBtMGIvqAwpVngPtC41y4YBeUZSoTalymt444Usw67X1tIy5Itof8Voj82zrXHumXas95-PZd44SGR6Z345rTbE9stcuF2lUvGJbPpJtPtZKSxlg7pJ2GaYxU7lqszQd4xS8AO_wxVnG0rHUXTzvzM00XxTG7W65wdB7M6U6-QxB4XEqztySM4MX3qlul3khlwWpdCLvbkS5',
    fallbackKey: 'diningHall',
    tab: { vi: 'Đến TP. HCM', ko: '사이공 만남', en: 'Saigon Table' },
    title: { vi: 'Bàn Tiệc Giữa Sài Gòn', ko: '사이공의 서울 테이블', en: 'Seoul Meets Saigon' },
    desc: {
      vi: 'Từ Seoul đến KĐT Sala, kết nối di sản Hàn cùng nông sản tươi bản địa mỗi ngày.',
      ko: '서울의 정통 미식과 호치민의 신선한 식재료가 만나는 식탁.',
      en: 'From Seoul to Sala Urban Area, pairing Korean craft with fresh local harvest.',
    },
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'bbq',
    kr: '숯불구이',
    label: { vi: 'Nướng Than', ko: '숯불구이', en: 'Charcoal BBQ' },
    dishes: [
      {
        num: '01',
        title: 'HANWOO GALBI',
        kr: '한우 갈비',
        price: '380.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrADy2I0tqRAhR2tGrM25raGS3hV7TjLrel86Pw_yPKv_Kaq8k_DpvOYPEHrOmg5pcmO29PJfBrydhhyB-vS_QzkNhLCWFm5QiFW8lTgMouXBjRamfpbRwULhMjIFwuSwT3CzaoTf7CWesgfvPqteaeRRskWoePuTR_M2cNQ4XjLDnckEvEn5-dJdITCx1nsqm9hYxeOdYpoLaWeHIqB6pwmaXsN7GiWhNTTkOcz7ahSTEsY3ZzPn18y_U3VMj8',
        fallbackKey: 'hanwooGalbi',
        desc: {
          vi: 'Sườn bò Hàn Quốc thượng hạng ướp sốt truyền thống nướng than hoa.',
          ko: '전통 양념으로 숙성해 참숯에 구워낸 최상급 한우 갈비.',
          en: 'Premium Korean beef short ribs glazed over charcoal.',
        },
      },
      {
        num: '02',
        title: 'SAMGYEOPSAL',
        kr: '삼겹살',
        price: '260.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrBesUkMrRQ2GY9OwNBMtRywmDWwr9glVUeZCgO_HIdkpV6E8MF3-SmBkz6MRoJMCRAmYkh30oyNIHWUcSKb8IpWaqbVKT660BN_ALKk89tg8IJz69rVj-WGYJAHbrLuiEI_P3ZMLG8jYKFNSS8VpEwRyqrabU5ZBMHM5BswPRij-aNs42Y33tS2VRaoD2dpVh7cSKFdAD0a0QNJCio970lj2DLa-2jxHCzLght_LOfaGJHTRltc6W_QLTwppMs',
        fallbackKey: 'heroBbq',
        desc: {
          vi: 'Ba chỉ heo nướng giòn cạnh kèm tỏi nướng và sốt Ssamjang.',
          ko: '참숯 불 위에서 노릇하게 구워낸 정통 한국식 삼겹살.',
          en: 'Thick-cut grilled pork belly with roasted garlic.',
        },
      },
      {
        num: '03',
        title: 'CHADOLBAGI',
        kr: '차돌박이',
        price: '320.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrB61hTrQunASnzk7F5dyY85fxb0ZMwAC1TMIVhj1cCnXEkeA8hcazGnxRMauWtW1-lDIZ4BHJq65AnEEOq4tR67tQMhodkhwXteqBYkXlWtiavy8HCLia36vNSn8M9qotLCpQbgd9yYjSZ3xkCUbHOuQzEU4QJlWKYzO4XT-PjCEhusGQicnnKGOl1P4RRM501dulcRR87b7cIw0lyDQKptXEdsAcZtq0E6t-84vC-FL6DNqn2HUM7S98D4iNQ',
        fallbackKey: 'hanwooGalbi',
        desc: {
          vi: 'Gầu bò thái lát mỏng vân mỡ đều, chín nhanh giữ trọn vị ngọt.',
          ko: '고소한 마블링이 일품인 얇게 썬 소고기 차돌박이.',
          en: 'Thinly sliced marbled beef brisket seared to order.',
        },
      },
      {
        num: '04',
        title: 'YANGNYEOM GALBI',
        kr: '양념 갈비',
        price: '360.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrD3vXnzoHk_621zPaVA6UDKbCZ_c7vBGiUMUNUCkAwNTBy9q1nlbHP02SKFXzr0nXH6l0VS3PePq7RS09Wp2i0SVXBCVg5qk8y79EY1l__7ouELhgk5NB_R6iUhNnfrKjJXWpLJPSPfn7dVL1KB3Aw-A2N024WxzXRRJBg1biQPFai0xjVxK-kZhCpi8wCwKXNOhJ5rM__qIJtymJEJV85P8Snc5I-aRNCwRnwROnIIkaz8AbsaPa7c6wd2',
        fallbackKey: 'hanwooGalbi',
        desc: {
          vi: 'Sườn bò tẩm nước tương lê Hàn Quốc lên màu hổ phách.',
          ko: '배와 간장 소스로 부드럽게 재운 달콤 짭짤한 양념 갈비.',
          en: 'Soy-and-pear marinated beef ribs caramelized over embers.',
        },
      },
      {
        num: '05',
        title: 'DAEWANG GALBI',
        kr: '대왕 갈비',
        price: '420.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrB0sFWkDWhBazJ6IlwM0Xeg5U-qPU5Yh0obACrZtu4v69Ju8d3QhOFAeA6HJAS1JYG7q8g3RERaeYAfL5EmlFrwHUk92Irfm6OtQok9yromjqYM7oRzCB1Wh5ojtbdHVwfm8PactifDn1nsa0oOmLBoA18QiBx0t4KUiu3Kir70wVH1-CG7CeuzXmioqJGlf4Vy_W9zcQsAsGr18A0DrCMmVK3DQXqa9ne6YymZtN5wSGSK9_S0Iv9mtA',
        fallbackKey: 'heroBbq',
        desc: {
          vi: 'Sườn bò nguyên tảng cắt thủ công mọng nước chuẩn vị Seoul.',
          ko: '육즙이 풍부한 정통 서울식 특대 왕갈비.',
          en: 'King-cut bone-in beef short rib grilled tableside.',
        },
      },
    ],
  },
  {
    id: 'hotpot',
    kr: '전골 · 찌개',
    label: { vi: 'Lẩu & Canh', ko: '전골 · 찌개', en: 'Hotpot & Stew' },
    dishes: [
      {
        num: '01',
        title: 'KIMCHI JJIGAE',
        kr: '김치찌개',
        price: '160.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrB4lXArFiZ2TDP44UfEQVWBVvLTv8ZU9wAivgWmnmECwtRG38ybYqx7Qq_G7T9RZGAPaqDvDu3t_QvrCYqu25knMCT2yVrObyErxjq3g3HnE8mNtaTYvwHODk_QBMqfrUzL1yUMt8D7Y7I1XenfzDR2Mhdf4ZO-SdoELyKyiJIJBeJ_XdPnocguW2nIoQ90Uk6403xmXqzaZny-3FiIGL63NamaIaGXYfSQFSGfKa5xvLC0wXI4-tisWHiOwMMi8Q',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Canh Kimchi ủ lâu năm nấu cùng ba chỉ heo và đậu hũ non.',
          ko: '깊게 익은 묵은지와 부드러운 두부를 넣어 끓인 정통 김치찌개.',
          en: 'Aged kimchi stew simmered with pork belly and silken tofu.',
        },
      },
      {
        num: '02',
        title: 'BULGOGI JEONGOL',
        kr: '불고기 전골',
        price: '450.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrDG-YKnS2xRlJMD0RQy0g5llqB3FqPDwdMWe9DFNg1qR0J5T_c8-cKmb5yXAWEib2yj8ceBkfW4-umY1n8xlvEM_T0vTvFuwwEeJLhR0CjZ_1cKLYa1ImC-o5T_vkP-xL76JWysSMvl3KEa8EGCwwurgaadb3SY9sQ0YGKHIjJJRELfNIK1QoLdUMXc4AdISFYvMkCa3gDjlbCmEX-i7IsQADgqVqWY2ANA373IHDqZyLsEqi9RFxHlNmo',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Lẩu bò Bulgogi thanh ngọt cùng nấm kim châm và miến dong.',
          ko: '부드러운 소고기와 버섯, 당면이 어우러진 깊은 맛의 불고기 전골.',
          en: 'Savory beef bulgogi hotpot with glass noodles and mushrooms.',
        },
      },
      {
        num: '03',
        title: 'DOENJANG JJIGAE',
        kr: '된장찌개',
        price: '155.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrCEUry-6RZufXrEur_Q8I9p8B4LZhS-B_QagkH0Sbxfe6qOKlY3X-OYuRCxOxzfbUbGoAskJdx68A2avVRVglh5dr0W0pxwDavpaFJBlln94VnVKnPU6IJbLjDDAR81xW-1mqEy3Ff2Iza2_PUMVMY_JR3hB9zArI_mRZnPiTIeKXmE4cPqUtgDcN16GNrhyvC3N37LzlykELDGeRJ4Gppg5cI3qWECMOdspN8545lBw4_Jmk3E3YFHf52wfA',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Canh tương đậu lên men truyền thống nấu nghêu và bí ngòi.',
          ko: '구수한 재래식 된장에 바지락과 애호박을 더한 된장찌개.',
          en: 'Earthy fermented soybean paste stew with clams and zucchini.',
        },
      },
      {
        num: '04',
        title: 'GALBITANG',
        kr: '갈비탕',
        price: '240.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrASwzIWD918GcT7XwJXdYwbY1zlyZ06JeJ7A9klMN2Nqbqp8YkMfD5m6S3kYAFNupzZzMw3dKAx0gmcqgJRoDfUqqH0dD3pqeJC1xqaeM2uWjjeeZ3iJ1bwtO7yaSbFDVfHPss9ZNjC1MFrrUdbhzHUzEncFcRBLseG6eUql--vuCj0O1HAcj_jbvr1Dxeuyuog8_0tHE3LelNRxTIM-UI1xxVEyqP04-B1h_cJ_A_OsuyWQtkN5XnDUwQK6Ug',
        fallbackKey: 'hanwooGalbi',
        desc: {
          vi: 'Canh sườn bò hầm trong 8 giờ ngọt thanh, thịt mềm tan.',
          ko: '오랜 시간 정성껏 고아 맑고 깊은 국물의 갈비탕.',
          en: 'Clear 8-hour slow-simmered beef short rib soup.',
        },
      },
      {
        num: '05',
        title: 'BUDAE JJIGAE',
        kr: '부대찌개',
        price: '390.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrDX8Sr1aUwQomQrzkBB7raTCMi2qPBh7XvBtUKRU6FlUIW8-gffvB3WuZJtvfYeB__4byvUnUNw-GT5vsztFMOcCig9gmHC4Nti-23v1oZJcU61d2ga0pq7oEaTK3HPq1ZK5fH478BJxFcjyonVGRhNeLnSp6OpRX1dRIsXzjTxU0NsRqVe7IuDF3kPUCETMzXtUrdDfxWqXYO9XGZYcyL19oTgzxy8iQMe7xsE1grQ6M_Znb0lAOWwVQ',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Lẩu cay Seoul đậm đà dùng kèm bánh gạo, đậu hũ và mì.',
          ko: '얼큰하고 진한 국물에 떡과 라면 사리가 어우러진 부대찌개.',
          en: 'Hearty spicy Seoul hotpot with rice cakes and ramen.',
        },
      },
    ],
  },
  {
    id: 'noodles',
    kr: '면 · 비빔밥',
    label: { vi: 'Mì & Cơm', ko: '면 · 비빔밥', en: 'Noodles & Rice' },
    dishes: [
      {
        num: '01',
        title: 'BIBIMBAP',
        kr: '비빔밥',
        price: '180.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrAJ8QjKElmybRGPXqHlsgARsK5Xxhd2oz-bZXmjqS014OIRHgJiu1fbU71W3erBOcm-vfr_CgYy6VB-WWl01bq4duwJa1QS5iUzzMJYVIxDQqwW73J5G9PNK6ieavkI6HpUPEuPjyK5yTsC4eDkxJF55_kGmvQAZAwmIU7dAzUeIfEyFnG_3lh-x0VB-WLJ7RON-wnFr9pTc4l9zENakYfyPJdDC7YQbKFt0Vbam5eFFVTaEC5NHOeD6D0',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Cơm trộn thố đá hoà quyện rau củ ngũ sắc và tương Gochujang.',
          ko: '신선한 나물과 고추장이 어우러진 전통 돌솥 비빔밥.',
          en: 'Sizzling stone-pot mixed rice with seasonal vegetables.',
        },
      },
      {
        num: '02',
        title: 'MUL NAENGMYEON',
        kr: '물냉면',
        price: '175.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrARPhVuT2c6lR1uddAlmbqAIiyATaAuEMjLXBd3bh4lcJnWyBj_v_rxdqDVViOA33JgCxvA40CiIbFJ1e5bLofk4kQfRIFxiDA8FVpwY50DMMv3SzBDuU2YURRPFhLZcVMvWxNDHRsXPjJSinATH592dChw-Fav0cVKZnHklxpnbraARDiCrxMVKORJS5x4_ZtF5_Lf9qlxl3LLvwF8wQ22dG9Lyc1Oneu7QlAD1M_odfF3ipab8uAEU_I',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Mì lạnh kiều mạch trong nước dùng bò thanh mát và lê Hàn.',
          ko: '살얼음 동치미 육수에 쫄깃한 메밀면을 담은 정통 물냉면.',
          en: 'Chilled buckwheat noodles in crisp beef-and-pear broth.',
        },
      },
      {
        num: '03',
        title: 'JAPCHAE',
        kr: '잡채',
        price: '165.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrBujZGMVSnh8UbsduOYeZa0nfSL1bp5cvmq9luy1r8N74xgbrvPPzIOMmKBplgQVw8zVDGeQ03e4emrs2rew8CcOdFWXOErPM8XACyCEMBxAq0uY4WohYrZYuTbWCAOvDuUjjywiXNZhRgpYuzozWABzjEFXmuHtlsFEg1TyBwEOKdOozsssMjpOhhpj-nXfKV9DjoB0OyV3gaYLtZHJDClKfTMCERAgZuZK-xufxYSfJ0PMixSFWwC0OFBgoc',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Miến trộn hoàng gia xào thịt bò, nấm hương và dầu mè thơm.',
          ko: '윤기 흐르는 당면과 소고기, 채소를 볶아낸 궁중 잡채.',
          en: 'Stir-fried sweet potato glass noodles with beef and sesame.',
        },
      },
      {
        num: '04',
        title: 'HAEMUL PAJEON',
        kr: '해물파전',
        price: '190.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrC-WK3H7Ytw9qlvo9Zi6QwCKNcVDhiHOGXwHJ4X0kLlbnf3kwjGtADVpqVpJHs8Qy8E4Anz4a1T7Bxpchkkh4VGxl7l5dqi0WhQLKv_39tLUUdyawWndBbk6SG1vj50GmubkoVpPRLAAa7240B6k2Cc9C1modElWINi2UFRTDQLFDk_pR08ki6I0gXq84jQPWeTEEuzE36CfjTCG0osqpe6zExqO9UawkIOfyH0Kub_M3xRrd5mCEU_Yz-2gtLTTg',
        fallbackKey: 'hanwooGalbi',
        desc: {
          vi: 'Bánh xèo hải sản hành lá giòn rụm dùng kèm nước tương pha.',
          ko: '신선한 해물과 향긋한 쪽파를 바삭하게 부쳐낸 해물파전.',
          en: 'Crisp Korean seafood and scallion pancake.',
        },
      },
      {
        num: '05',
        title: 'HAEMUL KALGUKSU',
        kr: '해물 칼국수',
        price: '185.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrCJNrUX2PBwKP_uIj1LWACH2ZB4qXKXRfOgFLQNb872ylCnxxFRlUnnd2c6HhBitMAAJhViZGiLscdskWlSEDA-PS7wvcLtHRr3czsVoZQUfrY36mazhpugLT8OABrCRxpaMujdyVerpXO9nG_BwxYlcGDrzC1h5arrzDzNFYjG7wriwXNhJ4NqVonnqg53NAxTRUvaBa1IDh7rKR73g4JqxUPo7EQccPPW8p_kDmhWTbs3bsy8S_0dAxrHtD1o',
        fallbackKey: 'bibimbapPot',
        desc: {
          vi: 'Mì cắt tay truyền thống nấu nước dùng hải sản tươi ngọt.',
          ko: '시원한 해물 육수에 직접 썰어낸 쫄깃한 칼국수.',
          en: 'Hand-cut knife noodles in delicate coastal seafood broth.',
        },
      },
    ],
  },
  {
    id: 'drinks',
    kr: '전통주 · 음료',
    label: { vi: 'Rượu & Trà', ko: '전통주 · 음료', en: 'Spirits & Tea' },
    dishes: [
      {
        num: '01',
        title: 'MAKGEOLLI',
        kr: '막걸리',
        price: '190.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrDrJ9JC2sG1wQQsCJr__8P2KOrdhiya7EhyuGLGaJYMLy-VdFsNyDpoMGNRSxwrJiJMzn9U3jXDQ8968s4D1b93qSKgM2UeRrvUcqTdP71gq26hl3mw3eC3M03lnErhjH9ju_kPqGY08LkYItRMW5lPuF23KngreTP9Z4Tls93DNoTmbbajJE-EFImXVN2x-EXvFPL-UlGXe_cWzd5tSsNAzU-bfe67ZNFizefYaGchm99Mt6Avzm9WdLCU9bNt',
        fallbackKey: 'storyHeritage',
        desc: {
          vi: 'Rượu gạo truyền thống lên men tự nhiên, vị ngọt thanh béo nhẹ dùng trong bát sứ.',
          ko: '자연 발효로 빚어 부드럽고 은은한 단맛이 살아있는 전통 막걸리.',
          en: 'Unfiltered artisanal Korean rice wine served in a ceramic bowl.',
        },
      },
      {
        num: '02',
        title: 'SOJU CHEONGPO',
        kr: '청포도 소주',
        price: '160.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrDxOAqYIBW9Bf66aMj8-q6LXbAhF_aCTgpQ5SOl5xeqVPVB72HllpIxi53Yvl_7bgrpmWi7jtelKXjw5Rr8L1y8HPi_DIRcdBVKSjp_m1fez0E_5qmA_ehme6dyWtCTvB_ByzQ_AcVDzuU18Gh1IdMHW9TtCdZonSud4jOM6JydkpQ0v4zbn6m5fcLDicwvYZoTOhuHM21IjDjj_iLrvxTnK1EaLAPb4u1-KnqLC1uYBqZj7-4hhdME',
        fallbackKey: 'storyHeritage',
        desc: {
          vi: 'Rượu Soju ủ lạnh phục vụ trong bình đá ngọc bích, thanh mát và êm dịu.',
          ko: '시원한 얼음 용기에 담아 깔끔하고 부드럽게 즐기는 정통 소주.',
          en: 'Chilled artisanal Korean soju served in an ice-nestled carafe.',
        },
      },
      {
        num: '03',
        title: 'BOKBUNJA',
        kr: '복분자주',
        price: '280.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrAPbBn23FICsriLrFZUqQx41o6yNPMBWCvwJ16dBE-4k-T_7J6s4v-jHZezNZ960gSSzxzAyr7bUmxoiCDnWeFA06YHwBEcS2_z-MoFjNTPiYwJ3EvtUUEacgfYnOH4Ben1SBfd7eVdz_Npp_p57JjxttKhZgp22ayOL11qGXbSnxF-14GOjQGZx-2jo1hDjubqC169B69yf2YH-cCb7Ik6CpAHxfMOcSUFLIzWIBR_3yv2S1irfXQ87xUe5n4',
        fallbackKey: 'storyHeritage',
        desc: {
          vi: 'Rượu phúc bồn tử hoàng gia đậm vị trái cây rừng, kết hợp hoàn hảo cùng thịt nướng.',
          ko: '진한 산딸기 풍미가 숯불구이와 완벽한 조화를 이루는 복분자주.',
          en: 'Velvety Korean black raspberry wine paired with charcoal BBQ.',
        },
      },
      {
        num: '04',
        title: 'YUZU HIGHBALL',
        kr: '유자 하이볼',
        price: '175.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrBv1Adpuc5En0g78Gy3CD_PwcixcaWplKP-I9bei2yxNcb32jnEHFUTaR0CGSrc-6UVhEyFAYW34HK9_iWKf2rS-ytFP-Ov71JQYHO8n8X0z6O4OtZBlJ_aSldewrhHHSdLB5wx_hYkoktBzfoG9v4xx6aH933ywhdOuTR3qItxToGQ8YO_v5hG_2pZLJPvFiNPHr2m8MmDLkfnZEP0JUoR9xEelqJeLecRkltJuQRFFOe_P0RydzIDSsJrwFhIaqr53w',
        fallbackKey: 'storyHeritage',
        desc: {
          vi: 'Cocktail thanh yên Hàn Quốc kết hợp whisky ủ sồi và đá viên thủ công.',
          ko: '상큼한 고흥 유자와 위스키가 어우러진 시그니처 유자 하이볼.',
          en: 'Korean yuzu citrus highball crafted with aged whisky and hand-cut ice.',
        },
      },
      {
        num: '05',
        title: 'OMIJACHA',
        kr: '오미자차',
        price: '110.000đ',
        img: 'https://lh3.googleusercontent.com/aida/ALJJyrAln5SY3bx3dFXGKVdVfqPZ0hcxPNK9edlRi_gtIop1q_KG4jvLdhnUpMx9GxrqXAJ28oRIUyXvsCRcedhiB7a95pn4O20-n4NoMW-6pBld_FZC9nUVT2aZ8qbtFn-EnuMxaCDAfSYP4rdbd5ucnQrCUoxW7FUORGMTO-SGbL0eB5sfBNHV0XQSA5fJJfFhkYFdcaiD3DKu9lUA5UPQU_3w0tfkk0IoaMxrM9wU4c4zGkS953ok2_IyvPhQcxg',
        fallbackKey: 'storyHeritage',
        desc: {
          vi: 'Trà ngũ vị tử lạnh cân bằng năm tầng hương vị, trang trí lát lê Hàn và hạt thông.',
          ko: '다섯 가지 맛의 균형에 배와 잣을 띄워낸 시원한 전통 오미자차.',
          en: 'Chilled five-flavor Korean berry tea garnished with pear and pine nuts.',
        },
      },
    ],
  },
];

export const S5_ZONES: ZoneItem[] = [
  {
    id: 'courtyard',
    kr: '대나무 정원 · 바',
    icon: 'https://lh3.googleusercontent.com/aida/ALJJyrCM1220_N_YEh38ZZvWWvKW5gjqicletUafzFBuz01q-RjSxieLryAmWFz9tb3ou5yU8BZr54xa4CHb4WSPcKaKTMEhwTwaimVSGT6iOz4mOaxGS3g8siBcbDCuDgPZdA0s1Ih3USPSbvjynuaYOWIrQEjmJUOWDaaXcxCuumNWxZ4qqYE6x8EodiFtmehaRAIB9H7bh5WM4bfjObTtFGeehfJj6KY0n-vZ_p-3XTj7z7EsebMY1wOWYZhNIGj5dT9-gt85Edf76-CcZvw',
    orb: 'https://lh3.googleusercontent.com/aida/ALJJyrCFfAHtqSrU_WGHOB0Ab6nFmBb-8n3Ai8B9HAP5WP6uDakmbSnle_Wg9eM072Il0Sy2w_xyc7CPgVu8P8xvgRa4t86-maQRrLc3AgCBIU4DrEbZjFfhGLnLxZtGSN3Gbgan66ZIT0Dttoj7ywIDni8ZNsehlIxnNzXE3EhIrjWOP6yAX7DS_kxu-lFkNkYycsCks8krvoi8hJl12WYsO7iD1hLyKZE0YFErZx-RnLsGSA1YQSnMQH-0_bGoHDpMZA',
    photo: 'https://lh3.googleusercontent.com/aida/ALJJyrBvxIuR8mGFS8hVWM7yQPQlM21GAwDuj2oRR202EZg7ljnvawPv4Mh0NGmiYD043LEvyk-HaD_DFgbpREWGuK_OSiAUPyYvhoK7u1mXuQWhsUVWOPwxTVdBzs5l7OIihTehd6GbIQdJBzHyWzfFLjDwQZQhfWcTziHjZGgszxU6shNpy6ncrUtIzjbXHcvJcsXc66rHvkVgKk00rl4zLkRc3cWvHHyfA2R5T8Sa4rdjba73XZEWh6bPtHDBuyz2pXU',
    fallbackKey: 'saigonFacade',
    name: { vi: 'Vườn & Quầy Bar', ko: '정원 & 소주 바', en: 'Courtyard & Bar' },
    summary: {
      vi: 'Thoáng đãng · Trúc xanh & Makgeolli',
      ko: '탁 트인 정원 · 대나무 & 막걸리',
      en: 'Airy & Open · Bamboo & Craft Bar',
    },
    desc: {
      vi: 'Góc sân vườn tĩnh tại với khóm trúc xanh, ánh đèn lồng dịu nhẹ và quầy bar đá phục vụ Makgeolli thủ công.',
      ko: '푸른 대나무와 은은한 석등, 수제 막걸리와 오미자차를 즐기는 아늑한 정원 바 공간입니다.',
      en: 'A tranquil bamboo courtyard paired with a dark-stone bar serving small-batch makgeolli and chilled Korean teas.',
    },
    seats: { vi: '2 – 4 ghế', ko: '2–4인석', en: '2–4 seats' },
    tables: { vi: '4 bàn + bar', ko: '4테이블 + 바', en: '4 tables + bar' },
    highlight: { vi: 'Vườn trúc xanh', ko: '대나무 정원', en: 'Bamboo garden' },
  },
  {
    id: 'hall',
    kr: '메인 숯불 홀',
    icon: 'https://lh3.googleusercontent.com/aida/ALJJyrC0PrOuir2xvmkot6vSrXPvkpfXClc08WmSGy0DWf-O2F2EolcG8bhLJrRaQGI4eB7SkvZVxQEgLtxc4F-B-3b99IdV5FZxcnjRgXgKbFOHtMUbfDAOiPBuTpD8DEvMr3ZygmBf3Se84WQLA4Jvl1ZgDEGLMs6pPudZfa0u7izr1F_cJ2Gkde9OZxayuE1uajQmEgsHAXmznuQ7ztUUXR09CEwYfawvRtgLEtGLEsyv9__KKZFCBjhuxfvHWWyhHS4B5hv9Ot4',
    orb: 'https://lh3.googleusercontent.com/aida/ALJJyrAAPTublwd4XmvyxdoaQ4b3hNpKdf9femUzK3LlFbUSENrPagjsA6NnoBFpegpU9-XvI9zqN2wcxTiqCkR_ofWJCLJhXDWrxCAwPw06HRCH9eD0LNIc4nchXeTQC26MBQMBieY0GapFgQrB4VGCVdY1UWa6Sm34Rp-S1Ia-by33XYDCalPfa2Yh_Dgz5apOep-AIYteku58YJpphyHrA0xU4fNXoRcLwgqmI6CP7_561HNJ_TthW1e5JWw',
    photo: 'https://lh3.googleusercontent.com/aida/ALJJyrAPoibWY25sw93B289p5JzNTyt4LuKc5m8UFNsigbX9bK2kdPIdVaw6-iY-QEU1WlQFktRU2ehoYAyU4A0hkmUnzNEjs_hSbcNSDD2kMa3rhPLZ0Vzl5xW1-jR8CIU2lWUOVOmHOaDhzxC8NQ30jJtEA6CRwVwx7VwAsv8CX25TQEWWOyDmju2YdUtE483wGBAGg3BXoV6GbOPTCrEr1k5A4lEkqNKSKxRuA9kXEPAV2nQpcw1NPpFxZMxr',
    fallbackKey: 'diningHall',
    name: { vi: 'Sảnh Lửa Than', ko: '메인 숯불 홀', en: 'Main Charcoal Hall' },
    summary: {
      vi: 'Thân tình · Than hoa không khói',
      ko: '따뜻한 모임 · 무연 참숯 & 한지',
      en: 'Warm & Lively · Smokeless Charcoal',
    },
    desc: {
      vi: 'Không gian trung tâm với trần gỗ trầm cao thoáng, ánh đèn hanji ấm áp và hệ thống bếp nướng than hoa âm bàn không khói.',
      ko: '높은 원목 천장과 따뜻한 한지 조명 아래, 연기를 완벽히 잡아주는 하향식 참숯 화로가 배치된 중심 공간입니다.',
      en: 'High dark-timber ceilings, glowing hanji pendant lanterns, and whisper-quiet downdraft charcoal grill tables.',
    },
    seats: { vi: '4 – 6 ghế', ko: '4–6인석', en: '4–6 seats' },
    tables: { vi: '10 bàn âm', ko: '10개 화로', en: '10 grills' },
    highlight: { vi: 'Hút khói âm', ko: '하향식 배기', en: 'Downdraft' },
  },
  {
    id: 'hanok',
    kr: '프라이빗 한옥 룸',
    icon: 'https://lh3.googleusercontent.com/aida/ALJJyrB1kLPj9M4NnUilHWN4BhquvOnVuXyCZLB9ZRRLKN3lU9EU7FU3wuJhNc8FnjSMm4wY9L1Z2FNjDJDFSodeX-FMO47Y5Xp0zDSxnQLMcli4gjnONlfRKJEEQPA5yIxvRbNVI8sd88K5ppatSZr9x3JPwf2rYTbAs1SpUREymtzXcmxBu0KDgC4VoowF9n0OQh5DrjT2_WiGR3a4ACk6AH66iuD9W3CKtiVvfzP99Bt8NsUxq22-0qkg8dQR4MePvAHapm3RiLw8',
    orb: 'https://lh3.googleusercontent.com/aida/ALJJyrBPqR2AlkS9hfPCB61NUs5zAhzBXKScA_bEqIoYIg64uoAEUIx739JmJoM_ZoJSC-1b8ZFBefqke8mbW7bMp_cJFL7HdRZUHSwQqZG2ot6uBb7uUv0o8Buux-W9MUIGceEvKPfRakZXOxdm5PURyG9YWlXrnJeKoEacXg45B59xr3GCAFKWUra8cmRL-lNa9sC5YgWSt7wOahMoRhIPvtdGeMz4cqGDJhq8V9LH5rlJN1CvvGzNf1f9zVQK',
    photo: 'https://lh3.googleusercontent.com/aida/ALJJyrD94VS87hPsnQ6AICyaHy9lSJaJ-jAH_otvAtLSt-yU3fP145M7O7sXa-EnxHPT4B7qbhU0QBHjJ7KGSMErj2YBKagazvzgbhBhkfFXbWnU6sfNillUWcx1Wq3LdeqOQ3pab2g-7-X0GWTVX5Q_UlzUP2hqDsk3dridVqt3G0VUi7N3YtQsQcurvfL6eSd0P28pWda5AxgJf3gOX7sew_8_NtscOKWV_liCfiuWCc8wKMN916eUG6irPFD_CA',
    fallbackKey: 'diningHall',
    name: { vi: 'Phòng Hanok', ko: '프라이빗 한옥 룸', en: 'Private Hanok' },
    summary: {
      vi: 'Riêng tư · Vách Shoji cách âm',
      ko: '프라이빗 룸 · 독립 한옥 룸',
      en: 'Private & Serene · Acoustic Shoji',
    },
    desc: {
      vi: 'Ba phòng VIP tách biệt bởi vách gỗ trượt truyền thống, bàn đá hoa cương với bếp than đồng và dịch vụ chăm sóc riêng tư.',
      ko: '전통 한옥 창호로 분리된 3개의 독립 룸에서 프리미엄 대리석 화로와 전담 서비스를 경험하세요.',
      en: 'Three secluded VIP suites framed by sliding timber shoji screens, granite tables, and dedicated personal service.',
    },
    seats: { vi: '6 – 10 ghế', ko: '6–10인석', en: '6–10 seats' },
    tables: { vi: '3 phòng VIP', ko: '3개 VIP 룸', en: '3 VIP suites' },
    highlight: { vi: 'Cách âm riêng', ko: '프라이빗 방음', en: 'Private suite' },
  },
];

export const S6_SLIDES: MarqueeSlide[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAT1Ke8gqPWNiOQjKB230nz4jUXm9vLJx-FvRlMP0mHcP9KJYUgO0ZCkvTWWKfe8kKwQtQldMS7jZ2S5f2ucvFNJBKV3bHE0xGSt_-rWfRT7uVSEEaM7UpDtSfCuY14sLHQ5_aC3vID6gIeQKC8Xgr9v0fcxsb8g6oSjWegGFwEn9UGjBiYdSXQK8oEsCKMuBkIgS5uA6Boeax1W9vPvQ_l1QJFv9LNRUQvEs3Frpn6Ym2Jbbp23HLcJicAeNQ',
    fallbackKey: 'storyHeritage',
    caption: {
      vi: 'Chuẩn bị bàn tiệc tỉ mỉ với bộ đồ đồng truyền thống',
      ko: '정성스럽게 상차림을 준비하는 전문 스태프',
      en: 'Attentive table preparation with traditional brassware',
    },
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAPoibWY25sw93B289p5JzNTyt4LuKc5m8UFNsigbX9bK2kdPIdVaw6-iY-QEU1WlQFktRU2ehoYAyU4A0hkmUnzNEjs_hSbcNSDD2kMa3rhPLZ0Vzl5xW1-jR8CIU2lWUOVOmHOaDhzxC8NQ30jJtEA6CRwVwx7VwAsv8CX25TQEWWOyDmju2YdUtE483wGBAGg3BXoV6GbOPTCrEr1k5A4lEkqNKSKxRuA9kXEPAV2nQpcw1NPpFxZMxr',
    fallbackKey: 'diningHall',
    caption: {
      vi: 'Trần gỗ trầm ấm áp dưới ánh đèn Hanji dịu nhẹ',
      ko: '한지 조명 아래 어우러진 따뜻한 다이닝 홀',
      en: 'Warm timber hall lit by handcrafted hanji lanterns',
    },
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrADy2I0tqRAhR2tGrM25raGS3hV7TjLrel86Pw_yPKv_Kaq8k_DpvOYPEHrOmg5pcmO29PJfBrydhhyB-vS_QzkNhLCWFm5QiFW8lTgMouXBjRamfpbRwULhMjIFwuSwT3CzaoTf7CWesgfvPqteaeRRskWoePuTR_M2cNQ4XjLDnckEvEn5-dJdITCx1nsqm9hYxeOdYpoLaWeHIqB6pwmaXsN7GiWhNTTkOcz7ahSTEsY3ZzPn18y_U3VMj8',
    fallbackKey: 'hanwooGalbi',
    caption: {
      vi: 'Sườn bò Hanwoo nướng than hoa thơm lừng tại bàn',
      ko: '참숯 위에서 육즙 가득 구워지는 한우 갈비',
      en: 'Charcoal-seared Hanwoo short ribs carved tableside',
    },
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAnlNyafR8Yj7p1GlcF24oGTVX4UZZTq0vIV-BoQTHATlf8WA7ZDmmjPVIz1gbShuqn_i_bhvrR2ne8ojjT5988H4aEpY1lGRkXnASxmQJyAzT2B7MXIXmD2Em77jhrYdcgz2OtzBLe3R7RxnrrDmio9ilF573nOspOV9-tjTAwMNhZTnigePZdOwg1VUFpMwWl-vY9gZRcme6xlZ_AHunNcnbtm8arjfepdl9TmzPhFa7KtP-mun47-tmhxkKK',
    fallbackKey: 'heroBbq',
    caption: {
      vi: 'Niềm vui sum vầy & lời khen bên bếp than hồng',
      ko: '숯불을 둘러싼 즐거운 대화와 미소',
      en: 'Joyful evenings & warm praise around the grill',
    },
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD94VS87hPsnQ6AICyaHy9lSJaJ-jAH_otvAtLSt-yU3fP145M7O7sXa-EnxHPT4B7qbhU0QBHjJ7KGSMErj2YBKagazvzgbhBhkfFXbWnU6sfNillUWcx1Wq3LdeqOQ3pab2g-7-X0GWTVX5Q_UlzUP2hqDsk3dridVqt3G0VUi7N3YtQsQcurvfL6eSd0P28pWda5AxgJf3gOX7sew_8_NtscOKWV_liCfiuWCc8wKMN916eUG6irPFD_CA',
    fallbackKey: 'saigonFacade',
    caption: {
      vi: 'Vách gỗ Shoji tách biệt cho những buổi gặp gỡ trang trọng',
      ko: '품격 있는 모임을 위한 독립 한옥 공간',
      en: 'Secluded timber shoji suites for intimate gatherings',
    },
  },
];

export const S7_SELECT_OPTIONS: Record<'time' | 'guests' | 'zone', SelectOption[]> = {
  time: [
    { value: '11:30', label: { vi: '11:30 · Trưa', ko: '11:30 · 런치', en: '11:30 · Lunch' } },
    { value: '12:30', label: { vi: '12:30 · Trưa', ko: '12:30 · 런치', en: '12:30 · Lunch' } },
    { value: '18:00', label: { vi: '18:00 · Tối', ko: '18:00 · 디너', en: '18:00 · Dinner' } },
    { value: '19:00', label: { vi: '19:00 · Tối', ko: '19:00 · 디너', en: '19:00 · Dinner' } },
    { value: '20:00', label: { vi: '20:00 · Tối', ko: '20:00 · 디너', en: '20:00 · Dinner' } },
    { value: '21:00', label: { vi: '21:00 · Muộn', ko: '21:00 · 레이트', en: '21:00 · Late' } },
  ],
  guests: [
    { value: '2', label: { vi: '2 khách', ko: '2인', en: '2 guests' } },
    { value: '4', label: { vi: '4 khách', ko: '4인', en: '4 guests' } },
    { value: '6', label: { vi: '6 khách', ko: '6인', en: '6 guests' } },
    { value: '8', label: { vi: '8 – 10 khách (Phòng VIP)', ko: '8 – 10인 (VIP 룸)', en: '8 – 10 guests (VIP)' } },
  ],
  zone: [
    { value: 'courtyard', label: { vi: 'Vườn & Quầy Bar · Thoáng đãng', ko: '정원 & 바 · 탁 트인 공간', en: 'Courtyard & Bar · Airy' } },
    { value: 'hall', label: { vi: 'Sảnh Lửa Than · Thân tình', ko: '메인 숯불 홀 · 따뜻한 분위기', en: 'Charcoal Hall · Warm' } },
    { value: 'hanok', label: { vi: 'Phòng Hanok · Riêng tư', ko: '프라이빗 한옥 룸 · 독립 공간', en: 'Private Hanok · Secluded' } },
  ],
};

export const CALENDAR_WEEKDAYS: Record<Lang, string[]> = {
  vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  ko: ['월', '화', '수', '목', '금', '토', '일'],
  en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
};

export const CALENDAR_MONTHS: Record<Lang, string[]> = {
  vi: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export const GOOGLE_MAPS_URL =
  'https://maps.google.com/?q=135+Nguyen+Co+Thach,+Khu+do+thi+Sala,+Thu+Duc,+Ho+Chi+Minh+City';
