import React, { useState } from 'react';
import { PRODUCTS, WALL_PANEL_COLLECTIONS, Language, ProductItem } from '../data/brandContent';
import { ArrowRight, Check, Sparkles, Layers, SlidersHorizontal, Info } from 'lucide-react';

interface ProductCollectionSectionProps {
  lang: Language;
  onRequestSample: (productName?: string) => void;
}

export const ProductCollectionSection: React.FC<ProductCollectionSectionProps> = ({
  lang,
  onRequestSample
}) => {
  const [activeCategory, setActiveCategory] = useState<'flooring' | 'walls'>('flooring');
  const [selectedProductColor, setSelectedProductColor] = useState<{ [key: string]: string }>({
    'moven-10mm': 'm-01',
    'megallan-12mm': 'mg-01'
  });

  const handleColorSelect = (productId: string, colorId: string) => {
    setSelectedProductColor((prev) => ({
      ...prev,
      [productId]: colorId
    }));
  };

  return (
    <section id="products" className="py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
              <span>{lang === 'vi' ? 'Hệ Sinh Thái Vật Liệu NOOMIG' : 'Surface Architecture Portfolio'}</span>
              <span aria-hidden="true">·</span>
              <span>LIVE YOUR IDEAS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              {lang === 'vi' ? 'Bộ Sưu Tập Sản Phẩm' : 'Architectural Collections'}
            </h2>
          </div>

          {/* Functional Category Filter Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-stone-950 border border-stone-800 rounded-lg shrink-0">
            <button
              onClick={() => setActiveCategory('flooring')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'flooring'
                  ? 'bg-amber-400 text-stone-950 shadow-sm'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              {lang === 'vi' ? 'Sàn Khoáng MgO (MGO DUO)' : 'MgO Flooring Collections'}
            </button>
            <button
              onClick={() => setActiveCategory('walls')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'walls'
                  ? 'bg-amber-400 text-stone-950 shadow-sm'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              {lang === 'vi' ? 'Tấm Ốp Tường (Wall Panels)' : 'Architectural Wall Panels'}
            </button>
          </div>
        </div>

        {/* View 1: Flooring Collections (Moven & Megallan) */}
        {activeCategory === 'flooring' && (
          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {PRODUCTS.map((prod) => {
                const activeColorId = selectedProductColor[prod.id] || prod.colors[0].id;
                const activeColor = prod.colors.find((c) => c.id === activeColorId) || prod.colors[0];

                return (
                  <div
                    key={prod.id}
                    className="bg-stone-950/80 border border-stone-800 rounded-lg overflow-hidden flex flex-col justify-between group hover:border-stone-700 transition-colors"
                  >
                    <div>
                      {/* Product Visual */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-stone-900 border-b border-stone-800">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-stone-950 bg-amber-400 rounded">
                            {prod.name}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-3 py-1 rounded text-xs font-mono text-stone-300 border border-stone-800">
                          {prod.dimension}
                        </div>
                      </div>

                      {/* Content & Specs */}
                      <div className="p-8">
                        <div className="mb-4">
                          <p className="text-xs uppercase tracking-widest font-semibold text-amber-400 mb-1">
                            {lang === 'vi' ? prod.taglineVi : prod.taglineEn}
                          </p>
                          <h3 className="text-2xl font-bold text-white">
                            {prod.name}
                          </h3>
                        </div>

                        <p className="text-sm text-stone-300 leading-relaxed mb-6">
                          {lang === 'vi' ? prod.descriptionVi : prod.descriptionEn}
                        </p>

                        {/* Interactive Colorways Swatches */}
                        <div className="mb-6 pt-4 border-t border-stone-800/80">
                          <div className="flex items-center justify-between text-xs mb-3">
                            <span className="text-stone-400">
                              {lang === 'vi' ? 'Gam màu bề mặt vân gỗ EIR:' : 'Available EIR finishes:'}
                            </span>
                            <span className="font-medium text-stone-200">
                              {lang === 'vi' ? activeColor.nameVi : activeColor.nameEn} ({activeColor.tone})
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            {prod.colors.map((c) => (
                              <button
                                key={c.id}
                                onClick={() => handleColorSelect(prod.id, c.id)}
                                title={lang === 'vi' ? c.nameVi : c.nameEn}
                                className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                                  activeColorId === c.id
                                    ? 'border-amber-400 scale-110 shadow-sm'
                                    : 'border-stone-700 hover:border-stone-500'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              >
                                {activeColorId === c.id && (
                                  <Check className="w-3.5 h-3.5 text-stone-900 drop-shadow" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Technical Spec List */}
                        <div className="bg-stone-900/60 rounded-md p-4 space-y-2 text-xs border border-stone-800/60 font-mono">
                          <div className="flex justify-between py-1 border-b border-stone-800/50">
                            <span className="text-stone-400">{lang === 'vi' ? 'Quy cách' : 'Dimensions'}</span>
                            <span className="text-stone-200 text-right">{prod.dimension}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-stone-800/50">
                            <span className="text-stone-400">{lang === 'vi' ? 'Cấu trúc độ dày' : 'Thickness Gauge'}</span>
                            <span className="text-stone-200 text-right">{prod.thickness}</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-stone-800/50">
                            <span className="text-stone-400">{lang === 'vi' ? 'Hèm khóa & Mép cạnh' : 'Locking & Bevel'}</span>
                            <span className="text-stone-200 text-right">{prod.profile}</span>
                          </div>
                          <div className="flex justify-between py-1">
                            <span className="text-stone-400">{lang === 'vi' ? 'Cấp sử dụng' : 'Utility Rating'}</span>
                            <span className="text-amber-400 font-semibold text-right">{prod.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="p-8 pt-0 flex items-center justify-between gap-4">
                      <div className="text-xs text-stone-400">
                        <span className="block font-semibold text-stone-300">
                          {lang === 'vi' ? 'Ứng dụng tối ưu:' : 'Ideal application:'}
                        </span>
                        <span>{lang === 'vi' ? prod.idealForVi : prod.idealForEn}</span>
                      </div>

                      <button
                        onClick={() => onRequestSample(prod.name)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded transition-all whitespace-nowrap shrink-0"
                      >
                        <span>{lang === 'vi' ? 'Nhận Mẫu Ván' : 'Get Sample'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inovar Heritage Context Note (Strategic positioning from PDF) */}
            <div className="bg-stone-950/40 border border-stone-800 p-6 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-400/10 text-amber-400 rounded-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">
                    {lang === 'vi'
                      ? 'Nền Tảng Tiên Phong & Bảo Chứng Chất Lượng'
                      : 'Pioneering Material Innovation'}
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed max-w-2xl">
                    {lang === 'vi'
                      ? 'Noomig ứng dụng giải pháp cốt khoáng vô cơ hoàn toàn khác biệt với sàn gỗ công nghiệp thông thường. Toàn bộ thông số đều được kiểm định độc lập tại hệ thống phòng thí nghiệm SGS quốc tế.'
                      : 'Noomig introduces an innovative inorganic mineral core completely distinct from traditional laminate boards. All performance claims are independently validated by SGS laboratories.'}
                  </p>
                </div>
              </div>

              <a
                href="#sgs"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300 whitespace-nowrap shrink-0"
              >
                <span>{lang === 'vi' ? 'Xem 11 Báo Cáo SGS' : 'View 11 SGS Reports'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* View 2: Wall Panels (Fluted, Softstone, Acoustic, EcoSilica) */}
        {activeCategory === 'walls' && (
          <div className="space-y-12">
            {/* Visual Hero for Wall Panels */}
            <div className="relative aspect-[21/9] rounded-lg overflow-hidden border border-stone-800 bg-stone-950">
              <img
                src="/src/assets/images/noomig_wall_panels_1794451544761.jpg"
                alt="NOOMIG Architectural Wall Panels"
                className="w-full h-full object-cover filter brightness-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent" />
              <div className="absolute bottom-8 left-8 max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2 block">
                  {lang === 'vi' ? 'Giải Pháp Bề Mặt Tường Cao Cấp' : 'Architectural Surface Solutions'}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {lang === 'vi' ? 'Hệ Tấm Ốp Tường NOOMIG' : 'NOOMIG Architectural Wall Panels'}
                </h3>
                <p className="text-sm text-stone-300">
                  {lang === 'vi'
                    ? 'Kết hợp tư duy thiết kế duy mỹ và chất liệu khoáng bền vững, định hình diện mạo kiến trúc mới cho phòng khách, phòng ngủ và sảnh đón.'
                    : 'Uniting expressive textures and low-emission mineral substrates, shaping contemporary residential and hospitality walls.'}
                </p>
              </div>
            </div>

            {/* 4 Wall Collections Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WALL_PANEL_COLLECTIONS.map((panel, idx) => (
                <div
                  key={panel.id}
                  className="bg-stone-950/80 border border-stone-800 p-6 rounded-lg flex flex-col justify-between hover:border-amber-400/50 transition-colors"
                >
                  <div>
                    <span className="text-xs font-mono text-stone-500 mb-2 block">
                      0{idx + 1}
                    </span>
                    <p className="text-xs uppercase tracking-wider font-semibold text-amber-400 mb-1">
                      {lang === 'vi' ? panel.subtitleVi : panel.subtitleEn}
                    </p>
                    <h4 className="text-lg font-bold text-white mb-3">
                      {lang === 'vi' ? panel.nameVi : panel.nameEn}
                    </h4>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {lang === 'vi' ? panel.descVi : panel.descEn}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-stone-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-stone-400">
                      {lang === 'vi' ? 'Cốt khoáng vô cơ' : 'Inorganic Core'}
                    </span>
                    <button
                      onClick={() => onRequestSample(panel.nameVi)}
                      className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
                    >
                      <span>{lang === 'vi' ? 'Hỏi Mẫu' : 'Inquire'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
