import React from 'react';
import { Language } from '../data/brandContent';
import { Globe, ArrowRight, Layers, Sparkles } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onRequestSample: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onRequestSample
}) => {
  return (
    <header className="sticky top-0 z-50 bg-stone-900/90 backdrop-blur-md border-b border-stone-800 text-stone-100 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Brand Wordmark (Single Text Element) */}
        <a href="#" className="flex items-center gap-2 group whitespace-nowrap shrink-0">
          <span className="text-xl md:text-2xl font-bold tracking-widest text-stone-100 uppercase transition-opacity group-hover:opacity-90">
            NOOMIG
          </span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-500/80"></span>
          <span className="hidden md:inline-block text-[11px] font-medium tracking-widest text-stone-400 uppercase">
            LIVE YOUR IDEAS
          </span>
        </a>

        {/* Zone 2: Navigation Links (4-5 single-line clean text links) */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-stone-300">
          <a
            href="#products"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Sàn Khoáng MgO' : 'MgO Flooring'}
          </a>
          <a
            href="#anatomy"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Cấu Tạo Lõi' : 'Core Anatomy'}
          </a>
          <a
            href="#comparison"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'So Sánh Vật Liệu' : 'Comparison'}
          </a>
          <a
            href="#sgs"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Chứng Nhận SGS' : 'SGS Reports'}
          </a>
          <a
            href="#visualizer"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Phối Cảnh Studio' : 'Room Visualizer'}
          </a>
          <a
            href="#story"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Câu Chuyện' : 'Our Story'}
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Language Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-stone-300 hover:text-white border border-stone-700 hover:border-stone-500 rounded-md transition-colors whitespace-nowrap shrink-0"
            title="Switch Language"
            aria-label="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'vi' ? 'EN' : 'VI'}</span>
          </button>

          <button
            onClick={onRequestSample}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-md transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>{lang === 'vi' ? 'Nhận Hộp Mẫu Thử' : 'Request Samples'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
