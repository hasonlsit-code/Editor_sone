import React from 'react';
import { ArrowUp, Github } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/8 bg-[#050507] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3 font-bold tracking-[0.16em] text-[#F5F2EB]">
            <span>{SITE_CONFIG.brandName}</span>
            <span className="font-mono text-xs font-normal text-[#F5A623]">
              · 3D VIDEO PORTFOLIO
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#9C9991]">
            {SITE_CONFIG.location} · Video phát trực tiếp qua Google Drive
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-[#D0CCC3] transition hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Repository</span>
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-[#D0CCC3] transition hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Lên đầu trang</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
