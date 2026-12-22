# Virtual Watchbox / White Gallery

## Art direction

An original, contemporary collector's showroom and working archive. The photography should have the presence of A Collected Man, the product should have NOMOS's precision, the editorial hierarchy should have Hodinkee's authority, and the interaction should evoke the pleasure of trying materials in Delugs' configurator. The visual identity uses a true white gallery, graphite ink, mineral gray object stages, muted woodland green and a restrained oxblood signal. An unadorned serif wordmark carries the name. The real watches and materials supply color and character.

## Color

`lib/brand.ts` is the canonical implementation source. `app/globals.css` mirrors its theme values. The core V2 palette is shown below.

| Role | Value | Usage |
|---|---|---|
| Gallery | `#FFFFFF` | Working canvas and open pages |
| Mineral | `#F1F2F1` | Catalog image wells and secondary surfaces |
| Graphite | `#202321` | Primary ink and high-contrast text |
| Forest ink | `#252D28` | Principal controls, type and selection |
| Oxblood | `#743C48` | Discrete attention, links/icons where appropriate |
| Signal on dark | `#E6B4BC` | Accent on dark ink surfaces |
| Sage | `#A6B7A8` | Selection and light-on-dark treatment |
| Text secondary | `#626A63` | Labels and supporting information |

Legacy `gold`, `goldDeep`, `goldWash`, and `goldLine` retain their names for existing components but carry the new selection/brand accent palette. Use named primary/signal tokens in new UI. Materials, watch dials and service status have their own semantic colors. No decorative gold is added to make a section feel luxurious.

## Typography

Baskervville at regular weight for upright display headlines and object titles. Geist for body, controls, captions, specs and tabular figures. Use `brand.font.serif` and `brand.font.sans`; these map to next/font CSS variables `--font-display` and `--font-ui`. Page titles are direct and compact, section headings sit close to their content. Sentence case and legible sizes for metadata. Italic only for semantic emphasis and editorial quotes.

## Composition

Homepage: the interactive watchbox at feature scale, then a daily editorial selection with a photograph close-up and full-watch view. Collector workspace: a compact watch index next to the actual box, tools, records and factual summaries. The selected row opens the existing detail panel. Discover: object-led spread with the actual watch name, specs and reason to consider. Strap Studio: open photo stage, real strap swatches and useful fit. Service Room: ledger, horizon and documents. Public profile: user's own watches and imagery lead.

Place each object on an appropriate background, with actual photography and the existing image pipeline. Keep the same visual identity across different compositions. Use a 1280px max-width with responsive grid and enough breathing room to appreciate the watches. Allow horizontal scrolling only where the control or gallery calls for it.

## Interaction

Use the existing canonical WatchBox, CollectionWatchboxSurface, WatchSidebar, CatalogProvider and Studio controller. Maintain direct manipulation, keyboard and touch, selection, data storage and accurate composite behavior. A sample box is explicitly illustrative. Style buttons as direct actions with small radii, real drawers and menus for disclosure, and strong visible focus. Use an underline, a whole-row tint or a full outline for selected states; side accent bars and inset left strokes are retired. Reserve shadows for material objects and actual overlays. Render cards only for independent content; use flat rows, rules and unboxed structure for working spaces.

## Copy and quality

Use a useful heading, one primary action, and only information the collector needs. No decorative eyebrow, one-word headline italic, fake issue number, filler slogan or forced three-benefit pattern. Keep user-entered content and third-party article titles intact. Distinguish actual watch data from estimates and examples. Avoid em dashes in authored UI and SEO prose, and factual claims about quality or market value unsupported by the data. Use plain language in generated recommendation prompts and their fallback copy.

Review changes at phone, tablet and desktop widths in the browser. Check keyboard, touch, reduced motion, long names, missing data, contrast, loading/error, guest and populated states. The [design system](docs/DESIGN_SYSTEM.md) describes the development workflow. Impeccable, Hallmark and Taste can help review the outcome, guided by this product vision.
