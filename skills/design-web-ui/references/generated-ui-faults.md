<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Faults common in generated UI

What goes wrong when a model designs, and how to detect each one.

## Different models produce similar pages

Two 2026 studies measured the sameness of generated UI. Designs from different models are closer to each other than to human ones, and one model changes little between product domains.

- Why: Anthropic's explanation is that sampling favours the safe, common choices in web training data.
- Should: Derive palette, type and layout from the product's subject, and test the plan against a second, different brief.
- Avoid: Assuming a different model or a colour change is enough to look distinct.
- Check: Generate plans for two unrelated briefs; fail if font pair, background and hero layout all match.
- But: The cause is an explanation, not something these studies tested. Human designers in the creativity benchmark could use public inspiration galleries, and models ran at default sampling settings.
- Sources: [arXiv](https://arxiv.org/abs/2610.11539), [arXiv](https://arxiv.org/abs/2607.22928), [Anthropic](https://www.claude.com/blog/improving-frontend-design-through-skills)

## Compact skills and short rule lists work better

SkillsBench found that focused skills helped most and exhaustive ones barely helped. Separate instruction-density tests show compliance falling as rules accumulate.

- Why: Extra text competes for attention and can bring in rules that do not apply.
- Should: Load only the few rules relevant to the current task, most important first; move mechanical rules into the script.
- Avoid: Loading the full rule database into context.
- Check: At most 3 reference files loaded per task; under about 20 rules active at once (our target, extrapolated from these studies).
- But: None of these tests measured visual design. The 'comprehensive' group in SkillsBench had only 5 tasks, and the 80-rule result counts a single miss as failure.
- Sources: [arXiv](https://arxiv.org/abs/2602.12670), [arXiv](https://arxiv.org/html/2602.12670v4), [arXiv](https://arxiv.org/abs/2607.19257), [arXiv](https://arxiv.org/abs/2507.11538)

## Skills may never be invoked

Vercel's framework-documentation tests found the skill unused in 56% of cases. Naming it in AGENTS.md raised use to over 95%. A separate study found repository context files cost more without generally improving success.

- Why: Skill activation is a model decision, whereas always-loaded files need no decision.
- Should: Give users a one-line AGENTS.md trigger and an explicit command, and measure how often the skill activates.
- Avoid: Assuming that installing the skill means it is used.
- Check: Run at least 20 UI prompts per host and report the share in which SKILL.md was read (sample size is our choice).
- But: Vercel tested new Next.js APIs in January 2026, not design, and it is a vendor test. Hosts have changed since then.
- Sources: [Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), [arXiv](https://arxiv.org/abs/2602.11988)

## Rendered feedback helps, with limits

A visual critic improved WebDev Arena tasks, most of it in the first round. Naive repeated repair can break parts that were right, so feedback should be narrow and the best version kept.

- Why: Layout, contrast and overflow are visible only after rendering, and agents overrate their own work.
- Should: Render at a phone and a desktop width, run the audit, fix one prioritised issue at a time, and keep the best version.
- Avoid: Open-ended 'make it better' loops or trusting the builder's own verdict.
- Check: 1-3 rounds; each stores a screenshot and audit count; revert if the count rises.
- But: 17.8% is the weakest model's best-of-cycles score, judged by a vision model. The mean after cycle 3 rose 8.7% for that model and 6.1% for Sonnet 4.5, with token use up to about 20 times higher. RubSE concerns reproducing a target screenshot.
- Sources: [arXiv](https://arxiv.org/abs/2604.05839), [arXiv](https://arxiv.org/html/2604.05839), [arXiv](https://arxiv.org/html/2608.24138), [Anthropic](https://www.anthropic.com/engineering/harness-design-long-running-apps), [arXiv](https://arxiv.org/html/2609.34854)

## What design benchmarks show

Models judge overall quality moderately well but are poor at naming the exact fault. Arena rankings show relative preference and do not establish good absolute quality.

- Why: Holistic preference is an easier task than locating a violated principle.
- Should: Give the reviewer a rubric and measured facts, and have a person decide final taste questions.
- Avoid: Asking a model 'is this good design?' and using the answer as a gate.
- Check: Model findings must name rule id, element and measurement; findings without all three are advisory.
- But: We could not open the WebDev Arena leaderboard (HTTP 403), so no current ranking is given. FigmaEval covers Figma files, not web code.
- Sources: [arXiv](https://arxiv.org/abs/2609.34854), [arXiv](https://arxiv.org/html/2609.34854), [Design Arena](https://www.designarena.ai/methodology), [arXiv](https://arxiv.org/abs/2611.32321)

## Side-by-side tests of design skills

Public comparisons are small, vendor-run and inconsistent. In one, most score differences came from pages capped by a single critical finding.

- Why: With few runs, one accessibility failure moves an average more than the skill does.
- Should: Publish with/without-skill results for your own repo, including failures and all raw pages.
- Avoid: Claiming a skill improves design from chosen before/after pictures.
- Check: At least 5 briefs x 3 runs per condition, blind pairwise votes plus audit counts, raw HTML published (counts are our proposal).
- But: Rams sells a design reviewer, and scripts were disabled, which disadvantages skills that depend on them. We found no peer-reviewed comparison of these products.
- Sources: [Rams](https://www.rams.ai/guides/claude-design-skills)

## Low-contrast text

The most common measured fault. All 90 agent-built sites in one study failed minimum contrast. A contrast skill cut violations by about two thirds but did not remove them.

- Why: Agents choose colours in code without computing the rendered ratio.
- Must: Compute contrast from rendered colours and meet 4.5:1 for normal text and 3:1 for large text.
- Avoid: Light grey body text, or grey text on a coloured panel, chosen by eye.
- Check: axe-core color-contrast on every state and both themes: 0 violations; then re-run functional tests.
- But: This is not unique to AI. The general skill lowered functional score by 19 points, so re-run functional tests after design fixes. Automated tools can misread text over images and gradients (known limit, not sourced here).
- Sources: [arXiv](https://arxiv.org/html/2611.29822), [arXiv](https://arxiv.org/abs/2611.29822), [W3C](https://www.w3.org/TR/WCAG22/), [WebAIM](https://webaim.org/projects/million/)

## The default AI look, first and second wave

First came Inter, purple gradients and uniform cards. Current defaults also include cream pages with serif headlines, labels above every heading and hard-shadow sticker styles, so a ban on purple is out of date.

- Why: When one default is banned, the model moves to the next most likely one (our reading of the sources).
- Consider: Treat a cluster of defaults as a prompt to justify or change the choice.
- Avoid: Banning single colours or fonts forever.
- Check: Count co-occurring tells from computed styles (gradient text, hue 240-290 gradient, cream background + serif h1, label above >50% of headings, identical radius and shadow on all cards); warn at 3 or more (threshold is ours).
- But: These are signs, not errors; any of them can suit a brief. The Tailwind origin story is a joke post, not a tested cause. The list ages quickly, so date each entry.
- Sources: [Anthropic](https://www.claude.com/blog/improving-frontend-design-through-skills), [Impeccable](https://impeccable.style/slop), [Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), [Tanner Hodges](https://tannerhodges.com/blog/purple-buttons/)

## Responsive code that still breaks

Almost all generated pages contain responsive constructs, yet 68% had a cross-environment fault against 40% for human-written pages. Missing viewport meta and missing wrapping were the main causes.

- Why: The model knows the vocabulary but does not check the result at each width.
- Must: Render at several widths and test for overflow and wrapping.
- Avoid: Taking the presence of flex, grid or media queries as proof.
- Check: meta viewport has width=device-width; at 320, 390, 768 and 1280 px, document.scrollingElement.scrollWidth <= clientWidth + 1.
- But: The pages were generated from UI images, so rates may differ for text-prompted apps built in a framework that adds the viewport tag.
- Sources: [arXiv](https://arxiv.org/html/2608.12518)

## Icon buttons without a name

In deployed Lovable apps, unnamed buttons were twice as common as in older hand-built React apps, mostly icon-only. Overall, however, the AI-built apps had fewer violations.

- Why: The icon looks complete on screen, so the missing text is not visible to the builder.
- Must: Give every icon-only control an accessible name.
- Avoid: Relying on the icon or a hover tooltip alone.
- Check: axe-core button-name and link-name: 0 violations.
- But: This is a preprint, one platform, home pages only. It contradicts the simple claim that AI-built sites are always less accessible.
- Sources: [Research Square](https://www.researchsquare.com/article/rs-11284210/v1), [Vercel](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md)

## Weak hierarchy, grouping and spacing

NN/g found that even detailed prompts gave weak hierarchy, poor grouping, overused colour and inconsistent margins. Specific prompts and a supplied design frame improved results.

- Why: Code is generated piece by piece, while hierarchy is a relation across the whole screen (view of a rule-set author).
- Should: Make space inside a group smaller than space between groups, and keep type sizes clearly distinct.
- Avoid: The same gap everywhere, or headings close to body size.
- Check: Label-to-own-field gap < gap to previous group; off-scale margin values listed; h1/body font-size ratio reported; one primary button per view flagged for review if exceeded.
- But: NN/g reviewed outputs qualitatively and gives no failure rates. Scripts can detect uneven spacing or equal sizes, but not whether the right thing is emphasised.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/ai-prototyping/), [edisonmbli](https://github.com/edisonmbli/refactoring-ui-skill/blob/HEAD/README.en.md)

## Design claims that are not in the page

Across 120 interfaces, over a quarter of stated design rationales were not implemented, rising to 34% for functional requirements. An agent's summary is not evidence.

- Why: The explanation and the code are both generated text, and nothing forces them to agree.
- Should: Turn each design claim into a check on the rendered page, and test empty, loading and error states.
- Avoid: Accepting the agent's closing summary as proof.
- Check: Every claim maps to a selector, computed style or scripted interaction; force empty, delayed and failed responses and screenshot each.
- But: The benchmark allowed only HTML, CSS and JavaScript, which may lower functional scores. We found no study that measures how often empty, loading and error states are missing.
- Sources: [arXiv](https://arxiv.org/abs/2607.22928), [arXiv](https://arxiv.org/html/2607.22928), [arXiv](https://arxiv.org/html/2604.05839)
