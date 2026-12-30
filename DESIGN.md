# DESIGN.md — China Dianzan Foundry & Machinery

## Visual Direction: Swiss Industrial Catalog (White, Cool-Grey & Deep Cobalt)
A clean, bright, high-legibility engineering catalog design system built for global quarry, mining, and B2B foundry procurement teams:

1. **Color Palette**:
   - **Primary Canvas**: `#FFFFFF`
   - **Alternate Architectural Grey Band**: `#F4F6FA`
   - **Elevated Card Surface**: `#FFFFFF` with `1px solid #E2E8F0` hairline border and soft elevation `0 8px 24px rgba(15, 23, 42, 0.05)`
   - **Primary Text Ink**: `#0F172A` (> 14:1 contrast on white)
   - **Secondary Muted Ink**: `#475569` (> 7:1 contrast on white)
   - **Signature Brand Accent**: Deep Cobalt Industrial Blue `#0F3A8A` (hover `#0A2A66`, soft blue tint `#EEF3FB`, border tint `#C7D7F5`)
   - **Lightbox Scrim**: Dark slate `rgba(15, 23, 42, 0.88)` for high-contrast inspection of workshop photography.
2. **Signature Section Motif**:
   - Major `.section-head h2` and `.part-tech-hub > h2` headings carry a crisp cobalt rectangular lead bar (`24px × 9px`, `#0F3A8A`, `2px` radius) aligned via `inline-flex` across LTR and RTL layouts.
3. **Catalog Structure**:
   - **Sticky White Header**: Translucent white (`rgba(255, 255, 255, 0.96)`) with `backdrop-filter: blur(10px)` and `1px solid #E2E8F0` bottom rule, 4-language switcher (`EN`, `RU`, `ES`, `AR`) + `PT-BR` link, outline Email CTA, and cobalt WhatsApp CTA.
   - **Bright Architectural Hero**: Soft `#F6F8FC` → `#FFFFFF` gradient, crisp white spec cards with cobalt mono values, workshop video/photo stage, and `#F4F6FA` 4-step crusher series quick-selector strip.
   - **Engineering Matcher, Alloy Index & Spares Matrix**: Interactive crusher model & alloy cross-matcher (`Metso HP/C`, `Sandvik CH/CJ`, `SMD/KSD/KMD`, `Terex/Symons`, `Slurry Pumps & Valves`), 3-column metallurgy index, specification matrix with `#EEF3FB` / `#0F3A8A` headers, and a 2-column mechanical & wear spares reference paired with real workshop photos.
   - **Quality Capability, Testing Checklist & Direct RFQ**: 3-pillar delivery capability row (`01` Raw Material & Melt Control, `02` Drawing Review & CNC Machining, `03` Batch Inspection & Scale Proof), compact inspection equipment checklist table, 4-column verification bar, 4-step quoting workflow, and clean white `#rfqForm` card with `3px solid #0F3A8A` top accent bar.
   - **Parts Catalog Harmonization (`parts.css`)**: All 33 `/parts/`, `/ru/parts/`, and `/pt-br/` pages share the identical Swiss White, Cool-Grey, and Deep Cobalt palette with AA contrast ≥ 4.5:1 across all light surfaces.

## Typography & Localization
- **Display**: `Plus Jakarta Sans` (`600; 700`) — clean modern industrial sans.
- **Body**: `Source Sans 3` (`400; 600; 700`).
- **Technical Specs / Part Numbers**: `JetBrains Mono` (`400; 500; 600`) with `tabular-nums`.
- **Arabic RTL (`html[lang="ar"]`)**: Uses `Cairo` font stack, sets `dir="rtl"` at document root, updates localized `document.title`, and enforces `dir="ltr"` on phone numbers (`+86 158 3808 8899`) and email addresses (`sales@dianzanfoundry.com`).
- **Russian Default Entrypoint**: `/ru/index.html` preserves `https://dianzanfoundry.com/ru/` canonical metadata, Yandex verification meta tag, and Russian structured data (`data-default-lang="ru"`, `data-asset-prefix="../"`).
- **8 Dedicated EN/RU Product Landing Pages + 33 EN/RU/PT-BR Model Pages**:
  - Jaw Crusher Plates: `/jaw-crusher-plates/` & `/ru/jaw-crusher-plates/`
  - Cone Crusher Liners: `/cone-crusher-liners/` & `/ru/cone-crusher-liners/`
  - High-Chrome Wear Parts: `/high-chrome-wear-parts/` & `/ru/high-chrome-wear-parts/`
  - Custom CNC Castings: `/custom-cnc-castings/` & `/ru/custom-cnc-castings/`

## Privacy-Safe Analytics, Attribution & Direct RFQ (`analytics.js`)
- Supports GA4 (`ga4Id`) and Yandex Metrica (`ymId`) with `webvisor: false` (no session recording) and zero buyer PII in analytics payloads (`dzTrack` strips emails, phones, names, notes, and full inquiry URLs).
- Direct online RFQ submission (`#submitOnlineBtn` via `dzSubmitDirectRfq`) sends inquiries to `sales@dianzanfoundry.com` via Web3Forms without leaking buyer details into analytics tags.

## Technical Accuracy Standards
- **Alloy Classification**: Stainless & duplex steels (`304`, `316L`, `2205`) are separated cleanly from carbon & structural alloy steels (`WCB`, `40Cr`, `42CrMo` per `GB/T 3077`).
- **Machining Tolerances**: State `"Machined to drawing tolerances"` / `"ЧПУ проточка по допускам чертежа"` verified with caliper & bore-gauge inspection photos.

## Media Inventory (Real Assets Only)
- **Workshop Videos**: 2 vertical MP4 clips (`assets/foundry-showcase-new.mp4`, `assets/workshop-tour-2026.mp4`) with real WebP/JPG posters.
- **Photography**: All existing unretouched factory photos under `assets/` and `assets/gallery/` preserved untouched.
- **Catalogs**: Localized PDF downloads (`assets/China-Dianzan-Catalog-{EN,RU,ES,AR}-2026.pdf`).
