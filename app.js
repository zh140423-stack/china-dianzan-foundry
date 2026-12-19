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
    alloyTag: "Mn18Cr2 / Mn22Cr2 · CNC Fit",
    en: {
      title: "Metso Nordberg HP & C Series Compatibility",
      summary: "Drop-in mantles, bowl liners, jaw plates, and cheek plates water-quenched in austenitic manganese steel and precision-turned on vertical CNC lathes.",
      alloy: "Mn18Cr2 / Mn22Cr2 (Hard-rock granite & basalt)",
      tolerance: "Machined to drawing tolerances (CNC)",
      lead: "Typical 15–25 Days · Confirmed by Drawing",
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
      tolerance: "ЧПУ проточка посадки по допускам чертежа",
      lead: "Обычно 15–25 дней · Уточняется по чертежу",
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
      tolerance: "Mecanizado CNC según tolerancias del plano",
      lead: "Plazo típico 15–25 días · Según plano",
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
      tolerance: "تشغيل CNC حسب سماحات الرسم الهندسي",
      lead: "15–25 يوم تسليم تقريباً حسب الرسم",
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
      tolerance: "CNC tapered bore & seating to drawing",
      lead: "Typical 15–25 Days · Confirmed by Drawing",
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
      tolerance: "ЧПУ обработка посадки по допускам чертежа",
      lead: "Обычно 15–25 дней · Уточняется по чертежу",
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
      tolerance: "Acabado CNC en asiento según plano",
      lead: "Plazo típico 15–25 días · Según plano",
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
      tolerance: "تشغيل CNC لأسطح التثبيت حسب الرسم",
      lead: "15–25 يوم تسليم تقريباً حسب الرسم",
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
      summary: "Direct foundry supply of jaw plates and cone mantles/concaves for CIS quarries and tender distributors in 110G13L, Mn13Cr2 or Mn18Cr2.",
      alloy: "110G13L / Mn13Cr2 / Mn18Cr2 Upgraded Alloy",
      tolerance: "Ready-to-fit Cast & CNC-Turned Seating",
      lead: "15–25 Days · FCA Border / CIF Port",
      nda: "Casting Strictly with Buyer Mark (e.g. IS / Drawing #)",
      models: [
        "Jaw Plates: SMD-108, SMD-109, SMD-110, SMD-111, SMD-118",
        "Cone Liners: KSD-1200, KMD-1200, KSD-1750, KMD-1750, KSD/KMD-2200",
        "Gyratory & Impact Hammers: KKD / SMD-75, SMD-86",
      ],
      prefillPart: "KSD-1750 / SMD-110 Liners",
      prefillMaterial: "110G13L",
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
      prefillPart: "Броня КСД-1750 / Плита СМД-110",
      prefillMaterial: "110G13L",
    },
    es: {
      title: "Chancadoras Estándar CIS: Series SMD y KSD / KMD",
      summary: "Placas de mandíbula y mantos cónicos en 110G13L / Mn18Cr2 para operaciones de áridos y distribuidores de repuestos.",
      alloy: "110G13L / Mn13Cr2 / Mn18Cr2",
      tolerance: "Mecanizado CNC en caras de asiento",
      lead: "15–25 días EXW / FOB",
      nda: "Marcado confidencial según plano del comprador",
      models: [
        "Mandíbulas: SMD-108, SMD-109, SMD-110, SMD-111",
        "Conos: KSD/KMD-1200, KSD/KMD-1750, KSD/KMD-2200",
        "Piezas bajo plano o muestra física",
      ],
      prefillPart: "Forros KSD-1750 / SMD-110",
      prefillMaterial: "110G13L",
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
      prefillMaterial: "110G13L",
    },
  },
  terex: {
    seriesLabel: "Terex / Symons / Pegson",
    alloyTag: "Mn18Cr2 · High-Cr · Alloy",
    en: {
      title: "Terex Pegson, Finlay, Powerscreen & Symons Cone Parts",
      summary: "Jaw dies, cone mantles, concaves, and high-chrome blow bars engineered for mobile and stationary crushers.",
      alloy: "Mn18Cr2 / Cr26 / Martensitic Ceramic-Matrix",
      tolerance: "CNC seating faces & weight match to drawing",
      lead: "Typical 15–25 Days · Confirmed by Drawing",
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
      tolerance: "ЧПУ проточка посадки по чертежу",
      lead: "Обычно 15–25 дней · Уточняется по чертежу",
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
      tolerance: "Torneado CNC según tolerancias del plano",
      lead: "Plazo típico 15–25 días · Según plano",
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
      tolerance: "تشغيل CNC للأسطح حسب الرسم",
      lead: "15–25 يوم تسليم تقريباً حسب الرسم",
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
      summary: "High-chrome Cr26/Cr27 impellers and volute liners, stainless/duplex valve bodies, GB/T 3077 42CrMo/40Cr alloy steel shafts, and CNC-turned bronze sleeves.",
      alloy: "Cr26/Cr27 · Stainless 304/316L/2205 · Alloy 40Cr/42CrMo",
      tolerance: "Turned & bored strictly to 2D/3D drawing tolerances",
      lead: "Typical 15–25 Days · Rough Blanks or Finished Assemblies",
      nda: "Full 3.1 Chemistry & Bore-Gauge Inspection Log",
      models: [
        "Slurry Pumps: High-Cr impellers, throatbush, volute liners",
        "Valves & Flanges: WCB, CF8M (316), 2205 Duplex stainless",
        "Alloy & CNC: 42CrMo / 40Cr shafts, bronze bushings, bevel gears",
      ],
      prefillPart: "Slurry pump impeller",
      prefillMaterial: "Cr27",
    },
    ru: {
      title: "Насосы, клапаны, валы и точное литьё по чертежам",
      summary: "Рабочие колеса шламовых насосов (Cr26/Cr27), корпуса клапанов из нержавейки 316L/2205, валы из стали 42CrMo/40Cr (GB/T 3077), шестерни и втулки по 2D/3D.",
      alloy: "Cr26/Cr27 · Нержавейка 304/316L/2205 · 40Cr/42CrMo · Бронза",
      tolerance: "ЧПУ точение и расточка по допускам чертежа",
      lead: "Обычно 15–25 дней · Заготовки или готовые детали",
      nda: "Паспорт химсостава 3.1 и фото замеров нутромером",
      models: [
        "Шламовые насосы: рабочие колеса, улитки, бронедиски Cr27",
        "Арматура: корпуса клапанов 316L / 2205 Duplex / WCB",
        "Привод: валы 42CrMo / 40Cr, шестерни, бронзовые втулки",
      ],
      prefillPart: "Рабочее колесо шламового насоса",
      prefillMaterial: "Cr27",
    },
    es: {
      title: "Bombas de Pulpa Cr27, Válvulas y Ejes Mecanizados CNC",
      summary: "Impulsores y volutas en alto cromo Cr27, cuerpos de válvula 316L/2205, aceros estructurales 42CrMo/40Cr y engranajes/ejes mecanizados según plano.",
      alloy: "Cr26/Cr27 · Inox 316L/2205 · Acero Aleado 42CrMo/WCB",
      tolerance: "Mecanizado CNC o en bruto según plano",
      lead: "Plazo típico 15–25 días · Según plano",
      nda: "Certificado químico 3.1 y control dimensional",
      models: [
        "Bombas de pulpa: impulsores, revestimientos de voluta Cr27",
        "Válvulas y bridas: Inox 316L / 2205 / WCB",
        "Transmisión CNC: ejes 42CrMo, engranajes, bujes de bronce",
      ],
      prefillPart: "Impulsor de bomba de lodos",
      prefillMaterial: "Cr27",
    },
    ar: {
      title: "مضخات الملاط Cr27 وهياكل الصمامات وأعمدة CNC",
      summary: "مراوح وبطانات مضخات Cr27، هياكل صمامات 316L/Duplex، وأعمدة وتروس من فولاذ 42CrMo/40Cr مشغولة CNC حسب الرسم.",
      alloy: "Cr26/Cr27 · ستانلس 316L/2205 · فولاذ 42CrMo/WCB",
      tolerance: "تشغيل دقيق CNC حسب سماحات الرسم",
      lead: "15–25 يوم تسليم تقريباً حسب الرسم",
      nda: "تقرير فحص كيميائي وأبعاد كامل قبل الشحن",
      models: [
        "قطع مضخات الملاط Cr27",
        "هياكل صمامات 316L / Duplex / WCB",
        "تروس وأعمدة 42CrMo وجلب برونزية حسب الرسم",
      ],
      prefillPart: "دفاعة مضخة ملاط",
      prefillMaterial: "Cr27",
    },
  },
};

