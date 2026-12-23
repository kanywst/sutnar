<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Standards, measurements and trends as of 2026-12-24

What accessibility law and standards ask for, what the web measures like, and which trends have numbers behind them.

## The AI default look

Rising. Pages built with AI tools converge on one kit: a centred sans headline, a pill badge above it, icon-topped cards and shadcn/ui components.

- Why: Tools start from the same component kit and nobody changes the defaults.
- Should: Choose the typeface, accent colour and section layout from the brief, and state each choice before writing code.
- Avoid: Shipping component-kit defaults: centred Inter hero, pill badge, three identical icon cards, indigo-violet gradient.
- Check: Count Krebs's 16 patterns on the page; fewer than 4 (his 'high' tier starts at 4).
- But: Adoption data exists, but Show HN is a narrow sample, the scorer reports 5-10% false positives, and the purple claim is not supported as a cause: the Almanac counted CSS variables only, so it is conservative. A pattern match does not prove AI made the page.
- Sources: [Adrian Krebs](https://www.adriankrebs.ch/blog/design-slop/), [DIXI](https://www.dixi.agency/blog/why-ai-websites-look-the-same), [HTTP Archive](https://almanac.httparchive.org/en/2025/generative-ai)

## Glass surfaces (glassmorphism, Liquid Glass)

Established. Blurred translucent panels appear on about half of B2B SaaS homepages, so the effect no longer sets a site apart.

- Why: backdrop-filter works in every major browser, and Apple made a translucent material its system style in 2025.
- Must: Use glass only for short-lived or thin chrome such as sticky headers and overlays, with a tint strong enough to hold contrast.
- Avoid: Body text on a blurred panel over a photo or gradient.
- Check: Measure text contrast against the lightest and darkest background pixels behind the panel: at least 4.5:1 (3:1 for large text). Provide a solid fallback under prefers-reduced-transparency.
- But: Adoption data exists, from one agency's scan of mostly US SaaS sites; award sites were lower (35% in its October scan). A blur detector does not separate a sticky header from a full glass look. The 1.5:1 reading is about the pre-release iOS 26 of June 2025, not the web.
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Apple](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/), [Nielsen Norman Group](https://www.nngroup.com/articles/liquid-glass/), [Infinum](https://infinum.com/blog/apples-ios-26-liquid-glass-sleek-shiny-and-questionably-accessible/), [MacRumors](https://www.macrumors.com/how-to/ios-27-tone-down-liquid-glass-transparency/)

## Bento grids

Established. Mixed-size tile layouts are a normal feature-section pattern and look close to their peak.

- Why: One screen can carry several facts with a visible order of importance.
- Consider: Give each tile a different fact, make size match importance, and set the single-column order on purpose.
- Avoid: Bento as a whole-page template, or tiles that repeat one claim.
- Check: At 390px wide, DOM order equals reading order and no tile is empty without its animation.
- But: Adoption data exists but depends on the definition: another 2026 scan of 62 homepages found markers on only 7, because it looked for class names in raw HTML. The claim that 67% of top SaaS sites use bento circulates without a source.
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Webyansh](https://webyansh.com/post/top-web-design-trends)

## Dark-first pages

Established. A dark look is common on award sites and developer tools, but most SaaS homepages still open light, and few let the visitor choose.

- Why: Dark interfaces were copied from developer tools, where users already work in dark editors.
- Should: Follow the visitor's setting with color-scheme and light-dark(), and test both themes.
- Avoid: Forcing a dark theme because it looks technical.
- Check: Run contrast checks in both schemes: body text at least 4.5:1 in each.
- But: Adoption data exists, but 'dark mode' is measured four ways: first screen, page background, dark CSS, or a switch. A 62-site scan reported 48 with 'dark-default markers', which is not comparable.
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Webyansh](https://webyansh.com/post/top-web-design-trends)

## Oversized and kinetic type

Rising. Very large headlines are measurably more common on award sites and newer companies; the kinetic half of the trend has no adoption count.

- Why: Type is light to load and needs no stock photo, and clamp() makes fluid sizes simple.
- Should: Set display type in a real h1 with clamp() and check it at 320px.
- Avoid: Headlines drawn in canvas or images, or text that must animate before it can be read.
- Check: Exactly one non-empty h1; no horizontal scroll at 320 CSS px; text visible with prefers-reduced-motion: reduce.
- But: Size: adoption data from one agency's scans at 1440px. Motion: trend articles only. Large type set in canvas or SVG can disappear for screen readers and crawlers.
- Sources: [Webyansh](https://webyansh.com/post/top-web-design-trends), [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Infrasity](https://www.infrasity.com/blog/web-design-trends-2026)

## Editorial serif on warm neutrals

Rising. New SaaS companies use serif headlines about three times as often as established ones, partly to get away from Inter.

- Why: When most pages share one sans family, a serif is the cheapest visible difference.
- Consider: Pick a serif because it suits the content and brand, then use it across the product.
- Avoid: Cream plus serif plus one italic word as an automatic answer to 'not generic'.
- Check: The type choice is written down with a reason tied to the brief.
- But: Adoption data covers the serif headline only, from one scan. The warm off-white background has no count; it is trend-article material. The look is already being called a new AI default.
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends)

## Smooth scroll and custom cursors

Rising. The Lenis scroll library is growing fast from a tiny base; it marks award sites far more than business sites.

- Why: It gives long pages a crafted feel and syncs scroll with WebGL and GSAP scenes.
- Should: Keep native scrolling as the default for ordinary sites.
- Avoid: Hijacking scroll distance or speed, and custom cursors on task pages.
- Check: With prefers-reduced-motion: reduce, no scroll library is initialised and the system cursor shows.
- But: Adoption data exists. The same scan found custom cursors on 43% of award sites and 1% of SaaS sites. Lenis pages are heavier (median 4.35 MB mobile against 2.56 MB for all sites), though mostly from what ships with it.
- Sources: [Webyansh](https://webyansh.com/post/top-web-design-trends)

## 3D and WebGL heroes

Established. 3D is the norm on award sites and rare on business sites, and its growth has nearly stopped.

- Why: It is hard to produce with templates, so it signals effort to judges and clients.
- Should: Use 3D when the object is the product, load it after the main content, and ship a static image fallback.
- Avoid: Decorative 3D above the fold on pages people visit to complete a task.
- Check: LCP at or under 2.5 s on mobile with the 3D scene enabled; content usable with JavaScript canvas disabled.
- But: Adoption data exists. The weight figure is a correlation: these pages also carry video and large images. HTTP Archive numbers here are read through the agency's article, not queried directly.
- Sources: [Webyansh](https://webyansh.com/post/top-web-design-trends)

## Neo-brutalism

Fading. As a whole-page style it is leaving trend lists; the thick border and hard shadow survive as accents.

- Why: It was a reaction against soft, rounded corporate interfaces.
- Consider: Use it as one accent, or when the brand is deliberately loud.
- Avoid: Applying it to dense data or trust-sensitive pages.
- Check: No more than one hard-shadow element type per view in an otherwise neutral system.
- But: No adoption data: trend articles only, and they disagree with each other. The verdict is a reading of those articles, not a measurement.
- Sources: [The Plus Addons](https://theplusaddons.com/blog/web-design-trends-2026/), [What The Web](https://whattheweb.co.in/web-design-trends-2026-2027/)

## Browser-native page transitions

Rising. Every 2026 trend list features view transitions, but only a few percent of sites ship them; browser support was completed only this month.

- Why: CSS now does what needed a JavaScript router and animation library.
- Consider: Add view transitions as an enhancement, 200-300ms, on top of links that work without them.
- Avoid: A JavaScript page-transition library added only for fades and morphs.
- Check: Navigation works with the feature unsupported; animation is removed under prefers-reduced-motion: reduce. The 200-300ms range is a working default, not a sourced limit.
- But: Adoption data exists and is low, so 'trend' here means developer interest more than practice. Both scans predate Firefox support in December 2026.
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Devographics](https://2026.stateofcss.com/en-US/usage/), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/cross-document-view-transitions)

## Expressive UI (Material 3 Expressive)

Rising. Google moved its design system toward stronger colour, shape and motion in 2025; no count shows how far it has spread on the web.

- Why: After a decade of flat, similar interfaces, vendors look for recognition and faster target finding.
- Consider: Spend size, colour and shape on the one primary action.
- Avoid: Making everything expressive, or dropping text labels for shape.
- Check: One visually dominant action per view, and it keeps a text label.
- But: No web adoption data. The evidence is the vendor's own research on mobile apps, 'up to' figures describe the best case, and the paper-level data is not on the page.
- Sources: [Google Design](https://design.google/library/expressive-material-design-google-research)

## Home pages got less accessible

In February 2026, 95.9% of the top million home pages had detectable WCAG failures, up from 94.8% a year earlier.

- Why: Pages grew more complex: 1,437 elements on average, 14.3% more than in 2025.
- Must: Fix the six common failures first: contrast, alt text, form labels, link text, button names, page language.
- Avoid: Treating a clean automated scan as proof of conformance.
- Check: Run an automated checker (WAVE or axe): 0 errors in these six categories, then test by keyboard.
- But: Automated detection only, home pages only. A page with zero detected errors can still fail.
- Sources: [WebAIM](https://webaim.org/projects/million/)

## Low contrast is back at 83.9%

Low-contrast text is the most common detected failure, and 2026 erased the gains made since 2022.

- Why: Light grey text and text on images or blurred panels are design choices, so they repeat across every page of a system.
- Must: Set text colour tokens that pass on every surface token they may sit on.
- Avoid: Light grey for secondary text, placeholders or captions without measuring.
- Check: WCAG 2.2 SC 1.4.3: at least 4.5:1 for text, 3:1 for large text.
- But: The two sources use different tools and samples (WAVE on the top million, Lighthouse on millions of crawled sites), so 16.1% passing and 31% passing do not contradict each other.
- Sources: [WebAIM](https://webaim.org/projects/million/), [HTTP Archive](https://almanac.httparchive.org/en/2025/accessibility)

## Core Web Vitals: 57.5% of origins pass

In the November 2026 CrUX dataset, 57.5% of 17.97 million origins had good Core Web Vitals. Loading speed is the weakest of the three.

- Why: LCP depends on image weight, fonts and server time, which design choices drive directly.
- Should: Treat LCP, INP and CLS as design constraints: one hero image, sized media, few font files.
- Avoid: Lazy-loading the main image or animating layout properties.
- Check: At the 75th percentile: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1.
- But: The arrows in the source are relative changes; from October (56.3%) the gain is 1.2 points. Chrome users only. From May 2027 Google plans to count soft navigations, which would have given 61.8%. The Web Almanac's 48% mobile and 56% desktop is an older 2025 figure split by device.
- Sources: [Chrome for Developers](https://developer.chrome.com/docs/crux/release-notes), [web.dev](https://web.dev/articles/vitals)

## Median home page: 2.6 MB on mobile

In July 2025 the median mobile home page weighed 2,559 KB, 8.4% more than a year before.

- Why: Images, video and JavaScript keep growing, and few teams set a limit.
- Should: Set a page-weight budget before design starts and count every font, video and library against it.
- Avoid: Autoplay video and multiple font families on the first screen.
- Check: Total transfer for the mobile home page below the 2,559 KB median.
- But: July 2025 data. The Web Almanac 2025 is the newest edition; the 2026 address returned 404 on 2026-12-24.
- Sources: [HTTP Archive](https://almanac.httparchive.org/en/2025/page-weight)

## Devices and screen sizes

Mobile is 60.9% of web traffic worldwide and 50.2% in Japan (November 2026). No phone size exceeds 13% of mobile.

- Why: Phone screens vary, so a layout tuned to one device width misses most visitors.
- Should: Design from 360px up with fluid widths and let content set the breakpoints.
- Avoid: Breakpoints named after or tuned to one phone model.
- Check: No horizontal scroll or clipped text at 320, 360, 414, 768, 1366 and 1920 CSS px wide.
- But: These are screen sizes, not viewport sizes: browser bars, zoom and split windows make the usable area smaller. Shares are of page views on StatCounter's network, not people, and move from month to month.
- Sources: [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet), [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/japan), [StatCounter](https://gs.statcounter.com/screen-resolution-stats/mobile/worldwide), [StatCounter](https://gs.statcounter.com/screen-resolution-stats/desktop/worldwide)

## State of CSS 2026

Among surveyed developers :has() is the most-used listed feature at 83.7%, and Tailwind leads frameworks with 1,854 of 3,697 answers.

- Why: Features spread once every browser has them; :has() became widely available in June 2026.
- But: Self-selected, CSS-interested respondents: 'have used once' among survey takers is not usage on sites. In the wild, :has() accounts for about 57% of Chrome usage on webstatus.dev.
- Sources: [Devographics](https://2026.stateofcss.com/en-US/features/), [Devographics](https://2026.stateofcss.com/en-US/usage/), [Devographics](https://2026.stateofcss.com/en-US/other-tools/)

## State of HTML 2026

Native interactive elements are replacing libraries: 67.8% of respondents have used `<dialog>` and 39.8% the Popover API.

- Why: They bring focus handling, Escape to close and top-layer stacking without extra JavaScript.
- Should: Reach for `<dialog>`, popover and `<details>` before a component library.
- Avoid: Rebuilding modals and menus from div elements.
- Check: Modal opens with showModal(), closes with Escape, returns focus to the trigger.
- But: About 1,700 answers per question, down from roughly 4,400-5,200 in 2025, so part of the change may be a different audience. Self-selected sample.
- Sources: [Devographics](https://2026.stateofhtml.com/en-US/features/interactivity/), [Devographics](https://2026.stateofhtml.com/en-US/features/)

## Half of sites handle reduced motion, few handle dark

prefers-reduced-motion appears on about half of pages, prefers-color-scheme on about 13% (July 2025).

- Why: Reduced-motion rules often arrive inside themes and libraries; dark themes need design work.
- Should: Honour prefers-reduced-motion and prefers-color-scheme in the base styles.
- Avoid: Leaving JavaScript animation running when CSS motion is off.
- Check: Emulate reduced motion in DevTools: no transform or scroll-linked animation runs, content is all visible.
- But: Presence of the media query in CSS says nothing about whether it covers the site's own animations. The reason given above is inference, not from the source.
- Sources: [HTTP Archive](https://almanac.httparchive.org/en/2025/accessibility)

## Design systems: tokens common, automation not

In a 2026 survey of 147 practitioners, 86% had design tokens, but 60% had no token automation.

- Why: Naming tokens is a design task; keeping design tools and code in step needs engineering time.
- Should: Use at least two token layers, primitive and semantic, and refer only to semantic tokens in components.
- Avoid: Raw hex values and one-off pixel sizes inside components.
- Check: Search component CSS for #hex and rgb(): zero matches outside the token file.
- But: Small, self-selected and run by a design-system vendor; 85% of respondents are in North America or Western Europe and most work at companies above 1,000 people.
- Sources: [zeroheight](https://report.zeroheight.com/2026/)

## Design Tokens format

The format reached its first stable version, 2025.10, on 28 October 2025. It is a community group report, not a W3C standard.

- Why: Design tools and code each had their own token format, so values had to be converted by hand.
- Should: Store tokens as DTCG JSON with $type and $value, following the stable 2025.10 modules.
- Avoid: Implementing from the drafts address or older pre-2025.10 examples.
- Check: Token files validate against the 2025.10 format; every token resolves a $type.
- But: The draft page carries the same '2025.10' title, so check the address: /tr/2025.10/ is the stable one.
- Sources: [Design Tokens Community Group](https://www.designtokens.org/tr/2025.10/format/), [W3C Community Groups](https://www.w3.org/community/design-tokens/), [Design Tokens Community Group](https://www.designtokens.org/tr/drafts/format/)

## WCAG 2.2

WCAG 2.2 is the current W3C recommendation and the version to design against. It includes a minimum target size of 24 by 24 CSS pixels.

- Why: It adds needs seen on touch screens and for people with cognitive disabilities.
- Must: Meet WCAG 2.2 level AA on every page.
- Avoid: Small icon buttons packed together and sticky bars that cover the focused element.
- Check: Targets >= 24x24 CSS px or spaced so 24px circles do not intersect; focused element never fully hidden; text >= 4.5:1.
- But: 24px is a floor with a spacing exception, not a comfortable size. 4.1.1 Parsing was removed, so tools still reporting it are out of date.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [W3C WAI](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)

## WCAG 3 and APCA

WCAG 3 is a working draft (10 September 2026) that has not chosen a contrast algorithm. APCA is not part of any W3C standard.

- Why: The WCAG 2 ratio treats text size and weight in only two steps and handles dark backgrounds poorly, according to APCA's authors, so a better measure is wanted but not agreed.
- Must: Test against WCAG 2.2 ratios; use APCA as a second opinion only.
- Avoid: Claiming WCAG 3 conformance or replacing the 4.5:1 check with an Lc value.
- Check: Every text pair passes 4.5:1 or 3:1 for large text, whatever its APCA score.
- But: Many articles say 'WCAG 3 uses APCA'. The current draft does not mention it. APCA can guide dark themes and thin text, but passing it does not prove WCAG 2 conformance.
- Sources: [W3C](https://www.w3.org/TR/wcag-3.0/), [W3C WAI](https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/), [Inclusive Reading Technologies / Myndex](https://readtech.org/ARC/)

## European Accessibility Act

The Act has applied since 28 June 2025. The updated standard EN 301 549 v4.1.1 uses WCAG 2.2, but was not yet cited under the Act on 23 December 2026.

- Why: The Act states goals, and a cited standard gives companies a recognised way to show they meet them.
- Should: For services sold to EU consumers, target WCAG 2.2 AA now.
- Avoid: Saying a site is 'EAA certified' or legally compliant because of an automated scan.
- Check: WCAG 2.2 AA audit exists for checkout, account and support flows.
- But: Not legal advice. The Act covers listed consumer products and services such as e-commerce, and microenterprises that provide services are exempt. The target date has already moved. The directive text could not be opened here (EUR-Lex returned an empty page).
- Sources: [OnChange](https://onchange.app/blog/european-accessibility-act-websites), [AccessibleEU (European Commission)](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en), [Usable Access](https://usableaccess.io/en-301-549-eaa-citation-status.html)

## Japan: reasonable accommodation is mandatory

Since 1 April 2024 private businesses must provide reasonable accommodation on request. Making a site accessible in advance remains a duty of effort.

- Why: The 2021 amendment raised the private-sector duty from effort to obligation.
- Should: Give every form an alternative contact route, and fix the form as well.
- Avoid: Describing JIS or WCAG conformance as a legal requirement for all Japanese companies.
- Check: Each application or contact flow shows a phone or email alternative in plain text.
- But: Articles that say 'web accessibility became mandatory in Japan in 2024' overstate it: the obligation is to respond to a request, within limits of excessive burden. Not legal advice.
- Sources: [内閣府](https://www8.cao.go.jp/shougai/suishin/sabekai.html), [内閣府](https://www8.cao.go.jp/shougai/suishin/txt/law_r03-56_gaiyo.txt), [内閣府](https://www8.cao.go.jp/shougai/suishin/sabekai/kihonhoushin/r05/txt/honbun.txt)

## JIS X 8341-3

The 2016 edition, equal to WCAG 2.0, is still in force. A revision matching ISO/IEC 40500:2025 (WCAG 2.2) is being drafted and is now expected around autumn 2027.

- Why: JIS follows the ISO edition, and ISO adopted WCAG 2.2 only in 2025.
- Should: Write policy as JIS X 8341-3:2016 AA today and build to WCAG 2.2 AA.
- Avoid: Citing 'JIS X 8341-3:2026' or any revised edition before it is published.
- Check: Any JIS reference in copy reads JIS X 8341-3:2016 until JSA lists a newer edition.
- But: The 2027 date is second-hand, from a consultancy's report of the meeting, with the year inferred from its 2026 survey. Company blogs still say 2026 or fiscal 2026.
- Sources: [日本規格協会 (JSA GROUP Webdesk)](https://webdesk.jsa.or.jp/books/W11M0090/index/?bunsyo_id=JIS+X+8341-3%3A2016), [ウェブアクセシビリティ基盤委員会 (WAIC)](https://waic.jp/news/20251113/), [A.A.O.](https://www.aao.ne.jp/author/admin_aao)
