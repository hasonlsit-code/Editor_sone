import React from 'react';
import { ArrowDownRight, CalendarCheck, Film, Play, Sparkles } from 'lucide-react';
import { HeroCinemaScene } from './three/HeroCinemaScene';
import { SITE_CONFIG, type VideoProject } from '../data/portfolio';

interface HeroSectionProps {
  featuredVideo: VideoProject;
  onPlayVideo: (video: VideoProject) => void;
}

const HERO_METRICS = [
  { value: '09', label: 'Dự án trực tiếp Drive' },
  { value: '16:9 · 4:5 · 9:16', label: 'Đa định dạng nền tảng' },
  { value: '24 – 48h', label: 'Rough Cut tốc độ' },
  { value: '3D + Motion', label: 'Dựng phim hiện đại' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredVideo,
  onPlayVideo,
}) => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      {/* Interactive Three.js WebGL Cinema Backdrop */}
      <HeroCinemaScene />

      {/* Radial Readability Scrim on Left Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_48%,rgba(7,7,9,0.88)_0%,rgba(7,7,9,0.58)_52%,rgba(7,7,9,0.35)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070709] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.creatorRole}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.85rem]">
              BIẾN Ý TƯỞNG THÀNH{' '}
              <span className="mt-1 block font-serif text-5xl font-semibold italic text-[#F5A623] sm:text-6xl lg:text-[4.35rem]">
                Thước Phim Đắt Giá
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D0CCC3] sm:text-lg">
              Dựng phim thương mại, Reels/TikTok giữ chân người xem và phim sự kiện
              chuẩn điện ảnh — kết hợp{' '}
              <span className="font-medium text-[#F5F2EB]">
                Motion Graphics, Color Grading & Sound Design
              </span>{' '}
              giúp thương hiệu nổi bật ngay từ 3 giây đầu tiên.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F5A623] px-6 py-3.5 text-sm font-bold text-[#070709] shadow-xl shadow-[#F5A623]/25 transition hover:-translate-y-0.5 hover:bg-[#fbbf24]"
              >
                <Film className="h-4 w-4" />
                <span>Xem Dự Án & Sân Khấu 3D</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#booking"
                className="cinema-glass-soft inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold text-[#F5F2EB] transition hover:border-[#F5A623]/60 hover:text-[#F5A623]"
              >
                <CalendarCheck className="h-4 w-4 text-[#F5A623]" />
                <span>Nhận Báo Giá & Booking</span>
              </a>
            </div>
          </div>

          {/* Right Column: Featured Cut Preview Card */}
          <div className="lg:col-span-5">
            <div
              data-cursor="play"
              onClick={() => onPlayVideo(featuredVideo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPlayVideo(featuredVideo);
                }
              }}
              aria-label={`Phát video nổi bật ${featuredVideo.title}`}
              className="cinema-glass viewfinder-corners group cursor-pointer overflow-hidden rounded-3xl p-4 transition duration-500 hover:-translate-y-1 hover:border-[#F5A623]/45 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
                  <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
                  <span>FEATURED CUT · 16:9</span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-[#9C9991]">
                  DRIVE HD
                </span>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0B0D13]">
                <img
                  src={featuredVideo.localThumb}
                  onError={(e) => {
                    e.currentTarget.src = featuredVideo.fallbackThumb;
                  }}
                  alt={featuredVideo.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-[#070709]/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F5A623]/60 bg-[#070709]/70 text-[#F5A623] backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#F5A623] group-hover:text-[#070709]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9C9991]">
                    {featuredVideo.client}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-[#F5F2EB]">
                    {featuredVideo.title}
                  </h2>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#F5A623] transition group-hover:translate-x-0.5">
                  Phát ngay →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-white/10 pt-7 sm:grid-cols-4 sm:gap-6">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-mono text-lg font-semibold text-[#F5F2EB] sm:text-xl">
                {item.value}
              </div>
              <div className="text-xs text-[#9C9991] sm:text-sm">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
