/* Tests the practice sheets: `node tool/test_sheets.mjs` (no packages, about
   half a minute). It makes thousands of sheets and works every answer out a second way,
   from what is drawn on the page rather than from the engine's own numbers,
   so a mistake in either shows. Pass a number for more rounds. */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const E = require("../sheets/engine.js"), D = require("../sheets/draw.js"), W = require("../sheets/words.js");

const ROUNDS = +process.argv[2] || 60, LANGS = ["en", "de", "fr", "es"];
let checks = 0, fails = 0;
function ok(cond, what) { checks++; if (!cond) { fails++; if (fails < 30) console.error("FAIL", what); } }
const seeds = (k) => Array.from({ length: k }, (_, i) => 10000 + i * 1429 % 89999);

// what a page shows: its texts of one class, in order
function texts(svg, cls) {
  const out = [], re = /<text ([^>]*)>([^<]*)<\/text>/g; let m;
  while ((m = re.exec(svg))) if (!cls || m[1].includes(`class="${cls}"`)) out.push(m[2].replace(/\u00a0/g, " "));
  return out;
}
const body = (svg) => svg.split('<g class="sheet-foot">')[0];
const groups = (svg) => svg.split('<g class="sheet-foot">')[0].split("<g>").slice(1);

/* Everything drawn is on the page, inside its margins. Text widths are
   estimated: a sentence of Fredoka runs at .46em a letter. */
function onPage(svg, what) {
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
  for (const m of svg.matchAll(/<(text|rect|circle|line)([^>]*)>([^<]*)/g)) {
    const a = Object.fromEntries([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]));
    if (m[1] === "rect" && +a.width === w) continue;
    let x1, x2, y1, y2;
    if (m[1] === "text") {
      const wide = m[3].length * a["font-size"] * (m[3].length > 30 ? 0.49 : 0.58), x = +a.x;
      x1 = a["text-anchor"] === "end" ? x - wide : a["text-anchor"] === "middle" ? x - wide / 2 : x;
      x2 = x1 + wide; y1 = a.y - a["font-size"] * 0.7; y2 = +a.y;
    } else if (m[1] === "circle") { x1 = a.cx - a.r; x2 = +a.cx + +a.r; y1 = a.cy - a.r; y2 = +a.cy + +a.r; }
    else if (m[1] === "rect") { x1 = +a.x; x2 = x1 + +a.width; y1 = +a.y; y2 = y1 + +a.height; }
    else { x1 = Math.min(a.x1, a.x2); x2 = Math.max(a.x1, a.x2); y1 = Math.min(a.y1, a.y2); y2 = Math.max(a.y1, a.y2); }
    ok(x1 >= 10 && x2 <= w - 10 && y1 >= 9 && y2 <= h - 7, `${what}: ${m[1]} "${m[3]}" at ${[x1, y1, x2, y2].map((n) => n.toFixed(1))}`);
  }
}

// -------------------------------------------------------- number pyramids

/* The rank of what is printed, as equations in the bottom row: full rank
   means one solution and no other. */
function rank(rows) {
  rows = rows.map((r) => r.slice()); let k = 0;
  for (let c = 0; c < rows[0].length; c++) {
    const p = rows.findIndex((r, i) => i >= k && Math.abs(r[c]) > 1e-9);
    if (p < 0) continue;
    [rows[k], rows[p]] = [rows[p], rows[k]];
    for (let i = 0; i < rows.length; i++) if (i !== k) { const f = rows[i][c] / rows[k][c]; rows[i] = rows[i].map((v, j) => v - f * rows[k][j]); }
    k++;
  }
  return k;
}
const choose = (n, k) => (k === 0 || k === n ? 1 : choose(n - 1, k - 1) + choose(n - 1, k));

