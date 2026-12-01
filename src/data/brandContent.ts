export type Language = 'vi' | 'en';

export interface ProductItem {
  id: string;
  name: string;
  category: 'flooring' | 'wall-panel';
  taglineVi: string;
  taglineEn: string;
  dimension: string;
  thickness: string;
  core: string;
  underlayment: string;
  profile: string;
  bevel: string;
  surface: string;
  rating: string;
  image: string;
  descriptionVi: string;
  descriptionEn: string;
  idealForVi: string;
  idealForEn: string;
  colors: {
    id: string;
    nameVi: string;
    nameEn: string;
    hex: string;
    tone: string;
  }[];
}

export interface SGSReport {
  id: string;
  itemVi: string;
  itemEn: string;
  standard: string;
  resultVi: string;
  resultEn: string;
  marketNoteVi: string;
  marketNoteEn: string;
  priority: number;
}

export const HERO_BANNERS = [
  {
    id: 'banner-1',
    subtitleVi: 'Câu Chuyện Của Chúng Tôi',
    subtitleEn: 'Our Story',
    titleVi: 'Sống Trọn Ý Tưởng',
    titleEn: 'Live Your Ideas',
    leadVi: 'Mỗi bề mặt đều có thể thay đổi cách chúng ta cảm nhận một không gian. NOOMIG mang công nghệ sàn khoáng MgO tiên phong, giúp biến mọi cảm hứng thiết kế thành không gian sống bền bỉ theo thời gian.',
    leadEn: 'Every surface can change how we perceive a space. NOOMIG pioneers advanced MgO mineral flooring technology, turning your design inspiration into living spaces built to endure.',
    tagVi: 'Category Creator · Tiên Phong Sàn Khoáng',
    tagEn: 'Category Creator · Pioneering Mineral Flooring'
  },
  {
    id: 'banner-2',
    subtitleVi: 'Định Hình Ý Tưởng',
    subtitleEn: 'Ideas Take Shape',
    titleVi: 'Thiết Kế Gắn Liền Cuộc Sống Thường Nhật',
    titleEn: 'Design Connected With Everyday Life',
    leadVi: 'Sự giao thoa hoàn hảo giữa thẩm mỹ kiến trúc tinh tế và độ bền kỹ thuật vượt trội. Kháng ẩm nồm, chống cháy Class A và an toàn tuyệt đối với chuẩn phát thải ENF.',
    leadEn: 'The seamless harmony between refined architectural aesthetics and superior structural durability. Moisture-resistant, ASTM Class A fire-rated, and ENF safe.',
    tagVi: 'Kiến Trúc Tương Lai · Thích Ứng Khí Hậu',
    tagEn: 'Future Architecture · Climate Resilient'
  },
  {
    id: 'banner-3',
    subtitleVi: 'Không Gian Cho Cuộc Sống Tốt Đẹp Hơn',
    subtitleEn: 'Spaces For Better Living',
    titleVi: 'Vật Liệu Tinh Tế Cho Ứng Dụng Thực Tế',
    titleEn: 'Thoughtful Surfaces · Practical Possibilities',
    leadVi: 'Từ dòng bản thẳng Moven 10mm thanh lịch đến nghệ thuật xương cá Megallan 12mm đẳng cấp, cùng hệ tấm ốp khoáng đa năng kiến tạo không gian sống khác biệt.',
    leadEn: 'From elegant Moven 10mm straight planks to prestigious Megallan 12mm herringbone chevron and mineral wall panels, shaping distinctive interiors.',
    tagVi: 'Hệ Sinh Thái Bề Mặt Cao Cấp',
    tagEn: 'Premium Architectural Surface Ecosystem'
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'moven-10mm',
    name: 'Moven 10mm',
    category: 'flooring',
    taglineVi: 'Dòng Sàn Khoáng Bản Thẳng Chủ Lực',
    taglineEn: 'Signature Straight Mineral Plank',
    dimension: '1215 × 145 × 10 mm',
    thickness: '8.0 mm cốt khoáng + 2.0 mm xốp IXPE cao cấp',
    core: 'Khoáng MgO mật độ cao (1.400 ± 50 kg/m³)',
    underlayment: 'Lớp lót IXPE 2mm tiêu âm tích hợp sẵn',
    profile: 'Hèm khóa Novaloc Interlocking System',
    bevel: 'V-Groove Lacquer Bevel phủ sáp kháng ẩm 4 cạnh',
    surface: 'Vân gỗ nổi chân thực EIR (Embossed-in-Register)',
    rating: 'AC4 / Class 32 / ≥ 4.000 vòng (EN 13329)',
    image: '/src/assets/images/noomig_moven_plank_1794451543606.jpg',
    descriptionVi: 'Moven 10mm sở hữu tỉ lệ ván thẳng chuẩn mực 1215 × 145mm, mang lại cảm giác rộng rãi và chiều sâu khoáng đạt cho các không gian căn hộ cao cấp, nhà phố hiện đại và văn phòng sáng tạo.',
    descriptionEn: 'Moven 10mm features a proportioned 1215 × 145mm straight plank, delivering spatial balance and visual calm for luxury apartments, residences, and contemporary workplaces.',
    idealForVi: 'Nhà ở cao cấp, căn hộ hiện đại, văn phòng, không gian thương mại yêu cầu độ bền cao.',
    idealForEn: 'Luxury homes, modern apartments, studios, and high-traffic commercial spaces.',
    colors: [
      { id: 'm-01', nameVi: 'Sồi Bắc Âu Tự Nhiên', nameEn: 'Nordic Natural Oak', hex: '#d4b48c', tone: 'Sáng ấm' },
      { id: 'm-02', nameVi: 'Gỗ Sồi Cát Sa Mạc', nameEn: 'Desert Sand Oak', hex: '#c5a075', tone: 'Trung tính' },
      { id: 'm-03', nameVi: 'Óc Chó Trầm Tĩnh', nameEn: 'Heritage Walnut', hex: '#634731', tone: 'Trầm ấm' },
      { id: 'm-04', nameVi: 'Sồi Tro Mờ Khói', nameEn: 'Smoked Ash Gray', hex: '#8a857e', tone: 'Hiện đại' }
    ]
  },
  {
    id: 'megallan-12mm',
    name: 'Megallan 12mm',
    category: 'flooring',
    taglineVi: 'Dòng Thiết Kế Xương Cá Cao Cấp',
    taglineEn: 'Masterpiece Chevron / Herringbone Collection',
    dimension: '600 × 129 × 12 mm',
    thickness: '10.0 mm cốt khoáng + 2.0 mm xốp IXPE cao cấp',
    core: 'Khoáng MgO siêu đặc 1.400 kg/m³, độ ổn định tuyệt đối',
    underlayment: 'Lớp lót IXPE 2mm tiêu âm cách âm vượt trội',
    profile: 'Hèm khóa Novaloc chuyên dụng cho lắp đặt xương cá',
    bevel: 'V-Groove Lacquer Bevel phủ sáp 4 cạnh tinh xảo',
    surface: 'Vân gỗ EIR dập nổi theo thớ vân gỗ sồi cổ thụ',
    rating: 'AC4 / Class 32 / Tiêu chuẩn thương mại & dân dụng',
    image: '/src/assets/images/noomig_megallan_chevron_1794451543540.jpg',
    descriptionVi: 'Megallan 12mm là tuyên ngôn kiến trúc đỉnh cao dành cho các không gian đòi hỏi tính nghệ thuật và sự xa xỉ kín đáo. Kết cấu độ dày 12mm mang lại bước chân đầm chắc, triệt tiêu tiếng vang.',
    descriptionEn: 'Megallan 12mm is a supreme architectural statement for residences and boutique spaces demanding artistic distinction. 12mm heavy-gauge profile ensures solid step feel and acoustic absorption.',
    idealForVi: 'Biệt thự, penthouse, phòng khách lớn, sảnh đón khách sạn, không gian ưu tiên cách âm.',
    idealForEn: 'Villas, penthouses, luxury lounges, executive suites, and acoustic-first rooms.',
    colors: [
      { id: 'mg-01', nameVi: 'Gỗ Sồi Hoàng Gia', nameEn: 'Royal Golden Oak', hex: '#cda26f', tone: 'Vàng mật' },
      { id: 'mg-02', nameVi: 'Nâu Óc Chó Quý Tộc', nameEn: 'Estate Smoked Walnut', hex: '#523c2d', tone: 'Sang trọng' },
      { id: 'mg-03', nameVi: 'Gỗ Trắng Tối Giản', nameEn: 'Calm White Birch', hex: '#ddd2c4', tone: 'Thanh lịch' },
      { id: 'mg-04', nameVi: 'Xám Than Đậm Nét', nameEn: 'Charcoal Mineral Oak', hex: '#484646', tone: 'Cá tính' }
    ]
  }
];

