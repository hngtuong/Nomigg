import React, { useState } from 'react';
import { Language } from '../data/brandContent';
import { Sliders, Sun, Sunset, Moon, Calculator, Box, Check, ArrowRight } from 'lucide-react';

interface RoomVisualizerProps {
  lang: Language;
  onRequestSample: (sampleDetails?: string) => void;
}

const WOOD_TONES = [
  {
    id: 'nordic-oak',
    nameVi: 'Sồi Bắc Âu (Nordic Natural Oak)',
    nameEn: 'Nordic Natural Oak',
    hex: '#c9a87c',
    bgClass: 'from-[#c9a87c]/40 via-[#b39164]/30 to-[#8c6d46]/50',
    woodgrainCSS: 'linear-gradient(45deg, #c9a87c 25%, #bf9e72 25%, #bf9e72 50%, #c9a87c 50%, #c9a87c 75%, #bf9e72 75%)',
    toneDescVi: 'Tông sáng tự nhiên, ấm cúng và thoáng đãng',
    toneDescEn: 'Warm natural oak, enhances natural illumination'
  },
  {
    id: 'smoked-walnut',
    nameVi: 'Óc Chó Trầm (Heritage Walnut)',
    nameEn: 'Heritage Walnut',
    hex: '#5a3d28',
    bgClass: 'from-[#5a3d28]/60 via-[#452e1e]/50 to-[#2c1c11]/70',
    woodgrainCSS: 'linear-gradient(45deg, #5a3d28 25%, #4a3220 25%, #4a3220 50%, #5a3d28 50%, #5a3d28 75%, #4a3220 75%)',
    toneDescVi: 'Trầm ấm, quyền quý cho không gian sang trọng',
    toneDescEn: 'Deep architectural brown, aristocratic dignity'
  },
  {
    id: 'ash-gray',
    nameVi: 'Sồi Tro Mờ (Smoked Ash Gray)',
    nameEn: 'Smoked Ash Gray',
    hex: '#7e7975',
    bgClass: 'from-[#7e7975]/50 via-[#68635f]/40 to-[#4c4845]/60',
    woodgrainCSS: 'linear-gradient(45deg, #7e7975 25%, #6f6a66 25%, #6f6a66 50%, #7e7975 50%, #7e7975 75%, #6f6a66 75%)',
    toneDescVi: 'Hiện đại, tối giản Scandinavian & Wabi-Sabi',
    toneDescEn: 'Contemporary muted ash, subtle serenity'
  },
  {
    id: 'golden-teak',
    nameVi: 'Gỗ Teak Ánh Kim (Royal Teak)',
    nameEn: 'Royal Golden Teak',
    hex: '#b38243',
    bgClass: 'from-[#b38243]/50 via-[#9c6f37]/40 to-[#785325]/60',
    woodgrainCSS: 'linear-gradient(45deg, #b38243 25%, #a6763b 25%, #a6763b 50%, #b38243 50%, #b38243 75%, #a6763b 75%)',
    toneDescVi: 'Vàng mật ong ấm nồng, giàu sức sống',
    toneDescEn: 'Honey teak reflections, rich organic vibrancy'
  }
];

