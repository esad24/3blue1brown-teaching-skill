# Document

One offline HTML file. The reader clicks through each picture with Back and Next, and nothing plays by itself.

1. List x pictures and give each n steps.
2. Read `assets/example_body.html` and `assets/example_figures.js`, then write your own `body.html` and `figures.js`.
3. Build: `python3 <skill>/assets/build.py page body.html figures.js Topic.html "Topic" en`
4. It prints overflow, step texts that are too long and script errors, and writes `Topic_desktop.png`, `Topic_phone.png` and two `_steps.png` sheets showing every step. Look at both step sheets. Fix overlaps, tiny labels, colors that contradict the text, and steps where nothing changes. Rebuild.
5. Send only the HTML file.

**For reading or printing without clicks:** give every picture exactly one step. The buttons disappear and the step text becomes its caption. Then put the explanation in paragraphs between the pictures.

## Body
Plain HTML: `h1`, `p.lead`, `h2`, `p`, `p.eq` (centered formula), `div.two` (two columns with `h3`, `p`, `ul`; `li.n` marks a drawback), `p.end`. Color words with `<span class="y">`. Place a picture with `<figure data-f="id" data-alt="what it shows"></figure>`; add `class="narrow"` for charts. With clickable pictures, keep one or two sentences between them, because the steps do the explaining.

## Figures
```js
FIG.id={ size:m=>m?[0,0,900,1000]:[0,0,1500,300],  // x,y,width,height; m = phone
         draw(k,m){ /* the full picture for step k, from 0 */ },
         steps:['Sentence with a {y|colored} word.', '...'] };  // ^2 becomes a superscript
```
- `draw` must paint the complete state for `k`, because the reader can go back.
- Phone: canvas about 900 wide, things stacked vertically, text at 40 or more.
- Desktop: at most about 1700 wide, text at 40 or more.
- Buttons read Back, Next and Start over. For another language, put `const LABELS=['Zurück','Weiter','Von vorn'];` at the top of `figures.js`.
