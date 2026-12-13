// Centralized contact & asset configuration for China Dianzan Foundry
const SITE_CONFIG = {
  email: "sales@dianzanfoundry.com",
  whatsappDigits: "8615838088899",
  whatsappDisplay: "+86 158 3808 8899",
  telegramHandle: "ChinaDianzan",
  catalogs: {
    en: "assets/China-Dianzan-Catalog-EN-2026.pdf",
    ru: "assets/China-Dianzan-Catalog-RU-2026.pdf",
    es: "assets/China-Dianzan-Catalog-ES-2026.pdf",
    ar: "assets/China-Dianzan-Catalog-AR-2026.pdf",
  },
  videos: {
    furnace: {
      src: "assets/foundry-showcase-new.mp4",
      poster: "assets/foundry-showcase-new-poster.jpg",
      captionKey: "vidCap1",
    },
    tour: {
      src: "assets/workshop-tour-2026.mp4",
      poster: "assets/workshop-tour-poster.jpg",
      captionKey: "vidCap2",
    },
  },
};

const CRUSHER_DATA = {
  metso: {
    seriesLabel: "Metso HP / C Series",
    alloyTag: "Mn18Cr2 / Mn22Cr2 · ±0.01 mm CNC",
    en: {
      title: "Metso Nordberg HP & C Series Compatibility",
      summary: "Drop-in mantles, bowl liners, jaw plates, and cheek plates water-quenched in austenitic manganese steel and precision-turned on vertical CNC lathes.",
      alloy: "Mn18Cr2 / Mn22Cr2 (Hard-rock granite & basalt)",
      tolerance: "±0.01 mm Vertical CNC Seating Faces",
      lead: "15–25 Days EXW / FOB / CIF",
      nda: "Zero Third-Party Foundry Marks · Custom Drawing #",
      models: [
        "Cone: HP100, HP200, HP300, HP400, HP500, HP800",
        "Jaw: C80, C96, C106, C110, C125, C140, C160",
        "Gyratory & GP: GP100, GP200, GP300, GP550",
      ],
      prefillPart: "Metso HP300 / C125 Wear Liner",
      prefillMaterial: "Mn18Cr2",
    },
    ru: {
      title: "Совместимость с Metso Nordberg (серии HP, C, GP)",
      summary: "Брони конусов, чаш и дробящие плиты с закалкой в воде и точной проточкой посадочных мест на карусельных станках с ЧПУ.",
      alloy: "Mn18Cr2 / Mn22Cr2 (гранит, диабаз, базальт)",
      tolerance: "±0,01 мм ЧПУ посадочный конус и торец",
      lead: "15–25 дней EXW / FCA / FOB / CIF",
      nda: "Без чужих клейм · Литьё с вашим номером по NDA",
      models: [
        "Конусные: HP100, HP200, HP300, HP400, HP500, HP800",
        "Щековые: C80, C96, C106, C110, C125, C140, C160",
        "Серия GP: GP100, GP200, GP300, GP550",
      ],
      prefillPart: "Броня для Metso HP300 / C125",
      prefillMaterial: "Mn18Cr2",
    },
    es: {
      title: "Compatibilidad Metso Nordberg Series HP, C y GP",
      summary: "Mantos, cóncavos, mandíbulas y placas laterales templadas en agua y torneadas en torno vertical CNC para ajuste directo sin retrabajo.",
      alloy: "Mn18Cr2 / Mn22Cr2 (Roca dura, granito y cobre)",
      tolerance: "±0,01 mm Asiento CNC de precisión",
      lead: "15–25 días EXW / FOB / CIF",
      nda: "Sin marcas de terceros · Grabado de su plano NDA",
      models: [
        "Cono: HP100, HP200, HP300, HP400, HP500, HP800",
        "Mandíbula: C80, C96, C106, C110, C125, C140, C160",
        "Serie GP: GP100, GP200, GP300, GP550",
      ],
      prefillPart: "Manto / Cóncavo Metso HP300",
      prefillMaterial: "Mn18Cr2",
    },
    ar: {
      title: "قطع غيار متوافقة مع كسارات Metso HP و C",
      summary: "بطانات مخروطية وفكوك كسارات مصبوبة من فولاذ المنغنيز المعالج بالماء ومشغولة بدقة CNC على مخارط رأسية.",
      alloy: "Mn18Cr2 / Mn22Cr2 (للجرانيت والبازلت)",
      tolerance: "±0.01 مم دقة تشغيل CNC",
      lead: "15–25 يوم تسليم EXW / FOB / CIF",
      nda: "صب بدون شعارات خارجية مع نقش رقم العميل",
      models: [
        "الكسارات المخروطية: HP100 – HP800",
        "كسارات الفك: C80 – C160",
        "سلسلة GP: GP100, GP200, GP300, GP550",
      ],
      prefillPart: "بطانة كسارة Metso HP300",
      prefillMaterial: "Mn18Cr2",
    },
  },
  sandvik: {
    seriesLabel: "Sandvik CH / CJ",
    alloyTag: "Mn18Cr2 / High-Cr · Heavy Duty",
    en: {
      title: "Sandvik CH / CS & CJ Crusher Wear Liners",
      summary: "High-toughness cone mantles, concaves, and jaw dies cast to verified OEM drawings with spectrometer chemistry proof on every heat.",
      alloy: "Mn18Cr2 / Mn22Cr2 / Cr26 (Impactors)",
      tolerance: "±0.01 mm Tapered Bore & Seating Ring",
      lead: "15–25 Days EXW / FOB / CIF",
      nda: "Custom Part Stamping & Protective Rust-Free Export Crating",
      models: [
        "Cone: CH420, CH430, CH440, CH660, CH880, CS430, CS440",
        "Jaw: CJ408, CJ409, CJ411, CJ412, CJ612, CJ615",
        "Impactor: CI411, CI521 High-Chrome Blow Bars",
      ],
      prefillPart: "Sandvik CH440 Mantle / Concave",
      prefillMaterial: "Mn18Cr2",
    },
    ru: {
      title: "Брони и щёки для Sandvik (CH / CS / CJ)",
      summary: "Конусные и неподвижные брони, щёки и била по оригинальным чертежам с паспортом спектрального анализа на каждую плавку.",
      alloy: "Mn18Cr2 / Mn22Cr2 / Высокохромистый чугун Cr26",
      tolerance: "±0,01 мм ЧПУ обработка посадочных мест",
      lead: "15–25 дней EXW / FCA / FOB",
      nda: "Любой ваш артикул литья по соглашению NDA",
      models: [
        "Конусные: CH420, CH430, CH440, CH660, CH880, CS430",
        "Щековые: CJ408, CJ409, CJ411, CJ412, CJ612, CJ615",
        "Роторные: била Cr26 для CI411, CI521",
      ],
      prefillPart: "Броня для Sandvik CH440 / CJ412",
      prefillMaterial: "Mn18Cr2",
    },
    es: {
      title: "Repuestos de Desgaste para Sandvik CH, CS y CJ",
      summary: "Mantos, cóncavos, mandíbulas y barras de impacto fabricados bajo plano OEM con reporte espectrométrico por lote.",
      alloy: "Mn18Cr2 / Mn22Cr2 / Cr26",
      tolerance: "±0,01 mm Acabado CNC en asiento",
      lead: "15–25 días EXW / FOB / CIF",
      nda: "Sin marcas ajenas · Fundición confidencial bajo NDA",
      models: [
        "Cono: CH420, CH430, CH440, CH660, CH880, CS430",
        "Mandíbula: CJ408, CJ411, CJ412, CJ612, CJ615",
        "Impacto: Barras de alto cromo Cr26",
      ],
      prefillPart: "Manto / Cóncavo Sandvik CH440",
      prefillMaterial: "Mn18Cr2",
    },
    ar: {
      title: "بطانات وفكوك متوافقة مع Sandvik CH و CJ",
      summary: "مخاريط سحق وألواح فك وقضبان صدم عالية الكروم مصبوبة حسب الرسم الفني مع شهادة تحليل طيفي لكل صبة.",
      alloy: "Mn18Cr2 / Mn22Cr2 / Cr26",
      tolerance: "±0.01 مم تشغيل دقيق بالكمبيوتر",
      lead: "15–25 يوم تسليم",
      nda: "بدون علامات تجارية خارجية وفق اتفاقية سرية",
      models: [
        "كسارات مخروطية: CH420, CH430, CH440, CH660, CH880",
        "كسارات فك: CJ409, CJ411, CJ412, CJ612",
        "مطارق صدم Cr26 لكسارات CI411 / CI521",
      ],
      prefillPart: "بطانة كسارة Sandvik CH440",
      prefillMaterial: "Mn18Cr2",
    },
  },
  cis: {
    seriesLabel: "СМД-109 / КСД-1750",
    alloyTag: "110Г13Л · ГОСТ 977-88",
    en: {
      title: "CIS & Russian Crushers: SMD, KSD, KMD Series",
      summary: "Direct foundry supply of jaw plates and cone mantles/concaves for CIS quarries and tender distributors in 110G13L (Mn13Cr2 / Mn18Cr2).",
      alloy: "110G13L (Mn13Cr2) / Mn18Cr2 Upgraded Alloy",
      tolerance: "Ready-to-fit Cast & CNC-Turned Seating",
      lead: "15–25 Days · FCA Border / CIF Port",
      nda: "Casting Strictly with Buyer Mark (e.g. IS / Drawing #)",
      models: [
        "Jaw Plates: SMD-108, SMD-109, SMD-110, SMD-111, SMD-118",
        "Cone Liners: KSD-1200, KMD-1200, KSD-1750, KMD-1750, KSD/KMD-2200",
        "Gyratory & Impact Hammers: KKD / SMD-75, SMD-86",
      ],
      prefillPart: "KSD-1750 / SMD-110 Liners (110G13L)",
      prefillMaterial: "Mn18Cr2",
    },
    ru: {
      title: "Отечественные ДРО: СМД-108/109/110 и КСД/КМД-1200/1750/2200",
      summary: "Прямые заводские поставки щековых плит и конусных броней из стали 110Г13Л и усиленной Mn18Cr2 для карьеров и тендерных поставщиков.",
      alloy: "110Г13Л (ГОСТ 977-88) / усиленная Mn18Cr2",
      tolerance: "Мехобработка посадки на карусельных станках ЧПУ",
      lead: "15–25 дней · EXW / FCA граница / Владивосток",
      nda: "Без сторонних клейм — строго ваше обозначение (ИС / чертёж)",
      models: [
        "Щековые плиты: СМД-108, СМД-109, СМД-110, СМД-111, СМД-118",
        "Конусные брони: КСД/КМД-1200, КСД/КМД-1750, КСД/КМД-2200",
        "Била, молотки, клинья и футеровки: СМД-75, СМД-86",
      ],
      prefillPart: "Броня КСД-1750 / Плита СМД-110 (110Г13Л)",
      prefillMaterial: "Mn18Cr2",
    },
    es: {
      title: "Chancadoras Estándar CIS: Series SMD y KSD / KMD",
      summary: "Placas de mandíbula y mantos cónicos en 110G13L / Mn18Cr2 para operaciones de áridos y distribuidores de repuestos.",
      alloy: "110G13L (Mn13Cr2) / Mn18Cr2",
      tolerance: "Mecanizado CNC en caras de asiento",
      lead: "15–25 días EXW / FOB",
      nda: "Marcado confidencial según plano del comprador",
      models: [
        "Mandíbulas: SMD-108, SMD-109, SMD-110, SMD-111",
        "Conos: KSD/KMD-1200, KSD/KMD-1750, KSD/KMD-2200",
        "Piezas bajo plano o muestra física",
      ],
      prefillPart: "Forros KSD-1750 / SMD-110",
      prefillMaterial: "Mn18Cr2",
    },
    ar: {
      title: "كسارات سلسلة SMD و KSD / KMD",
      summary: "توريد مباشر لألواح الفك والمخاريط بفولاذ 110G13L و Mn18Cr2 مع تجهيز كامل بالكمبيوتر CNC.",
      alloy: "110G13L / Mn18Cr2",
      tolerance: "تشغيل دقيق CNC للأسطح الملامسة",
      lead: "15–25 يوم تسليم",
      nda: "صب مخصص برقم الرسم الخاص بالعميل",
      models: [
        "ألواح الفك: SMD-108, SMD-109, SMD-110, SMD-111",
        "بطانات مخروطية: KSD-1200, KSD-1750, KMD-2200",
      ],
      prefillPart: "بطانة كسارة KSD-1750 / SMD-110",
      prefillMaterial: "Mn18Cr2",
    },
  },
  terex: {
    seriesLabel: "Terex / Symons / Pegson",
    alloyTag: "Mn18Cr2 · High-Cr · Alloy",
    en: {
      title: "Terex Pegson, Finlay, Powerscreen & Symons Cone Parts",
      summary: "Jaw dies, cone mantles, concaves, and high-chrome blow bars engineered for mobile and stationary crushers.",
      alloy: "Mn18Cr2 / Cr26 / Martensitic Ceramic-Matrix",
      tolerance: "±0.01 mm CNC Seating & Match-Checked Weight",
      lead: "15–25 Days EXW / FOB / CIF",
      nda: "NDA OEM Supply · Export-Grade Timber Crates",
      models: [
        "Mobile Jaw & Cone: XA400, XR400, 1000SR, 1165, 1300 Maxtrak",
        "Symons Cone: 2FT, 3FT, 4FT, 4.25FT, 5.5FT, 7FT Std & Short Head",
        "Impactors: Hazemag / Kleemann / Pegson High-Cr Blow Bars",
      ],
      prefillPart: "Symons 4.25FT / Terex 1000 Mantle & Bowl Liner",
      prefillMaterial: "Mn18Cr2",
    },
    ru: {
      title: "Запчасти для Terex, Symons, Powerscreen, Kleemann",
      summary: "Щёки, мантии, чаши и высокохромистые била для мобильных и стационарных дробильно-сортировочных комплексов.",
      alloy: "Mn18Cr2 / Cr26 (высокохромистый чугун HRC 58–62)",
      tolerance: "±0,01 мм ЧПУ проточка посадки",
      lead: "15–25 дней EXW / FOB / CIF",
      nda: "Индивидуальная маркировка по заказу дилера",
      models: [
        "Terex: XA400, XR400, 1000SR, 1165, 1300 Maxtrak",
        "Symons: 3FT, 4FT, 4.25FT, 5.5FT, 7FT",
        "Била роторных дробилок: Hazemag, Kleemann, Finlay",
      ],
      prefillPart: "Броня Symons 4.25FT / Terex 1000",
      prefillMaterial: "Mn18Cr2",
    },
    es: {
      title: "Repuestos para Terex, Powerscreen, Finlay y Symons",
      summary: "Mantos, cóncavos, placas de mandíbula y barras de alto cromo para trituradoras móviles y estacionarias.",
      alloy: "Mn18Cr2 / Cr26 (HRC 58–62)",
      tolerance: "±0,01 mm Torneado CNC",
      lead: "15–25 días EXW / FOB / CIF",
      nda: "Suministro OEM bajo acuerdo NDA",
      models: [
        "Terex: XA400, XR400, 1000SR, 1165, 1300 Maxtrak",
        "Symons Cono: 2FT, 3FT, 4FT, 4.25FT, 5.5FT, 7FT",
        "Barras de impacto: Kleemann / Hazemag / Finlay",
      ],
      prefillPart: "Manto Symons 4.25FT / Terex",
      prefillMaterial: "Mn18Cr2",
    },
    ar: {
      title: "قطع غيار Terex و Symons و Powerscreen",
      summary: "بطانات مخروطية وألواح فك وقضبان صدم عالية الكروم للكسارات الثابتة والمتنقلة.",
      alloy: "Mn18Cr2 / Cr26",
      tolerance: "±0.01 مم دقة تشغيل CNC",
      lead: "15–25 يوم تسليم",
      nda: "تغليف تصدير خشبي مع علامات العميل حسب الطلب",
      models: [
        "Terex: XA400, XR400, 1000SR, 1300",
        "Symons: 3FT, 4FT, 4.25FT, 5.5FT, 7FT",
      ],
      prefillPart: "بطانة Symons 4.25FT / Terex",
      prefillMaterial: "Mn18Cr2",
    },
  },
  pumps: {
    seriesLabel: "Pumps / Valves / CNC",
    alloyTag: "Cr27 · 316L · Duplex · 42CrMo",
    en: {
      title: "Slurry Pump Wet Ends, Valve Bodies & CNC Shafts",
      summary: "High-chrome Cr26/Cr27 impellers and volute liners, stainless/duplex valve bodies, precision lost-wax castings, and CNC-turned drive gears and sleeves.",
      alloy: "Cr26 / Cr27 / 304 / 316L / 2205 Duplex / WCB / 42CrMo",
      tolerance: "ISO IT6–IT7 (±0.01 mm) Vertical & Horizontal CNC",
      lead: "15–25 Days · Rough Blanks or Finished Assemblies",
      nda: "Full 3.1 Chemistry & Bore-Gauge Inspection Log",
      models: [
        "Slurry Pumps: High-Cr impellers, throatbush, volute liners",
        "Valves & Flanges: WCB, CF8M (316), 2205 Duplex housings",
        "Transmission & CNC: Main shafts, bronze bushings, bevel gears",
      ],
      prefillPart: "Cr27 Impeller / Custom 316L CNC Casting",
      prefillMaterial: "Stainless / Duplex",
    },
    ru: {
      title: "Насосы, клапаны, валы и точное литьё по выплавляемым моделям",
      summary: "Рабочие колеса шламовых насосов (Cr26/Cr27), корпуса клапанов из 316L/Duplex/WCB, шестерни, втулки и детали по чертежам 2D/3D.",
      alloy: "Cr26 / Cr27 / 304 / 316L / 2205 / 42CrMo / Бронза",
      tolerance: "±0,01 мм (ISO IT6–IT7) ЧПУ точение и расточка",
      lead: "15–25 дней · Заготовки или готовые детали",
      nda: "Паспорт химсостава 3.1 и фото замеров нутромером",
      models: [
        "Шламовые насосы: рабочие колеса, улитки, бронедиски Cr27",
        "Арматура: корпуса клапанов и фланцы 316L / WCB / Duplex",
        "Привод: валы, косозубые шестерни, бронзовые втулки",
      ],
      prefillPart: "Рабочее колесо Cr27 / Втулка или вал ЧПУ",
      prefillMaterial: "High-Cr Iron",
    },
    es: {
      title: "Bombas de Pulpa Cr27, Válvulas y Ejes Mecanizados CNC",
      summary: "Impulsores y volutas en alto cromo Cr27, cuerpos de válvula 316L/WCB, microfusión y engranajes/ejes torneados a ±0,01 mm.",
      alloy: "Cr26 / Cr27 / 316L / 2205 Duplex / 42CrMo",
      tolerance: "±0,01 mm Acabado CNC completo o bruto",
      lead: "15–25 días EXW / FOB / CIF",
      nda: "Certificado químico 3.1 y control dimensional",
      models: [
        "Bombas de pulpa: impulsores, revestimientos de voluta Cr27",
        "Válvulas y bridas: 316L / WCB / acero aleado",
        "Transmisión CNC: ejes, engranajes, bujes de bronce",
      ],
      prefillPart: "Impulsor Cr27 / Pieza CNC 316L",
      prefillMaterial: "High-Cr Iron",
    },
    ar: {
      title: "مضخات الملاط Cr27 وهياكل الصمامات وأعمدة CNC",
      summary: "مراوح وبطانات مضخات مقاومة للتآكل Cr27، هياكل صمامات من الفولاذ المقاوم للصدأ 316L/Duplex، وتروس وأعمدة مشغولة بدقة ±0.01 مم.",
      alloy: "Cr26 / Cr27 / 316L / 2205 / 42CrMo",
      tolerance: "±0.01 مم تشغيل دقيق CNC",
      lead: "15–25 يوم تسليم",
      nda: "تقرير فحص كيميائي وأبعاد كامل قبل الشحن",
      models: [
        "قطع مضخات الملاط Cr27",
        "هياكل صمامات 316L / Duplex / WCB",
        "تروس وأعمدة وجلب برونزية حسب الرسم",
      ],
      prefillPart: "مروحة مضخة Cr27 / صب 316L",
      prefillMaterial: "High-Cr Iron",
    },
  },
};

