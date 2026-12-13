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

## Media Inventory (Real Assets Only)
- **Workshop Videos**: 2 vertical MP4 clips (`assets/video-quench.mp4`, `assets/video-tour.mp4`) with real JPG posters.
- **Photography**: 14 unretouched factory photos (`3` Stratum/gallery anchors + `11` categorized gallery photos under `assets/gallery/` across jaw plates, cone liners, blow bars/hammers, and CNC/precision parts).
- **Catalogs**: Localized PDF downloads (`assets/China-Dianzan-Catalog-{EN,RU,ES,AR}-2026.pdf`).
