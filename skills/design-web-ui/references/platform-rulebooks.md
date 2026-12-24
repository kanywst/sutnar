<!-- Generated from research/*.json by scripts/build-agent.mjs. Edit the data, not this file. -->

# Platform rulebooks compared

How ten published rulebooks from companies word, order and colour the same delete dialog.

## Xerox Star: delete, then undo

The Star specification does not ask before deleting a document. Delete happens at once, and the UNDO key is meant to bring the document back.

- Why: Star had the user select an object first and press a command key second, so the command was already the last step. An extra "accept" step added nothing.
- Should: Delete at once and offer an undo that works.
- Avoid: Skipping the confirmation before the undo has been built and tested.
- Check: Delete an item and trigger undo: it must return with its content, position and links. If undo is missing, a confirmation must exist.
- But: This is what the specification planned, not what shipped. Smith's account means the promise behind the missing dialog was not kept. The transcript is of spoken words.
- Sources: [Xerox (scan: bitsavers, Internet Archive)](https://archive.org/stream/bitsavers_xeroxstarSoftwareFunctionalSpecificationVer5.31981_32605652/STAR_Release_1_Product_Software_Functional_Specification_Ver_5.3_198115_djvu.txt), [Computer History Museum](https://archive.computerhistory.org/resources/access/text/2015/09/102737965-05-01-acc.pdf)

## Apple Macintosh: the default sits lower right

The 1987 book puts the default button at the lower right, whatever it does. Its sample alert has Erase on the left and Don't Erase, double-outlined, on the right.

- Why: Apple reasoned that Western readers move from top left to bottom right, so a box should end at the button most likely to be clicked.
- Should: Name the button after the result, such as Delete or Keep.
- Avoid: Making a destructive action the one that Enter triggers.
- Check: Open the dialog and press Enter without moving: no data may be lost. No button label is only OK, Yes or No.
- But: "The Mac puts OK on the right" is only half true. In 1987 the right side belonged to the default, so a destructive action could sit on the left. The 1992 sample for Revert shows Cancel outlined on the left and Revert on the right.
- Sources: [Apple Computer (scan: aresluna.org)](https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%284th%20printing%2C%201987%29.pdf), [Apple Computer (copy: aresluna.org)](https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf)

## OPEN LOOK (Sun): the pointer jumps to the button

OPEN LOOK calls the box a Notice. It has a default button in every case, the default comes first from the left, and the mouse pointer jumps onto it.

- Why: The aim was speed and a visible link to the cause: less mouse travel, and lines running from the box back to the button that opened it.
- Consider: Show where a dialog came from by placing or animating it from the control that opened it.
- Avoid: Placing a destructive button where the pointer already rests.
- Check: Double-click the control that opens the dialog: the second click must not land on the destructive button.
- But: The Delete example comes from the section on command windows, not Notices. A Notice must have a default, but the book does not state which one a delete Notice should use. It also says to use Notices sparingly.
- Sources: [Sun Microsystems (scan: aresluna.org)](https://aresluna.org/ui-style-guides/OPEN%20LOOK/Open%20Look%20Graphical%20User%20Interface%20Application%20Style%20Guidelines%20%281990%29.pdf)

## IBM Common User Access: Enter must be harmless

IBM's rules put the action first, then Cancel, then Help. In a warning, the Enter key must do something that destroys nothing.

- Why: CUA was meant to make many products behave alike, so it lists key results in tables instead of leaving them to each team.
- Must: Make the Enter key harmless when a dialog warns about lost data.
- Avoid: Asking a yes-or-no question whose answer depends on reading a negative.
- Check: With the warning open, press Enter: data must be unchanged. Search the copy for "don't" or "not" inside a question.
- But: This is the December 1992 book, which replaced IBM's 1991 manuals. The 1987 and 1989 editions were not compared. In its sample figure Continue looks like the default, which fits only because continuing there destroys nothing.
- Sources: [IBM / Que (scan: aresluna.org)](https://aresluna.org/ui-style-guides/IBM/Object-Oriented%20Interface%20Design%20IBM%20Common%20User%20Access%20Guidelines%20%281993%29.pdf)

## NeXTSTEP: Cancel is never the default

The button at the lower right carries out what the user asked for and must not be Cancel. If it is dangerous, the Return key may be switched off for it.

- Why: NeXT argued that the default should not contradict what the user set out to do. It dealt with danger by asking for a mouse click, not by moving the default.
- Should: Label each button with a verb that makes sense without reading the message.
- Avoid: Relying on Yes and No as the only labels.
- Check: Hide the message text: a tester must still be able to say what each button does.
- But: The text was read in a copy rebuilt from NeXT's original documentation files, not in a scan of the printed book. The same section also says the default should in general be the safest choice, which pulls against the ban on Cancel.
- Sources: [NeXT Computer (rebuilt from the original files: aresluna.org)](https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%203.0%20User%20Interface%20Guidelines%20%281992%29.pdf)

## Microsoft Windows 95: Yes, No, with No as default

Microsoft asked for a question with Yes and No where possible. The least destructive answer can be the default even when it is not the first button.

- Why: A question with a button for each answer was seen as the clearest way to present a choice. Specific verbs were the fallback for unclear cases.
- Should: Make the least destructive choice the default and keep the buttons in their usual order.
- Avoid: Titling a dialog with a word like Warning instead of the thing it affects.
- Check: The dialog title or first line contains the object's name. The focused or default button is the non-destructive one.
- But: "Windows puts OK on the left" matches the general rule, but the warning sample in this book has Yes first and No, the second button, as the default. The same book also allows a vertical stack at the upper right.
- Sources: [Microsoft (scan: aresluna.org)](https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20%281995%29.pdf)

## Google Material Design: dismiss left, affirm right

The 2014 preview sorts every action into two kinds. Dismissive ones go on the left and affirmative ones on the right, even when the affirmative one deletes something.

- Why: Google described buttons by their role in the flow, not by risk. Flat text buttons kept the dialog from gaining more layers of paper.
- Should: Write button labels as the outcome, such as Cancel and Delete, and stack them when they are long.
- Avoid: Giving a destructive button the same look as every other button without any other safeguard.
- Check: At 320px width no label is cut off. The destructive button differs in colour or weight, or the action can be undone.
- But: Both pages are July 2014 archive copies marked as a preview. Later versions of Material changed shapes and colours. The text gives Delete no warning colour or default treatment.
- Sources: [Google (Wayback Machine, 19 July 2014)](https://web.archive.org/web/20140719044647/http://www.google.com/design/spec/components/dialogs.html), [Google (Wayback Machine, 14 July 2014)](https://web.archive.org/web/20140714105802/http://www.google.com/design/spec/components/buttons.html)

## Apple today: maybe no alert at all

Apple now tells makers not to show an alert for a common deletion that can be undone. When an alert is needed, Cancel is usually first and Delete is last.

- Why: People mean to delete when they delete, so an alert mostly interrupts. Apple keeps alerts for uncommon actions that cannot be undone.
- Should: Save confirmations for rare actions that cannot be undone.
- Avoid: Interrupting a routine deletion that the user can take back.
- Check: List every confirmation in the app: each one must guard an action with no undo. Any that has an undo is removed.
- But: The two pages pull in different directions: the alerts page accepts Return for Empty Trash, while the buttons page bars the primary role for destructive actions. Having no default at all satisfies both. The year is that of the latest entry in the alerts change log.
- Sources: [Apple](https://developer.apple.com/design/human-interface-guidelines/alerts), [Apple](https://developer.apple.com/design/human-interface-guidelines/buttons)

## Microsoft today: Delete left, Cancel right

Current Windows guidance puts the "do it" button leftmost and the safe button rightmost. Its own sample asks "Delete file permanently?" with Delete and Cancel.

- Why: Every dialog needs a safe way out, and the built-in control ties that button to Esc and the back button. The fixed order keeps apps alike.
- Must: Give every dialog a safe button, and make Esc do the same thing.
- Avoid: Leaving the only way out to a small close icon.
- Check: Press Esc and click the safe button in turn: both must close the dialog with no change to data.
- But: The current page covers the WinUI ContentDialog control. The Win32 guide is a separate, older document that right-aligns the buttons and still allows Yes and No.
- Sources: [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs), [Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/uxguide/win-dialog-box), [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry)

## IBM Carbon: two halves, one red

Carbon splits the bottom edge into two full-width halves: Cancel on the left, a red danger button on the right. The keyboard starts on Cancel.

- Why: Colour carries the warning for the eye, and starting focus carries it for the keyboard. The order stays the same as in any other Carbon modal.
- Must: Put the starting focus on Cancel when the other button destroys something.
- Avoid: Using red alone to signal danger, with the keyboard already on Delete.
- Check: When the dialog opens, document.activeElement is the cancel button. The delete label still names the action in greyscale.
- But: Carbon's guidelines page says focus goes to the primary button when there is no input, without naming the danger exception. The accessibility page names it. IBM's 1992 rules had the action on the left; Carbon has it on the right.
- Sources: [IBM Carbon Design System](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [IBM Carbon Design System](https://www.carbondesignsystem.com/building-blocks/core/components/modal/accessibility)

## Olivetti: one standard for everything visible

Olivetti treated machines, posters, shops, factories and housing as one design job. In 1952 the Museum of Modern Art showed it to American firms as a model.

- Why: Adriano Olivetti, president from 1938, brought in architects, artists and writers and gave appearance the same weight as technical decisions.
- Consider: Use one neutral base colour everywhere and spend a single accent on the control that matters.
- Avoid: Designing the product, the emails and the marketing pages as if they came from different firms.
- Check: Put the app, an email and the landing page side by side: base colour, typeface and accent must match. Count accent-coloured controls per screen: one.
- But: Both sources admire the company. MoMA's bulletin was written to promote integrated design, so it is praise, not a study of results. The end year is the year of the bulletin, not the end of the programme.
- Sources: [The Museum of Modern Art](https://www.moma.org/documents/moma_catalogue_2741_300159054.pdf), [Associazione Archivio Storico Olivetti](https://www.storiaolivetti.it/articolo/89-il-design-dei-prodotti-olivetti/)

## Braun: a grid, one typeface family, less of everything

From 1955 Braun applied one set of principles to its radios, stands and printed matter. It later wrote them down in a manual of almost 100 pages.

- Why: The owners wanted products that suited modern homes, and brought in the Ulm School of Design. Communication was made to match the products.
- Should: Write the spacing grid, typeface and colours down once, and build every screen from them.
- Avoid: Adding controls, labels or decoration that do not help the task.
- Check: Remove each element in turn: if the task still works and nothing is unclear, leave it out. All spacing values come from one scale.
- But: Braun design is often credited to Rams alone. He joined in 1955 as an interior architect, and accounts from Braun's own family name Eichler, Gugelot and Aicher as founders of the approach. Rams's ten principles date from the late 1970s or after, not from the start.
- Sources: [Braun](https://assets.ctfassets.net/f2uoy79ix7lt/1bNfj9cMtDeUpWdwf6bYQb/6630653f5e584894cc6507926cc6d1b6/Braun-history.pdf), [Artur Braun, designundtext.com](https://www.designundtext.com/en/design-und-design-zero/1.2_artur-braun-development-design-pbddzero.php), [Vitsoe (Wayback Machine)](https://web.archive.org/web/20250101051126/https://www.vitsoe.com/us/about/good-design)

## IBM: one director, one mark, from stationery to buildings

In 1956 IBM hired Eliot Noyes to redesign everything the company showed the world. Paul Rand drew the logo, and his 1972 striped version is still in use.

- Why: Thomas Watson Jr. was taking over from his father as the company moved into computers. Noyes stayed a consultant, so he could work across departments.
- Consider: Name one person who can say yes or no to how every screen, email and document looks.
- Avoid: Letting each team restyle shared parts such as the header or buttons.
- Check: Collect the header and primary button from every product area: there must be one version of each.
- But: "Good design is good business" has two owners in the sources: IBM's page credits Watson, and the NEH article presents it as Noyes's vision. No original design manual was opened. The end year is that of the last logo, not the end of the programme.
- Sources: [paulrand.design, from John Harwood's book](https://www.paulrand.design/life/books-articles/articles/print/2011-the-interface.html), [National Endowment for the Humanities](https://www.neh.gov/article/complicated-legacy-eliot-noyes), [IBM](https://www.ibm.com/history/logo)

## Sony: one design room, black and silver

In 1961 Sony moved its designers out of separate divisions into one design room. A black and silver style followed and stayed in use for years.

- Why: Each division had been approving its own designs and adding the logo at the end. Norio Ohga argued that this could not give the company one image.
- Should: Keep shared components in one place, owned by one group, and have every team use them.
- Avoid: Relying on a logo to make unrelated screens look like one product.
- Check: Cover the logo on three screens from different teams: a new viewer should still say they belong together.
- But: This is Sony's own account, read in an archived copy. It gives no numbers for what the change achieved. The end year is when the design room became the Creative Center, not the end of the style.
- Sources: [Sony Group (Wayback Machine)](https://web.archive.org/web/20240430165206/https://www.sony.com/ja/SonyInfo/CorporateInfo/History/capsule/25/)
