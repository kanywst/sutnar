<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Rules that failed the check

Popular rules whose source does not say what people claim. Do not justify a design with them.

## Myth: Hick's law says cut the menu

Hick's law describes choosing among known options with a clear signal, and its cost grows logarithmically. In an unfamiliar menu people search item by item, which is a different and roughly linear cost.

- Why: The law is quoted as 'more choices, slower decisions', which drops both the logarithm and the condition that the options are already known.
- Should: Keep the options people need; order them predictably, group them under headings and keep positions stable.
- Avoid: Hiding items behind 'More' or extra levels only to lower the count.
- Check: For lists over about 10 items: order is alphabetical, chronological or grouped with headings, and identical across two page loads. Lists over about 20 items have type-to-filter. Do not fail a menu on item count alone.
- But: The law is real; the usual advice drawn from it is not what it says. Splitting a list into deeper levels can cost more than it saves, because each level adds a search and a click. The Cockburn calibration used eight participants. Hick's 1952 paper could not be opened.
- Sources: [Laws of UX](https://lawsofux.com/hicks-law/), [Cockburn, Gutwin & Greenberg / CHI 2007](https://grouplab.cpsc.ucalgary.ca/grouplab/uploads/Publications/Publications/2007-PredictiveModelMenus.CHI.pdf)

## Myth: menus need 7±2 items

Miller wrote about repeating items from memory and judging one-dimensional stimuli. A menu stays visible, so nothing has to be memorised.

- Why: The number is memorable and the title is famous, so it spread much further than its argument.
- Should: Keep needed information on screen instead of counting items; group digits people must copy.
- Avoid: Citing Miller to cap navigation, tabs or list length.
- Check: Search the flow for values shown on one step and requested on a later one: each must be prefilled, still visible or copyable. One-time-code inputs accept paste and set autocomplete=one-time-code.
- But: Memory limits do matter when something disappears: codes copied between screens, long spoken menus, comparisons across tabs. There the safer number is about 4, not 7.
- Sources: [George A. Miller / Classics in the History of Psychology](https://psychclassics.yorku.ca/Miller/), [Nielsen Norman Group](https://www.nngroup.com/articles/short-term-memory-and-web-usability/), [Nelson Cowan / Current Directions in Psychological Science](https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/)

## Myth: lay pages out in an F

The F shape is what people fall back on when text gives them no signposts. It is a symptom to prevent, not a layout to follow.

- Why: Eyetracking heatmaps from 2006 were memorable pictures, and a finding about poor text turned into a template.
- Should: Add a descriptive heading about every 2-4 paragraphs and put the informative words first.
- Avoid: Placing key content by an F or Z overlay.
- Check: For text over 300 words: at least one h2/h3 per 300 words, no paragraph over about 100 words, headings in order with no skipped level. Read the headings alone: they must summarise the page. The word limits are conventions.
- But: The observation is real and was repeated by the same firm, but the full data are not public. It concerns text-heavy pages in left-to-right scripts, and it mirrors in right-to-left ones. It says nothing about dashboards or forms.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/), [Nielsen Norman Group](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), [Nielsen Norman Group](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)

## Myth: the golden ratio makes layouts beautiful

A century of studies on simple rectangles gives a weak and fragile preference at best. Nothing there shows that a 1.618 layout or type scale helps users.

- Why: It offers a number with a long history, which is attractive when a choice is otherwise a matter of judgement.
- Consider: Size columns from their content: line length for text, column widths for data.
- Avoid: Justifying a layout or type scale by the golden ratio.
- Check: No test for the ratio. Check outcomes instead: measure 45-75 characters for Latin text (40 or fewer for Japanese), no clipped content, no horizontal scroll at 320px. Flag comments or docs that claim the ratio improves usability.
- But: Do not overcorrect: Green did not call the effect false and criticised researchers who dismissed it. The gap is the jump from preferring a rectangle to usable web layouts, for which no study was found. Using 1.618 is harmless if the result works.
- Sources: [Christopher D. Green / Perception 24](https://www.yorku.ca/christo/papers/Green.golden.Perception-1995.pdf)

## Unproven: the 60-30-10 colour rule

A decorating rule of thumb: 60% dominant, 30% secondary, 10% accent. It is a fair reminder to use the accent sparingly, but the numbers have no evidence behind them.

- Why: Exact percentages are easy to teach, and they get repeated from one design blog to the next.
- Consider: Keep most of the interface neutral and spend the accent on actions and states that need attention.
- Avoid: Adding coloured areas to reach a percentage.
- Check: Do not test the percentages. Check that saturated colour (OKLCH chroma > 0.1) appears only on interactive, status, brand or data elements, and that the primary action is the only filled accent in its section.
- But: No controlled study and no primary origin were found; sites disagree on whether it dates from the 1950s or much earlier. A typical application is far more than 60% neutral, and that is fine.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/color-enhance-design/)

## Overstated: 45-75 characters per line

The range is a good default from print typography. Screen studies do not agree on one best length, and longer lines have sometimes been read faster.

- Why: Short lines break up each fixation span, and long lines make the jump back to the next line harder. The balance depends on size, spacing and script.
- Should: Set max-width around 60-70ch on Latin prose and treat 45-80 as acceptable.
- Avoid: Unlimited text width, or applying ch limits to Japanese or tables.
- Check: For Latin paragraphs of 3+ lines at 1280px, count characters per line with Range.getClientRects(): median <= 80. At 320px do not enforce a minimum. Note that 1ch is the width of '0', so 65ch holds more than 65 average letters.
- But: Keep the default and drop the certainty. WCAG 1.4.8 (AAA) allows up to 80 characters. The numbers do not apply to Japanese, where about 40 is the ceiling, nor to tables, code or navigation.
- Sources: [The Elements of Typographic Style Applied to the Web](http://webtypography.net/2.1.2), [A. Dawn Shaikh / Usability News (RUX archive)](https://researchinuserexperience.wordpress.com/2005/07/), [Mary C. Dyson / Behaviour & Information Technology](http://www.eldritch.org/erskin/temp/layout_on_screen.pdf)

## Misquoted: the Doherty threshold is 400 ms

The 1982 IBM paper argues for sub-second response in general. Its text does not state a 400 ms threshold.

- Why: Summaries turned a curve into one number. A named law with a number is easier to cite than a table.
- Consider: Set latency budgets from your own measurements, and give feedback within 100 ms even when the result takes longer.
- Avoid: Writing '400 ms (Doherty)' as a requirement.
- Check: Measure input-to-next-paint and time to result for the top 5 actions and report the values. Flag docs that cite 400 ms as a finding of the 1982 paper.
- But: Checked by searching a republished transcription and the OCR text of a scan held by the Computer History Museum: '400' appears only as a chart axis value and a user count. The study is IBM's own, on 1980s terminal work, and IBM sold the faster machines. Fast is still good; use the 0.1, 1 and 10 second guides.
- Sources: [Laws of UX](https://lawsofux.com/doherty-threshold/), [Doherty & Thadani, IBM / Jim Elliott](https://jlelliotton.blogspot.com/p/the-economic-value-of-rapid-response.html)

## Myth: everything within three clicks

Tests found no point at which people give up after three clicks. What matters is whether each step clearly leads closer to the goal.

- Why: Clicks are easy to count. Complaints about them usually come from people who could not find what they wanted.
- Should: Judge navigation by task success and label clarity; shorten only the paths people repeat.
- Avoid: Flattening the structure into a huge menu to meet a click count.
- Check: For each top task record the path. At every step the chosen link text must share a meaningful word with the goal, or a tester or agent must pick it first time without backtracking. Count back-button uses, not clicks. Do not fail a page on depth.
- But: The UIE result is one 2003 study, published as an article and not peer reviewed. It does not say steps are free: for actions repeated all day, removing a step is worth doing.
- Sources: [Joshua Porter / UIE](https://articles.centercentre.com/three_click_rule/), [Nielsen Norman Group](https://www.nngroup.com/articles/3-click-rule/)