for (const level of [1, 2, 3, 4, 5, 6]) for (const seed of seeds(ROUNDS * 4)) {
  const s = E.pyramids(level, seed), L = E.PYRAMIDS[level];
  ok(s.items.length === L.n, "pyramids: count");
  ok(JSON.stringify(s) === JSON.stringify(E.pyramids(level, seed)), "pyramids: same number, same sheet");
  const svg = D.draw(s, LANGS[seed % 4], { solved: true }), blank = D.draw(s, LANGS[seed % 4], {});
  const g = groups(svg), b = groups(blank);
  s.items.forEach((p, i) => {
    // the drawn stones, bottom row first, as printed in the solutions
    const drawn = texts(g[i]).map(Number); let at = 0;
    const rows = p.rows.map((r) => r.map(() => drawn[at++]));
    ok(at === drawn.length, "pyramids: every stone has its number");
    for (let r = 1; r < rows.length; r++) rows[r].forEach((v, j) => ok(v === rows[r - 1][j] + rows[r - 1][j + 1], `pyramid L${level} #${seed}: ${v}`));
    ok(rows.flat().every((v) => Number.isInteger(v) && v >= 1 && v <= L.top), "pyramids: range");
    // the sheet without solutions prints the given stones and nothing else
    const shown = p.rows.flatMap((r, y) => r.filter((_, x) => p.given[y][x]));
    ok(JSON.stringify(texts(b[i]).map(Number)) === JSON.stringify(shown), "pyramids: only given stones on the sheet");
    const n = p.rows[0].length, eq = [];
    p.given.forEach((r, y) => r.forEach((k, x) => { if (k) eq.push(Array.from({ length: n }, (_, c) => (c >= x && c <= x + y ? choose(y, c - x) : 0))); }));
    ok(rank(eq) === n, `pyramid L${level} #${seed}: one solution only`);
    if (level !== 6) ok(E.reach(p.given).every((r) => r.every(Boolean)), "pyramids: solvable step by step");
    if (L.give === "gaps") ok(!p.given[0].every(Boolean), "pyramids: gaps need a subtraction");
  });
}

// ------------------------------------------------------- telling the time

const SAID = {
  en: { "1:00": "one o’clock", "3:15": "quarter past three", "6:30": "half past six", "12:45": "quarter to one", "11:35": "twenty-five to twelve", "12:05": "five past twelve" },
  de: { "1:00": "ein Uhr", "3:15": "Viertel nach drei", "6:30": "halb sieben", "12:45": "Viertel vor eins", "11:35": "fünf nach halb zwölf", "12:25": "fünf vor halb eins", "12:30": "halb eins", "8:40": "zwanzig vor neun" },
  fr: { "1:00": "une heure", "3:15": "trois heures et quart", "6:30": "six heures et demie", "12:30": "midi et demi", "12:45": "une heure moins le quart", "11:45": "midi moins le quart", "8:40": "neuf heures moins vingt" },
  es: { "1:00": "la una en punto", "3:15": "las tres y cuarto", "6:30": "las seis y media", "12:45": "la una menos cuarto", "11:35": "las doce menos veinticinco", "1:10": "la una y diez" }
};
for (const l of LANGS) for (const [t, say] of Object.entries(SAID[l])) {
  const [h, m] = t.split(":").map(Number);
  ok(D.inWords(h, m, l) === say, `${l} ${t}: ${D.inWords(h, m, l)}`);
}
function angle(tag) {   // of a drawn hand, clockwise from twelve
  const a = Object.fromEntries([...tag.matchAll(/([xy][12])="([-\d.]+)"/g)].map((x) => [x[1], +x[2]]));
  return (Math.atan2(a.x2 - a.x1, a.y1 - a.y2) * 180 / Math.PI + 360) % 360;
}
const off = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
for (const level of [1, 2, 3, 4, 5]) for (const task of ["read", "words", "draw", "both"]) {
  if (task === "words" && level === 5) continue;
  for (const seed of seeds(ROUNDS)) for (const l of LANGS) {
    const s = E.clocks(level, task, seed), g = groups(D.draw(s, l, { solved: true })), b = groups(D.draw(s, l, {}));
    ok(new Set(s.items.map((c) => c.h)).size === 12, "clocks: twelve different hours");
    s.items.forEach((c, i) => {
      const step = [60, 30, 15, 5, 1][level - 1];
      ok(c.m % step === 0 && c.m >= 0 && c.m < 60, "clocks: level");
      // read the time back from the drawn hands
      const hour = angle(g[i].match(/<line [^>]*class="hour"[^>]*>/)[0]), minute = angle(g[i].match(/<line [^>]*class="minute"[^>]*>/)[0]);
      const m = Math.round(minute / 6) % 60, h = Math.floor((hour - m / 2 + 1) / 30 + 12) % 12 || 12;
      ok(off(minute, m * 6) < 0.4 && off(hour, (h % 12) * 30 + m / 2) < 0.6, "clocks: hands stand exactly");
      const mm = String(m).padStart(2, "0"), sep = l === "fr" ? " h " : ":", uhr = l === "de" ? " Uhr" : "";
      const answer = texts(g[i], task === "draw" ? "given" : "answer")[0];
      const want = task === "words" ? D.inWords(h, m, l).replace(/\u00a0/g, " ") :
        task === "both" ? `${l === "en" ? String(h % 12).padStart(2, "0") : h % 12}${sep}${mm}${uhr}  /  ${(h % 12) + 12}${sep}${mm}${uhr}` : `${h}${sep}${mm}${uhr}`;
      ok(answer === want, `clock ${l} ${task} #${seed}: ${answer} but the hands say ${want}`);
      ok(!texts(b[i], "answer").length, "clocks: no answer on the sheet");
      if (task === "draw") ok(!/class="(hour|minute)"/.test(b[i]), "clocks: no hands on a sheet to draw on");
    });
  }
}

