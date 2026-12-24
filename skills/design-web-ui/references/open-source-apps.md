<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# How open source apps changed their screens

What moved in the interface of long-lived apps, version by version, and how users took it. For redesigning an app that already has users.

## WordPress admin

The menu started as tabs along the top, moved to a left sidebar in 2.7, then turned dark and flat in 3.8. Version 7.0 kept that skeleton and changed the colours and finish.

- 2008: The main menu is a row of tabs at the top, and the publish box sits on the right.
- 2010: The menu now runs down the left, and grey gradients mark every box and button.
- 2014: The gradients are gone, the sidebar is dark, and the type is larger.
- 2018: The frame is unchanged. The welcome panel puts “Install the Classic Editor” next to the new editor.
- 2026: The layout is the one from 2014. The blue is brighter, the boxes have rounded corners, and the top bar has a command shortcut.
- Why: Two redesigns in one year came from user feedback on clutter. The 3.8 look was built as a separate plugin, MP6, to fix weak contrast and small type. The block editor of 5.0 met resistance, and the old editor stayed available as a plugin.
- Should: Try a large redesign as an opt-in version first, and keep the old way available for a stated period.
- Avoid: Moving the main menu twice in one year.
- Check: The release note names a way back to the old screen and an end date for it.
- But: The 2008 picture shows the post editor and the others show the dashboard, so compare the frame, not the content. Some pictures are in German or Japanese.
- Sources: [WordPress.org](https://wordpress.org/news/2008/03/wordpress-25-brecker/), [WordPress.org](https://wordpress.org/news/2008/12/coltrane/), [Make WordPress Core](https://make.wordpress.org/core/2013/10/23/mp6-3-8-proposal/), [Make WordPress Core](https://make.wordpress.org/core/2018/11/07/classic-editor-plugin-support-window/), [WordPress.org](https://wordpress.org/plugins/classic-editor/), [WordPress.org](https://wordpress.org/news/2026/05/armstrong/)

## MediaWiki and Wikipedia

The default skin changed from plain links, to MonoBook in 2004, to Vector in 2010, to Vector 2022. Each step pulled reading, editing and personal links further apart, and the last one limited the text width.

- 2002: Almost everything is a text link, and the same links repeat at the top and on the left.
- 2007: Tabs above the page hold the article and editing actions, and search sits low in the left column.
- 2011: Search has moved to the top right. The text still runs the full width of the window.
- 2023: The contents list stays on the left, search is wide and central, and the text has a maximum width.
- Why: The 2010 change came from a usability project meant to make editing easier for new people. The 2022 change came from years of research with readers. On the English Wikipedia, editors then opened a formal discussion to undo it.
- Should: Limit line length for reading, and give a width switch that works without an account.
- Avoid: Treating a beta count as agreement from long-time users.
- Check: Body text stays under about 80 characters a line at 1440px wide, and one visible control widens it without signing in.
- But: The 2011 picture is a test wiki with filler text, not Wikipedia. The 2002 picture was taken from an archived copy of the page.
- Sources: [MediaWiki](https://www.mediawiki.org/wiki/Skin:MonoBook), [Wikimedia Foundation](https://diff.wikimedia.org/2010/05/13/a-new-look-for-wikipedia/), [English Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Requests_for_comment/Rollback_of_Vector_2022), [English Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:Vector_2022)

## Jupyter Notebook

The first IPython notebook had a control panel down the left. Within half a year the panel became a menu bar and an icon toolbar. That layout has lasted, even after Notebook 7 replaced the code underneath with JupyterLab parts.

- 2011: Every action is a small button in the left panel, grouped as Notebook, Cell, Kernel and Help.
- 2012: The panel has gone. A menu bar and one row of icons give the width back to the document.
- 2015: The document is now a white sheet on grey, and the name and logo have changed to Jupyter.
- 2022: The code underneath is JupyterLab’s, yet the menu, toolbar and white sheet are where they were.
- 2026: Help can open in a panel at the bottom, so the document stays in view.
- Why: The classic code base was hard to maintain next to JupyterLab, so version 7 rebuilt the notebook from the same parts. The team kept the one-document view because people relied on it, and kept the old interface alive as a package because extensions would break.
- Should: When replacing the code underneath, keep the layout people know, and say first what stays the same.
- Avoid: Announcing a rewrite without a list of the extensions that will break.
- Check: The main menus appear in the same order before and after the rewrite, and the migration page names what breaks.
- But: The 2022 picture comes from the documentation of the version 7 pre-release, more than a year before it shipped. The browser around the 2012 and 2015 pages is not part of the app.
- Sources: [IPython](https://ipython.readthedocs.io/en/stable/whatsnew/version0.12.html), [IPython](https://ipython.readthedocs.io/en/stable/whatsnew/version0.13.html), [IPython](https://ipython.readthedocs.io/en/stable/whatsnew/version2.0.html), [Project Jupyter](https://github.com/jupyter/enhancement-proposals/blob/master/79-notebook-v7/notebook-v7.md), [Jupyter Blog](https://blog.jupyter.org/posts/2023/announcing-jupyter-notebook-7/)

## phpMyAdmin

The original look was plain blue links split into two browser frames. In 2011 a grey theme with drawn icons became the default. In 2013 version 4.0 removed the frames and turned the database list into a tree.

- 2005: Two frames sit side by side: a list of databases on the left and plain links on the right.
- 2009: Links have become tabs across the top. Text is still very small and tightly packed.
- 2011: The new default theme groups settings in titled boxes and gives each tab an icon.
- 2018: The list is now a tree that opens in place, with recent and favourite tables above it.
- 2023: Twelve years on, the theme chosen in the survey still looks much the same.
- Why: Volunteers do the work, so big choices went to the users: the default theme was picked in a public survey. The tree made very large servers manageable, but some people with one small database found it slower.
- Should: Count the clicks for the most common task before and after a navigation change.
- Avoid: Removing the only theme that some people can read.
- Check: Opening a table from the start page takes no more clicks than in the previous version, measured on a small and a large database list.
- But: The two complaints come from single users. The first one was partly answered in 4.0.6; the second was closed without a change. The 2023 picture shows another screen and a zoomed-in browser.
- Sources: [Michal Čihař](https://blog.cihar.com/archives/2011/03/01/phpmyadmin-theme-survey-results/), [phpMyAdmin](https://github.com/phpmyadmin/phpmyadmin/issues/6050), [phpMyAdmin](https://www.phpmyadmin.net/files/4.0.0/), [phpMyAdmin](https://github.com/phpmyadmin/phpmyadmin/issues/6156), [phpMyAdmin](https://github.com/phpmyadmin/phpmyadmin/issues/6091)

## Nextcloud and ownCloud

The file list hardly moved in twelve years; the frame around it changed often. A dark bar became a blue one, version 25 put a background picture and rounded panels behind every app, and version 30 pulled the spacing back in.

- 2013: Apps are listed in the left column, and sharing opens in a small box over the list.
- 2014: Apps moved into a menu in the top bar, which freed the left column for views of the files.
- 2018: App icons sit directly in the blue bar, and the page below is almost all white.
- 2022: A picture shows through behind the left column, and the content panel has round corners.
- 2025: Rows, buttons and margins are smaller, corners are less round, and filters sit above the list.
- Why: Version 25 aimed at a personal, calm look. People who work in the app all day answered that the round corners cut off content and the margins wasted space. The thread stayed open for more than two years, until a designer closed it and pointed to the changes in version 30.
- Should: Keep a dense option for people who use the app all day, and test custom backgrounds behind icons and text.
- Avoid: Spending content space on decorative margins and corners.
- Check: At 1280x720 the main list shows at least as many rows as before the redesign, and icons over any background reach 3:1 contrast.
- But: The first two pictures are ownCloud, the project Nextcloud split from in 2016. The 2022 picture is a promotional image that puts a phone in front of the web page. The 2025 picture uses one organisation’s own colours.
- Sources: [ownCloud](https://owncloud.com/news/owncloud-7-released/), [Nextcloud](https://nextcloud.com/blog/announcing-nextcloud-hub-3-brand-new-design-and-photos-2-0-with-editor-and-ai/), [Nextcloud](https://github.com/nextcloud/server/issues/34727), [Nextcloud](https://github.com/nextcloud/server/issues/45657)

## GitLab

Main navigation moved from tabs on top to a dark left strip, then to a coloured top bar with a grey left column. In 2023 everything went back into one left sidebar, and since 18.6 the page itself is split into panels.

- 2013: Five text tabs sit under a thin grey bar, and the rest is one activity list.
- 2015: Navigation is a dark strip on the left. Folded up, it shows icons without words.
- 2018: Places across the site moved to an indigo top bar; pages of this project stay in the left column.
- 2021: The left menu has grown to eleven entries, while the top bar has shrunk to one Menu button.
- 2026: An item opens in its own panel beside the list, so the list stays where it was.
- Why: Features kept being added, and the menus grew with them. After users called the navigation confusing, the company tested several proposals, dropped them because they did not score well enough, and went back to interviews and diary studies before redesigning.
- Should: Ship a new menu behind a switch, gather comments in one public place, and give the order of steps.
- Avoid: Adding a menu entry for every new feature.
- Check: Top-level entries stay at 10 or fewer (our working limit, not from a source), and usage of the old and new menu is measured while both exist.
- But: The account of the redesign is the company’s own. No picture here shows the 2023 sidebar whole, and the 2026 picture leaves out the menu because the documentation cropped it. The 2015, 2018 and 2021 pictures show public activity on GitLab’s own projects.
- Sources: [GitLab](https://about.gitlab.com/blog/navigation-research-blog-post/), [GitLab](https://about.gitlab.com/blog/overhauling-the-navigation-is-like-building-a-dream-home/), [GitLab](https://docs.gitlab.com/releases/16/gitlab-16-0-released/), [GitLab](https://docs.gitlab.com/tutorials/left_sidebar/)

## Jenkins

The dashboard kept its table and coloured balls for more than a decade. A separate modern interface, Blue Ocean, came and stopped. The look finally changed when contributors rebuilt the original screens piece by piece from 2020 on.

- 2013: Status is a coloured ball, health is a weather picture, and every cell has a border.
- 2019: The bar is black and the lines are lighter, but the balls, weather and links are the same.
- 2023: Pictures have become simple line icons, the text is larger, and each row has a run button.
- 2025: The black bar and the breadcrumb row are gone; one white header holds four icons.
- Why: Hundreds of plugins draw their own parts of the screen, so any change to the page could break someone’s work. That made a clean side project attractive in 2016 and a slow, compatible rebuild necessary in the end.
- Consider: Rebuild the screens people already use, one part at a time, and give plugin authors a migration guide.
- Avoid: Launching a second interface that covers only part of the product.
- Check: Every task possible in the old screen can be finished in the new one without switching back; list the exceptions.
- But: That plugins held the design back is our reading of the 2015, 2020 and 2025 posts together. The 2013 picture is a public server of another project, in German, with its own settings.
- Sources: [Jenkins](https://www.jenkins.io/blog/2015/09/29/gui-improvements-on-the-horizon/), [Jenkins](https://www.jenkins.io/blog/2016/05/26/introducing-blue-ocean/), [Jenkins](https://www.jenkins.io/doc/book/blueocean/getting-started/), [Jenkins](https://www.jenkins.io/blog/2020/11/10/major-changes-in-weekly-releases/), [Jenkins](https://www.jenkins.io/blog/2025/07/24/redesigning-jenkins-part-two/)

## Grafana

Dark panels with bright lines stayed the signature. What changed is everything around them: rows gave way to a free grid in 5.0, and the menu grew from a logo button to a side strip to a full navigation with breadcrumbs and search.

- 2016: Panels in a row share one height, and the menu hides behind the logo.
- 2018: A thin strip on the left holds the menu, and dark gaps separate the panels.
- 2025: Breadcrumbs show where you are, search sits in the top bar, and collapsible rows group the panels.
- Why: Version 5 answered people who wanted panels of different heights side by side. The later menu work followed the product, which had grown from charts into alerts, logs and incident tools that were hard to find.
- Should: Keep old layouts working when the grid changes, and regroup the menu when the product gains a new kind of task.
- Avoid: Hiding the current location on pages three levels deep.
- Check: A dashboard saved in the previous major version opens without overlapping panels, and every page shows its parent pages.
- But: Dashboards are built by their owners, so the charts differ from picture to picture; compare only the frame. The 2016 picture does not name its version. Version 2.6 was the latest release at the time.
- Sources: [Grafana Labs](https://github.com/grafana/grafana/blob/v5.4.3/docs/sources/guides/whats-new-in-v5.md), [Grafana](https://github.com/grafana/grafana/issues/13327), [Grafana Labs](https://grafana.com/docs/grafana/latest/whatsnew/whats-new-in-v9-5/)
