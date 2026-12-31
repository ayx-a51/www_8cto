/* Draws a sheet from engine.js as one SVG a page, in millimetres: what is on
   the screen is what comes out of the printer, on any paper it is asked for.

   draw(sheet, lang, {letter: false, solved: false}) returns the markup. The
   solutions are the same page with the answers written in, so the two can be
   laid side by side. */
(function (root, factory) {
  var node = typeof module === "object" && module.exports;
  var api = factory(node ? require("./engine.js") : root.SHEETS, node ? require("./words.js") : root.SHEET_WORDS);
  if (node) module.exports = api;
  else root.SHEET_DRAW = api;
})(typeof self !== "undefined" ? self : this, function (E, WORDS) {
  "use strict";

  var INK = "#10263A", SOFT = "#4A6275", LINE = "#7C95A5", ANSWER = "#14834A";
  var N = "\u00a0";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function r2(x) { return Math.round(x * 100) / 100; }

  function text(x, y, s, size, o) {
    o = o || {};
    return '<text x="' + r2(x) + '" y="' + r2(y) + '" font-size="' + size + '" fill="' + (o.fill || INK) +
      '" font-weight="' + (o.weight || 400) + '" text-anchor="' + (o.at || "start") + '"' +
      (o.rim ? ' stroke="#fff" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke"' : "") +
      (o.cls ? ' class="' + o.cls + '"' : "") + ">" + esc(s) + "</text>";
  }
  function line(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' +
      (o.stroke || LINE) + '" stroke-width="' + (o.w || 0.35) + '" stroke-linecap="round"' +
      (o.cls ? ' class="' + o.cls + '"' : "") + "/>";
  }
  function box(x, y, w, h, o) {
    o = o || {};
    return '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" rx="' + (o.r === undefined ? 1.6 : o.r) +
      '" fill="' + (o.fill || "#fff") + '" stroke="' + (o.stroke || INK) + '" stroke-width="' + (o.w || 0.4) + '"/>';
  }

  // ---------------------------------------------------- how it is said

  var HOURS = {
    en: ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven"],
    de: ["zw\u00f6lf", "eins", "zwei", "drei", "vier", "f\u00fcnf", "sechs", "sieben", "acht", "neun", "zehn", "elf"],
    fr: ["midi", "une heure", "deux heures", "trois heures", "quatre heures", "cinq heures", "six heures", "sept heures", "huit heures", "neuf heures", "dix heures", "onze heures"],
    es: ["las doce", "la una", "las dos", "las tres", "las cuatro", "las cinco", "las seis", "las siete", "las ocho", "las nueve", "las diez", "las once"]
  };
  var MINUTES = {
    en: { 5: "five", 10: "ten", 20: "twenty", 25: "twenty-five" },
    de: { 5: "f\u00fcnf", 10: "zehn", 20: "zwanzig" },
    fr: { 5: "cinq", 10: "dix", 20: "vingt", 25: "vingt-cinq" },
    es: { 5: "cinco", 10: "diez", 20: "veinte", 25: "veinticinco" }
  };

  // The time in words, in five-minute steps, the way the 8ctoMath app says
  // it (clockHourWord and its neighbours in lib/l10n).
  function inWords(h, m, lang) {
    if (m % 5) return "";
    var now = HOURS[lang][h % 12], next = HOURS[lang][(h + 1) % 12], say = MINUTES[lang];
    if (lang === "en") {
      if (m === 0) return now + " o\u2019clock";
      if (m === 15) return "quarter past " + now;
      if (m === 30) return "half past " + now;
      if (m === 45) return "quarter to " + next;
      return m < 30 ? say[m] + " past " + now : say[60 - m] + " to " + next;
    }
    if (lang === "de") {
      if (m === 0) return (h === 1 ? "ein" : now) + " Uhr";
      if (m === 15) return "Viertel nach " + now;
      if (m === 25) return "f\u00fcnf vor halb " + next;
      if (m === 30) return "halb " + next;
      if (m === 35) return "f\u00fcnf nach halb " + next;
      if (m === 45) return "Viertel vor " + next;
      return m < 30 ? say[m] + " nach " + now : say[60 - m] + " vor " + next;
    }
    if (lang === "fr") {
      if (m === 0) return now;
      if (m === 15) return now + " et quart";
      if (m === 30) return now + (h === 12 ? " et demi" : " et demie");
      if (m === 45) return next + " moins le quart";
      return m < 30 ? now + " " + say[m] : next + " moins " + say[60 - m];
    }
    if (m === 0) return now + " en punto";
    if (m === 15) return now + " y cuarto";
    if (m === 30) return now + " y media";
    if (m === 45) return next + " menos cuarto";
    return m < 30 ? now + " y " + say[m] : next + " menos " + say[60 - m];
  }

  function digits(minutes, lang, day) {
    var h = Math.floor(minutes / 60), m = ("0" + minutes % 60).slice(-2);
    if (lang === "fr") return h + N + "h" + N + m;
    if (lang === "en" && day) h = ("0" + h).slice(-2);   // 03:30 on the 24-hour clock
    return h + ":" + m + (lang === "de" ? N + "Uhr" : "");
  }
  // on the twelve-hour face twelve is twelve, not nought
  function faceTime(c, lang) { return digits((c.h) * 60 + c.m, lang); }

  /* Money as the app writes it (lib/ui/questions/spell/money_spelling.dart);
     only French and Spanish cents are spelled out here, where there is room. */
  function spelling(cur, lang) {
    if (cur === "CHF") return lang === "fr" ? { after: N + "fr.", small: N + "centimes", dot: "." } : { after: N + "Fr.", small: N + "Rp.", dot: "." };
    if (cur === "EUR") {
      if (lang === "en") return { before: "\u20ac", small: "c", dot: "." };
      return { after: N + "\u20ac", small: { de: N + "Cent", fr: N + "centimes", es: N + "c\u00e9ntimos" }[lang], dot: "," };
    }
    if (cur === "GBP") return { before: "\u00a3", small: "p", dot: "." };
    return { before: "$", small: "\u00a2", dot: "." };
  }
  function amount(v, cur, lang, how) {
    var s = spelling(cur, lang);
    if (how === "small") return v + s.small;
    var whole = Math.floor(v / 100), rest = v % 100;
    var n = how === "whole" ? String(whole) : whole + s.dot + ("0" + rest).slice(-2);
    return (s.before || "") + n + (s.after || "");
  }
  // which of the three ways a level is written
  function wayOf(level, cur, task) {
    if (level === 1) return "whole";
    if (level === 2) return cur === "MXN" || task === "change" ? "whole" : "small";
    return "exact";
  }

  // -------------------------------------------------------- one page

  function frame(sheet, lang, o, body) {
    var colon = lang === "fr" ? N + ": " : ": ";
    var w = WORDS[lang], W = o.letter ? 215.9 : 210, H = o.letter ? 279.4 : 297;
    var kind = sheet.kind === "grid" ? "tables" : sheet.kind, k = w[kind];
    var out = [], X = 15, R = W - 15;
    out.push(text(X, 21, (o.solved ? w.solutions + colon : "") + k.title, 8.2, { weight: 700 }));
    out.push(text(X, 28.5, heading(sheet, lang), 4, { fill: SOFT, weight: 500 }));
    if (!o.solved) {
      out.push(text(X, 40, w.name, 4, { fill: SOFT }), line(X + 16, 40.6, X + 104, 40.6));
      out.push(text(R - 62, 40, w.date, 4, { fill: SOFT }), line(R - 48, 40.6, R, 40.6));
    }
    wrap(instruction(sheet, lang, o.solved), 78).forEach(function (l, i, all) {
      out.push(text(X, (all.length > 1 ? 48 : 50.5) + i * 5.6, l, 4.5, { weight: 500 }));
    });
    out.push(body({ x: X, y: 57, w: R - X, h: H - 57 - 15 }));
    out.push('<g class="sheet-foot">' + text(X, H - 8.5, "8cto.net", 3.3, { fill: SOFT }) +
      text(R, H - 8.5, w.sheet + " " + sheet.seed, 3.3, { fill: SOFT, at: "end" }) + "</g>");
    var label = (o.solved ? w.solutions + colon : "") + k.title + ", " + heading(sheet, lang) + ", " + w.sheet + " " + sheet.seed;
    return '<svg xmlns="http://www.w3.org/2000/svg" class="page" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(label) + '">' +
      '<rect width="' + W + '" height="' + H + '" fill="#fff"/>' + out.join("") + "</svg>";
  }

  // into lines of so many letters at most
  function wrap(s, most) {
    var lines = [""];
    s.split(" ").forEach(function (word) {
      var last = lines[lines.length - 1];
      if (last && (last + " " + word).length > most) lines.push(word);
      else lines[lines.length - 1] = last ? last + " " + word : word;
    });
    return lines;
  }

  function levelName(sheet, lang) {
    var w = WORDS[lang], k = w[sheet.kind === "grid" ? "tables" : sheet.kind];
    if (sheet.kind === "money") {
      var set = sheet.task === "change" ? "changeLevels" : "levels";
      return (k[set + sheet.cur] || k[set])[sheet.level - 1];
    }
    return k.levels[sheet.level - 1];
  }
  function heading(sheet, lang) {
    var w = WORDS[lang];
    if (sheet.kind === "tables" || sheet.kind === "grid") {
      return w.tables.tasks[sheet.kind === "grid" ? "grid" : sheet.task] + " \u00b7 " + sheet.tables.join(", ");
    }
    return w.level + " " + sheet.level + " \u00b7 " + levelName(sheet, lang);
  }
  function instruction(sheet, lang, solved) {
    var w = WORDS[lang];
    if (sheet.kind === "pyramids") return w.pyramids[E.PYRAMIDS[sheet.level].give];
    if (sheet.kind === "clocks") return w.clocks[sheet.task];
    if (sheet.kind === "grid") return w.tables.grid;
    if (sheet.kind === "tables") return w.tables[sheet.task];
    var key = sheet.task === "make" && solved ? "makeSolved" : sheet.task;
    return w.money[key + sheet.cur] || w.money[key];
  }

  // cells of a grid of cols by rows, each with its middle
  function cells(area, cols, rows) {
    var out = [], w = area.w / cols, h = area.h / rows;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      out.push({ x: area.x + c * w, y: area.y + r * h, w: w, h: h, cx: area.x + (c + 0.5) * w, cy: area.y + (r + 0.5) * h });
    }
    return out;
  }

  // ------------------------------------------------------- the kinds

  function pyramids(sheet, lang, o) {
    return frame(sheet, lang, o, function (area) {
      var three = sheet.items[0].rows.length === 3;
      var at = cells(area, three ? 3 : 2, 4), sw = three ? 17 : 19, sh = 11;
      return sheet.items.map(function (p, i) {
        var c = at[i], n = p.rows.length, top = c.cy - (n * sh) / 2, out = [];
        p.rows.forEach(function (row, r) {
          var y = top + (n - 1 - r) * sh, x0 = c.cx - (row.length * sw) / 2;
          row.forEach(function (v, j) {
            var known = p.given[r][j];
            out.push(box(x0 + j * sw, y, sw, sh, { r: 1.4, fill: known ? "#EEF7FA" : "#fff" }));
            if (known || o.solved) {
              out.push(text(x0 + (j + 0.5) * sw, y + sh / 2 + 2, v, 5.8,
                { at: "middle", weight: known ? 500 : 700, fill: known ? INK : ANSWER, cls: known ? "given" : "answer" }));
            }
          });
        });
        return "<g>" + out.join("") + "</g>";
      }).join("");
    });
  }

  function hand(cx, cy, deg, len, width, colour, cls) {
    var a = deg * Math.PI / 180;
    return line(cx - Math.sin(a) * 2, cy + Math.cos(a) * 2, cx + Math.sin(a) * len, cy - Math.cos(a) * len, { w: width, stroke: colour, cls: cls });
  }
  function face(cx, cy, r, c, colour) {
    var out = ['<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(r) + '" fill="#fff" stroke="' + INK + '" stroke-width=".7"/>'];
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, inner = i % 5 ? r - 1.5 : r - 2.4;
      out.push(line(cx + Math.sin(a) * inner, cy - Math.cos(a) * inner, cx + Math.sin(a) * (r - 0.6), cy - Math.cos(a) * (r - 0.6),
        { stroke: INK, w: i % 5 ? 0.2 : 0.55 }));
    }
    if (c) {
      var at = E.hands(c.h, c.m);
      out.push(hand(cx, cy, at.hour, r * 0.5, 1.8, colour, "hour"), hand(cx, cy, at.minute, r - 2.2, 0.95, colour, "minute"));
    }
    // the numerals over the long hand, with a white rim, so it reaches the
    // minute marks and still covers no number
    for (var h = 1; h <= 12; h++) {
      var b = h * 30 * Math.PI / 180, q = r - 5;
      out.push(text(cx + Math.sin(b) * q, cy - Math.cos(b) * q + 1.45, h, 4, { at: "middle", weight: 600, rim: true }));
    }
    out.push('<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="1.25" fill="' + (c ? colour : INK) + '"/>');
    return out.join("");
  }

  function clocks(sheet, lang, o) {
    return frame(sheet, lang, o, function (area) {
      return sheet.items.map(function (c, i) {
        var at = cells(area, 3, 4)[i], r = Math.min(20, (at.h - 14) / 2);
        var cy = at.y + r + 1, y = cy + r + 7.5, out = [];
        var draw = sheet.task === "draw", solved = o.solved;
        out.push(face(at.cx, cy, r, !draw || solved ? c : null, draw ? ANSWER : INK));
        if (draw) {
          out.push(text(at.cx, y, faceTime(c, lang), 5.4, { at: "middle", weight: 600, cls: "given" }));
        } else if (solved) {
          var says = sheet.task === "words" ? inWords(c.h, c.m, lang) :
            sheet.task === "both" ? digits(c.early, lang, true) + "  /  " + digits(c.late, lang, true) : faceTime(c, lang);
          out.push(text(at.cx, y, says, says.length > 22 ? 4 : 4.8, { at: "middle", weight: 700, fill: ANSWER, cls: "answer" }));
        } else if (sheet.task === "words") {
          out.push(line(at.cx - 26, y + 0.8, at.cx + 26, y + 0.8));
        } else {
          var blank = function (x) {
            var sep = lang === "fr" ? "h" : ":", unit = lang === "de" && sheet.task !== "both" ? "Uhr" : "";
            return line(x - 11, y + 0.8, x - 2.4, y + 0.8) + text(x, y, sep, 5, { at: "middle", weight: 600 }) +
              line(x + 2.4, y + 0.8, x + 11, y + 0.8) + (unit ? text(x + 13, y, unit, 4.4) : "");
          };
          out.push(sheet.task === "both" ? blank(at.cx - 14) + blank(at.cx + 14) : blank(at.cx - (lang === "de" ? 4 : 0)));
        }
        return "<g>" + out.join("") + "</g>";
      }).join("");
    });
  }

  // ---- coins and notes: plain discs and sheets with the value on them,
  //      no copy of the real ones; the sizes are right to each other

  function label(v, cur, lang) {
    if (cur === "CHF") return v === 50 ? ["\u00bd", "Fr."] : v < 100 ? [v, lang === "fr" ? "ct." : "Rp."] : [v / 100, "Fr."];
    if (cur === "EUR") return v < 100 ? [v, "cent"] : [v / 100, "euro"];
    if (cur === "GBP") return v < 100 ? [v + "p", ""] : ["\u00a3" + v / 100, ""];
    return v < 100 ? [v + "\u00a2", ""] : ["$" + v / 100, ""];
  }
  function sizeOf(v, cur, k) {
    if (E.isNote(cur, v)) return { w: 58 * k, h: 29 * k, note: true };
    var c = E.MONEY[cur].coins.filter(function (x) { return x[0] === v; })[0];
    return { w: c[1] * k, h: c[1] * k, look: c[2] };
  }
  var TINT = { copper: "#F1D2BC", brass: "#F6E6B0", silver: "#E8EDF0", ring: "#E8EDF0", gnir: "#F6E6B0" };
  function piece(x, y, v, cur, k, lang) {
    var s = sizeOf(v, cur, k), t = label(v, cur, lang), out, cx = x + s.w / 2, cy = y + s.h / 2;
    if (s.note) {
      out = box(x, y, s.w, s.h, { r: 1, fill: "#E9F3EC", w: 0.45 }) + box(x + 1.2, y + 1.2, s.w - 2.4, s.h - 2.4, { r: 0.6, fill: "none", stroke: LINE, w: 0.2 });
      var big = Math.min(s.h * 0.5, 7.5);
      return "<g data-v=\"" + v + "\">" + out + text(cx, cy + big * 0.35, t[0] + (t[1] ? N + (cur === "EUR" ? "\u20ac" : t[1]) : ""), r2(big), { at: "middle", weight: 700 }) + "</g>";
    }
    var r = s.w / 2, look = s.look || "silver";
    if (look === "seven") {
      var pts = [];
      for (var i = 0; i < 7; i++) {
        var a = i * 2 * Math.PI / 7;
        pts.push(r2(cx + Math.sin(a) * r) + "," + r2(cy - Math.cos(a) * r));
      }
      out = '<polygon points="' + pts.join(" ") + '" fill="' + TINT.silver + '" stroke="' + INK + '" stroke-width=".45" stroke-linejoin="round"/>';
    } else {
      out = '<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(r) + '" fill="' + TINT[look] + '" stroke="' + INK + '" stroke-width=".45"/>';
      if (look === "ring" || look === "gnir") {
        out += '<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(r * 0.74) + '" fill="' + (look === "ring" ? TINT.brass : TINT.silver) + '" stroke="' + LINE + '" stroke-width=".2"/>';
      }
    }
    var n = String(t[0]).length, f = r * (t[1] ? 0.9 : n > 3 ? 0.68 : n > 2 ? 0.78 : 0.95);
    out += text(cx, cy + f * (t[1] ? 0.12 : 0.35), t[0], r2(f), { at: "middle", weight: 700 });
    if (t[1]) out += text(cx, cy + r * 0.58, t[1], r2(r * 0.42), { at: "middle", weight: 500 });
    return "<g data-v=\"" + v + "\">" + out + "</g>";
  }
  // coins and notes in rows, centred in a box, smaller if they must be
  function lay(pieces, cur, x, y, w, h, k, lang) {
    for (; ; k *= 0.94) {
      var rows = [[]], used = 0, gap = 2.2;
      pieces.forEach(function (v) {
        var s = sizeOf(v, cur, k);
        if (used && used + gap + s.w > w) { rows.push([]); used = 0; }
        rows[rows.length - 1].push({ v: v, s: s });
        used += (used ? gap : 0) + s.w;
      });
      var tall = rows.map(function (r) { return Math.max.apply(null, r.map(function (p) { return p.s.h; })); });
      var sum = tall.reduce(function (a, b) { return a + b; }, 0) + gap * (rows.length - 1);
      if (sum > h) continue;
      var top = y + (h - sum) / 2, out = "";
      rows.forEach(function (r, i) {
        var wide = r.reduce(function (a, p) { return a + p.s.w; }, 0) + gap * (r.length - 1), at = x + (w - wide) / 2;
        r.forEach(function (p) { out += piece(at, top + (tall[i] - p.s.h) / 2, p.v, cur, k, lang); at += p.s.w + gap; });
        top += tall[i] + gap;
      });
      return out;
    }
  }

  function money(sheet, lang, o) {
    var cur = sheet.cur, w = WORDS[lang].money, way = wayOf(sheet.level, cur, sheet.task), s = spelling(cur, lang);
    return frame(sheet, lang, o, function (area) {
      var strip = "";
      if (sheet.task === "make") {
        strip = lay(sheet.use.slice().sort(function (a, b) { return a - b; }), cur, area.x, area.y - 1, area.w, 15, 0.5, lang);
        area = { x: area.x, y: area.y + 16, w: area.w, h: area.h - 16 };
      }
      return strip + sheet.items.map(function (it, i) {
        var c = cells(area, 2, 4)[i], x = c.x + 1.5, y = c.y + 1.5, cw = c.w - 3, ch = c.h - 3;
        var out = [box(x, y, cw, ch, { r: 3, stroke: LINE, w: 0.35 })], foot = y + ch - 4.5;
        // the answer, or a line for it with the unit where it belongs
        function answer(xEnd) {
          if (o.solved) {
            out.push(text(xEnd, foot, amount(it.total, cur, lang, way), 5.6, { at: "end", weight: 700, fill: ANSWER, cls: "answer" }));
            return;
          }
          var before = way === "small" ? "" : s.before || "", after = way === "small" ? s.small : s.after || "";
          var wide = after.length * 2.35, x2 = xEnd - wide;
          if (after) out.push(text(xEnd, foot, after.replace(N, ""), 4.8, { at: "end" }));
          out.push(line(x2 - 24, foot + 0.8, x2 - 1, foot + 0.8));
          if (before) out.push(text(x2 - 25, foot, before, 4.8, { at: "end" }));
        }
        if (sheet.task === "count") {
          out.push(lay(it.pieces, cur, x + 3, y + 2, cw - 6, ch - 15, 0.68, lang));
          answer(x + cw - 5);
        } else if (sheet.task === "make") {
          out.push(text(x + 5, y + 8, amount(it.total, cur, lang, way), 6, { weight: 700, cls: "given" }));
          if (o.solved) out.push(lay(it.pieces, cur, x + 3, y + 10, cw - 6, ch - 13, 0.6, lang));
        } else {
          out.push(text(x + 5, y + 9, w.price, 4.4, { fill: SOFT }), text(x + cw - 5, y + 9.4, amount(it.price, cur, lang, way), 6, { at: "end", weight: 700, cls: "given" }));
          var p = sizeOf(it.paid, cur, 0.62);
          out.push(text(x + 5, y + 23.5, w.pay, 4.4, { fill: SOFT }), piece(x + cw - 5 - p.w, y + 22 - p.h / 2, it.paid, cur, 0.62, lang));
          out.push(text(x + 5, foot, w.back, 4.4, { fill: SOFT }));
          answer(x + cw - 5);
        }
        return "<g>" + out.join("") + "</g>";
      }).join("");
    });
  }

  function tables(sheet, lang, o) {
    var w = WORDS[lang];
    return frame(sheet, lang, o, function (area) {
      return sheet.items.map(function (q, i) {
        // down the columns, as a child works
        var col = Math.floor(i / 10), row = i % 10, cw = area.w / 4, ch = area.h / 10;
        var x = area.x + col * cw, y = area.y + (row + 0.5) * ch + 2, out = "";
        function number(name, end, wide) {
          if (q.ask !== name) return text(end, y, q[name], 5.8, { at: "end", weight: 500, cls: "n-" + name });
          return line(end - wide, y + 1, end, y + 1) +
            (o.solved ? text(end - wide / 2, y, q[name], 5.8, { at: "middle", weight: 700, fill: ANSWER, cls: "answer" }) : "");
        }
        out += number("a", x + 9, 7.6);
        out += text(x + 11.8, y, q.how === "share" ? w.share : w.times, 5.8, { at: "middle", cls: "sign" });
        out += number("b", x + 21.2, 7.4);
        out += text(x + 24, y, "=", 5.8, { at: "middle" });
        out += number("c", x + 36, 9.6);
        return "<g>" + out + "</g>";
      }).join("");
    });
  }

  function grid(sheet, lang, o) {
    var w = WORDS[lang];
    return frame(sheet, lang, o, function (area) {
      var n = sheet.across.length + 1, cw = area.w / n, ch = Math.min(cw, area.h / (sheet.tables.length + 1)), out = "";
      for (var r = 0; r <= sheet.tables.length; r++) for (var c = 0; c < n; c++) {
        var x = area.x + c * cw, y = area.y + r * ch, head = r === 0 || c === 0;
        var v = r === 0 && c === 0 ? w.times : r === 0 ? sheet.across[c - 1] : c === 0 ? sheet.tables[r - 1] : sheet.cells[r - 1][c - 1];
        out += box(x, y, cw, ch, { r: 0, fill: head ? "#EEF7FA" : "#fff", stroke: LINE, w: 0.35 });
        if (head || o.solved) {
          out += text(x + cw / 2, y + ch / 2 + 2, v, 5.6, { at: "middle", weight: head ? 700 : 600, fill: head ? INK : ANSWER, cls: head ? "axis" : "answer" });
        }
      }
      return out;
    });
  }

  var KINDS = { pyramids: pyramids, clocks: clocks, money: money, tables: tables, grid: grid };
  return {
    draw: function (sheet, lang, o) { return KINDS[sheet.kind](sheet, lang, o || {}); },
    inWords: inWords, digits: digits, amount: amount, wayOf: wayOf, levelName: levelName
  };
});
