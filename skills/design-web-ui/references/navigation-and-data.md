<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Navigation and data

Which pattern to use for moving around and for showing records.

## Sidebar or top bar

Two ways to show the main sections of an app: a list down the left edge, or a row across the top.

- Why: Use a sidebar when there are more than about five sections, when the list will grow, or when people move between sections all day. Do not use it when there are five or fewer sections and the content needs the full width; use a top bar then. A vertical list can grow without shortening labels; a row runs out of width.
- Consider: Use a labelled left sidebar when the app has more than 5 top-level sections; use a top bar for 5 or fewer.
- Avoid: Do not shorten labels, shrink type or merge sections just to fit one row.
- Check: At 1280px width, count top-level links in the main nav element. If it is a horizontal row with more than 5 links, or any link is inside an overflow menu, flag it. Every item must have visible text (non-empty innerText).
- But: The five-item line is a design-system convention, not a measured threshold. The menu experiment had eight people and 1980s screens. No study found compares a sidebar with a top bar in a modern web app.
- Sources: [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/controls/navigationview), [Nielsen Norman Group](https://www.nngroup.com/articles/vertical-nav/), [Human Factors Society (Crossref record)](https://api.crossref.org/works/10.1177/154193128703100705)

## Tabs

Tabs swap between sibling panels in the same place, showing one at a time.

- Why: Use when the content splits into a few clearly named groups and most people need only one of them. Do not use when people must compare panels, read everything in order, or when the labels do not fit one row. Hiding panels saves space only if nobody needs two at once.
- Should: Use one row of short text tabs for sibling views that people read one at a time.
- Avoid: Do not put content people must compare, or sequential steps, behind tabs.
- Check: Each role=tab has aria-selected and aria-controls, exactly one is selected, arrow keys move focus between tabs. At 375px and 1280px all tabs share the same offsetTop (one row).
- But: Guidance is based on usability testing, not published measurements. GOV.UK's caution comes from public services used once; it is less strict for daily tools.
- Sources: [GOV.UK Design System](https://design-system.service.gov.uk/components/tabs/), [Nielsen Norman Group](https://www.nngroup.com/articles/tabs-used-right/), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)

## Breadcrumbs

A short trail of links from the top of the hierarchy down to the current page.

- Why: Use when content is three or more levels deep and people arrive in the middle from search, a notification or a shared link. Do not use in flat apps with one or two levels, in linear flows, or as a history of visited pages.
- Should: Show the hierarchy path above the title on pages three or more levels deep, with the current page last and not linked.
- Avoid: Do not use breadcrumbs as the only navigation or as visit history.
- Check: On a page at depth >= 3, find a nav landmark whose links match the ancestors in URL or route order; the current item is not a link or has aria-current='page'. The trail stays on one line at 375px.
- But: Expert guidance and convention; no measured effect was found for web apps. On small screens a full trail can push content down.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/breadcrumbs/), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)

## Command palette

A keyboard-opened search box that jumps to pages and runs commands.

- Why: Use when people work in the app for hours and there are many destinations or commands. Do not use it as the only route to anything, or in an app people open a few times a year. It speeds up people who already know the names of things and does not help those who do not.
- Consider: Offer a palette (Ctrl/Cmd+K) as a second route in tools used daily, and show each command's shortcut in the results.
- Avoid: Do not make the palette the only way to reach a page or action.
- Check: Press Ctrl/Cmd+K: a dialog with a focused text input opens; Escape closes it and returns focus. For every palette entry, find a visible link or button elsewhere in the app that does the same thing. A visible button must also open the palette.
- But: Evidence is convention plus product experience. No controlled study of command palettes was found. GitHub's case shows both sides: usage looked low enough to plan removal, yet some users depended on it.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/ui-accelerators/), [Visual Studio Code](https://code.visualstudio.com/api/ux-guidelines/command-palette), [GitHub Changelog](https://github.blog/changelog/2025-07-15-upcoming-deprecation-of-github-command-palette-feature-preview/)

## Hidden menu, bottom bar or visible links

When space is short, navigation can hide behind a menu icon, sit in a bar at the bottom, or stay visible.

