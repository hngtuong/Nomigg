import React, { useState } from 'react';
import { COMPARISON_DATA, Language } from '../data/brandContent';
import { Check, X, Minus, Sparkles, HelpCircle, ShieldAlert, Award } from 'lucide-react';

interface ComparisonMatrixSectionProps {
  lang: Language;
}

export const ComparisonMatrixSection: React.FC<ComparisonMatrixSectionProps> = ({ lang }) => {
  const [filterHighlightOnly, setFilterHighlightOnly] = useState(false);

  const displayData = filterHighlightOnly
    ? COMPARISON_DATA.filter((item) => item.highlight)
    : COMPARISON_DATA;

  return (
    <section id="comparison" className="py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
              <span>{lang === 'vi' ? 'Phân Tích So Sánh Vật Liệu' : 'Material Matrix Analysis'}</span>
              <span aria-hidden="true">·</span>
              <span>Category Creator</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {lang === 'vi'
                ? 'Tại Sao Nên Chọn Sàn Khoáng MgO NOOMIG?'
                : 'Why Choose NOOMIG MgO Over Alternatives?'}
            </h2>
            <p className="text-base text-stone-300 font-light leading-relaxed">
              {lang === 'vi'
                ? 'Bảng so sánh dựa trên báo cáo thử nghiệm thực tế từ phòng lab SGS và dữ liệu kỹ thuật tiêu chuẩn giữa 4 phân khúc sàn phổ biến tại thị trường Việt Nam.'
                : 'Scientific comparison based on real SGS laboratory certifications comparing NOOMIG MgO against laminate, SPC, and hardwood.'}
            </p>
          </div>

          {/* Toggle Highlight */}
          <div className="shrink-0">
            <button
              onClick={() => setFilterHighlightOnly(!filterHighlightOnly)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded border transition-colors whitespace-nowrap ${
                filterHighlightOnly
                  ? 'bg-amber-400 text-stone-950 border-amber-400'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              {lang === 'vi'
                ? filterHighlightOnly
                  ? 'Hiển Thị Toàn Bộ Tiêu Chí (8/8)'
                  : 'Chỉ Xem Tiêu Chí Đột Phá'
                : filterHighlightOnly
                ? 'Show All Criteria (8/8)'
                : 'Show Breakthrough Criteria Only'}
            </button>
          </div>
        </div>

        {/* Comparison Table Container */}
        <div className="overflow-x-auto rounded-lg border border-stone-800 bg-stone-950/70 shadow-xl">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-stone-800 bg-stone-950 text-xs uppercase tracking-wider font-semibold">
                <th className="py-5 px-6 text-stone-400 w-1/4">
                  {lang === 'vi' ? 'Tiêu Chí Đánh Giá' : 'Evaluation Criteria'}
                </th>
                <th className="py-5 px-6 text-amber-400 bg-amber-400/10 border-x border-amber-400/30 w-1/4">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-sm text-amber-300">NOOMIG MgO</span>
                  </div>
                  <span className="text-[10px] text-stone-400 font-normal block mt-0.5 normal-case">
                    {lang === 'vi' ? 'Thế hệ sàn khoáng mới' : 'Next-gen mineral floor'}
                  </span>
                </th>
                <th className="py-5 px-6 text-stone-300 w-1/6">
                  <span className="block font-medium">Sàn Gỗ HDF/MFB</span>
                  <span className="text-[10px] text-stone-500 font-normal normal-case">
                    {lang === 'vi' ? 'Gỗ công nghiệp ép' : 'Laminate flooring'}
                  </span>
                </th>
                <th className="py-5 px-6 text-stone-300 w-1/6">
                  <span className="block font-medium">Sàn Nhựa SPC</span>
                  <span className="text-[10px] text-stone-500 font-normal normal-case">
                    {lang === 'vi' ? 'Bột đá pha nhựa PVC' : 'Stone Plastic Composite'}
                  </span>
                </th>
                <th className="py-5 px-6 text-stone-300 w-1/6">
                  <span className="block font-medium">Sàn Gỗ Tự Nhiên</span>
                  <span className="text-[10px] text-stone-500 font-normal normal-case">
                    {lang === 'vi' ? 'Gỗ xẻ nguyên khối' : 'Solid Natural Hardwood'}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/80 text-xs">
              {displayData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`hover:bg-stone-900/40 transition-colors ${
                    row.highlight ? 'bg-stone-900/15' : ''
                  }`}
                >
                  {/* Criteria Name */}
                  <td className="py-4 px-6 font-semibold text-stone-200">
                    <div className="flex items-center gap-2">
                      {row.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      )}
                      <span>{lang === 'vi' ? row.criteriaVi : row.criteriaEn}</span>
                    </div>
                  </td>

                  {/* NOOMIG MgO Column (Marquee Highlight) */}
                  <td className="py-4 px-6 font-semibold text-amber-200 bg-amber-400/5 border-x border-amber-400/20">
                    {row.mgo}
                  </td>

                  {/* Laminate HDF */}
                  <td className="py-4 px-6 text-stone-400">
                    {row.hdf}
                  </td>

                  {/* SPC */}
                  <td className="py-4 px-6 text-stone-400">
                    {row.spc}
                  </td>

                  {/* Hardwood */}
                  <td className="py-4 px-6 text-stone-400">
                    {row.wood}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Transparent Communication Note from Product Strategy Doc */}
        <div className="mt-8 p-6 bg-stone-950/60 border border-stone-800/80 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded bg-stone-800 text-stone-300 shrink-0">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
            </span>
            <div className="space-y-1">
              <p className="font-semibold text-stone-200">
                {lang === 'vi'
                  ? 'Cam Kết Minh Bạch Về Thông Số Kỹ Thuật (SGS Standards)'
                  : 'Commitment to Scientific Honesty & Test Transparency'}
              </p>
              <p className="leading-relaxed">
                {lang === 'vi'
                  ? 'Theo kết quả thử nghiệm sốc nhiệt & ngâm nước sôi EN 438-2 từ SGS, NOOMIG đạt mức tối đa Rating 5 ("Không có thay đổi nhìn thấy được"). Chúng tôi tuyệt đối không sử dụng các tuyên bố phóng đại "chống nước 100%" sai bản chất vật lý, mà khẳng định khả năng kháng ẩm, chống nồm và ổn định kích thước vượt trội theo đúng tiêu chuẩn ISO 24336.'
                  : 'Per SGS EN 438-2 boiling water immersion tests, NOOMIG earns the highest Rating 5 ("No visible change"). We strictly avoid misleading "100% waterproof" claims, instead delivering verified moisture resistance (<1.8% swelling) and structural stability under tropical humidity.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