// ----------------------------------------------------------------- money

function parse(t) {   // a printed amount, in the small unit
  if (/Rp|Cent$|centimes|céntimos|[pc¢]$/.test(t)) return parseInt(t, 10);
  const n = t.replace(/[^\d.,]/g, "").replace(/\.$/, "").replace(",", ".");
  return Math.round(parseFloat(n) * 100);
}
for (const cur of Object.keys(E.MONEY)) {
  // taking the largest first really is the fewest pieces
  for (const level of [1, 2, 3, 4]) {
    const use = E.moneyLevel(cur, level).use, best = [0], max = Math.min(E.moneyLevel(cur, level).max, 20000);
    for (let v = 1; v <= max; v++) {
      best[v] = Infinity;
      for (const c of use) if (c <= v && best[v - c] + 1 < best[v]) best[v] = best[v - c] + 1;
      if (best[v] < Infinity) ok(E.fewest(v, use).length === best[v], `${cur} L${level}: ${v} in ${best[v]}`);
    }
  }
}
for (const l of LANGS) for (const cur of W[l].currencies) for (const level of [1, 2, 3, 4]) for (const task of ["count", "change", "make"]) for (const seed of seeds(ROUNDS)) {
  const s = E.money(level, task, cur, seed), svg = D.draw(s, l, { solved: true });
  const g = body(svg).split("<g><rect").slice(1), b = body(D.draw(s, l, {})).split("<g><rect").slice(1);
  ok(g.length === 8 && s.items.length === 8, "money: eight");
  const know = [...E.MONEY[cur].coins.map((c) => c[0]), ...E.MONEY[cur].notes];
  s.items.forEach((it, i) => {
    const drawn = [...g[i].matchAll(/data-v="(\d+)"/g)].map((m) => +m[1]), sum = drawn.reduce((x, y) => x + y, 0);
    ok(drawn.every((v) => know.includes(v)), "money: real coins and notes only");
    if (task === "change") {
      const price = parse(texts(g[i], "given")[0]), back = parse(texts(g[i], "answer")[0]);
      ok(price > 0 && back > 0 && price + back === sum, `money ${l} ${cur} change #${seed}: ${price} + ${back} = ${sum}`);
      ok(price % E.MONEY[cur].step === 0, "money: a price one can pay");
    } else {
      const said = parse(texts(g[i], task === "count" ? "answer" : "given")[0]);
      ok(said === sum, `money ${l} ${cur} ${task} L${level} #${seed}: ${said} but ${sum} drawn`);
    }
    ok(!texts(b[i], "answer").length, "money: no answer on the sheet");
    if (task === "count") ok(JSON.stringify([...b[i].matchAll(/data-v="(\d+)"/g)].map((m) => +m[1])) === JSON.stringify(drawn), "money: same coins on both pages");
    if (task === "make") ok(!/data-v/.test(b[i]), "money: nothing drawn yet");
  });
}
// what a coin says is what it is worth
for (const cur of Object.keys(E.MONEY)) for (const v of [...E.MONEY[cur].coins.map((c) => c[0]), ...E.MONEY[cur].notes]) {
  const s = { kind: "money", level: 4, task: "count", cur, seed: 1, use: [], items: [{ pieces: [v], total: v }] };
  const t = texts(body(D.draw(s, "en", {})).split("<g><rect")[1].split("data-v")[1]).join(" ");
  const n = t.includes("½") ? 50 : /Rp|cent|p|¢/.test(t) ? parseInt(t.replace(/\D/g, ""), 10) : parseInt(t.replace(/\D/g, ""), 10) * 100;
  ok(n === v, `${cur} ${v} says "${t}"`);
}

