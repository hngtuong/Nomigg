import React from 'react';
import { Language } from '../data/brandContent';
import { ArrowUp, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-widest text-white uppercase">
                NOOMIG
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            </div>

            <p className="text-xs uppercase font-semibold tracking-widest text-amber-400">
              LIVE YOUR IDEAS · SỐNG TRỌN Ý TƯỞNG
            </p>

            <p className="text-stone-400 leading-relaxed max-w-sm">
              {lang === 'vi'
                ? 'Thương hiệu tiên phong khai sinh ngành hàng Sàn Khoáng MgO tại Việt Nam. Kết hợp công nghệ khoáng vô cơ tự nhiên với thiết kế duy mỹ, kiến tạo không gian sống an toàn và bền bỉ thích ứng với khí hậu nhiệt đới.'
                : 'Pioneering category creator of MgO Mineral Flooring in Vietnam. Fusing natural inorganic minerals with expressive architectural design for resilient, healthy living spaces.'}
            </p>

            <div className="pt-2 flex items-center gap-3 text-stone-500 font-mono text-[11px]">
              <span>ASTM E84 Class A</span>
              <span>·</span>
              <span>ENF Emission</span>
              <span>·</span>
              <span>ISO 24336 &lt;1.8%</span>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {lang === 'vi' ? 'Sản Phẩm Lát Sàn' : 'Flooring Range'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  Moven 10mm (Bản thẳng)
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  Megallan 12mm (Xương cá)
                </a>
              </li>
              <li>
                <a href="#anatomy" className="hover:text-amber-400 transition-colors">
                  Cốt lõi khoáng MgO 55%
                </a>
              </li>
              <li>
                <a href="#anatomy" className="hover:text-amber-400 transition-colors">
                  Hèm khóa Novaloc & Sáp 4 cạnh
                </a>
              </li>
              <li>
                <a href="#anatomy" className="hover:text-amber-400 transition-colors">
                  Lớp đệm tiêu âm IXPE 2mm
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Wall Panels & Tech */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {lang === 'vi' ? 'Hệ Tấm Ốp & Kỹ Thuật' : 'Panels & Technical'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  Fluted Wall Panel (Lam sóng)
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  Softstone Wall Panel (Đá mềm)
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  Acoustic Wall Panel (Tiêu âm)
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">
                  EcoSilica Wall Panel (Đá vô cơ)
                </a>
              </li>
              <li>
                <a href="#sgs" className="hover:text-amber-400 transition-colors">
                  11 Báo cáo thử nghiệm SGS
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Showrooms */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {lang === 'vi' ? 'Liên Hệ & Trải Nghiệm' : 'Contact & Centers'}
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Hotline: 1900 6886 / 0908 889 999</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>info@noomig.vn</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>KĐT Sala, TP. Thủ Đức, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>KĐT Starlake Tây Hồ Tây, Hà Nội</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <div>
            © {new Date().getFullYear()} NOOMIG Vietnam. All rights reserved.
            <span className="mx-2">·</span>
            <span>Live Your Ideas</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#story" className="hover:text-stone-300 transition-colors">
              {lang === 'vi' ? 'Về NOOMIG' : 'About'}
            </a>
            <a href="#sgs" className="hover:text-stone-300 transition-colors">
              {lang === 'vi' ? 'Tiêu Chuẩn Kỹ Thuật' : 'Compliance'}
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-white transition-colors text-amber-400 font-semibold"
            >
              <span>{lang === 'vi' ? 'Lên đầu trang' : 'Back to top'}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
