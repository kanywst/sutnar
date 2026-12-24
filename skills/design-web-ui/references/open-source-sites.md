<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# How open source projects introduce themselves

What the front page of each project showed first, year by year, and why it changed. For a landing page of a tool or library.

## React: from "download" to "learn"

In 2013 the first screen was a name, one line and a button to download a file. By 2018 the download button was gone, and in 2026 the two buttons are "Learn React" and "API Reference".

- 2013: One-line pitch and a download button. One of the two equal buttons downloads version 0.3.1, and a code sample starts right below the three benefits.
- 2015: One-line pitch and a download button. The layout is the same, but the three benefits now name mechanisms such as the virtual DOM.
- 2018: One-line pitch, then a tutorial. The download button is gone; its place is taken by a tutorial link, and search sits in the header.
- 2026: Logo, one line, learn or look up. The pitch now says "web and native", and the two buttons separate learners from people who look things up.
- Why: The site became the documentation. New readers had been learning React twice, once with classes and once with Hooks, so the 2023 site was rebuilt around one course. Package managers replacing file downloads is our inference for the lost button.
- Should: Make the main button the first step a new user really takes today.
- Avoid: Keeping a download button after most people install another way.
- Check: Compare the main button with the first step in the getting-started guide; they should lead to the same place.
- But: React had company money and full-time writers. A small project cannot copy the 2023 site, but it can copy the order: say what it is, then where to start.
- Sources: [React](https://react.dev/blog/2023/03/16/introducing-react-dev), [GitHub, reactjs/react.dev](https://github.com/reactjs/react.dev/pull/5501), [Hacker News](https://news.ycombinator.com/item?id=15366522)

## Vue.js: sponsors move above the fold

The first screen began as a logo, a tagline and an install button. In 2017 it became a slogan with sponsor logos at the bottom, and by 2020 one sponsor stood right under the buttons. In 2026 that slot is empty and says so.

- 2015: Logo, tagline, install button. Nothing but the project: the tagline "MVVM Made Simple" and a button for one exact version.
- 2017: Slogan, benefits, sponsor band. The slogan "The Progressive JavaScript Framework" arrives, and sponsor logos fill the lower edge. One logo did not load in the archive.
- 2020: Slogan, video, one sponsor. One sponsor now stands between the buttons and the benefits, and the first button opens a "Why Vue.js?" video.
- 2026: Large slogan, then a vacant sponsor slot. The logo is gone, the slogan fills the width, and one of four buttons is about security updates for the older Vue 2.
- Why: Vue has no parent company. Its author went full time in 2016, and the project lives on sponsors, so the best place on the page became something to offer them.
- Should: Label sponsors as sponsors, and keep what the project is and how to start above them.
- Avoid: Showing a paid logo without a label next to the main buttons.
- Check: Every paid logo has a visible word such as Sponsor within the same block, and the main button comes before it in the DOM.
- But: A sponsor logo in the first screen can look like part of the product. Vue labels it "Special Sponsor", and that label is what makes it acceptable.
- Sources: [The ReadME Project, GitHub](https://github.com/readme/stories/evan-you), [GitHub, vuejs/v2.vuejs.org](https://github.com/vuejs/v2.vuejs.org/commit/89b9c0fec8061585ec0f78c009c2ed10cb0cdf08), [Vue.js](https://vuejs.org/sponsor/), [The Vue Point](https://blog.vuejs.org/posts/vue-3-as-the-new-default)

## Node.js: code, then logos, then downloads, then code again

The 2009 page opened with ten lines of server code. The 2012 page showed four large companies, the 2018 page was two download buttons, and the 2026 page puts a tabbed code sample back beside the download button.

- 2009: A working code sample. After the line "Evented I/O for V8 javascript", the whole pitch is a server you can copy and run.
- 2012: Pitch, download, company quotes. The code has moved below the fold; four company logos with quotes take its place.
- 2018: Two download buttons. The page detects the system and offers two versions; "Recommended For Most Users" makes the choice for you.
- 2026: Slogan, download, code sample. Code is back in the first screen, and below the download button sits a link to security support for old versions.
- Why: Each version spoke to a new reader: hackers first, then companies, then millions who only wanted the file. The volunteer team replaced the third design because it was stale and its templates were hard to extend.
- Should: Change the platform and the look in separate steps, in the repository where contributors already work.
- Avoid: Starting the new site in a separate repository that nobody visits.
- Check: The platform change ships as its own release with no visual difference in screenshots.
- But: The redesign also reset all translations, which had covered almost 20 languages. The team calls that a hard decision.
- Sources: [Node.js](https://nodejs.org/en/blog/announcements/diving-into-the-nodejs-website-redesign)

## Rust: a feature list becomes a promise, and people object

The first page was a table of language features. By 2018 it had an install button and an editable program beside a list of terms. The December 2018 redesign removed the code from the first screen and put "Why Rust?" there instead.

- 2011: A table of language features. Thirteen rows from "Compilation model" to "License" come before any code or download.
- 2018: Pitch, install button, runnable code. The code box says it is editable and runnable, and it greets you in many languages.
- 2019: Slogan, start button, "Why Rust?". The code sample is gone from the first screen; three words, Performance, Reliability and Productivity, replace the feature list.
- 2026: Slogan, start button, "Why Rust?". Seven years later the order is unchanged; the header has gained Playground, Funding and a language menu.
- Why: The core team wanted people beyond systems programmers. A list such as "zero-cost abstractions" told them what Rust has, not what they could do with it.
- Should: Publish the goals and constraints first, and ask for feedback long before the launch date.
- Avoid: Showing a finished redesign to the community one week before it ships.
- Check: There is a public page that states goals and constraints, dated before the first mock-up.
- But: The new design stayed. The 2026 page has the same structure as the 2019 one, with a reworded slogan and slightly different colours, so the protest changed how the team works more than how the page looks. The retrospective is the core team's own account.
- Sources: [Rust Blog](https://blog.rust-lang.org/2018/11/29/a-new-look-for-rust-lang-org/), [Inside Rust Blog](https://blog.rust-lang.org/inside-rust/2020/05/26/website-retrospective/)

## Bootstrap: from a copied link tag to a button for agents

How to install is the constant; its form changes. In 2011 it was a link tag to paste, in 2013 a download, in 2024 an npm command. In 2026 a "For Agents" menu stands beside the npm command.

- 2011: Company name, then a link tag to copy. The home page is the documentation: the grid section begins on the first screen.
- 2013: Big name, one sentence, download. Twitter has left the title, the documentation has moved to its own pages, and one button remains.
- 2018: Pitch, two buttons, illustration. "Get started" comes before "Download", and Premium Themes appears at the lower edge.
- 2024: News pill, headline, npm command. The download button has become a line of text you can copy: npm i bootstrap@5.3.2.
- 2026: Headline, npm command, "For Agents". The text names "human or AI" as the reader, and the pill on top points to security updates for versions 3 and 4.
- Why: Bootstrap has redrawn its home page with most major releases, so each page shows how people of that time added a library to a project.
- Should: Put the exact install step in the first screen, ready to copy, in the form people use now.
- Avoid: Making people open a second page to find the install command.
- Check: At 1280x800 the install command is visible without scrolling and has a copy button that works from the keyboard.
- But: Versions 3 and 5.0 are not shown. The agent menu is from an alpha release and may change before version 6 is final.
- Sources: [Bootstrap Blog](https://blog.getbootstrap.com/2022/05/13/bootstrap-5-2-0-beta/), [GitHub, twbs/bootstrap](https://github.com/twbs/bootstrap/pull/42672), [GitHub, twbs/bootstrap](https://github.com/twbs/bootstrap/pull/42853), [Bootstrap](https://getbootstrap.com/docs/5.3/about/overview/)

## Go: from a language page to a page for companies

In 2010 the page listed what Go is, with a small program. From September 2010 visitors could run code in the page. The 2019 go.dev site put a promise and company logos first, and that page later replaced golang.org.

- 2010: Documentation links and a list of traits. Dense links on the left, and the word "simple" is proved with a six-line program.
- 2014: A live code editor. The biggest thing on the page is a box that says "You can edit this code!"
- 2019: Promise, start button, company logos. There is no code, and "at scale" plus the logos speak to teams choosing a language.
- 2026: Promise, four reasons, company logos. The promise now says "simple, secure, scalable", and Download is a button again.
- Why: Companies kept asking who else used Go. The team answered with a second site aimed at people evaluating the language, then merged the two because several sites were confusing.
- Consider: List the questions visitors really ask, and answer the most common one first.
- Avoid: Splitting one project over several sites that visitors have to find on their own.
- Check: Name the question the first screen answers in one sentence, with a source for it such as a survey or support log.
- But: The runnable editor is no longer in the first screen in 2026. Logos answer a manager's question, not a programmer's.
- Sources: [The Go Blog](https://go.dev/blog/playground-intro), [The Go Blog](https://go.dev/blog/go.dev), [The Go Blog](https://go.dev/blog/tidy-web)

## PostgreSQL: twelve years of news, then two buttons

From at least 2006 to early 2018 the page was a dense board: the latest release, news, events and a featured user in small columns. In April 2018 a photograph, one sentence and two buttons took the first screen, and the news moved down.

- 2006: Release news. Everything is on one screen, with dates: the page works like a notice board for regulars.
- 2016: Release news. Ten years later the layout is nearly the same; only the content is new.
- 2018: One sentence, two buttons. The two buttons split returning users from new ones, and a thin bar on top still carries the release news.
- 2026: One sentence, two buttons. Eight years on it is the same page: capitals became mixed case, and a dark mode button was added.
- Why: The old page served people who already used PostgreSQL. The new one was set up to guide newcomers as well, and to work on phones.
- Should: After a redesign, ask regular users what they can no longer find, and put it back.
- Avoid: Removing security and upgrade links from the first page to make it look calmer.
- Check: The latest version, its date, and the security page are each reachable in one step from the home page.
- But: A poll on the site itself reaches people who already came back, so 83% is not a measure of newcomers.
- Sources: [GitHub, postgres/pgweb](https://github.com/postgres/pgweb/commit/e91630c42e9da3e02b058f0250f78b2730ecc9f5), [GitHub, postgres/pgweb](https://github.com/postgres/pgweb/commit/f86bb5f3b2977389cc8bb81cee0b9f66b7b2cc35), [PostgreSQL](https://www.postgresql.org/community/survey/94-do-you-like-the-redesign-of-the-postgresqlorg-website/)

## Git: the page that kept its 2012 design

One paragraph about Git, a drawing of branches, four links and the latest version: that first screen has stood since 2012. In 2025 volunteers changed words and links, and swapped a drawn computer monitor for a plain box.

- 2013: What it is, then four links and the latest version. The text names its rivals (Subversion, CVS, Perforce, ClearCase), and the button already says "Download for Mac".
- 2019: What it is, then four links and the latest version. Six years apart, one line has gone and the version number has moved on.
- 2026: What it is, then six links and the latest version. The list of rivals is gone, the monitor is a box with "Install for Mac", and the header has a dark mode button.
- Why: The 2012 site was made because kernel.org went down and took the online documentation with it. It has no owner with a budget, so later work went into upkeep: a static site, dark mode, clearer menus.
- Consider: Improve labels, links and single parts of a working page before planning a full redesign.
- Avoid: Drawing the device of the year into the page, because it ages first.
- Check: Each change to the home page fits in one pull request with a before and after screenshot.
- But: Lasting is not proof of quality. An issue asking for a redesign was open from 2018 until it was closed for lack of someone to lead it.
- Sources: [The GitHub Blog](https://github.blog/2012-05-07-new-git-homepage), [GitHub, git/git-scm.com](https://github.com/git/git-scm.com/pull/2105), [GitHub, git/git-scm.com](https://github.com/git/git-scm.com/pull/2096)

## Django: a newspaper page, then one green button

The first design, from 2005, put a description, features, sites that use Django and the blog on one dark green screen. The design launched in December 2014 shows one sentence and one button. It still stands in 2026, with a new redesign being planned.

- 2009: Slogan, description, features and news together. Three columns answer three questions at once: what it is, who uses it, and what is new.
- 2016: One sentence, one button. The sentence is the old subtitle promoted to a headline, and a request for donations sits beside the text.
- 2026: One sentence, one button. Ten years later only the menu has grown: Sponsor stands next to Donate.
- Why: In 2005 a new framework had to be introduced. By 2014 it was established, and the site had to serve newcomers, experienced users and managers at once. Volunteers needed four years to get there.
- Consider: Write down who the site is for now, and check the first screen against that list every few years.
- Avoid: Depending on one volunteer to carry a full redesign to the end.
- Check: A written brief lists the audiences, and each one has a visible path from the home page.
- But: The 2009 shot stands for the 2005 design; we did not find a usable copy from 2005 itself.
- Sources: [Django](https://www.djangoproject.com/weblog/2014/dec/15/announcing-django-website-redesign/), [Django](https://www.djangoproject.com/weblog/2026/apr/27/its-time-to-redesign-djangoprojectcom/)

## Kubernetes: the same page, with search on top

A headline, one button to a tutorial and a paragraph about containers: the structure of 2016 is still there in 2026. The headline changed from a benefit to a category, and a search box now stands above the button.

- 2016: A benefit and a hello-world tutorial. The headline "Accelerate Your Delivery" does not say what the product is; the paragraph below has to.
- 2018: What it is, then a tutorial. The headline now names the category, and the button leads to interactive tutorials.
- 2023: What it is, then a tutorial. Look at the menu: "English" is new, the visible result of the move to Hugo.
- 2026: What it is, then search. Search comes before the tutorial, and the description below the diagram has become small print.
- Why: Most effort went into the documentation behind the page. The site generator was changed in 2018 to support translations, and the documentation theme in 2020 to make pages easier to navigate.
- Consider: Put search in the first screen when most visitors come for documentation.
- Avoid: Rewriting the landing page while the documentation behind it stays hard to use.
- Check: Search is reachable from the home page with one click or one key, and it is labelled.
- But: The search box first is our reading of how people use the page; no published test was found that supports it.
- Sources: [Kubernetes](https://kubernetes.io/blog/2018/05/05/hugo-migration/), [Kubernetes](https://kubernetes.io/blog/2020/06/better-docs-ux-with-docsy/), [GitHub, kubernetes/website](https://github.com/kubernetes/website/commit/a226826c03404a3e2dc43f8fda0df21023e169af)
