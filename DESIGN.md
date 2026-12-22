# Virtual Watchbox / Brand identity

## Art direction

An original, contemporary collector's showroom and working archive. The photography should have the presence of A Collected Man, the product should have NOMOS's precision, the editorial hierarchy should have Hodinkee's authority, and the interaction should evoke the pleasure of trying materials in Delugs' configurator. The visual identity uses a true white gallery, graphite ink, mineral gray object stages and a deep cordovan signature. The paired VW serif initials meet at an upper serif. The name sits beside them in an outlined Baskervville wordmark. Real watches and materials supply the photography and secondary color.

## Color

`lib/brand.ts` is the canonical implementation source. `app/globals.css` mirrors its theme values. The core V2 palette is shown below.

| Role | Value | Usage |
|---|---|---|
| Gallery | `#FFFFFF` | Working canvas and open pages |
| Mineral | `#F1F2F1` | Catalog image wells and secondary surfaces |
| Graphite | `#202321` | Primary ink and high-contrast text |
| Cordovan | `#652B40` | Principal controls, logo, selected controls and the product control strip |
| Cordovan hover | `#7D3B54` | Interactive hover |
| Cordovan tint | `#F5EDF0` | Selected rows and quiet emphasis |
| Signal | `#743C48` | Focus and attention |
| Signal on dark | `#F0C7D8` | Accent on dark surfaces |
| Mineral sage | `#E9EDE9` | Secondary gallery and archival surfaces |
| Text secondary | `#626A63` | Labels and supporting information |

Legacy `gold`, `goldDeep`, `goldWash`, and `goldLine` retain their names for existing components but carry the new selection/brand accent palette. Use `primary`, `primarySoft`, `primaryLine` and `signal` for new interface states. Cordovan gives the product a consistent signature. Materials, watch dials and service status have their own semantic colors. No decorative gold is added to make a section feel luxurious.

## Identity assets

`lib/brandIdentity.ts` holds the outlined logo geometry. `components/BrandLockup.tsx` renders the same geometry used by `public/lockup-light.svg`, `public/lockup-dark.svg`, and the lettermark variants. Regenerate the SVG and raster icon assets with `npm run brand:assets`. The live [brand guide](/brand) demonstrates the identity and provides downloads.

- Primary lockup: cordovan initials and graphite wordmark on white or light mineral.
- Reverse lockup: white initials and wordmark on cordovan or other genuinely dark surfaces.
- Standalone mark: the paired serif initials for the app icon, favicon and compact brand contexts. Use a square cordovan icon with white initials and safe padding for maskable icons.
- Keep the wordmark and monogram proportions. Allow clear space around the mark equal to its serif height. Keep the assets as paths to avoid changes caused by font substitution.
- The historical `mark-gold` filenames are compatible exports of the cordovan monogram.

## Typography

Baskervville at regular weight for upright display headlines and object titles. Geist for body, controls, captions, specs and tabular figures. Use `brand.font.serif` and `brand.font.sans`; these map to next/font CSS variables `--font-display` and `--font-ui`. Page titles are direct and compact, section headings sit close to their content. Sentence case and legible sizes for metadata. Italic only for semantic emphasis and editorial quotes.

## Composition

Homepage: the interactive watchbox at feature scale, with a functional cordovan control strip for sample finishes and selection. The daily watch edit follows with photograph close-up and full-watch views. Collector workspace: a compact watch index next to the actual box, tools, records and factual summaries. The selected row opens the existing detail panel. Discover: object-led spread with the actual watch name, specs and reason to consider. Strap Studio: open photo stage, real strap swatches and useful fit. Service Room: ledger, horizon and documents. Public profile: user's own watches and imagery lead.

Place each object on an appropriate background, with actual photography and the existing image pipeline. Keep the same visual identity across different compositions. Use a 1280px max-width with responsive grid and enough breathing room to appreciate the watches. Allow horizontal scrolling only where the control or gallery calls for it.

## Interaction

Use the existing canonical WatchBox, CollectionWatchboxSurface, WatchSidebar, CatalogProvider and Studio controller. Maintain direct manipulation, keyboard and touch, selection, data storage and accurate composite behavior. A sample box is explicitly illustrative. Style buttons as direct actions with small radii, real drawers and menus for disclosure, and strong visible focus. Use a cordovan underline, a whole-row tint or a full outline for selected states; side accent bars and inset left strokes are retired. Reserve shadows for material objects and actual overlays. Render cards only for independent content; use flat rows, rules and unboxed structure for working spaces.

## Copy and quality

Use a useful heading, one primary action, and only information the collector needs. No decorative eyebrow, one-word headline italic, fake issue number, filler slogan or forced three-benefit pattern. Keep user-entered content and third-party article titles intact. Distinguish actual watch data from estimates and examples. Avoid em dashes in authored UI and SEO prose, and factual claims about quality or market value unsupported by the data. Use plain language in generated recommendation prompts and their fallback copy.

Review changes at phone, tablet and desktop widths in the browser. Check keyboard, touch, reduced motion, long names, missing data, contrast, loading/error, guest and populated states. The [design system](docs/DESIGN_SYSTEM.md) describes the development workflow. Impeccable, Hallmark and Taste can help review the outcome, guided by this product vision.