export const RoomVisualizer: React.FC<RoomVisualizerProps> = ({
  lang,
  onRequestSample
}) => {
  const [pattern, setPattern] = useState<'straight' | 'herringbone'>('straight');
  const [selectedTone, setSelectedTone] = useState(WOOD_TONES[0]);
  const [lighting, setLighting] = useState<'morning' | 'sunset' | 'night'>('morning');
  const [areaSquareMeters, setAreaSquareMeters] = useState<number>(45);

  // Calculations based on dimensions from PDF
  // Moven 10mm: 1215 x 145 = 0.176 m2/plank. 8 planks/box = 1.409 m2/box.
  // Megallan 12mm: 600 x 129 = 0.0774 m2/plank. 16 planks/box = 1.238 m2/box.
  const isStraight = pattern === 'straight';
  const boxCoverage = isStraight ? 1.41 : 1.24;
  const wastage = isStraight ? 1.07 : 1.12; // 7% wastage for straight, 12% for herringbone
  const effectiveArea = areaSquareMeters * wastage;
  const boxesNeeded = Math.ceil(effectiveArea / boxCoverage);
  const totalWeightKg = Math.round(areaSquareMeters * (isStraight ? 11.2 : 13.8));

  return (
    <section id="visualizer" className="py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            <span>{lang === 'vi' ? 'Công Cụ Trải Nghiệm Thị Giác' : 'Tactile Studio Preview'}</span>
            <span aria-hidden="true">·</span>
            <span>LIVE YOUR IDEAS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            {lang === 'vi' ? 'Phối Cảnh Không Gian & Dự Toán' : 'Spatial Simulator & Material Estimator'}
          </h2>
          <p className="text-base md:text-lg text-stone-300 font-light leading-relaxed">
            {lang === 'vi'
              ? 'Tự do thử nghiệm nhịp điệu sàn ván thẳng Moven 10mm hoặc nghệ thuật xương cá Megallan 12mm dưới nhiều điều kiện ánh sáng tự nhiên, cùng công cụ tính toán số lượng hộp sàn chính xác cho dự án của bạn.'
              : 'Interactively visualize straight Moven planks vs Megallan chevron arrangements across shifting daylight atmospheres, paired with real box requirement calculations.'}
          </p>
        </div>

        {/* Studio Interactive Sandbox Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Visual Canvas (8 cols) */}
          <div className="lg:col-span-8 flex flex-col bg-stone-900 border border-stone-800 rounded-lg overflow-hidden shadow-2xl">
            {/* Top Canvas Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b border-stone-800 bg-stone-950/80 backdrop-blur-md">
              {/* Pattern Selector */}
              <div className="flex items-center gap-1 p-1 bg-stone-900 border border-stone-800 rounded-md">
                <button
                  onClick={() => setPattern('straight')}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap ${
                    pattern === 'straight'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {lang === 'vi' ? 'Moven (Bản Thẳng)' : 'Moven Straight Plank'}
                </button>
                <button
                  onClick={() => setPattern('herringbone')}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap ${
                    pattern === 'herringbone'
                      ? 'bg-amber-400 text-stone-950'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {lang === 'vi' ? 'Megallan (Xương Cá)' : 'Megallan Chevron'}
                </button>
              </div>

              {/* Lighting Conditions */}
              <div className="flex items-center gap-1 text-xs">
                <span className="text-stone-500 mr-2 text-[11px] uppercase tracking-wider hidden sm:inline">
                  {lang === 'vi' ? 'Ánh sáng:' : 'Lighting:'}
                </span>
                <button
                  onClick={() => setLighting('morning')}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors ${
                    lighting === 'morning'
                      ? 'bg-stone-800 text-amber-300 font-medium'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title="Morning Natural Light"
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span className="text-[11px]">{lang === 'vi' ? 'Sáng mai' : 'Daylight'}</span>
                </button>
                <button
                  onClick={() => setLighting('sunset')}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors ${
                    lighting === 'sunset'
                      ? 'bg-stone-800 text-amber-400 font-medium'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title="Warm Sunset"
                >
                  <Sunset className="w-3.5 h-3.5" />
                  <span className="text-[11px]">{lang === 'vi' ? 'Hoàng hôn' : 'Sunset'}</span>
                </button>
                <button
                  onClick={() => setLighting('night')}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors ${
                    lighting === 'night'
                      ? 'bg-stone-800 text-indigo-300 font-medium'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title="Gallery Spotlight"
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span className="text-[11px]">{lang === 'vi' ? 'Đèn ấm' : 'Atmosphere'}</span>
                </button>
              </div>
            </div>

            {/* Room Simulation Canvas */}
            <div className="relative aspect-[16/10] overflow-hidden bg-stone-950 flex flex-col justify-end">
              {/* Architectural Living Room Background Layer */}
              <img
                src={
                  pattern === 'straight'
                    ? '/src/assets/images/noomig_hero_architecture_1794451542800.jpg'
                    : '/src/assets/images/noomig_megallan_chevron_1794451543540.jpg'
                }
                alt="Room Perspective"
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  lighting === 'morning'
                    ? 'brightness-100 contrast-100'
                    : lighting === 'sunset'
                    ? 'brightness-95 contrast-110 sepia-[0.25]'
                    : 'brightness-75 contrast-125'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* Tint overlay reflecting selected wood tone and lighting */}
              <div
                className={`absolute inset-0 pointer-events-none transition-all duration-700 bg-gradient-to-t ${selectedTone.bgClass}`}
                style={{ mixBlendMode: 'overlay', opacity: 0.35 }}
              />

              {/* Ambient lighting bloom */}
              {lighting === 'sunset' && (
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-600/20 via-orange-500/10 to-transparent pointer-events-none" />
              )}
              {lighting === 'night' && (
                <div className="absolute inset-0 bg-stone-950/40 pointer-events-none" />
              )}

              {/* Canvas Watermark Overlay */}
              <div className="absolute bottom-4 left-4 z-10 bg-stone-950/85 backdrop-blur-md px-4 py-2 rounded border border-stone-800 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="font-semibold text-white">
                    {pattern === 'straight' ? 'Moven 10mm' : 'Megallan 12mm'}
                  </span>
                  <span className="text-stone-500">·</span>
                  <span className="text-stone-300">
                    {lang === 'vi' ? selectedTone.nameVi : selectedTone.nameEn}
                  </span>
                </div>
              </div>

              <div className="absolute top-4 right-4 z-10 bg-stone-950/85 backdrop-blur-md px-3 py-1 rounded border border-stone-800 text-[11px] font-mono text-stone-300">
                {pattern === 'straight' ? '1215 × 145 × 10 mm' : '600 × 129 × 12 mm'}
              </div>
            </div>

            {/* Swatch Selector Strip */}
            <div className="p-6 bg-stone-900/90 border-t border-stone-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">
                {lang === 'vi' ? 'Chọn Tông Màu Gỗ Khoáng:' : 'Select Mineral Woodgrain Tone:'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {WOOD_TONES.map((tone) => {
                  const isSelected = selectedTone.id === tone.id;
                  return (
                    <button
                      key={tone.id}
                      onClick={() => setSelectedTone(tone)}
                      className={`text-left p-3 rounded border transition-all ${
                        isSelected
                          ? 'bg-stone-950 border-amber-400 ring-1 ring-amber-400/40'
                          : 'bg-stone-950/50 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="w-4 h-4 rounded-full border border-stone-600 shrink-0"
                          style={{ backgroundColor: tone.hex }}
                        />
                        <span className="text-xs font-bold text-stone-200 truncate">
                          {tone.id.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 leading-tight">
                        {lang === 'vi' ? tone.toneDescVi : tone.toneDescEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Calculator Sidebar (4 cols) */}
          <div className="lg:col-span-4 bg-stone-900/80 border border-stone-800 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
                <Calculator className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Bóc Tách Khối Lượng Sàn' : 'Floor Quantity Calculator'}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {lang === 'vi' ? 'Dự Toán Vật Tư Nhanh' : 'Quick Project Estimator'}
              </h3>

              {/* Slider for Floor Area */}
              <div className="mb-6 bg-stone-950 p-4 rounded border border-stone-800">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-stone-400">
                    {lang === 'vi' ? 'Diện tích mặt sàn:' : 'Net floor area:'}
                  </span>
                  <span className="text-lg font-bold text-amber-400 font-mono tabular-nums">
                    {areaSquareMeters} m²
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={areaSquareMeters}
                  onChange={(e) => setAreaSquareMeters(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-stone-800 h-2 rounded cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-stone-500 mt-1 font-mono">
                  <span>10 m²</span>
                  <span>120 m²</span>
                  <span>250 m²</span>
                </div>
              </div>

              {/* Output Metric Cards */}
              <div className="space-y-3 mb-6 text-xs font-mono">
                <div className="flex justify-between p-3 bg-stone-950/70 rounded border border-stone-800/80">
                  <span className="text-stone-400">
                    {lang === 'vi' ? 'Hao hụt thi công đề xuất' : 'Recommended wastage allowance'}
                  </span>
                  <span className="text-stone-200">
                    {isStraight ? '+7% (Bản thẳng)' : '+12% (Xương cá)'}
                  </span>
                </div>

                <div className="flex justify-between p-3 bg-stone-950/70 rounded border border-stone-800/80">
                  <span className="text-stone-400">
                    {lang === 'vi' ? 'Định mức đóng gói' : 'Box packaging'}
                  </span>
                  <span className="text-stone-200">
                    {boxCoverage} m² / {lang === 'vi' ? 'hộp' : 'box'}
                  </span>
                </div>

                <div className="flex justify-between p-3 bg-amber-400/10 rounded border border-amber-400/30 text-stone-100">
                  <span className="font-semibold text-amber-400">
                    {lang === 'vi' ? 'Số hộp cần đặt:' : 'Required boxes:'}
                  </span>
                  <span className="text-base font-bold text-amber-400 font-mono">
                    {boxesNeeded} {lang === 'vi' ? 'Hộp' : 'Boxes'} (~{(boxesNeeded * boxCoverage).toFixed(1)} m²)
                  </span>
                </div>

                <div className="flex justify-between p-3 bg-stone-950/70 rounded border border-stone-800/80">
                  <span className="text-stone-400">
                    {lang === 'vi' ? 'Khối lượng sàn ước tính' : 'Estimated net weight'}
                  </span>
                  <span className="text-stone-300">
                    ~{totalWeightKg} kg ({lang === 'vi' ? 'Cốt khoáng 1.400kg/m³' : 'Dense MgO Core'})
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-stone-400 space-y-1.5 mb-6">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{lang === 'vi' ? 'Đã bao gồm đế cao su IXPE 2mm tích hợp' : 'Integrated 2mm IXPE foam included'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{lang === 'vi' ? 'Phủ sáp 4 cạnh chống nước mép hèm' : '4-Side paraffin wax seal pre-applied'}</span>
                </div>
              </div>
            </div>

            {/* Request Quote Button */}
            <button
              onClick={() =>
                onRequestSample(
                  `${pattern === 'straight' ? 'Moven 10mm' : 'Megallan 12mm'} - ${selectedTone.nameVi} (${areaSquareMeters}m²)`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded transition-all shadow-md"
            >
              <span>{lang === 'vi' ? 'Nhận Mẫu Thực Tế & Báo Giá' : 'Request Sample & Official Quote'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
