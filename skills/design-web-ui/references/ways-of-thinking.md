<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Ways of thinking about a design

Each one asks its own question of a screen. Use one or two when a design feels arbitrary, or to argue with a first draft.

## Bauhaus: learn the material, then make parts that repeat (think-bauhaus)

Study materials, form and colour by making things, then use that knowledge to design useful objects. In its later years the school aimed at models that industry could produce.

- Ask: What is this made of, and could it be made well many times?
- Brief: Build this screen from a small set of reusable parts made from native HTML elements. Give each part one job, use the same part wherever that job appears, and remove decoration that has no job.
- Do: Learn what the browser gives you, then define a small set of parts and build the whole screen from them.
- Avoid: Using primary-coloured circles and triangles as decoration and calling it Bauhaus.
- Check: List every button, badge and panel on the screen. Each must be drawn from one shared set of parts, and each part must have a written job. Count parts used once: expect 0 or a reason.
- But: It is often reduced to red, blue and yellow shapes. The aims changed between 1919 and 1933: craft first, then industry, then social need under Hannes Meyer. Copying the look skips what was taught. Turning this into web components is our reading, not a Bauhaus rule.
- Sources: [Bauhaus-Archiv Berlin](https://www.bauhaus.de/en/discover/article/14-years-of-bauhaus/), [Getty Research Institute](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/history/principles_curriculum/)

## New Typography and Swiss style: order the page with type (think-swiss-typography)

The content decides the layout. Size, weight, empty space and a grid show what matters, without ornament.

- Ask: Does the layout follow the order in which people need to read?
- Brief: Lay this screen out from its reading order. Use one type family, at most three sizes, left-aligned text on one shared grid, and white space in place of boxes and ornament.
- Do: Order the content first, then show that order with size, weight, position and one shared grid.
- Avoid: Centring everything, or adding boxes and icons where type and space already show the structure.
- Check: Collect the left edges of all text blocks: expect 4 or fewer distinct x positions at desktop width. Count distinct font sizes: expect 3 or fewer on this screen. Both numbers are working limits, not findings.
- But: Swiss style grew after the New Typography and is not the same movement; they are joined here because both let the structure of the text decide. "Objective" design is still a choice made by someone. A grid does not make a page clear by itself.
- Sources: [Jan Tschichold / course copy at City Tech, CUNY](https://openlab.citytech.cuny.edu/langecomd3504fa2019/files/2018/10/Tschichold_NewTypo.pdf), [Eye magazine no. 19](https://www.eyemagazine.com/feature/article/reputations-josef-muller-brockmann)

## Dieter Rams: as little design as possible (think-rams)

Good design makes a product useful and understandable, stays in the background, is honest and lasts. It keeps the essential and drops the rest.

- Ask: What can go without making the task harder?
- Brief: Remove every element that serves no user task. Keep the remaining controls visible and labelled. Use one accent, only where something needs attention.
- Do: Remove what serves no task, and keep every remaining control visible and named.
- Avoid: Hiding functions in menus or unlabelled icons to make the screen look simpler.
- Check: For each visible element, write the task it serves. Remove it in a copy and try the three commonest tasks. If none gets harder, it should go.
- But: There is no single original wording. The list grew over years, and English versions differ. It was written for physical products. "Less" is often used to excuse hidden functions, which breaks his own principle that a product should be understandable.
- Sources: [rams foundation](https://rams-foundation.org/foundation/design-comprehension/theses/), [docomomo Journal 46](https://docomomojournal.com/index.php/journal/article/download/134/348/353)

## Tufte: spend the ink on the data (think-data-ink)

Give most of a graphic to the data and erase marks that add no information. Small, dense graphics can sit beside words and numbers.

- Ask: Which marks carry data, and which are only there to look like a chart?
- Brief: In every chart and table, remove marks that carry no data. Label values directly, align numbers for comparison, and use small inline charts next to the figure they explain. Keep a stated scale or baseline.
- Do: Remove chart marks that carry no data, label values directly, and place small graphics next to the numbers they explain.
- Avoid: Adding 3D, gradients, a legend for one series, or a large chart that shows only a few values.
- Check: In the chart, list each mark that is not data: frame, grid line, fill, legend, shadow. For each, state what a reader loses without it. Every number shown must match the data and the axis baseline must be stated.
- But: This is expert judgement, not a tested law. The CHI 2010 study was small and compared chart illustrations by one designer, so it does not prove decoration is good either. Remove so many marks that scale is lost and the chart stops being readable.
- Sources: [Edward Tufte](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/), [Bateman et al., CHI 2010](https://sites.stat.columbia.edu/gelman/communication/Bateman2010.pdf)

## Sutnar: guide the eye through information (think-information-design)

Turn large amounts of information into parts that can be found quickly. Signs, contrast, size and position lead the reader from overview to detail.

- Ask: Can someone find one fact here without reading the rest?
- Brief: Give this screen three levels: a short overview, named groups, and details. Repeat the same mark in the overview and in the group it leads to, and make any single fact findable without reading the rest.
- Do: Give the screen clear levels, overview, group and detail, and mark each level the same way everywhere.
- Avoid: A flat list in which every field has the same weight.
- Check: Ask someone for one fact, such as the total of the third order. They should find it without reading more than one row and one column. In code, each level (section, group, field) has its own consistent heading or mark.
- But: He is widely credited with the parentheses around US area codes. The Getty dates that work for Bell to 1964, and Eye notes that Bell never credited him, so the credit rests on later accounts. His use of italics for body text was hard to follow at first.
- Sources: [Getty Research Institute](https://www.getty.edu/research/collections/static/pdf/Sutnar.Combined.pdf), [Steven Heller, Eye magazine no. 13](https://www.eyemagazine.com/feature/article/sutnar)

## Mingei: ordinary things that work every day (think-mingei)

Things made for daily use, in quantity, at a low price, by makers who do not sign them, can have a healthy beauty. The beauty comes with the use.

- Ask: Would this still be good to use on the thousandth day?
- Brief: Design this screen as an everyday tool. Use native controls, system fonts and generous hit areas, remember the last values entered, and remove anything meant to impress on first sight.
- Do: Use standard, sturdy parts and spend the effort on the task that is repeated every day.
- Avoid: Showpiece widgets, and rough paper textures used as a sign of craft.
- Check: Count custom widgets that replace a native element (select, date, checkbox, dialog): expect 0 without a written reason. Do the daily task ten times in a row and note what becomes tiresome.
- But: Yanagi wrote about handmade objects, so applying this to software is an analogy made here. The makers were unnamed, but the choice of what counted as beautiful was made by known collectors. The nine qualities listed are a summary by the association.
- Sources: [日本民藝館](https://mingeikan.or.jp/about/history/), [日本民藝協会](https://www.nihon-mingeikyoukai.jp/about/purpose/), [中村将大](https://note.com/room831/n/n3ec85979d36a)

## Hara Kenya: leave room for the user (think-emptiness)

Simple design removes what is unnecessary for a purpose. Empty design leaves the meaning and the use open, so that different people can fill it in their own way.

- Ask: What have we decided that the user could decide?
- Brief: Keep the structure of this screen neutral and let the user complete it: free notes, their own column order and sorting, optional panels. Remember their choices. Every empty area must show in text what can be done there.
- Do: Keep the frame plain and let people add their own notes, order and grouping.
- Avoid: Treating emptiness as a look: large blank areas with faint grey text and no cue to act.
- Check: List each choice the screen makes for the user: default sort, visible columns, chart period, wording of labels. For each, check that the user can change it or that there is a stated reason. No empty area may be left without a visible way to act.
- But: Hara's history, which traces this to fifteenth-century Kyoto, is his own account and not a settled one. It is not proof that Japanese people prefer blank screens. A blank screen with no cue is simply hard to use. The start year here is approximate and marks his book Designing Design.
- Sources: [WASEDA LINKS](https://wasedalinks.com/interview/345/)

## Postmodern and anti-grid: question the rule (think-postmodern)

Clarity and neutrality are choices, not laws. Layers, quotation, ornament and broken grids can carry meaning too.

- Ask: Which rule here do we follow only out of habit?
- Brief: Choose one convention this screen follows only out of habit and break it once, in the header or an empty area, to express what is particular about this product. Keep the working parts aligned, readable and operable by keyboard.
- Do: Break one rule on purpose, in one place, and be able to say what it expresses.
- Avoid: Breaking alignment, contrast and reading order everywhere at once.
- Check: Name the one rule that is broken and the reason. Then run the normal checks: text contrast at least 4.5:1, focus order follows reading order, no text is covered at 320px and at 200% zoom.
- But: Heller's 1993 essay asks whether much of this was only a stylish conceit. The movement was mostly posters, magazines and furniture, not tools used all day. On a work screen it suits one moment, not the table.
- Sources: [Victoria and Albert Museum](https://www.vam.ac.uk/articles/what-is-postmodernism), [Eye magazine no. 4](https://www.eyemagazine.com/feature/article/reputations-wolfgang-weingart)

## Human-centred design: start from people, task and place (think-human-centred)

Base decisions on a real understanding of users, their tasks and their surroundings. Involve them, test with them, and repeat.

- Ask: Who uses this, to do what, and where are they standing?
- Brief: Before designing, state who uses this screen, what task they are doing and in what surroundings, and mark which of these are assumptions. Put that task first, move other people's tasks elsewhere, and list what to test with real users.
- Do: Observe the real task and place first, write down what you saw, and test the screen with the same people.
- Avoid: Designing for "the user" without having watched anyone do the task.
- Check: Write one sentence each for user, task and place of use, with the date and source of the observation. Test with real users before release and record what changed because of it.
- But: ISO 9241-210 describes a process; it does not say what a good screen looks like. ISO's own page could not be opened, so the principles are cited through NIST, which quotes the 2010 edition and labels the list "ISO 9241-110". The current edition is from 2019. Listening to users is not the same as adding every request.
- Sources: [NIST](https://www.nist.gov/itl/iad/human-centered-technologies/human-factors-human-centered-design), [Don Norman](https://jnd.org/human-centered-design-considered-harmful/)

## Norman: what can I do, and what just happened? (think-gulfs)

People must bridge two gaps: working out how to act, and working out what state things are in. Visible cues bridge the first and feedback bridges the second.

- Ask: Can people see what to do, and see that it worked?
- Brief: For every action on this screen, add a visible cue that it can be done and a visible, worded result after it is done. Show the current state and when it last changed. Do not rely on hover or colour alone.
- Do: Show how to act before the action, and show the new state in words after it.
- Avoid: Actions that appear only on hover, and changes that happen without any visible result.
- Check: For each action: name the visible cue before it, and the visible result after it. Both must exist in text or shape, not only on hover. After changing a state, a person looking away and back must be able to say what happened.
- But: "Affordance" is the word most often misused. An affordance is what a person can do with a thing, whether or not it shows. The cue you draw is a signifier. "Add an affordance to the button" usually means "add a signifier".
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/), [Don Norman](https://jnd.org/affordances-and-design/), [Don Norman](https://jnd.org/signifiers-not-affordances/)

## Design thinking: compare several answers, then choose (think-diverge-converge)

Open up before you narrow down, twice: first on what the problem is, then on how to solve it. Make several rough versions, get critique, choose, and repeat.

- Ask: Is this the right problem, and what are two other answers?
- Brief: Before refining anything, restate the problem in one sentence and produce three versions of this screen that differ in structure. Use the same real content in each, note one strength and one weakness, recommend one, and say how to test it.
- Do: Make at least three structurally different versions before refining, and judge them against a written goal.
- Avoid: Polishing the first idea, or holding a workshop whose result nobody will build.
- Check: Show at least three versions that differ in structure, not colour. Each has a written idea and a stated weakness. Record which was chosen, by what evidence, and when the shipped screen will be reviewed.
- But: The evidence is uneven. The parallel prototyping study tested web advertisements made by novices, not whole products. Critics say workshops stop before implementation and put the designer above the people served. The Design Council itself quotes the view that the diamond is "not an instruction manual".
- Sources: [IDEO](https://designthinking.ideo.com/), [Design Council](https://www.designcouncil.org.uk/resources/the-double-diamond/), [Dow et al., ACM TOCHI 17(4)](https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010.pdf), [MIT Technology Review](https://www.technologyreview.com/2023/02/09/1067821/design-thinking-retrospective-what-went-wrong/)

## Personas and jobs: design for a goal (think-goals-and-jobs)

Features follow from a goal. One way describes a specific person and what they want; the other describes the situation and the progress wanted, whoever the person is.

- Ask: What is the person trying to get done, and why now?
- Brief: State the main job of this screen as "When..., I want to..., so I can...". Name the screen after that job, order the content by it, and move out everything that does not serve it. Mark guesses as guesses.
- Do: Write the situation, action and result in one sentence, and keep only what serves it.
- Avoid: Personas filled with age, hobbies and a stock photo but no goal and no source.
- Check: Write: "When [situation], I want to [act], so I can [result]." Every main element must serve that sentence. Mark each persona fact with its source: interview, data or guess.
- But: Personas made in a meeting from guesses only give opinions a face. Jobs to be done has several schools and rests mostly on cases told by its authors; we found no controlled comparison with other methods. The two can be used together.
- Sources: [Hugh Dubberly](https://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html), [Christensen Institute](https://www.christenseninstitute.org/theory/jobs-to-be-done/), [Alan Klement, Intercom](https://www.intercom.com/blog/using-job-stories-design-features-ui-ux), [Chapman & Milham, HFES 2006](https://cnchapman.wordpress.com/wp-content/uploads/2007/03/chapman-milham-personas-hfes2006-0139-0330.pdf)

## Participatory design: decide with the people who use it (think-participatory)

People whose work will change have a right to shape the change. They share the decisions, and do not only answer questions.

- Ask: Who has to live with this screen, and what did they decide?
- Brief: List the decisions on this screen that affect the people who work with it: names, order, what is measured about them. Leave those open as questions for them, use their own words for labels, and add a way to report that something is wrong.
- Do: Give the people who will use the screen a real decision, and show them what became of it.
- Avoid: Asking for opinions after the design is fixed, or recording staff activity without their agreement.
- Check: Name one decision that users made and that the team would have made differently. If there is none, it was consultation, not participation. Record who was paid for their time.
- But: It is often reduced to a sticky-note session. The early projects were about power, not only method. Even the well-known Utopia project failed to bring a working product to market. The people in the room may not speak for those outside it.
- Sources: [Bødker & Kyng, ACM TOCHI 25(1)](https://csethics.nd.edu/assets/503108/bodker_kyng_2018_participatory_design_that_matters.pdf)

## Object-oriented UI: things first, actions second (think-object-oriented-ui)

Build the interface around the things people think about, such as orders, customers and beans. People choose a thing, then what to do with it.

- Ask: What are the things here, and can I touch them directly?
- Brief: List the nouns users care about in this app and make them the navigation. Show a list and a detail view for each, link related objects to each other, and place actions on the object they affect. Use step-by-step screens only for fixed procedures.
- Do: Name screens after things, show the things first, and attach actions to them.
- Avoid: A menu of verbs that asks what to do before showing anything to do it to.
- Check: List the main navigation labels: they should be nouns the user uses (Orders, Customers, Beans). From any object, its related objects are one click away. Count screens named after a verb: each needs a reason.
- But: Ueno calls the change close to a silver bullet, which is his opinion. Some work really is a fixed procedure, such as a payment or an application form, and a step-by-step screen suits it. Drawing database tables as screens is not the same as finding the user's objects.
- Sources: [上野学、ソシオメディア](https://www.sociomedia.co.jp/7279), [Apple Computer](https://andymatuschak.org/files/papers/Apple%20Human%20Interface%20Guidelines%201987.pdf), [Sophia V. Prater, A List Apart](https://alistapart.com/article/object-oriented-ux/)

## Inclusive design: ask who is shut out (think-inclusive)

People differ in ability, language, age and situation. Universal design seeks one design that works for as many as possible; inclusive design adds that people may need different ways to do the same thing.

- Ask: Who cannot use this screen today?
- Brief: Meet WCAG 2.2 AA. Make every task on this screen possible by keyboard, touch and screen reader, at 320px width and 200% zoom. Pair colour with text and shape, give drag actions a button alternative, and list who may still be shut out.
- Do: Offer more than one way to perceive and operate everything, inside the same screen.
- Avoid: A separate accessible version, or an overlay added after the design is finished.
- Check: Complete "find the late order and mark it roasted" four ways: keyboard only, screen reader, 200% zoom at 320px wide, and with one hand. Then run WCAG 2.2 AA checks. Any way that fails is a defect.
- But: No single design fits everyone, and the two terms are often used as if they meant the same. Passing an automated check does not show that people can use the screen. "Solving for one helps everyone" is a useful motive, but it is not always true.
- Sources: [Centre for Excellence in Universal Design](https://universaldesign.ie/about-universal-design/the-7-principles), [Inclusive Design Research Centre, OCAD University](https://idrc.ocadu.ca/about/philosophy/), [Microsoft](https://inclusive.microsoft.design/)

## Calm technology: inform without interrupting (think-calm-technology)

Technology should inform without demanding focus. Most information can stay at the edge of attention and come to the centre when it is needed.

- Ask: Does this need my attention now, or can it wait at the edge?
- Brief: List every notification, badge and moving element on this screen. Keep an interruption only if someone must act within minutes. Show the rest as still, worded status at the edge, and never move content while it is being read.
- Do: Rank messages by how soon someone must act, and give only the urgent ones the centre.
- Avoid: Toasts for things that need no action, and rows that move while someone is reading them.
- Check: List every interruption: toast, badge, sound, modal, animation. For each, answer: must someone act within minutes? If not, it may not move, make a sound or cover content. Count modal interruptions in a normal hour: expect 0.
- But: Calm is not the same as quiet: hiding a fault is not calm, and a late order still needs an alarm. The alert study used self-reports about phones, not work screens.
- Sources: [Mark Weiser and John Seely Brown, Xerox PARC](https://calmtech.com/papers/coming-age-calm-technology), [Kushlev et al., CHI 2016](https://interruptions.net/literature/Kushlev-CHI16.pdf)

## Progressive enhancement: make the core work first (think-progressive-enhancement)

Find the core task, make it work with plain HTML, then add style and script as improvements. When a layer fails, the layer below still works.

- Ask: What still works when something fails?
- Brief: Make the core task of this screen work with server-rendered HTML, real links and real forms. Add CSS, then script, as layers that can each fail without losing content or typed input. Test with scripts blocked.
- Do: Name the core task, build it with HTML and a server response, then add each improvement so that it can fail safely.
- Avoid: A blank page while scripts load, and buttons that do nothing until a framework has started.
- Check: Block all scripts and load the page: the seven orders are readable and "New order" can be sent. Then block CSS: the order of content still makes sense. Then go offline after loading: typed text is not lost.
- But: It is often misread as "everything must work without JavaScript". Some products, such as a drawing tool, have a core that needs script. The GOV.UK figure of about 1 in 93 is from 2013 and one site; it should not be used as a current rate.
- Sources: [Steven Champeon and Nick Finck, SXSW](https://hesketh.com/publications/inclusive_web_design_for_the_future/), [Jeremy Keith](https://resilientwebdesign.com/chapter5/), [GOV.UK Service Manual](https://www.gov.uk/service-manual/technology/using-progressive-enhancement), [Government Digital Service](https://gds.blog.gov.uk/2013/10/21/how-many-people-are-missing-out-on-javascript-enhancement/)

## Honest design: no tricks (think-honest-design)

An interface shapes decisions. It should help people make the choice they would make with full information, even when that earns less.

- Ask: Would people still choose this if they fully understood it?
- Brief: Check this screen for false urgency, shaming, preselected options, hidden costs, distorted charts and hard cancellation, and remove them. Give accept and decline equal weight, show the full cost first, and make stopping take no more steps than starting.
- Do: State cost and consequence before the choice, and make refusing as easy as accepting.
- Avoid: False urgency, shaming words on the decline button, preselected extras and hidden ways to cancel.
- Check: Count the steps to start and to stop: stopping takes no more. Accept and decline have equal size and contrast. Every claim of scarcity or time comes from real data. No option is preselected against the user.
- But: Not every persuasive design is a trick, and the border is debated. Article 25 covers online platforms, not every website, and other laws cover other cases. This is design guidance, not legal advice.
- Sources: [Luguri & Strahilevitz, University of Chicago](https://chicagounbound.uchicago.edu/public_law_and_legal_theory/782/), [eu-digital-services-act.com](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_25.html), [Deceptive Patterns Initiative](https://deceptive.design/types/)

## Content first: words and structure before looks (think-content-first)

Collect the real words and data, name them, group them and put them in order. Only then choose a layout.

- Ask: If this were only text, would it make sense?
- Brief: First write this screen as plain text in reading order, using real data and the words users use, including a very long value, an empty value and an error. Agree on names and groups, then design the layout around that text.
- Do: Write the screen as plain text with real data first, then design the layout around it.
- Avoid: Lorem ipsum, identical short names, and layouts that need the text to fit them.
- Check: Read the page as plain text, top to bottom: it must make sense and answer the first question first. Fill it with the longest real name, a zero, a missing value and 200 rows. No placeholder text remains.
- But: You rarely have the final content on day one, and layout can show you what content is missing. Work with real samples and go back and forth. "Content first" does not mean the text can never be edited.
- Sources: [Jeffrey Zeldman](https://zeldman.com/2008/05/06/content-precedes-design/), [Information Architecture Institute](https://www.iainstitute.org/what-is-ia), [Nielsen Norman Group](https://www.nngroup.com/articles/ia-vs-navigation/)

## Think in systems: decide once, reuse everywhere (think-systems)

A screen is one arrangement of shared decisions: names, tokens, components and rules for using them. Improve the decision and every screen improves.

- Ask: Is this a one-off, or a decision we will need again?
- Brief: Treat this screen as one use of a system. Extract repeated values into named tokens and repeated parts into components with all their states: loading, empty, error, focus, disabled. Reuse existing parts before adding new ones, and explain any one-off.
- Do: When a decision appears a second time, name it, give it one source and define its states.
- Avoid: A large component library built before any screen, and one-off values copied between files.
- Check: Search the code for raw colour, size and radius values outside the token file: expect 0. For each component, list its states (default, hover, focus, disabled, loading, empty, error). A decision that appears in two places must have one source.
- But: A small product does not need a large system, and a library nobody maintains becomes another source of difference. Build it from parts you already use twice. The atoms and molecules are a metaphor, not required folder names.
- Sources: [Brad Frost](https://atomicdesign.bradfrost.com/chapter-1/), [Brad Frost](https://atomicdesign.bradfrost.com/chapter-2/), [Ben Callahan, A List Apart](https://alistapart.com/article/selling-design-systems/)