// ---------------------------------------------------------- times tables

for (const which of [...Object.values(E.TABLES), [7], [1], [12], [6, 7, 8, 9]]) for (const task of ["times", "gap", "share", "mix"]) for (const seed of seeds(ROUNDS)) {
  const l = LANGS[seed % 4], s = E.tables(which, task, seed, W[l].upTo), g = groups(D.draw(s, l, { solved: true })), b = groups(D.draw(s, l, {}));
  ok(g.length === 40, "tables: forty");
  g.forEach((x, i) => {
    const all = texts(x); // a sign b = c, in the order they are drawn
    const [a, sign, y, , c] = [all[0], all[1], all[2], all[3], all[4]];
    const share = sign === W[l].share;
    ok(share ? +a === +y * +c : +a * +y === +c, `tables ${l} #${seed}: ${all.join(" ")}`);
    ok(which.some((t) => [+a, +y, +c].includes(t)), "tables: from the chosen ones");
    const other = share ? [+y, +c] : [+a, +y], max = W[l].upTo || 10;
    ok(other.some((n, k) => which.includes(n) && other[1 - k] <= max), `tables ${l}: no further than ${max}`);
    ok(texts(x, "answer").length === 1 && texts(b[i]).length === 4 && !texts(b[i], "answer").length, "tables: one blank each");
  });
}
for (const which of Object.values(E.TABLES)) {
  for (const max of [10, 12]) {
  const s = E.grid(which, 1, max), svg = D.draw(s, "de", { solved: true }), head = texts(svg, "axis"), ans = texts(svg, "answer").map(Number);
  which.forEach((t, r) => { for (let i = 1; i <= max; i++) ok(ans[r * max + i - 1] === t * i, "grid"); });
  ok(ans.length === which.length * max && head.length === 1 + max + which.length && !texts(D.draw(s, "de", {}), "answer").length, "grid: heads");
  }
}

// ----------------------------------------------- every sheet fits its page

for (const l of LANGS) for (const letter of [false, true]) for (const solved of [false, true]) for (const seed of seeds(6)) {
  const o = { letter, solved }, at = `${l}${letter ? " letter" : ""}${solved ? " solved" : ""}`;
  for (const v of [1, 2, 3, 4, 5, 6]) onPage(D.draw(E.pyramids(v, seed), l, o), `${at} pyramids ${v}`);
  for (const v of [1, 2, 3, 4, 5]) for (const t of ["read", "words", "draw", "both"]) if (t !== "words" || v < 5) onPage(D.draw(E.clocks(v, t, seed), l, o), `${at} clocks ${v} ${t}`);
  for (const cur of W[l].currencies) for (const v of [1, 2, 3, 4]) for (const t of ["count", "change", "make"]) onPage(D.draw(E.money(v, t, cur, seed), l, o), `${at} money ${cur} ${v} ${t}`);
  for (const t of ["times", "gap", "share", "mix"]) onPage(D.draw(E.tables([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], t, seed, W[l].upTo), l, o), `${at} tables ${t}`);
  onPage(D.draw(E.grid([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], seed, W[l].upTo), l, o), `${at} grid`);
}

// ------------------------------ the page's styles leave the sheets alone
// (a print rule for the page's own ".head" once took the grid's numbers along)

const css = readFileSync(new URL("../sheets/sheets.css", import.meta.url), "utf8");
for (const src of ["draw.js"]) for (const m of readFileSync(new URL(`../sheets/${src}`, import.meta.url), "utf8").matchAll(/(?:cls: (?:head \? )?|class=)"([a-z -]+)"(?: : "([a-z]+)")?/g))
  for (const name of [m[1], m[2]].filter(Boolean)) ok(!new RegExp(`\\.${name}(?![\\w-])`).test(css), `class ${name} on a sheet is styled by the page`);

console.log(`${checks} checks, ${fails} failed`);
process.exit(fails ? 1 : 0);
