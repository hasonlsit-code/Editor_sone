import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  Film,
  X,
} from 'lucide-react';
import type { VideoProject } from '../data/portfolio';

interface VideoModalProps {
  video: VideoProject | null;
  allVideos: VideoProject[];
  onClose: () => void;
  onSelectVideo: (video: VideoProject) => void;
  onBookStyle: (video: VideoProject) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  allVideos,
  onClose,
  onSelectVideo,
  onBookStyle,
}) => {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [video?.driveId]);

  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIndex = allVideos.findIndex((v) => v.id === video.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && allVideos.length > 1) {
        onSelectVideo(allVideos[(currentIndex + 1) % allVideos.length]);
      } else if (e.key === 'ArrowLeft' && allVideos.length > 1) {
        onSelectVideo(
          allVideos[(currentIndex - 1 + allVideos.length) % allVideos.length],
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, allVideos, onClose, onSelectVideo]);

  if (!video) return null;

  const currentIndex = allVideos.findIndex((v) => v.id === video.id);
  const prevVideo =
    allVideos[(currentIndex - 1 + allVideos.length) % allVideos.length];
  const nextVideo = allVideos[(currentIndex + 1) % allVideos.length];

  const isPortrait = video.aspect === '9:16' || video.aspect === '4:5';
  const frameAspect =
    video.aspect === '16:9'
      ? 'aspect-video w-full'
      : video.aspect === '4:5'
        ? 'aspect-[4/5] w-full max-w-[390px] mx-auto'
        : 'aspect-[9/16] w-full max-w-[360px] mx-auto';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Trình phát video ${video.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#050507]/92 p-4 backdrop-blur-2xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cinema-glass relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white/12 p-4 sm:p-6"
      >
        {/* Top Control Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5A623]/35 bg-[#F5A623]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5A623]">
              <Film className="h-3.5 w-3.5" />
              <span>{video.formatLabel}</span>
            </span>
            <span className="font-mono text-xs text-[#9C9991]">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(allVideos.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectVideo(prevVideo)}
              aria-label="Video trước"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#F5F2EB] transition hover:border-[#F5A623] hover:text-[#F5A623]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectVideo(nextVideo)}
              aria-label="Video kế tiếp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#F5F2EB] transition hover:border-[#F5A623] hover:text-[#F5A623]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={video.driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#F5F2EB] transition hover:border-[#F5A623] hover:text-[#F5A623]"
            >
              <span>Mở gốc trên Drive</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình phát"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#F5F2EB] transition hover:border-rose-400 hover:bg-rose-500/20 hover:text-rose-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Adaptive Theater Layout */}
        <div
          className={
            isPortrait
              ? 'grid items-center gap-6 lg:grid-cols-12'
              : 'space-y-5'
          }
        >
          {/* Google Drive Embedded Player */}
          <div className={isPortrait ? 'lg:col-span-6' : ''}>
            <div
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#050507] ${frameAspect}`}
            >
              {!iframeLoaded && (
                <div className="cinema-skeleton absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5A623]">
                    Đang tải Google Drive Player...
                  </span>
                  <span className="text-xs text-[#9C9991]">
                    {video.title}
                  </span>
                </div>
              )}
              <iframe
                key={video.driveId}
                src={video.drivePreviewUrl}
                title={video.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                onLoad={() => setIframeLoaded(true)}
                className="relative z-10 h-full w-full border-0"
              />
            </div>
          </div>

          {/* Project Details & Booking Conversion CTA */}
          <div
            className={
              isPortrait
                ? 'flex flex-col justify-between space-y-6 lg:col-span-6'
                : 'flex flex-col justify-between gap-6 border-t border-white/10 pt-5 lg:flex-row lg:items-center'
            }
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5A623]">
                  {video.client}
                </span>
                <span className="text-white/25">·</span>
                <span className="font-mono text-xs text-[#9C9991]">
                  {video.categoryLabel}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#F5F2EB] sm:text-3xl">
                {video.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#D0CCC3]">
                {video.description}
              </p>

              <p className="font-mono text-xs text-[#38BDF8]">
                {video.highlightNote}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {video.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#F5F2EB]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={isPortrait ? 'pt-2' : 'shrink-0'}>
              <button
                type="button"
                onClick={() => onBookStyle(video)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 py-3.5 text-sm font-bold text-[#070709] shadow-lg shadow-[#F5A623]/25 transition hover:bg-[#fbbf24] lg:w-auto"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Đặt dựng style video này →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
