# Virtual Watchbox / Design v2

**Design direction and end-to-end redesign proposal · December 21, 2026**

## 1. The creative brief

Virtual Watchbox should feel like a contemporary collector's private showroom and working archive. You come to admire your watches, arrange them, look after them, and decide what to buy next. The visual watchbox is the product's strongest expression of that idea. Strap Studio is another example of an interaction that belongs specifically to this product.

The audience spans people buying their first Seiko to collectors keeping records for a Patek Philippe. They care about references, dimensions, fit, provenance, condition, photography, and the enjoyment of assembling a collection. Some will come for entertainment and discovery, others for their records. The same brand needs to accommodate both moods.

The design goals are **editorial authority, visible craftsmanship, practical clarity, and the pleasure of collecting.** Our photography and the user's own watches should carry much of the luxury. The interface can have the confidence of a good instrument, with fewer words, stronger composition, a recognizable identity, and more satisfying interactions.

## 2. What the current product is telling us

I reviewed the live public homepage, Collection, Playground, Discover, Service Room, add-watch catalog, Strap Studio, and sign-in on desktop. I also reviewed the PRD, token layer, shared masthead, route inventory, copy generation and site metadata in the local checkout. Populated collections, private profile states, mobile widths and admin screens require fixture-based visual review before implementation. The observations below combine the live review with source inspection.

| Pattern | Current evidence | Proposed change |
|---|---|---|
| Warm beige everywhere | `brand.colors.bg`, `slot`, `paper`, `paperWarm`, warm ink and gold. The page and physical box occupy almost the same tonal range. | Neutral page surfaces and a distinct brand color. Keep material colors in the box itself and in photography. |
| Luxury expressed through typography | Cormorant, thin serif display, italic fragments, widely tracked labels. Homepage, empty states and Discover repeat the treatment. | Robust upright display type, calmer sans-serif interface and tabular numbers. Give actual editorial articles a wider typographic range. |
| Repeated introductions | Collection has a page title, motto, another explanation, Welcome panel, another headline and multiple add actions. Service Room and Playground repeat the marketing-panel pattern. | Orient the collector once. Use meaningful titles, contextual help and a primary next action. |
| Cards and chips | Empty-state cards, elevated containers, nested panels, filter pills, numeric pills and outlined product tiles. | Flat section structure, dividers, image-led grids, rows and a consistent toolbar. Keep cards where each item is genuinely independently clickable, e.g. a watch, photo or article. |
| Faux magazine treatment | Discover uses issue navigation, section numbers, dates, gold kickers and editorial-sounding recommendations. | Commission the layout around actual recommendation categories, actual watches, dates that mean something and concrete reasons to consider them. |
| Generic copy | “Your source of truth.” “A few additions to elevate and round out your collection.” “A virtual home for what you wear, what you want, and what’s next.” | State the action or useful fact. Let collectors' terminology and real product details create personality. |
| Insufficient visual hierarchy | A relatively small watch in a large dark hero panel. The distinctive collection box appears after generic hero messaging. | The product in use should dominate the first view. Use hero-size object photography and intentional scale. |
| Inconsistent brand presence | The VW monogram, gold rules and serif effectively carry the identity at the moment. | Develop a stronger wordmark/monogram and recognizable color, composition and interaction conventions across site, app icon and sharing. |

The original design-system documentation actively prescribes tracked uppercase eyebrows, and `lib/brand.ts` explicitly names an eyebrow/title/subtitle masthead. PRD v1.15 also standardizes the three-benefit marketing empty state. The next revision needs to change those defaults at the source. Restyling individual pages while retaining those prescriptions would reproduce the same issue over time.

### Our actual competitive advantage

- The customizable virtual box, including real frame and lining treatments, direct manipulation and the real photo view.
- An object-specific owned-watch archive with photos, papers, values and service records.
- A working space for experimenting with watches, straps and future acquisitions.
- A collection worth showing to another enthusiast, independent of the total value or prestige of its brands.

These are the visual material for the redesign. We can use the existing catalog cutouts, material assets, strap composites, and user photos far more intentionally.

## 3. References worth borrowing principles from

