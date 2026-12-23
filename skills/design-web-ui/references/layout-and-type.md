<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Layout and type

Grouping, hierarchy, spacing, density, type and Japanese typesetting.

## Grouping by distance and boundary

People read items that sit close together, or inside one boundary, as belonging together. Spacing inside a group should be clearly smaller than spacing between groups.

- Why: The visual system groups dots, tones and shapes by relative distance before anyone reads a label, so spacing already states a structure whether you meant it or not.
- Should: Set the gap inside a group to at most half of the gap between groups.
- Avoid: Giving every element the same margin, or adding a box where spacing alone would group.
- Check: For each label/control pair read getBoundingClientRect(): gap(label.bottom, control.top) must be <= 0.5 * gap(control.bottom, nextLabel.top). Heading gap below must be smaller than the gap above. The 0.5 threshold is a convention.
- But: The effect itself is robust, but no source gives a required ratio. The 2:1 ratio below is a working convention, not a finding.
- Sources: [Max Wertheimer / Classics in the History of Psychology](https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm), [Nielsen Norman Group](https://www.nngroup.com/articles/common-region/), [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/spacing/)

## Hierarchy: one thing should pop out

A single difference in colour, size or shape is found at a glance. When many elements are emphasised, none of them is.

- Why: A target with a unique visual feature is found quickly whatever the number of distractors. A target defined only by a combination of shared features has to be searched for.
- Should: Give each view one primary action and let one property (fill, size or weight) mark it.
- Avoid: Several filled buttons, or bold, colour and size applied to everything.
- Check: Within each section or dialog count visible buttons whose computed background-color equals the primary token: expect <= 1. Count distinct computed font-size values among headings and body in one component: flag > 3 for review.
- But: The lab results are about finding simple shapes, not about whole pages, and Healey notes that attention matters even at this early stage. The limit of three is expert advice, not a measured threshold.
- Sources: [Christopher G. Healey, NC State University](https://www.csc2.ncsu.edu/faculty/healey/PP/index.html), [Nielsen Norman Group](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)

## Use a fixed spacing scale

Pick a base unit and a short list of multiples, and use only those for margin, padding and gap. The consistency matters more than the number.

- Why: A closed list removes near-duplicate values such as 13px and 15px, so equal things look equal and different things look deliberately different.
- Should: Take every margin, padding and gap from the project's spacing tokens.
- Avoid: One-off pixel values, or adding a new step to fix one screen.
- Check: Collect computed margin/padding/gap in px for all elements; the set difference against the token list must be empty (allow 0, auto, 1px hairlines and centring). If the project has no scale, propose 4, 8, 12, 16, 24, 32, 48, 64.
- But: No experiment was found showing that 8px beats 5px or 4px. The 8-point grid is a team convention that eases arithmetic and hand-off.
- Sources: [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/spacing/), [IBM Carbon Design System](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview), [GOV.UK Design System](https://design-system.service.gov.uk/styles/spacing/)

## Align to shared edges

Put elements on a small number of shared vertical lines. Columns and gutters are a way to agree on those lines.

- Why: A shared edge is a reference the eye can return to on each row, and it makes an exception look intentional.
- Should: Align content in a container to one start edge, plus at most the grid's column lines.
- Avoid: Offsets that differ by a few pixels, or mixing centred and start-aligned text in one block.
- Check: Collect rounded getBoundingClientRect().left of direct content children per container. No two distinct values may differ by 1-7px. Report the number of distinct left edges.
- But: This is expert guidance; no controlled study of grid alignment in web interfaces was found. The 12-column count is a convenience of division, not a rule.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/using-grids-in-interface-designs/), [IBM Carbon Design System](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)

## Match density to the task

Margins around reading text help comprehension a little and please readers. Work screens that compare many rows can be tighter. Neither more space nor less space is right by itself.

- Why: Space separates, but it also pushes related data off the screen. The trade depends on whether people read one thing or compare many.
- Consider: Choose density per task: generous margins for reading, compact rows for comparing, with one density per view.
- Avoid: Marketing-page spacing in data tables, or edge-to-edge paragraphs.
- Check: Reading blocks: inline padding >= 16px at 320px viewport. Data tables: count fully visible rows at 1280x800 and report it; targets inside compact rows must still pass the 24x24 CSS px target test.
- But: The studies are small, from one lab, and about passages of text on 2004-era monitors. The widely repeated claim that white space raises comprehension by 20% could not be traced to an original here, so do not use it.
- Sources: [Chaparro et al. / Usability News (RUX archive)](https://researchinuserexperience.wordpress.com/2004/07/), [Chaparro, Shaikh & Baker / Usability News](https://researchinuserexperience.wordpress.com/2005/02/13/reading-online-text-with-a-poor-layout-is-performance-worse/), [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/typography/)

## Reflow without two-way scrolling

Content must work in a 320 CSS px wide column. Let the layout respond to the space available instead of to named devices.

- Why: A 320px width is also what a 1280px window becomes at 400% zoom, so the same work serves phones and people who enlarge text.
- Must: Use fluid tracks and max-width, and add a breakpoint where the content breaks.
- Avoid: Fixed pixel widths on containers, or hiding content on small screens.
- Check: Set the viewport to 320x800: document.documentElement.scrollWidth must be <= 320 (scrollable tables, maps and code blocks inside their own overflow container are allowed). Compare visible text with the 1280px view: nothing may be missing.
- But: The criterion exempts parts that need two-dimensional layout, such as data tables, maps and diagrams. It is a zoom requirement for all users, not a mobile rule.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [Ethan Marcotte / A List Apart](https://alistapart.com/article/responsive-web-design/), [GOV.UK Design System](https://design-system.service.gov.uk/styles/layout/)

## Body size and line height

Start body text at 16 CSS px with a line height of at least 1.5, and tighten the line height as type gets larger.

- Why: Below a critical size reading slows sharply; above it, extra size gains little. Line height keeps the return sweep to the next line on track.
- Should: Use >= 1rem for body and line-height 1.5 or more; use about 1.2-1.3 for headings.
- Avoid: Body text under 14px, px-locked line heights, or fixed-height text boxes.
- Check: Computed font-size of paragraphs >= 16px and line-height/font-size >= 1.5. Then inject line-height:1.5; letter-spacing:.12em; word-spacing:.16em; p margin-bottom:2em (all !important) and assert no clipped text (scrollHeight <= clientHeight on text containers).
- But: WCAG sets no minimum font size, and SC 1.4.12 is about tolerating user overrides, not about your default. The reading research measures visual angle, so converting it to px depends on viewing distance and typeface.
- Sources: [Legge & Bigelow / Journal of Vision 11(5):8](https://graphicdesign-research.com/images/LeggeBiglow-2011.pdf), [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/typography/), [W3C](https://www.w3.org/TR/WCAG22/)

## Few sizes, few families, clear roles

Define a short type scale and give each size a job. One family with two weights is enough for most applications; add a second family only for a distinct role.

- Why: Each extra size or face is a signal the reader tries to decode. When a difference has no meaning it only adds noise.
- Consider: Map every text style to a named token such as body, label, title or heading.
- Avoid: Sizes 1-2px apart, or a second typeface with no separate role.
- Check: Collect distinct computed font-size, font-family (first available) and font-weight over visible text. Expect <= 6 sizes per app page, <= 2 families (monospace for code excluded), no two sizes less than 2px apart. Thresholds are conventions.
- But: This is craft advice. No experiment was found showing that a particular ratio (1.2, 1.25, 1.618) or a particular pairing improves performance.
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/styles/type-scale/), [Nielsen Norman Group](https://www.nngroup.com/articles/principles-visual-design/), [Nielsen Norman Group](https://www.nngroup.com/articles/pairing-typefaces/)

## Tabular numerals in columns

Numbers compared down a column need digits of equal width and a shared end edge. Proportional digits make the decimal places wander.

- Why: When every digit has the same width, place value lines up, and changing values do not make the layout jitter.
- Should: Use font-variant-numeric: tabular-nums and end alignment for numeric columns, timers and counters.
- Avoid: Centred or start-aligned amounts, or a monospace face for the whole table.
- Check: In a numeric cell's font, render '1111111111' and '0000000000' in spans: widths must be equal (difference < 0.5px). Computed text-align must be right or end, with equal decimal places down the column.
- But: The property does nothing if the font has no tnum feature, and some fonts have tabular digits by default. No study measuring the gain was found.
- Sources: [W3C](https://www.w3.org/TR/css-fonts-4/)

## Japanese line length and line gap

Horizontal Japanese text should stay within about 40 characters per line, and needs more space between lines than Latin text does. About 20 to 35 characters suits screens.

- Why: Kanji and kana fill a square body with no ascender or descender rhythm, so the gap between lines has to do the separating.
- Should: Set max-width: 35em-40em and line-height: 1.7-1.9 on Japanese body text.
- Avoid: Reusing a 65-75ch measure or a 1.4 line height tuned for Latin text.
- Check: For :lang(ja) paragraphs: contentWidth / fontSize <= 40, and lineHeight / fontSize between 1.5 and 2.0. The 1.7-1.9 default is a midpoint chosen from the 1.5-2.0 range.
- But: jlreq is an informative note based on book typesetting, not a web requirement. The 20-30 character result comes from one research group's e-reader experiments. The same review shows speed is roughly level from 20 to 40.
- Sources: [W3C](https://www.w3.org/TR/jlreq/), [小林潤平 / 日本画像学会誌 59(2)](https://www.jstage.jst.go.jp/article/isj/59/2/59_219/_pdf), [W3C](https://www.w3.org/TR/WCAG22/)

## Japanese line breaking

Japanese can break almost anywhere, so short headings and buttons split in the middle of a phrase. Keep phrases whole in headings and keep line-start punctuation rules everywhere.

- Why: There are no spaces to mark words. Browsers therefore need the language and an instruction before they keep phrases together.
- Should: Set lang="ja", use word-break: auto-phrase on headings and labels with `<wbr>` as a fallback, and use line-break: strict for prose.
- Avoid: word-break: break-all on Japanese text, or `<br>` placed for one screen width.
- Check: document.documentElement.lang starts with 'ja'. No Japanese text node has computed word-break: break-all or line-break: anywhere. At 320, 768 and 1280px use Range.getClientRects() to find line starts: none may be 、。」）ーっゃゅょ.
- But: CSS Text 4 is a Working Draft, and support outside Chromium was not checked here. The value may leave ragged gaps in narrow columns, so limit it to headings, buttons and short labels.
- Sources: [W3C](https://www.w3.org/TR/css-text-4/), [Chrome for Developers](https://developer.chrome.com/blog/css-i18n-features), [人工知能学会全国大会 (JSAI 2016)](https://www.jstage.jst.go.jp/article/pjsai/JSAI2016/0/JSAI2016_1E22in2/_pdf)

## Japanese fonts: fallback, language and palt

Name a Japanese font and end the stack with a generic family, declare the language, and keep body text at its default full-width setting. Use palt for headings only.

- Why: Kana and kanji are drawn to sit solid in square bodies, so tightening body text works against the design. Without a language tag the browser cannot apply Japanese-specific glyphs and rules.
- Should: End every stack with a generic family (e.g. 'Noto Sans JP', sans-serif), set lang, and apply 'palt' to headings only.
- Avoid: A Latin-only stack on Japanese pages, or negative letter-spacing on body text.
- Check: Computed font-family of body ends with a generic keyword and contains a Japanese family or relies on lang-aware sans-serif. For body text computed letter-spacing >= 0 and font-feature-settings lacks 'palt'. Every Japanese page has lang=ja.
- But: Limiting palt to headings is an inference from the solid-setting convention, not a quoted rule. No reading study of palt was found. palt has no effect in fonts without the feature.
- Sources: [W3C](https://www.w3.org/TR/css-fonts-4/), [W3C](https://www.w3.org/TR/jlreq/), [W3C](https://www.w3.org/TR/css-text-4/), [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/typography/)
