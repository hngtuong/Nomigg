import React, { useState } from 'react';
import { MGO_LAYERS, Language } from '../data/brandContent';
import { Layers, ShieldCheck, Flame, Droplets, CheckCircle2, ChevronRight, Activity } from 'lucide-react';

interface CoreAnatomySectionProps {
  lang: Language;
}

export const CoreAnatomySection: React.FC<CoreAnatomySectionProps> = ({ lang }) => {
  const [selectedLayerId, setSelectedLayerId] = useState<number>(3); // Default to MgO Core

  const activeLayer = MGO_LAYERS.find((l) => l.id === selectedLayerId) || MGO_LAYERS[2];

  return (
    <section id="anatomy" className="py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            <span>{lang === 'vi' ? 'Đột Phá Vật Liệu Khoáng' : 'Mineral Innovation'}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'vi' ? 'Tiêu Chuẩn Kỹ Thuật TDS' : 'Technical Data Sheet'}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            {lang === 'vi'
              ? 'Giải Phẫu Cấu Tạo 5 Lớp & Cốt Lõi MgO'
              : '5-Layer Anatomy & MgO Core Engineering'}
          </h2>
          <p className="text-base md:text-lg text-stone-300 font-light leading-relaxed">
            {lang === 'vi'
              ? 'Sự kết hợp hoàn hảo giữa khoáng tự nhiên Magnesium Oxide (MgO), sợi gỗ gia cường và hệ khóa hèm Novaloc phủ sáp 4 cạnh, tạo nên vật liệu lát sàn bền vững trước mọi thử thách khí hậu nhiệt đới.'
              : 'The synergy of natural Magnesium Oxide mineral, toughening wood fibers, and patented Novaloc wax-sealed joints delivers unprecedented durability for demanding tropical environments.'}
          </p>
        </div>

        {/* 2-Column Split: Interactive Visual Explorer & Layer Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          {/* Left Column (7 cols): Cross-Section Macro Image with Interactive Hotspots */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-stone-900/60 border border-stone-800 rounded-lg p-6 overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                  {lang === 'vi' ? 'Mặt Cắt Kỹ Thuật Thực Tế' : 'Engineering Cross-Section Macro'}
                </span>
                <span className="text-xs font-mono text-amber-400">
                  TDS: 1.400 ± 50 kg/m³
                </span>
              </div>

              {/* Macro Board Image */}
              <div className="relative rounded-lg overflow-hidden border border-stone-800 bg-stone-950 mb-6 group">
                <img
                  src="/src/assets/images/noomig_mgo_core_anatomy_1794451545217.jpg"
                  alt="NOOMIG MgO Mineral Board Cross-section Macro"
                  className="w-full h-72 md:h-84 object-cover object-center filter contrast-105 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Interactive Hotspot Pills positioned over layers */}
                <div className="absolute inset-0 bg-stone-950/20 pointer-events-none" />

                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5">
                  {MGO_LAYERS.map((layer) => (
                    <button
                      key={layer.id}
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-all whitespace-nowrap shrink-0 pointer-events-auto ${
                        selectedLayerId === layer.id
                          ? 'bg-amber-400 text-stone-950 font-bold shadow-md'
                          : 'bg-stone-900/80 text-stone-300 hover:text-white border border-stone-700/80 backdrop-blur-sm'
                      }`}
                    >
                      {lang === 'vi' ? `Lớp ${layer.id}` : `Layer ${layer.id}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Composition Breakdown Strip (From TDS Data) */}
              <div className="bg-stone-950 border border-stone-800/90 rounded-lg p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-stone-200">
                    {lang === 'vi' ? 'Thành Phần Cốt Lõi Lõi Khoáng (% Khối Lượng)' : 'Core Formulation Breakdown (% by weight)'}
                  </h4>
                  <span className="text-[11px] text-amber-400 font-mono">
                    {lang === 'vi' ? 'Lõi Magie 55%' : '55% Active Mineral Core'}
                  </span>
                </div>

                {/* Progress bar visual */}
                <div className="w-full h-3 bg-stone-800 rounded-full overflow-hidden flex mb-3">
                  <div style={{ width: '45%' }} className="bg-amber-400 h-full" title="MgO ~45%" />
                  <div style={{ width: '35%' }} className="bg-stone-500 h-full" title="Sợi gỗ ~35%" />
                  <div style={{ width: '12%' }} className="bg-amber-600 h-full" title="Chất kết dính MgCl2 ~12%" />
                  <div style={{ width: '8%' }} className="bg-stone-700 h-full" title="Độ ẩm ~8%" />
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 shrink-0" />
                    <span className="text-stone-300">MgO (~45%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-stone-500 shrink-0" />
                    <span className="text-stone-300">{lang === 'vi' ? 'Sợi gỗ (~35%)' : 'Wood fiber (~35%)'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-600 shrink-0" />
                    <span className="text-stone-300">MgCl₂ (~12%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-stone-700 shrink-0" />
                    <span className="text-stone-300">{lang === 'vi' ? 'Độ ẩm (~8%)' : 'Moisture (~8%)'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-stone-800/60 flex items-center justify-between text-xs text-stone-400">
              <span>{lang === 'vi' ? 'Không chứa chất hóa dẻo hay PVC' : '100% Plasticizer & PVC-Free'}</span>
              <span>{lang === 'vi' ? 'Bảo vệ mối ghép bằng Sáp 4 cạnh' : '4-Side Wax Moisture Guard'}</span>
            </div>
          </div>

          {/* Right Column (5 cols): Layer Selector & Deep Dive Detail */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {MGO_LAYERS.map((layer) => {
              const isSelected = selectedLayerId === layer.id;
              return (
                <div
                  key={layer.id}
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`cursor-pointer p-4 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-stone-900 border-amber-400/80 shadow-md ring-1 ring-amber-400/30'
                      : 'bg-stone-950/60 border-stone-800/80 hover:border-stone-700 hover:bg-stone-900/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-mono font-bold w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-amber-400 text-stone-950'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        0{layer.id}
                      </span>
                      <h4
                        className={`text-sm font-bold ${
                          isSelected ? 'text-amber-400' : 'text-stone-200'
                        }`}
                      >
                        {lang === 'vi' ? layer.nameVi : layer.nameEn}
                      </h4>
                    </div>
                    <span className="text-xs font-mono text-stone-400 whitespace-nowrap shrink-0">
                      {layer.thickness}
                    </span>
                  </div>

                  <p className="text-xs text-stone-400 font-mono mb-2">
                    {layer.spec}
                  </p>

                  {isSelected && (
                    <div className="pt-2 border-t border-stone-800 mt-2 text-xs text-stone-300 leading-relaxed animate-fadeIn">
                      {lang === 'vi' ? layer.descVi : layer.descEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Core Scientific Value Propositions Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-stone-800">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded bg-amber-400/10 text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">
                {lang === 'vi' ? 'Tăng Dẻo Dai, Không Giòn Gãy' : 'Flexible Toughness'}
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                {lang === 'vi'
                  ? '35% sợi gỗ hữu cơ liên kết chéo với mạng lưới khoáng vô cơ MgO giúp sàn triệt tiêu độ giòn, chịu va đập và bắt vít chắc chắn (43.4 N/mm²).'
                  : '35% natural wood fibers reinforce the inorganic MgO matrix, eliminating brittleness and delivering superior screw holding (43.4 N/mm²).'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="p-2 rounded bg-amber-400/10 text-amber-400 shrink-0">
              <Flame className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">
                {lang === 'vi' ? 'Chống Cháy Lan Đạt Chuẩn Class A' : 'ASTM Class A Fireproof'}
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                {lang === 'vi'
                  ? 'Gốc khoáng Magnesium Oxide tự nhiên không bắt lửa (chỉ số lan truyền lửa FSI 0), không sinh khí độc khi gặp nhiệt độ cao, an toàn PCCC tuyệt đối.'
                  : 'Natural MgO mineral is inherently non-combustible (FSI 0), releasing zero toxic halogens during thermal exposure.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="p-2 rounded bg-amber-400/10 text-amber-400 shrink-0">
              <Droplets className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">
                {lang === 'vi' ? 'Kháng Nồm Ẩm & Chống Mối Tuyệt Đối' : 'Termite & Moisture Immune'}
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                {lang === 'vi'
                  ? 'Cấu trúc vô cơ hoàn toàn không phải nguồn thức ăn của mối mọt, trương nở nước chỉ 1.8%, không phồng rộp khi thời tiết nồm ẩm.'
                  : 'Inorganic formulation offers zero nutrition for termites, with swelling under 1.8% to resist wet seasons effortlessly.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
