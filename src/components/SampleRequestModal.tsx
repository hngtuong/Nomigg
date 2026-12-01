import React, { useState } from 'react';
import { Language } from '../data/brandContent';
import { X, CheckCircle2, PackageCheck, Send, Sparkles } from 'lucide-react';

interface SampleRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialInterest?: string;
}

export const SampleRequestModal: React.FC<SampleRequestModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialInterest = ''
}) => {
  const [role, setRole] = useState<'homeowner' | 'architect' | 'dealer' | 'contractor'>('homeowner');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState(initialInterest ? `Quan tâm: ${initialInterest}` : '');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert(lang === 'vi' ? 'Vui lòng nhập Họ tên và Số điện thoại liên hệ.' : 'Please enter your Name and Phone Number.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-stone-900 border border-stone-700 max-w-xl w-full p-6 md:p-8 rounded-lg shadow-2xl relative my-8">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-1 text-stone-400 hover:text-white rounded transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Hộp Mẫu Vật Liệu Trực Quan' : 'Tactile Material Sample Box'}</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              {lang === 'vi'
                ? 'Đăng Ký Nhận Hộp Mẫu NOOMIG Experience Box'
                : 'Order Your NOOMIG Experience Box'}
            </h3>

            <p className="text-xs text-stone-300 leading-relaxed mb-6">
              {lang === 'vi'
                ? 'Hộp mẫu gồm thanh mẫu ván thật Moven 10mm & Megallan 12mm, mẫu lõi cắt lớp MgO, bảng màu EIR và hồ sơ chứng nhận SGS đầy đủ giao tận tay miễn phí.'
                : 'Includes real plank swatches of Moven & Megallan, raw MgO core cutouts, EIR swatches, and full SGS test documentation delivered to your door.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">
                  {lang === 'vi' ? 'Bạn Là (Đối tượng):' : 'I am a:'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'homeowner', labelVi: 'Gia chủ B2C', labelEn: 'Homeowner' },
                    { id: 'architect', labelVi: 'KTS / Thiết kế', labelEn: 'Architect' },
                    { id: 'dealer', labelVi: 'Đại lý / NPP', labelEn: 'Dealer / Shop' },
                    { id: 'contractor', labelVi: 'Nhà thầu / DA', labelEn: 'Contractor' }
                  ].map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      onClick={() => setRole(r.id as any)}
                      className={`py-2 px-2 text-xs font-medium rounded border transition-colors ${
                        role === r.id
                          ? 'bg-amber-400 text-stone-950 font-bold border-amber-400'
                          : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      {lang === 'vi' ? r.labelVi : r.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">
                    {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Nguyễn Văn A' : 'John Doe'}
                    className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">
                    {lang === 'vi' ? 'Số điện thoại *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0908 123 456"
                    className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Email & Delivery Address */}
              <div>
                <label className="block text-xs text-stone-300 mb-1">
                  {lang === 'vi' ? 'Email (để nhận TDS & file 3D)' : 'Email (to receive TDS & 3D Maps)'}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@example.com"
                  className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">
                  {lang === 'vi' ? 'Địa chỉ nhận hộp mẫu *' : 'Delivery Address *'}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'vi' ? 'Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành' : 'Street address, city'}
                  className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Note / Message */}
              <div>
                <label className="block text-xs text-stone-300 mb-1">
                  {lang === 'vi' ? 'Ghi chú thêm về dự án / dòng sản phẩm quan tâm' : 'Project details or specific collection interest'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'vi' ? 'Ví dụ: Cần mẫu Moven màu Sồi Bắc Âu cho căn hộ 90m2 tại Sala...' : 'e.g. Interested in Moven Natural Oak for a 90m2 flat...'}
                  className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded transition-all shadow-md disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting
                      ? lang === 'vi'
                        ? 'Đang Gửi Thông Tin...'
                        : 'Submitting...'
                      : lang === 'vi'
                      ? 'Xác Nhận Nhận Hộp Mẫu Miễn Phí'
                      : 'Confirm Free Sample Delivery'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-amber-400/20 text-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <PackageCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {lang === 'vi' ? 'Đăng Ký Thành Công!' : 'Sample Request Confirmed!'}
            </h3>
            <p className="text-xs text-stone-300 max-w-sm mx-auto mb-6 leading-relaxed">
              {lang === 'vi'
                ? `Cảm ơn anh/chị ${fullName}. Chuyên viên tư vấn NOOMIG sẽ liên hệ qua số ${phone} trong 30 phút để xác nhận địa chỉ và gửi Hộp Mẫu Experience Box đến tận nơi.`
                : `Thank you, ${fullName}. A NOOMIG material specialist will contact you via ${phone} within 30 minutes to confirm dispatch of your Experience Box.`}
            </p>

            <div className="bg-stone-950 p-4 rounded border border-stone-800 text-xs font-mono text-stone-400 mb-6 max-w-sm mx-auto text-left space-y-1">
              <div><strong className="text-stone-200">Mã đơn mẫu:</strong> NMG-BOX-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong className="text-stone-200">Trạng thái:</strong> Đang điều phối kho mẫu Sala</div>
              <div><strong className="text-stone-200">Hotline hỗ trợ:</strong> 1900 6886</div>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-950 bg-amber-400 hover:bg-amber-300 rounded transition-colors"
            >
              {lang === 'vi' ? 'Hoàn Tất' : 'Done'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
