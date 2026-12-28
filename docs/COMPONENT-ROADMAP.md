# Component roadmap: 97 genuinely distinct controls

This document fixes the originally selected scope at 97. An item becomes complete only when its implemented, standalone reusable component has a public API, independent state, interaction and accessibility checks, exact package inventory (if published), and a working live demo. No duplicate visual skins count. All 97 rows are verified live at the historical production v1.0.0 checkpoint recorded in [README](../README.md#project-status); this is the completed original scope, not a proposal for adding more components. It does not certify new deployments, releases or package variants.

Each control owns native browser interactions where possible, supports keyboard and touch, writes only text into dynamic text nodes, avoids unnecessary data access, and suppresses nonessential movement when reduced motion is requested. All decoration is original and fictional. Controls involving correspondence are local UI abstractions, not actual messages, reservations, deliveries or payments.

## 01 — Correspondence (20)

| Component | Distinct user operation | Status |
|---|---|---|
| Seal Press | Reversible boolean closure with sealed envelope choreography | Verified live |
| Fold Layout | Select a crease pattern with interactive fold visualization | Verified live |
| Letter Composer | Local draft editor with grapheme count and explicit reset | Verified live |
| Address Block | Structured fictional recipient/address editor with field-level validation | Verified live |
| Envelope Sizer | Choose an envelope geometry based on document dimensions | Verified live |
| Letter Pagination | Navigate locally supplied multi-page letter content | Verified live |
| Script Size | Adjustable reading typography using an input range | Verified live |
| Ink Swatch | Choose a text-contrast-aware ink color from supplied swatches | Verified live |
| Stationery Grid | Select multiple paper cards, with clear and select-all operations | Verified live |
| Stamp Composer | Arrange a word/initial monogram into a preview seal without HTML insertion | Verified live |
| Signature Field | Draw and clear a local symbolic flourish using pointer and keyboard alternatives | Verified live |
| Correspondence Tabs | Navigate letter sections with a roving keyboard focus | Verified live |
| Letter Stack | Reorder drafts by accessible move up/down controls and preserve stable IDs | Verified live |
| Draft Compare | Compare two local text revisions with visible textual diffs | Verified live |
| Reply Thread | Expand and collapse nested local correspondence entries | Verified live |
| Envelope Insert | Add/remove fictional letter inserts constrained by displayed capacity | Verified live |
| Ribbon Toggle | Independently toggle a local binding-state indicator | Verified live |
| Postmark Clock | Pick a local date and time with a stamped preview | Verified live |
| Contact Picker | Search and select an entry from caller-supplied fictional contacts | Verified live |
| Message Status | A read-only step indicator representing caller-provided delivery states | Verified live |

## 02 — Botanical archive (20)

| Component | Distinct user operation | Status |
|---|---|---|
| Archive Index | Search stationery motifs and select an item by stable ID | Verified live |
| Pressed Leaf Accordion | Expand catalog entries one at a time, preserving keyboard focus | Verified live |
| Herbarium Tag Builder | Create and remove decorative text labels with duplicate handling | Verified live |
| Specimen Sort | Sort catalog rows by caller-defined fields and explicit direction | Verified live |
| Palette Compare | Compare two hex color swatches with calculated text contrast ratio | Verified live |
| Paper Texture Slider | Adjust decorative texture opacity in a bounded range | Verified live |
| Pattern Tile Picker | Select one non-canonical geometric tile pattern in a grid | Verified live |
| Flower Calendar | Navigate a fictional seasonal illustration calendar | Verified live |
| Leaf Count Stepper | Increment and decrement a bounded decorative motif count | Verified live |
| Archive Shelves | Filter using explicit category checkboxes and accessible empty states | Verified live |
| Specimen Drawer | Open a details disclosure panel for a selected item | Verified live |
| Archive Search Tokens | Add/remove multiple search tokens and show matching item count | Verified live |
| Bookplate Editor | Choose title, subtitle and decorative border for a bookplate | Verified live |
| Motif Favorites | Toggle bookmarks in a caller-supplied catalog, with count and event | Verified live |
| Paper Gauge | Compare paper scale using linked numeric bounds with unit label | Verified live |
| Herbarium Matrix | Select a row-and-column intersection in a native table grid | Verified live |
| Stencil Mirror | Toggle original ornamental preview between mirror orientations | Verified live |
| Border Insets | Edit four independently bounded margin values reflected in a preview | Verified live |
| Color Harmony | Visualize a simple HSL hue rotation with contrast text, no asset fetching | Verified live |
| Catalog Breadcrumbs | Navigate an explicitly supplied hierarchy path and backtrack | Verified live |

## 03 — Parcel dispatch (20)

| Component | Distinct user operation | Status |
|---|---|---|
| Dispatch Window | Select an available fictional departure time | Verified live |
| Route Sequence | Rearrange three or more fictional stop names using move controls | Verified live |
| Label Duplex | Switch between front and reverse views of a printable local label | Verified live |
| Parcel Counter | Adjust the number of fictional parcels with numeric constraints | Verified live |
| Delivery Calendar | Choose one available date in a month view | Verified live |
| Route Map | Select an accessible route node from caller-supplied graph data | Verified live |
| Slot Capacity Meter | Show occupied and remaining capacity with numeric labels | Verified live |
| Dispatch Filter | Filter local package records by multiple status checkboxes | Verified live |
| Sortable Dispatch Table | Sort local entries by column and maintain row IDs | Verified live |
| Parcel Dimensions | Edit length/width/height with computed volume and unit conversions | Verified live |
| Weight Bands | Classify numeric fictional weight into caller-defined bands | Verified live |
| Timeline Range | Adjust start/end bounds together with two accessible range inputs | Verified live |
| Batch Selector | Select a subset of local parcels, including explicit all/none | Verified live |
| Delivery Milestones | Expand progress steps and view caller-provided notes | Verified live |
| Pickup Queue | Advance and undo a local FIFO sequence with current item details | Verified live |
| Compartment Selector | Select one available compartment from a locker-like grid | Verified live |
| Label Format | Choose among caller-defined paper label templates with aspect preview | Verified live |
| Route Legend | Toggle route layers in a local static diagram | Verified live |
| Parcel Compare | Compare two caller-provided box records in a semantic table | Verified live |
| Destination Matrix | Select accessible destination/route combinations and reject invalid pairs | Verified live |

## 04 — Reading room (20)

| Component | Distinct user operation | Status |
|---|---|---|
| Reading Bookmark | Set, clear, and return to a numeric local page reference | Verified live |
| Index Navigator | Jump to alphabetically grouped supplied entries | Verified live |
| Reading Progress | Visualize numeric progress with explicit unit and bounds | Verified live |
| Reading Timer | Start, pause, resume and reset a local elapsed-time counter | Verified live |
| Annotation List | Add, edit and remove local text annotations with stable IDs | Verified live |
| Quote Card | Select a caller-provided text excerpt for a local display | Verified live |
| Page Zoom | Adjust local preview scale while preserving readable labels | Verified live |
| Font Switch | Choose among installed system font styles | Verified live |
| Chapter Outline | Expand nested headings and emit selection without global navigation | Verified live |
| Reading Mode | Toggle light/dark paper palettes with contrast-safe text | Verified live |
| Reading Drawer | Open and dismiss a modal details sheet with focus return | Verified live |
| Chapter Search | Filter section titles and mark matches as text without HTML markup | Verified live |
| Footnote Viewer | Expand numbered supplied footnotes inline with focus control | Verified live |
| Reading Ruler | Position a decorative horizontal guide in caller-supplied text | Verified live |
| Book Spine Picker | Select an available book card by stable ID | Verified live |
| Shelf Arrangement | Reorder book entries and preserve focus after moves | Verified live |
| Page Spread | Toggle one-page/two-page reading layouts | Verified live |
| Passage Checklist | Mark supplied study passage tasks complete and reset | Verified live |
| Reader Settings | Edit and reset grouped typography values as one payload | Verified live |
| Text Preview Truncation | Expand and collapse long text at a controlled boundary | Verified live |

## 05 — Atelier planning (17)

| Component | Distinct user operation | Status |
|---|---|---|
| Day Schedule | Edit a local time block list with valid start/end times | Verified live |
| Workroom Board | Move local tasks between explicit columns using native alternatives | Verified live |
| Task Priority | Select a bounded priority level with explanatory label | Verified live |
| Date Range | Select valid start/end dates and report range length | Verified live |
| Weekly Goal | Increment, decrement and reset a bounded goal counter | Verified live |
| Inventory Editor | Edit a local quantity table with per-cell minimum/maximum constraints | Verified live |
| Atelier Budget | Add and remove fictional numeric expense entries with total | Verified live |
| Workload Gauge | Compare caller-defined capacity and assigned work, labeling overflow | Verified live |
| Deadline Sorter | Sort local task deadlines and surface invalid dates | Verified live |
| Overlap Checker | Show overlaps between two editable local planning intervals | Verified live |
| Resource Assignment | Assign caller-defined fictional resources with capacity constraints | Verified live |
| Task Notes | Add/remove task notes with a bounded text length | Verified live |
| Progress Compare | Compare two supplied completion values using labeled bars | Verified live |
| Workroom Checklist | Toggle local checklist entries and report remaining items | Verified live |
| Appointment Choice | Select at most one from overlapping fictional time options | Verified live |
| Stage History | Undo/redo local workflow changes with branch-free history | Verified live |
| Planning Summary | Aggregate caller-supplied task status counts with no editing side effects | Verified live |

## Count

20 + 20 + 20 + 20 + 17 = 97 planned and completed components. Verified live: 97. Remaining to live component target: 0. All 485 source-only guides passed exact hash, byte and link checks. [Production v1.0.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/releases/tag/v1.0.0) passed final security, compiler, documentation and package archive gates; 98 original-code archives and two integrity manifests are publicly available. This roadmap reports verified repository and release evidence instead of treating proposals as completed controls.
