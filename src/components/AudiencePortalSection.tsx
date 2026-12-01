import React, { useState } from 'react';
import { AUDIENCE_SECTIONS, Language } from '../data/brandContent';
import { CheckCircle2, ArrowRight, UserCheck, Palette, Store, Building2 } from 'lucide-react';

interface AudiencePortalSectionProps {
  lang: Language;
  onSelectAudienceAction: (audienceTitle: string) => void;
}

export const AudiencePortalSection: React.FC<AudiencePortalSectionProps> = ({
  lang,
  onSelectAudienceAction
}) => {
  const [activeTab, setActiveTab] = useState<string>('homeowner');

  const activeAudience =
    AUDIENCE_SECTIONS.find((a) => a.id === activeTab) || AUDIENCE_SECTIONS[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'homeowner':
        return <UserCheck className="w-5 h-5" />;
      case 'architect':
        return <Palette className="w-5 h-5" />;
      case 'dealer':
        return <Store className="w-5 h-5" />;
      case 'contractor':
        return <Building2 className="w-5 h-5" />;
      default:
        return <UserCheck className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            <span>{lang === 'vi' ? 'Giải Pháp May Đo Theo Đối Tượng' : 'Tailored Partnership Portals'}</span>
            <span aria-hidden="true">·</span>
            <span>NOOMIG Network</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {lang === 'vi'
              ? 'Đồng Hành Cùng Không Gian Sống Của Bạn'
              : 'Collaborating Across Every Project Scale'}
          </h2>
          <p className="text-base text-stone-300 font-light leading-relaxed">
            {lang === 'vi'
              ? 'Dù bạn là gia chủ tìm kiếm sàn an toàn cho con nhỏ, kiến trúc sư cần nét chấm phá độc bản hay đại lý muốn khai mở ngành hàng mới — NOOMIG đều có giải pháp chuyên biệt.'
              : 'Whether you are a homeowner seeking toxic-free floors, an architect crafting distinctive interiors, or a dealer expanding into mineral flooring — NOOMIG has dedicated support.'}
          </p>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-800">
          {AUDIENCE_SECTIONS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-md transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-amber-400 text-stone-950 font-bold shadow-md'
                    : 'text-stone-400 hover:text-white bg-stone-950/40 hover:bg-stone-950 border border-stone-800'
                }`}
              >
                <span>{getIcon(item.id)}</span>
                <span>{lang === 'vi' ? item.titleVi : item.titleEn}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Detailed View Container */}
        <div className="bg-stone-950/80 border border-stone-800 rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xl">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest font-semibold text-amber-400">
              {lang === 'vi' ? activeAudience.titleVi : activeAudience.titleEn}
            </span>
            <h3 className="text-2xl md:text-4xl font-bold text-white">
              {lang === 'vi' ? activeAudience.headlineVi : activeAudience.headlineEn}
            </h3>
            <p className="text-base text-stone-300 leading-relaxed">
              {lang === 'vi' ? activeAudience.descVi : activeAudience.descEn}
            </p>

            <div className="space-y-3 pt-4 border-t border-stone-800/80">
              {(lang === 'vi' ? activeAudience.perksVi : activeAudience.perksEn).map(
                (perk, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-stone-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </div>
                )
              )}
            </div>

            <div className="pt-6">
              <button
                onClick={() =>
                  onSelectAudienceAction(
                    lang === 'vi' ? activeAudience.titleVi : activeAudience.titleEn
                  )
                }
                className="inline-flex items-center gap-3 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded transition-all shadow-md"
              >
                <span>
                  {lang === 'vi'
                    ? activeAudience.actionLabelVi
                    : activeAudience.actionLabelEn}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Consultation Badge / Contact Card */}
          <div className="lg:col-span-5 bg-stone-900 border border-stone-800/80 p-6 md:p-8 rounded-lg space-y-5">
            <h4 className="text-base font-bold text-white pb-3 border-b border-stone-800">
              {lang === 'vi' ? 'Hỗ Trợ Nhanh 24/7' : 'Direct Support Hotline'}
            </h4>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-stone-400 block mb-0.5">
                  {lang === 'vi' ? 'Hotline B2C & Gia Chủ:' : 'B2C Client Desk:'}
                </span>
                <a
                  href="tel:19001234"
                  className="text-lg font-bold text-amber-400 hover:underline font-mono"
                >
                  1900 6886 (Nhánh 1)
                </a>
              </div>

              <div>
                <span className="text-stone-400 block mb-0.5">
                  {lang === 'vi' ? 'Bộ Phận Kỹ Thuật Dự Án & Đại Lý:' : 'Commercial & Dealer Desk:'}
                </span>
                <a
                  href="tel:0908889999"
                  className="text-lg font-bold text-amber-400 hover:underline font-mono"
                >
                  0908 889 999 (Zalo B2B)
                </a>
              </div>

              <div className="pt-2">
                <span className="text-stone-400 block mb-1">
                  {lang === 'vi' ? 'Showroom Trải Nghiệm Vật Liệu:' : 'Flagship Experience Center:'}
                </span>
                <p className="text-stone-300 leading-snug">
                  {lang === 'vi'
                    ? 'Tòa nhà NOOMIG Design Center, Khu đô thị Sala, TP. Thủ Đức, TP. Hồ Chí Minh'
                    : 'NOOMIG Design Center, Sala Urban Area, Thu Duc City, HCMC, Vietnam'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
