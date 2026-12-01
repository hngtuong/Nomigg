import React from 'react';
import { Language } from '../data/brandContent';
import { Compass, Leaf, HeartHandshake, Eye, Sparkles } from 'lucide-react';

interface StorySectionProps {
  lang: Language;
}

export const StorySection: React.FC<StorySectionProps> = ({ lang }) => {
  return (
    <section id="story" className="py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            <span>{lang === 'vi' ? 'Sống Trọn Ý Tưởng' : 'Live Your Ideas'}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'vi' ? 'Triết Lý Thương Hiệu' : 'Brand Philosophy'}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            {lang === 'vi' ? 'Câu Chuyện Của Chúng Tôi' : 'Our Story'}
          </h2>
          <p className="text-lg md:text-xl text-stone-300 font-light leading-relaxed">
            {lang === 'vi'
              ? 'Mọi không gian đều bắt đầu từ một ý tưởng: một hiệu ứng bề mặt cuốn hút, một chi tiết tạo nên nét cá tính, hay đơn giản là một căn phòng mang lại cảm giác dễ chịu hơn.'
              : 'Every space begins with an idea: a texture that draws you in, a detail that adds character, or simply a room that feels more comfortable.'}
          </p>
        </div>

        {/* Narrative Split: 2 Architectural Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          <div className="space-y-6 text-stone-300 text-base leading-relaxed">
            <p className="text-lg font-medium text-stone-100">
              {lang === 'vi'
                ? 'Tại NOOMIG, thông điệp "Sống Trọn Ý Tưởng" (Live Your Ideas) chính là sứ mệnh của chúng tôi: giúp biến những cảm hứng đó thành không gian sống mà bạn có thể tận hưởng mỗi ngày.'
                : 'At NOOMIG, Live Your Ideas expresses our purpose: to help turn that inspiration into spaces you can enjoy every day.'}
            </p>
            <p>
              {lang === 'vi'
                ? 'Các sản phẩm của chúng tôi là sự giao thoa giữa tư duy thiết kế tinh tế và việc lựa chọn vật liệu mang tính ứng dụng cao. Mỗi bộ sưu tập đều mang đến một cách tiếp cận khác nhau để kiến tạo không gian.'
                : 'Our wall panels and flooring bring together expressive design and practical material choices. From decorative finishes to sound-absorbing surfaces, each collection offers a different way to shape a space.'}
            </p>
            <p>
              {lang === 'vi'
                ? 'Chúng tôi tin rằng thiết kế chỉn chu kết hợp với quy trình thi công dễ dàng hơn sẽ giúp các ý tưởng nhanh chóng thành hình, tạo nên những nơi chốn phản ánh đúng lối sống và cách làm việc của mỗi người.'
                : 'We believe thoughtful design and easier installation can help ideas take form, creating places that reflect how people live and work.'}
            </p>
          </div>

          {/* Strategic Category Creator Box */}
          <div className="bg-stone-950/60 border border-stone-800 p-8 rounded-lg relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2.5 rounded-md bg-amber-400/10 text-amber-400">
                <Compass className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                  {lang === 'vi' ? 'Vị Thế Chiến Lược' : 'Strategic Position'}
                </p>
                <h3 className="text-lg font-bold text-white">
                  Category Creator
                </h3>
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed mb-6">
              {lang === 'vi'
                ? 'Không cạnh tranh về giá trong phân khúc sàn gỗ công nghiệp hay sàn nhựa bão hòa, NOOMIG định vị là thương hiệu khai sinh và định nghĩa ngành hàng Sàn Khoáng MgO tại Việt Nam — mở ra thế hệ vật liệu lai khoáng vô cơ hoàn toàn mới cho kiến trúc đương đại.'
                : 'Rather than competing on price in saturated laminate or vinyl markets, NOOMIG establishes and defines the MgO Mineral Flooring category in Vietnam — introducing an entirely new generation of inorganic mineral surfaces.'}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-800 text-xs">
              <div>
                <span className="text-stone-400 block mb-1">
                  {lang === 'vi' ? 'Khác biệt vật liệu' : 'Core Difference'}
                </span>
                <span className="text-white font-medium">
                  {lang === 'vi' ? 'Cốt khoáng MgO vô cơ' : 'Inorganic MgO Core'}
                </span>
              </div>
              <div>
                <span className="text-stone-400 block mb-1">
                  {lang === 'vi' ? 'Thích ứng thời tiết' : 'Climate Adaptation'}
                </span>
                <span className="text-white font-medium">
                  {lang === 'vi' ? 'Kháng nồm, không co ngót' : 'Anti-damp, Zero warping'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment, Philosophy & People Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Commitments */}
          <div className="bg-stone-950/40 border border-stone-800/80 p-8 rounded-lg flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-md bg-stone-800 flex items-center justify-center text-amber-400 mb-6">
                <Leaf className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                {lang === 'vi' ? 'Cam Kết Của Chúng Tôi' : 'Our Commitment'}
              </p>
              <h3 className="text-xl font-bold text-white mb-4">
                {lang === 'vi' ? 'Vật Liệu Tinh Tế & An Toàn' : 'Thoughtful Material Choices'}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {lang === 'vi'
                  ? 'Chúng tôi tôn vinh những vật liệu mang lại giá trị và mục đích rõ ràng. Các lựa chọn phát thải thấp (chuẩn ENF), cốt liệu khoáng thiên nhiên và giải pháp vô cơ không chứa nhựa phản ánh định hướng hướng tới không gian nội thất chỉn chu và trải nghiệm sống tốt hơn.'
                  : 'We value materials that serve a clear purpose. Low-emission options (ENF grade), natural mineral cores and plastic-free inorganic choices reflect our focus on more considered interiors.'}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-stone-800/60 text-xs text-stone-500">
              {lang === 'vi' ? 'Thiết kế cho mục đích hàng ngày' : 'Design with everyday purpose'}
            </div>
          </div>

          {/* Card 2: Vision & Mission */}
          <div className="bg-stone-950/40 border border-stone-800/80 p-8 rounded-lg flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-md bg-stone-800 flex items-center justify-center text-amber-400 mb-6">
                <Eye className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                {lang === 'vi' ? 'Tầm Nhìn & Sứ Mệnh' : 'Vision & Mission'}
              </p>
              <h3 className="text-xl font-bold text-white mb-4">
                {lang === 'vi' ? 'Khơi Nguồn Cảm Hứng Không Gian' : 'Inspiring Distinctive Spaces'}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed mb-4">
                <strong className="text-stone-200">
                  {lang === 'vi' ? 'Tầm nhìn: ' : 'Vision: '}
                </strong>
                {lang === 'vi'
                  ? 'Trở thành nguồn cảm hứng cho những không gian nơi các ý tưởng cá nhân được hiện thực hóa và các thiết kế chỉn chu nâng tầm chất lượng cuộc sống mỗi ngày.'
                  : 'To inspire spaces where individual ideas take shape and thoughtful design enriches everyday living.'}
              </p>
              <p className="text-sm text-stone-400 leading-relaxed">
                <strong className="text-stone-200">
                  {lang === 'vi' ? 'Sứ mệnh: ' : 'Mission: '}
                </strong>
                {lang === 'vi'
                  ? 'Cung cấp các giải pháp vật liệu kết hợp giữa sự đa dạng trong thiết kế và hiệu suất sử dụng thực tế, giúp việc biến ý tưởng thành hiện thực trở nên dễ dàng hơn.'
                  : 'To provide wall and flooring solutions combining design choice with practical performance, making it easier to bring ideas to life.'}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-stone-800/60 text-xs text-stone-500">
              {lang === 'vi' ? 'Lắp đặt nhanh gọn · Thẩm mỹ vượt trội' : 'Faster, simpler installation'}
            </div>
          </div>

          {/* Card 3: Our People */}
          <div className="bg-stone-950/40 border border-stone-800/80 p-8 rounded-lg flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-md bg-stone-800 flex items-center justify-center text-amber-400 mb-6">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                {lang === 'vi' ? 'Con Người NOOMIG' : 'Our People'}
              </p>
              <h3 className="text-xl font-bold text-white mb-4">
                {lang === 'vi' ? 'Đồng Hành Biến Ý Tưởng Thành Hiện Thực' : 'Together We Bring Ideas to Life'}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {lang === 'vi'
                  ? 'Tại NOOMIG, đội ngũ của chúng tôi chia sẻ chung một niềm đam mê với những thiết kế tinh tế và cuộc sống tốt đẹp hơn. Chúng tôi tin rằng dịch vụ tốt luôn bắt đầu từ việc lắng nghe: thấu hiểu tầm nhìn của bạn để tư vấn giải pháp vật liệu phù hợp nhất cho từng công trình.'
                  : 'At NOOMIG, our people share a passion for thoughtful design and better living. Good service begins with listening: understanding your vision helps us guide you towards solutions that blend visual character and function.'}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-stone-800/60 text-xs text-stone-500">
              {lang === 'vi' ? 'Tận tâm từ ý tưởng đến hoàn thiện' : 'From inspiration to finished space'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
