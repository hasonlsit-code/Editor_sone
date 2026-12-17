import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG, type VideoProject } from '../data/portfolio';

interface ContactSectionProps {
  referenceVideo: VideoProject | null;
  onClearReference: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  referenceVideo,
  onClearReference,
}) => {
  const [copiedField, setCopiedField] = useState<'zalo' | 'gmail' | null>(null);

  const handleCopy = async (text: string, field: 'zalo' | 'gmail') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const mailSubject = referenceVideo
    ? `[Booking Video] Quan tâm style: ${referenceVideo.title}`
    : '[Booking Video] Trao đổi dự án dựng phim cùng SONE.EDIT';

  const mailBody = referenceVideo
    ? `Chào SONE.EDIT,\n\nMình vừa xem video "${referenceVideo.title}" (${referenceVideo.formatLabel}) trên portfolio và muốn trao đổi thêm về dự án dựng video tương tự.\n\nThông tin sơ bộ dự án của mình:\n- Nhu cầu / Số lượng video:\n- Thời gian mong muốn:\n`
    : `Chào SONE.EDIT,\n\nMình vừa xem portfolio của bạn và muốn trao đổi thêm về dự án dựng video.\n\nThông tin sơ bộ:\n- Loại video / Định dạng:\n- Thời gian dự kiến:\n`;

  const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    mailSubject,
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <section
      id="contact"
      className="relative border-t border-[#121318]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass relative overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-14">
          {/* Subtle Warm Sunlit Accent Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E84C2B]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl"
          />

          <div className="relative z-10">
            {/* Heading */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{SITE_CONFIG.availabilityLabel}</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#121318] sm:text-4xl lg:text-5xl">
                Trao Đổi &{' '}
                <span className="font-serif font-semibold italic text-[#E84C2B]">
                  Booking Trực Tiếp
                </span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#5A5D68] sm:text-base">
                Bạn cần dựng TVC, Reels/TikTok, Motion Ads hoặc muốn xem thêm
                demo đúng ngành hàng? Nhắn trực tiếp qua Zalo hoặc gửi Gmail để
                trao đổi nhanh nhất.
              </p>
            </div>

            {/* Optional Reference Video Pill (auto-filled when coming from Video Modal) */}
            {referenceVideo && (
              <div className="mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E84C2B]/30 bg-[#E84C2B]/8 px-4 py-2.5 text-xs sm:text-sm">
                <Sparkles className="h-4 w-4 text-[#E84C2B]" />
                <span className="text-[#5A5D68]">Style video đang quan tâm:</span>
                <span className="font-bold text-[#121318]">
                  {referenceVideo.title}
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E84C2B]">
                  {referenceVideo.aspect}
                </span>
                <button
                  type="button"
                  onClick={onClearReference}
                  aria-label="Bỏ chọn video tham khảo"
                  className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#5A5D68] transition hover:text-[#121318]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Two Direct Contact Channel Cards: Zalo & Gmail */}
            <div className="mt-9 grid gap-5 md:grid-cols-2">
              {/* Zalo Card */}
              <div className="group flex flex-col justify-between rounded-3xl border border-[#121318]/10 bg-white/95 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-xl sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB]">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#2563EB]">
                      PHẢN HỒI NHANH
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#5A5D68]">
                    ZALO / HOTLINE
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#121318] sm:text-3xl">
                    {SITE_CONFIG.zaloNumberDisplay}
                  </p>
                  <p className="mt-2 text-sm text-[#5A5D68]">
                    Nhắn Zalo trao đổi trực tiếp yêu cầu, gửi link raw footage
                    và chốt lịch dựng ngay.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={SITE_CONFIG.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#2563EB]/20 transition hover:bg-[#1D4ED8]"
                  >
                    <span>Nhắn Zalo ngay</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.zaloNumberRaw}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#121318] transition hover:border-[#121318]/35"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Gọi</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.zaloNumberRaw, 'zalo')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#5A5D68] transition hover:border-[#121318]/35 hover:text-[#121318]"
                  >
                    {copiedField === 'zalo' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy SĐT</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Gmail Card */}
              <div className="group flex flex-col justify-between rounded-3xl border border-[#121318]/10 bg-white/95 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E84C2B]/45 hover:shadow-xl sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E84C2B]/10 text-[#E84C2B]">
                      <Mail className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#E84C2B]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#E84C2B]">
                      BRIEF & BÁO GIÁ
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#5A5D68]">
                    GMAIL STUDIO
                  </p>
                  <p className="mt-1.5 break-all text-xl font-extrabold tracking-tight text-[#121318] sm:text-2xl lg:text-[1.65rem]">
                    {SITE_CONFIG.email}
                  </p>
                  <p className="mt-2 text-sm text-[#5A5D68]">
                    Gửi kịch bản, tài liệu thương hiệu hoặc link Google Drive dự
                    án qua Email để nhận phản hồi chi tiết.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E84C2B] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#E84C2B]/20 transition hover:bg-[#121318]"
                  >
                    <span>Gửi Gmail ngay</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_CONFIG.email, 'gmail')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#121318]/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#5A5D68] transition hover:border-[#121318]/35 hover:text-[#121318]"
                  >
                    {copiedField === 'gmail' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Gmail</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
