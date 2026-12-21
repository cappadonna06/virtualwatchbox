# Catalog watch image audit

**Status — 132 unique repaired references published and verified.** All 129 references flagged by the original automated scan were reviewed and repaired, together with three additional Watch Draft references.

## Scope and verification

- Initial live primary inventory: 4,161. Every image was downloaded and evaluated with alpha and silhouette screening rules. 129 references were flagged.
- Current live primary inventory: 4,163. The two additions, Seiko HBC006 and Tudor M79000B-0001, were visually checked and returned no rule hits.
- Repaired images: 132. The final WebPs downloaded from the actual active catalog URLs matched the published replacement bytes. The two legacy Omega Draft aliases were checked as well.
- Final automated check: 134 images (132 repairs and two additions), zero rule hits. Each repair was inspected on the cream and dark surfaces. The other original 4,032 received automated screening.
- The inspection focused on primary image cutout quality. It did not include a visual comparison of every one of the unflagged images against an original photograph.
- All replacement sources identified the same reference. Several discontinued references used retailer product photography with a shorter visible bracelet or an angled view. The image for Rolex 16610LV MK4 uses a close front view from an exact MK4 listing. The affected watch is intact through the visible links, although the source photograph shows short bracelet ends.
- The public URLs were retained and the case-only files for Strap Studio were not reprocessed. The cache version and existing manifest dimensions are updated in the accompanying branch.

## Priority order

| Priority | Issue | Repaired |
|---|---|---:|
| 1 | Watch Draft failures | 4 |
| 2 | Central alpha loss, misplaced subject, or upper strap loss | 19 |
| 3 | Lower bracelet/strap transparency | 109 |

## All repaired references

The order reflects defect severity, with the Draft pool first. Within each priority, entries are sorted by catalog ID. The source field links to the replacement reference or describes the available internal source.