export const WALL_PANEL_COLLECTIONS = [
  {
    id: 'fluted',
    nameVi: 'Fluted Wall Panel',
    nameEn: 'Fluted Wall Panel',
    subtitleVi: 'Tấm Ốp Lam Sóng',
    subtitleEn: 'Fluted Profile Surface',
    descVi: 'Tạo chiều sâu và nhịp điệu sống động cho không gian nội thất với các đường gân nổi sắc nét, mang cá tính riêng biệt cho mảng tường điểm nhấn.',
    descEn: 'Bring depth and rhythm to interiors with expressive profiles and textures, adding architectural character to accent surfaces.'
  },
  {
    id: 'softstone',
    nameVi: 'Softstone Wall Panel',
    nameEn: 'Softstone Wall Panel',
    subtitleVi: 'Tấm Ốp Đá Mềm',
    subtitleEn: 'Tactile Softstone Surface',
    descVi: 'Khám phá kết cấu phong phú, màu sắc khoáng tự nhiên và bề mặt đá mềm dẻo dai, kiến tạo các mảng tường kiến trúc giàu cảm xúc.',
    descEn: 'Explore rich textures, mineral tones and flexible forms that bring tactile stone character for inspired architectural spaces.'
  },
  {
    id: 'acoustic',
    nameVi: 'Acoustic Wall Panel',
    nameEn: 'Acoustic Wall Panel',
    subtitleVi: 'Tấm Ốp Tiêu Âm',
    subtitleEn: 'Acoustic Sound Absorption Panel',
    descVi: 'Kết hợp hài hòa giữa thẩm mỹ vân nổi và khả năng triệt tiêu âm vang, tạo nên không gian tĩnh tại, thoải mái cho phòng họp, phòng nghe nhạc và phòng khách.',
    descEn: 'Bring visual texture and acoustic comfort together, engineered to support sound absorption and serene interior environments.'
  },
  {
    id: 'ecosilica',
    nameVi: 'EcoSilica Wall Panel',
    nameEn: 'EcoSilica Wall Panel',
    subtitleVi: 'Tấm Ốp Đá Vô Cơ',
    subtitleEn: 'Inorganic EcoSilica Panel',
    descVi: 'Đột phá với cốt vô cơ không chứa nhựa, kết hợp ngôn ngữ thiết kế đương đại cùng độ bền vượt thời gian, chống ẩm mốc và chống cháy tối đa.',
    descEn: 'Discover wall surfaces that combine expressive design with the practical qualities of an inorganic core, completely plastic-free.'
  }
];