const TRANSLATIONS = {
  en: {
    pageTitle: "China Dianzan Foundry | Custom Crusher Wear Parts & CNC Castings",
    brandName: "China Dianzan Foundry",
    brandLoc: "Gongyi, Henan · China",
    navMatcher: "Crusher Match",
    navGallery: "Workshop (14)",
    navTrust: "NDA & QC",
    navRfq: "Direct RFQ",
    headerEmail: "Email",
    headerWa: "WhatsApp",
    heroTitle: "Wear Castings & CNC Components — Strictly to Your Drawing",
    heroLead:
      "Direct foundry pouring and heavy vertical CNC machining in Henan, China. Supplying Mn13/Mn18/Mn22 crusher wear liners, high-chrome blow bars, and multi-alloy pump castings strictly to 2D/3D drawings or OEM numbers.",
    specLabelAlloys: "Wear & Alloy Grades",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "In-House Machining",
    specValTolerance: "±0.01 mm Vertical CNC",
    specLabelLead: "Production & Casting",
    specValLead: "15–25 Days · NDA No-Mark",
    ctaQuote: "Send Drawing for 24h Quote",
    ctaCatalog: "Download 2026 Catalog (PDF)",
    vidTab1: "Heat Treatment & Quench",
    vidTab2: "Pouring & CNC Tour",
    vidCap1: "Mn18Cr2 cone crusher mantles exiting heat-treatment furnace before water quenching.",
    vidCap2: "Workshop inspection: melting floor, finished manganese castings, and crated export orders.",
    photoCapStage1: "Vertical CNC lathe boring finished cone mantles & heavy drive gears",
    photoCapStage2: "Crated export frames staged for container dispatch",
    series1Sub: "Rec: Mn18Cr2 / Mn22 · ±0.01 mm Fit",
    series2Sub: "Rec: Mn18Cr2 / Cr26 · Heavy Duty",
    series3Sub: "Rec: 110G13L / Mn18Cr2 · GOST Match",
    series4Sub: "Rec: Mn18Cr2 · Mobile & Symons",
    matchHeading: "Crusher Model & Alloy Cross-Matcher",
    matchSub: "Select a crusher brand or casting line to check recommended alloy chemistry, CNC tolerance, and NDA marking options.",
    tabMetso: "Metso HP / C",
    tabSandvik: "Sandvik CH / CJ",
    tabCis: "СМД / КСД / КМД",
    tabTerex: "Terex / Symons",
    tabPumps: "Pumps & Valves",
    lblRecAlloy: "Recommended Alloy",
    lblMachining: "Machining Tolerance",
    lblLeadTime: "Lead Time & Incoterms",
    lblNdaMark: "Confidential Marking",
    lblCoveredModels: "Verified Models & Parts",
    btnPrefillRfq: "Pre-fill Quote Form With This Spec",
    idx1Title: "01 Austenitic Manganese Steel",
    idx1Desc: "Water-quenched Mn13Cr2, Mn18Cr2, and Mn22Cr2 (110G13L) work-hardening liners engineered for granite, basalt, and iron ore impact.",
    idx2Title: "02 High-Chrome & Martensitic Alloys",
    idx2Desc: "Cr20 / Cr26 / Cr27 white irons and alloy steels (316L, 2205 Duplex, 42CrMo, WCB) for impactor blow bars, slurry impellers, and valves.",
    idx3Title: "03 NDA Custom Marking & Vertical CNC",
    idx3Desc: "Cast strictly with zero third-party logos or stamped with your own drawing number under NDA, bored and turned in-house to ±0.01 mm.",
    idx3Tag: "200–5,000 kg Castings · ISO IT6–IT7",
    thProcess: "Process / Material",
    thGrades: "Standard Grades",
    thParts: "Typical Parts",
    thQc: "Inspection Proof",
    tr1Col1: "Austenitic Manganese Casting",
    tr1Col3: "Jaw plates, cone mantles, concaves, gyratory liners",
    tr1Col4: "Water-quench record + spectrometer report",
    tr2Col1: "High-Chrome & Martensitic Iron",
    tr2Col3: "Impactor blow bars, slurry pump impellers & volutes",
    tr2Col4: "Spectrometer + HRC hardness check",
    tr3Col1: "Stainless, Duplex & Alloy Steel",
    tr3Col3: "Valve housings, pump casings, brackets, manifolds",
    tr3Col4: "Heat-batch 3.1 chemical & dimension log",
    tr4Col1: "Vertical CNC Turning & Boring",
    tr4Col3: "Cone seating faces, drive gears, splines, bronze bushings",
    tr4Col4: "Caliper & bore-gauge photo verification",
    galHeading: "Real Workshop & Shipping Gallery (14 Photos)",
    galSub: "Unretouched floor photos from heat treatment, jaw-plate finishing, vertical CNC turning, and crated export loads. Click any image to zoom.",
    fltAll: "All (14)",
    fltJaw: "Jaw Plates",
    fltCone: "Cone Liners",
    fltHammer: "Blow Bars & Hammers",
    fltPrecision: "CNC & Precision",
    galCap1: "Heavy vertical CNC lathe turning finished blue cone crusher mantles, drive gears, and wooden export crates.",
    galCap2: "Export-strapped orange crusher bowl liner segments alongside CNC-turned seating rings.",
    galCap3: "Inspection bay staging high-chrome blow bars on steel racks, jaw plates, and machined cone mantles.",
    galCap4: "Corrugated Mn18Cr2 jaw crusher plates stacked after grinding and edge inspection.",
    galCap5: "Heavy movable and fixed jaw dies ready for SMD-109 / Metso C-series replacement.",
    galCap6: "Freshly cast high-manganese jaw dies grouped by crusher model before timber crating.",
    galCap7: "Warehouse dispatch bay holding finished jaw crusher plates with crane lifting slings.",
    galCap8: "CNC-machined cone crusher mantle bores showing smooth metallic seating taper.",
    galCap9: "Multi-size cone mantles and concave rings inspected before protective export painting.",
    galCap10: "High-chrome impactor blow bars and quarry hammers racked for heat-batch QC.",
    galCap11: "Alloy crusher hammers and heavy wear castings staged across shop floor pallets.",
    galCap12: "Finished rotor impact bars and heavy alloy wear components awaiting shipment.",
    galCap13: "Precision-cast and machined industrial pump, valve, and mechanical bracket castings.",
    galCap14: "Complex multi-alloy steel and stainless components turned to strict drawing tolerances.",
    trustHeading: "First-Order Transparency & Drawing RFQ",
    trustSub: "Every overseas trial PO is backed by verifiable shop-floor evidence prior to balance payment.",
    t1Title: "Live Floor Video Walk",
    t1Desc: "Book a live WhatsApp or Telegram call directly on our floor to verify pouring, heat treatment, or CNC turning.",
    t2Title: "Spectrometer Batch PDF",
    t2Desc: "Each furnace heat ships with an optical spectrometer chemical analysis matching Mn18Cr2 / 110G13L specs.",
    t3Title: "Actual Scale Weight Proof",
    t3Desc: "Finished castings are weighed on calibrated floor scales with photo verification before wooden export crating.",
    t4Title: "SGS / BV & NDA Ready",
    t4Desc: "Third-party inspectors welcome at Dugou Industrial Park; strict zero-third-party-logo casting under NDA.",
    wf1Title: "1. Share Drawing or OEM Part #",
    wf1Desc: "Send PDF, DWG, STEP, or exact crusher model via email, WhatsApp, or Telegram.",
    wf2Title: "2. 24h Weight & Factory Quote",
    wf2Desc: "Confirm piece weight, alloy grade, CNC scope, and EXW / FOB / CIF pricing within 24 hours.",
    wf3Title: "3. Pouring, Quench & CNC QC",
    wf3Desc: "Spectrometer chemical verification, bore-gauge measurements, and floor photos prior to packing.",
    wf4Title: "4. Weighing & Export Crating",
    wf4Desc: "Real scale-weight photos, protective coating, and fumigated wooden crates to your forwarder or port.",
    lblFactory: "Production Base",
    valFactory: "Dugou Industrial Park, Gongyi, Henan, China",
    lblEmail: "Export Desk Email",
    rfqFormTitle: "Send Drawing Specification",
    rfqBadge: "24h Factory Response · Direct Foundry",
    lblPart: "Part Name / Crusher Model / Drawing #",
    phPart: "e.g. HP300 Mantle, SMD-110 Jaw Plate, or Custom Drawing",
    lblMaterial: "Material Grade",
    optMn18: "Mn18Cr2 / 110G13L Upgraded High Manganese",
    optMn13: "Mn13Cr2 / 110G13L Standard Manganese",
    optMn22: "Mn22Cr2 Heavy-Duty High Manganese",
    optCr: "Cr20 / Cr26 / Cr27 High-Chrome White Iron",
    optSS: "304 / 316L / 2205 Duplex Stainless",
    optAlloy: "WCB / 40Cr / 42CrMo Carbon & Alloy Steel",
    optIron: "GGG Ductile Iron / Copper & Bronze",
    lblMarking: "Casting Marking Preference",
    optNdaNoMark: "Zero Third-Party Logos (Neutral)",
    optCustomMark: "Cast Buyer's Drawing / Part # (NDA)",
    optBrandMark: "China Dianzan Standard Marking",
    lblQty: "Quantity & Destination Port",
    phQty: "e.g. 6 sets / CIF Vladivostok or FOB Qingdao",
    lblContact: "Your Name, Company & Email / WhatsApp",
    phContact: "e.g. Ivan, Mining Supply LLC (+7 / info@...)",
    lblNotes: "Machining Scope & Notes",
    phNotes: "Rough blank or ±0.01 mm finish CNC, drawing format (PDF/DWG/STEP)...",
    btnSendWa: "WhatsApp",
    btnSendEmail: "Email Draft",
    btnSendTg: "Telegram",
    btnCopy: "Copy Text",
    btnCopyEmail: "Copy",
    btnCopiedShort: "Copied!",
    lblWa: "WhatsApp",
    lblTg: "Telegram",
    lblPhone: "Direct Phone",
    defaultEmailSubject: "Quote Request — China Dianzan Foundry",
    defaultGreeting: "Hello China Dianzan Foundry team, please send your quotation for our crusher wear parts / casting drawing.",
    formHint: "Attach your PDF/DWG/STEP drawing directly inside WhatsApp, Telegram, or email after opening.",
    msgEmailOpened: "Opening your email app for sales@dianzanfoundry.com — or send via:",
    msgGmailLabel: "Open Gmail Web",
    msgOpened: "Prepared message and opened your selected channel.",
    msgCopied: "Specification copied to clipboard.",
    footerCopy: "China Dianzan Foundry & Machinery · Dugou Industrial Park, Gongyi, Henan, China",
    footerTop: "Back to top",
  },
  ru: {
    pageTitle: "Литейный завод China Dianzan | Брони СМД, КСД/КМД, Metso и детали по чертежам",
    brandName: "China Dianzan Foundry",
    brandLoc: "Гунъи, Хэнань · Китай",
    navMatcher: "Подбор дробилки",
    navGallery: "Фото цеха (14)",
    navTrust: "NDA и контроль",
    navRfq: "Запрос расчёта",
    headerEmail: "Почта",
    headerWa: "WhatsApp",
    heroTitle: "Износостойкое литьё и ЧПУ обработка — строго по вашим чертежам",
    heroLead:
      "Прямой литейный завод с собственной плавкой и карусельными станками ЧПУ в Китае (пров. Хэнань). Поставляем брони, щековые плиты, била из стали 110Г13Л / Mn18Cr2 / Mn22Cr2 и насосное литьё строго по 2D/3D чертежам или каталожным номерам.",
    specLabelAlloys: "Сплавы и стали",
    specValAlloys: "110Г13Л / Mn18Cr2 · Cr27 · 316L",
    specLabelTolerance: "Мехобработка ЧПУ",
    specValTolerance: "±0,01 мм карусельные станки",
    specLabelLead: "Срок и отгрузка",
    specValLead: "15–25 дней · NDA без клейм",
    ctaQuote: "Отправить чертёж на расчёт",
    ctaCatalog: "Скачать каталог (PDF)",
    vidTab1: "Термообработка и закалка",
    vidTab2: "Плавка и ЧПУ цех",
    vidCap1: "Выход броней конусных дробилок Mn18Cr2 из печи на резкую закалку в воде.",
    vidCap2: "Реальный цех: индукционная плавка, готовые отливки и экспортная упаковка.",
    photoCapStage1: "Точная проточка посадочных мест на карусельном станке с ЧПУ",
    photoCapStage2: "Готовые партии в деревянных ящиках перед погрузкой",
    series1Sub: "Реком.: Mn18Cr2 / Mn22 · ±0,01 мм",
    series2Sub: "Реком.: Mn18Cr2 / Cr26 · Высокий ресурс",
    series3Sub: "Реком.: 110Г13Л / Mn18Cr2 · ГОСТ",
    series4Sub: "Реком.: Mn18Cr2 · Мобильные и Symons",
    matchHeading: "Быстрый подбор по модели дробилки и сплаву",
    matchSub: "Выберите серию дробилки или тип литья, чтобы сразу проверить марку стали, точность ЧПУ и условия отливки по NDA.",
    tabMetso: "Metso HP / C",
    tabSandvik: "Sandvik CH / CJ",
    tabCis: "СМД / КСД / КМД",
    tabTerex: "Terex / Symons",
    tabPumps: "Насосы и валы",
    lblRecAlloy: "Рекомендуемый сплав",
    lblMachining: "Точность обработки",
    lblLeadTime: "Срок и базис поставки",
    lblNdaMark: "Маркировка по NDA",
    lblCoveredModels: "Основные модели и детали",
    btnPrefillRfq: "Подставить в форму заявки",
    idx1Title: "01 Высокомарганцовистая сталь",
    idx1Desc: "Стали 110Г13Л, Mn18Cr2 и Mn22Cr2 с водяной закалкой — наклёпываются при ударе о гранит, диабаз, базальт и руду.",
    idx2Title: "02 Высокохромистый чугун и легированные стали",
    idx2Desc: "Чугун Cr20 / Cr26 / Cr27 и стали 316L, 2205 Duplex, 42CrMo, WCB для бил роторных дробилок, шламовых насосов и клапанов.",
    idx3Title: "03 Литьё без чужих клейм и ЧПУ проточка",
    idx3Desc: "Отливаем без сторонних логотипов или ставим ваш артикул (например, «ИС») по договору NDA; проточка конуса до ±0,01 мм.",
    idx3Tag: "200–5000 кг · ЧПУ карусель ISO IT6–IT7",
    thProcess: "Процесс / Материал",
    thGrades: "Марки стали и чугуна",
    thParts: "Типовые изделия",
    thQc: "Документы качества",
    tr1Col1: "Марганцовистое литьё",
    tr1Col3: "Щековые плиты СМД, брони КСД/КМД, мантии и чаши Metso/Sandvik",
    tr1Col4: "Режим закалки + паспорт спектрометра",
    tr2Col1: "Высокохромистый чугун",
    tr2Col3: "Била роторных дробилок, рабочие колеса и улитки шламовых насосов",
    tr2Col4: "Спектрометр + проверка твёрдости HRC",
    tr3Col1: "Нержавеющая, Duplex и конструкционная сталь",
    tr3Col3: "Корпуса клапанов, фланцы, детали по выплавляемым моделям",
    tr3Col4: "Сертификат химсостава 3.1 и лист замеров",
    tr4Col1: "Токарно-карусельная и ЧПУ обработка",
    tr4Col3: "Посадочные поверхности броней, валы, шестерни, бронзовые втулки",
    tr4Col4: "Фотоконтроль нутромером и штангенциркулем",
    galHeading: "Реальные фото цеха и отгрузок (14 фото)",
    galSub: "Необработанные фото с производства: термообработка, карусельные станки ЧПУ, склад готовых броней и плит. Нажмите на фото для увеличения.",
    fltAll: "Все (14)",
    fltJaw: "Щековые плиты",
    fltCone: "Конусные брони",
    fltHammer: "Била и молотки",
    fltPrecision: "ЧПУ и точное литьё",
    galCap1: "Обработка конусной брони на тяжёлом карусельном станке с ЧПУ, приводные шестерни и ящики.",
    galCap2: "Упакованные сегментные брони и обработанные на ЧПУ посадочные кольца.",
    galCap3: "Зона ОТК: высокохромистые била, щековые плиты и конусные брони перед упаковкой.",
    galCap4: "Рифлёные дробящие плиты Mn18Cr2 после зачистки и контроля геометрии зуба.",
    galCap5: "Подвижные и неподвижные щёки для СМД-109 / СМД-110 и Metso C-серии.",
    galCap6: "Партия высокомарганцовистых плит перед укладкой в деревянную тару.",
    galCap7: "Склад готовой продукции со строповкой краном для отгрузки.",
    galCap8: "Чистая проточка внутреннего посадочного конуса брони на станке с ЧПУ.",
    galCap9: "Приёмка конусных и неподвижных броней разных типоразмеров перед покраской.",
    galCap10: "Высокохромистые била и молотки роторных дробилок на паллетах в цехе.",
    galCap11: "Износостойкие молотки и отливки на проверке перед термообработкой и упаковкой.",
    galCap12: "Готовые комплекты бил роторных дробилок и легированных деталей под отгрузку.",
    galCap13: "Точно отлитые и обработанные детали насосов, клапанов и кронштейнов.",
    galCap14: "Сложные детали из нержавеющей и легированной стали после ЧПУ обработки.",
    trustHeading: "Протокол доверия первой поставки и запрос по чертежу",
    trustSub: "Работаем открыто с российскими, казахстанскими и зарубежными покупателями до оплаты остатка.",
    t1Title: "Видеозвонок прямо из цеха",
    t1Desc: "Созвонимся по WhatsApp или Telegram из цеха: покажем плавку, закалку и обработку на станке.",
    t2Title: "Паспорт спектрометра на плавку",
    t2Desc: "На каждую партию выдаём протокол спектрального анализа химсостава (110Г13Л / Mn18Cr2).",
    t3Title: "Фото реального взвешивания",
    t3Desc: "Взвешиваем готовые отливки на поверенных весах и присылаем фото перед упаковкой в ящики.",
    t4Title: "SGS / BV и маркировка по NDA",
    t4Desc: "Допускаем вашего инспектора или SGS/BV на завод в Гунъи; отливаем без чужих клейм по NDA.",
    wf1Title: "1. Пришлите чертёж или артикул OEM",
    wf1Desc: "PDF, DWG, STEP или точная модель дробилки на почту, WhatsApp или Telegram.",
    wf2Title: "2. Расчёт веса и цены за 24 часа",
    wf2Desc: "Назовём точный вес отливки, марку стали и цену EXW / FCA граница КНР / CIF порт.",
    wf3Title: "3. Плавка, закалка и контроль ЧПУ",
    wf3Desc: "Отправим паспорт спектрометра и фото замеров посадочных размеров на партии.",
    wf4Title: "4. Взвешивание и отгрузка вашему экспедитору",
    wf4Desc: "Упакуем в экспортные ящики с фото веса и передадим вашему логисту или до порта.",
    lblFactory: "Завод в Китае",
    valFactory: "Промпарк Дугоу, г. Гунъи, пров. Хэнань, КНР",
    lblEmail: "Почта отдела экспорта",
    rfqFormTitle: "Быстрый запрос цены по чертежу",
    rfqBadge: "Ответ завода за 24 часа",
    lblPart: "Деталь / Модель дробилки / Номер чертежа",
    phPart: "Напр.: Броня КСД-1750, Щека СМД-110 или № чертежа",
    lblMaterial: "Марка стали / чугуна",
    optMn18: "Mn18Cr2 / усиленная 110Г13Л",
    optMn13: "110Г13Л / Mn13Cr2 (стандарт ГОСТ)",
    optMn22: "Mn22Cr2 сверхпрочная марганцовистая",
    optCr: "Cr20 / Cr26 / Cr27 высокохромистый чугун",
    optSS: "304 / 316L / 2205 Duplex нержавеющая сталь",
    optAlloy: "WCB / 40Cr / 42CrMo конструкционная сталь",
    optIron: "ВЧШГ высокопрочный чугун / бронза",
    lblMarking: "Клеймение отливки",
    optNdaNoMark: "Без чужих клейм (нейтральная)",
    optCustomMark: "Только ваш номер чертежа (по NDA)",
    optBrandMark: "Стандартное клеймо China Dianzan",
    lblQty: "Количество и порт/город доставки",
    phQty: "Напр.: 10 компл. / EXW или FCA Хоргос / Владивосток",
    lblContact: "Ваше имя, компания и Email / WhatsApp",
    phContact: "Напр.: Алексей, ООО «...» (+7... / mail@...)",
    lblNotes: "Требования к ЧПУ и чертежу",
    phNotes: "Заготовка или чистовая ЧПУ обработка, формат чертежа (PDF/DWG/STEP)...",
    btnSendWa: "Отправить в WhatsApp",
    btnSendEmail: "Открыть в Почте",
    btnSendTg: "Написать в Telegram",
    btnCopy: "Копировать текст",
    btnCopyEmail: "Копировать",
    btnCopiedShort: "Скопировано!",
    lblWa: "WhatsApp",
    lblTg: "Telegram",
    lblPhone: "Телефон",
    defaultEmailSubject: "Запрос расчёта — China Dianzan Foundry",
    defaultGreeting: "Здравствуйте! Просим рассчитать стоимость и сроки изготовления отливок/броней по нашему запросу.",
    formHint: "После открытия окна прикрепите файл чертежа (PDF/DWG/STEP) прямо в сообщении.",
    msgEmailOpened: "Открываем почту на sales@dianzanfoundry.com — или отправьте через:",
    msgGmailLabel: "Открыть Gmail в браузере",
    msgOpened: "Сообщение готово, открываем выбранный канал связи.",
    msgCopied: "Текст запроса скопирован в буфер обмена.",
    footerCopy: "China Dianzan Foundry & Machinery · Промпарк Дугоу, г. Гунъи, пров. Хэнань, КНР",
    footerTop: "Наверх",
  },
  es: {
    pageTitle: "China Dianzan Foundry | Repuestos de Desgaste para Chancadoras y CNC Bajo Plano",
    brandName: "China Dianzan Foundry",
    brandLoc: "Gongyi, Henan · China",
    navMatcher: "Compatibilidad",
    navGallery: "Planta (14)",
    navTrust: "NDA y Calidad",
    navRfq: "Cotización",
    headerEmail: "Email",
    headerWa: "WhatsApp",
    heroTitle: "Repuestos de Desgaste y Piezas CNC — Bajo Plano",
    heroLead:
      "Fundición directa en Henan, China con torno vertical CNC propio. Fabricamos mantos, cóncavos, mandíbulas en Mn13/Mn18/Mn22, barras Cr26 y bombas de pulpa estrictamente según su plano 2D/3D o número de parte.",
    specLabelAlloys: "Aleaciones",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "Mecanizado CNC",
    specValTolerance: "±0,01 mm Torno Vertical",
    specLabelLead: "Plazo y NDA",
    specValLead: "15–25 Días · Sin marcas ajenas",
    ctaQuote: "Enviar Plano para Cotizar",
    ctaCatalog: "Descargar Catálogo (PDF)",
    vidTab1: "Tratamiento Térmico",
    vidTab2: "Fundición y CNC",
    vidCap1: "Mantos de chancadora Mn18Cr2 saliendo del horno hacia temple en agua.",
    vidCap2: "Recorrido real por planta: colada, piezas terminadas y embalaje de exportación.",
    photoCapStage1: "Mecanizado vertical CNC de mantos cónicos y engranajes",
    photoCapStage2: "Cajas de exportación listas para despacho marítimo",
    series1Sub: "Rec: Mn18Cr2 / Mn22 · ±0,01 mm",
    series2Sub: "Rec: Mn18Cr2 / Cr26 · Alto Impacto",
    series3Sub: "Rec: 110G13L / Mn18Cr2 · Repuestos",
    series4Sub: "Rec: Mn18Cr2 · Móviles y Symons",
    matchHeading: "Buscador de Chancadora y Aleación",
    matchSub: "Seleccione una marca de chancadora o línea de piezas para validar aleación, tolerancia CNC y marcado confidencial NDA.",
    tabMetso: "Metso HP / C",
    tabSandvik: "Sandvik CH / CJ",
    tabCis: "SMD / KSD / KMD",
    tabTerex: "Terex / Symons",
    tabPumps: "Bombas y Válvulas",
    lblRecAlloy: "Aleación Recomendada",
    lblMachining: "Tolerancia CNC",
    lblLeadTime: "Plazo e Incoterms",
    lblNdaMark: "Marcado NDA",
    lblCoveredModels: "Modelos y Piezas Cubiertas",
    btnPrefillRfq: "Cargar en Formulario de Cotización",
    idx1Title: "01 Acero Austenítico al Manganeso",
    idx1Desc: "Mn13Cr2, Mn18Cr2 y Mn22Cr2 templados en agua para endurecimiento por impacto en granito, basalto y minería de cobre/hierro.",
    idx2Title: "02 Hierro Alto Cromo y Aceros Aleados",
    idx2Desc: "Hierro blanco Cr20 / Cr26 / Cr27 y aceros 316L, 2205 Duplex, 42CrMo, WCB para barras de impacto, bombas de pulpa y válvulas.",
    idx3Title: "03 Fundición NDA y Torno Vertical CNC",
    idx3Desc: "Fundición sin logotipos de terceros o con su código de parte bajo NDA, mecanizada internamente a ±0,01 mm.",
    idx3Tag: "Piezas de 200–5.000 kg · ISO IT6–IT7",
    thProcess: "Proceso / Material",
    thGrades: "Grados Estándar",
    thParts: "Aplicaciones Típicas",
    thQc: "Respaldo de Calidad",
    tr1Col1: "Acero al Manganeso",
    tr1Col3: "Mandíbulas, mantos, cóncavos, revestimientos giratorios",
    tr1Col4: "Registro de temple + reporte espectrométrico",
    tr2Col1: "Hierro Alto Cromo",
    tr2Col3: "Barras de impacto, impulsores y volutas para pulpa",
    tr2Col4: "Espectrómetro + prueba de dureza HRC",
    tr3Col1: "Acero Inoxidable y Aleado",
    tr3Col3: "Cuerpos de válvula, carcasas, bridas y microfusión",
    tr3Col4: "Certificado químico 3.1 y reporte dimensional",
    tr4Col1: "Mecanizado CNC Vertical",
    tr4Col3: "Asientos cónicos, engranajes, ejes y bujes de bronce",
    tr4Col4: "Fotos de control con micrómetro y galgas",
    galHeading: "Galería Real de Planta y Despacho (14 Fotos)",
    galSub: "Fotografías reales sin retoques del taller de mecanizado, tratamiento térmico y embalaje de exportación.",
    fltAll: "Todas (14)",
    fltJaw: "Mandíbulas",
    fltCone: "Mantos y Cóncavos",
    fltHammer: "Barras y Martillos",
    fltPrecision: "CNC y Precisión",
    galCap1: "Torno vertical CNC mecanizando mantos azules, engranajes y cajas de madera.",
    galCap2: "Cóncavos naranjas zunchados para exportación junto a anillos mecanizados.",
    galCap3: "Área de inspección con barras de alto cromo, placas de mandíbula y mantos.",
    galCap4: "Placas de mandíbula Mn18Cr2 estibadas tras esmerilado y control dimensional.",
    galCap5: "Mandíbulas fijas y móviles listas para chancadoras Metso C y SMD.",
    galCap6: "Lote de mandíbulas al manganeso antes del embalaje en madera.",
    galCap7: "Zona de despacho con puente grúa y placas corrugadas listas para contenedor.",
    galCap8: "Cono interno de manto torneado con CNC mostrando asiento metálico preciso.",
    galCap9: "Mantos y cóncavos de distintos diámetros en inspección previa a pintura.",
    galCap10: "Barras de impacto y martillos de alto cromo ordenados por colada.",
    galCap11: "Martillos y fundiciones pesadas en piso de inspección de calidad.",
    galCap12: "Juegos terminados de barras de impacto y piezas aleadas para exportación.",
    galCap13: "Componentes de bombas, válvulas y soportes industriales fundidos y torneados.",
    galCap14: "Piezas complejas en acero inoxidable y aleado con acabado CNC de precisión.",
    trustHeading: "Protocolo de Transparencia y Cotización por Plano",
    trustSub: "Cada orden de prueba cuenta con respaldo técnico verificable antes del pago final.",
    t1Title: "Video en Vivo desde Planta",
    t1Desc: "Agende videollamada por WhatsApp o Telegram para ver la colada, temple o torneado CNC en vivo.",
    t2Title: "Reporte de Espectrómetro",
    t2Desc: "Cada colada incluye análisis químico verificando el porcentaje exacto de Mn y Cr.",
    t3Title: "Pesaje Real en Báscula",
    t3Desc: "Pesamos cada pieza terminada con foto de báscula antes de cerrar las cajas de exportación.",
    t4Title: "Listo para SGS / BV y NDA",
    t4Desc: "Inspección de terceros bienvenida en fábrica; confidencialidad total sin logos ajenos.",
    wf1Title: "1. Envíe su plano o número de parte",
    wf1Desc: "Comparta PDF, DWG, STEP o modelo exacto por email, WhatsApp o Telegram.",
    wf2Title: "2. Peso y cotización en 24 horas",
    wf2Desc: "Confirmamos peso unitario, aleación, alcance CNC y precio EXW / FOB / CIF.",
    wf3Title: "3. Colada, temple y control CNC",
    wf3Desc: "Reporte espectrométrico y fotografías de medidas antes del embalaje.",
    wf4Title: "4. Pesaje y despacho a puerto",
    wf4Desc: "Cajas de madera certificadas para exportación directo a su forwarder o puerto.",
    lblFactory: "Planta de Producción",
    valFactory: "Parque Industrial Dugou, Gongyi, Henan, China",
    lblEmail: "Email de Exportación",
    rfqFormTitle: "Solicitar Cotización Bajo Plano",
    rfqBadge: "Respuesta Directa de Fábrica en 24h",
    lblPart: "Pieza / Chancadora / Nº de Plano",
    phPart: "Ej.: Manto HP300, Mandíbula C125 o Nº de parte",
    lblMaterial: "Grado de Material",
    optMn18: "Mn18Cr2 / 110G13L Alto Manganeso",
    optMn13: "Mn13Cr2 Manganeso Estándar",
    optMn22: "Mn22Cr2 Uso Severo",
    optCr: "Cr20 / Cr26 / Cr27 Hierro Alto Cromo",
    optSS: "304 / 316L / 2205 Duplex Inoxidable",
    optAlloy: "WCB / 40Cr / 42CrMo Acero Aleado",
    optIron: "Hierro Dúctil / Bronce",
    lblMarking: "Marcado de Fundición",
    optNdaNoMark: "Sin logos de terceros (Neutro)",
    optCustomMark: "Código de su empresa bajo NDA",
    optBrandMark: "Marcado estándar China Dianzan",
    lblQty: "Cantidad y Puerto Destino",
    phQty: "Ej.: 8 juegos / CIF Antofagasta o Callao",
    lblContact: "Nombre, Empresa y Email / WhatsApp",
    phContact: "Ej.: Carlos, Minera del Sur (+56 / ...)",
    lblNotes: "Notas de Mecanizado y Plano",
    phNotes: "Pieza en bruto o acabado CNC ±0,01 mm, formato PDF/DWG/STEP...",
    btnSendWa: "Enviar por WhatsApp",
    btnSendEmail: "Abrir Borrador Email",
    btnSendTg: "Telegram",
    btnCopy: "Copiar Texto",
    btnCopyEmail: "Copiar",
    btnCopiedShort: "¡Copiado!",
    lblWa: "WhatsApp",
    lblTg: "Telegram",
    lblPhone: "Teléfono Directo",
    defaultEmailSubject: "Solicitud de Cotización — China Dianzan Foundry",
    defaultGreeting: "Hola equipo de China Dianzan Foundry, por favor envíennos cotización para nuestros repuestos o planos.",
    formHint: "Adjunte su archivo PDF/DWG/STEP directamente dentro de WhatsApp o su correo.",
    msgEmailOpened: "Abriendo correo para sales@dianzanfoundry.com — o envíe desde:",
    msgGmailLabel: "Abrir Gmail Web",
    msgOpened: "Solicitud preparada en el canal seleccionado.",
    msgCopied: "Texto de cotización copiado.",
    footerCopy: "China Dianzan Foundry & Machinery · Gongyi, Henan, China",
    footerTop: "Volver arriba",
  },
  ar: {
    pageTitle: "مسبك China Dianzan | قطع غيار الكسارات المقاومة للتآكل والتشغيل CNC",
    brandName: "China Dianzan Foundry",
    brandLoc: "غونغيي، خنان · الصين",
    navMatcher: "توافق الكسارات",
    navGallery: "معرض المصنع (14)",
    navTrust: "الجودة والسرية",
    navRfq: "طلب عرض سعر",
    headerEmail: "البريد",
    headerWa: "واتساب",
    heroTitle: "سبائك مقاومة للتآكل وتشغيل CNC — بدقة حسب رسمك الهندسي",
    heroLead:
      "مسبك فولاذ مباشر وورشة خراطة رأسية CNC في مقاطعة خنان بالصين. نصنع بطانات الكسارات Mn13/Mn18/Mn22، قضبان الصدم عالية الكروم، ومسبوكات المضخات والصمامات طبقاً للرسومات الهندسية 2D/3D أو أرقام القطع الأصلية.",
    specLabelAlloys: "درجات السبائك",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "دقة التشغيل CNC",
    specValTolerance: "±0.01 مم مخارط رأسية",
    specLabelLead: "مدة التسليم والسرية",
    specValLead: "15–25 يوم · صب وفق NDA",
    ctaQuote: "أرسل الرسم لعرض سعر خلال 24 ساعة",
    ctaCatalog: "تحميل الكتالوج (PDF)",
    vidTab1: "المعالجة الحرارية والتبريد",
    vidTab2: "جولة الصب وورشة CNC",
    vidCap1: "خروج مخاريط سحق Mn18Cr2 من فرن المعالجة الحرارية إلى التبريد المائي.",
    vidCap2: "توثيق حقيقي من المصنع: الأفران والقطع المشغولة والتغليف للتصدير.",
    photoCapStage1: "تشغيل دقيق للأسطح المخروطية والتروس على المخارط الرأسية CNC",
    photoCapStage2: "صناديق خشبية مجهزة للشحن البحري",
    series1Sub: "مقترح: Mn18Cr2 / Mn22 · ±0.01 مم",
    series2Sub: "مقترح: Mn18Cr2 / Cr26 · للعمل الشاق",
    series3Sub: "مقترح: 110G13L / Mn18Cr2",
    series4Sub: "مقترح: Mn18Cr2 · للكسارات المتنقلة",
    matchHeading: "مطابق طراز الكسارة والسبائك الهندسية",
    matchSub: "اختر فئة الكسارة أو المضخات للاطلاع الفوري على السبيكة الموصى بها ودقة CNC وخيارات النقش السري NDA.",
    tabMetso: "Metso HP / C",
    tabSandvik: "Sandvik CH / CJ",
    tabCis: "SMD / KSD / KMD",
    tabTerex: "Terex / Symons",
    tabPumps: "المضخات والصمامات",
    lblRecAlloy: "السبيكة الموصى بها",
    lblMachining: "دقة التشغيل",
    lblLeadTime: "مدة الإنتاج والشحن",
    lblNdaMark: "النقش والسرية NDA",
    lblCoveredModels: "الموديلات والقطع المتوافقة",
    btnPrefillRfq: "تعبئة نموذج طلب السعر بهذه المواصفات",
    idx1Title: "01 فولاذ المنغنيز الأوستنيتي",
    idx1Desc: "سبائك Mn13Cr2 و Mn18Cr2 و Mn22Cr2 المعالجة بالماء لزيادة الصلابة مع الصدمات في محاجر الجرانيت والبازلت.",
    idx2Title: "02 حديد عالي الكروم وسبائك خاصة",
    idx2Desc: "حديد أبيض Cr20/Cr26/Cr27 وفولاذ 316L و Duplex 2205 لمراوح مضخات الملاط وقضبان الصدم والصمامات.",
    idx3Title: "03 صب بدون شعار خارجي وتشغيل CNC",
    idx3Desc: "صب وفق اتفاقية سرية برقم الرسم الخاص بالعميل دون علامات مصانع أخرى مع تشغيل داخلي بدقة ±0.01 مم.",
    idx3Tag: "مسبوكات 200–5,000 كجم · ISO IT6–IT7",
    thProcess: "العملية / المادة",
    thGrades: "الدرجات القياسية",
    thParts: "القطع النموذجية",
    thQc: "شهادات الفحص",
    tr1Col1: "صب فولاذ المنغنيز",
    tr1Col3: "ألواح الفك، المخاريط، الحلقات المقعرة، بطانات الكسارات",
    tr1Col4: "سجل المعالجة الحرارية + تحليل الطيف",
    tr2Col1: "حديد عالي الكروم",
    tr2Col3: "قضبان الصدم ومراوح وبطانات مضخات الملاط",
    tr2Col4: "تحليل طيفي + اختبار صلابة HRC",
    tr3Col1: "فولاذ مقاوم للصدأ وسبائكي",
    tr3Col3: "هياكل الصمامات، حوامل الماكينات، الفلنجات",
    tr3Col4: "شهادة كيميائية 3.1 + قياسات الأبعاد",
    tr4Col1: "تشغيل وخراطة CNC رأسية",
    tr4Col3: "أسطح تثبيت المخاريط، التروس، الأعمدة، الجلب البرونزية",
    tr4Col4: "صور قياسات الميكرومتر قبل التعبئة",
    galHeading: "معرض المصنع الحقيقي والشحنات (14 صورة)",
    galSub: "صور حقيقية بدون تعديل من صالة الخراطة الرأسية CNC والمعالجة الحرارية وساحة تجهيز التصدير.",
    fltAll: "الكل (14)",
    fltJaw: "ألواح الفك",
    fltCone: "البطانات المخروطية",
    fltHammer: "قضبان الصدم والمطارق",
    fltPrecision: "تشغيل CNC ودقة",
    galCap1: "خراطة CNC رأسية لبطانات الكسارات المخروطية مع التروس وصناديق التصدير.",
    galCap2: "حلقات مخروطية برتقالية مربوطة للشحن مع حواف جلوس مشغولة بدقة CNC.",
    galCap3: "ساحة الفحص لتجهيز قضبان الصدم عالية الكروم وألواح الفك للشحن.",
    galCap4: "ألواح فك Mn18Cr2 مسننة جاهزة بعد الفحص والتشطيب.",
    galCap5: "فكوك ثابتة ومتحركة متوافقة مع كسارات Metso C و SMD.",
    galCap6: "مجموعة فكوك مصبوبة ومصنفة قبل التعبئة في صناديق خشبية.",
    galCap7: "قسم الشحن وتجهيز الطلبات بالرافعات الجسرية قبل التحميل.",
    galCap8: "التجويف الداخلي للمخروط المشغول على مخرطة CNC الرأسية.",
    galCap9: "مخاريط وحلقات بأحجام متعددة خلال الفحص النهائي للأبعاد.",
    galCap10: "قضبان صدم ومطارق عالية الكروم مفروزة حسب رقم الصبة.",
    galCap11: "مطارق سحق ومسبوكات ثقيلة على منصات الفحص في المصنع.",
    galCap12: "أطقم كاملة من قضبان الصدم وقطع السبائك الجاهزة للتصدير.",
    galCap13: "مسبوكات دقيقة للمضخات الصناعية والصمامات والهياكل الميكانيكية.",
    galCap14: "قطع فولاذية مقاومة للصدأ وسبائكية مشغولة بدقة CNC.",
    trustHeading: "بروتوكول شفافية الطلب التجريبي وطلب السعر",
    trustSub: "نقدم إثباتاً ميدانياً موثقاً لكل شحنة أولى قبل سداد الرصيد النهائي.",
    t1Title: "معاينة فيديو مباشرة من المصنع",
    t1Desc: "احجز مكالمة فيديو عبر واتساب أو تيليغرام لمشاهدة الصب أو المعالجة الحرارية مباشرة.",
    t2Title: "تقرير تحليل طيفي معتمد",
    t2Desc: "يرفق بكل دفعة صهر تقرير مطياف يؤكد النسب الكيميائية لسبائك Mn18Cr2 / 110G13L.",
    t3Title: "صور الوزن الفعلي على الميزان",
    t3Desc: "يتم وزن القطع المصبوبة على موازين معايرة وإرسال الصور قبل الإغلاق في الصناديق.",
    t4Title: "جاهز لفحص SGS / BV وسرية NDA",
    t4Desc: "نرحب بمفتشي SGS أو Bureau Veritas في المصنع مع صب خالٍ من الشعارات حسب الطلب.",
    wf1Title: "1. أرسل الرسم الهندسي أو رقم القطعة",
    wf1Desc: "أرسل PDF أو DWG أو STEP أو طراز الكسارة عبر البريد أو واتساب أو تيليغرام.",
    wf2Title: "2. تسعير المصنع والوزن خلال 24 ساعة",
    wf2Desc: "نؤكد الوزن الصافي ونوع السبيكة وسعر المصنع EXW أو FOB أو CIF للميناء.",
    wf3Title: "3. الصب والمعالجة وفحص CNC",
    wf3Desc: "تقرير المطياف وصور فحص الأبعاد الداخلية قبل التغليف.",
    wf4Title: "4. الوزن الفعلي والتعبئة للتصدير",
    wf4Desc: "صناديق خشبية مدخنة ومحمية جاهزة لوكيل الشحن أو الميناء المحدد.",
    lblFactory: "موقع المصنع",
    valFactory: "المنطقة الصناعية دوغو، غونغيي، خنان، الصين",
    lblEmail: "بريد التصدير الرسمي",
    lblWa: "واتساب المباشر",
    lblTg: "تيليغرام",
    rfqFormTitle: "إرسال مواصفات الرسم لطلب عرض سعر",
    rfqBadge: "رد مباشر من المصنع خلال 24 ساعة",
    lblPart: "اسم القطعة / طراز الكسارة / رقم الرسم",
    phPart: "مثال: بطانة HP300 أو فك C125",
    lblMaterial: "نوع السبيكة",
    optMn18: "فولاذ منغنيز عالي Mn18Cr2 / 110G13L",
    optMn13: "فولاذ منغنيز قياسي Mn13Cr2",
    optMn22: "فولاذ منغنيز فائق التحمل Mn22Cr2",
    optCr: "حديد عالي الكروم Cr20 / Cr26 / Cr27",
    optSS: "فولاذ مقاوم للصدأ 304 / 316L / 2205",
    optAlloy: "فولاذ كربوني وسبائكي WCB / 42CrMo",
    optIron: "حديد مطيل / برونز",
    lblMarking: "تفضيل النقش والعلامة",
    optNdaNoMark: "بدون أي شعارات خارجية (محايد)",
    optCustomMark: "نقش رقم رسم العميل وفق NDA",
    optBrandMark: "نقش China Dianzan القياسي",
    lblQty: "الكمية وميناء الوصول",
    phQty: "مثال: 6 أطقم / CIF الدمام أو جدة",
    lblContact: "الاسم والشركة والبريد أو الواتساب",
    phContact: "مثال: أحمد، شركة المحاجر (+966...)",
    lblNotes: "ملاحظات التشغيل والرسم",
    phNotes: "صب خام أو تشطيب CNC ±0.01 مم، صيغة الملف PDF/DWG/STEP...",
    btnSendWa: "إرسال عبر واتساب",
    btnSendEmail: "فتح مسودة بريد إلكتروني",
    btnSendTg: "تيليغرام",
    btnCopy: "نسخ النص",
    btnCopyEmail: "نسخ",
    btnCopiedShort: "تم النسخ!",
    lblWa: "واتساب المباشر",
    lblTg: "تيليغرام",
    lblPhone: "الهاتف المباشر",
    defaultEmailSubject: "طلب عرض سعر — China Dianzan Foundry",
    defaultGreeting: "مرحباً فريق China Dianzan Foundry، نرجو تزويدنا بعرض سعر لقطع غيار الكسارات أو الرسومات الهندسية.",
    formHint: "أرفق ملف الرسم PDF/DWG/STEP مباشرة داخل نافذة واتساب أو البريد الإلكتروني.",
    msgEmailOpened: "تم فتح البريد إلى sales@dianzanfoundry.com — أو أرسل عبر:",
    msgGmailLabel: "فتح Gmail على الويب",
    msgOpened: "تم تجهيز نص الطلب وفتح القناة المختارة.",
    msgCopied: "تم نسخ تفاصيل طلب التسعير.",
    footerCopy: "China Dianzan Foundry & Machinery · غونغيي، خنان، الصين",
    footerTop: "العودة للأعلى",
  },
};