const TRANSLATIONS = {
  en: {
    guideOrder: "Send the part number, drawing, quantity and destination.",
    guideDetails: "Full specifications",
    guideClose: "Close",
    pageTitle: "China Dianzan Foundry | Custom Crusher Wear Parts & CNC Castings",
    brandName: "China Dianzan Foundry",
    brandLoc: "Gongyi, Henan · China",
    navMatcher: "Crusher Match",
    navGallery: "Workshop",
    navTrust: "NDA & QC",
    navRfq: "Direct RFQ",
    headerEmail: "Email",
    headerWa: "WhatsApp",
    heroTitle: "Crusher wear parts & CNC castings",
    heroLead: "We cast and machine jaw plates, cone liners, blow bars and pump parts in Henan, China. Send a drawing, part number or stock list for a quote.",
    specLabelAlloys: "Wear & Alloy Grades",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "In-House Machining",
    specValTolerance: "CNC Turning & Boring to Drawing",
    specLabelLead: "Production & Casting",
    specValLead: "Typical 15–25 Days · NDA",
    ctaQuote: "Request a quote",
    ctaCatalog: "2026 catalog · PDF",
    vidTab1: "Heat Treatment & Quench",
    vidTab2: "Pouring & CNC Tour",
    vidCap1: "Mn18Cr2 cone crusher mantles exiting heat-treatment furnace before water quenching.",
    vidCap2: "Workshop inspection: melting floor, finished manganese castings, and crated export orders.",
    photoCapStage1: "Vertical CNC lathe boring finished cone mantles & heavy drive gears",
    photoCapStage2: "Crated export frames staged for container dispatch",
    series1Sub: "Rec: Mn18Cr2 / Mn22 · CNC Fit",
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
    idx1Desc: "Water-quenched Mn13Cr2, Mn18Cr2, and Mn22Cr2 / 110G13L work-hardening liners engineered for granite, basalt, and iron ore impact.",
    idx2Title: "02 High-Chrome, Stainless & Alloy Steels",
    idx2Desc: "Cr20 / Cr26 / Cr27 white irons, stainless/duplex (304, 316L, 2205), and structural alloy steels (WCB, 40Cr, 42CrMo GB/T 3077) for blow bars, pumps, and shafts.",
    idx3Title: "03 NDA Custom Marking & Vertical CNC",
    idx3Desc: "Cast strictly with zero third-party logos or stamped with your own drawing number under NDA, machined in-house to your drawing tolerances.",
    idx3Tag: "200–5,000 kg Castings · Spec Checked",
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
    tr3Col1: "Stainless (304/316L/2205) & Alloy Steel",
    tr3Col3: "Valve housings, 42CrMo/40Cr shafts, pump casings, brackets",
    tr3Col4: "Heat-batch 3.1 chemical & dimension log",
    tr4Col1: "Vertical CNC Turning & Boring",
    tr4Col2: "Machined to drawing tolerances",
    tr4Col3: "Cone seating faces, drive gears, splines, bronze bushings",
    tr4Col4: "Caliper & bore-gauge photo verification",
    prodGridHeading: "Dedicated Casting & Wear Part Lines",
    prodGridSub: "Explore dedicated product specs, supported OEM crusher models, and drawing checklists by category.",
    prodCardCta: "View Specs & Order Guide →",
    galHeading: "Workshop & shipping gallery",
    galSub: "Select a photo to see the full detail. The hammer pair opens one view at a time.",
    fltAll: "All",
    fltJaw: "Jaw Plates",
    fltCone: "Cone Liners",
    fltHammer: "Wear parts",
    fltPrecision: "Machining & castings",
    galCap1: "Blue cone liners beside the vertical lathe.",
    galCap2: "Orange liner segments secured with steel straps.",
    galCap3: "Jaw plates stacked by size, with the tooth profiles visible.",
    galCap4: "Pallets of jaw plates strapped down on a truck.",
    galCap5: "Crusher hammers with machined pin bores.",
    galCap6: "Blow bars strapped to a wooden pallet.",
    galCap7: "Round and rectangular castings packed in a wooden crate.",
    galCap8: "Heavy roller assembly with timber protection around the shaft.",
    galCap9: "Large cylindrical casting with upper and lower flanges.",
    galCap10: "Ribbed casting and machined cylindrical section in the workshop.",
    galCap11: "Machined sleeves of different diameters on the shop floor.",
    galCap12: "Flanged components with stepped bores and bolt holes.",
    galCap13: "Machined brake discs stacked by the inspection bench.",
    galCap14: "Cast component with a raised rib and hexagonal opening.",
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
    optMn18: "Mn18Cr2 Upgraded High-Manganese (18% Mn)",
    optMn13: "Mn13Cr2",
    optMn22: "Mn22Cr2 Heavy-Duty High Manganese",
    optSS: "304 / 316L stainless · 2205 duplex",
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
    phNotes: "Rough blank or finish CNC per drawing, format (PDF/DWG/STEP)...",
    sendWithFile: "Send with file via FormSubmit",
    btnSubmitOnline: "Submit Online Inquiry",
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
    formHint: "Attach files manually in email, WhatsApp or Telegram.",
    msgOnlineSending: "Sending inquiry to sales@dianzanfoundry.com...",
    msgOnlineSent: "Inquiry accepted. We will reply using the contact details provided.",
    msgOnlineErr: "Online send failed — please use Email Draft or WhatsApp below.",
    msgNeedContact: "Please enter your Email or WhatsApp contact so we can reply with your quote.",
    msgEmailOpened: "Opening your email app for sales@dianzanfoundry.com — or send via:",
    msgGmailLabel: "Open Gmail Web",
    msgOpened: "Prepared message and opened your selected channel.",
    msgCopied: "Specification copied to clipboard.",
    footerCopy: "China Dianzan Foundry & Machinery · Dugou Industrial Park, Gongyi, Henan, China",
    footerTop: "Back to top",
    dealerLink: "Dealer supply",
    dealerTitle: "Supply for dealers & repair shops",
    dealerText: "Quoting a tender or restocking several models? Send your parts list with quantities, delivery point and bid deadline. Tell us if you need neutral castings, your own part numbers or an NDA. We’ll review each item against your drawings.",
    dealerAction: "Request a batch quote",
    dealerPart: "Multiple parts — see list",
    unknownGrade: "Per drawing / mixed grades / please advise",
    fileLabel: "Add a drawing, photo or parts list (optional)",
    filePolicy: "Submitting this form with a file sends it through FormSubmit. For confidential drawings or larger files, email us directly.",
    fileLimits: "One file up to 10 MB",
    fileError: "Choose a non-empty file in a listed format within the size limit.",
    clearFile: "Remove file",
    fileWait: "Finish submission on FormSubmit. Wait for confirmation before sending again.",
    needPart: "Enter a model, part number or attach a file.",
    optGost: "110G13L (110Г13Л) · GOST",
    line0Tag: "Mn13Cr2 / Mn18Cr2 / 110G13L",
    line0Name: "Jaw Crusher Plates",
    line0Desc: "Fixed & swing jaw dies for Metso C-series, Sandvik CJ, and CIS SMD-108/109/110/111.",
    line1Tag: "Mn18Cr2 / Mn22Cr2 · CNC Bore",
    line1Name: "Cone Crusher Liners",
    line1Desc: "Mantles & bowl liners for Metso HP/GP, Sandvik CH/CS, Symons, and KSD/KMD-1750.",
    line2Tag: "Cr20 / Cr26 / Cr27 White Iron",
    line2Name: "High-Chrome Wear Parts",
    line2Desc: "Impactor blow bars, quarry hammers, and slurry pump impellers & volutes.",
    line3Tag: "316L / 2205 · 42CrMo · WCB · NDA",
    line3Name: "Custom CNC Castings",
    line3Desc: "200–5,000 kg castings & finish-machined shafts/housings to 2D/3D buyer drawings.",
    fltHeavy: "Heavy components",
    galCap15: "Rows of cast hammers on the workshop floor.",
    hammerPair: "Crusher hammers in batches and a close-up of the pin bores.",
    galYokes: "Driveshaft yokes and a coupling ring.",
    galBrackets: "A batch of cast brackets with machined bores.",
    castingTrio: "Driveshaft yokes, cast brackets and a ribbed casting.",
  },
  ru: {
    guideOrder: "Укажите номер детали, чертёж, количество и пункт доставки.",
    guideDetails: "Все характеристики",
    guideClose: "Закрыть",
    pageTitle: "Литейный завод China Dianzan | Брони СМД, КСД/КМД, Metso и детали по чертежам",
    brandName: "China Dianzan Foundry",
    brandLoc: "Гунъи, Хэнань · Китай",
    navMatcher: "Подбор дробилки",
    navGallery: "Фото цеха",
    navTrust: "NDA и контроль",
    navRfq: "Запрос расчёта",
    headerEmail: "Почта",
    headerWa: "WhatsApp",
    heroTitle: "Брони дробилок и литьё с обработкой на ЧПУ",
    heroLead: "Отливаем и обрабатываем щековые плиты, конусные брони, била и детали насосов в Хэнани, Китай. Для расчёта пришлите чертёж, номер детали или список позиций.",
    specLabelAlloys: "Сплавы и стали",
    specValAlloys: "110Г13Л / Mn18Cr2 · Cr27 · 316L",
    specLabelTolerance: "Мехобработка ЧПУ",
    specValTolerance: "ЧПУ проточка по чертежу",
    specLabelLead: "Срок и отгрузка",
    specValLead: "Обычно 15–25 дней · NDA",
    ctaQuote: "Запросить цену",
    ctaCatalog: "Каталог 2026 · PDF",
    vidTab1: "Термообработка и закалка",
    vidTab2: "Плавка и ЧПУ цех",
    vidCap1: "Выход броней конусных дробилок Mn18Cr2 из печи на резкую закалку в воде.",
    vidCap2: "Реальный цех: индукционная плавка, готовые отливки и экспортная упаковка.",
    photoCapStage1: "Точная проточка посадочных мест на карусельном станке с ЧПУ",
    photoCapStage2: "Готовые партии в деревянных ящиках перед погрузкой",
    series1Sub: "Реком.: Mn18Cr2 / Mn22 · ЧПУ",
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
    idx2Title: "02 Хромистый чугун, нержавейка и сталь 42CrMo",
    idx2Desc: "Чугун Cr20 / Cr26 / Cr27, нержавейка (304, 316L, 2205 Duplex) и конструкционные стали (WCB, 40Cr, 42CrMo по GB/T 3077) для бил, насосов и валов.",
    idx3Title: "03 Литьё без чужих клейм и ЧПУ проточка",
    idx3Desc: "Отливаем без сторонних логотипов или ставим ваш артикул (например, «ИС») по договору NDA; проточка конуса по допускам вашего чертежа.",
    idx3Tag: "200–5000 кг · Замеры по чертежу",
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
    tr3Col1: "Нержавейка (304/316L/2205) и конструкционная сталь",
    tr3Col3: "Корпуса клапанов, валы 42CrMo/40Cr, фланцы, детали по чертежам",
    tr3Col4: "Сертификат химсостава 3.1 и лист замеров",
    tr4Col1: "Токарно-карусельная и ЧПУ обработка",
    tr4Col2: "По допускам чертежа (ЧПУ)",
    tr4Col3: "Посадочные поверхности броней, валы, шестерни, бронзовые втулки",
    tr4Col4: "Фотоконтроль нутромером и штангенциркулем",
    prodGridHeading: "Отдельные разделы по видам литья и запчастей",
    prodGridSub: "Откройте нужное направление, чтобы посмотреть перечень моделей ДРО, марки стали и порядок расчёта по чертежам.",
    prodCardCta: "Характеристики и заказ по чертежу →",
    galHeading: "Цех и отгрузка",
    galSub: "Нажмите на фото, чтобы увеличить его. Каждый снимок молотков открывается отдельно.",
    fltAll: "Все",
    fltJaw: "Щековые плиты",
    fltCone: "Конусные брони",
    fltHammer: "Износостойкие детали",
    fltPrecision: "Мехобработка и литьё",
    galCap1: "Синие брони конусной дробилки у карусельного станка.",
    galCap2: "Оранжевые секции футеровки, стянутые стальной лентой.",
    galCap3: "Щековые плиты в штабелях. Видны разные профили зубьев.",
    galCap4: "Поддоны со щековыми плитами в кузове грузовика.",
    galCap5: "Молотки дробилки с обработанными отверстиями под пальцы.",
    galCap6: "Била на деревянном поддоне со стальной обвязкой.",
    galCap7: "Круглые и прямоугольные отливки в деревянном ящике.",
    galCap8: "Валок в сборе с деревянной защитой вала.",
    galCap9: "Крупная цилиндрическая отливка с верхним и нижним фланцами.",
    galCap10: "Отливка с рёбрами жёсткости и обработанной цилиндрической частью.",
    galCap11: "Обработанные втулки разных диаметров в цехе.",
    galCap12: "Фланцевые детали со ступенчатой расточкой и отверстиями под болты.",
    galCap13: "Обработанные тормозные диски у контрольного стола.",
    galCap14: "Литая деталь с ребром и шестигранным отверстием.",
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
    optMn18: "Mn18Cr2 усиленная высокомарганцовистая (18% Mn)",
    optMn13: "Mn13Cr2",
    optMn22: "Mn22Cr2 сверхпрочная марганцовистая",
    optSS: "304 / 316L нержавеющая · 2205 дуплекс",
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
    phNotes: "Заготовка или чистовая ЧПУ обработка по чертежу (PDF/DWG/STEP)...",
    sendWithFile: "Отправить с файлом через FormSubmit",
    btnSubmitOnline: "Отправить заявку на сайте",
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
    formHint: "В почте, WhatsApp и Telegram прикрепите файлы вручную.",
    msgOnlineSending: "Отправляем заявку на sales@dianzanfoundry.com...",
    msgOnlineSent: "Заявка принята. Ответим по указанным контактам.",
    msgOnlineErr: "Не удалось отправить с сайта — используйте «Открыть в Почте» или WhatsApp ниже.",
    msgNeedContact: "Укажите, пожалуйста, ваш Email или WhatsApp, чтобы мы могли отправить расчёт.",
    msgEmailOpened: "Открываем почту на sales@dianzanfoundry.com — или отправьте через:",
    msgGmailLabel: "Открыть Gmail в браузере",
    msgOpened: "Сообщение готово, открываем выбранный канал связи.",
    msgCopied: "Текст запроса скопирован в буфер обмена.",
    footerCopy: "China Dianzan Foundry & Machinery · Промпарк Дугоу, г. Гунъи, пров. Хэнань, КНР",
    footerTop: "Наверх",
    dealerLink: "Для дилеров",
    dealerTitle: "Поставки для дилеров и ремонтных предприятий",
    dealerText: "Готовите тендер или пополняете склад? Пришлите перечень деталей, количество, пункт доставки и срок подачи предложения. Укажите, нужны ли отливки без маркировки, ваш номер детали или соглашение о конфиденциальности. Проверим каждую позицию по чертежам.",
    dealerAction: "Запросить расчёт по списку",
    dealerPart: "Несколько позиций по списку",
    unknownGrade: "По чертежу / разные марки / требуется подбор",
    fileLabel: "Чертёж, фото или список деталей (необязательно)",
    filePolicy: "Файл передаётся через FormSubmit только при отправке заявки на сайте. Конфиденциальные чертежи и большие файлы отправляйте напрямую на почту.",
    fileLimits: "Один файл до 10 МБ",
    fileError: "Выберите непустой файл указанного формата в пределах допустимого размера.",
    clearFile: "Удалить файл",
    fileWait: "Завершите отправку в FormSubmit. Дождитесь подтверждения перед повторной отправкой.",
    needPart: "Укажите модель, номер детали или приложите файл.",
    optGost: "110Г13Л · ГОСТ",
    line0Tag: "110Г13Л / Mn18Cr2 / Mn22Cr2",
    line0Name: "Щековые дробящие плиты",
    line0Desc: "Неподвижные и подвижные щёки для СМД-108/109/110/111, Metso C-серии и Sandvik CJ.",
    line1Tag: "Mn18Cr2 / Mn22Cr2 · ЧПУ расточка",
    line1Name: "Брони конусных дробилок",
    line1Desc: "Подвижные и неподвижные конусы для КСД/КМД-1200/1750/2200, Metso HP и Sandvik CH.",
    line2Tag: "Cr20 / Cr26 / Cr27 чугун",
    line2Name: "Била и детали из Cr26/Cr27",
    line2Desc: "Била роторных дробилок, молотки и рабочие колеса шламовых насосов Cr27.",
    line3Tag: "316L / 2205 · 42CrMo · WCB · NDA",
    line3Name: "Литьё и ЧПУ по чертежам",
    line3Desc: "Отливки 200–5000 кг, валы 42CrMo и корпуса клапанов строго по вашим чертежам.",
    fltHeavy: "Крупные детали",
    galCap15: "Партия литых молотков в цехе.",
    hammerPair: "Партия молотков дробилки и отверстия под пальцы крупным планом.",
    galYokes: "Вилки карданного вала и соединительное кольцо.",
    galBrackets: "Партия литых кронштейнов с обработанными отверстиями.",
    castingTrio: "Карданные вилки, литые кронштейны и отливка с ребром жёсткости.",
  },
  es: {
    guideOrder: "Indique la referencia, la cantidad y el destino. Puede adjuntar un plano o una foto.",
    guideDetails: "Ficha completa en inglés",
    guideClose: "Cerrar",
    pageTitle: "China Dianzan Foundry | Repuestos de Desgaste para Chancadoras y CNC Bajo Plano",
    brandName: "China Dianzan Foundry",
    brandLoc: "Gongyi, Henan · China",
    navMatcher: "Compatibilidad",
    navGallery: "Taller",
    navTrust: "NDA y Calidad",
    navRfq: "Cotización",
    headerEmail: "Email",
    headerWa: "WhatsApp",
    heroTitle: "Piezas de desgaste y fundición CNC",
    heroLead: "Fabricamos placas de mandíbula, mantos, barras de impacto y piezas de bombas en Henan, China. Envíenos un plano, una referencia o una lista para cotizar.",
    specLabelAlloys: "Aleaciones",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "Mecanizado CNC",
    specValTolerance: "Torneado CNC según plano",
    specLabelLead: "Plazo y NDA",
    specValLead: "Típico 15–25 Días · NDA",
    ctaQuote: "Pedir cotización",
    ctaCatalog: "Catálogo 2026 · PDF",
    vidTab1: "Tratamiento Térmico",
    vidTab2: "Fundición y CNC",
    vidCap1: "Mantos de chancadora Mn18Cr2 saliendo del horno hacia temple en agua.",
    vidCap2: "Recorrido real por planta: colada, piezas terminadas y embalaje de exportación.",
    photoCapStage1: "Mecanizado vertical CNC de mantos cónicos y engranajes",
    photoCapStage2: "Cajas de exportación listas para despacho marítimo",
    series1Sub: "Rec: Mn18Cr2 / Mn22 · CNC",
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
    idx2Title: "02 Hierro Alto Cromo, Inox y Aceros 42CrMo",
    idx2Desc: "Hierro blanco Cr20 / Cr26 / Cr27, aceros inoxidables (304, 316L, 2205 Duplex) y aceros aleados (WCB, 40Cr, 42CrMo GB/T 3077) para barras, bombas y ejes.",
    idx3Title: "03 Fundición NDA y Torno Vertical CNC",
    idx3Desc: "Fundición sin logotipos de terceros o con su código de parte bajo NDA, mecanizada internamente según las tolerancias de su plano.",
    idx3Tag: "Piezas de 200–5.000 kg · Control dimensional",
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
    tr3Col3: "Cuerpos de válvula, ejes 42CrMo, carcasas y bridas",
    tr3Col4: "Certificado químico 3.1 y reporte dimensional",
    tr4Col1: "Mecanizado CNC Vertical",
    tr4Col2: "Según tolerancias del plano",
    tr4Col3: "Asientos cónicos, engranajes, ejes y bujes de bronce",
    tr4Col4: "Fotos de control con micrómetro y galgas",
    prodGridHeading: "Líneas Especializadas de Fundición y Desgaste",
    prodGridSub: "Consulte especificaciones de placas de mandíbula, mantos cónicos, barras Cr26 y piezas CNC bajo plano.",
    prodCardCta: "Ver Especificaciones →",
    galHeading: "Taller y expediciones",
    galSub: "Seleccione una foto para ampliarla. Cada imagen de los martillos se abre por separado.",
    fltAll: "Todas",
    fltJaw: "Mandíbulas",
    fltCone: "Mantos y Cóncavos",
    fltHammer: "Piezas de desgaste",
    fltPrecision: "Mecanizado y fundición",
    galCap1: "Revestimientos de cono azules junto al torno vertical.",
    galCap2: "Segmentos de revestimiento naranjas sujetos con flejes de acero.",
    galCap3: "Placas de mandíbula apiladas por tamaño con distintos perfiles de dientes.",
    galCap4: "Palés de placas de mandíbula sujetos en el camión.",
    galCap5: "Martillos de trituradora con orificios mecanizados para pasadores.",
    galCap6: "Barras de impacto flejadas sobre un palé de madera.",
    galCap7: "Piezas fundidas redondas y rectangulares en una caja de madera.",
    galCap8: "Rodillo montado con protección de madera alrededor del eje.",
    galCap9: "Pieza cilíndrica fundida con bridas superior e inferior.",
    galCap10: "Pieza fundida con nervaduras y sección cilíndrica mecanizada.",
    galCap11: "Casquillos mecanizados de distintos diámetros en el taller.",
    galCap12: "Piezas con brida, mandrinado escalonado y orificios para pernos.",
    galCap13: "Discos de freno mecanizados junto al puesto de inspección.",
    galCap14: "Pieza fundida con nervadura y orificio hexagonal.",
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
    optMn18: "Mn18Cr2 Alto Manganeso Reforzado (18% Mn)",
    optMn13: "Mn13Cr2",
    optMn22: "Mn22Cr2 Uso Severo",
    optSS: "304 / 316L inoxidable · 2205 dúplex",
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
    phNotes: "Pieza en bruto o acabado CNC según plano, formato PDF/DWG/STEP...",
    sendWithFile: "Enviar archivo mediante FormSubmit",
    btnSubmitOnline: "Enviar Consulta Online",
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
    formHint: "Adjunte los archivos manualmente en el correo, WhatsApp o Telegram.",
    msgOnlineSending: "Enviando consulta a sales@dianzanfoundry.com...",
    msgOnlineSent: "Consulta recibida. Responderemos a los datos de contacto indicados.",
    msgOnlineErr: "Error al enviar — use Borrador Email o WhatsApp abajo.",
    msgNeedContact: "Ingrese su Email o WhatsApp para poder enviarle la cotización.",
    msgEmailOpened: "Abriendo correo para sales@dianzanfoundry.com — o envíe desde:",
    msgGmailLabel: "Abrir Gmail Web",
    msgOpened: "Solicitud preparada en el canal seleccionado.",
    msgCopied: "Texto de cotización copiado.",
    footerCopy: "China Dianzan Foundry & Machinery · Gongyi, Henan, China",
    footerTop: "Volver arriba",
    dealerLink: "Distribuidores",
    dealerTitle: "Suministro para distribuidores y talleres",
    dealerText: "¿Prepara una licitación o repone existencias para varios modelos? Envíenos la lista de piezas con cantidades, destino y fecha límite. Indique si necesita piezas sin marca, su propia numeración o un acuerdo de confidencialidad. Revisaremos cada partida según los planos.",
    dealerAction: "Cotizar una lista de piezas",
    dealerPart: "Varias piezas según lista",
    unknownGrade: "Según plano / varias calidades / por definir",
    fileLabel: "Adjuntar plano, foto o lista de piezas (opcional)",
    filePolicy: "Solo el envío en línea transfiere el archivo a través de FormSubmit. Envíe los planos confidenciales o archivos grandes directamente por correo.",
    fileLimits: "Un archivo de hasta 10 MB",
    fileError: "Elija un archivo no vacío del formato y tamaño indicados.",
    clearFile: "Quitar archivo",
    fileWait: "Complete el envío en FormSubmit. Espere la confirmación antes de reenviar.",
    needPart: "Indique un modelo o referencia, o adjunte un archivo.",
    optGost: "110G13L (110Г13Л) · GOST",
    line0Tag: "Mn13Cr2 / Mn18Cr2 / 110G13L",
    line0Name: "Placas de mandíbula",
    line0Desc: "Placas fijas y móviles para Metso C, Sandvik CJ y SMD-108/109/110/111.",
    line1Tag: "Mn18Cr2 / Mn22Cr2 · CNC",
    line1Name: "Revestimientos de cono",
    line1Desc: "Mantos y cóncavos para Metso HP/GP, Sandvik CH/CS, Symons y KSD/KMD.",
    line2Tag: "Cr20 / Cr26 / Cr27",
    line2Name: "Piezas de alto cromo",
    line2Desc: "Barras de impacto, martillos, impulsores y volutas de bombas de lodos.",
    line3Tag: "316L / 2205 · 42CrMo · WCB",
    line3Name: "Fundición y mecanizado CNC",
    line3Desc: "Piezas fundidas de 200 a 5.000 kg, ejes y carcasas mecanizados según plano.",
    fltHeavy: "Piezas de gran tamaño",
    galCap15: "Lote de martillos fundidos en el taller.",
    hammerPair: "Lote de martillos y detalle de los orificios para pasadores.",
    galYokes: "Horquillas de transmisión y anillo de acoplamiento.",
    galBrackets: "Lote de soportes fundidos con orificios mecanizados.",
    castingTrio: "Horquillas de transmisión, soportes fundidos y una pieza fundida con nervadura.",
  },
  ar: {
    guideOrder: "حدّد رقم القطعة والكمية والوجهة. يمكنك إرفاق رسم أو صورة.",
    guideDetails: "المواصفات الكاملة بالإنجليزية",
    guideClose: "إغلاق",
    pageTitle: "مسبك China Dianzan | قطع غيار الكسارات المقاومة للتآكل والتشغيل CNC",
    brandName: "China Dianzan Foundry",
    brandLoc: "غونغيي، خنان · الصين",
    navMatcher: "توافق الكسارات",
    navGallery: "صور المصنع",
    navTrust: "الجودة والسرية",
    navRfq: "طلب عرض سعر",
    headerEmail: "البريد",
    headerWa: "واتساب",
    heroTitle: "قطع تآكل الكسارات والمسبوكات المشغّلة CNC",
    heroLead: "نصنع ألواح الفك وبطانات الكسارات المخروطية وقضبان الصدم وقطع المضخات في خنان بالصين. أرسل رسمًا أو رقم القطعة أو قائمة للحصول على عرض سعر.",
    specLabelAlloys: "درجات السبائك",
    specValAlloys: "Mn13 / Mn18 / Mn22 · Cr27 · 316L",
    specLabelTolerance: "دقة التشغيل CNC",
    specValTolerance: "تشغيل CNC حسب الرسم",
    specLabelLead: "مدة التسليم والسرية",
    specValLead: "15–25 يوم تقريباً · NDA",
    ctaQuote: "اطلب عرض سعر",
    ctaCatalog: "كتالوج 2026 · PDF",
    vidTab1: "المعالجة الحرارية والتبريد",
    vidTab2: "جولة الصب وورشة CNC",
    vidCap1: "خروج مخاريط سحق Mn18Cr2 من فرن المعالجة الحرارية إلى التبريد المائي.",
    vidCap2: "توثيق حقيقي من المصنع: الأفران والقطع المشغولة والتغليف للتصدير.",
    photoCapStage1: "تشغيل دقيق للأسطح المخروطية والتروس على المخارط الرأسية CNC",
    photoCapStage2: "صناديق خشبية مجهزة للشحن البحري",
    series1Sub: "مقترح: Mn18Cr2 / Mn22 · CNC",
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
    idx2Title: "02 حديد عالي الكروم وفولاذ مقاوم للصدأ و 42CrMo",
    idx2Desc: "حديد أبيض Cr20/Cr26/Cr27 وفولاذ مقاوم للصدأ (304/316L/2205) وفولاذ سبائكي إنشائي (WCB/40Cr/42CrMo) لقضبان الصدم والمضخات والصمامات.",
    idx3Title: "03 صب بدون شعار خارجي وتشغيل CNC",
    idx3Desc: "صب وفق اتفاقية سرية برقم الرسم الخاص بالعميل دون علامات مصانع أخرى مع تشغيل داخلي حسب سماحات الرسم.",
    idx3Tag: "مسبوكات 200–5,000 كجم · فحص أبعاد",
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
    tr3Col3: "هياكل الصمامات، أعمدة 42CrMo، حوامل الماكينات والفلنجات",
    tr3Col4: "شهادة كيميائية 3.1 + قياسات الأبعاد",
    tr4Col1: "تشغيل وخراطة CNC رأسية",
    tr4Col2: "حسب سماحات الرسم الهندسي",
    tr4Col3: "أسطح تثبيت المخاريط، التروس، الأعمدة، الجلب البرونزية",
    tr4Col4: "صور قياسات الميكرومتر قبل التعبئة",
    prodGridHeading: "خطوط الإنتاج المتخصصة والسبائك",
    prodGridSub: "استعرض الصفحات التفصيلية لألواح الفك والمخاريط وقضبان الصدم والمسبوكات حسب الرسم.",
    prodCardCta: "عرض المواصفات والطلب →",
    galHeading: "الورشة والشحن",
    galSub: "اضغط على الصورة لتكبيرها. يمكنك فتح كل صورة من صور المطارق على حدة.",
    fltAll: "الكل",
    fltJaw: "ألواح الفك",
    fltCone: "البطانات المخروطية",
    fltHammer: "قطع التآكل",
    fltPrecision: "تشغيل ومسبوكات",
    galCap1: "بطانات مخروطية زرقاء بجوار المخرطة الرأسية.",
    galCap2: "بطانات برتقالية مثبتة بأشرطة فولاذية.",
    galCap3: "ألواح فك مكدّسة حسب المقاس مع ظهور أشكال الأسنان.",
    galCap4: "منصات ألواح الفك المثبتة على الشاحنة.",
    galCap5: "مطارق كسّارة بفتحات مشغّلة للمحاور.",
    galCap6: "قضبان صدم مربوطة على منصة خشبية.",
    galCap7: "مسبوكات دائرية ومستطيلة في صندوق خشبي.",
    galCap8: "أسطوانة مجمّعة مع حماية خشبية حول العمود.",
    galCap9: "مسبوكة أسطوانية كبيرة بشفتين علوية وسفلية.",
    galCap10: "مسبوكة بأضلاع تقوية وجزء أسطواني مشغّل في الورشة.",
    galCap11: "جلب مشغّلة بأقطار مختلفة في الورشة.",
    galCap12: "قطع ذات شفات وتجويفات متدرجة وثقوب للمسامير.",
    galCap13: "أقراص مكابح مشغّلة بجوار طاولة الفحص.",
    galCap14: "قطعة مصبوبة بضلع بارز وفتحة سداسية.",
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
    optMn18: "فولاذ منغنيز عالي مقوى Mn18Cr2",
    optMn13: "Mn13Cr2",
    optMn22: "فولاذ منغنيز فائق التحمل Mn22Cr2",
    optSS: "304 / 316L مقاوم للصدأ · 2205 دوبلكس",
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
    phNotes: "صب خام أو تشطيب CNC حسب الرسم، صيغة الملف PDF/DWG/STEP...",
    sendWithFile: "إرسال الملف عبر FormSubmit",
    btnSubmitOnline: "إرسال الطلب مباشرة",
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
    formHint: "أرفق الملفات يدويًا في البريد أو واتساب أو تيليجرام.",
    msgOnlineSending: "جارٍ إرسال الطلب إلى sales@dianzanfoundry.com...",
    msgOnlineSent: "تم استلام طلبك وسنرد عبر بيانات الاتصال المقدمة.",
    msgOnlineErr: "تعذر الإرسال المباشر — يرجى الإرسال عبر البريد الإلكتروني أو واتساب أدناه.",
    msgNeedContact: "يرجى إدخال بريدك الإلكتروني أو رقم الواتساب حتى نتمكن من إرسال عرض السعر.",
    msgEmailOpened: "تم فتح البريد إلى sales@dianzanfoundry.com — أو أرسل عبر:",
    msgGmailLabel: "فتح Gmail على الويب",
    msgOpened: "تم تجهيز نص الطلب وفتح القناة المختارة.",
    msgCopied: "تم نسخ تفاصيل طلب التسعير.",
    footerCopy: "China Dianzan Foundry & Machinery · غونغيي، خنان، الصين",
    footerTop: "العودة للأعلى",
    dealerLink: "للموزعين",
    dealerTitle: "توريد للموزعين وورش الصيانة",
    dealerText: "هل تجهّز عرضًا لمناقصة أو تجدّد مخزون قطع الغيار؟ أرسل قائمة القطع والكميات ووجهة التسليم والموعد النهائي. حدّد إن كنت تحتاج إلى قطع بلا علامة أو أرقامك الخاصة أو اتفاقية سرية. سنراجع كل بند وفقًا لرسوماتك.",
    dealerAction: "اطلب تسعير قائمة القطع",
    dealerPart: "قطع متعددة حسب القائمة",
    unknownGrade: "حسب الرسم أو عدة درجات أو حسب التوصية",
    fileLabel: "أرفق رسمًا أو صورة أو قائمة قطع (اختياري)",
    filePolicy: "يُنقل الملف عبر FormSubmit فقط عند إرسال الطلب من الموقع. أرسل الرسومات السرية أو الملفات الكبيرة مباشرة إلى بريدنا.",
    fileLimits: "ملف واحد حتى 10 ميغابايت",
    fileError: "اختر ملفًا غير فارغ بالصيغة والحجم المحددين.",
    clearFile: "إزالة الملف",
    fileWait: "أكمل الإرسال في FormSubmit وانتظر التأكيد قبل إعادة الإرسال.",
    needPart: "أدخل الطراز أو رقم القطعة أو أرفق ملفًا.",
    optGost: "110G13L (110Г13Л) · GOST",
    line0Tag: "Mn13Cr2 / Mn18Cr2 / 110G13L",
    line0Name: "ألواح الكسارات الفكية",
    line0Desc: "ألواح ثابتة ومتحركة لطرازات Metso C وSandvik CJ وSMD-108/109/110/111.",
    line1Tag: "Mn18Cr2 / Mn22Cr2 · CNC",
    line1Name: "بطانات الكسارات المخروطية",
    line1Desc: "بطانات للمخاريط والأوعية لطرازات Metso HP/GP وSandvik CH/CS وSymons وKSD/KMD.",
    line2Tag: "Cr20 / Cr26 / Cr27",
    line2Name: "قطع مقاومة للتآكل عالية الكروم",
    line2Desc: "قضبان صدم ومطارق ودفّاعات وأغلفة مضخات الملاط.",
    line3Tag: "316L / 2205 · 42CrMo · WCB",
    line3Name: "مسبوكات وتشغيل CNC",
    line3Desc: "مسبوكات بوزن 200 إلى 5000 كجم وأعمدة وأغلفة مشغّلة حسب الرسم.",
    fltHeavy: "قطع ثقيلة",
    galCap15: "صفوف من المطارق المصبوبة في الورشة.",
    hammerPair: "دفعة من مطارق الكسّارة وتفاصيل فتحات المحاور.",
    galYokes: "شوك أعمدة نقل الحركة وحلقة توصيل.",
    galBrackets: "مجموعة من الحوامل المصبوبة ذات فتحات مشغّلة آليًا.",
    castingTrio: "شوك أعمدة نقل الحركة وحوامل مصبوبة وقطعة مصبوبة بضلع تقوية.",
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

// Product pages have dedicated English and Russian URLs. Spanish and Arabic
// buyers see a local order guide before choosing the full English datasheet.
function setProductLinks(lang) {
  const prefix = lang === "ru" ? "/ru/" : "/";
  document.querySelectorAll(".product-link-card").forEach(card => {
    card.href = prefix + card.dataset.line + "/";
    if (lang === "es" || lang === "ar") card.setAttribute("aria-haspopup", "dialog");
    else card.removeAttribute("aria-haspopup");
  });
}

function initOrderGuide() {
  const guide = document.getElementById("orderGuide");
  if (!guide) return;
  document.querySelectorAll(".product-link-card").forEach(card => {
    card.addEventListener("click", event => {
      if (!["es", "ar"].includes(currentLang) || !guide.showModal ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const title = card.querySelector("h4").textContent;
      guide.querySelector("h3").textContent = title;
      guide.querySelector(".guide-spec").textContent = card.querySelector(".prod-tag").textContent;
      guide.querySelector(".guide-summary").textContent = card.querySelector("p").textContent;
      guide.querySelector(".guide-details").href = card.href;
      guide.showModal();
    });
  });
  guide.querySelector(".guide-close").addEventListener("click", () => guide.close());
  guide.querySelector(".guide-quote").addEventListener("click", () => {
    guide.close();
    startListInquiry(guide.querySelector("h3").textContent);
  });
}

function focusInquiry() {
  const form = document.getElementById("rfqForm");
  form?.scrollIntoView({ block: "start" });
  document.getElementById("partName")?.focus({ preventScroll: true });
}

function startListInquiry(label) {
  const part = document.getElementById("partName");
  const grade = document.getElementById("materialGrade");
  if (!part.value.trim() || part.value === lastSuggestion) {
    part.value = lastSuggestion = label;
    grade.value = "Per drawing / mixed grades";
  }
  focusInquiry();
}

let lastSuggestion = "";

function setLanguage(lang) {
  if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang)) lang = "en";
  const part = document.getElementById("partName");
  const wasSuggested = part && lastSuggestion && part.value === lastSuggestion;
  const oldDict = getDict();
  const previousLang = currentLang;
  currentLang = lang;
  const dict = getDict();

  if (wasSuggested) {
    const oldKey = Object.keys(oldDict).find(key => oldDict[key] === lastSuggestion);
    const model = Object.values(CRUSHER_DATA).find(series => series[previousLang]?.prefillPart === lastSuggestion);
    part.value = lastSuggestion = dict[oldKey] || model?.[lang]?.prefillPart || lastSuggestion;
  }
  setProductLinks(lang);
  document.querySelectorAll(".gallery-trigger[data-caption-key]").forEach(button => {
    const text = dict[button.dataset.captionKey];
    if (text) button.querySelector("img").alt = text;
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (document.documentElement.dataset.pageType !== "product" && dict.pageTitle) {
    document.title = dict.pageTitle;
  }

  try {
    if (document.documentElement.dataset.pageType !== "product") {
      localStorage.setItem("dianzan_lang", lang);
    }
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
  if (document.getElementById("rfqAttachment")?.files.length) {
    document.getElementById("submitOnlineBtn").textContent = dict.sendWithFile;
  }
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
    btn.addEventListener("click", () => {
      renderCrusherPanel(btn.dataset.crusher);
      window.dzTrack?.("matcher_select", { crusher_series: btn.dataset.crusher });
    });
  });

  document.querySelectorAll(".series-strip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderCrusherPanel(btn.dataset.crusher);
      window.dzTrack?.("matcher_select", { crusher_series: btn.dataset.crusher, slot: "hero_strip" });
      const target = document.getElementById("matcher");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.getElementById("prefillRfqBtn")?.addEventListener("click", () => {
    const entry = CRUSHER_DATA[currentCrusher];
    const loc = entry[currentLang] || entry.en;
    const partInput = document.getElementById("partName");
    const matSelect = document.getElementById("materialGrade");
    if (partInput) partInput.value = lastSuggestion = loc.prefillPart;
    if (matSelect && loc.prefillMaterial) matSelect.value = loc.prefillMaterial;
    window.dzTrack?.("matcher_prefill_rfq", { crusher_series: currentCrusher, material: loc.prefillMaterial || "" });
    focusInquiry();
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
      window.dzTrack?.("workshop_video_switch", { video_id: tab.dataset.videoId });
    });
  });
}

function refreshVisibleTriggers() {
  visibleLightboxTriggers = Array.from(document.querySelectorAll(".gallery-card"))
    .filter((card) => !card.hidden)
    .flatMap((card) => Array.from(card.querySelectorAll(".gallery-trigger")));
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
      window.dzTrack?.("gallery_filter", { category: currentGalleryFilter });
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
    img.classList.toggle("jaw-frame", innerImg?.classList.contains("jaw-frame") || false);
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

  function setStatus(msg, gmailHref, isError = false) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.toggle("ok", !isError);
    feedback.classList.toggle("err", Boolean(isError));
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

      ],
      es: [
        "Solicitud de Cotización (China Dianzan Foundry):",
        `• Pieza / Modelo: ${part || "-"}`,
        `• Aleación: ${material}`,
        `• Marcado: ${marking}`,
        `• Cantidad / Puerto: ${qty || "-"}`,
        `• Contacto: ${contact || "-"}`,
        `• Notas: ${notes || "-"}`,

      ],
      ar: [
        "طلب عرض سعر (China Dianzan Foundry):",
        `• القطعة / الطراز: ${part || "-"}`,
        `• السبيكة: ${material}`,
        `• العلامة: ${marking}`,
        `• الكمية / الميناء: ${qty || "-"}`,
        `• بيانات التواصل: ${contact || "-"}`,
        `• ملاحظات: ${notes || "-"}`,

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

    ];

    return { part: part || "Crusher Wear Parts", text: lines.join("\n") };
  }

  const form = document.getElementById("rfqForm");
  const fileInput = document.getElementById("rfqAttachment");
  if (!form || !fileInput) return;
  const remove = document.getElementById("removeFile");
  const submitOnlineBtn = document.getElementById("submitOnlineBtn");

  function validFile(file) {
    return file.size > 0 && file.size <= 10000000 &&
      /\.(pdf|dwg|step|stp|xlsx?|jpg|jpeg|png)$/i.test(file.name);
  }

  function refreshAttachment() {
    const file = fileInput.files[0];
    remove.hidden = !file;
    submitOnlineBtn.textContent = file ? getDict().sendWithFile : getDict().btnSubmitOnline;
    const invalid = file && !validFile(file);
    setStatus(invalid ? getDict().fileError : "", null, invalid);
    fileInput.setAttribute("aria-invalid", String(Boolean(invalid)));
  }
  fileInput.addEventListener("change", refreshAttachment);
  remove.addEventListener("click", () => {
    fileInput.value = "";
    refreshAttachment();
    fileInput.focus();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    submitOnlineBtn.click();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      submitOnlineBtn.disabled = false;
      refreshAttachment();
    }
  });
  submitOnlineBtn?.addEventListener("click", async () => {
    const dict = getDict();
    const partModel = document.getElementById("partName")?.value.trim() || "";
    const material = document.getElementById("materialGrade")?.value || "Per drawing / mixed grades";
    const marking = document.getElementById("castingMark")?.value || "";
    const quantity = document.getElementById("quantity")?.value.trim() || "";
    const buyerContact = document.getElementById("buyerContact")?.value.trim() || "";
    const rawNotes = document.getElementById("notes")?.value.trim() || "";
    const notes = marking ? `${rawNotes ? rawNotes + " | " : ""}Marking: ${marking}` : rawNotes;

    if (!buyerContact) {
      setStatus(dict.msgNeedContact || "Please enter your Email or WhatsApp contact so we can reply with your quote.", null, true);
      document.getElementById("buyerContact")?.focus();
      return;
    }

    const file = fileInput.files[0];
    if (!partModel && !file && !rawNotes) {
      setStatus(dict.needPart, null, true);
      document.getElementById("partName").focus();
      return;
    }
    if (file) {
      if (!validFile(file)) {
        refreshAttachment();
        fileInput.focus();
        return;
      }
      // Native multipart is needed for FormSubmit attachments. Keep drawings
      // out of analytics, storage and URLs. Confirmation belongs to FormSubmit.
      submitOnlineBtn.disabled = true;
      setStatus(dict.fileWait);
      try {
        form.submit();
        window.setTimeout(() => { submitOnlineBtn.disabled = false; }, 60000);
      } catch (_) {
        submitOnlineBtn.disabled = false;
        setStatus(dict.msgOnlineErr, null, true);
      }
      return;
    }

    if (typeof window.dzSubmitDirectRfq !== "function") {
      setStatus(dict.msgOnlineErr || "Online send unavailable — use Email Draft or WhatsApp below.", null, true);
      return;
    }

    submitOnlineBtn.disabled = true;
    setStatus(dict.msgOnlineSending || "Sending inquiry...", null, false);
    try {
      await window.dzSubmitDirectRfq({ partModel, material, quantity, buyerContact, notes });
      setStatus(dict.msgOnlineSent || "Inquiry sent to sales@dianzanfoundry.com!", null, false);
    } catch (_) {
      setStatus(dict.msgOnlineErr || "Could not submit directly — use Email Draft or WhatsApp below.", null, true);
    } finally {
      submitOnlineBtn.disabled = false;
    }
  });

  document.getElementById("sendWaBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    const material = document.getElementById("materialGrade")?.value || "";
    window.dzTrack?.("rfq_channel_click", { channel: "whatsapp", material });
    setStatus(getDict().msgOpened);
    window.open(`https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(payload.text)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendEmailBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    const material = document.getElementById("materialGrade")?.value || "";
    window.dzTrack?.("rfq_channel_click", { channel: "email_draft", material });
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
    const material = document.getElementById("materialGrade")?.value || "";
    window.dzTrack?.("rfq_channel_click", { channel: "telegram", material });
    setStatus(getDict().msgOpened);
    window.open(`https://t.me/${SITE_CONFIG.telegramHandle}?text=${encodeURIComponent(payload.text)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("copyRfqBtn")?.addEventListener("click", async () => {
    const payload = buildPayload();
    window.dzTrack?.("rfq_channel_click", { channel: "copy_text" });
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
    window.dzTrack?.("contact_email_copy", { slot: "rfq_panel" });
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
  initOrderGuide();
  document.getElementById("dealerQuote")?.addEventListener("click", () => {
    window.dzTrack?.("dealer_quote_click");
    startListInquiry(getDict().dealerPart);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      history.replaceState(null, "", url);
      window.dzTrack?.("language_switch", { lang: btn.dataset.lang });
    });
  });

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const pageDefault = document.documentElement.dataset.defaultLang || "en";
  const pageType = document.documentElement.dataset.pageType || "home";
  let initial = pageDefault;
  if (pageType !== "product" && urlLang && Object.prototype.hasOwnProperty.call(TRANSLATIONS, urlLang)) {
    initial = urlLang;
  } else if (pageDefault === "en" && pageType !== "product") {
    try {
      const saved = localStorage.getItem("dianzan_lang");
      if (saved && TRANSLATIONS[saved]) initial = saved;
    } catch (_) {}
  }
  setLanguage(initial);
});
