export type VideoCategory = 'cinematic' | 'commercial' | 'reels';
export type VideoAspect = '16:9' | '4:5' | '9:16';

export interface VideoProject {
  id: string;
  slug: string;
  driveId: string;
  title: string;
  client: string;
  category: VideoCategory;
  categoryLabel: string;
  aspect: VideoAspect;
  formatLabel: string;
  year: string;
  description: string;
  highlightNote: string;
  deliverables: string[];
  accentColor: string;
  localThumb: string;
  fallbackThumb: string;
  drivePreviewUrl: string;
  driveViewUrl: string;
  featured?: boolean;
  hasDarkThumb?: boolean;
}

export interface ServicePackage {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  turnaround: string;
  idealFor: string;
  deliverables: string[];
  featured?: boolean;
}

export interface WorkflowStep {
  step: string;
  code: string;
  title: string;
  duration: string;
  description: string;
}

/**
 * Cấu hình thông tin cá nhân & kênh Booking.
 * Bạn chỉ cần thay đổi số Zalo, Email hoặc đường dẫn mạng xã hội tại đây.
 */
export const SITE_CONFIG = {
  brandName: 'SONE.EDIT',
  creatorRole: 'Video Editor · Motion Designer · Colorist',
  availabilityLabel: 'Đang nhận lịch Booking Q4/2026',
  location: 'TP. Hồ Chí Minh / Làm việc Remote toàn quốc',
  responseSla: 'Phản hồi báo giá trong 1 – 2 giờ',
  // Thay thông tin liên hệ thực tế của bạn ở 3 dòng dưới:
  zaloPhone: '09xx xxx xxx',
  zaloUrl: 'https://zalo.me/',
  email: 'booking@soneedit.studio',
  githubRepoUrl: 'https://github.com/hasonlsit-code/Editor_sone',
  driveTip:
    'Nhận raw footage qua Google Drive / Frame.io, bàn giao master 4K/FullHD đúng chuẩn từng nền tảng.',
};

