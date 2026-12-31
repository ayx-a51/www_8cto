# Practice sheets

Free sheets to print, for parents and teachers, useful without the app:
number pyramids, telling the time, counting money, times tables, and a
station card for a class. Every sheet is made in the browser, from a
five-digit number that is printed on it and on its answer page and stands in
the page's address, so the same sheet can be had again. The pages send and
store nothing.

| file | what it does |
|------|--------------|
| `sheets/engine.js` | makes the questions and their answers from the number; no text, no page |
| `sheets/words.js`  | what is printed on a sheet and on the buttons, per language |
| `sheets/draw.js`   | draws a sheet as SVG, in millimetres, for A4 and US Letter |
| `sheets/page.js`, `menu.js`, `sheets.css` | the controls, printing, the look |
| `tool/sheet_texts/` | the texts around the sheets, one file per language |
| `tool/sheet_pages.py` | writes the 24 pages and `sitemap-sheets.xml` from those texts |
| `tool/test_sheets.mjs` | reads the drawn sheets back and works every answer out again |

After a change:

```
python3 tool/sheet_pages.py          # after a change to the texts
python3 tool/sheet_pages.py --check  # the pages are up to date
node tool/test_sheets.mjs            # the answers are right, and everything fits
```

Then look at the print preview, on A4 and on US Letter, in Chrome and in
Safari: each sheet is one page and its answers the second, the station card is
two pages. Safari sets text larger than Chrome does, so a line that just fits in
one can wrap in the other. A push to `main` puts the pages live.

The test doesn't ask the generator for the answers. It takes what is drawn
(the bricks, the angles of the hands, the coins) and calculates from that.

Coins and notes are the ones in use, with the coins' real sizes relative to
each other; they are drawings, not pictures of money. German sheets use `·`
and `:`, French ones `×` and `:`, English and Spanish ones `×` and `÷`.
English tables go up to × 12, the others up to × 10.

The texts say what the Google Play version can do. When that changes, read
`about` and `card` in the four text files again.
