import React from 'react';
import { WORKFLOW_STEPS } from '../data/portfolio';

export const WorkflowSection: React.FC = () => {
  return (
    <section
      id="workflow"
      className="relative border-t border-white/8 bg-[#090A0F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A623]">
              03 / PRODUCTION TIMELINE
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-5xl">
              Quy Trình{' '}
              <span className="font-serif font-semibold italic text-[#F5A623]">
                4 Bước Tinh Gọn
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9C9991]">
            Làm việc trực tiếp trên Google Drive, bám sát timeline bàn giao để
            đội ngũ marketing của bạn luôn chủ động lịch đăng tải.
          </p>
        </div>

        {/* NLE Timeline Rail */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-7 right-8 left-8 hidden h-[2px] bg-gradient-to-r from-[#F5A623]/70 via-[#38BDF8]/50 to-[#F5A623]/70 lg:block"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                data-reveal
                className="cinema-glass relative rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F5A623]/40 bg-[#070709] font-mono text-sm font-bold text-[#F5A623] shadow-lg shadow-[#F5A623]/10">
                    {item.step}
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                    {item.code} · {item.duration}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#F5F2EB]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9C9991]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
