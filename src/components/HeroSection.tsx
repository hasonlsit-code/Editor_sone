import React from 'react';
import { ArrowDown, Film, MessageCircle, Play, Sparkles } from 'lucide-react';
import { HeroCinemaScene } from './three/HeroCinemaScene';
import { SITE_CONFIG, type VideoProject } from '../data/portfolio';

interface HeroSectionProps {
  featuredVideo: VideoProject;
  onPlayVideo: (video: VideoProject) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredVideo,
  onPlayVideo,
}) => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      {/* Bright Interactive Three.js Studio Backdrop */}
      <HeroCinemaScene />

      {/* Soft Luminous Contrast Scrim for Razor-Sharp Ink Copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_48%,rgba(247,245,240,0.82)_0%,rgba(247,245,240,0.45)_54%,rgba(247,245,240,0.12)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F7F5F0] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E84C2B]/25 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#E84C2B] shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.creatorRole}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#121318] sm:text-5xl lg:text-[3.85rem]">
              BIẾN Ý TƯỞNG THÀNH{' '}
              <span className="mt-1 block font-serif text-5xl font-semibold italic text-[#E84C2B] sm:text-6xl lg:text-[4.4rem]">
                Thước Phim Đắt Giá
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#454852] sm:text-lg">
              Tuyển tập video dựng phim thương mại, Reels/TikTok bắt nhịp và
              phim thương hiệu chuẩn điện ảnh — xem trực tiếp toàn bộ sản phẩm
              bên dưới và trao đổi nhanh qua Zalo / Gmail.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#121318] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#121318]/15 transition hover:-translate-y-0.5 hover:bg-[#E84C2B]"
              >
                <Film className="h-4 w-4" />
                <span>Khám Phá Thanh Cuộn Video</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="studio-glass-soft inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold text-[#121318] transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
              >
                <MessageCircle className="h-4 w-4 text-[#E84C2B]" />
                <span>Liên Hệ Booking</span>
              </a>
            </div>
          </div>

          {/* Right Column: Featured Cut Studio Card */}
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
              className="studio-glass viewfinder-corners group cursor-pointer overflow-hidden rounded-3xl p-4 transition duration-500 hover:-translate-y-1 hover:border-[#E84C2B]/40 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#E84C2B]">
                  <span className="h-2 w-2 rounded-full bg-[#E84C2B]" />
                  <span>FEATURED REEL · 16:9</span>
                </div>
                <span className="rounded-full border border-[#121318]/10 bg-[#121318]/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5A5D68]">
                  DRIVE HD
                </span>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#16181F]">
                <img
                  src={featuredVideo.localThumb}
                  onError={(e) => {
                    e.currentTarget.src = featuredVideo.fallbackThumb;
                  }}
                  alt={featuredVideo.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121318]/65 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-white/85 text-[#121318] shadow-xl backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#E84C2B] group-hover:bg-[#E84C2B] group-hover:text-white">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5D68]">
                    {featuredVideo.client}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-[#121318]">
                    {featuredVideo.title}
                  </h2>
                </div>
                <span className="shrink-0 font-mono text-xs font-semibold text-[#E84C2B] transition group-hover:translate-x-0.5">
                  Phát ngay →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