function createDriveLinks(driveId: string) {
  return {
    drivePreviewUrl: `https://drive.google.com/file/d/${driveId}/preview`,
    driveViewUrl: `https://drive.google.com/file/d/${driveId}/view?usp=drive_link`,
    fallbackThumb: `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`,
  };
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'meditea-brand-film',
    slug: 'meditea',
    driveId: '1H-Xwg8HcG7hw_SIWRVLrGW0AkMZJvLLJ',
    title: 'MEDITEA — Lá Giữ Vị Yên',
    client: 'MEDITEA',
    category: 'cinematic',
    categoryLabel: 'Cinematic & Event',
    aspect: '16:9',
    formatLabel: '16:9 Widescreen',
    year: '2026',
    description:
      'Phim thương hiệu mang nhịp thở thiền tĩnh, kết hợp chỉnh màu xanh tự nhiên trong trẻo, thiết kế âm thanh môi trường và chuyển cảnh mượt mà kể câu chuyện nguồn nguyên liệu thuần khiết.',
    highlightNote: 'Hero Featured Cut · Nhịp dựng điện ảnh & Color Grading',
    deliverables: ['Brand Film', 'Color Grading', 'Sound Design', 'Storytelling'],
    accentColor: '#4ADE80',
    localThumb: './thumbs/meditea.jpg',
    featured: true,
    ...createDriveLinks('1H-Xwg8HcG7hw_SIWRVLrGW0AkMZJvLLJ'),
  },
  {
    id: 'transferdash-dtf',
    slug: 'transferdash',
    driveId: '1Yu0KKgb_fdqfTw7IYXelPTZhc-sYyvcw',
    title: 'TransferDash — DTF Apparel Showcase',
    client: 'TransferDash',
    category: 'commercial',
    categoryLabel: 'Commercial & Ads',
    aspect: '16:9',
    formatLabel: '16:9 Widescreen',
    year: '2026',
    description:
      'Video giới thiệu sản phẩm in chuyển nhiệt DTF theo phong cách studio năng động, cắt dựng giữ nhịp thuyết trình chặt chẽ, nhấn mạnh chi tiết chất lượng hình in và tốc độ fulfillment.',
    highlightNote: 'Commercial Studio · Nhịp cắt gãy gọn giữ tương tác cao',
    deliverables: ['Studio Edit', 'Product Showcase', 'Pacing & Rhythm', 'Graphics'],
    accentColor: '#38BDF8',
    localThumb: './thumbs/transferdash.jpg',
    ...createDriveLinks('1Yu0KKgb_fdqfTw7IYXelPTZhc-sYyvcw'),
  },
  {
    id: 'luc-an-cultural-event',
    slug: 'cuoc-thi-van-hoa',
    driveId: '1xgMuBbyzXY0KtPfLglnZuF5qdZwnZVJx',
    title: 'Cuộc Thi Văn Hóa — LỤC AN',
    client: 'LỤC AN',
    category: 'cinematic',
    categoryLabel: 'Cinematic & Event',
    aspect: '16:9',
    formatLabel: '16:9 Widescreen',
    year: '2026',
    description:
      'Recap sự kiện văn hóa với màu sắc trang trọng và cao trào cảm xúc, cân bằng giữa khoảnh khắc sân khấu, biểu cảm thí sinh và không khí cộng hưởng của khán giả.',
    highlightNote: 'Event Recap · Đồng bộ multi-cam & âm thanh sân khấu',
    deliverables: ['Event Recap', 'Multi-cam Edit', 'Cinematic Sound', 'Color Polish'],
    accentColor: '#F5A623',
    localThumb: './thumbs/cuoc-thi-van-hoa.jpg',
    hasDarkThumb: true,
    ...createDriveLinks('1xgMuBbyzXY0KtPfLglnZuF5qdZwnZVJx'),
  },
  {
    id: 'flashpod-bundle-fulfillment',
    slug: 'flashpod',
    driveId: '1huixrCX95dkj_juHue5D36EiUNaDfDDl',
    title: 'FlashPOD — Bundle Fulfillment',
    client: 'FlashPOD',
    category: 'commercial',
    categoryLabel: 'Commercial & Ads',
    aspect: '4:5',
    formatLabel: '4:5 Social Feed',
    year: '2026',
    description:
      'Video quảng cáo hiệu suất tỷ lệ 4:5 dành cho feed mạng xã hội, kết hợp motion graphics hiện đại, typography sắc nét và cấu trúc truyền tải thông điệp tốc độ chỉ trong vài giây đầu.',
    highlightNote: 'Performance Motion · Tối ưu hiển thị 4:5 Facebook & Instagram',
    deliverables: ['Motion Graphics', 'Performance Ad', 'Kinetic Type', '4:5 Social Feed'],
    accentColor: '#3B82F6',
    localThumb: './thumbs/flashpod.jpg',
    ...createDriveLinks('1huixrCX95dkj_juHue5D36EiUNaDfDDl'),
  },
  {
    id: 'stellar-bi-y-ielts',
    slug: 'stellar-bi-y',
    driveId: '1ARi0u9eeY8F91KpnW6GsJXg3PCHe_USA',
    title: 'Stellar Education — Bí Ý IELTS Speaking',
    client: 'Stellar Education',
    category: 'reels',
    categoryLabel: 'EdTech & Reels',
    aspect: '9:16',
    formatLabel: '9:16 Vertical',
    year: '2026',
    description:
      'Video dọc EdTech tối ưu tỷ lệ giữ chân ngay 3 giây đầu tiên với tiêu đề nổi bật, bố cục khung hình tùy biến theo nhận diện thương hiệu và hiệu ứng chữ đồng bộ lời giảng.',
    highlightNote: 'High-Retention Hook · Tối ưu TikTok / Reels EdTech',
    deliverables: ['High-Retention Hook', 'Motion Graphics', 'EdTech Ads', 'Captions'],
    accentColor: '#F43F5E',
    localThumb: './thumbs/stellar-bi-y.jpg',
    ...createDriveLinks('1ARi0u9eeY8F91KpnW6GsJXg3PCHe_USA'),
  },
  {
    id: 'nutricia-infatrini-phanh',
    slug: 'infatrini-phanh',
    driveId: '1OOvq5x-B76WUhkYkio75va_JFJFGJ9bs',
    title: 'Nutricia Infatrini × Phanh',
    client: 'Nutricia Infatrini',
    category: 'commercial',
    categoryLabel: 'Commercial & Ads',
    aspect: '9:16',
    formatLabel: '9:16 Vertical',
    year: '2026',
    description:
      'Sản phẩm hợp tác thương hiệu dinh dưỡng cao cấp cùng KOL Phanh. Dựng nhịp tự nhiên, xử lý tông da sáng sạch cao cấp và chèn lockup logo tinh tế chuẩn nhãn hàng quốc tế.',
    highlightNote: 'KOL Brand Collab · Tone màu sạch & lockup chuẩn nhãn hàng',
    deliverables: ['Brand Collab', 'KOL Commercial', 'Clean Motion Lockup', 'Color Grade'],
    accentColor: '#C084FC',
    localThumb: './thumbs/infatrini-phanh.jpg',
    ...createDriveLinks('1OOvq5x-B76WUhkYkio75va_JFJFGJ9bs'),
  },
  {
    id: 'marina-tarot-aesthetic',
    slug: 'marina-tarot',
    driveId: '1QhuDTV6_lYbcf3t-c_VjbDQlCkHFmMmV',
    title: 'Marina Tarot — Thông Điệp Vũ Trụ',
    client: 'Marina Tarot',
    category: 'reels',
    categoryLabel: 'EdTech & Reels',
    aspect: '9:16',
    formatLabel: '9:16 Vertical',
    year: '2026',
    description:
      'Reels mang màu sắc chữa lành với tone phim ấm, phụ đề tối giản đặt gọn vùng an toàn cùng âm thanh nhẹ nhàng dẫn dắt cảm xúc người xem từ đầu đến cuối.',
    highlightNote: 'Aesthetic Storytelling · Tone màu ấm & nhịp cắt thư thái',
    deliverables: ['Aesthetic Reels', 'Warm Film Grade', 'Story Subtitles', 'Soundscape'],
    accentColor: '#FB923C',
    localThumb: './thumbs/marina-tarot.jpg',
    ...createDriveLinks('1QhuDTV6_lYbcf3t-c_VjbDQlCkHFmMmV'),
  },
  {
    id: 'english-confession-pop-stellar',
    slug: 'english-confession',
    driveId: '1nmoekMYVzWaKuQjnSocG6eS17q0_Aztd',
    title: 'English Confession — P.O.P × Stellar Edu',
    client: 'P.O.P × Stellar Edu',
    category: 'reels',
    categoryLabel: 'EdTech & Reels',
    aspect: '9:16',
    formatLabel: '9:16 Vertical',
    year: '2026',
    description:
      'Chuỗi nội dung cộng đồng kết hợp talk-head tự nhiên, cắt bỏ khoảng lặng thông minh (jump-cut), cân bằng giọng thoại rõ nét và lồng ghép SFX tạo điểm nhấn vui tươi.',
    highlightNote: 'Social Campaign · Talk-head nhịp nhanh & phụ đề sạch',
    deliverables: ['Social Campaign', 'Talking-Head Edit', 'Branded Captions', 'SFX'],
    accentColor: '#2DD4BF',
    localThumb: './thumbs/english-confession.jpg',
    ...createDriveLinks('1nmoekMYVzWaKuQjnSocG6eS17q0_Aztd'),
  },
  {
    id: 'stellar-creator-shortform',
    slug: 'stellar-creator',
    driveId: '1Ak6BkXiiHIYnXzh9N1h54pY2oviKKz37',
    title: 'Stellar Education — Creator Short-Form',
    client: 'Stellar Education',
    category: 'reels',
    categoryLabel: 'EdTech & Reels',
    aspect: '9:16',
    formatLabel: '9:16 Vertical',
    year: '2026',
    description:
      'Video ngắn phong cách creator trẻ trung, tốc độ cắt dựng linh hoạt, chèn text minh họa đúng trọng tâm giúp tăng tỷ lệ xem hết và chuyển đổi cho chiến dịch tuyển sinh.',
    highlightNote: 'TikTok / Shorts · Nhịp dựng hiện đại giữ retention',
    deliverables: ['TikTok / Reels', 'Jump-Cut Rhythm', 'Kinetic Subtitles', 'Audio Mix'],
    accentColor: '#FBBF24',
    localThumb: './thumbs/stellar-creator.jpg',
    ...createDriveLinks('1Ak6BkXiiHIYnXzh9N1h54pY2oviKKz37'),
  },
];

