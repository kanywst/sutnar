<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Layouts and features of current web apps as of 2026-12-24

Pick one layout, then only the features the task needs. "Goes with" lists ids that work together.

## Sidebar with an inset content panel (layout-sidebar-inset)

Navigation sits in a quiet column on the left, and the work sits in a panel that stands slightly apart from it.

- Brief: Build the app shell with a 240px left sidebar on a slightly tinted background and the main content in a white panel inset by 8px with a 1px border. Make the sidebar collapsible to icons with a button and Ctrl/Cmd+B, remember the state, and mark the current page with aria-current. Below 768px, hide it behind a menu button and open it as an overlay that traps focus and closes on Escape.
- Suits: Tools people keep open all day with more than about five sections.
- Not for: One-purpose pages, shops and reading sites, where the sidebar only takes width.
- Do: Keep the sidebar visually quieter than the content, let people collapse it, and remember the choice.
- Avoid: Giving the sidebar the brightest or most colourful surface on the screen.
- Check: At 1280px the nav is 200-280px wide and the content area is at least 75% of the width. The current link has aria-current=page. Ctrl/Cmd+B or a visible button collapses it, and the state survives a reload. At 390px the nav is closed by default and opens as an overlay that Escape closes.
- Work: small. A layout grid plus a collapse state; component libraries already cover it.
- Goes with: feature-command-menu, feature-theme-switch, layout-list-detail
- But: The inset panel is a visual choice. No study was found that it makes work faster. The margin and rounded corners cost about 8 to 16px on each side, which matters in dense tables.
- Also called: app shell, inset sidebar, inverted L
- Seen in: [Linear](https://linear.app/now/behind-the-latest-design-refresh), [Jira](https://www.atlassian.com/blog/how-we-build/designing-atlassians-new-navigation), [shadcn/ui blocks](https://ui.shadcn.com/blocks)
- Sources: [Linear](https://linear.app/now/behind-the-latest-design-refresh), [Atlassian](https://www.atlassian.com/blog/how-we-build/designing-atlassians-new-navigation), [shadcn/ui](https://ui.shadcn.com/docs/components/base/sidebar)

## List plus detail (layout-list-detail)

A list stays on the left while the selected item opens on the right.

- Brief: Lay out the screen as a 340px list on the left and the selected item on the right, with the selection in the URL. Support Up/Down and J/K to move, and select the next item after archiving; show a short message when the list is empty or nothing is selected. Below 768px show only the list, then the item as its own screen, and keep the scroll position when going back.
- Suits: Mail, support tickets, approvals and any queue that is worked through in order.
- Not for: Data that must be compared across many columns, or lists of only a few items.
- Do: Keep the selected row highlighted, put the selected item in the URL, and move with the arrow keys or J and K.
- Avoid: Losing the scroll position or the selection after an item is archived or closed.
- Check: Select an item, reload: the same item is open. Archive it: the next item is selected and focus stays in the list. At 390px only one pane is visible and the browser Back button returns to the list at the same scroll position.
- Work: medium. Two panes are easy; keeping selection, scroll and URL in step takes care.
- Goes with: feature-keyboard-shortcuts, feature-bulk-actions, layout-sidebar-inset
- But: It needs about 640px or more. On a phone the two parts must become two screens. The list hides columns, so it is weak for comparing items.
- Also called: master-detail, inbox layout, split view
- Seen in: [Linear Inbox](https://linear.app/docs/inbox), [GitHub notifications](https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/managing-notifications-from-your-inbox), [Superhuman Mail](https://help.superhuman.com/hc/en-us/articles/46005619081101-Default-Split-Inbox)
- Sources: [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details), [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/split-views), [Linear](https://linear.app/docs/inbox)

## Three panes with a context column (layout-three-pane)

A list, the main item, and a third column with details about that item, such as properties, a customer record or a thread.

- Brief: Use three columns: a 220px sidebar, a fluid centre, and a 320px context column on the right for the selected item's properties and related records. The right column opens and closes with a button and a shortcut, remembers its state, becomes an overlay under 1100px, and becomes a separate screen on phones. Show a placeholder when nothing is selected, and let each column scroll on its own.
- Suits: Support desks, team chat, issue trackers and editors where the item has many attributes.
- Not for: Phone-first apps and simple items that have only two or three attributes.
- Do: Make the third column optional and closable, and hide it first when the window narrows.
- Avoid: Squeezing the centre column below a readable width to keep all three visible.
- Check: At 1280px the centre column is at least 560px wide. At 1024px the third column is closed or overlays. The toggle button has aria-expanded, and the open state is remembered.
- Work: medium. Column behaviour differs at three widths and has to be tested at each.
- Goes with: layout-list-detail, feature-inline-edit, feature-comments
- But: It is crowded below about 1200px. The third column must be closable, and it should be the first thing to go when space runs out.
- Also called: three-column layout, inspector, properties panel
- Seen in: [Slack](https://slack.com/intl/ja-jp/help/articles/115000769927-%E3%82%B9%E3%83%AC%E3%83%83%E3%83%89%E3%82%92%E4%BD%BF%E7%94%A8%E3%81%97%E3%81%A6%E4%BC%9A%E8%A9%B1%E3%82%92%E6%95%B4%E7%90%86%E3%81%99%E3%82%8B), [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui), [Figma](https://www.figma.com/blog/behind-our-redesign-ui3/)
- Sources: [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/split-views), [Android Developers](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts), [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)

## Infinite canvas (layout-canvas)

Content sits anywhere on an endless plane that people pan and zoom, with small floating toolbars.

- Brief: Build an infinite canvas with pan and zoom: drag with Space held, scroll, pinch, and also buttons for zoom in, zoom out and Fit. Put tools in a floating toolbar at the bottom, give objects handles, Tab focus and arrow-key movement, and support undo. Save position and zoom, show a hint on an empty board, and on phones offer viewing and commenting with one-finger pan.
- Suits: Whiteboards, design tools, flow builders and mapping ideas together.
- Not for: Text to be read in order, forms, and anything used mostly on a phone.
- Do: Give buttons and keys for zoom and Fit, and save the view position.
- Avoid: Requiring a pinch or a trackpad gesture to move around.
- Check: Zoom in, zoom out and Fit work with buttons and with + / - / Shift+1. Objects can be focused with Tab and moved with the arrow keys. Reload returns to the same position and zoom. An empty board shows a hint and at least one starting action.
- Work: large. Rendering, hit testing, selection and undo are a project of their own unless a canvas library is used.
- Goes with: feature-live-presence, feature-comments, feature-version-history
- But: Hard to read with a screen reader, hard to use on a phone, and people get lost in large boards. Linear content is easier to read as a document.
- Also called: whiteboard, zoomable canvas, spatial interface
- Seen in: [Figma](https://www.figma.com/blog/behind-our-redesign-ui3/), [Excalidraw](https://github.com/excalidraw/excalidraw), [tldraw](https://tldraw.dev/), [Miro](https://help.miro.com/hc/en-us/articles/360017730533-What-is-Miro)
- Sources: [Figma](https://www.figma.com/blog/behind-our-redesign-ui3/), [W3C](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html), [Excalidraw](https://github.com/excalidraw/excalidraw)

## Chat with a document beside it (layout-chat-document)

The app opens on one prompt box. When the AI makes something, the conversation moves to a narrow column and the result opens in a wide panel.

- Brief: Start with one centred prompt box and three real example prompts. When a result is a document, move the chat to a 380px left column and open the result in a panel on the right with title, version switcher, copy, share and close; allow direct editing there. Stream progress, offer Stop, keep the last good version on failure, and on phones show the result full screen with a way back to the chat.
- Suits: Tools where AI drafts something that people then refine: text, code, slides, pages.
- Not for: Tasks with a known set of steps, where a form or a button is quicker than a prompt.
- Do: Open the panel only for results people will edit or reuse, and keep short answers in the chat.
- Avoid: Replacing the document on each prompt with no way back to the previous version.
- Check: Sending a prompt that makes a document opens the panel; a simple question does not. The panel has a close button, a version control and direct editing. Stop works while generating. If generation fails, the last good version stays and Retry is shown.
- Work: large. Streaming, versions and direct editing of generated content all have to work together.
- Goes with: feature-version-history, feature-model-picker, feature-share-link
- But: An empty prompt box does not say what the app can do. Two columns do not fit a phone. OpenAI had to train its model on when to open the panel, because opening it for every answer gets in the way.
- Also called: artifacts, canvas panel, split chat, prompt-first
- Seen in: [Claude](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them), [ChatGPT canvas](https://openai.com/index/introducing-canvas/), [Gemini Canvas](https://support.google.com/gemini/answer/16047321?hl=en), [Figma Make](https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make)
- Sources: [OpenAI](https://openai.com/index/introducing-canvas/), [Anthropic](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them), [Figma](https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make)

## Board with columns (layout-board)

Cards sit in columns that stand for stages. Moving a card changes its stage.

- Brief: Show the items as a board with one 272px column per stage, a count in each column header, and a button to add a card. Cards can be dragged, moved from a 'Move to' menu, and moved with the keyboard; the change appears at once and rolls back with a message if saving fails. Empty columns stay visible with a drop area, and on phones columns scroll sideways one at a time.
- Suits: Work that moves through 3 to 6 clear stages, such as tasks, hiring or sales.
- Not for: Records with no stages, or hundreds of items that need sorting and comparing.
- Do: Offer 'Move to...' in a menu and on the keyboard as well as dragging.
- Avoid: Making drag the only way to change a stage.
- Check: Each card can reach any column without dragging, through a menu or keys. The column count updates at once. If the server refuses the move, the card returns and a message says why. At 390px one column fills most of the width and columns scroll sideways with snap.
- Work: medium. Accessible drag and drop with rollback is the main work.
- Goes with: feature-drag-reorder, feature-optimistic, feature-saved-views
- But: Boards get long and hard to scan past a few dozen cards. Dragging far is slow, and some people cannot drag at all.
- Also called: kanban, board view
- Seen in: [Trello](https://trello.com/guide/trello-101), [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout), [Backlog](https://help-center.backlog.com/%E3%83%9C%E3%83%BC%E3%83%89%E3%81%AE%E6%A6%82%E8%A6%81-6a1d4d7fc69bb47801d959d3), [Notion](https://www.notion.com/help/boards)
- Sources: [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout), [Linear](https://linear.app/docs/board-layout), [Backlog (Nulab)](https://help-center.backlog.com/%E3%83%9C%E3%83%BC%E3%83%89%E3%81%AE%E6%A6%82%E8%A6%81-6a1d4d7fc69bb47801d959d3)

## Calendar or timeline (layout-calendar-timeline)

Items are placed by date: a day, week or month grid for events, or long bars on a time axis for projects.

- Brief: Build a week view and a timeline view of the same items, with a Today button, a line for the current time and clear overlaps. Items can be moved and resized by dragging with the new time shown live, and also edited by typing dates in a form; undo is available. Every item is reachable by keyboard, times use the viewer's time zone, and phones get a day or agenda list by default.
- Suits: Bookings, shifts, schedules and project plans where dates decide things.
- Not for: Work without dates, or items that nearly all fall on the same day.
- Do: Mark today, give a Today button, and let people type dates as well as drag.
- Avoid: Shrinking a month grid onto a phone until the event names disappear.
- Check: Today is marked and reachable in one click. Each event is a focusable button whose name includes title, date and time. Start and end can be typed. At 390px the default is a day or agenda view. Times show the viewer's time zone.
- Work: large. Overlap layout, time zones and resizing are easy to get wrong.
- Goes with: feature-drag-reorder, feature-undo, feature-saved-views
- But: Precise dates are hard to set by dragging. On a phone, a month grid has almost no room for text, so an agenda list works better.
- Also called: Gantt, roadmap view, week view
- Seen in: [Google Calendar](https://support.google.com/calendar/answer/6110849?hl=en&co=GENIE.Platform%3DDesktop), [TimeTree](https://timetreeapp.com/intl/en), [GitHub Projects roadmap](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout), [Linear timeline](https://linear.app/docs/timeline)
- Sources: [Google Calendar Help](https://support.google.com/calendar/answer/6110849?hl=en&co=GENIE.Platform%3DDesktop), [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout), [Notion](https://www.notion.com/help/timelines)

## Dashboard (layout-dashboard)

One page of numbers and charts that answers 'is everything all right?'.

- Brief: Build one dashboard page with a date range, 3 to 5 key figures compared with the previous period, one main chart controlled by the selected figure, and two ranked lists that link to detail pages. Load widgets independently so one failure shows its own error and retry. Keep filters in the URL, show the last update time, handle 'no data yet' with a next step, and stack to one column on phones.
- Suits: Products where people monitor a few figures again and again, such as sales, traffic or system health.
- Not for: A default home page for apps whose users come to do a task, not to watch numbers.
- Do: Show the date range, the comparison period and when the data was last updated.
- Avoid: Filling the page with single numbers that have no comparison and no link to the detail.
- Check: Every figure has a label, unit, period and comparison. Clicking a figure opens the underlying list or changes the chart. One failed widget shows its own error and Retry while the others stay. Filters are in the URL. At 390px everything is one column with no sideways scroll.
- Work: medium. Layout is quick; correct figures and partial failures take the time.
- Goes with: feature-saved-views, feature-natural-filter, layout-sidebar-inset
- But: Many dashboards show what is easy to count, not what people act on. NN/g warns that they are not meant for exploring complex data. Charts alone do not say what to do next.
- Also called: metrics overview, widgets
- Seen in: [Plausible](https://plausible.io/docs/guided-tour), [Stripe](https://docs.stripe.com/dashboard/basics), [Grafana](https://grafana.com/docs/grafana/latest/visualizations/dashboards/), [PostHog](https://posthog.com/docs/product-analytics/dashboards)
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/dashboards-preattentive/), [Plausible](https://plausible.io/docs/guided-tour), [Stripe Docs](https://docs.stripe.com/dashboard/basics)

## Feed (layout-feed)

One column of posts or updates, newest or most relevant first.

- Brief: Build a single-column feed about 600px wide with tabs for followed and recommended items, and remember the choice. Show new items through a 'N new' button without moving the page, keep the scroll position when returning from an item, and use a Load more button or a clear end. Provide a first-run state with accounts to follow, an error row with retry, and a full-width layout with a bottom bar on phones.
- Suits: Communities, media, changelogs and team updates that people skim often.
- Not for: Work queues where nothing may be missed, and search for a specific item.
- Do: Let people choose a chronological or followed-only feed, and announce new posts with a button.
- Avoid: Inserting new posts above what someone is reading.
- Check: New items never move the current scroll position. Opening a post and going back returns to the same place. The chosen tab is remembered. There is an end or a Load more button, and an empty feed suggests whom to follow.
- Work: medium. The page is simple; scroll restoration and ranking are not.
- Goes with: feature-optimistic, feature-link-embeds, feature-view-transition
- But: A ranked feed hides why an item is shown, and an endless one has no natural stop. It is poor for finding something again.
- Also called: timeline, stream, home feed
- Seen in: [Bluesky](https://bsky.social/about/blog/7-27-2023-custom-feeds), [note](https://note.com/info/n/na6401a53bdb2), [Mastodon](https://docs.joinmastodon.org/user/network/)
- Sources: [note](https://note.com/info/n/nbc97acca77a0), [Bluesky](https://bsky.social/about/blog/7-27-2023-custom-feeds), [Android Developers](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)

## Document first (layout-document)

The page is a document from edge to edge of the work area. Text, tables, tasks and embeds are blocks inside it.

- Brief: Make the page itself the editor: a 720px text column with a large title, blocks for headings, lists, checkboxes, tables, images and embeds, a slash menu, Markdown shortcuts, and a drag handle on hover. Save automatically and show 'Saving' and 'Saved'; keep unsent text if the connection drops. Give new pages a grey hint, make every block action available from the keyboard, and hide the page tree on phones.
- Suits: Wikis, notes, specs and proposals, where the writing is the work.
- Not for: Records with fixed fields that must be complete and comparable.
- Do: Open every page ready for typing, save automatically, and show that it is saved.
- Avoid: Separate view and edit screens for text people change every day.
- Check: Opening a page and typing works without an Edit button. Text lines are at most about 80 characters. Headings are real h1-h3. Saving and Saved are shown as text. Undo works across blocks. At 390px the page tree is hidden and tables scroll inside their own box.
- Work: large. A block editor is hard to write; use an existing editor framework.
- Goes with: feature-slash-menu, feature-live-presence, feature-link-embeds
- But: Freedom means every page ends up different, and data inside free text is hard to query. Editing rich blocks on a phone is fiddly.
- Also called: block editor, wiki page, doc-centric app
- Seen in: [Notion](https://www.notion.com/help/what-is-a-block), [Google Docs](https://support.google.com/docs/answer/11528737?hl=en), [Cosense](https://scrapbox.io/help/Key_features), [Craft](https://support.craft.do/en/index)
- Sources: [Notion](https://www.notion.com/help/what-is-a-block), [Google Docs Help](https://support.google.com/docs/answer/11528737?hl=en), [Cosense (Helpfeel)](https://scrapbox.io/help/Key_features)

## Editable data grid (layout-grid)

The whole screen is a table whose cells can be edited in place, with typed columns.

- Brief: Show the records as an editable grid with typed columns, a frozen header and first column, and rows of about 34px. Use spreadsheet keys (arrows, Enter, Escape, Tab), paste of several cells, undo, and column resize, hide and reorder. Validate in the cell, save at once and mark a cell that failed to save; render only visible rows, show an 'add record' row when empty, and switch to a card list on phones.
- Suits: Teams that keep many records with the same fields: customers, stock, content plans.
- Not for: Occasional users, phone-first apps and records that are mostly long text.
- Do: Follow spreadsheet keys: arrows move, Enter edits, Escape cancels, Tab goes to the next cell.
- Avoid: Opening a dialog to change a single value.
- Check: Arrow keys, Enter, Escape, Tab, copy and paste of several cells, and undo all work. Header and first column stay visible while scrolling. An invalid value is marked in its cell and is not saved. 10,000 rows scroll without blank areas. At 390px rows open as cards.
- Work: large. Virtual scrolling, paste and keyboard support are demanding; a grid library helps.
- Goes with: feature-saved-views, feature-inline-edit, feature-bulk-actions
- But: It overwhelms people who only need one record. On a phone it is close to unusable without another view. Real grid keyboard support is a large piece of work.
- Also called: spreadsheet, table view, database view
- Seen in: [Airtable](https://support.airtable.com/articles/7905594155-airtable-grid-view), [Notion](https://www.notion.com/help/tables), [Attio](https://attio.com/help/reference/managing-your-data/views), [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout)
- Sources: [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/grid/), [Airtable](https://support.airtable.com/articles/7905594155-airtable-grid-view), [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout)

## Map first (layout-map)

A map fills most of the screen, with a list of results beside or below it. The two stay in step.

- Brief: Lay out search as a 420px result list with a map beside it, linked both ways: hover or focus on a card highlights its pin, and choosing a pin scrolls to its card. Cluster close pins, add a 'Search this area' button after panning, and keep position and filters in the URL; the list must work without the map. Handle no results and denied location, and on phones use a full-screen map with a draggable sheet that also has buttons.
- Suits: Stays, homes, shops, deliveries and field work, where location decides.
- Not for: Items whose location is only a detail, such as online services.
- Do: Keep the list and the pins linked both ways, and offer the list alone as a full alternative.
- Avoid: Reloading results on every small movement of the map.
- Check: Focusing a card highlights its pin and choosing a pin scrolls to its card. Every result is reachable in the list by keyboard. Map position and filters are in the URL. Denied location permission still leaves a working search box. 'No places here' offers to zoom out.
- Work: large. Map tiles cost money, and clustering and syncing need care.
- Goes with: layout-list-detail, feature-natural-filter, feature-saved-views
- But: Airbnb found that ranking ideas made for lists break on a map, because pins have no order. Pins overlap, and a map alone is not usable by keyboard or screen reader.
- Also called: map and list, geo search
- Seen in: [Airbnb](https://airbnb.tech/ai-ml/improving-search-ranking-for-maps/), [Google Maps](https://support.google.com/maps/answer/3092445?hl=en&co=GENIE.Platform%3DDesktop), [Felt](https://help.felt.com/llms.txt)
- Sources: [Airbnb Tech Blog](https://airbnb.tech/ai-ml/improving-search-ranking-for-maps/), [Airbnb](https://news.airbnb.com/en-au/airbnb-2023-may-release-introducing-airbnb-rooms), [Google Maps Help](https://support.google.com/maps/answer/3092445?hl=en&co=GENIE.Platform%3DDesktop)

## One step at a time (layout-wizard)

The screen asks one question or one group of questions, then moves on. The rest of the app is hidden.

- Brief: Split the task into steps with one question or one group per screen, a Back link, a Continue button and plain progress text. Skip steps that earlier answers make unnecessary, save after each step so people can leave and return, and finish with a summary where every answer can be changed. Show errors at the top and at the field, move focus there, and give each step its own URL; on phones make the button full width.
- Suits: Applications, tax, first set-up, booking and payment: rare tasks where mistakes cost.
- Not for: Work repeated many times a day by trained staff.
- Do: Let people go back without losing answers, and end with a page to check and change them.
- Avoid: Splitting a short form that fits on one screen into steps.
- Check: The browser Back button goes to the previous step with answers kept. Reload keeps answers. Each step has its own URL and h1, and focus moves to the heading or the error summary. The last page lists every answer with a Change link.
- Work: medium. Each screen is simple; branching, saving and going back add up.
- Goes with: feature-try-first, feature-passkey
- But: Slow for people who do it every day. SmartHR's guide says to use wizards only where they are clearly useful, because they force an order.
- Also called: wizard, stepper, one thing per page
- Seen in: [GOV.UK](https://design-system.service.gov.uk/patterns/question-pages/), [freee](https://support.freee.co.jp/hc/ja/articles/204194620--iOS-%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%83%95%E3%82%A9%E3%83%B3%E3%81%A7%E7%A2%BA%E5%AE%9A%E7%94%B3%E5%91%8A-%E6%89%80%E5%BE%97%E7%A8%8E-%E3%82%92%E8%A1%8C%E3%81%86), [TurboTax](https://turbotax.intuit.com/), [SmartHR](https://smarthr.design/products/design-patterns/wizard/)
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/patterns/question-pages/), [Nielsen Norman Group](https://www.nngroup.com/articles/wizards/), [SmartHR Design System](https://smarthr.design/products/design-patterns/wizard/)

## Workbench with panels (layout-workbench)

An editor in the middle with panels around it: files at one side, output below, and now an AI chat or a list of agents at the other side.

- Brief: Build a workbench: icon bar, collapsible left panel, tabbed centre editor, bottom output panel and a right panel for the assistant or running jobs. Panels resize by dragging and by keyboard, hide with shortcuts, remember their size and can be reset. Start with only the left panel and editor open, show a welcome state with two actions when no file is open, keep unsaved marks on tabs, and offer a single-panel view on small screens.
- Suits: Tools for experts who edit, run and check in one place: code, data, video, automation.
- Not for: Casual or phone users, and tasks with one main action.
- Do: Make each panel resizable and hideable with a shortcut, and offer 'Reset layout'.
- Avoid: Opening every panel on first use.
- Check: Each panel can be opened, closed and resized by mouse and keyboard; sizes survive a reload. Reset layout exists. F6 or similar moves focus between panels. A screen under 900px shows one panel at a time or a read-only view.
- Work: large. Docking, resizing and focus handling are complex even with libraries.
- Goes with: feature-command-menu, feature-ai-activity-log, feature-keyboard-shortcuts
- But: Dense and unfriendly for beginners. It does not work on a phone. A broken arrangement needs a reset command.
- Also called: IDE layout, code editor layout, agent workspace
- Seen in: [VS Code for the Web](https://code.visualstudio.com/docs/remote/vscode-web), [StackBlitz](https://developer.stackblitz.com/guides/user-guide/what-is-stackblitz), [Devin](https://docs.devin.ai/work-with-devin/devin-session-tools), [GitHub Codespaces](https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces)
- Sources: [Visual Studio Code](https://code.visualstudio.com/docs/editing/getting-started/userinterface), [Cursor](https://cursor.com/changelog/2-0), [Visual Studio Code](https://code.visualstudio.com/docs/remote/vscode-web)

## Command menu (feature-command-menu)

One shortcut opens a search box that finds pages and runs actions from anywhere in the app.

- Brief: Add a command menu opened with Ctrl/Cmd+K and by a visible search button. It searches pages, recent items and every action available on the current screen, tolerates typos, groups results, and shows each action's shortcut. Arrow keys move, Enter runs, Escape closes and returns focus; show recent items before typing, a useful message with no results, and a full-screen version on phones.
- Suits: Apps with many screens or actions that the same people use every day.
- Not for: Small apps with a handful of pages, and visitors who come once.
- Do: Put every action of the current screen in the menu, and show its own shortcut beside it.
- Avoid: Making the command menu the only way to reach a function.
- Check: Ctrl/Cmd+K opens it and focuses the input; Escape closes it and returns focus. Arrows move, Enter runs. A misspelt or partial word still finds the action. Every item also exists in a visible menu. A visible search button opens it on touch screens.
- Work: small. Ready-made components exist; the work is listing every action.
- Goes with: feature-keyboard-shortcuts, feature-instant-search, layout-sidebar-inset
- But: People who do not know it exists get nothing from it. GitHub planned to remove its palette in 2025, then paused after feedback, noting that usage figures had not shown its full value.
- Also called: command palette, Cmd+K, quick switcher
- Seen in: [GitHub](https://docs.github.com/en/get-started/accessibility/github-command-palette), [Intercom](https://www.intercom.com/help/en/articles/6272267-how-to-use-command-k-with-intercom-inbox), [Figma](https://help.figma.com/hc/en-us/articles/23570416033943-Use-the-actions-menu-in-Figma-Design), [Superhuman](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)
- Sources: [Superhuman](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/), [GitHub Changelog](https://blog.github.com/changelog/2025-07-15-upcoming-deprecation-of-github-command-palette-feature-preview/), [Intercom](https://www.intercom.com/help/en/articles/6272267-how-to-use-command-k-with-intercom-inbox)

## Keyboard shortcuts shown in the interface (feature-keyboard-shortcuts)

Frequent actions have a key, and the key is printed in menus, tooltips and a help sheet.

- Brief: Give the ten most used actions keyboard shortcuts and show the key in each tooltip and menu item; add a help sheet opened with '?' and from the menu. Ignore letter keys while the person is typing or composing Japanese, do not override browser keys, and add a setting to turn single-letter shortcuts off. Keep a visible button for every action, and hide key hints on touch devices.
- Suits: Tools used for hours a day: mail, tasks, support, editing.
- Not for: Public sites, forms and phone-only apps.
- Do: Let people turn single-letter shortcuts off or change them, and ignore them while typing.
- Avoid: Taking over browser and screen reader keys such as Ctrl+L or Ctrl+T.
- Check: Pressing ? lists every shortcut. Single-character keys can be switched off or remapped (WCAG 2.1.4, level A) and do nothing in inputs or during IME composition (event.isComposing). Every shortcut has a visible control that does the same.
- Work: small. Few lines of code each; conflicts and input methods need testing.
- Goes with: feature-command-menu, feature-bulk-actions, layout-list-detail
- But: Single-letter keys misfire, above all with speech input. Shortcuts clash with browsers and vary with keyboard layout and input method; Japanese input must be off or ignored while composing.
- Also called: keyboard-first, hotkeys
- Seen in: [GitHub](https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts), [Gmail](https://support.google.com/mail/answer/6594?hl=en), [Slack](https://slack.com/intl/ja-jp/help/articles/201374536-Slack-%E3%81%AE%E3%82%AD%E3%83%BC%E3%83%9C%E3%83%BC%E3%83%89%E3%82%B7%E3%83%A7%E3%83%BC%E3%83%88%E3%82%AB%E3%83%83%E3%83%88), [Notion](https://www.notion.com/help/keyboard-shortcuts)
- Sources: [W3C](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html), [GitHub Docs](https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts), [Todoist](https://www.todoist.com/help/todoist/features/use-keyboard-shortcuts-in-todoist-Wyovn2)

## Saved views (feature-saved-views)

A combination of filters, sorting, columns and layout is saved under a name and shared.

- Brief: Let people save the current filters, sort, visible columns and layout as a named view shown as a tab. Mark a changed view as unsaved and offer Reset, Save for me and Save for everyone; put the whole state in the URL so it can be shared. Include default views, handle a view that was deleted or returns nothing, and on phones show views in a menu.
- Suits: Shared data that several roles look at in different ways.
- Not for: Short lists where one default order is enough.
- Do: Separate 'save for me' from 'save for everyone', and keep unsaved filters in the URL.
- Avoid: Changing a shared view for the whole team as soon as one person touches a filter.
- Check: Change a filter: the view is marked as changed and can be reset. Copy the URL into another browser: the same filters apply. A deleted view leads to a default list with a message. View names are editable.
- Work: medium. Needs stored settings, permissions and a clear unsaved state.
- Goes with: layout-grid, layout-board, feature-natural-filter
- But: Shared views pile up and nobody owns them. If a change to a shared view saves by itself, it changes for everybody.
- Also called: custom views, saved filters
- Seen in: [Linear](https://linear.app/docs/custom-views), [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/managing-your-views), [Airtable](https://support.airtable.com/articles/5189551686-getting-started-with-airtable-views), [kintone](https://jp.kintone.help/k/ja/app/view)
- Sources: [Linear](https://linear.app/docs/custom-views), [Notion](https://www.notion.com/help/views-filters-and-sorts), [Linear](https://linear.app/docs/filters)

## Peek panel (feature-peek)

Selecting an item opens it in a panel over the side of the list, so the list stays visible and usable.

- Brief: When a row is selected, open it in a 480px panel on the right without blocking the list. Choosing another row swaps the content, Space opens and closes the panel for the focused row, and Escape closes it and returns focus. Add previous, next and 'Open full page', put the item in the URL, show loading and errors inside the panel, and use a near full-height sheet on phones.
- Suits: Lists and tables where people check many items one after another.
- Not for: Items that always need long, focused work.
- Do: Keep the list usable while the panel is open, and link to the full page.
- Avoid: Dimming and blocking the list as if the panel were a dialog.
- Check: With the panel open, choosing another row replaces its content. Escape closes it and focus returns to the row. The open item is in the URL. The full page has the same content. Loading shows inside the panel only.
- Work: small. One panel component plus a URL parameter.
- Goes with: layout-grid, layout-board, feature-inline-edit
- But: It is a poor place for long work, so a way to the full page is needed. Three different ways to open one item can confuse.
- Also called: side peek, quick look, preview panel
- Seen in: [Notion](https://www.notion.com/help/views-filters-and-sorts), [Linear](https://linear.app/docs/custom-views)
- Sources: [Notion](https://www.notion.com/help/views-filters-and-sorts), [Linear](https://linear.app/changelog/2019-09-23-improved-peek), [Notion](https://www.notion.com/releases/2022-07-20)

## Slash menu and @ mentions (feature-slash-menu)

Typing / opens a menu of things to insert. Typing @ links a person, page or date.

- Brief: In the editor, open an insert menu when the person types / at the start of a line or after a space (half or full width), filter as they type, and support arrows, Enter and Escape. Do the same with @ for people, pages and dates. Show a grey hint on empty lines and a plus button with the same options, leave the typed character if the menu is dismissed, and place the menu above the on-screen keyboard on phones.
- Suits: Editors, comments and chat where people insert more than text.
- Not for: Plain form fields and short text inputs.
- Do: Show a hint on empty lines, and offer the same inserts from a plus button.
- Avoid: Swallowing the slash when someone types a date, a path or a fraction.
- Check: Typing / at the start of a line or after a space opens the menu; Escape closes it and leaves the character. Arrows and Enter work, and the menu is exposed as a listbox. The full-width slash works. With no match the menu closes. It stays on screen near the window edge.
- Work: medium. Easy with an editor framework, hard in a plain text box.
- Goes with: layout-document, feature-comments, feature-link-embeds
- But: Nobody discovers it without a hint. On a Japanese keyboard the full-width slash must work too. Text that needs a real slash must stay easy to type.
- Also called: slash commands, insert menu, mentions
- Seen in: [Notion](https://www.notion.com/help/guides/using-slash-commands), [Slack](https://slack.com/intl/en-gb/help/articles/360057554553-Use-shortcuts-to-take-actions-in-Slack), [Linear](https://linear.app/docs/editor), [Google Docs](https://support.google.com/docs/answer/10710316?hl=en)
- Sources: [Notion](https://www.notion.com/help/guides/using-slash-commands), [Slack](https://slack.com/intl/en-gb/help/articles/360057554553-Use-shortcuts-to-take-actions-in-Slack), [Google Docs Help](https://support.google.com/docs/answer/10710316?hl=en)

## Edit in place (feature-inline-edit)

Text and values turn into inputs where they are. There is no separate edit page.

- Brief: Make values on the record page editable where they stand; show a light fill on hover and focus, open the right input type on click or Enter, save on Enter or blur, and cancel on Escape. Save in the background with a small 'Saved' note, keep the typed text and explain if saving fails, never shift the layout, and show an always-visible edit control on touch screens. Leave risky settings in a form with a Save button.
- Suits: Record pages and tables where single values change often.
- Not for: Payments, permissions and groups of values that must change together.
- Do: Show on hover and on focus that a value is editable, and let Enter save and Escape cancel.
- Avoid: Moving the layout when the value turns into an input.
- Check: Each editable value is a real button or input reachable with Tab and has a label. Enter saves, Escape restores. A failed save keeps the typed text and says why. The row height changes by less than 1px. On touch, an Edit control is always visible.
- Work: small. Simple per field; error and focus cases multiply.
- Goes with: feature-optimistic, feature-undo, layout-grid
- But: People may not notice that a value can be edited, or change it by accident. Values that depend on each other are safer in a form with one Save.
- Also called: inline editing, click to edit
- Seen in: [Jira and Atlassian apps](https://atlassian.design/components/inline-edit/usage), [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/editing-items-in-your-project), [Notion](https://www.notion.com/help/tables)
- Sources: [Atlassian Design System](https://atlassian.design/components/inline-edit/usage), [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/editing-items-in-your-project)

## Instant response (feature-optimistic)

The screen changes at once when someone acts. The server catches up in the background.

- Brief: For small reversible actions, update the screen immediately and save in the background. If saving fails, put back the previous value and show a message with Retry next to the item. Handle fast repeated clicks in order, keep a subtle 'saving' sign for changes that take over a second, announce failures to screen readers, and wait for the server for payments and deletions that cannot be undone.
- Suits: Frequent small actions: ticking, liking, renaming, moving.
- Not for: Payments, bookings with limited places, and legal submissions.
- Do: Restore the old value and say so near the item when saving fails.
- Avoid: Showing success at once for payments, bookings or sent messages that cannot be taken back.
- Check: With the network slowed, a click changes the screen within 100ms. With the request forced to fail, the old value returns and a message with Retry appears by the item. Two quick clicks end in the right state. Closing the page with unsaved changes warns.
- Work: medium. The happy path is easy; failure and ordering are the work.
- Goes with: feature-undo, feature-offline-sync, layout-board
- But: When a change fails later, the screen has told a lie. No user study was found that measures the benefit. It is wrong for payments and anything that cannot be reversed.
- Also called: optimistic updates, optimistic UI
- Seen in: [Linear](https://linear.app/now/scaling-the-linear-sync-engine), [Figma](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/)
- Sources: [React](https://react.dev/reference/react/useOptimistic), [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates), [Ink & Switch](https://www.inkandswitch.com/essay/local-first/)

## Works offline and syncs later (feature-offline-sync)

Data is kept on the device. People can read and edit without a connection, and changes merge when it returns.

- Brief: Store recent items on the device so they open and can be edited without a connection; show a small status: offline, number of waiting changes, syncing, saved; grey out what is not available. Merge edits to different fields automatically and ask when the same field was changed twice; never lose text. Retry in the background, survive a closed tab, and clear local data on sign-out.
- Suits: Notes, field work, inspections and tools used on the move.
- Not for: Live stock, seats or balances, where old data misleads.
- Do: Say what is available offline, how many changes are waiting, and when they are synced.
- Avoid: Discarding one person's edit silently when two edits conflict.
- Check: Turn the network off in the browser: open items still load, edits survive a reload, and a status text appears. Turn it on: edits reach a second browser. Edit the same field in both: no text is lost without a notice.
- Work: large. Sync and conflict handling shape the whole data model.
- Goes with: feature-optimistic, feature-version-history, layout-document
- But: The hard part is conflicts. Notion limits offline use to pages it knows are complete. Figma says it has no plan for a full offline mode. Permissions and old data on lost devices need thought.
- Also called: local-first, offline mode, sync engine
- Seen in: [Notion](https://www.notion.com/blog/how-we-made-notion-available-offline), [Google Docs](https://support.google.com/docs/answer/6388102?hl=en), [Excalidraw](https://github.com/excalidraw/excalidraw), [Figma](https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma)
- Sources: [Notion](https://www.notion.com/blog/how-we-made-notion-available-offline), [Figma](https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma)

## Live cursors and who is here (feature-live-presence)

Avatars show who has the page open, and named cursors show where they are working.

- Brief: Show who has the page open as avatars at the top right, and each person's cursor or selected block with their name and a steady colour. Clicking an avatar jumps to them; fade idle cursors, remove people who disconnect, collapse to '+N' beyond five, and add a setting to hide cursors. When the connection drops, say so and keep local edits; on phones show avatars only.
- Suits: Boards, documents and plans that a team edits in the same meeting.
- Not for: Personal tools and records that one person edits at a time.
- Do: Pair each cursor colour with a name, and let people hide cursors.
- Avoid: Showing who is viewing a page without telling them that they are visible.
- Check: Open the page in two browsers: both avatars appear within 2 seconds and vanish within 30 seconds after one closes. Names, not colour alone, identify people. There is a setting to hide cursors. Movement stops under prefers-reduced-motion or updates without animation.
- Work: large. Needs a realtime server or a paid service, plus conflict rules.
- Goes with: feature-comments, layout-canvas, layout-document
- But: Moving cursors distract, and some people do not want to be watched. With many visitors the screen fills up.
- Also called: multiplayer, real-time collaboration, presence
- Seen in: [Figma](https://help.figma.com/hc/en-us/articles/360040322673-Present-to-collaborators-using-spotlight), [tldraw](https://tldraw.dev/), [Liveblocks](https://liveblocks.io/docs/products/sync/presence)
- Sources: [Liveblocks](https://liveblocks.io/docs/products/sync/presence), [Figma](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/), [tldraw](https://tldraw.dev/)

## Comments on anything (feature-comments)

People attach a comment to a word, a cell, a shape or a point on the page, and discuss it there until it is resolved.

- Brief: Let people select text or click an object and start a comment thread there, with replies, @mentions, resolve and reopen. Show markers in place and threads in a right column, plus a list filtered by open and resolved. Keep a thread with the original quote if its target is removed, notify mentioned people with a deep link, save drafts, show a failed comment with Retry, and use a bottom sheet on phones.
- Suits: Work that is reviewed by others before it is final.
- Not for: Private data with one owner, or public pages without moderation.
- Do: Let threads be resolved and reopened, and keep a comment when its target is deleted.
- Avoid: Deleting the discussion when the commented text changes.
- Check: Comments can be added and read by keyboard. The marked text is linked to its thread (aria-details or a button with a name). Resolve hides it and Reopen brings it back. Deleting the text keeps the thread with the old quote. A mention sends a notification with a link to the exact place.
- Work: medium. Anchoring to changing content and notifications are the main cost.
- Goes with: feature-live-presence, feature-share-link, layout-document
- But: Comments lose their place when the text is rewritten. Long threads hide decisions. Without notifications nobody answers.
- Also called: inline comments, annotations, threads
- Seen in: [Figma](https://help.figma.com/hc/en-us/articles/360039825314-Guide-to-comments-in-Figma), [Vercel](https://vercel.com/docs/comments), [Google Docs](https://support.google.com/docs/answer/65129?hl=en), [Notion](https://www.notion.com/help/comments-mentions-and-reminders)
- Sources: [Vercel](https://vercel.com/docs/comments), [Figma](https://help.figma.com/hc/en-us/articles/360039825314-Guide-to-comments-in-Figma), [Notion](https://www.notion.com/help/comments-mentions-and-reminders)

## Version history (feature-version-history)

Every change is kept. People can look at an earlier version, see who changed what, and restore it.

- Brief: Keep a version each time someone pauses editing and each time AI changes the content; show them in a side list grouped by day with author and time, and let people name one. Selecting a version shows it read-only with additions and removals marked by more than colour; restoring adds a new version. State how long history is kept, show a loading and an empty state, and on phones open the list as its own screen.
- Suits: Shared documents, designs, settings and anything AI may rewrite.
- Not for: Short-lived data and messages, and personal data that must really be erased.
- Do: Make restoring create a new version, so that it can be undone too.
- Avoid: Overwriting the current version without a trace when an old one is restored.
- Check: Open an old version: it is read-only and dated. Restore it, then restore the previous current one: nothing is lost. Added and removed text differ by more than colour. Edits made by AI name the AI and the person who asked. The limit on how far back it goes is stated.
- Work: medium. Storing copies is easy; readable differences are not.
- Goes with: feature-undo, layout-chat-document, feature-ai-activity-log
- But: A list of every autosave is unreadable, so versions need grouping and names. Products limit how far back people can go, often by plan.
- Also called: revision history, restore points
- Seen in: [Figma](https://help.figma.com/hc/en-us/articles/360038006754-View-a-file-s-version-history), [Google Docs](https://support.google.com/docs/answer/190843?hl=en), [Notion](https://www.notion.com/help/duplicate-delete-and-restore-content), [Airtable](https://support.airtable.com/articles/3516802427-record-level-revision-history-in-airtable)
- Sources: [Figma](https://help.figma.com/hc/en-us/articles/360038006754-View-a-file-s-version-history), [Notion](https://www.notion.com/help/duplicate-delete-and-restore-content), [Airtable](https://support.airtable.com/articles/3516802427-record-level-revision-history-in-airtable)

## Undo instead of 'Are you sure?' (feature-undo)

The action happens at once, and an Undo button stays for a while.

- Brief: Replace confirmation dialogs for reversible actions with immediate action plus Undo. Show a message at the bottom with what happened and an Undo button for at least 10 seconds, support Ctrl/Cmd+Z, put the item back in its old position, and keep deleted items in a trash for 30 days. Announce the message to screen readers without moving focus; keep a confirmation that names the loss for actions that cannot be undone.
- Suits: Frequent, reversible actions such as archive, move, delete and send.
- Not for: Payments, permanent erasure and changes to access rights.
- Do: Use undo for reversible actions, and a confirmation only for the ones that cannot be reversed.
- Avoid: Asking 'Are you sure?' before every routine deletion.
- Check: Delete an item, press Ctrl/Cmd+Z or Undo: it returns to the same place with its data. The message is announced (role=status), stays at least 10 seconds or until dismissed, and does not take focus. A trash or history offers recovery later. Irreversible actions name what will be lost.
- Work: medium. Needs delayed or reversible operations on the server.
- Goes with: feature-optimistic, feature-bulk-actions, feature-version-history
- But: Some things cannot be undone: payments, messages already read, deletion for legal reasons. Keep a confirmation there. A message that vanishes in 5 seconds is too short for some people.
- Also called: undo toast, undo send
- Seen in: [Gmail](https://support.google.com/mail/answer/2819488?hl=en), [Linear](https://linear.app/docs/delete-archive-issues), [Notion](https://www.notion.com/help/duplicate-delete-and-restore-content)
- Sources: [Gmail Help](https://support.google.com/mail/answer/2819488?hl=en), [Nielsen Norman Group](https://www.nngroup.com/articles/user-control-and-freedom/), [Linear](https://linear.app/docs/delete-archive-issues)

## Multi-select with an action bar (feature-bulk-actions)

Selecting several items brings up a bar with the count and the actions that apply to all of them.

- Brief: Add checkboxes to the list, with Shift+click ranges, a mixed-state header checkbox and Escape to clear. While anything is selected, show a floating bar with the exact count and only the actions valid for all of them; offer 'select all N results' separately from this page. Report partial failures by item, allow one undo for the batch, and on phones start selection with a Select button.
- Suits: Lists that people tidy or process in groups: orders, staff, files, mail.
- Not for: Lists of a few items, or actions that need separate input for each one.
- Do: Show how many items are selected, and say whether 'all' means this page or everything.
- Avoid: Keeping items selected out of sight after the page or filter has changed.
- Check: Shift+click and Shift+arrow select a range; Escape clears. The header checkbox has the mixed state. The bar text states the exact count. After a partly failed action, the failed items stay selected with a reason. One undo reverts the whole batch. On touch, selection starts from a visible Select button.
- Work: medium. The bar is simple; ranges, all-pages selection and partial failure are not.
- Goes with: feature-undo, layout-grid, feature-keyboard-shortcuts
- But: 'Select all' is ambiguous when there are more pages. A mistake now affects many items, so undo matters more.
- Also called: bulk actions, batch edit
- Seen in: [Shopify admin](https://shopify.dev/docs/api/app-home/latest/patterns/compositions/index-table), [SmartHR](https://smarthr.design/products/design-patterns/table-bulk-action/), [Linear](https://linear.app/docs/creating-issues)
- Sources: [SmartHR Design System](https://smarthr.design/products/design-patterns/table-bulk-action/), [Shopify](https://shopify.dev/docs/api/app-home/latest/patterns/compositions/index-table), [Linear](https://linear.app/docs/creating-issues)

## Drag to reorder (feature-drag-reorder)

People pick up an item and drop it in a new place, and there is another way to do the same.

- Brief: Make the list reorderable by dragging a visible handle, with a line showing where the item will land. Offer the same through a menu with Move up, Move down and Move to top, and through the keyboard: Space to pick up, arrows to move, Space to drop, Escape to cancel. Announce the new position, save at once with undo, roll back on failure, scroll near the edges, and require a long press or the handle on touch.
- Suits: Priorities, playlists, menus, form builders and any short hand-made order.
- Not for: Long lists with a natural order such as date or name.
- Do: Provide a way without dragging: Move up and Move down, or 'Move to position'.
- Avoid: Relying on dragging alone.
- Check: Every reorder can be done with single clicks and by keyboard (WCAG 2.2, 2.5.7). The handle is a button of at least 24x24 CSS px with a name. The new position is announced. Escape during a drag cancels it. Scrolling a phone list does not start a drag.
- Work: medium. Libraries handle dragging; the alternatives need separate work.
- Goes with: layout-board, feature-undo
- But: Dragging is impossible or painful for some people and awkward in long lists. WCAG 2.2 therefore requires an alternative at level AA.
- Also called: drag and drop, sortable list
- Seen in: [Notion](https://www.notion.com/help/boards), [SmartHR](https://smarthr.design/products/design-patterns/drag-and-drop/), [Trello](https://trello.com/guide/trello-101)
- Sources: [W3C](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html), [Atlassian Design System](https://atlassian.design/components/pragmatic-drag-and-drop/accessibility-guidelines), [SmartHR Design System](https://smarthr.design/products/design-patterns/drag-and-drop/)

## Search as you type (feature-instant-search)

Results appear and change with each letter, with recent items shown before typing.

- Brief: Add search that updates while typing, after a pause of about 150ms, and ignores input during Japanese conversion. Show recent items before typing, group results by type, mark the matching letters, and tolerate small typos. Discard late answers, keep the old results visible while loading, support arrows, Enter and Escape, announce the count, suggest something when nothing matches, and use a full-screen search on phones.
- Suits: Apps with hundreds of items or more that people know by name.
- Not for: Small sets that fit on a screen, and costly searches that take seconds.
- Do: Wait for a short pause, ignore input during conversion, and drop answers that arrive late.
- Avoid: Letting an older, slower answer replace the results of the latest text.
- Check: Type fast on a slow connection: the final results match the final text. Results appear within 300ms of a pause on a normal connection. The box follows the ARIA combobox pattern, and the number of results is announced. Nothing is searched while event.isComposing is true. Escape clears.
- Work: medium. The box is easy; ranking, typos and Japanese text need a search engine.
- Goes with: feature-command-menu, feature-natural-filter
- But: Each letter can mean a request, so cost and order of answers need care. During Japanese conversion, half-typed kana give useless results.
- Also called: instant search, typeahead
- Seen in: [Notion](https://www.notion.com/help/search), [Linear](https://linear.app/docs/search), [Stripe](https://docs.stripe.com/dashboard/search), [Algolia InstantSearch](https://www.algolia.com/doc/guides/building-search-ui/what-is-instantsearch/js)
- Sources: [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), [Notion](https://www.notion.com/help/search), [Linear](https://linear.app/docs/search)

## Sign in with a passkey (feature-passkey)

People sign in with a fingerprint, face or device PIN. There is no password to type.

- Brief: Add passkey sign-in next to the existing method; offer saved passkeys in the email field's autofill, and after a normal sign-in suggest creating one with 'Not now' as an equal choice. Handle a cancelled prompt and an unsupported browser quietly by falling back. In settings, list passkeys with device name and last use, allow several and removal, and require a second way to recover the account.
- Suits: Any app with accounts, above all those holding money or personal data.
- Not for: Kiosks and shared devices, and tools that need no account at all.
- Do: Offer saved passkeys in the email field's autofill, and suggest creating one after a normal sign-in.
- Avoid: Leaving only one passkey and no recovery method.
- Check: The email input has autocomplete='username webauthn'. Cancelling the system prompt returns to the form without an error state. Another sign-in method and a recovery path exist. Settings list, name and remove passkeys. Pasting into password and code fields is allowed.
- Work: medium. Libraries handle the protocol; recovery and support need design.
- Goes with: feature-try-first, layout-wizard
- Trend: rising
- But: Account recovery becomes the weak point. Shared computers and moving between systems still confuse people. The numbers come from companies that promote passkeys.
- Also called: WebAuthn, passwordless
- Seen in: [Mercari](https://engineering.mercari.com/en/blog/entry/20230810-mercaris-passkey-adoption/), [GitHub](https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys), [Money Forward Cloud](https://biz.moneyforward.com/support/news/20261124.html), [Google](https://blog.google/innovation-and-ai/technology/safety-security/google-passkeys-update-april-2024/)
- Sources: [Mercari Engineering](https://engineering.mercari.com/en/blog/entry/20230810-mercaris-passkey-adoption/), [FIDO Alliance](https://fidoalliance.org/celebrating-world-passkey-day-2025-showcase-of-real-world-passkey-deployments/?lang=ja), [FIDO Alliance](https://fidoalliance.org/passkey-index-2025/)

## Light, dark or follow the system (feature-theme-switch)

A setting with three choices: light, dark and the same as the device.

- Brief: Add a theme setting with Light, Dark and System, defaulting to System. Define all colours as named variables with a value per theme, and set the theme before the first paint so there is no flash. Set color-scheme, adjust charts, images, shadows and focus rings for dark, check text at 4.5:1 in both, follow device changes live, remember the choice, and respect forced colours.
- Suits: Tools used for long hours or at night, and developer tools.
- Not for: Short-visit sites with one strong brand look, where a second theme is only upkeep.
- Do: Offer three choices, start with the system setting, and apply it before the first paint.
- Avoid: Flashing a white page before the dark theme loads.
- Check: Reload in dark: no light frame appears. Changing the device setting changes the app when System is chosen. Text is at least 4.5:1 in both themes. color-scheme is set so that scrollbars and form fields match. The choice survives sign-out on the same device.
- Work: small. Small if colours are variables from the start, medium later.
- Goes with: layout-sidebar-inset, layout-workbench
- But: Dark is not better for the eyes in general. NN/g's review found that people with normal vision read better in light mode. Two themes double the contrast checks.
- Also called: dark mode toggle, theme picker
- Seen in: [GitHub](https://docs.github.com/en/get-started/accessibility/managing-your-theme-settings), [Linear](https://linear.app/docs/account-preferences), [Slack](https://slack.com/intl/ja-jp/help/articles/205166337-Slack-%E3%81%AE%E3%83%86%E3%83%BC%E3%83%9E%E3%82%92%E5%A4%89%E6%9B%B4%E3%81%99%E3%82%8B)
- Sources: [GitHub Docs](https://docs.github.com/en/get-started/accessibility/managing-your-theme-settings), [Nielsen Norman Group](https://www.nngroup.com/articles/dark-mode/), [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)

## Use it first, sign up later (feature-try-first)

The app opens ready to use. An account is asked for only when something needs one, such as saving or sharing.

- Brief: Open the app directly on a usable screen with one example and no dialog; store guest work in the browser and say so. Ask for an account only when the person saves elsewhere, shares or invites, keep 'continue without an account' available, and move the guest's work into the account after sign-up. Limit costly actions with a clear message, and handle cleared browser storage and private windows.
- Suits: Editors, converters, planners and anything whose value shows in a minute.
- Not for: Services that are useless without personal data, such as banking.
- Do: Carry the guest's work into the new account without asking.
- Avoid: Interrupting the first minute of use with a sign-up dialog.
- Check: Open the app in a private window: the main task can be done with no account. Create something, sign up: it is still there. The page says where guest work is stored and when it is deleted. Closing the sign-up card returns to the work.
- Work: medium. Guest storage, carry-over and abuse limits add work.
- Goes with: feature-passkey, feature-offline-sync, layout-canvas
- But: Open use invites abuse and costs money, most of all with AI. Work made as a guest is lost if it is not carried over. OpenAI may use what guests type for training unless they opt out.
- Also called: no login wall, guest mode, deferred sign-up
- Seen in: [Excalidraw](https://plus.excalidraw.com/), [ChatGPT](https://openai.com/index/start-using-chatgpt-instantly/), [VS Code for the Web](https://code.visualstudio.com/docs/remote/vscode-web)
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/login-walls/), [OpenAI](https://openai.com/index/start-using-chatgpt-instantly/), [Excalidraw](https://plus.excalidraw.com/)

## Screens that morph into each other (feature-view-transition)

An item in a list grows into its detail page, and shrinks back when people return.

- Brief: When someone opens an item from a list, morph its image or title into the detail page with the browser's View Transitions, 200 to 300ms, and reverse it on Back. Animate only one or two shared elements and cross-fade the rest; if motion is reduced, use a short fade or nothing; if the browser lacks support, just change the page. Never block input, avoid duplicate names, and test with slow images.
- Suits: Galleries, shops, media and list-to-detail flows with images.
- Not for: Dense work tools where people switch screens hundreds of times a day.
- Do: Animate one shared element for 200 to 300ms, and use a plain cut when motion is reduced or unsupported.
- Avoid: Making people wait for an animation before they can read or click.
- Check: With prefers-reduced-motion: reduce nothing moves across the screen. With startViewTransition missing the page still changes. Each view-transition-name is unique on the page. Back reverses the movement. Total time is at most 300ms, and a click during it is not lost.
- Work: small. Built into browsers; naming elements and back navigation need care.
- Goes with: layout-feed, layout-list-detail
- Trend: rising
- But: It delays every visit if it is slow. Motion makes some people ill. redBus reported 7% more sales, but it improved response speed at the same time, so the share of the transition is unknown.
- Also called: view transitions, shared element transition
- Seen in: [redBus](https://developer.chrome.com/blog/view-transitions-case-studies), [CyberAgent](https://developer.chrome.com/blog/view-transitions-case-studies), [React](https://react.dev/reference/react/ViewTransition)
- Sources: [Chrome for Developers](https://developer.chrome.com/blog/view-transitions-in-2025), [Chrome for Developers](https://developer.chrome.com/blog/view-transitions-case-studies), [W3C](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

## Share by link (feature-share-link)

One Share button gives a link and says exactly who can open it and what they can do.

- Brief: Add a Share button that opens a panel with invite by email, a clear sentence on who can open the link, a role (view, comment, edit), an optional end date, and Copy link with a 'Copied' confirmation. Default to invited people only; visitors without an account get a clean read-only page that works on phones. Allow turning the link off, show a friendly page for dead links, and list active links in settings.
- Suits: Anything shown to people outside the app: documents, designs, results, AI output.
- Not for: Health, legal or salary data, where named access is needed.
- Do: State in words who can open the link, and start with the narrowest choice.
- Avoid: Making something public as a side effect of copying its link.
- Check: Open the link signed out: the page matches the stated access. Turning the link off makes it fail with a clear page within a minute. The Copied state is announced. Titles and previews of private items do not appear in link previews. Settings list all active links.
- Work: medium. The panel is small; permissions on every request are the real work.
- Goes with: feature-link-embeds, feature-comments, layout-document
- But: Links get forwarded. An 'anyone with the link' page can leak private data, and people forget what they shared. A list of active links and an end date help.
- Also called: public link, copy link, publish to web
- Seen in: [Figma](https://help.figma.com/hc/en-us/articles/360040531773-Share-files-and-prototypes), [Notion](https://www.notion.com/help/sharing-and-permissions), [esa](https://docs.esa.io/posts/110), [ChatGPT](https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt)
- Sources: [Notion](https://www.notion.com/help/sharing-and-permissions), [OpenAI](https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt), [esa](https://docs.esa.io/posts/110)

## Paste a link, get the thing (feature-link-embeds)

A pasted link becomes a title card, a small chip or a live embed such as a video, map or design file.

- Brief: When someone pastes a URL into the editor, keep it as a link and offer Chip, Card or Embed. Fetch title, icon and image on the server, not in the reader's browser, and store them; load video and map embeds only after a click, in a sandboxed iframe with a title. Fall back to a plain card when a site blocks embedding or fails, never show previews of private pages, and keep embeds within the width on phones.
- Suits: Documents, chat, posts and knowledge bases that point to other tools.
- Not for: Pages with strict privacy rules or a tight speed budget.
- Do: Let people change the form or go back to a plain link, and load heavy embeds only on request.
- Avoid: Running third-party frames without a sandbox or a title.
- Check: Paste a video, a document and an unknown site: each gives a sensible result, and undo restores the plain URL. Every iframe has a title, loading=lazy and a sandbox. No third-party request happens before consent where consent is required. A blocked embed falls back to a card.
- Work: medium. Safe fetching, caching and fallbacks take most of the time.
- Goes with: layout-document, feature-slash-menu, feature-share-link
- But: Embeds load other companies' code, slow the page and may track visitors. Some sites forbid embedding. Previews can reveal private titles.
- Also called: embeds, unfurl, link preview, smart chips
- Seen in: [Notion](https://www.notion.com/help/embed-and-connect-other-apps), [Google Docs](https://support.google.com/docs/answer/10710316?hl=en), [Zenn](https://zenn.dev/zenn/articles/markdown-guide), [Figma](https://help.figma.com/hc/en-us/articles/360039827134-Embed-files-and-prototypes)
- Sources: [oEmbed](https://oembed.com/), [Notion](https://www.notion.com/help/embed-and-connect-other-apps)

## AI suggestions while you type (feature-ai-inline)

Grey text shows a likely continuation. Tab accepts it, and typing on ignores it.

- Brief: In the text editor, show one AI continuation as grey text after a short pause; Tab accepts, Ctrl/Cmd+Right accepts one word, Escape hides, and typing simply continues. Never delay typing, never change existing text, and show nothing during Japanese conversion, when there is no good suggestion, or when the service fails. Undo removes the accepted text in one step; add an off switch, and an on-screen Accept button on phones.
- Suits: Repetitive writing: code, support replies, routine mail, product descriptions.
- Not for: Exams, legal wording and personal writing, where the person's own words matter.
- Do: Accept with Tab, dismiss with Escape, and give a switch to turn it off.
- Avoid: Changing text that the person has already written without asking.
- Check: Typing any other character removes or updates the suggestion with no delay in typing. Tab still moves focus when nothing is suggested. Nothing shows during Japanese conversion. A screen reader user can hear or turn off suggestions. Accepted text is undone in one step.
- Work: medium. Speed, cancelling old requests and cost control are the hard parts.
- Goes with: layout-document, layout-workbench, feature-undo
- But: Speed claims conflict. A trial with a small coding task found 55.8% faster work with Copilot. METR's 2025 trial, covering AI tools in general, found experienced developers 19% slower. Suggestions also steer what people write.
- Also called: ghost text, autocomplete, next edit suggestion
- Seen in: [Gmail Smart Compose](https://support.google.com/mail/answer/9116836?hl=en), [Grok Build Tab (from Cursor docs)](https://docs.grok.com/build/agents-window/help/ai-features/tab), [Zed](https://zed.dev/docs/ai/edit-prediction), [GitHub Copilot](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-in-ides)
- Sources: [arXiv](https://arxiv.org/abs/2302.06590), [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), [Gmail Help](https://support.google.com/mail/answer/9116836?hl=en)

## AI chat beside the work (feature-ai-side-chat)

A chat opens in a side panel, knows what is on the screen, and can put its answer into the work.

- Brief: Add an assistant panel on the right, 360px wide, opened by a button and a shortcut; show as a removable chip what it can see (this page, the selected text). Stream answers with a Stop button, and offer Insert, Replace and Copy; show changes before applying and undo them in one step. Use the person's own permissions, keep the conversation when closed, explain failures with Retry, start with three examples for this screen, and use a sheet on phones.
- Suits: Apps whose content people want to question, summarise or rework.
- Not for: Small apps with a few fixed actions.
- Do: Show what the assistant is looking at, and let people remove it.
- Avoid: Letting the chat change the work without showing the change.
- Check: The panel opens with a shortcut, keeps its conversation when closed, and names the current context. An inserted change is marked and undone in one step. Stop works while answering. With no permission or no connection, it says so and the rest of the app still works.
- Work: medium. The panel is simple; context, permissions and safe edits are not.
- Goes with: feature-ai-sources, feature-ai-plan, layout-three-pane
- But: It takes 340px or more of the work area. People may not know what the assistant can see. For a known action, a button is quicker than a conversation.
- Also called: AI side panel, copilot panel, assistant sidebar
- Seen in: [Gmail and Google Docs](https://support.google.com/mail/answer/14355636?hl=en), [Linear](https://linear.app/docs/linear-agent), [Notion](https://www.notion.com/help/notion-agent), [VS Code](https://code.visualstudio.com/docs/chat/chat-overview)
- Sources: [PostHog](https://posthog.com/docs/posthog-ai), [Gmail Help](https://support.google.com/mail/answer/14355636?hl=en), [Linear](https://linear.app/docs/linear-agent)

## Answers as small interfaces (feature-ai-generated-ui)

Instead of only text, the AI answers with a chart, a form, a map or a card that people can operate.

- Brief: Let the assistant answer with interface parts from a fixed set I define: table, chart, choice list, date picker, form, confirmation card. The model returns data that is checked against a schema, never code. Always include a short text answer, reserve the height while loading, fall back to text when the data is invalid, make every part usable by keyboard and at 360px, and write the person's choice back into the conversation.
- Suits: Assistants that help people choose, compare, fill in or adjust something.
- Not for: Repeated tasks, where a stable screen that people can learn is better.
- Do: Let the AI choose from tested components, and always send a text version too.
- Avoid: Running interface code written by the model with access to the person's data.
- Check: Each generated card works by keyboard, has labels and passes the same contrast rules as the app. Malformed output shows text, not a broken box. The card's choices are recorded in the conversation. Cards keep the app's fonts and colours. Third-party cards run in a sandboxed frame.
- Work: large. Each part must be built, described to the model and tested.
- Goes with: layout-chat-document, feature-connectors, feature-ai-plan
- Trend: rising
- But: An interface that changes each time cannot be learned. Google says its version can take a minute or more and is sometimes wrong. A fixed set of designed parts is safer than free generation.
- Also called: generative UI, interactive cards, MCP Apps
- Seen in: [Gemini](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/), [ChatGPT apps](https://developers.openai.com/plugins/concepts/ui-guidelines), [Vercel AI SDK](https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces)
- Sources: [Google Research](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/), [Model Context Protocol](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)

## Plan first, then approval (feature-ai-plan)

Before it acts, the AI lists the steps it intends to take. The person edits, approves or rejects them.

- Brief: Before the assistant changes anything, have it show a plan: numbered steps with what each one affects, and a tag on steps that cannot be undone. The person can edit, remove or reorder steps, then approve or cancel; nothing runs without an answer. During the run, tick off steps, stop on failure with choices to retry, skip or end, ask again if the plan has to change, and make the card work at 360px and by keyboard.
- Suits: Agents that change many things, spend money or contact people.
- Not for: Quick reversible help, where undo is enough.
- Do: Mark the steps that cannot be undone, and ask again only for those.
- Avoid: Starting the work while the plan still waits for an answer.
- Check: Before approval no data changes. Steps can be edited, removed and reordered by keyboard. No answer means no action, or the time limit is stated in the card. Work that leaves the plan stops and asks. The finished plan shows done, skipped and failed per step.
- Work: medium. The card is easy; holding an agent to its plan is harder.
- Goes with: feature-ai-activity-log, feature-ai-side-chat, feature-undo
- But: Approval turns into a reflex if every small step asks. Some tools do not wait: Jules approves its own plan after a time limit if nobody answers. A plan can also differ from what is really done.
- Also called: plan mode, human in the loop, approve before running
- Seen in: [Grok Build (from Cursor docs)](https://docs.grok.com/build/agents-window/agent/plan-mode), [Lovable](https://docs.lovable.dev/features/plan-mode), [Jules](https://jules.google/docs/review-plan/), [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/)
- Sources: [Grok Build docs (cursor.com redirects here)](https://docs.grok.com/build/agents-window/agent/plan-mode), [Lovable](https://docs.lovable.dev/features/plan-mode), [Google Jules](https://jules.google/docs/review-plan/)

## Log of what the agent did (feature-ai-activity-log)

A running list shows each step the agent takes, with its result, and people can stop or steer it.

- Brief: While the agent works, show a panel with a status line (step, elapsed time), Stop, and a list of actions in plain words with results and links to anything read or changed. Collapse details, open them on click, and let the person send a correction during the run; keep the log after it ends with a summary, changed items and undo. Notify when it finishes or needs an answer, show failures at the step where they happened, and make it readable on phones.
- Suits: Agents that work for longer than a few seconds or change shared data.
- Not for: Single quick answers.
- Do: Log real actions with links to what changed, and keep Stop visible.
- Avoid: Showing only 'Thinking...' for work that takes more than about ten seconds.
- Check: Stop ends the run within a few seconds and says what was already done. The log survives a reload and can be opened later. Every changed record is linked. New rows are announced politely, and the panel does not scroll while someone reads. Failures show the step and the reason.
- Work: medium. Needs structured events from the agent and stored history.
- Goes with: feature-ai-plan, layout-workbench, feature-version-history
- But: Raw logs are too long to read, so a summary has to come first. The model's own account of its reasoning may not match what it did, so record the actions themselves.
- Also called: agent timeline, session log, progress view
- Seen in: [GitHub Copilot agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents), [Devin](https://docs.devin.ai/work-with-devin/devin-session-tools), [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/), [Linear](https://linear.app/changelog/2026-03-12-ui-refresh)
- Sources: [GitHub Docs](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents), [Devin (Cognition)](https://docs.devin.ai/work-with-devin/devin-session-tools), [OpenAI](https://openai.com/index/introducing-chatgpt-agent/)

## Source links on AI answers (feature-ai-sources)

Small numbered marks in an answer open the exact source, down to the quoted passage.

- Brief: Put a small numbered mark after each claim in an AI answer. Hover, focus or tap shows the source title, date and the quoted passage; opening it goes to that passage; list only sources that were used. Mark sentences without a source, say so when nothing was found instead of guessing, handle deleted or restricted sources, check that the quote exists in the source before showing it, and keep marks at least 24px for touch.
- Suits: Research, support, legal, medical and internal knowledge search.
- Not for: Drafting and brainstorming, where nothing is claimed as fact.
- Do: Link each claim to the passage that supports it, and mark claims that have none.
- Avoid: Adding a list of links that the answer did not use.
- Check: Each mark is a link or button with a name such as 'Source 2, title'. The quoted text is found in the source. Opening a source does not lose the answer. A dead source says so. Marks work by touch and keyboard. Uploaded files open at the right page.
- Work: medium. Showing marks is easy; making them point at the right passage is hard.
- Goes with: feature-ai-side-chat, layout-chat-document
- But: A citation is not proof. OpenAI warns that results and citations can be incomplete, outdated or wrong. Few people open sources, and marks can make weak answers look solid.
- Also called: citations, grounded answers
- Seen in: [Gemini Notebook (NotebookLM)](https://support.google.com/gemininotebook/answer/16179559?hl=en), [ChatGPT search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), [Perplexity](https://docs.perplexity.ai/docs/cookbook/articles/streaming-citations/README)
- Sources: [Google](https://support.google.com/gemininotebook/answer/16179559?hl=en), [OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), [Perplexity](https://docs.perplexity.ai/docs/cookbook/articles/streaming-citations/README)

## Voice input (feature-voice-input)

A microphone in the text box turns speech into text. Some apps add a full spoken conversation.

- Brief: Add a microphone button to the text box; ask for permission only when it is pressed; while listening, show a red dot, a level meter, a timer, live text, Cancel and Done. Insert the text at the cursor without removing what is there, let the person edit it, and never send automatically. Handle blocked permission, silence, no connection and unsupported browsers with a short message, and stop when the tab is hidden.
- Suits: Phone use, notes in the field, long prompts, and people who find typing hard.
- Not for: Private data in public places, and exact codes or numbers.
- Do: Put the words in the box for checking, and send only when the person presses Send.
- Avoid: Recording without a clear sign on the screen.
- Check: Permission is asked only after the microphone is pressed. Recording shows a sign and a timer and stops when the tab is hidden. Escape cancels. The existing text in the box is kept. If permission is denied or the network fails, typing still works and the reason is shown. The button has a name and a pressed state.
- Work: medium. Browser support varies, so a speech service is often needed.
- Goes with: layout-chat-document, feature-ai-side-chat
- But: Useless in open offices and noisy places. Names and Japanese homophones are often wrong. OpenAI does not accept spoken approval for actions, only on-screen controls.
- Also called: dictation, voice mode
- Seen in: [VS Code](https://code.visualstudio.com/docs/configure/accessibility/voice), [ChatGPT](https://help.openai.com/en/articles/20001274-chatgpt-voice), [Claude](https://support.claude.com/en/articles/11101966-use-voice-mode), [Google Docs](https://support.google.com/docs/answer/4492226?hl=en)
- Sources: [Visual Studio Code](https://code.visualstudio.com/docs/configure/accessibility/voice), [OpenAI](https://help.openai.com/en/articles/20001274-chatgpt-voice), [Google Docs Help](https://support.google.com/docs/answer/4492226?hl=en)

## Choose the model or the effort (feature-model-picker)

A small control in the prompt box chooses between a quick answer and a slower, deeper one, or between models.

- Brief: Put a small control in the prompt box with 'Auto' as the default and three levels named by result: Quick, Balanced, Deep. Next to each show the usual waiting time and relative cost; hide the model list behind one more click. Remember the choice per conversation, show what produced each answer, explain options the plan does not include, fall back with a notice if a model is down, and support keyboard and phones.
- Suits: AI tools for frequent users whose requests vary a lot in difficulty.
- Not for: Apps where AI does one fixed job.
- Do: Describe choices by speed, quality and cost, and start with an automatic choice.
- Avoid: Listing model names and version numbers with no explanation.
- Check: A new user can send a message without opening the picker. Each option says what it is good for and what it costs. The choice in use is visible before sending, and each answer says what produced it. An option that is not available on the plan explains why. The menu works by keyboard.
- Work: small. A menu and a request parameter; honest time and cost text needs data.
- Goes with: layout-chat-document, feature-usage-meter
- But: Most people cannot tell models apart by name. A long list pushes the maker's problem onto the user. Notion, for example, offers 'Auto'.
- Also called: model selector, thinking level, effort slider
- Seen in: [ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt), [GitHub Copilot Chat](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model), [Notion](https://www.notion.com/help/notion-agent), [Replit](https://docs.replit.com/features/agent/overview)
- Sources: [OpenAI](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt), [Anthropic](https://platform.claude.com/docs/en/build-with-claude/effort), [Notion](https://www.notion.com/help/notion-agent)

## Connect other apps to the AI, and yours to theirs (feature-connectors)

A page lists services the AI may read or act in. In the other direction, the app offers its own MCP server so outside assistants can use it.

- Brief: Add a Connections page; each service shows what it can read and what it can change, as separate switches, with 'ask before changes' on by default, plus last use, Reconnect and Disconnect. Ask for the smallest access and only when it is first needed; treat text from connected services as data, not instructions. Also offer an MCP server for this app that respects each user's permissions, with a read-only mode and a log of calls.
- Suits: AI features that need the person's data, and tools that want to be used from any assistant.
- Not for: Apps with no outside data, or with data that must not leave.
- Do: Separate reading from changing, and ask before each change by default.
- Avoid: Asking for full access to a service in order to read one file.
- Check: Each connection shows what it can read and change, when it was last used, and a Disconnect that removes the token. A change asks first and names the target. An expired sign-in shows Reconnect in place. The app's own MCP server uses the person's permissions and has a read-only option.
- Work: large. Sign-in, token storage, permissions and injection safety all matter.
- Goes with: feature-ai-side-chat, feature-ai-plan, feature-ai-activity-log
- Trend: rising
- But: Each connection widens what can leak or be changed by mistake. Text from a connected service can carry hidden instructions. Read access and write access should be separate choices.
- Also called: MCP, integrations, apps
- Seen in: [Claude](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), [ChatGPT](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt), [kintone](https://github.com/kintone/mcp-server), [Linear](https://linear.app/docs/mcp), [Notion](https://www.notion.com/help/notion-mcp)
- Sources: [Model Context Protocol](https://blog.modelcontextprotocol.io/posts/2025-11-25-first-mcp-anniversary/), [Anthropic](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), [Cybozu](https://github.com/kintone/mcp-server)

## Filter in plain words (feature-natural-filter)

People type 'late orders from Osaka last month', and the app turns it into ordinary filters they can see and change.

- Brief: Let people describe a filter in plain words above the list; convert it to the app's normal filters, show each as an editable chip, and apply them at once with a result count. Allow only existing fields and values, ask about vague words with a chip menu, report parts that could not be used, resolve words like 'last month' to exact dates in the person's time zone, and fall back to keyword search on failure. Keep the manual filter menu.
- Suits: Data with many fields that people query in changing ways.
- Not for: Lists with three or four fixed filters.
- Do: Turn the sentence into visible, editable filters.
- Avoid: Showing only a result list with no sign of how the words were understood.
- Check: After a request, every condition appears as a chip that can be edited or removed, and the same filter can be built by hand. Unknown words are reported. The model returns only fields that exist. The URL holds the filters, not the sentence. If the AI is unavailable, keyword search still works.
- Work: medium. Works if filters already exist as data; needs a set of test sentences.
- Goes with: feature-saved-views, layout-grid, feature-instant-search
- But: The AI can misread a word and return a believable but wrong list. It is slower than two clicks for simple filters. Language support varies: Todoist's helper takes English or Spanish.
- Also called: natural language filters, ask AI search
- Seen in: [Jira](https://support.atlassian.com/jira-software-cloud/docs/use-atlassian-intelligence-to-search-for-work-items/), [Todoist](https://www.todoist.com/help/todoist/features/introduction-to-filters-V98wIH), [Airtable](https://support.airtable.com/articles/1744327578-using-omni-ai-in-airtable), [Google Sheets](https://support.google.com/docs/answer/14356410?hl=en&co=GENIE.Platform%3DDesktop)
- Sources: [Atlassian](https://support.atlassian.com/jira-software-cloud/docs/use-atlassian-intelligence-to-search-for-work-items/), [Todoist](https://www.todoist.com/help/todoist/features/introduction-to-filters-V98wIH), [Airtable](https://support.airtable.com/articles/1744327578-using-omni-ai-in-airtable)

## Usage and limits in view (feature-usage-meter)

The app shows how much of an allowance is used, when it resets, and what happens at the end.

- Brief: Show usage in the account menu as text plus a thin bar: used, total and reset date; add a usage page with a split by feature, use per day, the largest items and an optional spending cap. Warn at 80% with what will happen at the limit, then keep the person's work and offer waiting, a cheaper mode or an upgrade. Show the cost before expensive actions, state how fresh the figure is, handle 'not available yet', and fit it on phones.
- Suits: Products with AI, storage, messages or other metered use.
- Not for: Flat-price tools with no practical limit.
- Do: Say how much is left, when it resets, and what happens when it runs out.
- Avoid: Cutting people off in the middle of a task without a warning.
- Check: The figure in the app matches the invoice. Warnings come before the limit, by default at 75 or 80%. At the limit the work so far is kept and the message gives the date and the choices. A spending cap can be set. The bar has a text value, not only a colour.
- Work: medium. Accurate counting near real time is harder than the bar.
- Goes with: feature-model-picker, layout-dashboard
- But: A meter that is always in sight makes people anxious and use the product less. Invented units such as credits are hard to compare with money.
- Also called: usage meter, credits, spend limit
- Seen in: [Claude](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [Vercel](https://vercel.com/docs/spend-management), [GitHub Copilot](https://docs.github.com/en/copilot/reference/copilot-billing/request-based-billing-legacy/monitor-premium-requests), [Supabase](https://supabase.com/docs/guides/platform/manage-your-usage)
- Sources: [Vercel](https://vercel.com/docs/spend-management), [Anthropic](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [GitHub Docs](https://docs.github.com/en/copilot/reference/copilot-billing/request-based-billing-legacy/monitor-premium-requests)
