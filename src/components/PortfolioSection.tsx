import React, { useMemo, useState } from 'react';
import {
  Box,
  ExternalLink,
  LayoutGrid,
  MonitorPlay,
  Play,
  Smartphone,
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

type ViewMode = 'grid' | 'stage3d';

const VideoPosterCard: React.FC<{
  project: VideoProject;
  onSelect: (project: VideoProject) => void;
  variant: 'wide' | 'portrait';
}> = ({ project, onSelect, variant }) => {
  const aspectClass =
    variant === 'wide'
      ? 'aspect-video'
      : project.aspect === '4:5'
        ? 'aspect-[4/5]'
        : 'aspect-[9/16]';

  return (
    <article
      data-reveal
      className="cinema-glass group relative flex flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-1.5 hover:border-[#F5A623]/45"
    >
      {/* Thumbnail Viewport */}
      <div
        data-cursor="play"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Xem video ${project.title}`}
        className={`relative w-full cursor-pointer overflow-hidden bg-[#0B0D13] ${aspectClass}`}
      >
        <img
          src={project.localThumb}
          onError={(e) => {
            e.currentTarget.src = project.fallbackThumb;
          }}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        {/* Custom Dark-Gold Editorial Poster Overlay for near-black thumbnails */}
        {project.hasDarkThumb && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.22)_0%,rgba(14,16,22,0.92)_68%,rgba(7,7,9,0.98)_100%)] p-6 text-center">
            <div className="pointer-events-none absolute inset-4 rounded-2xl border border-[#F5A623]/25" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#F5A623]">
              Event Recap · Multi-cam
            </span>
            <span className="mt-2 text-2xl font-extrabold tracking-widest text-[#F5F2EB] sm:text-3xl">
              {project.client}
            </span>
            <span className="mt-1 font-serif text-lg italic text-[#D0CCC3]">
              Cuộc Thi Văn Hóa
            </span>
          </div>
        )}

        {/* Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/10 to-[#070709]/35 transition duration-500 group-hover:via-[#070709]/20" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070709]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F2EB] backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
            {project.formatLabel}
          </span>

          <a
            href={project.driveViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Mở ${project.title} trực tiếp trên Google Drive`}
            title="Mở link Google Drive gốc"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#070709]/70 text-[#D0CCC3] backdrop-blur-md transition hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Center Play Reticle */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#070709]/65 text-[#F5F2EB] backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#F5A623] group-hover:bg-[#F5A623] group-hover:text-[#070709]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5A623]">
              {project.client}
            </span>
            <span className="font-mono text-[11px] text-[#9C9991]">
              {project.categoryLabel}
            </span>
          </div>

          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#F5F2EB]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left transition hover:text-[#F5A623]"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9C9991]">
            {project.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3.5">
          {project.deliverables.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#D0CCC3]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects,
  onSelectVideo,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | VideoCategory>(
    'all',
  );
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const widescreenProjects = useMemo(
    () => filteredProjects.filter((p) => p.aspect === '16:9'),
    [filteredProjects],
  );
  const portraitProjects = useMemo(
    () => filteredProjects.filter((p) => p.aspect !== '16:9'),
    [filteredProjects],
  );

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A623]">
              01 / SELECTED WORKS
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-5xl">
              Kho Dự Án{' '}
              <span className="font-serif font-semibold italic text-[#F5A623]">
                Thực Chiến
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9C9991] sm:text-base">
              Toàn bộ 9 sản phẩm nối trực tiếp với Google Drive — bấm vào bất kỳ
              video nào để xem full chất lượng ngay trên trang hoặc khám phá
              trên Sân Khấu 3D.
            </p>
          </div>

          {/* View Mode Toggle: Editorial Grid vs Three.js 3D Stage */}
          <div className="inline-flex self-start rounded-full border border-white/12 bg-[#0E1016] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-[#F5A623] text-[#070709]'
                  : 'text-[#9C9991] hover:text-[#F5F2EB]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Lưới Editorial</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stage3d')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                viewMode === 'stage3d'
                  ? 'bg-[#F5A623] text-[#070709]'
                  : 'text-[#9C9991] hover:text-[#F5F2EB]'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>Sân Khấu 3D</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Lọc dự án theo thể loại"
          className="mt-8 flex flex-wrap items-center gap-2.5"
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
                    ? 'border-[#F5A623] bg-[#F5A623]/15 text-[#F5A623]'
                    : 'border-white/10 bg-white/[0.03] text-[#9C9991] hover:border-white/25 hover:text-[#F5F2EB]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-[#F5A623] text-[#070709]'
                      : 'bg-white/10 text-[#9C9991]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Content: Either Three.js 3D Stage or Editorial Grid */}
        <div className="mt-10">
          {viewMode === 'stage3d' ? (
            <Portfolio3DStage
              projects={filteredProjects}
              onSelectVideo={onSelectVideo}
            />
          ) : (
            <div className="space-y-12">
              {/* Widescreen 16:9 Showcase Row */}
              {widescreenProjects.length > 0 && (
                <div>
                  <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9C9991]">
                    <MonitorPlay className="h-4 w-4 text-[#F5A623]" />
                    <span>
                      Widescreen Cinema & Commercial ({widescreenProjects.length})
                    </span>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {widescreenProjects.map((project) => (
                      <VideoPosterCard
                        key={project.id}
                        project={project}
                        onSelect={onSelectVideo}
                        variant="wide"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Vertical 9:16 & 4:5 Reels Wall */}
              {portraitProjects.length > 0 && (
                <div>
                  <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9C9991]">
                    <Smartphone className="h-4 w-4 text-[#38BDF8]" />
                    <span>
                      Vertical Reels, TikTok & 4:5 Feed ({portraitProjects.length})
                    </span>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {portraitProjects.map((project) => (
                      <VideoPosterCard
                        key={project.id}
                        project={project}
                        onSelect={onSelectVideo}
                        variant="portrait"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
