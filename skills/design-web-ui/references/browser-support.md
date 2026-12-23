<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Browser support as of 2026-12-24

CSS and HTML features that change how a UI is built, checked on 2026-12-24. If today is more than three months later, check <https://webstatus.dev> before relying on it.

## Container queries, :has() and subgrid

All three are widely available, so components can respond to their container and contents instead of the screen.

- Why: A component is reused in narrow and wide places, and a viewport query cannot tell them apart.
- Should: Use @container for component layout and keep @media for page shell and user preferences.
- Avoid: Components that only look right at one page width.
- Check: Resize only the parent from 280 to 800px; the component re-flows without overflow.
- But: Style queries are only newly available. An element cannot be styled by a query on itself: the container must be an ancestor.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/container-queries), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/has), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/subgrid), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/container-style-queries)

## Anchor positioning, popover and dialog

Menus, tooltips and modals can be built without a positioning library. Anchor positioning reached all major browsers on 8 December 2026.

- Why: The browser handles stacking, dismissal and overflow, which libraries used to compute in JavaScript.
- Should: Use `<dialog>` with showModal() for modals, popover for menus and tips, and CSS anchors for placement with a centred fallback.
- Avoid: Relying on anchors alone for controls people must reach.
- Check: With @supports not (anchor-name: --a), the popover is still visible and operable.
- But: Anchor positioning is two weeks into Baseline, so many visitors still run browsers without it. Articles from before December 2026 that call it unsupported in Firefox are out of date.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/anchor-positioning), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/popover), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/dialog), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/dialog-closedby), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/popover-hint)

## View transitions

Animated changes work in all major browsers, within a page since October 2025 and between pages since December 2026.

- Why: The browser snapshots the old and new states, so a multi-page site can animate without becoming a single-page app.
- Consider: Enable cross-document transitions as progressive enhancement and name only the elements that persist.
- Avoid: Turning a content site into a single-page app only for transitions.
- Check: Every view-transition-name is unique per page; reduced-motion users get no movement.
- But: Both are newly, not widely, available. Unsupported browsers just navigate normally. Long transitions make repeated navigation slower.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/view-transitions), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/cross-document-view-transitions)

## Scroll-driven animations

CSS can tie animation progress to scroll position in all major browsers since 27 October 2026.

- Why: It replaces scroll listeners that ran on the main thread.
- Should: Wrap it in @supports (animation-timeline: view()) and in a no-preference motion query.
- Avoid: Hiding content by default and revealing it on scroll.
- Check: With the feature off, all content is visible at full opacity.
- But: Newly available for two months. Content that starts at opacity 0 and waits for a scroll timeline can stay hidden for some visitors.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/scroll-driven-animations)

## OKLCH, relative colour and light-dark()

OKLCH, color-mix() and light-dark() are widely available; relative colours and contrast-color() are newly available.

- Why: OKLCH separates lightness from hue, so steps of a palette look evenly spaced and themes can be derived in CSS.
- Should: Define palettes in oklch(), derive hover and border shades with relative colour, and pair themes with light-dark().
- Avoid: Hand-picked hover shades and duplicated dark theme files.
- Check: color-scheme: light dark is set on :root; both values of each light-dark() pair pass 4.5:1 for text.
- But: OKLCH can name colours outside sRGB, which browsers must map back on ordinary screens. Equal OKLCH lightness does not guarantee a WCAG ratio: measure it.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/oklab), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/light-dark), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/color-mix), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/relative-color), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/contrast-color)

## text-wrap and text-box

text-wrap: balance is widely available and text-box newly available, but text-wrap: pretty still lacks Firefox.

- Why: Line breaks and the extra space above and below glyphs used to need manual br tags and negative margins.
- Should: Put text-wrap: balance on headings and pretty on paragraphs.
- Avoid: Manual line breaks in headings.
- Check: No `<br>` inside h1-h3; no single-word last line in headings at 390px in a supporting browser.
- But: balance is meant for short text such as headings. All three fail safely: unsupported browsers keep normal wrapping. text-box metrics depend on the font, so check Japanese fonts separately.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/text-wrap-balance), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/text-wrap-pretty), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/text-box)

## Form controls and entry animations

@starting-style and field-sizing are newly available. Customizable select and interpolate-size are still limited.

- Why: Animating from display: none, growing a textarea and styling a select all used to need JavaScript.
- Should: Use the native element first and layer the new styling on top.
- Avoid: Replacing `<select>` with a div-based widget only for looks.
- Check: In Firefox the select still opens, is keyboard operable and submits its value.
- But: Customizable select lacks Firefox and interpolate-size is Chromium only. Both degrade well: a normal select, and an instant height change.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/starting-style), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/field-sizing), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/customizable-select), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/interpolate-size)

## Not ready alone: grid lanes, corner-shape, if()

Masonry has a final syntax, display: grid-lanes, but only Safari ships it. corner-shape and if() lack Firefox.

- Why: The masonry syntax was debated for years, so older demos use names that never shipped.
- Should: Use these only behind @supports, with a layout that is complete without them.
- Avoid: Generating grid-template-rows: masonry or display: masonry from old articles.
- Check: Grep output for 'masonry' as a CSS value: none. Page is complete in Firefox.
- But: Sources give two Safari versions: WebKit says 26.4, webstatus.dev says 27.2. The rename in 27.2 probably explains it, but that is inference.
- Sources: [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/grid-lanes), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/corner-shape), [Web Platform Status (Google / WebDX)](https://api.webstatus.dev/v1/features/if), [WebKit](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/), [web.dev](https://web.dev/blog/web-platform-10-2026)