- Why: Use a bottom bar on phones for three to five equally important destinations. Use a menu icon on small screens when there are more, and keep the most used ones visible beside it. Do not hide navigation on desktop: people use what they can see.
- Should: Keep navigation visible at desktop widths; on phones use a labelled bottom bar for 3-5 main destinations.
- Avoid: Do not put the main navigation behind a menu icon at widths of 1024px or more.
- Check: At 1280px, main nav links are visible without a click (non-zero box, not display:none). At 375px, a bottom bar has 3-5 items, each with visible text. The 1024px cut-off is this guide's choice, not from the study.
- But: The NN/g study is from 2016 and tested six content and shopping sites, not apps. People may recognise the icon more now; no newer study of the same size was found. The 3-5 range is a platform convention.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/hamburger-menus/), [Android Developers](https://developer.android.com/develop/ui/compose/components/navigation-bar)

## Table, list or cards

Three ways to show a set of records: rows and columns, one line per item, or a grid of boxes.

- Why: Use a table when people compare values or act on many records. Use a list when they look for one item by name. Use cards when they browse mixed or image-led items. Do not use cards for uniform records people scan or compare: the values sit in a different place on every card.
- Should: Use a table for records people compare; keep the header row and the name column fixed while scrolling.
- Avoid: Do not use a card grid for records that share the same fields and get compared.
- Check: Records with 3 or more shared fields use a table element with th. Scroll the container: the header row stays at the same top position. The first column is a human-readable name, not an ID. Numeric cells compute to text-align right or end (convention).
- But: The table findings are qualitative and from B2B catalogues. The same Baymard article prefers lists over tables on phones.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/cards-component/), [Nielsen Norman Group](https://www.nngroup.com/articles/data-tables/), [Baymard Institute](https://baymard.com/research-articles/use-product-tables-for-desktop-product-listings)

## Filters and sorting

Filters remove records; sorting reorders them. Results can update at once or after an Apply button.

- Why: Update instantly when results come back fast and people explore. Use an Apply button when queries are slow, on phones, or when people set several conditions at once. Do not leave active filters visible only inside the panel: people lose track of why rows are missing.
- Should: Show every active filter as a removable chip above the results, with a result count and a clear-all action.
- Avoid: Do not refetch on every click when responses are slow.
- Check: Apply 2 filters: 2 removable chips and an updated count appear outside the filter panel; removing one restores rows. Sort a column: exactly one th has aria-sort='ascending' or 'descending'. Reload: filters persist in the URL (this last check is convention).
- But: Most filter research is on shops, not work apps. No source gives a response-time limit for choosing instant updates.
- Sources: [Nielsen Norman Group](https://www.nngroup.com/articles/applying-filters/), [IBM Carbon Design System](https://carbondesignsystem.com/patterns/filtering/), [Baymard Institute](https://baymard.com/blog/how-to-design-applied-filters), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)

## Pagination, infinite scroll or Load more

Three ways to reveal a long list: numbered pages, automatic loading, or a button that adds more.

- Why: Use pagination when people look for a specific record, return to it, or need a position to refer to. Use Load more for browsing lists of a moderate size. Use infinite scroll only for feeds with no goal and no footer. Do not use infinite scroll for search results or work queues.
- Should: Use pagination with a range and total for searchable records; use Load more for browsing.
- Avoid: Do not auto-load endlessly on search results or on pages with a footer.
- Check: Open an item deep in the list, press browser Back: scroll position and page are restored (within 100px). Scroll to the bottom 3 times: the footer is reachable. Auto-loading lists use role='feed' with article children. The page or offset is in the URL.
- But: The evidence is mixed. Infinite scroll wins on items viewed and loses on focus, refinding and footer access. Baymard favours Load more, but only tested shops, around 2016, and gives no task times. Pagination for work apps rests on NN/g's refinding argument, not a measured comparison.
- Sources: [Baymard Institute, Smashing Magazine](https://www.smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons/), [Nielsen Norman Group](https://www.nngroup.com/articles/infinite-scrolling-tips/), [W3C WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/feed/)

## Choosing a chart

The chart type decides which comparison is easy to read.

- Why: Use bars to compare amounts, a line for change over time, a scatter plot for a relationship, and a table when exact numbers matter. Do not use pies, donuts, gauges or 3D when people must judge differences. We read length and position more accurately than angle and area.
- Should: Default to sorted bars for amounts and lines for time, with a zero baseline for bars.
- Avoid: Do not use 3D, gauges, or pies where slices are close in size.
- Check: In the chart config or SVG: no 3D type; no pie or donut with more than 5 slices or with neighbouring slices less than 5 points apart (numbers are this guide's choice); bar axis minimum is 0; a text or table alternative exists.
- But: The perception studies measure reading values from small static charts, not decisions made with a dashboard. A pie can still show one dominant share. Carbon itself includes pie, donut and gauge charts.
- Sources: [ACM CHI 2010](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf), [Nielsen Norman Group](https://www.nngroup.com/articles/dashboards-preattentive/), [IBM Carbon Design System](https://carbondesignsystem.com/data-visualization/simple-charts/)
