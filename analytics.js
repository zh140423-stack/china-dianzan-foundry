/* ==========================================================================
   China Dianzan Foundry — Privacy-Safe Analytics & Direct RFQ
   - Tracks pageviews, traffic source/UTM attribution, contact clicks,
     PDF catalog downloads, crusher matcher & gallery actions, and RFQ events.
   - Strictly strips/blocks any buyer PII (emails, phones, names, notes, URLs).
   - Yandex Metrica webvisor is explicitly disabled (webvisor: false).
   - Zero-cost direct online RFQ submission via Web3Forms API.
   ========================================================================== */

(function () {
  "use strict";

  const ANALYTICS_CONFIG = window.DZ_ANALYTICS_CONFIG || {
    // Google Analytics 4 + Yandex Metrica (webvisor disabled):
    ga4Id: "G-89TYLHH8CR",
    ymId: 115073177,
    web3formsEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "98cdad66-dc13-4671-9e6a-b794dcf9f2f6"
  };

  const ATTR_KEY = "dz_attribution_v1";
  const PII_BLOCKLIST_KEYS = new Set([
    "email",
    "phone",
    "tel",
    "whatsapp",
    "telegram",
    "contact",
    "buyer",
    "buyer_contact",
    "buyercontact",
    "name",
    "company",
    "notes",
    "message",
    "body",
    "href",
    "url",
    "full_url",
    "query",
    "search"
  ]);

  function sanitizeParams(raw) {
    const clean = {};
    if (!raw || typeof raw !== "object") return clean;
    for (const [k, v] of Object.entries(raw)) {
      const key = String(k).toLowerCase().trim();
      if (PII_BLOCKLIST_KEYS.has(key)) continue;
      if (v === undefined || v === null || v === "") continue;
      if (typeof v === "boolean" || typeof v === "number") {
        clean[key] = v;
        continue;
      }
      const str = String(v).trim();
      // Drop anything looking like an email, phone number, or query string
      if (/@/.test(str) || /\?\S+=/.test(str) || /\+\d{6,}/.test(str)) continue;
      clean[key] = str.slice(0, 80);
    }
    return clean;
  }

  function classifySourceChannel(utmSource, utmMedium, refHost) {
    const src = (utmSource || "").toLowerCase();
    const med = (utmMedium || "").toLowerCase();
    const ref = (refHost || "").toLowerCase();
    const combined = `${src} ${med} ${ref}`;

    if (src.includes("whatsapp") || med.includes("whatsapp") || ref.includes("wa.me") || ref.includes("whatsapp")) {
      return "whatsapp";
    }
    if (src.includes("telegram") || med.includes("telegram") || ref.includes("t.me") || ref.includes("telegram")) {
      return "telegram";
    }
    if (src.includes("zalo") || med.includes("zalo") || ref.includes("zalo.")) {
      return "zalo";
    }
    if (src.includes("email") || med.includes("email") || med === "edm" || src.includes("zoho") || src.includes("mail")) {
      return "email";
    }
    if (src.includes("directory") || med.includes("directory") || src.includes("b2b_dir") || med === "listing") {
      return "directory";
    }
    if (src.includes("facebook") || src === "fb" || ref.includes("facebook.") || ref.includes("fb.com")) {
      return "facebook";
    }
    if (src.includes("youtube") || src === "yt" || ref.includes("youtube.") || ref.includes("youtu.be")) {
      return "youtube";
    }
    if (src.includes("tiktok") || ref.includes("tiktok.")) {
      return "tiktok";
    }
    if (src.includes("linkedin") || ref.includes("linkedin.")) {
      return "linkedin";
    }
    if (ref.includes("chatgpt.") || ref.includes("perplexity.") || ref.includes("claude.") || ref.includes("copilot.")) {
      return "ai_search";
    }
    if (ref.includes("google.") || src === "google") {
      return med.includes("cpc") || med.includes("ads") ? "google_ads" : "organic_google";
    }
    if (ref.includes("yandex.") || src === "yandex") {
      return med.includes("cpc") || med.includes("direct") ? "yandex_ads" : "organic_yandex";
    }
    if (ref.includes("bing.") || src === "bing") {
      return med.includes("cpc") || med.includes("ads") ? "bing_ads" : "organic_bing";
    }
    if (ref.includes("duckduckgo.") || ref.includes("baidu.")) {
      return "organic_search";
    }
    if (!ref || ref === location.hostname.toLowerCase()) {
      return utmSource ? `campaign_${src.replace(/[^a-z0-9_-]/g, "")}` : "direct";
    }
    return "referral";
  }

  function captureAttribution() {
    let existing = null;
    try {
      const saved = sessionStorage.getItem(ATTR_KEY);
      if (saved) existing = JSON.parse(saved);
    } catch (_) {
      existing = null;
    }

    const params = new URLSearchParams(window.location.search || "");
    const utmSource = params.get("utm_source") || "";
    const utmMedium = params.get("utm_medium") || "";
    const utmCampaign = params.get("utm_campaign") || "";
    const utmContent = params.get("utm_content") || "";

    let refHost = "";
    if (document.referrer) {
      try {
        refHost = new URL(document.referrer).hostname.toLowerCase();
      } catch (_) {
        refHost = "";
      }
    }

    const hasIncomingTag = Boolean(utmSource || utmMedium || utmCampaign || (refHost && refHost !== location.hostname.toLowerCase()));
    if (!existing || hasIncomingTag) {
      const sourceChannel = classifySourceChannel(utmSource, utmMedium, refHost);
      const next = sanitizeParams({
        source_channel: sourceChannel,
        utm_source: utmSource || undefined,
        utm_medium: utmMedium || undefined,
        utm_campaign: utmCampaign || undefined,
        utm_content: utmContent || undefined,
        ref_host: refHost && refHost !== location.hostname.toLowerCase() ? refHost : undefined,
        landing_path: location.pathname
      });
      try {
        sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
      } catch (_) {
        // Ignore storage restrictions
      }
      return next;
    }
    return existing;
  }

  function getAttribution() {
    try {
      const saved = sessionStorage.getItem(ATTR_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {
      // Fallback
    }
    return captureAttribution();
  }

  function initGa4(ga4Id) {
    if (!ga4Id || typeof ga4Id !== "string" || !ga4Id.trim()) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4Id.trim(), {
      send_page_view: false,
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id.trim())}`;
    document.head.appendChild(script);
  }

  function initYandexMetrica(ymId) {
    const idNum = Number(ymId);
    if (!idNum || !Number.isFinite(idNum) || idNum <= 0) return;
    window.ym =
      window.ym ||
      function () {
        (window.ym.a = window.ym.a || []).push(arguments);
      };
    window.ym.l = Number(new Date());

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.appendChild(script);

    window.ym(idNum, "init", {
      clickmap: true,
      trackLinks: false,
      accurateTrackBounce: true,
      webvisor: false,
      trackHash: false
    });
  }

  window.__dzEventLog = window.__dzEventLog || [];

  window.dzTrack = function dzTrack(eventName, extraParams) {
    const safeName = String(eventName || "custom_event")
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_")
      .slice(0, 48);

    const attr = getAttribution();
    const bodyPage = document.body ? document.body.dataset.productCategory : "";
    const lang = document.documentElement ? document.documentElement.lang : "en";

    const payload = sanitizeParams({
      page_path: location.pathname,
      product_category: bodyPage || "home",
      lang: lang || "en",
      source_channel: attr.source_channel || "direct",
      utm_source: attr.utm_source,
      utm_medium: attr.utm_medium,
      utm_campaign: attr.utm_campaign,
      utm_content: attr.utm_content,
      ...(extraParams || {})
    });

    window.__dzEventLog.push({
      event: safeName,
      params: payload,
      ts: Date.now()
    });
    if (window.__dzEventLog.length > 100) {
      window.__dzEventLog.shift();
    }

    if (typeof window.gtag === "function" && ANALYTICS_CONFIG.ga4Id) {
      window.gtag("event", safeName, payload);
    }

    const ymId = Number(ANALYTICS_CONFIG.ymId);
    if (typeof window.ym === "function" && ymId > 0) {
      window.ym(ymId, "reachGoal", safeName, payload);
    }

    return payload;
  };

  window.dzGetAttribution = getAttribution;

  window.dzSubmitDirectRfq = async function dzSubmitDirectRfq(rfqData) {
    const endpoint = ANALYTICS_CONFIG.web3formsEndpoint;
    const accessKey = ANALYTICS_CONFIG.web3formsAccessKey;
    if (!endpoint || !accessKey) {
      throw new Error("Form endpoint missing");
    }

    const attr = getAttribution();
    const pageCategory = (document.body && document.body.dataset.productCategory) || "home";
    const partModel = (rfqData && rfqData.partModel ? String(rfqData.partModel) : "").trim();
    const material = (rfqData && rfqData.material ? String(rfqData.material) : "").trim();
    const quantity = (rfqData && rfqData.quantity ? String(rfqData.quantity) : "").trim();
    const buyerContact = (rfqData && rfqData.buyerContact ? String(rfqData.buyerContact) : "").trim();
    const notes = (rfqData && rfqData.notes ? String(rfqData.notes) : "").trim();

    if (!buyerContact) {
      throw new Error("Please enter your Email or WhatsApp contact.");
    }

    const payload = {
      access_key: accessKey,
      subject: `[Dianzan RFQ] ${partModel || pageCategory} (${material || "Casting"})`,
      from_name: "China Dianzan Foundry Website",
      Part_or_Crusher_Model: partModel || "(not specified)",
      Material_Alloy: material || "Mn18Cr2",
      Quantity_or_Batch: quantity || "Trial / Sample order",
      Buyer_Contact: buyerContact || "(not provided)",
      Technical_Notes_or_Link: notes || "(no notes — reply to request drawings)",
      Page_Category: pageCategory,
      Language: (document.documentElement && document.documentElement.lang) || "en",
      Source_Channel: attr.source_channel || "direct",
      UTM_Source: attr.utm_source || "none",
      UTM_Medium: attr.utm_medium || "none",
      UTM_Campaign: attr.utm_campaign || "none",
      UTM_Content: attr.utm_content || "none",
      Landing_Path: attr.landing_path || location.pathname,
      Ref_Host: attr.ref_host || "direct",
      Submitted_From_Path: location.pathname
    };

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;
    let res;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success !== true) {
      throw new Error(data.message || `HTTP ${res.status}`);
    }

    // Track ONLY non-PII conversion metadata
    window.dzTrack("rfq_direct_submit", {
      material: material || "Mn18Cr2",
      has_notes: Boolean(notes)
    });

    return data;
  };

  function bindGlobalClicks() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a, button");
      if (!link) return;

      const trackName = link.getAttribute("data-track-event");
      if (trackName) {
        const trackTarget = link.getAttribute("data-track-target") || undefined;
        window.dzTrack(trackName, { target: trackTarget });
      }

      if (link.tagName === "A") {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("mailto:") && !link.id.includes("sendEmailBtn")) {
          window.dzTrack("contact_email_click", { slot: link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page" });
        } else if ((href.includes("wa.me/") || href.includes("whatsapp")) && !link.id.includes("sendWaBtn")) {
          window.dzTrack("contact_whatsapp_click", { slot: link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page" });
        } else if (href.includes("t.me/") && !link.id.includes("sendTgBtn")) {
          window.dzTrack("contact_telegram_click", { slot: link.closest("footer") ? "footer" : "page" });
        } else if (/\.pdf(\?|#|$)/i.test(href)) {
          const catalogLang = href.match(/-([A-Z]{2})-2026\.pdf/i)?.[1] || "EN";
          window.dzTrack("catalog_pdf_download", { catalog_lang: catalogLang.toLowerCase() });
        } else if (link.classList.contains("product-link-card") || link.classList.contains("related-product-card")) {
          window.dzTrack("product_page_nav_click", { dest_path: href.replace(/\.\.\//g, "") });
        }
      }
    });
  }

  function bootstrap() {
    captureAttribution();
    initGa4(ANALYTICS_CONFIG.ga4Id);
    initYandexMetrica(ANALYTICS_CONFIG.ymId);
    bindGlobalClicks();
    window.dzTrack("page_view_clean", {
      page_title_slug: (document.body && document.body.dataset.productCategory) || "home"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
