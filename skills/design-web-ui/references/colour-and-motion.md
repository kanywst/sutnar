<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Colour and motion

Contrast, colour roles, dark mode, duration and reduced motion.

## Contrast: WCAG 2.2 now, APCA not yet

Text needs 4.5:1 against its background, or 3:1 when large; controls and meaningful graphics need 3:1. APCA is a proposed alternative and is not part of any W3C standard.

- Why: Low vision, colour deficiency and ageing all reduce contrast sensitivity. The 4.5:1 figure was chosen to make up for that loss.
- Must: Meet 4.5:1 for text, 3:1 for text of 24px (or 18.66px bold) and up, and 3:1 for control boundaries, icons and focus rings.
- Avoid: Light grey placeholder, helper or disabled-looking text that people must read; rounding 4.48 up to 4.5.
- Check: Run axe-core color-contrast in every theme and state, plus a computed ratio (L1+0.05)/(L2+0.05) for borders, icons and focus rings. Do not round. Text over images: sample the lightest and darkest pixels behind it.
- But: The WCAG 2 formula is criticised for misjudging some pairs, dark backgrounds in particular, but that criticism comes mainly from APCA's own authors. Use APCA only as an extra check, never as a substitute for conformance. The WCAG 3 draft text contains no mention of APCA.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [W3C](https://www.w3.org/TR/wcag-3.0/), [WebAIM](https://webaim.org/projects/million/), [APCA project](https://git.apcacontrast.com/documentation/WhyAPCA)

## Assign colours by role

Name colours by job (surface, text, border, primary, danger) and use the accent only where an action or state is meant.

- Why: If the action colour also decorates headings and icons, it stops signalling that something can be clicked. Roles also make a dark theme a swap of values instead of a rewrite.
- Should: Define semantic tokens and reserve the action colour for interactive elements.
- Avoid: Raw hex values in components, or the action colour on static text.
- Check: Find elements whose computed color or background-color equals the primary token: each must be, or sit inside, a, button, input, [role=button|link|tab] or a selected-state element. Grep component CSS for raw hex/rgb: expect none outside the token file.
- But: The value of roles is mostly maintenance and consistency, argued by design systems. Universal colour meanings are weakly supported: NN/g itself says little real research proves them.
- Sources: [デジタル庁デザインシステムβ版](https://design.digital.go.jp/dads/foundations/color/), [Nielsen Norman Group](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)

## Build ramps in OKLCH

In HSL, 50% yellow and 50% blue have very different brightness. OKLCH separates perceived lightness from hue, so a ramp of hues at one lightness behaves predictably.

- Why: OKLCH was fitted to data on how people judge lightness, chroma and hue. HSL is only a rearrangement of RGB numbers.
- Consider: Generate tag, chart and status ramps in oklch() with fixed lightness steps, then verify contrast.
- Avoid: Rotating the hue in hsl(), or trusting equal lightness as proof of contrast.
- Check: For each categorical set, convert to OKLCH: spread of L <= 0.05. Compute the WCAG ratio of every label/background pair: >= 4.5. Confirm each colour is inside sRGB. The 0.05 tolerance is a convention.
- But: Equal OKLCH lightness is not equal WCAG contrast. The ratios come out close but still need measuring. High chroma values can fall outside sRGB and get gamut-mapped, which changes the colour you see.
- Sources: [W3C](https://www.w3.org/TR/css-color-4/), [Björn Ottosson](https://bottosson.github.io/posts/oklab/)

## Dark mode is a second palette

Offer dark mode and respect the system setting, but do not treat it as better for reading. Redefine surfaces, text and accents instead of inverting them.

- Why: People with normal vision read dark-on-light text better, probably because the pupil is smaller in bright light. Some people with cloudy lenses do better the other way round.
- Should: Define a separate value for each colour role in dark mode, follow prefers-color-scheme, and offer a manual switch.
- Avoid: filter: invert(1), reusing light-theme accents, or a dark-only product with no choice.
- Check: Emulate prefers-color-scheme: dark and light, and run the full contrast check in both. Computed color-scheme must match the theme so form controls and scrollbars follow. The user's manual choice must survive a reload.
- But: The original Piepenbrock papers were not opened here, so that claim is secondary. The tests used proofreading and acuity tasks, not whole applications. Claims about eye strain or battery life were not checked.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/dark-mode/), [W3C](https://www.w3.org/TR/mediaqueries-5/)

## Never rely on colour alone

Pair every colour signal with text, an icon, a shape or a pattern.

- Why: Red and green, the usual pair for bad and good, are the colours most often confused.
- Must: Add a word or a distinct icon to every status, chart series, required field and inline link.
- Avoid: Red/green dots, colour-only legends, links in text with no underline.
- Check: Apply filter: grayscale(1) (or emulate achromatopsia in DevTools), screenshot, and check that every state is still distinguishable. For links in paragraphs: text-decoration includes underline, or another non-colour cue exists.
- But: Simulators show a rough idea of dichromatic vision, not what a given person sees. The population shares are for men; the share among women is much lower, and no figure for it was sourced here.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [Okabe & Ito](https://jfly.uni-koeln.de/color/)

## Short motion with eased ends

Most interface motion belongs between 100 and 400 ms, with larger moves taking longer and exits a little shorter than entrances. Use easing instead of constant speed for things that move.

- Why: Motion has to last long enough to be followed but not long enough to become a wait. Slower ends give the eye time to pick up and land.
- Should: Use about 100 ms for small feedback, 200-300 ms for panels and dialogs, and never over 400 ms without a reason.
- Avoid: Linear movement, transition: all, or animation that blocks input.
- Check: document.getAnimations() after each interaction: duration <= 400ms for finite UI transitions, and transform animations do not use linear easing. Animate only transform and opacity. Confirm the control accepts input before the animation ends.
- But: The millisecond ranges are practitioner guidance. The easing experiment tracked moving points in visualisations, not menus or dialogs. Colour and opacity fades do not need a curve that suggests weight.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/animation-duration/), [Dragicevic et al. / CHI 2011](https://www.cs.au.dk/~elm/pdf/timedistort.pdf), [IBM Carbon Design System](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)

## Respect reduced motion

When the system asks for less motion, remove sliding, zooming and parallax and keep the state change itself.

- Why: Movement across the field of view can trigger dizziness and nausea in people with vestibular disorders. The reaction can outlast the visit.
- Must: Write motion inside @media (prefers-reduced-motion: no-preference), or replace it with a fade under reduce.
- Avoid: Autoplaying parallax, scroll-jacking, or removing the feedback along with the motion.
- Check: Emulate prefers-reduced-motion: reduce, trigger every interaction and scroll the page. document.getAnimations() must contain no transform, translate, scale, rotate, top or left animation longer than 1ms, and the end state must equal the normal end state. Check JS libraries and scroll-behavior too.
- But: The criterion is AAA, so legal targets at AA do not require it. It is marked must here because the harm is physical and the fix is a few lines of CSS. Reduced does not mean none: a short fade is usually fine.
- Sources: [W3C](https://www.w3.org/TR/WCAG22/), [W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), [W3C](https://www.w3.org/TR/mediaqueries-5/)
