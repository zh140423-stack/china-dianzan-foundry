// Centralized contact config — swap `email` once your domain inbox (e.g. zekai@dianzanfoundry.com) is live.
const SITE_CONFIG = {
  email: "zh140423@gmail.com",
  whatsappDigits: "8615838088899",
  whatsappDisplay: "+86 158 3808 8899",
  telegramHandle: "ChinaDianzan",
  catalogs: {
    en: "assets/China-Dianzan-Catalog-EN-2026.pdf",
    ru: "assets/China-Dianzan-Catalog-RU-2026.pdf",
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

const TRANSLATIONS = {
  en: {
    brandName: "China Dianzan Foundry",
    brandLoc: "Henan, China",
    navWorkshop: "Workshop",
    navCapabilities: "Capabilities",
    navTrust: "Quality & Trust",
    navRfq: "Request Quote",
    headerWa: "WhatsApp",
    heroTitle: "Wear Castings & CNC Components — Strictly to Your Drawing",
    heroLead:
      "Direct foundry pouring and in-house CNC finishing in Henan, China. Supplying Mn13/Mn18/Mn22 crusher wear liners, multi-alloy pump and valve castings, and precision parts for overseas equipment buyers and contractors.",
    specLabelAlloys: "Wear & Alloy Grades",
    specLabelTolerance: "In-House Machining",
    specValTolerance: "±0.01 mm CNC Finishing",
    specLabelLead: "Standard Lead Time",
    specValLead: "15–25 Days EXW / FOB / CIF",
    ctaQuote: "Send Drawing for Quote",
    ctaCatalog: "Download 2026 Catalog (PDF)",
    vidTab1: "Heat Treatment & Quenching",
    vidTab2: "Pouring & Machining Tour",
    vidCap1:
      "Mn18Cr2 cone crusher mantles exiting heat-treatment furnace prior to water quenching for full austenitic toughness.",
    vidCap2:
      "20-second floor tour: molten metal pouring, CNC machining centers, and finished crusher wear liners in Henan, China.",
    galleryTitle: "Inside the Machining Floor & Export Yard",
    galleryDesc:
      "Real unretouched floor photos from casting finishing, vertical CNC turning, and crated shipments. Click any photo to inspect full size.",
    galCap1:
      "Heavy vertical CNC lathe turning, overhead crane rigging for finished cone mantles, precision drive gears, and wooden export crates.",
    galCap2:
      "Multi-segment concave bowl liners strapped for shipping alongside CNC-machined seating faces and corrugated jaw dies.",
    galCap3:
      "Inspection bay staging high-chrome blow bars on steel transport frames, corrugated jaw plates, and machined cone liners.",
    capTitle: "What We Cast & Machine",
    capDesc:
      "We do not build complete mining plants for export. Our focus is custom castings, wear liners, and CNC components manufactured strictly to your 2D/3D drawings.",
    cap1Title: "Crusher & Quarry Wear Parts",
    cap1Desc:
      "Fixed and movable jaw plates, cone mantles, bowl liners, cheek plates, blow bars, and hammers for major Western and CIS crushers strictly to drawing or verified part number.",
    cap2Title: "Pump, Valve & Gearbox Sand Castings",
    cap2Desc:
      "Slurry pump impellers, volute liners, valve bodies, hydraulic manifolds, and heavy gearbox housings poured in stainless, carbon/alloy steel, ductile iron, or bronze.",
    cap3Title: "Lost-Wax Precision Castings",
    cap3Desc:
      "Near-net-shape investment castings for complex industrial brackets, flow components, and intricate assemblies requiring tight surface repeatability.",
    cap3Tag: "Silica Sol / Water Glass Investment",
    cap4Title: "Rough Blanks or Finish CNC Machining",
    cap4Desc:
      "Supplied either as heat-treated rough castings for overseas machine shops to finish, or fully turned, bored, and milled in-house to ±0.01 mm.",
    cap4Tag: "Vertical Lathes · 5-Axis / Boring Centers",
    thProcess: "Process / Material",
    thGrades: "Standard Grades",
    thParts: "Typical Applications",
    thQc: "Standard QC Documentation",
    tr1Col1: "Austenitic Manganese Steel",
    tr1Col3: "Jaw plates, cone mantles, concaves, gyratory liners",
    tr1Col4: "Water-quench heat treatment + spectrometer report",
    tr2Col1: "High-Chrome & Martensitic Iron",
    tr2Col3: "Impactor blow bars, slurry pump wet ends, liners",
    tr2Col4: "Spectrometer + HRC hardness verification",
    tr3Col1: "Stainless, Duplex & Alloy Steel",
    tr3Col3: "Valve bodies, pump casings, industrial flanges, brackets",
    tr3Col4: "3.1 chemical & dimensional inspection sheet",
    tr4Col1: "CNC Turning, Milling & Boring",
    tr4Col3: "Crusher seating bores, drive gears, shafts, sleeves",
    tr4Col4: "Caliper / bore gauge photo log prior to crating",
    trustTitle: "First-Order Transparency Protocol",
    trustDesc:
      "Evaluating a new China foundry remotely requires verifiable proof before placing a trial PO. Here is what every buyer receives.",
    trust1Title: "Named Production Base",
    trust1Desc:
      "Direct export desk for partner foundry Gongyi Baochang Machinery Equipment Co., Ltd., located in Dugou Industrial Park, Gongyi, Henan Province, China.",
    trust2Title: "Live Video Floor Inspection",
    trust2Desc:
      "Schedule a live WhatsApp or Telegram video call directly from our workshop floor to observe furnace pouring, heat treatment, CNC boring, or scale weighing.",
    trust3Title: "Spectrometer & Scale Weight Proof",
    trust3Desc:
      "Every shipment includes heat-batch chemical composition reports, dimensional checks with photo evidence, and actual weighed weight verification before crating.",
    trust4Title: "Third-Party Inspection Welcome",
    trust4Desc:
      "SGS, Bureau Veritas, or your China-based purchasing representative is welcome on site at Dugou Industrial Park prior to balance payment.",
    rfqTitle: "Request a Drawing-Based Quote",
    rfqDesc:
      "We quote strictly against 2D/3D drawings (PDF, DWG, STEP) or verified OEM part numbers so exact piece weight and machining tolerances are confirmed upfront.",
    lblFactory: "Production Base",
    valFactory:
      "Gongyi Baochang Machinery Equipment Co., Ltd. · Dugou Industrial Park, Gongyi, Henan, China",
    lblEmail: "Export Desk Email",
    lblPart: "Part Name / Crusher Model / Drawing #",
    phPart: "e.g. HP300 Mantle, Pump Impeller, or Custom Valve Body",
    lblMaterial: "Material Specification",
    optMn18: "Mn18Cr2 High Manganese Steel",
    optMn13: "Mn13Cr2 Standard Manganese Steel",
    optMn22: "Mn22Cr2 Heavy-Duty Manganese",
    optCr: "High-Chrome White Iron (Cr20 / Cr26)",
    optSS: "Stainless / Duplex Steel (304 / 316 / 2205)",
    optAlloy: "Carbon / Alloy Steel (WCB / 42CrMo)",
    optIron: "Ductile Iron / Bronze",
    lblQty: "Estimated Qty / Target Port",
    phQty: "e.g. 12 pcs / FOB Qingdao or CIF Dammam",
    lblContact: "Your Name & Company / Email or WhatsApp",
    phContact: "e.g. Ahmed, Al-Jazira Quarries (+966...)",
    lblNotes: "Machining & Drawing Notes",
    phNotes:
      "Rough blank or finish CNC, drawing format (PDF/STEP), required delivery window...",
    btnSendWa: "Send via WhatsApp",
    btnSendEmail: "Open Email Draft",
    btnCopy: "Copy Text",
    formHint:
      "Note: Attach your PDF/STEP drawing directly inside the WhatsApp, Telegram, or email window after opening.",
    footerCopy:
      "China Dianzan Foundry & Machinery · Export Desk for Gongyi Baochang Machinery Equipment Co., Ltd. (Henan, China)",
    footerTop: "Back to top",
    errMissing: "Please enter the part name/model and your contact info first.",
    msgCopied: "RFQ summary copied to clipboard.",
    msgOpened: "Opening inquiry window — remember to attach your drawing.",
  },
  ru: {
    brandName: "China Dianzan Foundry",
    brandLoc: "Провинция Хэнань, Китай",
    navWorkshop: "Цех и отгрузки",
    navCapabilities: "Литьё и ЧПУ",
    navTrust: "Контроль качества",
    navRfq: "Запрос расчёта",
    headerWa: "WhatsApp",
    heroTitle: "Износостойкое литьё и ЧПУ-обработка строго по вашим чертежам",
    heroLead:
      "Прямое литейное производство и цех ЧПУ в провинции Хэнань, Китай. Отливаем брони дробилок Mn13/Mn18/Mn22 (110Г13Л), корпуса и колёса шламовых насосов, арматуру и точное литьё по 2D/3D КД.",
    specLabelAlloys: "Марки сплавов",
    specLabelTolerance: "Мехобработка",
    specValTolerance: "Точность ЧПУ ±0,01 мм",
    specLabelLead: "Срок производства",
    specValLead: "15–25 дней EXW / FOB / CIF",
    ctaQuote: "Отправить чертёж на расчёт",
    ctaCatalog: "Скачать каталог 2026 (PDF)",
    vidTab1: "Термообработка и закалка",
    vidTab2: "Видеообзор цеха и литья",
    vidCap1:
      "Раскалённые брони конусных дробилок Mn18Cr2 выходят из печи перед водяной закалкой для получения вязкой аустенитной структуры.",
    vidCap2:
      "Обзор производства (20 сек): разливка стали, токарно-карусельная обработка ЧПУ и готовые комплекты броней на заводе в Китае.",
    galleryTitle: "Фотографии цеха ЧПУ и площадки отгрузки",
    galleryDesc:
      "Реальные фото без ретуши с нашего участка мехобработки и склада готовой продукции. Нажмите на любое фото для увеличения.",
    galCap1:
      "Тяжёлый токарно-карусельный станок ЧПУ, крановая погрузка готовых конусных броней, шестерни и экспортные деревянные ящики.",
    galCap2:
      "Секционные футеровки дробилок и мельниц, стянутые к отгрузке, рядом с конусными чашами с проточенными посадочными поверхностями.",
    galCap3:
      "Участок контроля ОТК: высокохромистые била в металлических кассетах, дроблёные плиты и готовые конусные брони перед погрузкой.",
    capTitle: "Производственные возможности",
    capDesc:
      "Мы не навязываем покупку целых дробильных комплексов. Специализация завода — отливка деталей износа и ЧПУ-изделий строго по чертежам заказчика.",
    cap1Title: "Детали для дробилок (СМД, КСД, КМД, Sandvik, Metso)",
    cap1Desc:
      "Дробящие плиты, неподвижные и подвижные брони конусов, футеровки, била и молотки строго по вашим чертежам или каталожным номерам.",
    cap2Title: "Литьё для насосов, арматуры и редукторов",
    cap2Desc:
      "Рабочие колёса и улиты шламовых насосов, корпуса задвижек, гидравлические блоки и корпуса редукторов из стали, нержавейки, ВЧШГ и бронзы.",
    cap3Title: "Точное литьё по выплавляемым моделям",
    cap3Desc:
      "Прецизионные отливки сложной геометрии с высокой чистотой поверхности и минимальным припуском под чистовую обработку.",
    cap3Tag: "Литьё в кремнезоль / жидкое стекло",
    cap4Title: "Черновые заготовки или готовые ЧПУ-детали",
    cap4Desc:
      "Поставляем как термообработанные заготовки под доработку в вашем цехе, так и полностью проточенные и расточенные детали с допуском ±0,01 мм.",
    cap4Tag: "Карусельные и расточные центры ЧПУ",
    thProcess: "Технология / Материал",
    thGrades: "Основные марки",
    thParts: "Типовые детали",
    thQc: "Документация ОТК",
    tr1Col1: "Аустенитная марганцовистая сталь",
    tr1Col3: "Дробящие плиты, брони конусов, мантии, чаши",
    tr1Col4: "Водяная закалка + спектральный анализ плавки",
    tr2Col1: "Высокохромистый чугун и мартенсит",
    tr2Col3: "Била роторных дробилок, детали шламовых насосов",
    tr2Col4: "Спектрометрия + протокол твёрдости HRC",
    tr3Col1: "Нержавеющая, дуплексная и легированная сталь",
    tr3Col3: "Корпуса задвижек, улиты насосов, фланцы, кронштейны",
    tr3Col4: "Химический анализ 3.1 и карта замеров размеров",
    tr4Col1: "Токарная, фрезерная и расточная ЧПУ",
    tr4Col3: "Посадочные конусы, зубчатые колёса, валы, втулки",
    tr4Col4: "Фотоотчёт замеров нутромером перед упаковкой",
    trustTitle: "Прозрачность первой поставки",
    trustDesc:
      "Мы понимаем риски первого заказа у нового завода в Китае и открыто подтверждаем каждую стадию производства до финальной оплаты.",
    trust1Title: "Официальный завод-партнёр",
    trust1Desc:
      "Экспортный отдел завода Gongyi Baochang Machinery Equipment Co., Ltd. (промышленный парк Дугоу, г. Гунъи, пров. Хэнань, Китай).",
    trust2Title: "Онлайн-видеопоказ цеха",
    trust2Desc:
      "Проведём прямой видеозвонок в WhatsApp или Telegram прямо из цеха: покажем плавку, закалку, обработку на ЧПУ или контрольное взвешивание.",
    trust3Title: "Спектрометрия и фактический вес",
    trust3Desc:
      "К каждой партии прилагается сертификат химсостава со спектрометра, фото замеров геометрии и взвешивание отливок по факту перед упаковкой.",
    trust4Title: "Независимая инспекция на заводе",
    trust4Desc:
      "Приглашаем SGS, Bureau Veritas или вашего представителя в Китае на приёмку продукции на площадку в г. Гунъи перед отгрузкой.",
    rfqTitle: "Запросить расчёт по чертежам",
    rfqDesc:
      "Рассчитываем цену и точный вес отливки строго по 2D/3D чертежам (PDF, DWG, STEP) или проверенным заводским артикулам.",
    lblFactory: "Производственная база",
    valFactory:
      "Gongyi Baochang Machinery Equipment Co., Ltd. · промпарк Дугоу, г. Гунъи, Хэнань, Китай",
    lblEmail: "Почта экспортного отдела",
    lblPart: "Деталь / Модель дробилки / Номер чертежа",
    phPart: "Напр.: Броня КМД-1750, плита СМ-741 или корпус насоса",
    lblMaterial: "Марка сплава",
    optMn18: "Mn18Cr2 (повышенный марганец и хром)",
    optMn13: "Mn13Cr2 / 110Г13Л (стандартная марганцовистая)",
    optMn22: "Mn22Cr2 (для особо абразивных пород)",
    optCr: "Высокохромистый чугун (Cr20 / Cr26)",
    optSS: "Нержавейка / Дуплекс (304 / 316 / 2205)",
    optAlloy: "Углеродистая и легированная сталь (WCB / 42CrMo)",
    optIron: "Высокопрочный чугун ВЧШГ / Бронза",
    lblQty: "Количество / Город или порт доставки",
    phQty: "Напр.: 25 т (контейнер 20ft) / EXW или FOB",
    lblContact: "Ваше имя, компания и контакт (Email / TG / WA)",
    phContact: "Напр.: Мария, ООО «Дробресурс» (+7...)",
    lblNotes: "Требования к мехобработке и чертежу",
    phNotes:
      "Черновая заготовка или чистовое ЧПУ, формат чертежей (PDF/STEP), желаемые сроки...",
    btnSendWa: "Отправить в WhatsApp",
    btnSendEmail: "Создать письмо",
    btnCopy: "Скопировать текст",
    formHint:
      "Примечание: после открытия окна мессенджера или почты прикрепите ваши файлы чертежей (PDF/STEP).",
    footerCopy:
      "China Dianzan Foundry & Machinery · Экспортный офис завода Gongyi Baochang Machinery Equipment Co., Ltd. (Китай)",
    footerTop: "Наверх",
    errMissing: "Укажите название детали/чертежа и ваши контактные данные.",
    msgCopied: "Текст заявки скопирован в буфер обмена.",
    msgOpened: "Открываем окно отправки — не забудьте прикрепить чертёж.",
  },
};

let currentLang = "en";
let currentVideoId = "furnace";

function applyStaticConfig() {
  document.querySelectorAll("[data-config-email-link]").forEach((el) => {
    el.href = `mailto:${SITE_CONFIG.email}`;
    el.textContent = SITE_CONFIG.email;
  });
  document.querySelectorAll("[data-config-wa]").forEach((el) => {
    el.href = `https://wa.me/${SITE_CONFIG.whatsappDigits}`;
    if (el.classList.contains("mono")) {
      el.textContent = SITE_CONFIG.whatsappDisplay;
    }
  });
  document.querySelectorAll("[data-config-tg]").forEach((el) => {
    el.href = `https://t.me/${SITE_CONFIG.telegramHandle}`;
    el.textContent = `@${SITE_CONFIG.telegramHandle}`;
  });
}

function setLanguage(lang) {
  currentLang = lang === "ru" ? "ru" : "en";
  document.documentElement.lang = currentLang;
  try {
    localStorage.setItem("dianzan_lang", currentLang);
  } catch (_) {}

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  const catLink = document.getElementById("catalogDownloadLink");
  if (catLink) {
    catLink.href = SITE_CONFIG.catalogs[currentLang];
  }

  const videoCap = document.getElementById("videoCaption");
  const vidMeta = SITE_CONFIG.videos[currentVideoId];
  if (videoCap && vidMeta && dict[vidMeta.captionKey]) {
    videoCap.textContent = dict[vidMeta.captionKey];
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function initVideoTabs() {
  const videoEl = document.getElementById("workshopVideo");
  const sourceEl = document.getElementById("workshopVideoSource");
  const captionEl = document.getElementById("videoCaption");
  const tabs = document.querySelectorAll(".video-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.videoId;
      const meta = SITE_CONFIG.videos[id];
      if (!meta || !videoEl || !sourceEl) return;

      currentVideoId = id;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      videoEl.pause();
      sourceEl.src = meta.src;
      videoEl.poster = meta.poster;
      videoEl.load();
      videoEl.play().catch(() => {});

      const dict = TRANSLATIONS[currentLang];
      if (captionEl && dict[meta.captionKey]) {
        captionEl.textContent = dict[meta.captionKey];
      }
    });
  });
}

function initLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  function closeBox() {
    if (!box) return;
    box.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!box || !img || !cap) return;
      const src = btn.dataset.img;
      const key = btn.dataset.captionKey;
      const innerImg = btn.querySelector("img");
      img.src = src || "";
      img.alt = innerImg ? innerImg.alt : "";
      cap.textContent = TRANSLATIONS[currentLang][key] || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });

  closeBtn?.addEventListener("click", closeBox);
  box?.addEventListener("click", (e) => {
    if (e.target === box) closeBox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && box && !box.hidden) closeBox();
  });
}