let currentLang = "en";
let currentCrusher = "metso";
let currentGalleryFilter = "all";
let visibleLightboxTriggers = [];
let lightboxIdx = 0;

function resolveAssetPath(relPath) {
  const prefix = document.documentElement.dataset.assetPrefix || "";
  return prefix + relPath;
}

function getDict() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.en;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = "en";
  currentLang = lang;
  const dict = getDict();

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (dict.pageTitle) document.title = dict.pageTitle;

  try {
    localStorage.setItem("dianzan_lang", lang);
  } catch (_) {}

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  const dl = document.getElementById("catalogDownloadLink");
  if (dl) {
    dl.setAttribute("href", resolveAssetPath(SITE_CONFIG.catalogs[lang] || SITE_CONFIG.catalogs.en));
  }

  refreshDirectContactLinks(dict);

  const activeVidBtn = document.querySelector(".video-tab.active");
  if (activeVidBtn) {
    const vid = SITE_CONFIG.videos[activeVidBtn.dataset.videoId];
    const capEl = document.getElementById("videoCaption");
    if (vid && capEl && dict[vid.captionKey]) capEl.textContent = dict[vid.captionKey];
  }

  renderCrusherPanel(currentCrusher);
}

function renderCrusherPanel(key) {
  if (!CRUSHER_DATA[key]) key = "metso";
  currentCrusher = key;
  const entry = CRUSHER_DATA[key];
  const loc = entry[currentLang] || entry.en;

  document.querySelectorAll(".matcher-tab").forEach((btn) => {
    const isSelected = btn.dataset.crusher === key;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-selected", String(isSelected));
  });

  document.querySelectorAll(".series-strip-btn").forEach((btn) => {
    const isSelected = btn.dataset.crusher === key;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt("matchTitle", loc.title);
  setTxt("matchSummary", loc.summary);
  setTxt("matchAlloy", loc.alloy);
  setTxt("matchTolerance", loc.tolerance);
  setTxt("matchLead", loc.lead);
  setTxt("matchNda", loc.nda);

  const list = document.getElementById("matchModelsList");
  if (list) {
    list.innerHTML = "";
    loc.models.forEach((m) => {
      const li = document.createElement("li");
      li.textContent = m;
      list.appendChild(li);
    });
  }
}

function initCrusherMatcher() {
  document.querySelectorAll(".matcher-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderCrusherPanel(btn.dataset.crusher));
  });

  document.querySelectorAll(".series-strip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderCrusherPanel(btn.dataset.crusher);
      const target = document.getElementById("matcher");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.getElementById("prefillRfqBtn")?.addEventListener("click", () => {
    const entry = CRUSHER_DATA[currentCrusher];
    const loc = entry[currentLang] || entry.en;
    const partInput = document.getElementById("partName");
    const matSelect = document.getElementById("materialGrade");
    if (partInput) partInput.value = loc.prefillPart;
    if (matSelect && loc.prefillMaterial) matSelect.value = loc.prefillMaterial;
    const rfq = document.getElementById("rfq");
    if (rfq) rfq.scrollIntoView({ behavior: "smooth", block: "start" });
    partInput?.focus({ preventScroll: true });
  });
}

function initVideoTabs() {
  const tabs = document.querySelectorAll(".video-tab");
  const video = document.getElementById("workshopVideo");
  const source = document.getElementById("workshopVideoSource");
  const caption = document.getElementById("videoCaption");
  if (!tabs.length || !video || !source) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cfg = SITE_CONFIG.videos[tab.dataset.videoId];
      if (!cfg) return;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      video.pause();
      source.src = resolveAssetPath(cfg.src);
      video.poster = resolveAssetPath(cfg.poster);
      video.load();
      video.play().catch(() => {});
      const dict = getDict();
      if (caption && dict[cfg.captionKey]) caption.textContent = dict[cfg.captionKey];
    });
  });
}