export const MGO_LAYERS = [
  {
    id: 1,
    nameVi: 'Lớp Phủ Bảo Vệ AC4 / Class 32',
    nameEn: 'AC4 Surface Wear Shield',
    thickness: '~0.5 mm',
    spec: '≥ 4.000 vòng mài mòn (EN 13329)',
    descVi: 'Lớp oxit nhôm vi thể trong suốt chống trầy xước, chịu va đập, tàn thuốc lá (Rating 5) và kháng bám bẩn tuyệt đối đối với hóa chất gia dụng.',
    descEn: 'Micro-crystalline aluminum oxide protective layer resistant to heavy abrasion, scuffs, cigarette burn (Rating 5), and everyday stains.'
  },
  {
    id: 2,
    nameVi: 'Màng Phim Vân Gỗ EIR Đa Chiều',
    nameEn: '3D EIR Embossed Woodgrain Film',
    thickness: '~0.2 mm',
    spec: 'Embossed-in-Register / Bền sáng Grey Scale ≥4',
    descVi: 'Công nghệ dập nổi đồng bộ theo thớ vân gỗ tự nhiên. Từng đường vân, mắt sồi đều lồi lõm chân thực khi chạm tay vào, không phai màu dưới ánh sáng tự nhiên.',
    descEn: 'Precision Embossed-in-Register printing matched to organic grain patterns. Realistic tactile warmth with superior UV light fastness.'
  },
  {
    id: 3,
    nameVi: 'Cốt Lõi Khoáng Vô Cơ MgO NOOMIG',
    nameEn: 'Engineered MgO Mineral Core (55% Active)',
    thickness: '8.0 mm (Moven) / 10.0 mm (Megallan)',
    spec: 'Tỷ trọng 1.400 ± 50 kg/m³ · Chống cháy Class A',
    descVi: 'Trái tim của Noomig: ~45% Magnesium Oxide (MgO), ~35% sợi gỗ gia cường độ dẻo dai, ~12% chất kết dính (MgCl₂ ~10.8%), 8% độ ẩm tự nhiên. Siêu cứng cáp, không cong vênh, không sợ mối mọt.',
    descEn: 'The core innovation: ~45% MgO mineral, ~35% toughening wood fibers, ~12% MgCl₂ binder, 8% equilibrium moisture. Ultra-rigid, non-combustible, zero termites.'
  },
  {
    id: 4,
    nameVi: 'Hèm Khóa Novaloc & Sáp Kháng Ẩm 4 Cạnh',
    nameEn: 'Novaloc System & 4-Side Wax Seal',
    thickness: 'Chính xác ±0.1mm',
    spec: 'Rãnh V-Groove Lacquer Bevel',
    descVi: 'Hệ hèm liên kết Novaloc bản quyền cho mối ghép khít chặt, thi công nhanh gọn không dùng keo độc hại. Phủ sáp 4 cạnh ngăn nước và hơi ẩm thẩm thấu qua đường hèm.',
    descEn: 'Patented Novaloc interlocking profile enables glue-free rapid installation. 4-edge wax impregnation protects joints from liquid ingress.'
  },
  {
    id: 5,
    nameVi: 'Lớp Lót Tiêu Âm IXPE Cao Cấp',
    nameEn: 'Integrated 2mm IXPE Acoustic Underlayment',
    thickness: '2.0 mm (-0.2mm)',
    spec: 'Kháng ẩm mốc, đàn hồi cao, giảm âm thanh bước chân',
    descVi: 'Lớp xốp IXPE mật độ cao gắn liền sẵn dưới đế sàn, giúp bù trừ vi sai mặt nền, giảm rung chấn, cách âm vượt trội và mang lại cảm giác êm ái dưới bàn chân.',
    descEn: 'Integrated closed-cell IXPE underlayment compensates for subfloor micro-variations, dampens impact noise, and delivers a plush walking feel.'
  }
];

