// Keep part-number searches in the browser, including drawing references.
const filter = document.getElementById("parts-search");
if (filter) {
  const cards = [...document.querySelectorAll("[data-part]")];
  const normalize = value => value.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f.\s-]/g, "");
  filter.addEventListener("input", () => {
    const terms = filter.value.trim().split(/\s+/).map(normalize);
    for (const card of cards) {
      const text = normalize(card.textContent + " " + card.dataset.part);
      card.hidden = !terms.every(term => text.includes(term));
    }
    const empty = document.getElementById("parts-empty");
    if (empty) empty.hidden = cards.some(card => !card.hidden);
  });
}

// Inline Quick RFQ form handler on part detail pages.
(() => {
  const forms = document.querySelectorAll(".part-quick-rfq");
  if (!forms.length) return;

  const I18N = {
    en: {
      sending: "Sending enquiry…",
      missingContact: "Please enter your Email or WhatsApp so we can reply.",
      success: "Enquiry sent to sales@dianzanfoundry.com. Our foundry team will review your specification and reply via your contact.",
      errorLead: "Could not send directly right now. Use a pre-filled link below so your details are not lost:",
      waBtn: "Send via WhatsApp (+86 158 3808 8899)",
      mailBtn: "Send via Email (sales@dianzanfoundry.com)",
      subjectPrefix: "Quick RFQ"
    },
    ru: {
      sending: "Отправляем заявку…",
      missingContact: "Укажите ваш E-mail или WhatsApp для ответа.",
      success: "Заявка отправлена на sales@dianzanfoundry.com. Инженеры завода изучат параметры и свяжутся с вами.",
      errorLead: "Не удалось отправить напрямую. Откройте готовую ссылку ниже — все введённые данные сохранены:",
      waBtn: "Отправить в WhatsApp (+86 158 3808 8899)",
      mailBtn: "Отправить на E-mail (sales@dianzanfoundry.com)",
      subjectPrefix: "Быстрая заявка"
    },
    pt: {
      sending: "Enviando cotação…",
      missingContact: "Informe seu e-mail ou WhatsApp para retorno.",
      success: "Cotação enviada para sales@dianzanfoundry.com. Nossa equipe técnica analisará os dados e responderá pelo contato informado.",
      errorLead: "Não foi possível enviar diretamente agora. Use um dos links preenchidos abaixo para não perder os dados:",
      waBtn: "Enviar via WhatsApp (+86 158 3808 8899)",
      mailBtn: "Enviar por E-mail (sales@dianzanfoundry.com)",
      subjectPrefix: "Cotação rápida"
    }
  };

  function getLocale() {
    const lang = (document.documentElement.lang || "en").toLowerCase();
    if (lang.startsWith("ru")) return I18N.ru;
    if (lang.startsWith("pt")) return I18N.pt;
    return I18N.en;
  }

  function buildFallbackBody(data) {
    const lines = [
      `Part / Model: ${data.partModel || "-"}`,
      `Material: ${data.material || "Mn18Cr2"}`,
      `Quantity & Destination: ${data.quantity || "-"}`,
      `Contact: ${data.buyerContact || "-"}`
    ];
    if (data.notes) lines.push(`Notes: ${data.notes}`);
    return lines.join("\n");
  }

  function renderFallback(statusEl, copy, data) {
    statusEl.className = "part-rfq-status is-error";
    statusEl.textContent = "";

    const msg = document.createElement("div");
    msg.textContent = copy.errorLead;
    statusEl.appendChild(msg);

    const body = buildFallbackBody(data);
    const subject = `${copy.subjectPrefix} — ${data.partModel || "Wear Parts"}`;

    const links = document.createElement("div");
    links.className = "part-rfq-fallback";

    const wa = document.createElement("a");
    wa.href = `https://wa.me/8615838088899?text=${encodeURIComponent(body)}`;
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.textContent = copy.waBtn;

    const mail = document.createElement("a");
    mail.href = `mailto:sales@dianzanfoundry.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    mail.textContent = copy.mailBtn;

    links.appendChild(wa);
    links.appendChild(mail);
    statusEl.appendChild(links);
  }

  for (const form of forms) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const copy = getLocale();
      const statusEl = form.querySelector(".part-rfq-status");
      const submitBtn = form.querySelector('button[type="submit"]');
      const contactInput = form.querySelector('[name="buyerContact"]');

      const data = {
        partModel: (form.querySelector('[name="partModel"]')?.value || form.dataset.partModel || "").trim(),
        material: (form.querySelector('[name="material"]')?.value || "Mn18Cr2").trim(),
        quantity: (form.querySelector('[name="quantity"]')?.value || "").trim(),
        buyerContact: (contactInput?.value || "").trim(),
        notes: (form.querySelector('[name="notes"]')?.value || "").trim()
      };

      if (!data.buyerContact) {
        if (statusEl) {
          statusEl.className = "part-rfq-status is-error";
          statusEl.textContent = copy.missingContact;
        }
        if (contactInput) contactInput.focus();
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = copy.sending;
      }
      if (statusEl) {
        statusEl.className = "part-rfq-status";
        statusEl.textContent = copy.sending;
      }

      try {
        if (typeof window.dzSubmitDirectRfq !== "function") {
          throw new Error("Direct RFQ handler unavailable");
        }
        await window.dzSubmitDirectRfq(data);
        if (statusEl) {
          statusEl.className = "part-rfq-status is-success";
          statusEl.textContent = copy.success;
        }
        const qtyInput = form.querySelector('[name="quantity"]');
        const notesInput = form.querySelector('[name="notes"]');
        if (qtyInput) qtyInput.value = "";
        if (notesInput) notesInput.value = "";
      } catch (_) {
        if (statusEl) renderFallback(statusEl, copy, data);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }
})();
