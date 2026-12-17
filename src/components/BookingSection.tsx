import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FolderUp,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  SERVICE_PACKAGES,
  SITE_CONFIG,
  VIDEO_PROJECTS,
} from '../data/portfolio';

export interface BookingPrefill {
  servicePackage?: string;
  aspectRatio?: string;
  referenceProject?: string;
}

interface BookingSectionProps {
  prefill: BookingPrefill | null;
}

interface BookingFormState {
  name: string;
  contact: string;
  servicePackage: string;
  aspectRatio: string;
  quantity: string;
  deadline: string;
  referenceProject: string;
  footageLink: string;
  notes: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ prefill }) => {
  const [form, setForm] = useState<BookingFormState>({
    name: '',
    contact: '',
    servicePackage: SERVICE_PACKAGES[1].id,
    aspectRatio: '9:16 Vertical (TikTok / Reels)',
    quantity: '1 – 3 video',
    deadline: 'Trong 3 – 5 ngày',
    referenceProject: VIDEO_PROJECTS[0].title,
    footageLink: '',
    notes: '',
  });

  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      servicePackage: prefill.servicePackage ?? prev.servicePackage,
      aspectRatio: prefill.aspectRatio ?? prev.aspectRatio,
      referenceProject: prefill.referenceProject ?? prev.referenceProject,
    }));
    setSubmittedBrief(null);
  }, [prefill]);

  const buildBriefText = (data: BookingFormState) => {
    return [
      `=== YÊU CẦU BOOKING DỰNG VIDEO (${SITE_CONFIG.brandName}) ===`,
      `• Khách hàng / Brand: ${data.name || '(Chưa nhập)'}`,
      `• Zalo / SĐT / Email: ${data.contact || '(Chưa nhập)'}`,
      `• Gói dịch vụ: ${data.servicePackage}`,
      `• Tỷ lệ khung hình: ${data.aspectRatio}`,
      `• Số lượng dự kiến: ${data.quantity}`,
      `• Thời hạn mong muốn: ${data.deadline}`,
      `• Style tham chiếu: ${data.referenceProject}`,
      `• Link Google Drive footage: ${data.footageLink || 'Sẽ gửi sau khi trao đổi'}`,
      `• Ghi chú thêm: ${data.notes || 'Không có'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedBrief(buildBriefText(form));
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `[Booking Video] ${form.name || 'Khách hàng mới'} - ${form.servicePackage}`,
      )}&body=${encodeURIComponent(submittedBrief)}`
    : '#booking';

  return (
    <section
      id="booking"
      className="relative border-t border-white/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Studio Info & Live Booking Preview */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A623]">
                04 / BOOKING STUDIO
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-5xl">
                Đặt Lịch{' '}
                <span className="font-serif font-semibold italic text-[#F5A623]">
                  Sản Xuất Ngay
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9C9991] sm:text-base">
                Điền thông tin dự án bên cạnh để tạo Brief chuẩn chỉnh — sao
                chép gửi qua Zalo hoặc gửi Email chỉ với 1 chạm.
              </p>
            </div>

            {/* Availability & SLA Card */}
            <div className="cinema-glass rounded-3xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{SITE_CONFIG.availabilityLabel}</span>
              </div>

              <div className="space-y-3 pt-1 text-sm">
                <div className="flex items-start gap-3 text-[#D0CCC3]">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
                  <div>
                    <div className="font-semibold text-[#F5F2EB]">
                      Zalo / Hotline Booking
                    </div>
                    <div className="font-mono text-xs text-[#9C9991]">
                      {SITE_CONFIG.zaloPhone} · {SITE_CONFIG.responseSla}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[#D0CCC3]">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <div>
                    <div className="font-semibold text-[#F5F2EB]">
                      Email Studio
                    </div>
                    <div className="font-mono text-xs text-[#9C9991]">
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-[#D0CCC3]">
                  <FolderUp className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
                  <div>
                    <div className="font-semibold text-[#F5F2EB]">
                      Chuyển file qua Google Drive
                    </div>
                    <div className="text-xs leading-relaxed text-[#9C9991]">
                      {SITE_CONFIG.driveTip}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Selection Summary */}
            <div className="cinema-glass-soft rounded-3xl p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
                TÓM TẮT YÊU CẦU HIỆN TẠI
              </div>
              <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between gap-4 border-b border-white/6 pb-2">
                  <dt className="text-[#9C9991]">Gói dịch vụ</dt>
                  <dd className="text-right font-medium text-[#F5F2EB]">
                    {form.servicePackage}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/6 pb-2">
                  <dt className="text-[#9C9991]">Định dạng</dt>
                  <dd className="text-right font-medium text-[#F5F2EB]">
                    {form.aspectRatio}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9C9991]">Style tham chiếu</dt>
                  <dd className="text-right font-medium text-[#F5A623]">
                    {form.referenceProject}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form / Brief Generator */}
          <div className="lg:col-span-7">
            <div className="cinema-glass rounded-3xl p-6 sm:p-8">
              {submittedBrief ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                    <div>
                      <h3 className="text-xl font-bold text-[#F5F2EB]">
                        Brief Booking đã sẵn sàng!
                      </h3>
                      <p className="mt-1 text-sm text-[#9C9991]">
                        Hãy sao chép nội dung bên dưới gửi qua Zalo hoặc mở
                        Email để tôi chốt lịch dựng ngay cho bạn.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070709] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#F5F2EB]">
                    {submittedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-5 py-3 text-sm font-bold text-[#070709] transition hover:bg-[#fbbf24]"
                    >
                      {copied ? (
                        <>
                          <ClipboardCheck className="h-4 w-4" />
                          <span>Đã sao chép Brief!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Sao chép Brief gửi Zalo</span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F5F2EB] transition hover:border-[#F5A623] hover:text-[#F5A623]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Mở Email gửi ngay</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-medium text-[#9C9991] transition hover:text-[#F5F2EB]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Chỉnh sửa lại</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Tên của bạn / Thương hiệu *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Ví dụ: Minh Anh · Stellar Studio"
                        className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6B6963] outline-none transition focus:border-[#F5A623]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-contact"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Zalo / Số điện thoại / Email *
                      </label>
                      <input
                        id="booking-contact"
                        type="text"
                        required
                        value={form.contact}
                        onChange={(e) =>
                          setForm({ ...form, contact: e.target.value })
                        }
                        placeholder="09xx xxx xxx hoặc email@brand.vn"
                        className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6B6963] outline-none transition focus:border-[#F5A623]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-package"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Gói dịch vụ quan tâm
                      </label>
                      <select
                        id="booking-package"
                        value={form.servicePackage}
                        onChange={(e) =>
                          setForm({ ...form, servicePackage: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition focus:border-[#F5A623]"
                      >
                        {SERVICE_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-aspect"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Tỷ lệ khung hình
                      </label>
                      <select
                        id="booking-aspect"
                        value={form.aspectRatio}
                        onChange={(e) =>
                          setForm({ ...form, aspectRatio: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition focus:border-[#F5A623]"
                      >
                        <option value="9:16 Vertical (TikTok / Reels)">
                          9:16 Vertical (TikTok / Reels)
                        </option>
                        <option value="16:9 Widescreen (YouTube / Event / TVC)">
                          16:9 Widescreen (YouTube / Event / TVC)
                        </option>
                        <option value="4:5 Social Feed (Facebook / Instagram)">
                          4:5 Social Feed (Facebook / Instagram)
                        </option>
                        <option value="Đa tỷ lệ (16:9 + 9:16 + 4:5)">
                          Đa tỷ lệ (16:9 + 9:16 + 4:5)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-quantity"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Số lượng video dự kiến
                      </label>
                      <select
                        id="booking-quantity"
                        value={form.quantity}
                        onChange={(e) =>
                          setForm({ ...form, quantity: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition focus:border-[#F5A623]"
                      >
                        <option value="1 video lẻ">1 video lẻ</option>
                        <option value="1 – 3 video">1 – 3 video</option>
                        <option value="Gói tháng (8 – 15 video)">
                          Gói tháng (8 – 15 video)
                        </option>
                        <option value="Chiến dịch lớn (15+ video)">
                          Chiến dịch lớn (15+ video)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-deadline"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Deadline mong muốn
                      </label>
                      <select
                        id="booking-deadline"
                        value={form.deadline}
                        onChange={(e) =>
                          setForm({ ...form, deadline: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition focus:border-[#F5A623]"
                      >
                        <option value="Gấp 24 – 48h">Gấp 24 – 48h</option>
                        <option value="Trong 3 – 5 ngày">
                          Trong 3 – 5 ngày
                        </option>
                        <option value="1 – 2 tuần">1 – 2 tuần</option>
                        <option value="Linh hoạt theo lịch tháng">
                          Linh hoạt theo lịch tháng
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-reference"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Style video bạn thích trong Portfolio
                      </label>
                      <select
                        id="booking-reference"
                        value={form.referenceProject}
                        onChange={(e) =>
                          setForm({ ...form, referenceProject: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition focus:border-[#F5A623]"
                      >
                        {VIDEO_PROJECTS.map((v) => (
                          <option key={v.id} value={v.title}>
                            {v.title} ({v.aspect})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-drive"
                        className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                      >
                        Link Google Drive footage (nếu đã có)
                      </label>
                      <input
                        id="booking-drive"
                        type="url"
                        value={form.footageLink}
                        onChange={(e) =>
                          setForm({ ...form, footageLink: e.target.value })
                        }
                        placeholder="https://drive.google.com/..."
                        className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6B6963] outline-none transition focus:border-[#F5A623]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-xs font-medium text-[#D0CCC3]"
                    >
                      Mô tả ngắn về ý tưởng / yêu cầu đặc biệt
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      placeholder="Ví dụ: Cần cắt nhịp nhanh giữ retention, có thêm kinetic text và logo brand ở cuối..."
                      className="w-full rounded-xl border border-white/12 bg-[#070709]/80 px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6B6963] outline-none transition focus:border-[#F5A623]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 py-4 text-sm font-bold text-[#070709] shadow-xl shadow-[#F5A623]/20 transition hover:bg-[#fbbf24]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Tạo Brief & Gửi Yêu Cầu Booking</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