export const COMPARISON_DATA = [
  {
    criteriaVi: 'Bản chất cốt liệu',
    criteriaEn: 'Core Material',
    mgo: 'Khoáng MgO + Sợi gỗ gia cường (Tỷ trọng 1.400 kg/m³)',
    hdf: 'Bột gỗ ép công nghiệp HDF/MFB (800-900 kg/m³)',
    spc: 'Bột đá pha nhựa PVC/nguyên sinh (2.000 kg/m³)',
    wood: 'Gỗ tự nhiên nguyên khối (600-900 kg/m³)',
    highlight: true
  },
  {
    criteriaVi: 'Kháng ẩm & Độ trương nở',
    criteriaEn: 'Moisture & Swelling',
    mgo: '< 1.8% thực tế theo ISO 24336 (Công bố ≤3%)',
    hdf: 'Trung bình - Kém (Dễ phồng rộp khi gặp nước/nồm)',
    spc: 'Kháng ẩm tốt nhờ gốc nhựa, nhưng dễ co nhiệt',
    wood: 'Kém (Dễ cong vênh, rạn nứt nếu ẩm bất thường)',
    highlight: true
  },
  {
    criteriaVi: 'Khả năng chịu lửa & PCCC',
    criteriaEn: 'Fire Resistance Rating',
    mgo: 'Class A (ASTM E84-2024: FSI 0, SDI 15) - Cao nhất',
    hdf: 'Dễ bắt lửa, thường không đạt Class A',
    spc: 'Chống cháy trung bình, sinh khói đen khi cháy',
    wood: 'Dễ cháy lan, không đạt chuẩn Class A',
    highlight: true
  },
  {
    criteriaVi: 'An toàn sức khỏe & Khí thải',
    criteriaEn: 'Formaldehyde & Health',
    mgo: 'Siêu sạch ENF (<0.025 mg/m³), VOC A+, RoHS 30 ND',
    hdf: 'Thường ở mức E1/E0 (chứa chất kết dính formaldehyde)',
    spc: 'Tùy nhà sản xuất, nguy cơ phụ gia hóa dẻo',
    wood: 'Tự nhiên, nhưng phụ thuộc lớp sơn PU xử lý',
    highlight: true
  },
  {
    criteriaVi: 'Chống mối mọt & Côn trùng',
    criteriaEn: 'Termite Resistance',
    mgo: 'Kháng mối mọt tuyệt đối (Bản chất khoáng vô cơ)',
    hdf: 'Dễ bị mối xâm thực nếu độ ẩm cao',
    spc: 'Kháng mối (nhựa tổng hợp)',
    wood: 'Rủi ro mối mọt cao nhất nếu không xử lý độc chất',
    highlight: false
  },
  {
    criteriaVi: 'Độ ổn định kích thước',
    criteriaEn: 'Dimensional Stability',
    mgo: 'Không biến đổi - Độ đo 0.52mm (GB/T 18102-2020)',
    hdf: 'Co ngót hở khe rõ rệt theo mùa hanh khô - nồm ẩm',
    spc: 'Dễ giãn nở, phồng rộp khi tiếp xúc nắng nóng gắt',
    wood: 'Rất nhạy cảm với thời tiết, co ngót theo mùa',
    highlight: true
  },
  {
    criteriaVi: 'Cảm giác chân & Thẩm mỹ',
    criteriaEn: 'Walking Touch & Aesthetics',
    mgo: 'Vân gỗ EIR chạm sần chân thực + Đế IXPE êm ấm',
    hdf: 'Vân in màng giấy thông thường, mặt cứng',
    spc: 'Cảm giác nhựa, lạnh chân vào mùa đông',
    wood: 'Đẹp tự nhiên nhưng cần bảo dưỡng đánh bóng định kỳ',
    highlight: false
  },
  {
    criteriaVi: 'Độ chịu mài mòn',
    criteriaEn: 'Abrasion Class',
    mgo: 'AC4 / Class 32 (≥ 4.000 vòng mài mòn SGS)',
    hdf: 'Thường AC3 - AC4 tùy phân khúc',
    spc: 'Tùy lớp phủ wear layer (0.3 - 0.5mm)',
    wood: 'Không áp dụng thang AC, phụ thuộc lớp sơn PU',
    highlight: false
  }
];

