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
    document.getElementById("parts-empty").hidden = cards.some(card => !card.hidden);
  });
}