| Reference | What I would study for Virtual Watchbox |
|---|---|
| [A Collected Man](https://www.acollectedman.com/) | Huge, tactile watch photography, white surrounding space, straightforward editorial metadata, and visual confidence. |
| [NOMOS Glashütte](https://nomos-glashuette.com/en) | Contemporary precision, legible type, clean color and an approachable independent-watch identity. |
| [Hodinkee](https://www.hodinkee.com/) | A real editorial hierarchy, identifiable authors and stories, people and watches photographed in context. |
| [Delugs Strap Finder](https://delugs.com/blogs/news/announcing-strap-finder-2-0) | A product-first configurator where changing a material or color visibly changes the watch. |
| [WatchCharts](https://watchcharts.com/watches) and [Chrono24 Watch Collection](https://about.chrono24.com/en/services/watch-collection) | Useful, scan-friendly specs, clear price context, filtering and the practical needs of a watch portfolio. |

For the first visual round, include auction-catalog photography, contemporary museum object labels, racing chronographs, and a watchmaker's working bench in a reference board. Give each reference a specific reason for inclusion. We should build an original Virtual Watchbox identity around these principles.

## 4. Repositories and workflow

I reviewed the projects' publicly documented capabilities. These are the tools I would use for the pass. They have overlapping advice, so each should have a distinct job.

| Repository | Role in this project | Verdict |
|---|---|---|
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Review existing screens, use targeted critique, audit, refinement and polish commands, and run source/rendered anti-pattern detection. It documents project context files and machine-readable detection results. | **Adopt as primary workflow.** Particularly well suited to an established app. |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | A second visual opinion that audits real browser screenshots against common AI design conventions. | **Use as independent audit.** Its preset themes are optional inspiration. |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Art direction, design exploration using reference assets, copy and browser verification. | **Use for concept exploration.** Work from our collector brief. |
| [blader/humanizer](https://github.com/blader/humanizer) | Editorial review for formulaic transitions, inflated language, stock phrases, repetitive punctuation and forced lists. | **Adapt into our own UI-copy guide.** All edits get a factual review. |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Portable design-system context and a linter for structured design descriptions. | **Adopt the context format** if compatible with Impeccable. Token values should derive from our existing implementation. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Broad pattern and UX research library, responsive design and accessibility guidance. | Reference selectively when solving a particular pattern. |
| [dequelabs/axe-core](https://github.com/dequelabs/axe-core) and [Playwright](https://github.com/microsoft/playwright) | Accessibility checks, stateful flow testing and repeatable screenshot comparisons. | **Use for verification.** Visual judgment remains a design review. |

Also worth reading Anthropic's [frontend-design guidance](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) and [Studio Groei's anti-slop workflow](https://github.com/Studio-Groei/anti-slop), especially the practice of exploring several compositions before committing to one.

Impeccable's documented detector scans JSX/TSX for source patterns and rendered URLs for issues that require a browser. That distinction matters in our inline-style and token-based Next.js app. Start with a version-pinned local evaluation and check its results against our real screens. Introduce a report-only CI step first, then tighten high-confidence rules as we establish a baseline. Keep intentional exceptions narrowly scoped, such as a real watchbox frame or a meaningful status chip. [Impeccable documentation](https://impeccable.style/docs)

## 5. Three visual directions for the first design round

Each direction should be rendered using the same watch data and the same three screens so we can compare them fairly. Colors and font pairings below are starting points, pending visual and contrast testing.

| Direction | Visual language | Where it excels | Trade-off |
|---|---|---|---|
| **A. Contemporary collector's showroom (recommended)** | Gallery white `#FFFFFF`, mineral gray `#F2F4F4`, graphite `#192326`, deep petrol `#163D46`, signal red-orange `#B64028`. Upright editorial serif such as Source Serif 4 with Instrument Sans or the existing DM Sans. | Beautiful objects, clear working surfaces, a distinctive brand that handles both vintage and modern watches. | Requires purposeful photography and sufficient color application to avoid generic minimalism. |
| B. Design archive | White `#FFFFFF`, stone `#ECEDE9`, carbon `#22272B`, ultramarine `#2648B8`. Strong sans headlines, restrained editorial serif and data-aligned typography. | Modern, accurate, useful for large collections, specs, filters and service. | Less warmth and theatre in the showcase experience. |
| C. Watchmaker's workshop | Warm gray `#F0F0EB`, steel `#D7DDE0`, night navy `#161E2B`, racing orange `#B84B24`. Firm serif, compact sans and a touch of technical typography. | Richer material contrast and more expressive Playground, Draft and Studio interactions. | Can become too instrument-like or busy if technical decoration spreads into the app. |

Direction A is my starting recommendation. The blue-green can become an unmistakable Virtual Watchbox brand surface, with a small chronograph-inspired red-orange accent used for attention and action. The physical watches supply their own silver, bronze, yellow gold, green and other dial colors. That variety will read more vividly against neutral surroundings.

### Identity and design vocabulary

- Revisit the VW wordmark and compact mark at actual navbar, mobile app icon, favicon, and share-card sizes. Explore a simple shape based on the slot arrangement of a watchbox as well as a refined VW monogram. Select one shape that works at 16px and on dark and light backgrounds.
- Use petrol on larger intentional surfaces such as a homepage showcase, profile cover fallback and a share card. Use it sparingly as an active-state or primary-action color on working screens. Give the accent discrete jobs and accessible light/dark variants. Keep service red/amber/green semantic and visibly distinct.
- Test replacing the current delicate Cormorant display with a stronger serif at 500–600 for feature headlines, with upright type by default. Interface headings, filters, action labels, reference numbers and prices need a contrasting, legible sans. Compare retaining DM Sans against Instrument Sans. Use tabular figures for value, reference and specification alignment where appropriate, dates and countdowns. Default to sentence case.
- Establish a shared grid with comfortable mobile gutters, compact utility toolbars and larger editorial breaks. A display spread, a catalog grid, a data ledger, a physical box and a product configurator should each have their own appropriate composition.
- Use small radii on functional controls, honest shadows beneath physical objects and elevated overlays, subtle rules for grouping, and generous whitespace around the watches. Use a visible selection state and clear keyboard focus.
- Develop a consistent product-image treatment. Watchbox front-on cutouts already suit a real tray. Catalog images should retain consistent scale and visibility. Feature imagery can use approved high-resolution close-ups, wrist photography or tight dial crops where the resolution warrants it. Images must represent the actual reference. Use existing licensed or owned photo assets and preserve the Storage/cache-busting pipeline.

### Where brand and dynamic behavior meet

- The watchbox is the signature. On interaction, make a watch lift slightly from its cushion, settle into the tray after rearranging, and open its detail with immediate visual continuity. Ensure touch, keyboard and reduced-motion equivalents.
- Strap Studio is our most natural opportunity for movement. Keep the watch centered while band halves transition, let the active selection advance cleanly through the strap options, and show the selected material's real appearance.
- Use the existing Service Horizon as a clear instrument for when work is due. A selected timeline marker can open its associated watch, using purposeful emphasis and a legible date scale.
- On Discover, changing a pick should transition the watch image and its actual recommendation, with the layout holding steady and the refresh control indicating what changed.
- The Watch Draft already gives the brand a more playful context. Lean into decisive selection, visible totals and the satisfaction of completing the lineup. Use its own energy within the common brand.
- On editorial/marketing screens, allow one expressive large composition and carefully paced transitions. Keep utility actions immediate. Avoid perpetual motion, decorative parallax, hover-only affordances and animation that delays access. Start at roughly 120–200ms for controls and 220–350ms for object/overlay transitions, then tune in browser.

## 6. Product-wide redesign inventory

| Surface | Redesign proposal |
|---|---|
| Global shell | Stronger wordmark, accessible active navigation with one clear state, a consistent search entry, compact account control and cohesive mobile drawer. Unify typography, buttons, links, icon weight, focus, sheets and footer. |
| Homepage | Hero built around a full-scale interactive example of the watchbox, with a direct proposition and add/explore actions. Show the collector journey through a live strap change, a recommendation and a concise news spread. When a visitor has a collection, give their actual box priority. Retain the existing hero watch discovery capability in a considered feature placement. |
| My Collection | One useful toolbar with watch count, estimated total where appropriate, view, sort, add, customization and share. Make the box the focal object. Use a gallery/list with model/reference/value hierarchy for the full collection. Flatten stats into a clear analytical section with aligned figures and useful charts. |
| Empty Collection, Playground and Service Room | Render the feature's real surface as a clearly marked example beside one short explanation and relevant action. Remove repeated slogans and three-benefit panels. Make guest sync conditions explicit and hide or contextualize unavailable actions. |
| Add watch / catalog / detail / photo ID | Prioritize brand/model/reference search, results and filtering. Use filters with visible selection and counts, streamlined mobile sheet, image-first results and clear destination on confirm. Watch detail should feel like an object record with large images, aligned specs and obvious ownership actions. Handle missing images, duplicates, upload/verification and errors. |
| Watch sidebar and owned-watch detail | A consistent object information layout, direct actions, integrated photo gallery and readable specs. Give provenance and service records a logical document/ledger treatment. Preserve the current sidebar/sheet behavior and user access boundaries. |
| Playground and entry editing | The same watchbox language with a distinct creative atmosphere, clearer named-box switching and add/import controls. The tray and drag interaction remain central. Keep owned and hypothetical watches conceptually clear. |
| Discover | Keep the feature's editorial ambition. Make it feel like a genuinely useful, visual recommendation page with an anchored lead watch, specific reasons, upgrade comparisons, saved targets and grail, next-slot options, strap ideas and news. Fewer fake issue numbers, no decorative kickers, stronger images, truthful labels about how recommendations were selected. |
| Followed and acquisition intent | Readable watch index and action states, with clear distinction between following, the shortlist and grail. Reuse the relevant catalog/watch state patterns. |
| Service Room | Treat it as a working maintenance archive. Lead with dates that matter, the Service Horizon and straightforward actions. Use a narrow set of meaningfully colored states, ledger rows, document gallery, and a clean schedule/setup flow. |
| Strap Drawer and Studio | Materials, fit and photographs first. Flatten large nested white panels, maintain upright strap template browsing, use a prominent composite/side-by-side stage, direct material and width filters and crisp selected states. Keep compatibility and accurate composite geometry. |
| Profiles, public boxes & sharing | A showcase with collector identity, a featured watch or image, and their actual arrangement. Apply one branded share-card system to profile/box/Playground, and ensure private records stay private. |
| News and guides | A publication-style hierarchy with a lead story, smaller stories, clear source/author/date, deliberate crops and useful filtering. Give guides a readable article measure with actual watches as figures and concise captions. |
| Watch Draft and poster | Translate the new identity into the game and its social output, retaining lineup, budget, weekly rules and share/return flows. Make decision and result states immediate and legible. |
| Auth, settings, legal and help | Clear sign-in and email states, minimal focused form surfaces, straightforward privacy and account controls, readable legal text. Refine OAuth/Google consent branding assets and check the actual sign-in screen. |
| Admin | Adopt improved shared typography, contrast, form behavior and semantic colors where appropriate. Check dense tables and image review on both themes/surfaces affected by token changes. Function-first treatment for the operational tools. |
| Off-site brand | Align favicon, app/PWA icon, OG defaults, generated share images, exported dossier styling where supported, Google titles/descriptions, structured data, email/auth templates and public launch assets. |

## 7. Copy and editorial policy

Write like a knowledgeable collector speaking plainly. Use actual reference names, complications, dimensions, case materials, ownership actions, costs and dates. Reserve personality for moments that have content worth saying something about. Use “watch” as the normal word. Keep domain terms such as grail, lug width and provenance where they carry meaning. Avoid formulaic contrasts, forced lists of three, em dashes in our authored web/SEO copy, excessive title case, empty promises, and a second sentence that repeats the heading.

| Existing example | Proposed copy |
|---|---|
| “The Digital Home for Every Collector” + “Showcase Your Timepieces. Discover What's Next.” | **Your watches. Your watchbox.** / “Build your collection, keep its records and try the watches you're considering.” Test this against the existing tagline. |
| “Your source of truth.” | Remove. My Collection already names the destination. |
| “Welcome” + “Start your collection.” + benefits | **Add your first watch** / “Search by brand, model or reference.” |
| “Picture your next move.” | **Build a dream box** / “Try a different lineup before you buy.” |
| “Care is part of the collection.” | **Service history** / “Add a watch to record its services and see when it may be due next.” |
| “A few additions to elevate and round out your collection.” | **Watches to consider** / Include a reason specific to the collection for each watch. |
| “A GMT, to lead the week.” | **Rolex GMT-Master II** / Ref. 126710BLRO, 40 mm. Add a factual rationale grounded in the owned collection when available. |
| “Every watch on every device.” | “Sign in to sync your collection across devices.” |

### Generated copy

`app/api/discover/personalize/route.ts` already asks the model for an editorial voice, but also suggests language such as “missing register”, “unclaimed slot”, and “chapter you haven't opened”. It has rigid phrasing constraints and cached copy keyed by `PROMPT_VERSION`. This is a root cause of the tone even after a UI rewrite.

Rewrite the prompt and deterministic fallback copy together. Supply product facts from the current data, require a specific verifiable reason tied to the collector's watches or preferences, allow a short direct sentence and omit the rationale if evidence is insufficient. Avoid diagnosing a collection as incomplete or pushing expensive upgrades as inherently preferable. Clearly distinguish algorithmic picks from human editorial work. When changing the voice, version both server and client caches so old text does not persist. Check representative collections and guest, sparse and error states. The selection/ranking logic is outside the copy work.

### Google, social and first impressions

The checked-out `lib/siteMetadata.ts` already uses straightforward titles and descriptions, and the live homepage currently has a specific search-oriented title. An older search result still shows the original slogan with an em dash. Google generates displayed titles and snippets from several sources, so update the visible headline, metadata, structured data and OG copy together, then request reindexing through Search Console. Verify the result after Google's recrawl. [Google title links](https://developers.google.com/search/docs/appearance/title-link) · [Google snippets](https://developers.google.com/search/docs/appearance/snippet)

**Possible homepage search title**

Virtual Watchbox | Watch Collection Tracker & Dream Boxes

**Possible description**

Organize your watches in a virtual watch box. Track service records, try new straps and build a dream collection for free.

Review per-route titles, canonical URLs, public versus private indexing, and actual social preview cards. Keep third-party article titles and direct quotes intact, and preserve the meaning of legal and factual copy. The Google sign-in experience also needs a separate visual review of the consent brand assets and auth copy.

## 8. Execution plan

This should be a product design release carried out in reviewable slices. The design choice happens early, using the same screens and data in each concept.

| Phase | Work | Reviewable output |
|---|---|---|
| 0. Establish baseline | Update the working branch from current main when starting implementation. Capture desktop, tablet and mobile screens with guest, signed-in populated, empty, overflow, loading/error, missing-photo and public read-only fixtures. Run the initial visual and copy audits. Gather existing engagement and Web Vitals baselines. | Route/state inventory with before images and ranked findings. |
| 1. Art direction | Produce three real compositions for homepage, populated Collection and Discover, plus mobile examples. Use the same watch photography and sample collection. Compare wordmark, palette, typography, density and one or two signature interactions. Select a direction with the product owner before broad implementation. | Side-by-side visual concepts and chosen reference board. |
| 2. Foundations | Formalize the new voice, typography, colors, spacing, imagery, buttons, navigation, mastheads, filters, cards, rows and sheet patterns. Update design-system and agent context together. Refactor central brand tokens and CSS variables and establish common primitives. | Interactive component examples and site shell in the chosen direction. |
| 3. Core ownership loop | Homepage, add/search/identify/confirm, Collection, watchbox, populated and empty states, sidebar, watch detail and gallery. Validate the complete first-watch flow across desktop and mobile. | Coherent working collection experience. |
| 4. Collector activities | Playground, followed/intent, Discover, Strap Drawer, Strap Studio, Service Room and Watch Draft. Handle the generated-copy change in Discover here. | All existing collector features share the new identity with appropriately distinct compositions. |
| 5. Public identity and supporting flows | Profile, shared boxes, share outputs, posters, News, guides, auth, account/settings, legal, admin token regression, PWA and SEO. | Consistent authenticated, public and off-site experience. |
| 6. Final review and release | Run screenshot comparison, functional journeys, accessibility and performance checks. Fix residual patterns and manually review typography, spacing, copy, touch states and awkward image cases. Validate the completed preview before rollout. | Before/after record, release candidate, metrics dashboard and documented exceptions. |

The project's existing architecture is a considerable advantage. `CollectionWatchboxSurface`, `WatchBox`, `CollectionSessionProvider`, `SortDropdown`, the catalog provider, and the Studio controller should serve the redesign through their normal entry points. This proposal covers the visual and interaction layer of current capabilities. Preserve Supabase data/sync parity, owned versus aspirational intent rules, private record access, drag/reorder and overflow behavior, working share links, existing analytics attribution and the production image pipeline. Run `npm run build` at each coherent implementation slice.

## 9. Permanent standards and verification

After the direction is selected, make the new behavior easy to maintain by people and coding agents.

- Add a short project `PRODUCT.md` describing audience, priorities, product modes and collector terminology, linked to the current PRD. Use `DESIGN.md` for the visual decisions, with the existing `lib/brand.ts` and `app/globals.css` as implementation sources. If structured token export is introduced, generate or verify it against those sources. Update `docs/DESIGN_SYSTEM.md` and `AGENTS.md`, including the old canonical masthead and empty-state requirements. Preserve the historical reference files.
- Give every new design one intentional composition, one clear primary action, correct mobile interaction, real imagery and meaningful information hierarchy. Require semantic justification for a new eyebrow or badge, italic emphasis, a card wrapper, or strong decorative effect. Use real metadata, chips and controls where appropriate. Remove filler rather than replacing it with equally generic wording.
- Use pinned, project-scoped tooling. Run Impeccable on a bounded route/component and rendered preview, use Hallmark for a second opinion, and apply the local voice checklist to authored and generated text. Keep broad visual heuristics advisory. Establish stronger automated enforcement for clear violations, for example new hardcoded theme colors, newly authored em dashes in UI copy and token contrast failures. Exclude third-party news, legitimate punctuation/data placeholders and unrelated source comments from copy checks.
- Capture 360/390px, 768px and 1440px widths (plus a wide desktop view), with stable representative data. Review empty, typical and dense collections, different actual lining colors and watch shapes, keyboard states, modal/sheet focus, touch drag, error/loading states and long brand/model/reference names. Use deterministic screenshots for comparison, and review motion in browser.
- Require WCAG 2.2 AA as the design target, including contrast, keyboard/focus, touch target sizing, zoom/reflow, form labels and meaningful alt text. Keep reduced-motion support. Automated axe scans complement manual flow checks.
- Use the existing Vercel Analytics/Speed Insights setup and launch events for first owned-watch addition, first three-watch Playground box and sharing. Assess first-watch and first-dream-box activation, search-to-add conversion where instrumented, share/open/build flow, Studio engagement, repeat visits and mobile performance. Compare to the pre-redesign baseline with traffic context. Add minimal privacy-preserving events only where a decision requires them. Aim for better activation and no meaningful degradation in the working tasks or page performance.

### What constitutes success

1. The homepage communicates what Virtual Watchbox does immediately and the first visual makes the product recognizable.
2. A collector can add a watch, inspect it, customize a box, build a dream lineup, try a strap and locate service records without navigating through repeated marketing content.
3. Shared boxes and game posters are recognizable as Virtual Watchbox even when viewed away from the site.
4. The typography and color system look appropriate next to a broad range of watches, from inexpensive mechanical pieces to complex independents, with strong contrast in the actual UI.
5. Every shipped route and meaningful state receives a before/after review. No P0/P1 usability or accessibility regressions remain. Core functional smoke checks and production build pass.
6. Future agents have a specific, current creative brief, design vocabulary, example screens and review workflow to work from.

## 10. First design decision

Start with the three visual directions in section 5. Show the homepage, a populated six-watch collection and Discover in each on desktop, with a mobile rendition of the collection and homepage. The first design round should also show at least one actual watchbox interaction and a compact wordmark/icon treatment. I would expect the contemporary collector's showroom to win, with much of the density and precision of the design archive in the utility screens.

Decide together how far to evolve the VW monogram, whether to retain DM Sans, and the intensity of the petrol and orange accents after seeing the same real objects in all three treatments. Once that is chosen, implement against the agreed direction in phases 2–6.
