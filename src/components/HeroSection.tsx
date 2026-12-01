import React, { useState, useEffect } from 'react';
import { HERO_BANNERS, Language } from '../data/brandContent';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Flame, Droplets, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  lang: Language;
  onRequestSample: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onRequestSample
}) => {
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  // Auto advance banner gently
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const banner = HERO_BANNERS[activeBannerIndex];

  return (
    <section className="relative bg-stone-950 text-stone-100 overflow-hidden border-b border-stone-800">
      {/* Background Hero Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/noomig_hero_architecture_1794451542800.jpg"
          alt="NOOMIG architectural living space with mineral flooring"
          className="w-full h-full object-cover object-center filter brightness-60 contrast-105 scale-102 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured scrims for optimal contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Banner Concept Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            {lang === 'vi' ? banner.tagVi : banner.tagEn}
          </span>
          <span className="text-stone-500" aria-hidden="true">/</span>
          <span className="text-xs font-medium tracking-wider text-stone-400">
            {lang === 'vi' ? banner.subtitleVi : banner.subtitleEn}
          </span>
        </div>

        {/* Main Display Headline */}
        <div className="max-w-3xl mb-6">
          <p className="text-sm md:text-base font-semibold tracking-widest text-stone-400 uppercase mb-3">
            LIVE YOUR IDEAS
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight" style={{ textWrap: 'balance' }}>
            {lang === 'vi' ? banner.titleVi : banner.titleEn}
          </h1>
        </div>

        {/* Subhead Body */}
        <p className="max-w-2xl text-base md:text-lg text-stone-300 font-normal leading-relaxed mb-10">
          {lang === 'vi' ? banner.leadVi : banner.leadEn}
        </p>

        {/* Primary CTA and Secondary Link */}
        <div className="flex flex-wrap items-center gap-4 mb-14">
          <button
            onClick={onRequestSample}
            className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-md transition-all shadow-lg shadow-amber-400/10"
          >
            <span>{lang === 'vi' ? 'Đăng Ký Nhận Hộp Mẫu Trải Nghiệm' : 'Order Experience Sample Box'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#anatomy"
            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium tracking-wide text-stone-200 hover:text-white border border-stone-700 hover:border-stone-500 rounded-md transition-colors bg-stone-900/40 backdrop-blur-sm"
          >
            <span>{lang === 'vi' ? 'Khám Phá Công Nghệ MgO' : 'Discover MgO Technology'}</span>
          </a>
        </div>

        {/* Interactive Banner Navigation Carousel Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-stone-800/80">
          <div className="flex items-center gap-2">
            {HERO_BANNERS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveBannerIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  idx === activeBannerIndex
                    ? 'w-10 bg-amber-400'
                    : 'w-3 bg-stone-700 hover:bg-stone-500'
                }`}
              />
            ))}
            <span className="text-xs text-stone-400 font-mono ml-3 tabular-nums">
              0{activeBannerIndex + 1} / 0{HERO_BANNERS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setActiveBannerIndex(
                  (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
                )
              }
              aria-label="Previous Slide"
              className="p-2 text-stone-400 hover:text-white border border-stone-800 hover:border-stone-600 rounded-md transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setActiveBannerIndex((prev) => (prev + 1) % HERO_BANNERS.length)
              }
              aria-label="Next Slide"
              className="p-2 text-stone-400 hover:text-white border border-stone-800 hover:border-stone-600 rounded-md transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4-Item Proof KPI Strip placed in a full-width row below hero split */}
      <div className="relative z-10 bg-stone-900/95 border-t border-stone-800/80 backdrop-blur-md py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Flame className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-300">
                {lang === 'vi' ? 'Tiêu Chuẩn Cháy' : 'Fire Rating'}
              </span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight tabular-nums">
              Class A
            </p>
            <p className="text-xs text-stone-400 mt-0.5">
              ASTM E84-2024 · FSI 0, SDI 15
            </p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-300">
                {lang === 'vi' ? 'Khí Thải Formaldehyde' : 'Formaldehyde Grade'}
              </span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight tabular-nums">
              ENF Grade
            </p>
            <p className="text-xs text-stone-400 mt-0.5">
              &lt; 0.025 mg/m³ · Cao nhất quốc tế
            </p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Droplets className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-300">
                {lang === 'vi' ? 'Độ Trương Nở Nước' : 'Moisture Swelling'}
              </span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight tabular-nums">
              &lt; 1.8%
            </p>
            <p className="text-xs text-stone-400 mt-0.5">
              ISO 24336 · Vượt chuẩn công bố
            </p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-semibold text-stone-300">
                {lang === 'vi' ? 'Tỷ Trọng Cốt Lõi' : 'Core Density'}
              </span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight tabular-nums">
              1.400 kg/m³
            </p>
            <p className="text-xs text-stone-400 mt-0.5">
              Khoáng MgO siêu đặc · Đầm êm chân
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
