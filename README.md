# Witch Letter Atelier

An independent, unofficial web-component collection inspired by the gentle fantasy correspondence atmosphere of *Hello, I Am a Witch and My Crush Wants Me to Make a Love Potion!* (Fall 2026). This project is an original design study, not an official franchise product. No canonical artwork, logos, characters, audio, or potion instructions are included. The visual direction is inked botanical stationery, warm paper, postal seals, and gentle letter choreography.

## Project status

The full **97-component production edition v1.0.0** is released and the gallery is verified live. All 485 reviewed source-only guides match the exact Git blob catalog, independently validated for SHA256, Git blob hashes, 887391 UTF-8 bytes, 104605 words, 2685 relative links and unchanged code-only allowlists in the final hosted release. All 97 standalone packages and umbrella v1.0.0 are public, 98 distinct package names. The final release includes 98 verified registry tarballs and two integrity manifests (100 assets total). Ninety-one independent packages are v0.1.0, Route Map v0.1.1 and five native compatibility corrections v0.2.0; historical archives remain immutable. All 97 original reusable components passed independent hosted browser contracts, aggregate constructor registration, deterministic 229 unique declaration exports with explicit DrawerSpecimen and ChecklistTask aliases, actual pinned TypeScript5.9.3 strict noEmit consumer/declarations and isolated one-dependency advisory audit zero vulnerabilities. The exact Pages artifact passed 930/390/320 gallery widths with both motion preferences, native trusted keyboard/touch independent state, every one of 97 standalone demos at 390/reduced motion, zero page/external errors. Actual public gallery97 modules, catalog97, sitemap98, correct individual version map and exact four newest runtime bytes/canonical/social metadata independently verified. Direct public final4 QA confirmed Slot exact occupancy to 8/10, removal to7/10 and disabled boundary focus (companion5/10); Batch actual Paper150+Garden40→190 g2/2, disabled held/unselected at cap, clear and eligible fill Garden40+Archive80→120 g2/2 (companion0 g); Passage optional alone0/2 required and1/1 optional, both required2/2 native progress, reset Opening focus (companion unchanged); Workroom Draft→Fold→File plus Index4/4, reopening Draft cascades Fold/File blocked while independent Index retained1/4, correct Draft focus and reset0/4 (companion0/4). Zero site-origin errors. Exact final-preview registry archive SHA512 and all public listings independently confirmed. The [verified production release v1.0.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/releases/tag/v1.0.0) contains the exact immutable registry archives and verified umbrella v1.0.0. The hosted [production release run 51791238376](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51791238376) passed all checks at source `ac3257500299eecbb5e15ed9487f8d1e43119dc7`; the public release tag, 100 asset names and digests, 98 checksums, and downloaded umbrella bytes were independently verified. Published archives remain immutable; post-release source documentation records this verification without reissuing any package.

[Open the GitHub Pages preview](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/) · [Browser contract verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51773690494) · [Public Seal Press v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-seal-press).

## Contents

