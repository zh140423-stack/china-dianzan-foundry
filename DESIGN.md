# DESIGN.md — China Dianzan Foundry & Machinery

## Architecture: Three-Strata Industrial Storefront
Combined architecture synthesized from visual design options 1, 2, and 3:

1. **Stratum 1 — Dark Cast-Iron Monolith (Hero & Global Bar)**:
   - Ground `--bg-monolith: #0B0E12`, elevated card `--bg-monolith-card: #13181F`, ink `--ink-monolith: #F4F3EE`.
   - Sticky top navigation with 4-language switcher (`EN`, `RU`, `ES`, `AR`), direct factory video toggle (heat treatment & CNC shop tour), vertical CNC turning photography, and an unbroken 4-tab crusher series quick-bar.
2. **Stratum 2 — Swiss Bone-White Specimen Catalog (Matcher, Index & Workshop Gallery)**:
   - Alternating bone ground `--bg-bone: #F7F5F0` / crisp white `--bg-bone-surface: #FFFFFF` with dark cast ink `--ink-bone: #111418`.
   - Interactive **Crusher Model & Alloy Cross-Matcher** (`Metso HP/C`, `Sandvik CH/CJ`, `SMD/KSD/KMD`, `Terex/Symons`, `Slurry Pumps & Valves`), 3-column numbered metallurgy index (`01`–`03`), 4-row technical spec matrix, and 14-photo filterable workshop gallery with keyboard-accessible lightbox.
3. **Stratum 3 — Prussian Blueprint & Drafting-Ivory RFQ Workbench**:
   - Blueprint section `--bg-blueprint: #0F1D2E` with `--accent` molten top border (`#C24307` for >= 5.1:1 AA contrast on `#FFFFFF`, `--accent-hover: #9C3303`), 4-column trial-order verification bar (Live Video Floor Call, Certified Spectrometer Report, Calibrated Scale Photos, SGS/BV & NDA No-Mark), 4-step quoting workflow, multilingual PDF catalog downloads (`EN/RU/ES/AR`), and elevated Drafting-Ivory (`#F4F1EA`) Quick RFQ card with pre-fill support and WhatsApp / Email / Telegram / Copy triggers.

## Typography & Localization
- **Display**: `Oswald` (uppercase technical headers in EN/RU/ES).
- **Body**: `Source Sans 3`.
- **Technical Specs / Part Numbers**: `JetBrains Mono` with `tabular-nums`.
- **Arabic RTL (`html[lang="ar"]`)**: Uses `Cairo` font stack, sets `dir="rtl"` at document root, updates localized `document.title`, and enforces `dir="ltr"` on phone numbers (`+86 158 3808 8899`), Telegram handles (`@ChinaDianzan`), and email addresses (`sales@dianzanfoundry.com`).
- **Russian Default Entrypoint**: `/ru/index.html` preserves `https://dianzanfoundry.com/ru/` canonical metadata, Yandex verification meta tag, and Russian structured data (`data-default-lang="ru"`, `data-asset-prefix="../"`).
- **8 Dedicated EN/RU Product Landing Pages** (`sitemap.xml` total `10` URLs with mutual `hreflang`):
  - Jaw Crusher Plates: `/jaw-crusher-plates/` & `/ru/jaw-crusher-plates/`
  - Cone Crusher Liners: `/cone-crusher-liners/` & `/ru/cone-crusher-liners/`
  - High-Chrome Wear Parts: `/high-chrome-wear-parts/` & `/ru/high-chrome-wear-parts/`
  - Custom CNC Castings: `/custom-cnc-castings/` & `/ru/custom-cnc-castings/`

## Privacy-Safe Analytics, Attribution & Direct RFQ (`analytics.js`)
- Supports GA4 (`ga4Id`) and Yandex Metrica (`ymId`) with `webvisor: false` (no session recording) and zero buyer PII in analytics payloads (`dzTrack` strips emails, phones, names, notes, and full inquiry URLs).
- Stores UTM & referrer marketing channel classification (`whatsapp`, `telegram`, `email`, `facebook`, `youtube`, `organic_google`, `organic_yandex`, etc.) in `sessionStorage`.
- Direct online RFQ submission (`#submitOnlineBtn` via `dzSubmitDirectRfq`) sends inquiries to `sales@dianzanfoundry.com` at `$0` cost via Web3Forms (`api.web3forms.com/submit`) without leaking buyer details into analytics tags.

## Technical Accuracy Standards
- **Alloy Classification**: Stainless & duplex steels (`304`, `316L`, `2205`) are separated cleanly from carbon & structural alloy steels (`WCB`, `40Cr`, `42CrMo` per `GB/T 3077`).
- **Machining Tolerances**: Avoid blanket `±0.01 mm` claims on raw/machined castings; state `"Machined to drawing tolerances"` / `"ЧПУ проточка по допускам чертежа"` verified with caliper & bore-gauge inspection photos.

## Media Inventory (Real Assets Only)
- **Workshop Videos**: 2 vertical MP4 clips (`assets/foundry-showcase-new.mp4`, `assets/workshop-tour-2026.mp4`) with real JPG posters.
- **Photography**: 14 unretouched factory photos (`3` Stratum/gallery anchors + `11` categorized gallery photos under `assets/gallery/` across jaw plates, cone liners, blow bars/hammers, and CNC/precision parts).
- **Catalogs**: Localized PDF downloads (`assets/China-Dianzan-Catalog-{EN,RU,ES,AR}-2026.pdf`).
