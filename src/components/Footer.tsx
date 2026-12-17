import React from 'react';
import { ArrowUp, Github, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#121318]/8 bg-white/75 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3 font-extrabold tracking-[0.16em] text-[#121318]">
            <span>{SITE_CONFIG.brandName}</span>
            <span className="font-mono text-xs font-medium text-[#E84C2B]">
              · VIDEO PORTFOLIO
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#5A5D68]">
            Zalo: {SITE_CONFIG.zaloNumberDisplay} · Gmail: {SITE_CONFIG.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={SITE_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#121318] transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Zalo</span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#121318] transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Gmail</span>
          </a>

          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#5A5D68] transition hover:border-[#121318] hover:text-[#121318]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#121318] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#E84C2B]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Đầu trang</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
