import React, { useState } from 'react';
import { SGS_TEST_DATA, Language, SGSReport } from '../data/brandContent';
import { ShieldCheck, Award, ExternalLink } from 'lucide-react';

interface SgsVerificationSectionProps {
  lang: Language;
}

export const SgsVerificationSection: React.FC<SgsVerificationSectionProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'safety' | 'climate' | 'air'>('all');
  const [selectedReport, setSelectedReport] = useState<SGSReport | null>(null);

  const filteredReports = SGS_TEST_DATA.filter((report) => {
    if (activeFilter === 'safety') return report.id === 'sgs-01' || report.id === 'sgs-06';
    if (activeFilter === 'climate') return report.id === 'sgs-02' || report.id === 'sgs-05' || report.id === 'sgs-07';
    if (activeFilter === 'air') return report.id === 'sgs-03' || report.id === 'sgs-04';
    return true;
  });

  return (
    <section id="sgs" className="py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
              <span>{lang === 'vi' ? 'Hồ Sơ Năng Lực Kỹ Thuật' : 'Independent Laboratory Audits'}</span>
              <span aria-hidden="true">·</span>
              <span>11 Báo Cáo SGS Quốc Tế</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {lang === 'vi' ? 'Chứng Nhận & Thử Nghiệm SGS' : 'SGS Certified Test Results'}
            </h2>
            <p className="text-base text-stone-300 font-light leading-relaxed">
              {lang === 'vi'
                ? 'Không chỉ là những lời hứa quảng cáo, NOOMIG xây dựng niềm tin trên bộ dữ liệu kiểm định minh bạch từ tổ chức giám định độc lập hàng đầu thế giới SGS.'
                : 'Scientific proof over generic claims. Every performance claim is corroborated by accredited testing protocols from SGS.'}
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 p-1 bg-stone-900 border border-stone-800 rounded-lg shrink-0 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-amber-400 text-stone-950'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'Tất Cả (8 Hạng Mục)' : 'All Reports'}
            </button>
            <button
              onClick={() => setActiveFilter('safety')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'safety'
                  ? 'bg-amber-400 text-stone-950'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'PCCC & An Toàn' : 'Fire & RoHS'}
            </button>
            <button
              onClick={() => setActiveFilter('climate')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'climate'
                  ? 'bg-amber-400 text-stone-950'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'Khí Hậu & Nước' : 'Climate & Water'}
            </button>
            <button
              onClick={() => setActiveFilter('air')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'air'
                  ? 'bg-amber-400 text-stone-950'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {lang === 'vi' ? 'Khí Thải ENF & VOC' : 'Indoor Air Quality'}
            </button>
          </div>
        </div>

        {/* 4x2 Grid of SGS Test Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report)}
              className="cursor-pointer bg-stone-900/60 border border-stone-800 hover:border-amber-400/80 p-6 rounded-lg flex flex-col justify-between transition-all hover:bg-stone-900 group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                    {report.standard}
                  </span>
                  <Award className="w-4 h-4 text-stone-500 group-hover:text-amber-400 transition-colors" />
                </div>

                <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                  {lang === 'vi' ? report.itemVi : report.itemEn}
                </h3>

                <p className="text-xs font-semibold text-amber-300 font-mono mb-3">
                  {lang === 'vi' ? report.resultVi : report.resultEn}
                </p>

                <p className="text-xs text-stone-400 leading-relaxed">
                  {lang === 'vi' ? report.marketNoteVi : report.marketNoteEn}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400 group-hover:text-amber-400 transition-colors">
                <span>{lang === 'vi' ? 'Xem chi tiết báo cáo' : 'View report details'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive SGS Detail Modal */}
        {selectedReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
            <div className="bg-stone-900 border border-stone-700 max-w-lg w-full p-6 rounded-lg shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                    SGS AUDIT VERIFICATION
                  </span>
                </div>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="text-stone-400 hover:text-white text-sm p-1"
                >
                  ✕
                </button>
              </div>

              <h4 className="text-base font-bold text-white mb-2">
                {lang === 'vi' ? selectedReport.itemVi : selectedReport.itemEn}
              </h4>

              <div className="bg-stone-950 p-4 rounded border border-stone-800 space-y-2 text-xs font-mono mb-4">
                <div className="flex justify-between">
                  <span className="text-stone-400">{lang === 'vi' ? 'Tiêu chuẩn áp dụng:' : 'Standard:'}</span>
                  <span className="text-amber-400 font-bold">{selectedReport.standard}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">{lang === 'vi' ? 'Kết quả kiểm nghiệm:' : 'Laboratory Result:'}</span>
                  <span className="text-stone-100 font-bold">
                    {lang === 'vi' ? selectedReport.resultVi : selectedReport.resultEn}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">{lang === 'vi' ? 'Mức độ ưu tiên hồ sơ:' : 'Evidence Priority:'}</span>
                  <span className="text-stone-300">Grade {selectedReport.priority}/5</span>
                </div>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed mb-6">
                {lang === 'vi' ? selectedReport.marketNoteVi : selectedReport.marketNoteEn}
              </p>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 text-xs font-medium text-stone-300 hover:text-white border border-stone-700 rounded"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
                <button
                  onClick={() => {
                    alert(lang === 'vi' ? 'Tải bản sao báo cáo SGS thành công.' : 'Downloaded SGS Report Copy.');
                    setSelectedReport(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded"
                >
                  {lang === 'vi' ? 'Tải Chứng Thư' : 'Download Cert'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
