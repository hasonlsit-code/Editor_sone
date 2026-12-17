import React from 'react';
import { MARQUEE_BRANDS, MARQUEE_CAPABILITIES } from '../data/portfolio';

export const ClientMarquee: React.FC = () => {
  return (
    <section
      aria-label="Khách hàng và chuyên môn"
      className="marquee-wrapper relative overflow-hidden border-y border-white/8 bg-[#0A0B10]/80 py-6"
    >
      <div className="space-y-3">
        {/* Row 1: Brands */}
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, idx) => (
            <span
              key={`brand-${idx}`}
              className="inline-flex items-center gap-8 text-sm font-semibold tracking-[0.24em] text-[#F5F2EB]/80 uppercase sm:text-base"
            >
              <span>{brand}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
            </span>
          ))}
        </div>

        {/* Row 2: Capabilities */}
        <div className="animate-marquee-reverse flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((cap, idx) => (
            <span
              key={`cap-${idx}`}
              className="inline-flex items-center gap-8 font-mono text-xs tracking-[0.2em] text-[#9C9991] uppercase"
            >
              <span>{cap}</span>
              <span className="text-[#38BDF8]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