function initRfqActions() {
  const feedback = document.getElementById("formFeedback");

  function buildPayload() {
    const part = document.getElementById("partName")?.value.trim() || "";
    const material = document.getElementById("materialGrade")?.value || "";
    const qty = document.getElementById("quantity")?.value.trim() || "";
    const contact = document.getElementById("buyerContact")?.value.trim() || "";
    const notes = document.getElementById("notes")?.value.trim() || "";
    const dict = TRANSLATIONS[currentLang];

    if (!part || !contact) {
      if (feedback) {
        feedback.textContent = dict.errMissing;
        feedback.classList.remove("ok");
      }
      return null;
    }

    const text =
      currentLang === "ru"
        ? `Запрос расчёта (China Dianzan Foundry):\n• Деталь / Модель: ${part}\n• Материал: ${material}\n• Объём / Порт: ${qty || "-"}\n• Контакт: ${contact}\n• Примечание: ${notes || "-"}\n(Прикреплю чертёж в следующем сообщении)`
        : `Drawing Quote Request (China Dianzan Foundry):\n• Part / Model: ${part}\n• Material: ${material}\n• Qty / Target Port: ${qty || "-"}\n• Contact: ${contact}\n• Notes: ${notes || "-"}\n(Will attach PDF/STEP drawing next)`;

    return { part, text };
  }

  document.getElementById("sendWaBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!payload) return;
    if (feedback) {
      feedback.textContent = TRANSLATIONS[currentLang].msgOpened;
      feedback.classList.add("ok");
    }
    const url = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(payload.text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendEmailBtn")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!payload) return;
    if (feedback) {
      feedback.textContent = TRANSLATIONS[currentLang].msgOpened;
      feedback.classList.add("ok");
    }
    const subj = `RFQ: ${payload.part}`;
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(payload.text)}`;
  });

  document.getElementById("copyRfqBtn")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload.text);
      if (feedback) {
        feedback.textContent = TRANSLATIONS[currentLang].msgCopied;
        feedback.classList.add("ok");
      }
    } catch (_) {
      if (feedback) {
        feedback.textContent = payload.text;
        feedback.classList.add("ok");
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyStaticConfig();
  initVideoTabs();
  initLightbox();
  initRfqActions();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  let initial = "en";
  try {
    initial = urlLang || localStorage.getItem("dianzan_lang") || "en";
  } catch (_) {
    initial = urlLang || "en";
  }
  setLanguage(initial);
});