function refreshVisibleTriggers() {
  visibleLightboxTriggers = Array.from(document.querySelectorAll(".gallery-card"))
    .filter((card) => !card.hidden)
    .map((card) => card.querySelector(".gallery-trigger"))
    .filter(Boolean);
}

function initGalleryFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".gallery-card");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentGalleryFilter = btn.dataset.filter || "all";
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const match = currentGalleryFilter === "all" || card.dataset.category === currentGalleryFilter;
        card.hidden = !match;
      });
      refreshVisibleTriggers();
    });
  });
  refreshVisibleTriggers();
}

function initLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  let lastTrigger = null;

  function renderLightboxAt(idx) {
    if (!visibleLightboxTriggers.length || !img || !cap) return;
    lightboxIdx = (idx + visibleLightboxTriggers.length) % visibleLightboxTriggers.length;
    const btn = visibleLightboxTriggers[lightboxIdx];
    const innerImg = btn.querySelector("img");
    img.src = btn.dataset.img || (innerImg ? innerImg.src : "");
    img.alt = innerImg ? innerImg.alt : "";
    const dict = getDict();
    cap.textContent = dict[btn.dataset.captionKey] || (innerImg ? innerImg.alt : "");
  }

  function closeBox() {
    if (!box) return;
    box.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  document.querySelectorAll(".gallery-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!box) return;
      refreshVisibleTriggers();
      const idx = visibleLightboxTriggers.indexOf(btn);
      lastTrigger = btn;
      renderLightboxAt(idx >= 0 ? idx : 0);
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });

  prevBtn?.addEventListener("click", () => renderLightboxAt(lightboxIdx - 1));
  nextBtn?.addEventListener("click", () => renderLightboxAt(lightboxIdx + 1));
  closeBtn?.addEventListener("click", closeBox);
  box?.addEventListener("click", (e) => {
    if (e.target === box) closeBox();
  });
  document.addEventListener("keydown", (e) => {
    if (!box || box.hidden) return;
    if (e.key === "Escape") closeBox();
    else if (e.key === "ArrowLeft") renderLightboxAt(lightboxIdx - 1);
    else if (e.key === "ArrowRight") renderLightboxAt(lightboxIdx + 1);
  });
}

