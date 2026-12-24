<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Looks of current web apps as of 2026-12-24

Pick one look. Its brief and tokens are enough to build with; the check line says how to test the result.

## Dense dark tool (look-dense-dark-tool)

Near-black panels, small text, hairline borders and one quiet accent. The tool recedes and the work stands out.

- Brief: Build a dark interface: page #08090a, panels #101112, text #f7f8f8, secondary text #8a8f98, 1px borders of white at 8%. Use Inter at 13px for rows and 15px for body, 32px rows, 6 to 8px corners, and keep the sidebar dimmer than the content. Use #5e6ad2 only for selection and focus, and make the primary button light grey with near-black text. Keep transitions under 150ms and leave out glows and gradients.
- Tokens: `{"scheme":"dark","bg":"#08090a","surface":"#101112","ink":"#f7f8f8","muted":"#8a8f98","accent":"#5e6ad2","onAccent":"#ffffff","line":"rgba(255,255,255,0.08)","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","radius":8,"shadow":"0 0 0 1px rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.3)","density":"compact","border":"1px solid rgba(255,255,255,0.08)"}`
- Suits: Issue trackers, developer tools, launchers, editors and monitoring screens used for hours by practised people.
- Not for: Long-form reading, one-off forms for the public, or apps used outdoors.
- Do: Separate layers with small steps of lightness and hairlines, and dim navigation below the content.
- Avoid: Using grey text below 4.5:1 on near-black, or giving every icon a colour.
- Check: Contrast of muted text on the panel colour is at least 4.5:1; count of saturated colours in the shell is at most 2.
- Trend: steady
- But: Dark is not the default of web products: in one agency scan only about a quarter of SaaS homepages opened dark. Long reading is usually easier on light, so offer both. Most examples here are the product as shown on its public page, not a logged-in session.
- Also called: Linear look, dark SaaS, dark mode app, ダークUI
- Seen in: [Linear](https://linear.app/), [Raycast](https://www.raycast.com/), [GitHub (dark)](https://github.com/facebook/react)
- Sources: [Linear](https://linear.app/now/behind-the-latest-design-refresh), [Webyansh](https://webyansh.com/post/saas-website-design-trends)

## Quiet neutral component kit (look-neutral-kit)

White page, black button, thin grey borders, 8 to 10px corners. It is what most new web apps look like in 2026.

- Brief: Build a light, near-colourless interface: page #fafafa, white cards, text #171717, secondary text #666666, 1px #ebebeb borders. Use Geist or Inter at 14px, headings at weight 600 with tight tracking, 32 to 36px controls and 8px corners. The primary button is #171717 with white text; colour appears only in status and charts. Leave out icon tiles above card titles and pill badges above headlines.
- Tokens: `{"scheme":"both","bg":"#fafafa","surface":"#ffffff","ink":"#171717","muted":"#666666","accent":"#171717","onAccent":"#ffffff","line":"#ebebeb","font":"Geist, Inter, system-ui, \"Noto Sans JP\", sans-serif","headingFont":"Geist, Inter, system-ui, \"Noto Sans JP\", sans-serif","radius":8,"shadow":"0 0 0 1px rgba(0,0,0,0.08), 0 2px 1px rgba(0,0,0,0.04)","density":"regular","border":"1px solid #ebebeb"}`
- Suits: Business tools, admin screens and early products where the content is still changing.
- Not for: Consumer products that must be recognised at a glance.
- Do: Start from the kit, then replace the typeface, one accent colour and the radius with your own.
- Avoid: Shipping the untouched defaults with a pill badge over a centred headline.
- Check: Diff the theme file against the kit defaults: font family, one colour and radius must differ.
- Trend: rising
- But: It works, and it is anonymous: its own author says apps started looking the same. Change at least the type, one colour and the radius. The usage count comes from an agency reading HTTP Archive data.
- Also called: shadcn look, Vercel look, Geist style, default SaaS, モノクロSaaS
- Seen in: [shadcn/ui dashboard](https://ui.shadcn.com/examples/dashboard), [v0](https://v0.app/), [Attio](https://attio.com/), [Plausible](https://plausible.io/plausible.io)
- Sources: [shadcn/ui](https://ui.shadcn.com/docs/changelog/2025-12-shadcn-create), [DIXI](https://www.dixi.agency/blog/why-ai-websites-look-the-same)

## Warm paper and serif (look-warm-paper)

Ivory background, soft black ink, a serif for headings and a plain sans for controls. Calm, bookish, close to print.

- Brief: Use a warm off-white page (pick a tint near #faf9f5), white raised cards, ink #141413, secondary text #5e5d59 and 1px #e8e6dc borders. Set headings in a readable text serif at weight 400 to 500 and everything clickable in a plain sans at 15 to 17px, with generous line height. Corners 8px, no shadows, near-black buttons, slow fades only. Leave out terracotta accents and single italic words in headlines.
- Tokens: `{"scheme":"light","bg":"#faf9f5","surface":"#ffffff","ink":"#141413","muted":"#5e5d59","accent":"#141413","onAccent":"#faf9f5","line":"#e8e6dc","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"\"Source Serif 4\", Georgia, \"Noto Serif JP\", serif","radius":8,"shadow":"0 0 0 1px #e8e6dc","density":"roomy","border":"1px solid #e8e6dc"}`
- Suits: Writing, note, research and AI assistant apps where people read long text.
- Not for: Dense tables, monitoring, or brands that need strong colour.
- Do: Use the serif for headings and long text, and a sans for buttons, tables and labels.
- Avoid: Copying the exact cream, serif italic and terracotta trio.
- Check: Text on the tinted page is at least 4.5:1, and no control label uses the serif.
- Trend: rising
- But: By late 2026 cream, serif and terracotta is itself a recognised AI default. Pick your own tint, serif and accent. The figures compare company ages at one moment; they are not a time series.
- Also called: cream and serif, warm neutral, Claude look, クリーム色の背景
- Seen in: [Claude](https://claude.com/product/overview), [Granola](https://www.granola.ai/), [Zed](https://zed.dev/)
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Granola](https://www.granola.ai/blog/a-new-look-for-granola)

## Terminal: monospace, ASCII and pixels (look-terminal-mono)

Monospace text, square boxes and no decoration, with pictures made of characters, dots or pixels.

- Brief: Set the whole interface in one monospace face (JetBrains Mono or the system mono) at 14px with bold as the only heading style. Page #fafafa, text #2b2b2b, secondary #5f5f5f, 1px #414141 boxes, one orange #c2410c action colour, zero corner radius, no shadows. Put panel titles into the top border and draw progress and charts from block characters. No animation except a blinking cursor, and leave out icons where a word will do.
- Tokens: `{"scheme":"both","bg":"#fafafa","surface":"#ffffff","ink":"#2b2b2b","muted":"#5f5f5f","accent":"#c2410c","onAccent":"#ffffff","line":"#414141","font":"\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, \"Noto Sans JP\", monospace","headingFont":"\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, \"Noto Sans JP\", monospace","radius":0,"shadow":"none","density":"compact","border":"1px solid #414141"}`
- Suits: Developer tools, infrastructure, logs, status pages and command-driven apps.
- Not for: Reading apps, shopping and services for the general public.
- Do: Keep everything on one character grid and one or two type sizes.
- Avoid: Setting paragraphs longer than about five lines in monospace.
- Check: Border radius is 0 everywhere, at most 2 font sizes in the app shell, prose line length 60 to 75 characters.
- But: Long prose in monospace is slow to read, and to other audiences it can look unfinished. The count comes from one gallery reviewing its own 422 sites, so it shows where the look sits, not whether it is growing.
- Also called: monospace, TUI look, ASCII art, dither, pixel font, 等幅フォント
- Seen in: [PlanetScale](https://planetscale.com/), [turbopuffer](https://turbopuffer.com/), [Ghostty](https://ghostty.org/), [OpenCode](https://opencode.ai/), [Whiteboard](https://whiteboard.build/), [Plain Text Sports](https://plaintextsports.com/)
- Sources: [BestSaaSWebDesigns](https://bestsaaswebdesigns.com/blog/design-styles), [Vercel](https://vercel.com/blog/introducing-geist-pixel)

## Blueprint grid lines (look-blueprint-grid)

The layout grid is left visible: hairlines run through the page, meet at small marks, and carry tiny figure labels.

- Brief: Show the layout grid: draw 1px #e4e3de lines between all sections and columns so blocks share borders instead of floating as cards. White page, text #262626, secondary #6b6b6b, one orange #c2410c for the main action, corners 0 to 2px, no shadows. Put small square marks where lines cross and label sections in 11px uppercase monospace with real names. Leave out invented coordinates and figure numbers.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#fdfdfc","ink":"#262626","muted":"#6b6b6b","accent":"#c2410c","onAccent":"#ffffff","line":"#e4e3de","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","radius":2,"shadow":"none","density":"regular","border":"1px solid #e4e3de"}`
- Suits: Infrastructure, API, data and hardware products, and their documentation.
- Not for: Emotional or playful consumer apps, and phone screens with little room for margins.
- Do: Make every line a real edge of the layout and every label name a real thing.
- Avoid: Adding dimension marks, coordinates or figure numbers that mean nothing.
- Check: Hide the lines: columns must still align. Every mono label must match an element a user can point to.
- Trend: rising
- But: Labels and marks that point at nothing are costume. This was seen mostly on developer product sites, seldom inside the apps. The trend claim rests on one design shop's article.
- Also called: technical grid, tech spec, visible grid, drafting lines, グリッド線を見せるデザイン
- Seen in: [Cloudflare Workers](https://workers.cloudflare.com/), [Mistral AI](https://mistral.ai/), [Tailwind CSS](https://tailwindcss.com/), [Warp](https://www.warp.dev/)
- Sources: [Studio 2am](https://studio2am.co/blogs/news/tech-spec-is-the-design-trend-replacing-clean-minimalism-in-2026), [BestSaaSWebDesigns](https://bestsaaswebdesigns.com/blog/design-styles)

## Translucent glass (look-frosted-glass)

Controls float on see-through, blurred panels while the content scrolls underneath.

- Brief: Float the navigation and primary controls on glass: white at 72% opacity, backdrop blur 20px with 1.8 saturation, a 1px white inner line, a soft shadow and fully round ends. Keep everything beneath opaque: page #f5f5f7, white cards with 18px corners, text #1d1d1f, accent #0066cc, system font at 15 to 17px. Let content scroll under the bar and shrink the bar slightly on scroll. Leave glass off cards, tables and body text, and make it opaque when the user reduces transparency.
- Tokens: `{"scheme":"both","bg":"#f5f5f7","surface":"rgba(255,255,255,0.72)","ink":"#1d1d1f","muted":"#66666b","accent":"#0066cc","onAccent":"#ffffff","line":"rgba(0,0,0,0.08)","font":"-apple-system, system-ui, \"Segoe UI\", Inter, \"Noto Sans JP\", sans-serif","headingFont":"-apple-system, system-ui, \"Segoe UI\", Inter, \"Noto Sans JP\", sans-serif","radius":18,"shadow":"0 8px 24px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(255,255,255,0.6)","density":"regular","border":"1px solid rgba(255,255,255,0.6)"}`
- Suits: Media, maps, photo and phone-like apps with rich content behind the controls.
- Not for: Forms, tables and text-heavy work screens, or low-powered devices.
- Do: Use glass only for the bar, menu or player that floats above content.
- Avoid: Putting body text, cards or tables on glass.
- Check: Scroll the brightest and darkest content under the glass: text stays at 4.5:1. With prefers-reduced-transparency the panel is opaque.
- Trend: steady
- But: Text over moving content loses contrast; testers measured failures in the first Apple release. On the web you get blur and tint, not true refraction. Keep an opaque version for people who reduce transparency.
- Also called: Liquid Glass, glassmorphism, frosted glass, backdrop blur, すりガラス
- Seen in: [Apple Music (web)](https://music.apple.com/us/new), [Apple Maps (web)](https://maps.apple.com/), [Superhuman](https://superhuman.com/)
- Sources: [Apple](https://developer.apple.com/design/human-interface-guidelines/materials), [Webyansh](https://webyansh.com/post/top-web-design-trends)

## Soft 3D, touchable objects (look-tactile-3d)

A quiet flat layout with a few objects that look solid: rendered icons, moulded tiles, buttons with thickness.

- Brief: Keep the layout flat and calm on #f2f5f7 with ink #2c3138, and give depth only to buttons, tiles and icons. Light comes from above: a 1px white top edge, a soft two-step shadow below, 16px corners. Buttons have a 3px darker lip that disappears as they move down on press, within 100ms. Use a rounded sans at 16px. Leave out textures such as leather, wood or paper.
- Tokens: `{"scheme":"light","bg":"#f2f5f7","surface":"#ffffff","ink":"#2c3138","muted":"#5b6570","accent":"#2f6fe0","onAccent":"#ffffff","line":"#dbe1e7","font":"ui-rounded, \"SF Pro Rounded\", Nunito, system-ui, \"M PLUS Rounded 1c\", sans-serif","headingFont":"ui-rounded, \"SF Pro Rounded\", Nunito, system-ui, \"M PLUS Rounded 1c\", sans-serif","radius":16,"shadow":"inset 0 1px 0 #ffffff, 0 2px 3px rgba(38,52,74,0.12), 0 12px 24px rgba(38,52,74,0.12)","density":"roomy","border":"none"}`
- Suits: Personal, travel, habit and collection apps with a small number of memorable objects.
- Not for: Dense work tools and pages that must load fast on slow connections.
- Do: Give depth to things you press or collect, with one light direction.
- Avoid: Mixing light directions, or adding depth to text, lists and form fields.
- Check: All shadows share one direction; every raised element is interactive or an illustration.
- Trend: rising
- But: Rendered pictures are heavy and hard to keep consistent. In CSS alone you can do lit edges and pressed buttons, not clay. "Flat design is over" is a slogan: the same products keep flat text, lists and forms.
- Also called: new skeuomorphism, dimensional icons, clay 3D, diamorph, 立体アイコン
- Seen in: [Things](https://culturedcode.com/things/), [Teenage Engineering](https://teenage.engineering/), [Airbnb](https://www.airbnb.com/), [Clay](https://www.clay.com/)
- Sources: [Airbnb](https://news.airbnb.com/airbnb-2025-summer-release/), [Michael Flarup](https://www.flarup.email/p/the-future-is-colourful-and-dimensional), [Nielsen Norman Group](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)

## Big flat colour (look-flat-colour)

One loud colour fills whole areas, with very large heavy type on it and almost nothing else.

- Brief: Choose one loud brand colour (for example #9fe870) and one very dark ink for it (#163300), and use that pair for the header area, the main button and selected states. Everything else is white with text #0e0f0c. Headlines are 56px or larger at weight 800 with line height near 1; body is 16 to 18px. Buttons are fully round and 48px high, blocks have 24px corners. Leave out shadows, gradients and any second bright colour.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#9fe870","ink":"#0e0f0c","muted":"#454745","accent":"#163300","onAccent":"#9fe870","line":"rgba(14,15,12,0.12)","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"\"Archivo Black\", \"Inter Tight\", Inter, \"Noto Sans JP\", sans-serif","radius":24,"shadow":"none","density":"roomy","border":"none"}`
- Suits: Consumer finance, tickets, food and other apps with few actions per screen.
- Not for: Screens that already use colour for status or charts.
- Do: Pick one colour, define the dark ink that goes on it, and use both everywhere.
- Avoid: White text on lime or bright green, and a second loud colour on the same screen.
- Check: Text on the brand colour is at least 4.5:1; at most one saturated fill above 10% of the viewport.
- But: Bright lime and green carry only dark text; white on them fails contrast. Inside the product the same brands fall back to white pages with the colour on buttons. Flat controls also need a clear button shape.
- Also called: colour blocking, bold brand colour, lime green fintech, カラーブロック
- Seen in: [Cash App](https://cash.app/), [Wise](https://wise.com/), [Robinhood](https://robinhood.com/us/en/)
- Sources: [Wise](https://wise.com/gb/blog/a-brand-for-everywhere-wise-unveils-bold-new-look)

## Thick outlines and hard shadows (look-neobrutalist)

Black 2px outlines, bright flat fills and a solid black shadow shifted 4px. Loud, funny, easy to recognise.

- Brief: Use pure black 2px borders, 5px corners and a hard 4px 4px 0 black shadow on buttons and other pressable cards only. Page #dcebfe, white cards, black text, and at most three flat fills such as #5294ff, #facc00 and #05e17a. Set type in DM Sans, 16px at weight 500, with 60px bold headlines. On press, move the element 4px right and down and drop the shadow. Leave out blurred shadows, gradients and grey text.
- Tokens: `{"scheme":"light","bg":"#dcebfe","surface":"#ffffff","ink":"#000000","muted":"#333333","accent":"#5294ff","onAccent":"#000000","line":"#000000","font":"\"DM Sans\", system-ui, \"Noto Sans JP\", sans-serif","headingFont":"\"DM Sans\", system-ui, \"Noto Sans JP\", sans-serif","radius":5,"shadow":"4px 4px 0 0 #000000","density":"regular","border":"2px solid #000000"}`
- Suits: Creator tools, events, games and small side projects with a sense of humour.
- Not for: Banking, health, and dense tables where outlines pile up.
- Do: Give the hard shadow only to things that can be pressed.
- Avoid: Outlining and shadowing every box on the screen.
- Check: Every element with the offset shadow is interactive; at most 3 fill colours per screen.
- Trend: fading
- But: Now leaving trend lists. Among the products viewed, the full style lives on in component libraries and one or two brand pages; others keep only the outline or the shadow. When every box shouts, nothing leads.
- Also called: neobrutalism, neubrutalism, brutalist UI, ネオブルータリズム
- Seen in: [Neobrutalism components](https://www.neobrutalism.dev/), [Sentry](https://sentry.io/welcome/), [Gumroad](https://gumroad.com/)
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/neobrutalism/), [Webyansh](https://webyansh.com/post/top-web-design-trends)

## Magazine front page (look-editorial)

Headlines, rules and pictures do the work, as in print. Sizes differ sharply, boxes are rare.

- Brief: Lay the page out like a front page: one lead item across two thirds of the width, a dated list in the last third, thin rules between columns instead of cards. White page, ink #131313, secondary #4a4a4a, one accent #5200ff for links only. Headlines in a display serif at three clearly different sizes (28, 40, 72px), body serif at 18px with 1.5 line height, small sans capitals for category labels. Square corners, no shadows, no hover lifts. Leave out icons beside headlines.
- Tokens: `{"scheme":"both","bg":"#ffffff","surface":"#ffffff","ink":"#131313","muted":"#4a4a4a","accent":"#5200ff","onAccent":"#ffffff","line":"#e5e5e5","font":"\"Source Serif 4\", Georgia, \"Noto Serif JP\", serif","headingFont":"\"Playfair Display\", \"Source Serif 4\", Georgia, \"Noto Serif JP\", serif","radius":0,"shadow":"none","density":"regular","border":"1px solid #131313"}`
- Suits: News, newsletters, knowledge bases, reading lists and catalogues with an editor.
- Not for: Tools made of forms and settings, or feeds with no ranking.
- Do: Rank the content first, then give the top item at least twice the headline size of the next.
- Avoid: Putting every story in an identical rounded card.
- Check: At least 3 distinct headline sizes on the page, body line length 45 to 75 characters, no card shadows.
- Trend: rising
- But: It needs real headlines and an editor who ranks them; with generated or uneven content it collapses. The rising claim is about editorial type on SaaS homepages, not about apps. Several of these sites use private typefaces.
- Also called: editorial, typographic, newspaper layout, エディトリアル
- Seen in: [The Verge](https://www.theverge.com/), [The New Yorker](https://www.newyorker.com/), [Every](https://every.to/), [Aeon](https://aeon.co/)
- Sources: [Talking Biz News (quoting William Joel)](https://talkingbiznews.com/media-news/the-verge-has-a-new-homepage/), [Webyansh](https://webyansh.com/post/saas-website-design-trends)

## Cartoon characters and round shapes (look-playful-illustrated)

Flat characters, bright solid colours, round heavy type and big buttons with a thick lower edge.

- Brief: Use a white page with pale blue panels #ddf4ff, ink #4b4b4b, one bright green #58cc02 for the main action and blue #1cb0f6 for secondary ones. Type is a round sans such as Nunito: 17px body, 32px bold headings. Buttons are 48px high with 12px corners and a solid 4px darker lower edge that disappears on press; cards have 2px grey outlines. Draw one simple character from circles and rounded boxes and use it for empty, success and error states with a short bounce. Leave out gradients, stock figures and guilt-based reminders.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#ddf4ff","ink":"#4b4b4b","muted":"#6b6b6b","accent":"#58cc02","onAccent":"#1f3d00","line":"#e5e5e5","font":"Nunito, \"M PLUS Rounded 1c\", system-ui, sans-serif","headingFont":"Nunito, \"M PLUS Rounded 1c\", system-ui, sans-serif","radius":12,"shadow":"0 4px 0 #46a302","density":"roomy","border":"2px solid #e5e5e5"}`
- Suits: Learning, habits, wellbeing and apps for children or beginners.
- Not for: Tools for experts under time pressure, and serious news such as medical results.
- Do: Give characters a job: teach, react or fill an empty state.
- Avoid: Guilt messages from a mascot, and white text on bright green below 4.5:1 for anything small.
- Check: Every illustration sits next to a state or an action; motion stops under prefers-reduced-motion.
- But: It lives on drawing skill: without an owned character it turns into stock art, as the bendy-arm office figures did. Praise and streaks can also become pressure. No count shows whether the look is growing.
- Also called: playful, mascot UI, gamified, かわいいUI, ゆるキャラ
- Seen in: [Duolingo](https://www.duolingo.com/), [Finch](https://finchcare.com/), [Family](https://family.co/), [Headspace](https://www.headspace.com/)
- Sources: [Duolingo](https://blog.duolingo.com/shape-language-duolingos-art-style/)

## Expressive Material (look-material-expressive)

Tinted surfaces, very round shapes of different sizes, big buttons and springy motion.

- Brief: Use tinted surfaces instead of borders and shadows: page #fefbff, containers #f5eff7, strong containers #dcdaf5, ink #1c1b1d, primary #6442d6. Mix corner sizes on purpose (4, 16, 24px and fully round) and make the main action the largest round element, 56px or taller. Type is a flexible-width sans, 16px body and 57px display at medium weight. Animate presses with a short spring that changes the corner radius. Leave out hairlines, and keep text labels on navigation.
- Tokens: `{"scheme":"both","bg":"#fefbff","surface":"#f5eff7","ink":"#1c1b1d","muted":"#4d4256","accent":"#6442d6","onAccent":"#ffffff","line":"#e0d8e4","font":"\"Google Sans Flex\", \"Roboto Flex\", Roboto, \"Noto Sans JP\", sans-serif","headingFont":"\"Google Sans Flex\", \"Roboto Flex\", Outfit, \"Noto Sans JP\", sans-serif","radius":24,"shadow":"none","density":"roomy","border":"none"}`
- Suits: Phone-first personal apps with one clear main action per screen.
- Not for: Dense desktop tools and brands that must not look like Google.
- Do: Make one action clearly larger, rounder and stronger in colour than the rest.
- Avoid: Morphing shapes on every element, or dropping text labels for style.
- Check: One dominant action per screen; all icon-only buttons have visible labels or tooltips; motion respects reduced-motion.
- But: Seen on Google's own pages; no other well-known web app viewed here uses the full look, so its spread on the web is unknown. The research was done by the maker, which also reports a case where a more exciting screen was harder to use.
- Also called: Material 3 Expressive, Material You, Google style, マテリアルデザイン
- Seen in: [Material Design site](https://m3.material.io/), [Gemini](https://gemini.google.com/app), [Google Store](https://store.google.com/)
- Sources: [Material Design (Google)](https://m3.material.io/styles/shape/overview-principles), [Material Design (Google)](https://m3.material.io/blog/building-with-m3-expressive), [Google Design](https://design.google/library/expressive-material-design-google-research)

## Retro desktop windows (look-retro-desktop)

The page behaves like an old computer: desktop icons, title bars and windows you can drag and stack.

- Brief: Make the page a small desktop: a flat #f6d5d5 background, a thin menu bar on top, 32px pixel icons, and content in windows that can be dragged, stacked and closed. Windows are #f9f0e9 with 1px black borders, 4px corners, a 24px striped title bar and a white inner highlight. Use a pixel typeface for titles only and a 14px system sans for text. Actions happen instantly, without easing. Below 768px show plain pages, and leave out fake boot screens.
- Tokens: `{"scheme":"light","bg":"#f6d5d5","surface":"#f9f0e9","ink":"#000000","muted":"#4a4a4a","accent":"#afe2e5","onAccent":"#000000","line":"#000000","font":"Geneva, Verdana, system-ui, \"Noto Sans JP\", sans-serif","headingFont":"\"Pixelify Sans\", Silkscreen, \"DotGothic16\", monospace","radius":4,"shadow":"inset 1px 1px 0 #ffffff, 0 1px 0 #000000","density":"compact","border":"1px solid #000000"}`
- Suits: Portfolios, music, communities and playful product sites used on desktop.
- Not for: Phone-first apps and tasks people want to finish quickly.
- Do: Keep the old look on the frame and use today's sizes and behaviour for the content.
- Avoid: Pixel type for body text, and tiny close boxes as the only way out.
- Check: Close, move and resize work by keyboard; targets are at least 24 by 24 px; below 768px windows become normal pages.
- But: Expect confusion: the maker of the best-known example calls it jarring at first. Windows do not fit phones, so plan a normal mode. Very few products do this, and most are sites, not apps.
- Also called: retro OS, Y2K desktop, System 7, Windows 95 style, レトロOS
- Seen in: [Poolsuite](https://poolsuite.net/), [PostHog](https://posthog.com/), [Infinite Mac](https://infinitemac.org/)
- Sources: [PostHog](https://posthog.com/blog/why-os)

## Trading screen (look-trading-screen)

Many small panels tiled edge to edge, 12px numbers in straight columns, green and red only for up and down.

- Brief: Tile the screen with resizable panels and 4px gaps: page #0b0e11, panels #181a20, lines #2b3139, text #eaecef, labels #848e9c. All data text is 12px with tabular figures, fixed decimals and right alignment, in 24px rows; only the key number is 20px. Green #2ebd85 and red #f6465d mean up and down, always with a sign; the one action colour is yellow #fcd535 with dark text. Flash changed cells for 200ms and animate nothing else. Leave out cards with large padding and decorative icons.
- Tokens: `{"scheme":"both","bg":"#0b0e11","surface":"#181a20","ink":"#eaecef","muted":"#848e9c","accent":"#fcd535","onAccent":"#202630","line":"#2b3139","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","radius":4,"shadow":"none","density":"compact","border":"1px solid #2b3139"}`
- Suits: Trading, sports odds, logistics boards and live operations used by trained people.
- Not for: First-time savers, phones, or numbers that change once a day.
- Do: Right-align numbers with fixed decimals and tabular figures.
- Avoid: Using green or red for anything except direction, or colour alone for direction.
- Check: All numeric cells compute to tabular-nums and text-align right; up and down also carry a sign or arrow; no text under 12px.
- But: Unfriendly to newcomers, and red and green alone exclude colour-blind users. 12px is a floor, not a target. The design advice quoted is from one component vendor. Light versions are just as common a default: one chart tool opens white.
- Also called: trading terminal, exchange UI, Bloomberg style, order book, トレーディング画面
- Seen in: [Hyperliquid](https://app.hyperliquid.xyz/trade), [Binance](https://www.binance.com/en/trade/BTC_USDT), [TradingView](https://www.tradingview.com/chart/)
- Sources: [Hedge UI](https://www.hedgeui.com/blog/trading-platform-ui-design-density-typography-colour)

## Spreadsheet grid (look-spreadsheet)

The data grid is the app: cells you edit in place, row numbers, letters or names on top, sheets as tabs.

- Brief: Make an editable grid the whole screen: white cells with 1px #d9d9d9 lines, 13px Arial or Roboto, 28px rows, 6px side padding, grey #f3f3f3 header cells and row numbers. The selected cell gets a 2px green #16b378 outline and its row a pale green tint; edit in place on Enter or double click. Freeze the header and first column, put views in tabs at the bottom and filters in one 40px toolbar. Numbers align right, text left. Leave out cards, shadows, zebra stripes and edit dialogs.
- Tokens: `{"scheme":"light","bg":"#f8fafd","surface":"#ffffff","ink":"#1f1f1f","muted":"#5f6368","accent":"#0f7b51","onAccent":"#ffffff","line":"#d9d9d9","font":"Arial, Roboto, \"Liberation Sans\", \"Noto Sans JP\", sans-serif","headingFont":"Arial, Roboto, \"Liberation Sans\", \"Noto Sans JP\", sans-serif","radius":0,"shadow":"none","density":"compact","border":"1px solid #d9d9d9"}`
- Suits: Inventory, planning, budgets, lists and any tool replacing a shared spreadsheet.
- Not for: Phone apps, reading, or records with long text.
- Do: Support arrow keys, Enter to edit, Escape to cancel, and paste from other spreadsheets.
- Avoid: Opening a dialog to change one value.
- Check: Edit a cell with the keyboard only; the grid exposes role="grid" and keeps the header row visible on scroll.
- But: Hard on phones and for screen readers unless the grid is built with care. It also shows everything at once, so people without a goal get lost. No source says whether it is growing.
- Also called: grid view, database table, Airtable style, Excel style, 表形式
- Seen in: [Google Sheets](https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit), [Grist](https://templates.getgrist.com/doc/afterschool-program), [Rows](https://rows.com/)
- Sources: [Airtable](https://support.airtable.com/docs/airtable-grid-view), [Grist](https://support.getgrist.com/page-widgets/)

## Glowing gradients (look-gradient-colour)

Bands or clouds of several strong colours blend behind plain white or dark content.

- Brief: Keep the interface plain white with ink #061b31, secondary #50617a, 1px #e5edf5 lines and solid #533afd buttons with 4px corners. Add exactly one gradient, a soft ribbon in the top right of the first screen mixing #fd7049, #fe9121, #fd89e4 and #ac57d5 with a 60px blur and slight grain. Headlines are 44px in a light to medium weight with tight tracking. Let the ribbon drift over about 20 seconds and stop it for reduced motion. Leave gradients off text, buttons and cards.
- Tokens: `{"scheme":"both","bg":"#ffffff","surface":"#ffffff","ink":"#061b31","muted":"#50617a","accent":"#533afd","onAccent":"#ffffff","line":"#e5edf5","font":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","headingFont":"Inter, system-ui, -apple-system, \"Segoe UI\", \"Noto Sans JP\", sans-serif","radius":4,"shadow":"0 16px 32px rgba(50,50,93,0.12)","density":"roomy","border":"1px solid #e5edf5"}`
- Suits: Launch pages, payments, audio and AI products with nothing physical to show.
- Not for: Inner work screens, long reading and low-powered devices.
- Do: Use one gradient in one place, and build its colours from your own palette.
- Avoid: Purple-to-blue fills on buttons, headings and card backgrounds.
- Check: One gradient per view; text over it is at least 4.5:1 at its lightest and darkest point; static under reduced-motion.
- Trend: fading
- But: The generic version is fading: purple gradients became the mark of machine-made pages. What survives is one owned, carefully drawn ribbon. Text over it needs checking at every frame.
- Also called: mesh gradient, aurora, fluid gradient, Stripe look, メッシュグラデーション
- Seen in: [Stripe](https://stripe.com/), [HEY](https://www.hey.com/), [Charm](https://charm.land/)
- Sources: [Webyansh](https://webyansh.com/post/saas-website-design-trends), [Google Design](https://design.google/library/gemini-ai-visual-design)

## Hand-drawn sketch (look-hand-drawn)

Wobbly lines, handwriting and hatching on a plain surface. Things look unfinished on purpose.

- Brief: Make the content look sketched and the controls look normal. On a white page draw boxes, arrows and dividers as 2px #1b1b1f strokes with a slight wobble and 45-degree hatching, filled with pale yellow, green or blue notes. Use a handwriting face at 18px or larger for labels and titles, and a plain 14px sans for buttons, inputs and numbers, with accent #6965db. New shapes draw themselves in over 300ms. Leave the sketch effect off tables, forms and exact charts.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#ffffff","ink":"#1b1b1f","muted":"#6b6b76","accent":"#6965db","onAccent":"#ffffff","line":"#1b1b1f","font":"\"Assistant\", system-ui, \"Noto Sans JP\", sans-serif","headingFont":"Excalifont, Caveat, \"Klee One\", cursive","radius":8,"shadow":"0 0 1px rgba(0,0,0,0.17), 0 7px 14px rgba(0,0,0,0.05)","density":"roomy","border":"2px solid #1b1b1f"}`
- Suits: Whiteboards, planning, brainstorming, teaching and early drafts.
- Not for: Contracts, payments, exact charts and anything that must look final.
- Do: Draw the content by hand and keep the controls plain.
- Avoid: Handwriting for form fields, tables or anything people must read exactly.
- Check: Buttons, inputs and numbers use the plain sans; no handwriting below 16px; charts with exact values are not sketchy.
- But: The study behind the friendliness claim is explicitly exploratory, and it found that sizes are judged less accurately in sketchy charts. Even the best-known sketch tool sets its own buttons in a normal sans.
- Also called: sketchy, doodle, whiteboard, rough, 落書き風
- Seen in: [Excalidraw](https://excalidraw.com/), [Val Town](https://www.val.town/), [Basecamp](https://basecamp.com/), [Rough.js](https://roughjs.com/)
- Sources: [IEEE TVCG (Wood et al.)](https://petra.isenberg.cc/publications/papers/Wood_2012_SRI.pdf), [Excalidraw](https://plus.excalidraw.com/blog/one-year-of-excalidraw)

## Plain document (look-plain-document)

Text, blue links and little else. No cards, no hero, no custom font.

- Brief: Build it as a document: white page, text #202122 at 16px in the system font with 1.6 line height, maximum width 60em, underlined #3366cc links and a visible visited colour. Headings are serif with a 1px #c8ccd1 rule beneath. Lists are a linked title followed by one grey line of facts. Use native buttons, selects and tables with zero corner radius. No web fonts, no animation, and leave out hero sections, cards and icons.
- Tokens: `{"scheme":"both","bg":"#ffffff","surface":"#f8f9fa","ink":"#202122","muted":"#54595d","accent":"#3366cc","onAccent":"#ffffff","line":"#c8ccd1","font":"system-ui, Verdana, \"Hiragino Sans\", \"Noto Sans JP\", sans-serif","headingFont":"Georgia, \"Linux Libertine\", \"Noto Serif JP\", serif","radius":0,"shadow":"none","density":"regular","border":"1px solid #c8ccd1"}`
- Suits: Forums, documentation, link lists, wikis and tools for a loyal niche.
- Not for: Products that must persuade a first-time visitor or show pictures.
- Do: Use native elements, underlined links and a limited line length.
- Avoid: Shrinking text below 16px for body copy in the name of density.
- Check: Page works with CSS and scripts off; links have text-decoration underline; under 100 KB transferred.
- But: It works because the content is strong and the audience is loyal. Old examples also have real faults: 9 to 13px text, tiny targets, no phone layout. Copy the restraint, not the sizes.
- Also called: text-only, default HTML, old web, minimal web, 素のHTML
- Seen in: [Wikipedia](https://en.wikipedia.org/wiki/Typography), [Hacker News](https://news.ycombinator.com/), [SQLite](https://www.sqlite.org/index.html), [Pinboard](https://pinboard.in/popular/)
- Sources: [David Bryant Copeland](https://brutalist-web.design/), [MediaWiki (Wikimedia Foundation)](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Limiting_content_width)

## Public service plain (look-public-service)

Large text, one column, one question at a time, strong contrast and square, obvious buttons.

- Brief: Design for someone stressed and in a hurry: a single column about 66 characters wide on white, text #0b0c0c at 19px (17px for Japanese), bold 36 to 48px headings. Ask one question per page with the label above a 40px input that has a 2px black border, and put one green #0f7a52 button below it. Links are underlined blue #1a65a6, focus is a yellow #ffdd00 block with a black edge, corners are square. Write short sentences and say what happens next. Leave out icons, carousels, side columns and all animation.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#f4f8fb","ink":"#0b0c0c","muted":"#484949","accent":"#0f7a52","onAccent":"#ffffff","line":"#cecece","font":"\"Public Sans\", Arial, \"Noto Sans JP\", sans-serif","headingFont":"\"Public Sans\", Arial, \"Noto Sans JP\", sans-serif","radius":0,"shadow":"0 2px 0 #083d29","density":"roomy","border":"2px solid #0b0c0c"}`
- Suits: Applications, bookings, insurance, health and anything a stranger fills in once.
- Not for: Tools used all day, and brands that sell mood.
- Do: Ask one thing per page, in plain words, with the label above the field.
- Avoid: Placeholder text as the only label, and grey text for important notes.
- Check: Body text at least 16px; contrast at least 4.5:1; every field has a visible label; the flow works at 400% zoom.
- But: It feels slow to experts who fill the same form daily. Copy the method, not the badge: the crown, the official typefaces and a lookalike layout must not suggest you are a government.
- Also called: GOV.UK style, government design, accessible first, 行政サイト, デジタル庁風
- Seen in: [GOV.UK](https://www.gov.uk/), [Digital Agency Design System](https://design.digital.go.jp/dads/), [U.S. Web Design System](https://designsystem.digital.gov/)
- Sources: [GOV.UK](https://www.gov.uk/guidance/government-design-principles), [デジタル庁デザインシステム](https://design.digital.go.jp/dads/foundations/typography/)

## Enterprise admin console (look-enterprise-console)

Dark top bar, side menu tree, tables and property lists, blue for links and actions. Built to hold anything.

- Brief: Build a console: dark top bar #161d26, a 260px side menu with nested levels, breadcrumbs, then white containers with 1px #c6c6cd borders and 8px corners. Text is 14px Open Sans or IBM Plex Sans in #0f141a, secondary #424650, and blue #006ce0 is the only action colour. Lists are tables with 36px rows, filters on top, bulk actions and a split panel for details; add a compact density switch. Shadows only on menus and dialogs, no decorative motion. Leave out hero numbers without context and coloured icon tiles.
- Tokens: `{"scheme":"both","bg":"#ffffff","surface":"#ffffff","ink":"#0f141a","muted":"#424650","accent":"#006ce0","onAccent":"#ffffff","line":"#c6c6cd","font":"\"Open Sans\", \"IBM Plex Sans\", system-ui, \"Noto Sans JP\", sans-serif","headingFont":"\"Open Sans\", \"IBM Plex Sans\", system-ui, \"Noto Sans JP\", sans-serif","radius":8,"shadow":"none","density":"compact","border":"1px solid #c6c6cd"}`
- Suits: Cloud, HR, billing, security and other systems with many object types and roles.
- Not for: Small apps with one job; the frame would outweigh the content.
- Do: Offer a comfortable and a compact density, and let the user choose.
- Avoid: Shrinking forms, help text and error messages along with the tables.
- Check: A density switch exists and is remembered; at 1440px a list page shows at least 15 rows; breadcrumbs match the side menu.
- But: Easy to make dull and easy to overfill. A public demo and design-system sites were viewed, not customer accounts. It overlaps with the neutral kit; the difference is density, blue, and visible navigation depth.
- Also called: admin panel, B2B dashboard, AWS style, cloud console, 業務システム
- Seen in: [Cloudscape demo (AWS)](https://cloudscape.design/examples/react/dashboard.html), [GitHub](https://github.com/facebook/react), [Carbon (IBM)](https://carbondesignsystem.com/), [SmartHR Design System](https://smarthr.design/products/components/button/)
- Sources: [Cloudscape Design System (AWS)](https://cloudscape.design/foundation/visual-foundation/content-density/), [Cloudscape Design System (AWS)](https://cloudscape.design/foundation/visual-foundation/visual-style/), [Carbon Design System (IBM)](https://carbondesignsystem.com/components/data-table/usage/)

## Wall of covers (look-media-wall)

The pictures are the interface: rows of covers or thumbnails on a neutral page, with controls kept grey.

- Brief: Let images carry the screen: page #121212, side panel black, text white, secondary #b3b3b3, controls in greys, and one green #1ed760 for the play or main button only. Arrange covers in horizontal rows, one aspect ratio per row, 180px wide with 8px corners and 16px gaps, title and creator in 14px text underneath. On hover lighten the tile to #282828 and raise one round 48px button. Load images lazily with a dominant-colour placeholder. Leave text, badges and gradients off the artwork.
- Tokens: `{"scheme":"both","bg":"#121212","surface":"#1f1f1f","ink":"#ffffff","muted":"#b3b3b3","accent":"#1ed760","onAccent":"#000000","line":"#2a2a2a","font":"Figtree, system-ui, -apple-system, \"Noto Sans JP\", sans-serif","headingFont":"Figtree, system-ui, -apple-system, \"Noto Sans JP\", sans-serif","radius":8,"shadow":"0 8px 24px rgba(0,0,0,0.5)","density":"regular","border":"none"}`
- Suits: Music, video, books, games, recipes and shops with good pictures.
- Not for: Text records, settings, or catalogues with missing or poor images.
- Do: Show artwork whole, in one aspect ratio per row, with the title below it.
- Avoid: Text or buttons over the artwork, and coloured interface panels beside it.
- Check: One aspect ratio per row; title and creator are real text; images below the fold are lazy-loaded; cover alt text is set.
- But: Only as good as the images, and heavy: size and lazy-load them. Dark suits evening viewing but is not required; shopping and video sites do the same on white. Lists of unknown names still need text.
- Also called: streaming UI, content-first, cover art grid, Netflix style, 動画配信風
- Seen in: [Spotify](https://open.spotify.com/), [Netflix](https://www.netflix.com/browse/genre/839338), [YouTube](https://www.youtube.com/@Google), [Mercari](https://jp.mercari.com/)
- Sources: [Spotify for Developers](https://developer.spotify.com/documentation/design), [Netflix](https://about.netflix.com/en/news/unveiling-our-innovative-new-tv-experience)

## Japanese portal density (look-japanese-portal)

Three narrow columns of small text links, thin boxed sections, small icons and many campaign banners.

- Brief: Build a dense portal page 980px wide with three fixed columns (160, 440, 340px) and 8px gaps. Each section is a box with a 1px #9eb4db line and a pale blue #e6ecfe title bar; inside, 14px links in #1d3994 with 11 to 12px grey notes and small NEW labels. Use Hiragino Kaku Gothic ProN or Meiryo, square corners, no shadows. A wide search box sits at the top and sections never change place. Leave out carousels and images that contain text.
- Tokens: `{"scheme":"light","bg":"#ffffff","surface":"#f1f5ff","ink":"#333333","muted":"#666666","accent":"#1d3994","onAccent":"#ffffff","line":"#9eb4db","font":"\"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", Meiryo, \"Noto Sans JP\", sans-serif","headingFont":"\"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", Meiryo, \"Noto Sans JP\", sans-serif","radius":0,"shadow":"none","density":"compact","border":"1px solid #9eb4db"}`
- Suits: Portals, price comparison, coupon and timetable sites with daily visitors.
- Not for: New products with few features, and phone-first services.
- Do: Keep fixed places for each section and mark the main content area clearly.
- Avoid: Choosing density just because the audience is Japanese, and text baked into banner images.
- Check: Smallest text is 11px and body links at least 14px; the search box is reachable within one Tab; sections keep their order between visits.
- But: Do not assume Japanese users prefer or read it faster: a study found they took about three times as long as US users on very complex pages. Newer Japanese products are not like this; freee, SmartHR and the Digital Agency use 16px text and open layouts. The columns explanation is our inference.
- Also called: Yahoo! JAPAN style, Rakuten style, dense portal, 情報量の多いサイト
- Seen in: [Yahoo! JAPAN](https://www.yahoo.co.jp/), [Kakaku.com](https://kakaku.com/), [Rakuten Ichiba](https://www.rakuten.co.jp/)
- Sources: [CHI 2021 (Baughan et al.)](https://naomi-yamashita.net/wp-content/uploads/2021/06/2021jp-02.pdf)