export const CATEGORY_FILTERS: Array<{
  id: 'all' | VideoCategory;
  label: string;
  count: number;
}> = [
  { id: 'all', label: 'Tất cả', count: VIDEO_PROJECTS.length },
  {
    id: 'cinematic',
    label: 'Cinematic & Event',
    count: VIDEO_PROJECTS.filter((v) => v.category === 'cinematic').length,
  },
  {
    id: 'commercial',
    label: 'Commercial & Ads',
    count: VIDEO_PROJECTS.filter((v) => v.category === 'commercial').length,
  },
  {
    id: 'reels',
    label: 'EdTech & Reels',
    count: VIDEO_PROJECTS.filter((v) => v.category === 'reels').length,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'Short-form Reels & TikTok',
    name: 'Short-Form Reels & TikTok',
    badge: '9:16 · 4:5 · RETENTION',
    tagline:
      'Dành cho kênh cá nhân, EdTech, KOL và chiến dịch social cần hook mạnh 3 giây đầu và ra video đều đặn.',
    turnaround: 'Bàn giao 24 – 48h / video',
    idealFor: 'TikTok, Reels, YouTube Shorts, Ads Feed',
    deliverables: [
      'Cắt dựng nhịp nhanh, loại bỏ khoảng lặng thông minh',
      'Hook thị giác & Kinetic Typography chuẩn nhận diện',
      'Phụ đề chỉnh chu + SFX bắt tai, mix voice sạch',
      'Hỗ trợ gói combo tháng cho brand & creator',
    ],
  },
  {
    id: 'Commercial & Motion Ads',
    name: 'Commercial & Motion Ads',
    badge: 'BÁN CHẠY · BRAND & ADS',
    tagline:
      'Dành cho sản phẩm, dịch vụ và chiến dịch Performance Ads cần Motion Graphics sắc nét và chuyển đổi cao.',
    turnaround: 'Rough Cut 48h · Master 3 – 4 ngày',
    idealFor: 'TVC Digital, Product Launch, KOL Collab',
    featured: true,
    deliverables: [
      'Kịch bản nhịp dựng & Motion Graphics 2D/2.5D',
      'Color Grading tôn sản phẩm & xử lý tone da',
      'Thiết kế âm thanh (SFX + Music sync theo beat)',
      'Xuất đa tỷ lệ (16:9 + 4:5 + 9:16) sẵn sàng chạy Ads',
    ],
  },
  {
    id: 'Cinematic Brand Film & Event',
    name: 'Cinematic Brand Film & Event',
    badge: '16:9 · 4K MASTER',
    tagline:
      'Phim thương hiệu, recap sự kiện văn hóa hoặc phóng sự doanh nghiệp đòi hỏi chiều sâu cảm xúc và chất điện ảnh.',
    turnaround: 'Rough Cut 3 ngày · Master 5 – 7 ngày',
    idealFor: 'Brand Film, Event Highlight, Cultural Recap',
    deliverables: [
      'Dựng mạch kể chuyện điện ảnh & đồng bộ multi-cam',
      'Color Grading chuẩn Rec.709 / Film Look chuyên sâu',
      'Soundscape đa lớp & xử lý tiếng hiện trường sạch',
      'Master 4K ProRes / H.264 chất lượng cao lưu trữ',
    ],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    code: 'INGEST',
    title: 'Tiếp nhận Brief & Footage',
    duration: 'Ngày 1',
    description:
      'Gửi raw footage qua Google Drive cùng mục tiêu truyền thông và video tham khảo phong cách để thống nhất hướng dựng.',
  },
  {
    step: '02',
    code: 'ASSEMBLY',
    title: 'Rough Cut & Xây Nhịp Hook',
    duration: '24 – 48h',
    description:
      'Lựa chọn shot đắt giá nhất, dựng cấu trúc kể chuyện và chốt nhịp cắt + hook 3 giây đầu trước khi đi vào đồ họa chi tiết.',
  },
  {
    step: '03',
    code: 'ONLINE',
    title: 'Motion · Color · Sound Mix',
    duration: 'Ngày 2 – 4',
    description:
      'Thêm Motion Graphics, typography, phụ đề chuẩn safe-area, chỉnh màu điện ảnh và cân bằng âm thanh / SFX đồng bộ beat.',
  },
  {
    step: '04',
    code: 'DELIVER',
    title: 'Review & Master Export',
    duration: 'Hoàn thiện',
    description:
      'Tinh chỉnh theo feedback (2 vòng sửa miễn phí) và bàn giao file Master sạch đẹp trên Google Drive theo đúng tỷ lệ nền tảng.',
  },
];

export const MARQUEE_BRANDS = [
  'MEDITEA',
  'FLASHPOD',
  'TRANSFERDASH',
  'STELLAR EDUCATION',
  'NUTRICIA INFATRINI',
  'MARINA TAROT',
  'LỤC AN',
  'P.O.P ACADEMY',
];

export const MARQUEE_CAPABILITIES = [
  'COLOR GRADING',
  'MOTION GRAPHICS',
  'HIGH-RETENTION REELS',
  'SOUND DESIGN',
  'BRAND FILM',
  'PERFORMANCE ADS',
  'KINETIC TYPOGRAPHY',
  'MULTI-CAM EVENT RECAP',
];