export const SGS_TEST_DATA: SGSReport[] = [
  {
    id: 'sgs-01',
    itemVi: 'Khả năng chịu lửa bề mặt (Tunnel Test)',
    itemEn: 'Surface Burning Characteristics',
    standard: 'ASTM E84-2024',
    resultVi: 'Class A (Chỉ số lan truyền khói FSI: 0, SDI: 15)',
    resultEn: 'Class A (Flame Spread Index 0, Smoke Dev Index 15)',
    marketNoteVi: 'Mức an toàn phòng cháy chữa cháy cao nhất trong thang đánh giá quốc tế.',
    marketNoteEn: 'Highest fire rating achievable for interior building materials.',
    priority: 5
  },
  {
    itemVi: 'Độ trương nở khi ngâm nước',
    itemEn: 'Thickness Swelling After Submersion',
    id: 'sgs-02',
    standard: 'ISO 24336:2005',
    resultVi: 'Thực đo 1.8% (Vượt xa chuẩn công bố TDS ≤ 3%)',
    resultEn: '1.8% actual (Surpasses declared TDS ≤ 3%)',
    marketNoteVi: 'An tâm tuyệt đối khi sàn tiếp xúc hơi nồm ẩm nhiệt đới và lau sàn ướt hàng ngày.',
    marketNoteEn: 'Peace of mind against tropical humidity and regular wet mopping.',
    priority: 5
  },
  {
    itemVi: 'Phát thải Formaldehyde siêu sạch',
    itemEn: 'Formaldehyde Emission Test',
    id: 'sgs-03',
    standard: 'GB/T 39600-2021',
    resultVi: 'Đạt cấp ENF (< 0.025 mg/m³ - Cấp cao nhất)',
    resultEn: 'ENF Grade Achieved (< 0.025 mg/m³ - World Class)',
    marketNoteVi: 'Thân thiện tuyệt đối cho phòng ngủ, nhà có trẻ sơ sinh và người cao tuổi.',
    marketNoteEn: 'Maximum indoor air safety for nurseries and elderly living spaces.',
    priority: 5
  },
  {
    itemVi: 'Hợp chất hữu cơ bay hơi (VOC)',
    itemEn: 'Volatile Organic Compounds',
    id: 'sgs-04',
    standard: 'French Decree 2011-321',
    resultVi: 'Đạt chuẩn cao nhất A+ (TVOC chỉ 51.8 µg/m³)',
    resultEn: 'Grade A+ Certified (TVOC at mere 51.8 µg/m³)',
    marketNoteVi: 'Không có mùi hắc công nghiệp, lắp đặt xong dọn vào ở ngay.',
    marketNoteEn: 'Zero offensive synthetic odor, immediate move-in ready.',
    priority: 5
  },
  {
    itemVi: 'Độ ổn định kích thước khi thay đổi nhiệt ẩm',
    itemEn: 'Dimensional Stability',
    id: 'sgs-05',
    standard: 'GB/T 18102-2020',
    resultVi: 'Biến thiên chỉ 0.52 mm (Không biến dạng quan sát)',
    resultEn: '0.52 mm variation (Zero visible deformation)',
    marketNoteVi: 'Không co ngót hở hèm vào mùa hanh khô, không phồng rộp vào mùa mưa.',
    marketNoteEn: 'Joints remain tight without seasonal gap opening or buckling.',
    priority: 4
  },
  {
    itemVi: 'Kiểm định 30 chất độc hại RoHS',
    itemEn: 'RoHS 30 Hazardous Substances Screen',
    id: 'sgs-06',
    standard: 'RoHS Directive (EU) 2015/863',
    resultVi: '30/30 hợp chất đều KHÔNG PHÁT HIỆN (ND)',
    resultEn: '30/30 Toxins Not Detected (ND)',
    marketNoteVi: 'Không chứa chì, thủy ngân, cadimi hay hóa chất độc hại.',
    marketNoteEn: 'Lead-free, mercury-free, phthalate-free clean formulation.',
    priority: 5
  },
  {
    itemVi: 'Thử nghiệm ngâm nước sôi & sốc nhiệt',
    itemEn: 'Boiling Water Immersion Resistance',
    id: 'sgs-07',
    standard: 'EN 438-2:2016 + A1:2018',
    resultVi: 'Bề mặt & Cạnh đạt Rating 5 (Không thay đổi nhìn thấy)',
    resultEn: 'Rating 5 Surface & Edge (No visible change)',
    marketNoteVi: 'Khả năng chịu đựng khắc nghiệt trước nước nóng và thay đổi nhiệt độ đột ngột.',
    marketNoteEn: 'Resilient against accidental boiling spills and thermal shocks.',
    priority: 4
  },
  {
    itemVi: 'Lực giữ đinh vít và liên kết cơ học',
    itemEn: 'Screw Holding Capacity',
    id: 'sgs-08',
    standard: 'Internal Rigidity TDS',
    resultVi: '43.4 N/mm² (ở điều kiện khô) / 39.6 N/mm² (ẩm)',
    resultEn: '43.4 N/mm² (Dry state) / 39.6 N/mm² (Humid)',
    marketNoteVi: 'Cốt khoáng đặc chắc, chịu lực đè nén của tủ đồ nặng mà không lo lún gãy.',
    marketNoteEn: 'Heavy furniture support without indentation or structural depression.',
    priority: 4
  }
];