| Priority | Reference | Catalog ID | Original finding | Final status | Source |
|---:|---|---|---|---|---|
| 1 | H38416711 | hamilton-h38416711 | Missing lower pusher | Published + verified | [Reference photo](https://www.raffi-jewellers.ca/products/watch-hamilton-american-classic-intra-matic-auto-chrono-40-mm-h38416711) |
| 1 | 310.30.42.50.01.001 | omega-310-30-42-50-01-001 | Lower bracelet and/or lower lug transparency | Published + verified | Existing intact legacy catalog WebP |
| 1 | 310.30.42.50.01.004 | omega-310-30-42-50-01-004 | Lower bracelet and/or lower lug transparency | Published + verified | [Reference photo](https://belortimelegacy.com/products/omega-speedmaster-professional-moonwatch-42mm-stainless-steel-reverse-panda-black-ref-310-30-42-50-01-004-dated-2026) |
| 1 | 3510.50.00 | omega-3510-50-00 | Lower bracelet and/or lower lug transparency | Published + verified | Existing intact legacy catalog WebP |
| 2 | 15701ST.OO.D002CA.02 | audemars-piguet-15701st-oo-d002ca-02 | Poor orientation or multi-view source | Published + verified | [Reference photo](https://www.marcianometals.co.uk/product-page/audemars-piguet-royal-oak-offshore-scuba-blue-15701st-oo-d002ca-02) |
| 2 | 16202ST.OO.1240ST.02 | audemars-piguet-16202st-oo-1240st-02 | Central alpha loss | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/16202ST.OO.1240ST.02) |
| 2 | 25940SK.OO.D002CA.02 | audemars-piguet-25940sk-oo-d002ca-02 | Poor orientation or multi-view source, Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Audemars%20Piguet/25940SK.OO.D002CA.02.html) |
| 2 | 26030IO.OO.D001IN.01 | audemars-piguet-26030io-oo-d001in-01 | Poor orientation or multi-view source | Published + verified | [Reference photo](https://aviandco.com/products/audemars-piguet-offshore-26030io-oo-d001in-01-silver-dial-apoo07023) |
| 2 | 26061OR.OO.D002CR.01 | audemars-piguet-26061or-oo-d002cr-01 | Poor orientation or multi-view source | Published + verified | [Reference photo](https://mavaniandco.com/products/audemars-piguet-royal-oak-offshore-pride-of-russia-26061or-oo-d002cr-01) |
| 2 | 26062OR.OO.A002CA.01 | audemars-piguet-26062or-oo-a002ca-01 | Central alpha loss | Published + verified | [Reference photo](https://www.phigora.com/products/audemars-piguet-royal-oak-offshore-26062or-alinghi-team-mens-watch-box-papers) |
| 2 | 26278IK.GG.D002CA.01 | audemars-piguet-26278ik-gg-d002ca-01 | Poor orientation or multi-view source, Central alpha loss | Published + verified | [Reference photo](https://www.luxurybazaar.com/product/audemars-piguet-royal-oak-offshore-tour-auto-2009-watch-26278ik-gg-d002ca-01/) |
| 2 | 67651SR.ZZ.1261SR.01 | audemars-piguet-67651sr-zz-1261sr-01 | Central alpha loss | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/67651SR.ZZ.1261SR.01) |
| 2 | Q3858522 | jaeger-lecoultre-q3858522 | Central alpha loss | Published + verified | [Reference photo](https://www.watchmaxx.com/jaeger-lecoultre-watch-q3858522) |
| 2 | 123.20.38.21.03.001 | omega-123-20-38-21-03-001-aka-12320382103001 | Central alpha loss, Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-20-38-21-03-001) |
| 2 | 123.55.24.60.55.014 | omega-123-55-24-60-55-014-aka-12355246055014 | Central alpha loss, Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-55-24-60-55-014) |
| 2 | 123.55.27.60.55.012 | omega-123-55-27-60-55-012-aka-12355276055012 | Central alpha loss | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-55-27-60-55-012) |
| 2 | 131.25.29.20.52.003 | omega-131-25-29-20-52-003 | Central alpha loss, Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.25.29.20.52.003.html) |
| 2 | 131.28.29.20.58.001 | omega-131-28-29-20-58-001 | Central alpha loss | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.28.29.20.58.001.html) |
| 2 | 1586.72.00 | omega-1586-72-00 | Central alpha loss, Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1586-72-00) |
| 2 | 7119G-010 | patek-philippe-7119g-010 | Central alpha loss | Published + verified | [Reference photo](https://www.coveted.com/watches/patek-philippe-calatrava-7119g-010-white-gold) |
| 2 | 126300-0004 | rolex-126300-0004 | Central alpha loss | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-datejust-41-126300-0004) |
| 2 | 16610LV MK4 | rolex-16610lv-mk4 | Upper strap/bracelet transparency | Published + verified | [Reference photo](https://hqmilton.com/products/2007-rolex-16610lv-green-anniversary-bezel-submariner-box-papers-booklets) |
| 2 | 228349rbr-0036 | rolex-228349rbr-0036 | Central alpha loss | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-day-date-40-228349rbr-0036) |
| 3 | 101.031 | a-lange-and-sohne-101-031 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.prestigetime.com/A-Lange-Sohne-Lange-1-101-031.html) |
| 3 | 15202BC.OO.1240BC.01 | audemars-piguet-15202bc-oo-1240bc-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15202BC.OO.1240BC.01) |
| 3 | 15340ST.OO.D002CA.01 | audemars-piguet-15340st-oo-d002ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.pacificbaywatch.com/products/audemars-piguet-royal-oak-offshore-wempe-diver-15340st-oo-d002ca-01) |
| 3 | 15468BC.YG.1259BC.01 | audemars-piguet-15468bc-yg-1259bc-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/audemars-piguet-royal-oak-15468bc-yg-1259bc-01) |
| 3 | 15510ST.OO.1320ST.01 | audemars-piguet-15510st-oo-1320st-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.01) |
| 3 | 15510ST.OO.1320ST.02 | audemars-piguet-15510st-oo-1320st-02 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.02) |
| 3 | 15510ST.OO.1320ST.04 | audemars-piguet-15510st-oo-1320st-04 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.04) |
| 3 | 15510ST.OO.1320ST.06 | audemars-piguet-15510st-oo-1320st-06 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.06) |
| 3 | 15510ST.OO.1320ST.07 | audemars-piguet-15510st-oo-1320st-07 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.07) |
| 3 | 15710ST.OO.A038CA.01 | audemars-piguet-15710st-oo-a038ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/audemars-piguet-royal-oak-offshore-15710st-oo-a038ca-01) |
| 3 | 26108.ST.OO.D066.CR.01 | audemars-piguet-26108-st-oo-d066-cr-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/audemars-piguet-royal-oak-offshore-26108-st-oo-d066-cr-01) |
| 3 | 26231OR.ZZ.D003CA.01 | audemars-piguet-26231or-zz-d003ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak-offshore/26231OR.ZZ.D003CA.01) |
| 3 | 26231ST.ZZ.D010CA.01 | audemars-piguet-26231st-zz-d010ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/audemars-piguet-royal-oak-offshore-26231st-zz-d010ca-01) |
| 3 | 26239BC.OO.1220BC.01 | audemars-piguet-26239bc-oo-1220bc-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/26239BC.OO.1220BC.01) |
| 3 | 26240BC.GG.1324BC.01 | audemars-piguet-26240bc-gg-1324bc-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/26240BC.GG.1324BC.01) |
| 3 | 26290IO.OO.A001VE.01 | audemars-piguet-26290io-oo-a001ve-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Audemars%20Piguet/26290IO.OO.A001VE.01.html) |
| 3 | 26530PT.OO.1220PT.01 | audemars-piguet-26530pt-oo-1220pt-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/audemars-piguet-royal-oak-26530pt-oo-1220pt-01) |
| 3 | 26580IO.OO.D010CA.01 | audemars-piguet-26580io-oo-d010ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Audemars%20Piguet/26580IO.OO.D010CA.01.html) |
| 3 | 26582CB.OO.A010CA.01 | audemars-piguet-26582cb-oo-a010ca-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak-offshore/26582CB.OO.A010CA.01) |
| 3 | 26715ST.OO.1356ST.01 | audemars-piguet-26715st-oo-1356st-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/26715ST.OO.1356ST.01) |
| 3 | 26715ST.OO.1356ST.02 | audemars-piguet-26715st-oo-1356st-02 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/26715ST.OO.1356ST.02) |
| 3 | 26715ST.ZZ.1356ST.01 | audemars-piguet-26715st-zz-1356st-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/26715ST.ZZ.1356ST.01) |
| 3 | 77301ST.ZZ.D015CR.01 | audemars-piguet-77301st-zz-d015cr-01 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Audemars%20Piguet/77301ST.ZZ.D015CR.01.html) |
| 3 | BRV294-BL-ST/SST | bell-and-ross-brv294-bl-st-sst | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/bell-ross-watch-brv294-bl-st-sst) |
| 3 | A17377211A1S1 | breitling-a17377211a1s1 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Breitling/A17377211A1S1.html) |
| 3 | W5310009 | cartier-w5310009 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Cartier/W5310009.html) |
| 3 | 822.70.011.23 | doxa-822-70-011-23 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.jomashop.com/doxa-sub-300-carbon-whitepearl-automatic-white-dial-mens-watch-822-70-011-23.html) |
| 3 | SBGH267 | grand-seiko-sbgh267 | Lower strap/bracelet transparency | Published + verified | Original local intake AVIF |
| 3 | H24411232 | hamilton-h24411232 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/hamilton-watch-h24411232) |
| 3 | H64455133 | hamilton-h64455133 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/hamilton-watch-h64455133) |
| 3 | H70455133 | hamilton-h70455133 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/hamilton-khaki-field-h70455133) |
| 3 | H76235131 | hamilton-h76235131 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/hamilton-watch-h76235131) |
| 3 | H76615130 | hamilton-h76615130 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/hamilton-watch-h76615130) |
| 3 | H76615530 | hamilton-h76615530 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/hamilton-watch-h76615530) |
| 3 | L3.790.4.56.9 | longines-l3-790-4-56-9 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Longines/L3.790.4.56.9.html) |
| 3 | L3.790.4.96.9 | longines-l3-790-4-96-9 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Longines/L3.790.4.96.9.html) |
| 3 | 1203.15.00 | omega-1203-15-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1203-15-00) |
| 3 | 121.17.35.50.05.001 | omega-121-17-35-50-05-001-aka-12117355005001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-121-17-35-50-05-001) |
| 3 | 123.20.24.60.05.001 | omega-123-20-24-60-05-001-aka-12320246005001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-20-24-60-05-001) |
| 3 | 123.20.24.60.05.002 | omega-123-20-24-60-05-002-aka-12320246005002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-20-24-60-05-002) |
| 3 | 123.20.24.60.55.001 | omega-123-20-24-60-55-001-aka-12320246055001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-20-24-60-55-001) |
| 3 | 123.20.24.60.55.002 | omega-123-20-24-60-55-002-aka-12320246055002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-20-24-60-55-002) |
| 3 | 123.20.24.60.58.001 | omega-123-20-24-60-58-001-aka-12320246058001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-20-24-60-58-001) |
| 3 | 123.20.27.20.57.001 | omega-123-20-27-20-57-001-aka-12320272057001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.27.20.57.001.html) |
| 3 | 123.20.27.60.52.001 | omega-123-20-27-60-52-001-aka-12320276052001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.27.60.52.001.html) |
| 3 | 123.20.27.60.52.002 | omega-123-20-27-60-52-002-aka-12320276052002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.27.60.52.002.html) |
| 3 | 123.20.35.20.02.005 | omega-123-20-35-20-02-005-aka-12320352002005 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.35.20.02.005.html) |
| 3 | 123.20.35.20.02.006 | omega-123-20-35-20-02-006-aka-12320352002006 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.35.20.02.006.html) |
| 3 | 123.20.35.20.52.003 | omega-123-20-35-20-52-003-aka-12320352052003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-20-35-20-52-003) |
| 3 | 123.20.35.20.52.004 | omega-123-20-35-20-52-004-aka-12320352052004 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-20-35-20-52-004) |
| 3 | 123.20.35.20.63.001 | omega-123-20-35-20-63-001-aka-12320352063001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.35.20.63.001.html) |
| 3 | 123.20.38.21.02.008 | omega-123-20-38-21-02-008-aka-12320382102008 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.38.21.02.008.html) |
| 3 | 123.20.38.21.02.009 | omega-123-20-38-21-02-009-aka-12320382102009 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/123.20.38.21.02.009.html) |
| 3 | 123.20.38.21.08.002 | omega-123-20-38-21-08-002-aka-12320382108002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-20-38-21-08-002) |
| 3 | 123.50.35.20.52.003 | omega-123-50-35-20-52-003-aka-12350352052003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-50-35-20-52-003) |
| 3 | 123.50.35.20.52.004 | omega-123-50-35-20-52-004-aka-12350352052004 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-50-35-20-52-004) |
| 3 | 123.55.27.60.55.014 | omega-123-55-27-60-55-014-aka-12355276055014 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-123-55-27-60-55-014) |
| 3 | 123.55.31.20.55.011 | omega-123-55-31-20-55-011-aka-12355312055011 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-123-55-31-20-55-011) |
| 3 | 1272.10.00 | omega-1272-10-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-1272-10-00) |
| 3 | 1292.10.00 | omega-1292-10-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-1292-10-00) |
| 3 | 1302.10.00 | omega-1302-10-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1302-10-00) |
| 3 | 131.15.25.60.99.001 | omega-131-15-25-60-99-001-aka-13115256099001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-131-15-25-60-99-001) |
| 3 | 131.20.36.60.02.001 | omega-131-20-36-60-02-001-aka-13120366002001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.20.36.60.02.001.html) |
| 3 | 131.20.36.60.08.001 | omega-131-20-36-60-08-001-aka-13120366008001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.20.36.60.08.001.html) |
| 3 | 131.25.28.60.99.001 | omega-131-25-28-60-99-001-aka-13125286099001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.25.28.60.99.001.html) |
| 3 | 131.25.29.20.58.002 | omega-131-25-29-20-58-002-aka-13125292058002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.25.29.20.58.002.html) |
| 3 | 131.30.41.21.01.001 | omega-131-30-41-21-01-001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.30.41.21.01.001.html) |
| 3 | 131.30.41.21.99.001 | omega-131-30-41-21-99-001-aka-13130412199001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.30.41.21.99.001.html) |
| 3 | 131.30.41.21.99.002 | omega-131-30-41-21-99-002-aka-13130412199002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/131.30.41.21.99.002.html) |
| 3 | 1312.10.00 | omega-1312-10-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1312-10-00) |
| 3 | 1372.30.00 | omega-1372-30-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1372-30-00) |
| 3 | 1382.30.00 | omega-1382-30-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1382-30-00) |
| 3 | 1390.70.00 | omega-1390-70-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1390-70-00) |
| 3 | 1900.40.51 | omega-1900-40-51 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-constellation-1900-40-51) |
| 3 | 210.32.42.20.04.002 | omega-210-32-42-20-04-002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/210.32.42.20.04.002.html) |
| 3 | 220.10.38.20.01.004 | omega-220-10-38-20-01-004-aka-22010382001004 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/220.10.38.20.01.004.html) |
| 3 | 220.55.34.20.60.002 | omega-220-55-34-20-60-002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-aqua-terra-220-55-34-20-60-002) |
| 3 | 220.55.38.20.99.002 | omega-220-55-38-20-99-002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-aqua-terra-220-55-38-20-99-002) |
| 3 | 220.55.38.20.99.003 | omega-220-55-38-20-99-003-aka-22055382099003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-aqua-terra-220-55-38-20-99-003) |
| 3 | 2594.52.00 | omega-2594-52-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-2594-52-00) |
| 3 | 310.30.42.50.01.003 | omega-310-30-42-50-01-003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/omega-speedmaster-moonwatch-310-30-42-50-01-003) |
| 3 | 310.30.42.50.04.001 | omega-310-30-42-50-04-001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.raffi-jewellers.ca/products/watch-omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001) |
| 3 | 324.30.38.50.01.001 | omega-324-30-38-50-01-001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/Omega/324.30.38.50.01.001.html) |
| 3 | 329.30.44.51.01.003 | omega-329-30-44-51-01-003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-329-30-44-51-01-003) |
| 3 | 3510.80.00 | omega-3510-80-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://shop.hodinkee.com/products/speedmaster-schumacher-cart-edition-ref-3510-80-00-c-55563794) |
| 3 | 3552.59.00 | omega-3552-59-00 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/omega-watch-3552-59-00) |
| 3 | PAM00973 | panerai-pam00973 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/panerai-watch-pam00973) |
| 3 | 5054J | patek-philippe-5054j | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/patek-philippe-calatrava-5054j) |
| 3 | 7130R-014 | patek-philippe-7130r-014 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchesofswitzerland.com/en-int/products/patek-philippe-complication-7130r-014-17921082) |
| 3 | 116619lb-0002 | rolex-116619lb-0002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.abbeyfive.com/products/rolex-submariner-116619bludd) |
| 3 | 126231-0021 | rolex-126231-0021 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-datejust-36-126231-0021) |
| 3 | 126515LN-0006 | rolex-126515ln-0006 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-cosmograph-daytona-126515ln-0006) |
| 3 | 126519LN-0002 | rolex-126519ln-0002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-cosmograph-daytona-126519ln-0002) |
| 3 | 126519LN-0006 | rolex-126519ln-0006 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-cosmograph-daytona-126519ln-0006) |
| 3 | 14060M-0001 | rolex-14060m-0001 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watches.co.uk/rolex-submariner-non-date-2-line/RO23216S) |
| 3 | 16613 Black Superluminova | rolex-16613-black-superluminova | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://hqmilton.com/products/2007-rolex-two-tone-submariner-16613-with-box-and-papers) |
| 3 | 228206-0004 | rolex-228206-0004 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://lexington-watches.com/watch/rolex-day-date-40-228206-0004) |
| 3 | SO33J100 | swatch-so33j100 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://hscs.shop/products/swatch-x-omega-moonswatch-collection-mission-to-the-sun?country=PL&currency=PLN&variant=55635394167133) |
| 3 | SO33L100 | swatch-so33l100 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://crepexclusive.com/products/swatch-x-omega-moonswatch-mission-to-uranus) |
| 3 | SO33M100 | swatch-so33m100 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://crepexclusive.com/products/swatch-x-omega-moonswatch-mission-to-the-moon) |
| 3 | SO33M102-105 | swatch-so33m102-105 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://wristcheck.com/us/buy/swatch/moonswatch-mission-to-the-moon-may-so33m102-105) |
| 3 | SO33N100 | swatch-so33n100 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://pixel-hub.co.uk/products/swatch-x-omega-bioceramic-moonswatch-mission-to-neptune-so33n100) |
| 3 | SO33R100 | swatch-so33r100 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://crepexclusive.com/products/swatch-x-omega-moonswatch-mission-to-mars) |
| 3 | CAR201Z.BA0714 | tag-heuer-car201z-ba0714 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/tag-heuer-watch-car201z-ba0714) |
| 3 | CAZ2012.BA0970 | tag-heuer-caz2012-ba0970 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.thewatchsource.co.uk/TAG%20Heuer/CAZ2012.BA0970.html) |
| 3 | M7939G1A0NRU-0003 | tudor-m7939g1a0nru-0003 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/tudor-watch-m7939g1a0nru-0003) |
| 3 | M91450-0002 | tudor-m91450-0002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/tudor-watch-m91450-0002) |
| 3 | M91650-0002 | tudor-m91650-0002 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/tudor-watch-m91650-0002) |
| 3 | M91650-0004 | tudor-m91650-0004 | Lower strap/bracelet transparency | Published + verified | [Reference photo](https://www.watchmaxx.com/tudor-watch-m91650-0004) |

## Review notes

- No flagged reference remains awaiting a replacement. For the vintage Rolex and rare Audemars Piguet examples where stock photos were unavailable, the exact-model secondary-market photos present short or angled bracelets. These are reasonable catalog photographs and remain candidates for better frontal source photography during future intake.
- The initial screen is a heuristic. A complete bespoke review of all 4,163 watch identities, crowns, and edges would require reference-by-reference photo comparison. The scan and the full set of flagged images were reviewed in this pass.
