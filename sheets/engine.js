/* The questions on the practice sheets, and their answers.

   No drawing and no page in here: every function takes plain values and
   returns plain values, so tool/test_sheets.mjs can run each of them
   thousands of times and work every answer out a second way. A sheet with a
   wrong solution is the one mistake these pages must not make.

   A sheet is its settings and a number. The same number with the same
   settings always gives the same sheet, which is why the number is printed
   on both pages: a teacher can match the solutions to the sheet, and call
   the same sheet up again.

   Loaded by the pages as a plain script (window.SHEETS) and by the test as a
   CommonJS module. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SHEETS = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ---------------------------------------------------------- the dice

  // mulberry32: small, and the same in every browser
  function dice(seed) {
    var a = seed >>> 0;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var d = {
      // a whole number from lo to hi, both included
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      pick: function (list) { return list[d.int(0, list.length - 1)]; },
      shuffle: function (list) {
        var out = list.slice();
        for (var i = out.length - 1; i > 0; i--) {
          var j = d.int(0, i), t = out[i];
          out[i] = out[j];
          out[j] = t;
        }
        return out;
      }
    };
    return d;
  }

  // Draws until there are n different ones, by key.
  function distinct(n, draw, key) {
    var out = [], seen = {}, tries = 0;
    while (out.length < n) {
      if (++tries > 20000) throw new Error("not enough different questions");
      var x = draw();
      var k = key(x);
      if (seen[k]) continue;
      seen[k] = true;
      out.push(x);
    }
    return out;
  }

  // --------------------------------------------------- number pyramids

  /* rows[0] is the bottom row. Every stone is the sum of the two it stands
     on. `given` has the same shape and says which stones are printed. */
  var PYRAMIDS = {
    1: { rows: 3, top: 10, n: 12, give: "base" },
    2: { rows: 3, top: 20, n: 12, give: "gaps" },
    3: { rows: 4, top: 100, n: 8, give: "base" },
    4: { rows: 4, top: 100, n: 8, give: "gaps" },
    5: { rows: 4, top: 1000, n: 8, give: "gaps" },
    6: { rows: 3, top: 100, n: 12, give: "corners" }
  };

  function build(base) {
    var rows = [base];
    while (rows[rows.length - 1].length > 1) {
      var below = rows[rows.length - 1], row = [];
      for (var i = 0; i + 1 < below.length; i++) row.push(below[i] + below[i + 1]);
      rows.push(row);
    }
    return rows;
  }

  /* What a child can work out one stone at a time: whenever two stones of a
     little triangle are known, the third is a sum or a difference. Returns
     the known stones once nothing more follows. */
  function reach(given) {
    var known = given.map(function (r) { return r.slice(); }), moved = true;
    while (moved) {
      moved = false;
      for (var r = 0; r + 1 < known.length; r++) {
        for (var i = 0; i < known[r + 1].length; i++) {
          var l = known[r][i], q = known[r][i + 1], up = known[r + 1][i];
          if ((l ? 1 : 0) + (q ? 1 : 0) + (up ? 1 : 0) === 2) {
            known[r][i] = known[r][i + 1] = known[r + 1][i] = true;
            moved = true;
          }
        }
      }
    }
    return known;
  }

  function all(marks) {
    return marks.every(function (r) { return r.every(Boolean); });
  }

  function pyramids(level, seed) {
    var L = PYRAMIDS[level], d = dice(seed);
    // the most a bottom stone can be and still leave the top in range, with
    // the rest at least 1 each
    var weights = L.rows === 3 ? [1, 2, 1] : [1, 3, 3, 1];
    var sum = weights.reduce(function (a, b) { return a + b; }, 0);
    var items = distinct(L.n, function () {
      var base, rows, top;
      // a top well up in the range: a level to 100 should look like one
      var aim = L.rows === 3 && L.top === 10 ? 5 : Math.round(L.top * 0.35);
      do {
        base = weights.map(function () { return d.int(1, Math.floor(2.2 * L.top / sum)); });
        rows = build(base);
        top = rows[rows.length - 1][0];
      } while (top > L.top || top < aim);
      return { rows: rows };
    }, function (p) { return p.rows[0].join(","); });

    items.forEach(function (p) {
      if (L.give === "base") {
        p.given = p.rows.map(function (r, i) { return r.map(function () { return i === 0; }); });
      } else if (L.give === "corners") {
        // the top and the two outer stones of the bottom row
        p.given = p.rows.map(function (r, i) {
          return r.map(function (_, j) {
            return i === p.rows.length - 1 || (i === 0 && (j === 0 || j === r.length - 1));
          });
        });
      } else {
        do {
          p.given = p.rows.map(function (r) { return r.map(function () { return true; }); });
          var cells = [];
          p.rows.forEach(function (r, i) { r.forEach(function (_, j) { cells.push([i, j]); }); });
          d.shuffle(cells).forEach(function (c) {
            p.given[c[0]][c[1]] = false;
            if (!all(reach(p.given))) p.given[c[0]][c[1]] = true;
          });
          // at least one stone below the top must need taking away
        } while (p.given[0].every(Boolean));
      }
    });
    return { kind: "pyramids", level: level, seed: seed, items: items };
  }

  // -------------------------------------------------- telling the time

  /* h is 1 to 12, m is 0 to 59. The hands follow: the hour hand has moved
     on by half a degree for every minute. */
  function hands(h, m) {
    return { hour: (h % 12) * 30 + m / 2, minute: m * 6 };
  }

  function minutesOf(level, d) {
    var i, out = [];
    function add(n, list) { for (i = 0; i < n; i++) out.push(d.pick(list)); }
    var fives = [5, 10, 20, 25, 35, 40, 50, 55], ones = [];
    for (var m = 1; m < 60; m++) if (m % 5) ones.push(m);
    if (level === 1) add(12, [0]);
    else if (level === 2) { add(4, [0]); add(8, [30]); }
    else if (level === 3) { add(2, [0]); add(2, [30]); add(4, [15]); add(4, [45]); }
    else if (level === 4) { add(1, [0]); add(1, [30]); add(1, [15]); add(1, [45]); add(8, fives); }
    else add(12, ones);
    return d.shuffle(out);
  }

  // task: "read" the clock, write it in "words", "draw" the hands, or write
  // "both" times of day it can be
  function clocks(level, task, seed) {
    var d = dice(seed);
    var hours = d.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    var items = minutesOf(level, d).map(function (m, i) { return { h: hours[i], m: m }; });
    items.forEach(function (c) {
      c.early = (c.h % 12) * 60 + c.m;   // minutes since midnight
      c.late = c.early + 12 * 60;        // the same face twelve hours on
    });
    return { kind: "clocks", level: level, task: task, seed: seed, items: items };
  }

  // ------------------------------------------------------------- money

  /* Amounts are whole numbers of the small unit (Rappen, cents, pence), so
     nothing is ever rounded. `mm` is a coin's true diameter, so the drawn
     coins stand in the right size to each other; notes have none. `step` is
     the smallest coin a price may need. */
  var MONEY = {
    CHF: {
      step: 5,
      coins: [[5, 17.15, "brass"], [10, 19.15], [20, 21.05], [50, 18.2], [100, 23.2], [200, 27.4], [500, 31.45]],
      notes: [1000, 2000, 5000, 10000, 20000]
    },
    EUR: {
      step: 1,
      coins: [[1, 16.25, "copper"], [2, 18.75, "copper"], [5, 21.25, "copper"], [10, 19.75, "brass"],
        [20, 22.25, "brass"], [50, 24.25, "brass"], [100, 23.25, "gnir"], [200, 25.75, "ring"]],
      notes: [500, 1000, 2000, 5000, 10000, 20000]
    },
    GBP: {
      step: 1,
      coins: [[1, 20.3, "copper"], [2, 25.9, "copper"], [5, 18], [10, 24.5], [20, 21.4, "seven"],
        [50, 27.3, "seven"], [100, 23.43, "gnir"], [200, 28.4, "gnir"]],
      notes: [500, 1000, 2000, 5000]
    },
    USD: {
      step: 1,
      coins: [[1, 19.05, "copper"], [5, 21.21], [10, 17.91], [25, 24.26]],
      notes: [100, 500, 1000, 2000, 5000, 10000]
    },
    MXN: {
      step: 50,
      coins: [[50, 17], [100, 21, "ring"], [200, 23, "ring"], [500, 25.5, "ring"], [1000, 28, "gnir"]],
      notes: [2000, 5000, 10000, 20000, 50000]
    }
  };

  function coinValues(cur) { return MONEY[cur].coins.map(function (c) { return c[0]; }); }

  /* What a level may use, and how far it goes, per currency:
     1 whole units up to 10, 2 small coins below one unit, 3 both together,
     4 notes and coins. Mexico hardly uses centavos, so its second level is
     coins up to 50 pesos. */
  function moneyLevel(cur, level) {
    var coins = coinValues(cur), notes = MONEY[cur].notes;
    var small = coins.filter(function (v) { return v < 100; });
    var whole = coins.filter(function (v) { return v >= 100; });
    var littleNotes = notes.filter(function (v) { return v <= 500; });
    if (level === 1) return { use: whole.concat(littleNotes).filter(function (v) { return v <= 500; }), max: 1000, min: 200, n: [2, 5] };
    if (level === 2) {
      if (cur === "MXN") return { use: whole, max: 5000, min: 1200, n: [3, 7] };
      return { use: small, max: 99, min: 10, n: [2, 6] };
    }
    if (level === 3) return { use: coins.concat(littleNotes), max: 2000, min: 110, n: [4, 7], both: true };
    return { use: coins.concat(notes.filter(function (v) { return v <= 10000; })), max: 20000, min: 1000, n: [4, 7], both: true, paper: true };
  }

  function total(pieces) { return pieces.reduce(function (a, b) { return a + b; }, 0); }

  function down(a, b) { return b - a; }

  // The fewest coins and notes that make the amount, largest first. For all
  // five currencies taking the largest that fits is the shortest way; the
  // test proves it.
  function fewest(amount, use) {
    var out = [], left = amount;
    use.slice().sort(down).forEach(function (v) {
      while (left >= v) { out.push(v); left -= v; }
    });
    if (left) throw new Error("cannot make " + amount);
    return out;
  }

  function isNote(cur, v) { return MONEY[cur].notes.indexOf(v) !== -1; }

  // task: "count" the money, work out the "change", or "make" the amount
  function money(level, task, cur, seed) {
    var d = dice(seed), L = moneyLevel(cur, level), items;

    function handful() {
      for (;;) {
        var n = d.int(L.n[0], L.n[1]), pieces = [];
        while (pieces.length < n) pieces.push(d.pick(L.use));
        var sum = total(pieces);
        if (sum > L.max || sum < L.min) continue;
        if (L.both && !(pieces.some(function (v) { return v < 100; }) &&
          pieces.some(function (v) { return v >= 100; }))) continue;
        var paper = pieces.filter(function (v) { return isNote(cur, v); }).length;
        if (L.paper && (paper < 1 || paper > 3)) continue;
        if (level === 3 && paper > 4) continue;
        return { pieces: pieces.sort(down), total: sum };
      }
    }

    if (task === "count") {
      items = distinct(8, handful, function (x) { return x.total; });
    } else if (task === "make") {
      items = distinct(8, function () {
        var x = handful();
        x.pieces = fewest(x.total, L.use);
        return x;
      }, function (x) { return x.total; });
      // a box holds eight pieces
      items.forEach(function (x) { if (x.pieces.length > 8) throw new Error("too many pieces"); });
    } else {
      var step = MONEY[cur].step;
      var pays = { 1: [1000], 2: [2000], 3: [500, 1000, 2000], 4: [2000, 5000, 10000] }[level];
      if (cur === "MXN") pays = { 1: [1000], 2: [2000], 3: [2000, 5000], 4: [5000, 10000, 20000] }[level];
      // there is no hundred-pound note
      pays = pays.filter(function (v) { return coinValues(cur).indexOf(v) !== -1 || isNote(cur, v); });
      items = distinct(8, function () {
        var paid = d.pick(pays), price;
        if (level < 3) price = d.int(level === 1 ? 1 : 3, paid / 100 - 1) * 100;
        else if (level === 3) price = d.int(1, paid / 50 - 1) * 50;
        else price = d.int(Math.ceil(paid * 0.12 / step), Math.floor((paid - 1) / step)) * step;
        return { price: price, paid: paid, total: paid - price };
      }, function (x) { return x.price + "/" + x.paid; });
    }
    return { kind: "money", level: level, task: task, cur: cur, seed: seed, use: L.use, items: items };
  }

  // ------------------------------------------------------ times tables

  var TABLES = { 1: [2, 5, 10], 2: [3, 4, 6], 3: [7, 8, 9], 4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5: [11, 12] };

  /* a × b = c. ask names the number left blank. task: "times", "gap" (one
     of the factors is missing), "share" (division) or "mix" of the three. */
  function tables(which, task, seed, upTo) {
    var d = dice(seed), pool = [], seen = {}, items = [];
    which.forEach(function (t) {
      for (var i = 1; i <= (upTo || 10); i++) {
        [[t, i], [i, t]].forEach(function (p) {
          var k = p[0] + "x" + p[1];
          if (!seen[k]) { seen[k] = true; pool.push(p); }
        });
      }
    });
    var bag = [];
    while (items.length < 40) {
      if (!bag.length) bag = d.shuffle(pool);
      var p = bag.pop();
      var how = task === "mix" ? d.pick(["times", "gap", "share"]) : task;
      var a = p[0], b = p[1], c = a * b;
      var it = how === "share" ? { how: how, a: c, b: a, c: b, ask: "c" } :
        { how: how, a: a, b: b, c: c, ask: how === "gap" ? d.pick(["a", "b"]) : "c" };
      it.answer = it[it.ask];
      items.push(it);
    }
    return { kind: "tables", tables: which, task: task, seed: seed, items: items };
  }

  // the grid to fill in: the chosen tables down the side, 1 to 10 across, or
  // as far as the language's schools go (English: 12)
  function grid(which, seed, upTo) {
    var across = [];
    for (var i = 1; i <= (upTo || 10); i++) across.push(i);
    return {
      kind: "grid", tables: which, seed: seed, across: across,
      cells: which.map(function (t) {
        return across.map(function (i) { return t * i; });
      })
    };
  }

  return {
    dice: dice, pyramids: pyramids, reach: reach, PYRAMIDS: PYRAMIDS,
    clocks: clocks, hands: hands,
    money: money, MONEY: MONEY, moneyLevel: moneyLevel, fewest: fewest, isNote: isNote,
    tables: tables, grid: grid, TABLES: TABLES
  };
});
