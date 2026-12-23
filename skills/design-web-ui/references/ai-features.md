<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# AI features in an interface

Chat or embedded, streaming, sources, approval and uncertainty.

## AI: chat box or built into the screen

AI can sit in an open chat box, or behind a button or option in the place where the work happens.

- Why: Build AI into the screen when the task is known: summarise this, fill these fields, fix this query. Use chat when questions are open and follow-ups are likely. Do not make chat the only route to a feature: people must guess what it can do and write a good request.
- Consider: Put known AI tasks behind a labelled control next to the content they change; add chat for open questions, with example prompts.
- Avoid: Do not ship an empty chat box as the only AI entry point.
- Check: List the AI features. Each fixed task can be done with a visible, verb-labelled button without typing a prompt. Any chat opens with at least 2 clickable example prompts and one sentence on what it can do.
- But: No study found compares the same feature as chat and as an embedded control. NN/g's evidence is qualitative and travel-focused, and it notes that broad chat could answer questions the narrow tool could not. The arXiv study compared two kinds of controls, not controls against chat.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/scope-ai-features/), [Nielsen Norman Group](https://www.nngroup.com/articles/ai-chat-not-the-answer/), [arXiv](https://arxiv.org/pdf/2412.02357)

## AI: streaming the answer

Show the answer word by word as it is produced, or wait and show it whole.

- Why: Stream long prose, so people can start reading and stop early. Do not stream short values, tables, code that will be run, or fields to be saved; show those when complete. Always offer Stop, and do not read each fragment aloud to screen readers.
- Consider: Stream prose with a visible Stop button, and announce the finished answer once.
- Avoid: Do not force scrolling to the bottom while someone reads, or stream partial values into editable fields.
- Check: During generation a Stop button is focusable and ends output within 1 s, keeping the text so far. Scroll up mid-stream: the scroll position holds. The message container has aria-busy='true' while streaming and 'false' after, or sits outside any live region until complete.
- But: No controlled study of streaming against showing the full answer at once was found; streaming is convention backed by general response-time guidance. The CHI result is a warning, not advice to slow down: people read waiting as effort. Which content not to stream is this guide's inference. Screen reader support for aria-busy varies ('MAY').
- Sources: [CHI 2026 (arXiv)](https://arxiv.org/pdf/2604.06183), [arXiv](https://arxiv.org/pdf/2404.16283), [W3C](https://www.w3.org/TR/wai-aria-1.2/)

## AI: showing sources

Links or quotes that let people check where an AI answer came from.

- Why: Use when people will act on facts, and link each claim to the exact passage. Do not show citations you have not checked against the text, or add them for decoration: people trust an answer more when it has links, even wrong ones.
- Should: Attach each source to the sentence it supports and show the quoted passage, title and date.
- Avoid: Do not list sources that do not contain the claim, or show links with no passage.
- Check: For each citation in 10 sample answers: the URL resolves (200) and the shown passage is found verbatim in the page text. Sentences without a source are marked or worded as unsourced. Citation chips are focusable links with a descriptive name, not only a number.
- But: Citations are often presented as a safety feature, but the evidence says they raise trust more surely than they raise accuracy. Checking was observed, not assigned, so doubt may have caused the checking. No good figure was found for how often people open sources in work apps.
- Sources: [arXiv (also in AAAI proceedings)](https://arxiv.org/pdf/2501.01303), [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/guideline/make-clear-why-the-system-did-what-it-did/), [CHI 2021 (arXiv)](https://arxiv.org/pdf/2006.14779)

## AI: approval and undo for agent actions

When an AI agent acts for someone, decide what needs a yes first and what can be undone later.

- Why: Ask first for actions that cannot be undone or that leave the app: pay, send, delete, publish. Let reversible steps run, with a log and undo. Do not ask before every step: people start approving without reading, and the prompt stops protecting them.
- Should: Gate irreversible and external actions with a preview of the exact effect; log everything else and make it undoable; keep Stop visible.
- Avoid: Do not ask for approval at every step, or show a prompt that says only 'Allow?'.
- Check: Run the agent on a task that ends in a send, pay, delete or publish: no such request leaves before a click, and the prompt shows target, content and count. Reversible steps appear in a log with a working undo. A Stop control is visible for the whole run and halts further requests.
- But: The usage numbers are from one vendor and one coding tool. A 93% approval rate does not prove the approvals were careless. No controlled study was found on which approval design prevents the most harm; Magentic-UI's user study had 12 people.
- Sources: [Anthropic Engineering](https://www.anthropic.com/engineering/claude-code-auto-mode), [Anthropic](https://www.anthropic.com/research/measuring-agent-autonomy), [Microsoft Research (arXiv)](https://arxiv.org/pdf/2507.22358), [Microsoft HAX Toolkit](https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/)

## AI: showing uncertainty

Telling people when an AI answer may be wrong, in words, by marking parts, or with a score.

- Why: Use a plain first-person hedge or a mark on the doubtful part when the system has a real signal that it is unsure. Do not add the same disclaimer to every answer, or show a precise percentage you have not tested. A warning works only if it separates weak answers from strong ones.
- Consider: Mark the specific uncertain part in plain words, only when a real signal supports it, and say how to check.
- Avoid: Do not use one standing disclaimer as the only warning, or unvalidated percentages.
- Check: Run 20 prompts, 10 answerable and 10 not answerable from the data. Uncertainty wording appears on most of the second set and few of the first; if it is on all or none, fail. Any percentage shown has a documented calibration test.
- But: The hedge study used one medical question task and a fictional search engine; effects may fade with daily use. Over-reliance fell but did not go away. A model's own statement of confidence is not proof that it is calibrated.
- Sources: [FAccT 2024 (arXiv)](https://arxiv.org/pdf/2405.00623), [CSCW 2021 (arXiv)](https://arxiv.org/pdf/2102.09692), [Google PAIR Guidebook](https://pair.withgoogle.com/chapter/explainability-trust/)