export const AUDIENCE_SECTIONS = [
  {
    id: 'homeowner',
    titleVi: 'Dành Cho Gia Chủ',
    titleEn: 'For Homeowners',
    headlineVi: 'An Tâm Cho Sức Khỏe Gia Đình',
    headlineEn: 'Peace of Mind for Healthy Living',
    descVi: 'Không gian sống trong lành với chuẩn phát thải ENF <0.025 mg/m³, chống trơn trượt, êm chân và hoàn toàn miễn nhiễm với thời tiết nồm ẩm miền Bắc hay mùa mưa phương Nam.',
    descEn: 'Clean living spaces certified ENF emissions, non-slip, warm step touch, completely immune to seasonal tropical dampness and humidity.',
    actionLabelVi: 'Đăng Ký Nhận Hộp Mẫu Tại Nhà',
    actionLabelEn: 'Request Home Sample Box',
    perksVi: ['Giao hộp mẫu miễn phí 4 gam màu tận tay', 'Tư vấn khối lượng và bóc tách dự toán 1:1', 'Bảo hành chính hãng từ nhà sản xuất'],
    perksEn: ['Free delivery of 4 curated woodgrain samples', '1-on-1 personalized quantity estimation', 'Manufacturer certified warranty']
  },
  {
    id: 'architect',
    titleVi: 'Kiến Trúc Sư & Thiết Kế',
    titleEn: 'For Architects & Designers',
    headlineVi: 'Hiện Thực Hóa Mọi Ý Tưởng Đột Phá',
    headlineEn: 'Empowering Bold Architectural Visions',
    descVi: 'Tỉ lệ ván dài thanh thoát, bề mặt vân nổi EIR chân thực và hệ xương cá Megallan 12mm cho phép tạo nên những nhịp điệu sàn tinh xảo mà không lo hở mối ghép theo năm tháng.',
    descEn: 'Graceful plank proportions, authentic EIR textures, and Megallan 12mm herringbone enable distinctive spatial compositions that never open up.',
    actionLabelVi: 'Tải Thư Viện 3D & File Kỹ Thuật (TDS)',
    actionLabelEn: 'Download 3D Textures & TDS',
    perksVi: ['Bộ map PBR độ phân giải cao cho 3dsMax/Sketchup', 'Bộ hồ sơ chứng nhận SGS đầy đủ cho hồ sơ thầu', 'Mẫu vật liệu thanh mẫu lớn cho văn phòng thiết kế'],
    perksEn: ['Seamless high-res PBR maps for 3dsMax/SketchUp', 'Full SGS test dossiers for tender compliance', 'Architectural sample swatches for design studios']
  },
  {
    id: 'dealer',
    titleVi: 'Đại Lý & Nhà Phân Phối',
    titleEn: 'For Dealers & Distributors',
    headlineVi: 'Cơ Hội Tiên Phong Ngành Hàng Mới',
    headlineEn: 'First-Mover Advantage in Mineral Flooring',
    descVi: 'Đồng hành cùng thương hiệu khai sinh phân khúc sàn khoáng MgO tại Việt Nam. Chính sách chiết khấu bậc sản lượng rõ ràng, bảo vệ vùng kinh doanh độc quyền và hỗ trợ POSM toàn diện.',
    descEn: 'Partner with the category creator of MgO mineral flooring in Vietnam. Clear volume rebate structures, territorial exclusivity, and showroom POSM kits.',
    actionLabelVi: 'Đăng Ký Chính Sách Đại Lý',
    actionLabelEn: 'Explore Partnership Terms',
    perksVi: ['Chính sách bảo vệ đại lý theo khu vực độc quyền', 'Hỗ trợ kệ trưng bày cao cấp và tài liệu catalogue in sẵn', 'Đào tạo kỹ thuật thi công và tư vấn bán hàng chuyên sâu'],
    perksEn: ['Strict regional dealer protection policy', 'Luxury showroom display racks and print catalogues', 'Comprehensive installation & sales team training']
  },
  {
    id: 'contractor',
    titleVi: 'Chủ Đầu Tư & Nhà Thầu',
    titleEn: 'For Developers & Contractors',
    headlineVi: 'Chuẩn Nghiệm Thu Khắt Khe & Tiến Độ Tối Ưu',
    headlineEn: 'Rigorous Code Compliance & Fast Turnaround',
    descVi: 'Đáp ứng hoàn hảo tiêu chuẩn nghiệm thu PCCC khắt khe nhất với chứng chỉ ASTM E84 Class A. Khóa hèm Novaloc và đế IXPE tích hợp giúp đẩy nhanh tiến độ thi công gấp 2 lần.',
    descEn: 'Fully compliant with strict commercial fire codes via ASTM E84 Class A. Integrated Novaloc joints and IXPE underlay double installation throughput.',
    actionLabelVi: 'Yêu Cầu Báo Giá Khối Lượng Lớn',
    actionLabelEn: 'Request Commercial Quotation',
    perksVi: ['Năng lực cung ứng ổn định không đứt gãy mùa cao điểm', 'Hồ sơ pháp lý, CO/CQ và chứng chỉ PCCC đầy đủ', 'Đội ngũ kỹ thuật hỗ trợ giám sát thi công tại hiện trường'],
    perksEn: ['Guaranteed supply chain during peak construction months', 'Complete CO/CQ legal documentation & fire codes', 'Dedicated on-site technical supervision support']
  }
];
