import React from 'react';
import { MARQUEE_BRANDS } from '../data/portfolio';

export const ClientMarquee: React.FC = () => {
  return (
    <section
      aria-label="Các thương hiệu và dự án tiêu biểu"
      className="marquee-wrapper relative overflow-hidden border-y border-[#121318]/8 bg-white/70 py-5 backdrop-blur-sm"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, idx) => (
          <span
            key={`brand-${idx}`}
            className="inline-flex items-center gap-10 text-xs font-bold tracking-[0.26em] text-[#121318]/75 uppercase sm:text-sm"
          >
            <span>{brand}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#E84C2B]" />
          </span>
        ))}
      </div>
    </section>
  );
};
