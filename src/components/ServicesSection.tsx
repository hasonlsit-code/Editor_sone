import React from 'react';
import { ArrowRight, Check, Clock, Sparkles } from 'lucide-react';
import { SERVICE_PACKAGES, type ServicePackage } from '../data/portfolio';

interface ServicesSectionProps {
  onChoosePackage: (pkg: ServicePackage) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onChoosePackage,
}) => {
  return (
    <section
      id="services"
      className="relative border-t border-white/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A623]">
            02 / SERVICES & PACKAGES
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-5xl">
            Gói Dựng Phim{' '}
            <span className="font-serif font-semibold italic text-[#F5A623]">
              Theo Nhu Cầu
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9C9991] sm:text-base">
            Chọn nhanh gói sản xuất phù hợp với chiến dịch của bạn — báo giá
            minh bạch theo khối lượng cảnh quay, độ phức tạp motion và thời gian
            bàn giao.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              data-reveal
              className={`relative flex flex-col justify-between rounded-3xl p-6 transition duration-500 hover:-translate-y-1 sm:p-7 ${
                pkg.featured
                  ? 'cinema-glass border-[#F5A623]/45 shadow-[0_20px_60px_-20px_rgba(245,166,35,0.22)]'
                  : 'cinema-glass border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${
                      pkg.featured
                        ? 'bg-[#F5A623] text-[#070709]'
                        : 'border border-white/12 bg-white/5 text-[#F5A623]'
                    }`}
                  >
                    {pkg.featured && <Sparkles className="h-3 w-3" />}
                    <span>{pkg.badge}</span>
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#F5F2EB]">
                  {pkg.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9C9991]">
                  {pkg.tagline}
                </p>

                <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs text-[#F5F2EB]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#F5A623]" />
                  <span>{pkg.turnaround}</span>
                </div>

                <p className="mt-3 font-mono text-[11px] text-[#38BDF8]">
                  Phù hợp: {pkg.idealFor}
                </p>

                <ul className="mt-5 space-y-3 border-t border-white/8 pt-5">
                  {pkg.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D0CCC3]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onChoosePackage(pkg)}
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  pkg.featured
                    ? 'bg-[#F5A623] text-[#070709] hover:bg-[#fbbf24]'
                    : 'border border-white/15 bg-white/5 text-[#F5F2EB] hover:border-[#F5A623] hover:text-[#F5A623]'
                }`}
              >
                <span>Chọn gói booking</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