- [Design language](#design-language)
- [Component contracts](#component-contracts)
- [Architecture and lifecycle](docs/ARCHITECTURE.md)
- [Accessibility verification guide](docs/ACCESSIBILITY.md)
- [Support and troubleshooting](SUPPORT.md)
- [Contributor conduct](CODE_OF_CONDUCT.md)
- [Original-code notice](NOTICE.md)
- [Final release quality checklist](docs/FINAL-QUALITY-GATES.md)
- [Interaction and accessibility](#interaction-and-accessibility)
- [Component catalog](#component-catalog)
- [Integration guide](#integration-guide)
- [Distribution](#distribution)
- [Installation and integration](docs/INSTALLATION.md)
- [Exact archive distribution plan](docs/DISTRIBUTION.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md)
- [SEO and Pages evidence](docs/SEO.md)
- [Quality gates](#quality-gates)
- [Individual release and offline preparation plan](#individual-release-and-offline-preparation-plan)
- [Rights and attribution](#rights-and-attribution)

## Design language

Every interaction belongs to the original fictional atelier scene: selection becomes a pressed leaf, a decision becomes a wax-seal stamp, a transfer becomes an envelope traveling between shelves. The same visual vocabulary makes controls discoverable, but each interaction has its own distinct functional contract. A component may be used without its scene decoration.

Paper, ink, muted sage, and dark rose are paired with carefully visible focus outlines. Typography uses system serif and sans-serif families to avoid third-party asset dependencies. Patterns and textures are created in the source as original artwork; nothing is sourced from promotional material. 

## Component contracts

The architecture uses native custom elements, with scoped styling, public properties and attributes, composed custom events, documented parts and slots, and no global event installation. Each control belongs in its own directory with its independently importable implementation, API declarations, usage examples, and test specifications. Every control supports repeat instantiation in separate host elements without state leakage. Event payloads should be JSON-compatible and state updates should be independently usable in applications. Components should not require a shared global store.

Components are organized into five functional neighborhoods: correspondence, botanical archive, reading room, parcel dispatch, and atelier planning. These are the five implemented neighborhoods in the verified 97-control production catalogue. 

## Interaction and accessibility

Mouse interaction must have equivalent keyboard controls. Native controls are preferred over hand-built approximations. Visible focus, clear accessible names, predictable tab order, and actionable state feedback are essential. Motion must respond to reduced-motion preferences and may not be required to interpret a control. All text should be readable without animations, illustration, sound, or color alone. Validate keyboard paths, independent instances, lifecycle reconnects, invalid input, and state serialization before marking a component complete. No autoplaying sound is included.

## Component catalog

| Component | Kit | Public contract | Browser fixture |
|---|---|---|---|
| [Seal Press](kits/correspondence/seal-press/README.md) | Correspondence | Reversible seal, recipient, disabled, composed change | Passed |
| [Dispatch Window](kits/dispatch/dispatch-window/README.md) | Dispatch | Configurable times, availability, native radio selection | Passed |
| [Archive Index](kits/botanical/archive-index/README.md) | Botanical | Filterable motif list, independent native selection, safe text and color | Passed |
| [Letter Composer](kits/correspondence/letter-composer/README.md) | Correspondence | Grapheme-aware local draft editor, reactive limit, clear event | Passed |
| [Route Sequence](kits/dispatch/route-sequence/README.md) | Dispatch | Move stops and restore focus with composed order event | Passed |
| [Palette Compare](kits/botanical/palette-compare/README.md) | Botanical | Relative luminance contrast calculation and color swap | Passed |
| [Reading Bookmark](kits/reading-room/reading-bookmark/README.md) | Reading room | Bounded current page, save/return/clear, event | Passed |
| [Date Range](kits/planning/date-range/README.md) | Atelier planning | Inclusive date arithmetic, reversed range invalid state | Passed |
| [Workroom Board](kits/planning/workroom-board/README.md) | Atelier planning | Three-lane task movement, focus and cloned event | Passed |
| [Stationery Grid](kits/correspondence/stationery-grid/README.md) | Correspondence | Independent multiselect, bulk actions and unavailable cards | Passed |
| [Reading Timer](kits/reading-room/reading-timer/README.md) | Reading room | Monotonic elapsed, pause, resume, reset and disconnect freeze | Passed |
| [Inventory Editor](kits/planning/inventory-editor/README.md) | Atelier planning | Bounded per-row quantities, real totals and event | Passed |
| [Draft Compare](kits/correspondence/draft-compare/README.md) | Correspondence | Bounded line LCS; real added/removed/unchanged counts | Passed |
| [Herbarium Tag Builder](kits/botanical/herbarium-tag-builder/README.md) | Botanical | Normalized unique tags, add/remove focus recovery | Passed |
| [Timeline Range](kits/dispatch/timeline-range/README.md) | Dispatch | Dual noncrossing native endpoints and actual span | Passed |
| [Annotation List](kits/reading-room/annotation-list/README.md) | Reading room | Stable local note IDs; add, edit and removal | Passed |
| [Archive Shelves](kits/botanical/archive-shelves/README.md) | Botanical | Explicit multi-category OR filtering and clear | Passed |
| [Day Schedule](kits/planning/day-schedule/README.md) | Atelier planning | Validated local time blocks, total minutes and overlapping pairs | Passed |
| [Envelope Sizer](kits/correspondence/envelope-sizer/README.md) | Correspondence | Nominal geometric fit, rotation and clearance | Passed |
| [Reader Settings](kits/reading-room/reader-settings/README.md) | Reading room | Live typography settings and reset | Passed |
| [Atelier Budget](kits/planning/atelier-budget/README.md) | Atelier planning | Fictional expense add/remove and integer-cent total | Passed |
| [Fold Layout](kits/correspondence/fold-layout/README.md) | Correspondence | Crease pattern panels and independent fold/unfold illustration | Passed |
| [Pickup Queue](kits/dispatch/pickup-queue/README.md) | Dispatch | Real FIFO and most recent dispatch undo | Passed |
| [Reading Ruler](kits/reading-room/reading-ruler/README.md) | Reading room | Native slider/buttons and semantic current-line highlight | Passed |
| [Address Block](kits/correspondence/address-block/README.md) | Correspondence | Structured fictional required-field completion and literal envelope preview | Passed |
| [Herbarium Matrix](kits/botanical/herbarium-matrix/README.md) | Botanical | Configurable row-and-column coordinate selection and unavailable pairs | Passed |
| [Stage History](kits/planning/stage-history/README.md) | Atelier planning | Bounded real linear undo/redo and future truncation | Passed |
| [Letter Pagination](kits/correspondence/letter-pagination/README.md) | Correspondence | Direct jump, bounded current page and literal page content | Passed |
| [Specimen Sort](kits/botanical/specimen-sort/README.md) | Botanical archive | Stable lexical/numeric sort with semantic aria-sort | Passed |
| [Parcel Dimensions](kits/dispatch/parcel-dimensions/README.md) | Dispatch | Physical dimensions and exact unit conversion | Passed |
| [Border Insets](kits/botanical/border-insets/README.md) | Botanical archive | Four independently bounded print insets and actual visible area | Passed |
| [Reading Drawer](kits/reading-room/reading-drawer/README.md) | Reading room | Native modal note selection and exact focus return | Passed |
| [Weight Bands](kits/dispatch/weight-bands/README.md) | Dispatch | Inclusive integer-gram thresholds and explicit overflow | Passed |
| [Signature Field](kits/correspondence/signature-field/README.md) | Correspondence | Pointer-drawn normalized SVG strokes, motif buttons and undo | Passed |
| [Chapter Outline](kits/reading-room/chapter-outline/README.md) | Reading room | Native hierarchical disclosure and stable local chapter selection | Passed |
| [Label Format](kits/dispatch/label-format/README.md) | Dispatch | Exact template proportions and caller-configurable dimensions | Passed |
| [Envelope Insert](kits/correspondence/envelope-insert/README.md) | Correspondence | Bounded insert thickness with add/remove and freed capacity | Passed |
| [Route Map](kits/dispatch/route-map/README.md) | Dispatch | Graph node selection and real direct neighbor highlights | Passed |
| [Resource Assignment](kits/planning/resource-assignment/README.md) | Atelier planning | Atomic capacity-limited task assignment and unassignment | Passed |
| [Color Harmony](kits/botanical/color-harmony/README.md) | Botanical archive | HSL harmonies, rounded sRGB and relative-luminance ink selection | Passed |
| [Postmark Clock](kits/correspondence/postmark-clock/README.md) | Correspondence | Gregorian calendar validation and exact local postmark | Passed |
| [Overlap Checker](kits/planning/overlap-checker/README.md) | Atelier planning | Half-open interval overlap, adjacent boundaries and gap | Passed |
| [Bookplate Editor](kits/botanical/bookplate-editor/README.md) | Botanical archive | Literal bookplate text, decorative border and reset | Passed |
| [Delivery Calendar](kits/dispatch/delivery-calendar/README.md) | Dispatch | Gregorian calendar, availability and restored selection focus | Passed |
| [Footnote Viewer](kits/reading-room/footnote-viewer/README.md) | Reading room | Numbered inline footnote selection and focus return | Passed |
| [Correspondence Tabs](kits/correspondence/correspondence-tabs/README.md) | Correspondence | Roving native keyboard tabs and disabled-tab skipping | Passed |
| [Catalog Breadcrumbs](kits/botanical/catalog-breadcrumbs/README.md) | Botanical archive | Validated hierarchical path and ancestor backtracking | Passed |
| [Page Zoom](kits/reading-room/page-zoom/README.md) | Reading room | Bounded local view zoom, scroll and reset | Passed |
| [Stamp Composer](kits/correspondence/stamp-composer/README.md) | Correspondence | Bounded ASCII monogram and selectable seal geometry | Passed |
| [Archive Search Tokens](kits/botanical/archive-search-tokens/README.md) | Botanical archive | Normalized AND tokens across literal records and tags | Passed |
| [Compartment Selector](kits/dispatch/compartment-selector/README.md) | Dispatch | Available capacity-bounded locker selection and clear | Passed |
| [Ink Swatch](kits/correspondence/ink-swatch/README.md) | Correspondence | Caller-supplied ink and paper with computed contrast ratio | Passed |
| [Parcel Compare](kits/dispatch/parcel-compare/README.md) | Dispatch | Two parcel records, volume and signed comparison deltas | Passed |
| [Planning Summary](kits/planning/planning-summary/README.md) | Atelier planning | Full read-only task counts plus local status drilldown | Passed |
| [Label Duplex](kits/dispatch/label-duplex/README.md) | Dispatch | Independent supplied label faces and real side selection | Passed |
| [Index Navigator](kits/reading-room/index-navigator/README.md) | Reading room | Alphabetic groups and actual heading jump/focus | Passed |
| [Deadline Sorter](kits/planning/deadline-sorter/README.md) | Atelier planning | Gregorian deadline ordering, stable ties and invalid-last | Passed |
| [Reply Thread](kits/correspondence/reply-thread/README.md) | Correspondence | Actual nested branches and retained expanded replies | Passed |
| [Pattern Tile Picker](kits/botanical/pattern-tile-picker/README.md) | Botanical archive | Native radio selection of original CSS pattern tile | Passed |
| [Workload Gauge](kits/planning/workload-gauge/README.md) | Atelier planning | Capacity, assigned, real percent and numeric overflow | Passed |
| [Route Legend](kits/dispatch/route-legend/README.md) | Dispatch | Independent caller-supplied SVG layer toggles | Passed |
| [Paper Gauge](kits/botanical/paper-gauge/README.md) | Botanical archive | Linked noncrossing gsm bounds and actual span | Passed |
| [Text Preview Truncation](kits/reading-room/text-preview-truncation/README.md) | Reading room | Grapheme-aware expand/collapse and safe literal text | Passed |
| [Contact Picker](kits/correspondence/contact-picker/README.md) | Correspondence | Fictional contact matching and independent selected contact | Passed |
| [Page Spread](kits/reading-room/page-spread/README.md) | Reading room | One/two-page navigation, layout and odd final page | Passed |
| [Appointment Choice](kits/planning/appointment-choice/README.md) | Atelier planning | Exclusive available appointment choice and real conflicts | Passed |
| [Message Status](kits/correspondence/message-status/README.md) | Correspondence | Read-only caller stage and independent host-controlled preview | Passed |
| [Stencil Mirror](kits/botanical/stencil-mirror/README.md) | Botanical archive | Original bounded line coordinates and true x/y mirror | Passed |
| [Progress Compare](kits/planning/progress-compare/README.md) | Atelier planning | Normalized percentage-point and raw completion differences | Passed |
| [Letter Stack](kits/correspondence/letter-stack/README.md) | Correspondence | Drag/local keyboard reorder with stable draft IDs | Passed |
| [Flower Calendar](kits/botanical/flower-calendar/README.md) | Botanical archive | Twelve fictional month motifs and month wrap | Passed |
| [Task Priority](kits/planning/task-priority/README.md) | Atelier planning | Configurable bounded priority and explanatory levels | Passed |
| [Pressed Leaf Accordion](kits/botanical/pressed-leaf-accordion/README.md) | Botanical archive | Single expanded catalog region and keyboard heading focus | Passed |
| [Parcel Counter](kits/dispatch/parcel-counter/README.md) | Dispatch | Bounded count, step and actual count beyond illustration cap | Passed |
| [Quote Card](kits/reading-room/quote-card/README.md) | Reading room | Literal original/local excerpts and source caption | Passed |
| [Script Size](kits/correspondence/script-size/README.md) | Correspondence | Native letter typography scale with live sample | Passed |
| [Dispatch Filter](kits/dispatch/dispatch-filter/README.md) | Dispatch | Local fictional dispatch record filtering by status | Passed |
| [Weekly Goal](kits/planning/weekly-goal/README.md) | Planning | Bounded goal counter with reset and an actual progress display | Passed |
| [Ribbon Toggle](kits/correspondence/ribbon-toggle/README.md) | Correspondence | Native switch toggles fictional bundle binding | Passed |
| [Book Spine Picker](kits/reading-room/book-spine-picker/README.md) | Reading room | Select available book spine with actual cover contrast | Passed |
| [Delivery Milestones](kits/dispatch/delivery-milestones/README.md) | Dispatch | Expand independent milestone notes without changing status | Passed |
| [Paper Texture Slider](kits/botanical/paper-texture-slider/README.md) | Botanical archive | Bounded visual local grain intensity with reset | Passed |
| [Specimen Drawer](kits/botanical/specimen-drawer/README.md) | Botanical archive | Retrieve one fictional specimen and return with exact focus | Passed |
| [Sortable Dispatch Table](kits/dispatch/sortable-dispatch-table/README.md) | Dispatch | Native stable destination/date/count table sorting | Passed |
| [Destination Matrix](kits/dispatch/destination-matrix/README.md) | Dispatch | Choose only permitted fictional destination-route pairs | Passed |
| [Reading Progress](kits/reading-room/reading-progress/README.md) | Reading room | Actual bounded completed page counts and ratio | Passed |
| [Task Notes](kits/planning/task-notes/README.md) | Atelier planning | Task-local notes and independently preserved drafts | Passed |
| [Motif Favorites](kits/botanical/motif-favorites/README.md) | Botanical archive | Bookmark original motifs with favorites-only local filter | Passed |
| [Chapter Search](kits/reading-room/chapter-search/README.md) | Reading room | Literal title/excerpt search and safe DOM-only highlighting | Passed |
| [Font Switch](kits/reading-room/font-switch/README.md) | Reading room | Select local installed system font stack | Passed |
| [Leaf Count Stepper](kits/botanical/leaf-count-stepper/README.md) | Botanical archive | Actual bounded original SVG leaf path count | Passed |
| [Reading Mode](kits/reading-room/reading-mode/README.md) | Reading room | Local contrast-checked paper palette or system preference | Passed |
| [Shelf Arrangement](kits/reading-room/shelf-arrangement/README.md) | Reading room | Real ordered shelf transfers constrained by capacity | Passed |
| [Slot Capacity Meter](kits/botanical/slot-capacity-meter/README.md) | Botanical archive | Per-slot actual occupancy and aggregate capacity | Passed |
| [Batch Selector](kits/dispatch/batch-selector/README.md) | Dispatch | Eligible parcel selection with bounded batch and weight | Passed |
| [Passage Checklist](kits/reading-room/passage-checklist/README.md) | Reading room | Separate required and optional reading completion | Passed |
| [Workroom Checklist](kits/planning/workroom-checklist/README.md) | Atelier planning | Task prerequisites and actual reopening cascade | Passed |

Each implementation controls a different real interaction. An envelope seal is not a stylized equivalent of a time selection, and neither is equivalent to searching and choosing a stationery motif. No decorative variants are counted as additional controls.

[97-component roadmap and honest progress](docs/COMPONENT-ROADMAP.md) · [Ninety-seven-component deployment](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811) · [Ninety-seven-component package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099).

## Integration guide

Use native module imports in a document or bundler targeting browsers with Custom Elements v1 and DOM support. Each module registers one unique custom-element name. The modules do not require global styles, a framework, or dependencies. Import only what your application uses. For example:

```html
<script type="module" src="./kits/correspondence/seal-press/index.js"></script>
<wla-seal-press recipient="Garden keeper"></wla-seal-press>
```

A host may own multiple instances with separate properties and observe their composed events. Change a property rather than querying private shadow elements. The component APIs deliberately distinguish programmatic updates (silent) from user-driven selections (events). Treat event data as untrusted text in consumer code. The gallery permits direct mouse and keyboard experimentation, but the underlying reusable controls need not adopt gallery styling.

## Distribution

GitHub Pages hosts the verified production gallery from GitHub Actions. Earlier incremental gallery checks remain historical evidence. The initial live Seal Press was directly checked by mouse and keyboard and its independent companion instance preserved state. GitHub Packages hosts approved original code only. Public npm registry submission remains deferred. Personal and organization npm forms may be prepared offline but not submitted, and no new npm availability is asserted. Seal Press v0.1.0 publication passed the browser fixture and exact package inventory checks. Registry authentication may be necessary for package downloads; configure the `@brajesh31-dev` scope with the GitHub registry and authorized token without committing credentials.

```sh
npm install @brajesh31-dev/wla-seal-press@0.1.0 --registry=https://npm.pkg.github.com
```

The initial three-component, six-component, nine-component, twelve-component, fifteen-component, eighteen-component, twenty-one-component, twenty-four-component, twenty-seven-component, thirty-component, thirty-three-component, thirty-six-component, thirty-nine-component, forty-two-component, forty-five-component, forty-eight-component, fifty-one-component, fifty-four-component, fifty-seven-component, sixty-component, sixty-three-component, sixty-six-component, sixty-nine-component, seventy-two-component, seventy-five-component, seventy-eight-component, eighty-one-component, eighty-four-component, eighty-seven-component, ninety-component, ninety-three-component and ninety-seven-component batches were published after browser contract verification covering each component and aggregate registration, plus exact code-only artifact checks. Each registry listing and public visibility was separately confirmed.

| GitHub Package | Version | Install |
|---|---|---|
| [Seal Press](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-seal-press) | 0.1.0 | `npm install @brajesh31-dev/wla-seal-press@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dispatch Window](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-dispatch-window) | 0.1.0 | `npm install @brajesh31-dev/wla-dispatch-window@0.1.0 --registry=https://npm.pkg.github.com` |
| [Archive Index](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-index) | 0.1.0 | `npm install @brajesh31-dev/wla-archive-index@0.1.0 --registry=https://npm.pkg.github.com` |
| [Letter Composer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-letter-composer) | 0.1.0 | `npm install @brajesh31-dev/wla-letter-composer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Route Sequence](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-route-sequence) | 0.1.0 | `npm install @brajesh31-dev/wla-route-sequence@0.1.0 --registry=https://npm.pkg.github.com` |
| [Palette Compare](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-palette-compare) | 0.1.0 | `npm install @brajesh31-dev/wla-palette-compare@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Bookmark](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-bookmark) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-bookmark@0.1.0 --registry=https://npm.pkg.github.com` |
| [Date Range](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-date-range) | 0.1.0 | `npm install @brajesh31-dev/wla-date-range@0.1.0 --registry=https://npm.pkg.github.com` |
| [Workroom Board](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-workroom-board) | 0.1.0 | `npm install @brajesh31-dev/wla-workroom-board@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stationery Grid](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stationery-grid) | 0.1.0 | `npm install @brajesh31-dev/wla-stationery-grid@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Timer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-timer) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-timer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Inventory Editor](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-inventory-editor) | 0.1.0 | `npm install @brajesh31-dev/wla-inventory-editor@0.1.0 --registry=https://npm.pkg.github.com` |
| [Draft Compare](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-draft-compare) | 0.2.0 | `npm install @brajesh31-dev/wla-draft-compare@0.2.0 --registry=https://npm.pkg.github.com` |
| [Herbarium Tag Builder](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-herbarium-tag-builder) | 0.1.0 | `npm install @brajesh31-dev/wla-herbarium-tag-builder@0.1.0 --registry=https://npm.pkg.github.com` |
| [Timeline Range](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-timeline-range) | 0.1.0 | `npm install @brajesh31-dev/wla-timeline-range@0.1.0 --registry=https://npm.pkg.github.com` |
| [Annotation List](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-annotation-list) | 0.1.0 | `npm install @brajesh31-dev/wla-annotation-list@0.1.0 --registry=https://npm.pkg.github.com` |
| [Archive Shelves](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-shelves) | 0.2.0 | `npm install @brajesh31-dev/wla-archive-shelves@0.2.0 --registry=https://npm.pkg.github.com` |
| [Day Schedule](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-day-schedule) | 0.1.0 | `npm install @brajesh31-dev/wla-day-schedule@0.1.0 --registry=https://npm.pkg.github.com` |
| [Envelope Sizer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-envelope-sizer) | 0.1.0 | `npm install @brajesh31-dev/wla-envelope-sizer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reader Settings](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reader-settings) | 0.1.0 | `npm install @brajesh31-dev/wla-reader-settings@0.1.0 --registry=https://npm.pkg.github.com` |
| [Atelier Budget](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-atelier-budget) | 0.1.0 | `npm install @brajesh31-dev/wla-atelier-budget@0.1.0 --registry=https://npm.pkg.github.com` |
| [Fold Layout](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-fold-layout) | 0.1.0 | `npm install @brajesh31-dev/wla-fold-layout@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pickup Queue](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-pickup-queue) | 0.1.0 | `npm install @brajesh31-dev/wla-pickup-queue@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Ruler](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-ruler) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-ruler@0.1.0 --registry=https://npm.pkg.github.com` |
| [Address Block](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-address-block) | 0.1.0 | `npm install @brajesh31-dev/wla-address-block@0.1.0 --registry=https://npm.pkg.github.com` |
| [Herbarium Matrix](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-herbarium-matrix) | 0.1.0 | `npm install @brajesh31-dev/wla-herbarium-matrix@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stage History](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stage-history) | 0.1.0 | `npm install @brajesh31-dev/wla-stage-history@0.1.0 --registry=https://npm.pkg.github.com` |
| [Letter Pagination](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-letter-pagination) | 0.1.0 | `npm install @brajesh31-dev/wla-letter-pagination@0.1.0 --registry=https://npm.pkg.github.com` |
| [Specimen Sort](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-specimen-sort) | 0.1.0 | `npm install @brajesh31-dev/wla-specimen-sort@0.1.0 --registry=https://npm.pkg.github.com` |
| [Parcel Dimensions](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-parcel-dimensions) | 0.1.0 | `npm install @brajesh31-dev/wla-parcel-dimensions@0.1.0 --registry=https://npm.pkg.github.com` |
| [Border Insets](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-border-insets) | 0.1.0 | `npm install @brajesh31-dev/wla-border-insets@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Drawer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-drawer) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-drawer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Weight Bands](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-weight-bands) | 0.1.0 | `npm install @brajesh31-dev/wla-weight-bands@0.1.0 --registry=https://npm.pkg.github.com` |
| [Signature Field](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-signature-field) | 0.1.0 | `npm install @brajesh31-dev/wla-signature-field@0.1.0 --registry=https://npm.pkg.github.com` |
| [Chapter Outline](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-chapter-outline) | 0.1.0 | `npm install @brajesh31-dev/wla-chapter-outline@0.1.0 --registry=https://npm.pkg.github.com` |
| [Label Format](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-label-format) | 0.1.0 | `npm install @brajesh31-dev/wla-label-format@0.1.0 --registry=https://npm.pkg.github.com` |
| [Envelope Insert](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-envelope-insert) | 0.1.0 | `npm install @brajesh31-dev/wla-envelope-insert@0.1.0 --registry=https://npm.pkg.github.com` |
| [Route Map](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-route-map) | 0.1.1 | `npm install @brajesh31-dev/wla-route-map@0.1.1 --registry=https://npm.pkg.github.com` |
| [Resource Assignment](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-resource-assignment) | 0.1.0 | `npm install @brajesh31-dev/wla-resource-assignment@0.1.0 --registry=https://npm.pkg.github.com` |
| [Color Harmony](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-color-harmony) | 0.1.0 | `npm install @brajesh31-dev/wla-color-harmony@0.1.0 --registry=https://npm.pkg.github.com` |
| [Postmark Clock](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-postmark-clock) | 0.1.0 | `npm install @brajesh31-dev/wla-postmark-clock@0.1.0 --registry=https://npm.pkg.github.com` |
| [Overlap Checker](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-overlap-checker) | 0.1.0 | `npm install @brajesh31-dev/wla-overlap-checker@0.1.0 --registry=https://npm.pkg.github.com` |
| [Bookplate Editor](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-bookplate-editor) | 0.1.0 | `npm install @brajesh31-dev/wla-bookplate-editor@0.1.0 --registry=https://npm.pkg.github.com` |
| [Delivery Calendar](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-delivery-calendar) | 0.1.0 | `npm install @brajesh31-dev/wla-delivery-calendar@0.1.0 --registry=https://npm.pkg.github.com` |
| [Footnote Viewer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-footnote-viewer) | 0.1.0 | `npm install @brajesh31-dev/wla-footnote-viewer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Correspondence Tabs](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-correspondence-tabs) | 0.1.0 | `npm install @brajesh31-dev/wla-correspondence-tabs@0.1.0 --registry=https://npm.pkg.github.com` |
| [Catalog Breadcrumbs](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-catalog-breadcrumbs) | 0.1.0 | `npm install @brajesh31-dev/wla-catalog-breadcrumbs@0.1.0 --registry=https://npm.pkg.github.com` |
| [Page Zoom](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-page-zoom) | 0.1.0 | `npm install @brajesh31-dev/wla-page-zoom@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stamp Composer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stamp-composer) | 0.1.0 | `npm install @brajesh31-dev/wla-stamp-composer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Archive Search Tokens](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-search-tokens) | 0.2.0 | `npm install @brajesh31-dev/wla-archive-search-tokens@0.2.0 --registry=https://npm.pkg.github.com` |
| [Compartment Selector](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-compartment-selector) | 0.1.0 | `npm install @brajesh31-dev/wla-compartment-selector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Swatch](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-ink-swatch) | 0.1.0 | `npm install @brajesh31-dev/wla-ink-swatch@0.1.0 --registry=https://npm.pkg.github.com` |
| [Parcel Compare](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-parcel-compare) | 0.1.0 | `npm install @brajesh31-dev/wla-parcel-compare@0.1.0 --registry=https://npm.pkg.github.com` |
| [Planning Summary](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-planning-summary) | 0.1.0 | `npm install @brajesh31-dev/wla-planning-summary@0.1.0 --registry=https://npm.pkg.github.com` |
| [Label Duplex](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-label-duplex) | 0.1.0 | `npm install @brajesh31-dev/wla-label-duplex@0.1.0 --registry=https://npm.pkg.github.com` |
| [Index Navigator](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-index-navigator) | 0.1.0 | `npm install @brajesh31-dev/wla-index-navigator@0.1.0 --registry=https://npm.pkg.github.com` |
| [Deadline Sorter](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-deadline-sorter) | 0.1.0 | `npm install @brajesh31-dev/wla-deadline-sorter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reply Thread](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reply-thread) | 0.1.0 | `npm install @brajesh31-dev/wla-reply-thread@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pattern Tile Picker](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-pattern-tile-picker) | 0.1.0 | `npm install @brajesh31-dev/wla-pattern-tile-picker@0.1.0 --registry=https://npm.pkg.github.com` |
| [Workload Gauge](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-workload-gauge) | 0.1.0 | `npm install @brajesh31-dev/wla-workload-gauge@0.1.0 --registry=https://npm.pkg.github.com` |
| [Route Legend](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-route-legend) | 0.1.0 | `npm install @brajesh31-dev/wla-route-legend@0.1.0 --registry=https://npm.pkg.github.com` |
| [Paper Gauge](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-paper-gauge) | 0.1.0 | `npm install @brajesh31-dev/wla-paper-gauge@0.1.0 --registry=https://npm.pkg.github.com` |
| [Text Preview Truncation](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-text-preview-truncation) | 0.1.0 | `npm install @brajesh31-dev/wla-text-preview-truncation@0.1.0 --registry=https://npm.pkg.github.com` |
| [Contact Picker](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-contact-picker) | 0.2.0 | `npm install @brajesh31-dev/wla-contact-picker@0.2.0 --registry=https://npm.pkg.github.com` |
| [Page Spread](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-page-spread) | 0.1.0 | `npm install @brajesh31-dev/wla-page-spread@0.1.0 --registry=https://npm.pkg.github.com` |
| [Appointment Choice](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-appointment-choice) | 0.1.0 | `npm install @brajesh31-dev/wla-appointment-choice@0.1.0 --registry=https://npm.pkg.github.com` |
| [Message Status](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-message-status) | 0.1.0 | `npm install @brajesh31-dev/wla-message-status@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stencil Mirror](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stencil-mirror) | 0.1.0 | `npm install @brajesh31-dev/wla-stencil-mirror@0.1.0 --registry=https://npm.pkg.github.com` |
| [Progress Compare](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-progress-compare) | 0.1.0 | `npm install @brajesh31-dev/wla-progress-compare@0.1.0 --registry=https://npm.pkg.github.com` |
| [Letter Stack](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-letter-stack) | 0.1.0 | `npm install @brajesh31-dev/wla-letter-stack@0.1.0 --registry=https://npm.pkg.github.com` |
| [Flower Calendar](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-flower-calendar) | 0.1.0 | `npm install @brajesh31-dev/wla-flower-calendar@0.1.0 --registry=https://npm.pkg.github.com` |
| [Task Priority](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-task-priority) | 0.1.0 | `npm install @brajesh31-dev/wla-task-priority@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pressed Leaf Accordion](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-pressed-leaf-accordion) | 0.1.0 | `npm install @brajesh31-dev/wla-pressed-leaf-accordion@0.1.0 --registry=https://npm.pkg.github.com` |
| [Parcel Counter](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-parcel-counter) | 0.1.0 | `npm install @brajesh31-dev/wla-parcel-counter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Quote Card](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-quote-card) | 0.1.0 | `npm install @brajesh31-dev/wla-quote-card@0.1.0 --registry=https://npm.pkg.github.com` |
| [Script Size](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-script-size) | 0.1.0 | `npm install @brajesh31-dev/wla-script-size@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dispatch Filter](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-dispatch-filter) | 0.2.0 | `npm install @brajesh31-dev/wla-dispatch-filter@0.2.0 --registry=https://npm.pkg.github.com` |
| [Weekly Goal](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-weekly-goal) | 0.1.0 | `npm install @brajesh31-dev/wla-weekly-goal@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ribbon Toggle](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-ribbon-toggle) | 0.1.0 | `npm install @brajesh31-dev/wla-ribbon-toggle@0.1.0 --registry=https://npm.pkg.github.com` |
| [Book Spine Picker](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-book-spine-picker) | 0.1.0 | `npm install @brajesh31-dev/wla-book-spine-picker@0.1.0 --registry=https://npm.pkg.github.com` |
| [Delivery Milestones](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-delivery-milestones) | 0.1.0 | `npm install @brajesh31-dev/wla-delivery-milestones@0.1.0 --registry=https://npm.pkg.github.com` |
| [Paper Texture Slider](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-paper-texture-slider) | 0.1.0 | `npm install @brajesh31-dev/wla-paper-texture-slider@0.1.0 --registry=https://npm.pkg.github.com` |
| [Specimen Drawer](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-specimen-drawer) | 0.1.0 | `npm install @brajesh31-dev/wla-specimen-drawer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Sortable Dispatch Table](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-sortable-dispatch-table) | 0.1.0 | `npm install @brajesh31-dev/wla-sortable-dispatch-table@0.1.0 --registry=https://npm.pkg.github.com` |
| [Destination Matrix](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-destination-matrix) | 0.1.0 | `npm install @brajesh31-dev/wla-destination-matrix@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Progress](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-progress) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-progress@0.1.0 --registry=https://npm.pkg.github.com` |
| [Task Notes](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-task-notes) | 0.1.0 | `npm install @brajesh31-dev/wla-task-notes@0.1.0 --registry=https://npm.pkg.github.com` |
| [Motif Favorites](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-motif-favorites) | 0.1.0 | `npm install @brajesh31-dev/wla-motif-favorites@0.1.0 --registry=https://npm.pkg.github.com` |
| [Chapter Search](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-chapter-search) | 0.1.0 | `npm install @brajesh31-dev/wla-chapter-search@0.1.0 --registry=https://npm.pkg.github.com` |
| [Font Switch](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-font-switch) | 0.1.0 | `npm install @brajesh31-dev/wla-font-switch@0.1.0 --registry=https://npm.pkg.github.com` |
| [Leaf Count Stepper](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-leaf-count-stepper) | 0.1.0 | `npm install @brajesh31-dev/wla-leaf-count-stepper@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Mode](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-mode) | 0.1.0 | `npm install @brajesh31-dev/wla-reading-mode@0.1.0 --registry=https://npm.pkg.github.com` |
| [Shelf Arrangement](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-shelf-arrangement) | 0.1.0 | `npm install @brajesh31-dev/wla-shelf-arrangement@0.1.0 --registry=https://npm.pkg.github.com` |
| [Slot Capacity Meter](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-slot-capacity-meter) | 0.1.0 | `npm install @brajesh31-dev/wla-slot-capacity-meter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Batch Selector](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-batch-selector) | 0.1.0 | `npm install @brajesh31-dev/wla-batch-selector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Passage Checklist](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-passage-checklist) | 0.1.0 | `npm install @brajesh31-dev/wla-passage-checklist@0.1.0 --registry=https://npm.pkg.github.com` |
| [Workroom Checklist](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-workroom-checklist) | 0.1.0 | `npm install @brajesh31-dev/wla-workroom-checklist@0.1.0 --registry=https://npm.pkg.github.com` |
| [Umbrella package](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/witch-letter-atelier-ui) | 1.0.0 | `npm install @brajesh31-dev/witch-letter-atelier-ui@1.0.0 --registry=https://npm.pkg.github.com` |

[GitHub source prerelease v0.1.0-preview](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/releases/tag/v0.1.0-preview) is explicitly non-production. [Publication checks](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099) verified original-code package contents and actual browser instantiation. The historical v0.32.0 umbrella is the complete component-level preview. The separately versioned [production release v1.0.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/releases/tag/v1.0.0) is now verified.

## Consumer integration checkpoints

Use one compatible import per installed definition; do not load conflicting versions of the same custom-element tag into one document. Both the individual and umbrella subpath can register the same element; they are alternative entry points, not a requirement to import both. Host uses public properties/events and named parts/slots, not shadow implementation internals. The exact published declaration aggregation contains 97 classes and 229 names, with explicit DrawerSpecimen and ChecklistTask aliases. A static declaration inventory check is not TypeScript compilation.

```mermaid
flowchart TD
  A[Host imports one verified module] --> B[Custom element registration]
  B --> C[Independent host instance]
  C --> D[Native shadow controls]
  D --> E[Documented user event]
  F[Host property assignment] --> C
  C --> G[Local visible model state]
  E --> H[Host application decides next action]
  I[Historical aggregate release] --> J[Exact existing individual tarball]
  J --> K[Digest and allowlist verification]
  K --> L[Proposed named individual release asset]
```

[Installation and integration](docs/INSTALLATION.md) provides applied native property/event examples, browser/ES-module setup and lifecycle boundaries. [Troubleshooting](docs/TROUBLESHOOTING.md) separates import resolution, actual installed version, state, accessibility and release evidence.

## Quality gates

- Keep main as the single branch and one genuine changed file per commit.
- Verify functionality through the public component entry point, not just source syntax.
- Document unsupported browser or assistive technology cases honestly.
- Preserve valid security checks and report actual dependency audit status.
- Publish releases, Pages and packages only after respective artifact and deployment checks pass.

## Quality and security records

- [Strict responsive Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811): 97 components, 6 viewport/motion combinations, actual keyboard/touch, 97 direct demos, zero page/external request errors.
- [Exact registry integrity](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099): new immutable archives; historical previous versions preserved.
- [CodeQL alert fixed](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/security/code-scanning/1) via actual source correction and analysis, not dismissal.
- [Changelog](CHANGELOG.md) and [final quality gates](docs/FINAL-QUALITY-GATES.md) distinguish the preview from the target edition.

Latest exact preview source [CodeQL run 51788504700](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504700) succeeded on the all97 gallery commit. [Exact linked97 TypeScript/audit run 51788160572](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788160572) passed with both distinct type alias contracts. [Final candidate CodeQL run 51790895429](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51790895429) and [Pages run 51790895452](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51790895452) passed on exact candidate `cad9fd498dd1f8ca2156e1b762f1236c6b52123f`; the final release job verified zero current open CodeQL alerts. [Baseline TypeScript run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51783085767) identified actual collisions; [same pinned compiler and audit 51784884979](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979) passed strict noEmit after code correction. [Exact source-only guide catalog](docs/GUIDE-CATALOG.json) is the reviewed expected content for the final 485 guides; the final hosted gate checked every actual byte before the 97-control release.

## Production release and installed-version boundary

- The production umbrella is `@brajesh31-dev/witch-letter-atelier-ui@1.0.0`, confirmed as latest on the [public registry listing](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/witch-letter-atelier-ui). The exact install command appears above. Historical v0.32.0 and individual package archives remain immutable.
- [All 485 reviewed source-only guide paths and hashes](docs/GUIDE-CATALOG.json) include the approved native API and Route Map compatibility amendments. They remain outside immutable per-component and umbrella code-only archives.
- The historical final release attached the exact 97 latest verified individual registry archives and umbrella, plus packages.json and SHA256SUMS. Historical preview versions and release tags are never overwritten.
- [Final quality gates](docs/FINAL-QUALITY-GATES.md) require actual exact Pages/CodeQL/typecheck evidence and no current open code-scanning alerts. The production release passed these gates; its registry bytes and 100 public release assets were verified independently. The release manifest and SHA256SUMS are published alongside the archives.

## Individual release and offline preparation plan

The verified v1.0.0 aggregate release and all 98 public GitHub package names remain immutable: 97 individual controls (91 at 0.1.0; Route Map 0.1.1; Archive Shelves, Contact Picker, Draft Compare, Dispatch Filter and Archive Search Tokens 0.2.0) plus umbrella 1.0.0. The aggregate release contains the 98 exact original registry tarballs and packages.json/SHA256SUMS (100 assets) at tag source ac3257500299eecbb5e15ed9487f8d1e43119dc7. Historical production evidence is release run 51791238376; source docs do not alter published bytes. The remaining individual GitHub releases, if absent and separately authorized, will attach exact matching existing archive bytes from the aggregate asset collection, not repack current source or republish GitHub Packages. Candidate tag scheme `<component-slug>-v<actual-version>`; display title `Witch Letter Atelier — <actual component name> v<version>`. Validate actual source tag, exact archive name/version/digests and intended asset before creating each missing release; do not overwrite an existing tag, asset or release. No new individual releases are asserted by this source document.

The original 485 source-only guides remain exact reviewed blobs; newly enhanced root documentation is source-side, does not update those guides or alter historical package inventories. New personal and organization npm candidates are offline-only, distinct destination/scope versions and integrity inventories; no npm contact, stage reservation, approval bypass or submission. See [Distribution](docs/DISTRIBUTION.md), [Release provenance](docs/RELEASE-PROVENANCE.md).

## Rights and attribution

The anime is used solely as thematic reference, identified by its title. The series and associated names and marks remain the property of their respective holders. Original source code uses the MIT license; this does not grant rights to any third-party marks or works. Original gallery-only decoration and external media are excluded from code-only packages. Approved independently implemented code-native geometry remains original software as described in NOTICE.

Trend reference: [Anime Trending, Fall 2026 Week 11 chart, December 20](https://www.animetrending.com/charts/top-anime/2026-12-20).


## Verified package and staging inventory

The [distribution inventory](docs/STAGING-INVENTORY.md) accounts for all 98 existing public GitHub Package versions and 196 separately verified offline public-npm candidates. Public npm submissions remain paused; the original aggregate release and versions remain immutable.
