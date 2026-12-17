import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GalleryHorizontalEnd,
  MoveHorizontal,
  Play,
} from 'lucide-react';
import {
  CATEGORY_FILTERS,
  type VideoCategory,
  type VideoProject,
} from '../data/portfolio';
import { Portfolio3DStage } from './three/Portfolio3DStage';

interface PortfolioSectionProps {
  projects: VideoProject[];
  onSelectVideo: (project: VideoProject) => void;
}

type ViewMode = 'filmstrip' | 'stage3d';

function getReelCardWidthClass(aspect: VideoProject['aspect']) {
  if (aspect === '16:9') return 'w-[84vw] sm:w-[540px] lg:w-[600px]';
  if (aspect === '4:5') return 'w-[72vw] sm:w-[330px] lg:w-[350px]';
  return 'w-[66vw] sm:w-[270px] lg:w-[285px]';
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onSelectVideo,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | VideoCategory>(
    'all',
  );
  const [viewMode, setViewMode] = useState<ViewMode>('filmstrip');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // Reset scroll position when switching category
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: 'smooth' });
    setScrollPercent(0);
    setActiveSlideIndex(0);
  }, [activeCategory, viewMode]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setScrollPercent(0);
      setActiveSlideIndex(0);
      return;
    }
    const ratio = track.scrollLeft / maxScroll;
    setScrollPercent(Math.round(ratio * 100));

    // Determine card closest to left-center viewport
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-reel-card]'));
    const trackCenter = track.scrollLeft + track.clientWidth * 0.35;
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth * 0.5;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveSlideIndex(closestIdx);
  };

  const handleScrubChange = (value: number) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    track.scrollLeft = (value / 100) * maxScroll;
    setScrollPercent(value);
  };

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(track.clientWidth * 0.65, 340);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToCardIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll<HTMLElement>('[data-reel-card]')[index];
    if (!card) return;
    const targetLeft = Math.max(0, card.offsetLeft - 32);
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  // Mouse drag-to-scroll on desktop
  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.pageX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    track.scrollLeft = dragStateRef.current.startScrollLeft - dx * 1.25;
  };

  const endMouseDrag = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleCardClick = (project: VideoProject) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    onSelectVideo(project);
  };

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#E84C2B]">
              01 / SHOWREEL GALLERY
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#121318] sm:text-4xl lg:text-5xl">
              Sản Phẩm{' '}
              <span className="font-serif font-semibold italic text-[#E84C2B]">
                Đã Thực Hiện
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5D68] sm:text-base">
              Kéo thanh cuộn ngang hoặc xoay sân khấu 3D để khám phá trọn bộ{' '}
              <span className="font-semibold text-[#121318]">
                {projects.length} video thực tế
              </span>{' '}
              — bấm trực tiếp vào bất kỳ khung hình nào để phát ngay từ Google
              Drive.
            </p>
          </div>

          {/* View Mode Switcher: Filmstrip Scroller vs Three.js 3D Stage */}
          <div className="inline-flex self-start rounded-full border border-[#121318]/12 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('filmstrip')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'filmstrip'
                  ? 'bg-[#121318] text-white shadow-sm'
                  : 'text-[#5A5D68] hover:text-[#121318]'
              }`}
            >
              <GalleryHorizontalEnd className="h-3.5 w-3.5" />
              <span>Thanh Cuộn Reel</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stage3d')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'stage3d'
                  ? 'bg-[#121318] text-white shadow-sm'
                  : 'text-[#5A5D68] hover:text-[#121318]'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>Sân Khấu 3D</span>
            </button>
          </div>
        </div>

        {/* Filter Pills + Filmstrip Quick Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Lọc dự án theo thể loại"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'border-[#E84C2B] bg-[#E84C2B] text-white shadow-md shadow-[#E84C2B]/20'
                      : 'border-[#121318]/10 bg-white/85 text-[#5A5D68] hover:border-[#121318]/30 hover:text-[#121318]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-[#121318]/6 text-[#5A5D68]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {viewMode === 'filmstrip' && (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="mr-2 font-mono text-xs text-[#5A5D68]">
                {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Cuộn sang trái"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121318]/12 bg-white text-[#121318] shadow-sm transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label="Cuộn sang phải"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121318]/12 bg-white text-[#121318] shadow-sm transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Showcase Display: Full-Bleed Professional Horizontal Filmstrip OR Three.js 3D Stage */}
      <div className="mt-9">
        {viewMode === 'stage3d' ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Portfolio3DStage
              projects={filteredProjects}
              onSelectVideo={onSelectVideo}
            />
          </div>
        ) : (
          <div className="relative">
            {/* Horizontal Cinema Filmstrip Track */}
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={endMouseDrag}
              onMouseLeave={endMouseDrag}
              data-testid="horizontal-filmstrip"
              className={`filmstrip-scroll flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 select-none sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  data-reel-card
                  className={`studio-glass group flex shrink-0 snap-start flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-1.5 hover:border-[#E84C2B]/40 ${getReelCardWidthClass(
                    project.aspect,
                  )}`}
                >
                  {/* Uniform-Height True-Aspect Cinema Viewport */}
                  <div
                    data-cursor="play"
                    onClick={() => handleCardClick(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectVideo(project);
                      }
                    }}
                    aria-label={`Xem video ${project.title}`}
                    className="relative h-[320px] w-full cursor-pointer overflow-hidden bg-[#15171F] sm:h-[385px]"
                  >
                    <img
                      src={project.localThumb}
                      onError={(e) => {
                        e.currentTarget.src = project.fallbackThumb;
                      }}
                      alt={project.title}
                      draggable={false}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {/* Bespoke Poster Overlay for dark fade-in thumbnail */}
                    {project.hasDarkThumb && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(232,76,43,0.22)_0%,rgba(22,24,32,0.92)_64%,rgba(14,15,21,0.98)_100%)] p-6 text-center">
                        <div className="pointer-events-none absolute inset-4 rounded-2xl border border-[#F5B041]/30" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#F5B041]">
                          Event Recap · Multi-cam
                        </span>
                        <span className="mt-2 text-3xl font-extrabold tracking-widest text-white sm:text-4xl">
                          {project.client}
                        </span>
                        <span className="mt-1 font-serif text-xl italic text-[#E2DDD3]">
                          Cuộc Thi Văn Hóa
                        </span>
                      </div>
                    )}

                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121318]/75 via-[#121318]/5 to-[#121318]/25 transition duration-500" />

                    {/* Top Bar inside frame */}
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#121318] shadow-sm backdrop-blur-md">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        {String(index + 1).padStart(2, '0')} · {project.aspect}
                      </span>

                      <a
                        href={project.driveViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Mở ${project.title} trên Google Drive`}
                        title="Mở link Google Drive gốc"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/85 text-[#121318] shadow-sm backdrop-blur-md transition hover:border-[#E84C2B] hover:bg-[#E84C2B] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    {/* Center Play Button */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/88 text-[#121318] shadow-xl backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#E84C2B] group-hover:bg-[#E84C2B] group-hover:text-white">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </div>
                    </div>

                    {/* Bottom overlay quick note */}
                    <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between">
                      <span className="rounded-full bg-[#121318]/65 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-md">
                        {project.categoryLabel}
                      </span>
                      <span className="font-mono text-[10px] font-medium tracking-wider text-white/90 uppercase">
                        Click để xem →
                      </span>
                    </div>
                  </div>

                  {/* Clean Editorial Metadata Footer */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E84C2B]">
                        {project.client}
                      </p>
                      <h3 className="mt-1 line-clamp-1 text-lg font-bold text-[#121318]">
                        <button
                          type="button"
                          onClick={() => handleCardClick(project)}
                          className="text-left transition hover:text-[#E84C2B]"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A5D68] sm:text-sm">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#121318]/8 pt-3">
                      {project.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#121318]/10 bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#454852]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Cinema Timeline Scrubber Bar */}
            <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="studio-glass-soft flex flex-col gap-3 rounded-2xl px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5D68]">
                  <MoveHorizontal className="h-3.5 w-3.5 text-[#E84C2B]" />
                  <span>Thanh cuộn Timeline</span>
                  <span className="hidden text-[#121318]/30 sm:inline">|</span>
                  <span className="hidden font-semibold text-[#121318] sm:inline">
                    {filteredProjects[activeSlideIndex]?.title}
                  </span>
                </div>

                {/* Interactive Range Scrubber */}
                <div className="flex flex-1 items-center gap-4 sm:max-w-md">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={scrollPercent}
                    aria-label="Kéo thanh cuộn danh sách video"
                    onChange={(e) => handleScrubChange(Number(e.target.value))}
                    className="cinema-scrubber w-full"
                  />
                  <span className="w-10 shrink-0 text-right font-mono text-xs font-semibold text-[#121318]">
                    {scrollPercent}%
                  </span>
                </div>

                {/* Quick Index Dots */}
                <div className="hidden items-center gap-1.5 lg:flex">
                  {filteredProjects.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToCardIndex(idx)}
                      aria-label={`Tới video ${idx + 1}: ${item.title}`}
                      title={item.title}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlideIndex
                          ? 'w-6 bg-[#E84C2B]'
                          : 'w-2 bg-[#121318]/20 hover:bg-[#121318]/45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
