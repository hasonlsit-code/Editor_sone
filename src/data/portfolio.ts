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

/**
 * Thông tin liên hệ trực tiếp của SONE.EDIT
 */
export const SITE_CONFIG = {
  brandName: 'SONE.EDIT',
  creatorRole: 'Video Editor · Motion Designer · Colorist',
  availabilityLabel: 'Đang nhận lịch Booking mới',
  zaloNumberRaw: '0984614762',
  zaloNumberDisplay: '0984 614 762',
  zaloUrl: 'https://zalo.me/0984614762',
  email: 'hason.ls.it@gmail.com',
  githubRepoUrl: 'https://github.com/hasonlsit-code/Editor_sone',
  responseSla: 'Phản hồi trực tiếp qua Zalo & Gmail',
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
      'Phim thương hiệu mang nhịp thở thiền tĩnh, kết hợp chỉnh màu xanh tự nhiên trong trẻo, thiết kế âm thanh môi trường và chuyển cảnh mượt mà.',
    highlightNote: 'Brand Film · Color Grading & Sound Design',
    deliverables: ['Brand Film', 'Color Grading', 'Sound Design'],
    accentColor: '#16A34A',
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
      'Video giới thiệu sản phẩm in chuyển nhiệt DTF theo phong cách studio năng động, cắt dựng giữ nhịp thuyết trình chặt chẽ và nổi bật chi tiết sản phẩm.',
    highlightNote: 'Commercial Studio · Pacing & Product Highlight',
    deliverables: ['Studio Edit', 'Product Showcase', 'Motion Callouts'],
    accentColor: '#0284C7',
    localThumb: './thumbs/transferdash.jpg',
    ...createDriveLinks('1Yu0KKgb_fdqfTw7IYXelPTZhc-sYyvcw'),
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
      'Video quảng cáo hiệu suất tỷ lệ 4:5 dành cho feed mạng xã hội, kết hợp motion graphics sắc nét và typography truyền tải thông điệp tốc độ.',
    highlightNote: 'Performance Motion · 4:5 Social Feed Ad',
    deliverables: ['Motion Graphics', 'Performance Ad', 'Kinetic Type'],
    accentColor: '#2563EB',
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
      'Video dọc EdTech tối ưu tỷ lệ giữ chân ngay 3 giây đầu tiên với tiêu đề nổi bật, khung hình tùy biến theo nhận diện thương hiệu và hiệu ứng chữ đồng bộ lời giảng.',
    highlightNote: 'High-Retention Hook · TikTok / Reels EdTech',
    deliverables: ['Hook Design', 'Motion Graphics', 'Captions'],
    accentColor: '#E11D48',
    localThumb: './thumbs/stellar-bi-y.jpg',
    ...createDriveLinks('1ARi0u9eeY8F91KpnW6GsJXg3PCHe_USA'),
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
      'Recap sự kiện văn hóa trang trọng và giàu cao trào cảm xúc, cân bằng giữa khoảnh khắc sân khấu, biểu cảm thí sinh và không khí cộng hưởng.',
    highlightNote: 'Event Recap · Multi-cam & Cinematic Sound',
    deliverables: ['Event Recap', 'Multi-cam Edit', 'Color Polish'],
    accentColor: '#D97706',
    localThumb: './thumbs/cuoc-thi-van-hoa.jpg',
    hasDarkThumb: true,
    ...createDriveLinks('1xgMuBbyzXY0KtPfLglnZuF5qdZwnZVJx'),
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
      'Sản phẩm hợp tác thương hiệu dinh dưỡng cao cấp cùng KOL Phanh. Dựng nhịp tự nhiên, xử lý tông da sáng sạch cao cấp và chèn lockup logo tinh tế.',
    highlightNote: 'KOL Brand Collab · Tone màu sáng sạch',
    deliverables: ['Brand Collab', 'KOL Commercial', 'Motion Lockup'],
    accentColor: '#9333EA',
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
      'Reels mang màu sắc chữa lành với tone phim ấm, phụ đề tối giản đặt gọn vùng an toàn cùng âm thanh nhẹ nhàng dẫn dắt cảm xúc.',
    highlightNote: 'Aesthetic Reels · Warm Film Grade',
    deliverables: ['Aesthetic Reels', 'Warm Grade', 'Story Subtitles'],
    accentColor: '#EA580C',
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
      'Chuỗi nội dung cộng đồng kết hợp talk-head tự nhiên, cắt bỏ khoảng lặng thông minh (jump-cut), cân bằng giọng thoại rõ nét và SFX vui tươi.',
    highlightNote: 'Social Campaign · Jump-cut & Captions',
    deliverables: ['Social Campaign', 'Talking-Head', 'Branded Captions'],
    accentColor: '#0D9488',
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
      'Video ngắn phong cách creator trẻ trung, tốc độ cắt dựng linh hoạt, chèn text minh họa đúng trọng tâm giúp tăng tỷ lệ xem hết.',
    highlightNote: 'TikTok / Shorts · High-Retention Rhythm',
    deliverables: ['TikTok / Reels', 'Jump-Cut Rhythm', 'Audio Mix'],
    accentColor: '#E84C2B',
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