function refreshDirectContactLinks(dict) {
  const greeting = encodeURIComponent(dict.defaultGreeting || "");
  const subject = encodeURIComponent(dict.defaultEmailSubject || "Quote Request — China Dianzan Foundry");

  document.querySelectorAll("[data-config-email-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${greeting}`);
    if (!el.querySelector("[data-i18n]")) {
      el.textContent = SITE_CONFIG.email;
    }
  });
  document.querySelectorAll("[data-config-wa]").forEach((el) => {
    el.setAttribute("href", `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${greeting}`);
  });
  document.querySelectorAll("[data-config-tg]").forEach((el) => {
    el.setAttribute("href", `https://t.me/${SITE_CONFIG.telegramHandle}?text=${greeting}`);
  });
  document.querySelectorAll("[data-config-tel]").forEach((el) => {
    el.setAttribute("href", `tel:+${SITE_CONFIG.whatsappDigits}`);
  });
}

function initRfqActions() {
  const feedback = document.getElementById("formFeedback");

  function setStatus(msg, gmailHref) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.add("ok");
    if (gmailHref) {
      const link = document.createElement("a");
      link.href = gmailHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "feedback-link";
      link.textContent = getDict().msgGmailLabel || "Open Gmail Web";
      feedback.appendChild(link);
    }
  }

  function buildPayload() {
    const part = document.getElementById("partName")?.value.trim() || "";
    const material = document.getElementById("materialGrade")?.value || "";
    const marking = document.getElementById("castingMark")?.value || "";
    const qty = document.getElementById("quantity")?.value.trim() || "";
    const contact = document.getElementById("buyerContact")?.value.trim() || "";
    const notes = document.getElementById("notes")?.value.trim() || "";
    const dict = getDict();

    if (!part && !contact && !qty && !notes) {
      return {
        part: dict.defaultEmailSubject || "Crusher Wear Parts",
        text: `${dict.defaultGreeting}\n• ${dict.lblMaterial || "Alloy"}: ${material}\n• ${dict.lblMarking || "Marking"}: ${marking}`,
      };
    }

    const linesByLang = {
      ru: [
        "Запрос расчёта (China Dianzan Foundry):",
        `• Деталь / Модель: ${part || "-"}`,
        `• Материал: ${material}`,
        `• Клеймение: ${marking}`,
        `• Объём / Порт: ${qty || "-"}`,
        `• Контакт: ${contact || "-"}`,
        `• Примечание: ${notes || "-"}`,
        "(Прикреплю чертёж в следующем сообщении)",
      ],
      es: [
        "Solicitud de Cotización (China Dianzan Foundry):",
        `• Pieza / Modelo: ${part || "-"}`,
        `• Aleación: ${material}`,
        `• Marcado: ${marking}`,
        `• Cantidad / Puerto: ${qty || "-"}`,
        `• Contacto: ${contact || "-"}`,
        `• Notas: ${notes || "-"}`,
        "(Adjuntaré el plano PDF/DWG/STEP a continuación)",
      ],
      ar: [
        "طلب عرض سعر (China Dianzan Foundry):",
        `• القطعة / الطراز: ${part || "-"}`,
        `• السبيكة: ${material}`,
        `• العلامة: ${marking}`,
        `• الكمية / الميناء: ${qty || "-"}`,
        `• بيانات التواصل: ${contact || "-"}`,
        `• ملاحظات: ${notes || "-"}`,
        "(سيتم إرفاق الرسم الهندسي PDF/DWG/STEP)",
      ],
    };

    const lines = linesByLang[currentLang] || [
      "Drawing Quote Request (China Dianzan Foundry):",
      `• Part / Model: ${part || "-"}`,
      `• Material: ${material}`,
      `• Marking: ${marking}`,
      `• Qty / Port: ${qty || "-"}`,
      `• Contact: ${contact || "-"}`,
      `• Notes: ${notes || "-"}`,
      "(Will attach PDF/DWG/STEP drawing next)",
    ];

    return { part: part || "Crusher Wear Parts", text: lines.join("\n") };
  }

  document.getElementById("sendWaBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    setStatus(getDict().msgOpened);
    window.open(`https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(payload.text)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendEmailBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    const subject = encodeURIComponent(`RFQ: ${payload.part}`);
    const body = encodeURIComponent(payload.text);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE_CONFIG.email)}&su=${subject}&body=${body}`;
    setStatus(getDict().msgEmailOpened || getDict().msgOpened, gmailUrl);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_CONFIG.email).catch(() => {});
    }
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  });

  document.getElementById("sendTgBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    setStatus(getDict().msgOpened);
    window.open(`https://t.me/${SITE_CONFIG.telegramHandle}?text=${encodeURIComponent(payload.text)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyRfqBtn")?.addEventListener("click", async () => {
    const payload = buildPayload();
    try {
      await navigator.clipboard.writeText(payload.text);
      setStatus(getDict().msgCopied);
    } catch (_) {
      setStatus(payload.text);
    }
  });

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    const dict = getDict();
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
    } catch (_) {}
    copyEmailBtn.textContent = dict.btnCopiedShort || "Copied!";
    setTimeout(() => {
      copyEmailBtn.textContent = getDict().btnCopyEmail || "Copy";
    }, 2000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  refreshDirectContactLinks(getDict());

  initCrusherMatcher();
  initVideoTabs();
  initGalleryFilter();
  initLightbox();
  initRfqActions();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const pageDefault = document.documentElement.dataset.defaultLang || "en";
  let initial = pageDefault;
  if (urlLang && TRANSLATIONS[urlLang]) {
    initial = urlLang;
  } else if (pageDefault === "en") {
    try {
      const saved = localStorage.getItem("dianzan_lang");
      if (saved && TRANSLATIONS[saved]) initial = saved;
    } catch (_) {}
  }
  setLanguage(initial);
});
