/* The controls of a practice-sheet page. The page holds one
   <div id="sheet-tool" data-kind="pyramids|clocks|money|tables">; this fills
   it with the controls and the two pages, and makes a new sheet at each tap.

   Nothing leaves the browser: no request is made, and nothing is stored. The
   settings and the sheet's number stand in the address after the #, so a
   sheet can be bookmarked or called up again. */
(function () {
  "use strict";
  var tool = document.getElementById("sheet-tool");
  if (!tool) return;
  var E = window.SHEETS, D = window.SHEET_DRAW, lang = document.documentElement.lang.slice(0, 2);
  var W = window.SHEET_WORDS[lang], kind = tool.dataset.kind, words = W[kind], ui = W.ui;

  // the countries whose printers hold US Letter
  var region = (navigator.language || "").split("-").pop().toUpperCase();
  var LETTER = ["US", "CA", "MX", "CO", "CL", "VE", "PH", "GT", "CR", "PA", "DO", "PR", "SV", "NI", "419"];

  function fresh() { return 10000 + Math.floor(Math.random() * 90000); }
  var tasks = words.tasks ? Object.keys(words.tasks) : [];
  var state = {
    level: 1, task: tasks[0] || "", cur: W.currencies[0], tables: E.TABLES[1].slice(),
    letter: LETTER.indexOf(region) !== -1, n: fresh()
  };
  if (kind === "money") {
    var home = { CH: "CHF", LI: "CHF", US: "USD", GB: "GBP", MX: "MXN", IE: "EUR", DE: "EUR", AT: "EUR", LU: "EUR", BE: "EUR", FR: "EUR", ES: "EUR", IT: "EUR", NL: "EUR" }[region];
    if (W.currencies.indexOf(home) !== -1) state.cur = home;
  }
  var most = { pyramids: 6, clocks: 5, money: 4, tables: 5 }[kind];

  // ---------------------------------------------------- the address

  (function read() {
    location.hash.slice(1).split("&").forEach(function (part) {
      var k = part.split("=")[0], v = decodeURIComponent(part.split("=")[1] || "");
      if (k === "level" && +v >= 1 && +v <= most && +v % 1 === 0) state.level = +v;
      if (k === "task" && tasks.indexOf(v) !== -1) state.task = v;
      if (k === "money" && W.currencies.indexOf(v) !== -1) state.cur = v;
      if (k === "paper") state.letter = v === "letter";
      if (k === "sheet" && /^[1-9]\d{4}$/.test(v)) state.n = +v;
      if (k === "tables" && /^(\d|1[0-2])(,(\d|1[0-2]))*$/.test(v)) {
        var t = v.split(",").map(Number).filter(function (x, i, a) { return x >= 1 && a.indexOf(x) === i; });
        if (t.length) state.tables = t.sort(function (a, b) { return a - b; });
      }
    });
    if (state.task === "words" && state.level === 5) state.level = 4;
  })();

  function write() {
    var parts = [];
    if (kind === "tables") parts.push("tables=" + state.tables.join(","));
    else parts.push("level=" + state.level);
    if (state.task) parts.push("task=" + state.task);
    if (kind === "money") parts.push("money=" + state.cur);
    if (state.letter) parts.push("paper=letter");
    parts.push("sheet=" + state.n);
    try { history.replaceState(null, "", "#" + parts.join("&")); } catch (e) {}
  }

  // ----------------------------------------------------- the controls

  function el(tag, attrs, inside) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    });
    (inside || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  // a row of pills, one of which is chosen (or several, for the tables)
  function pills(name, legend, options, chosen, change, many) {
    return el("fieldset", { class: "pills" + (many ? " many" : "") }, [el("legend", { text: legend }), el("div", {}, options.map(function (o) {
      var input = el("input", { type: many ? "checkbox" : "radio", name: name, value: o.value, checked: chosen(o.value), disabled: !!o.off });
      input.addEventListener("change", function () { change(o.value, input); });
      return el("label", {}, [input, el("span", { text: o.text })]);
    }))]);
  }

  var controls = el("div", { class: "controls" }), sheets = el("div", { id: "sheets" });
  var again = el("button", { type: "button", class: "btn btn-sun", text: ui.again });
  var print = el("button", { type: "button", class: "btn btn-sea", text: ui.print });
  var both = el("input", { type: "checkbox", id: "with-solutions", checked: true });
  var paperStyle = el("style");
  document.head.appendChild(paperStyle);

  function same(a, b) { return a.join() === b.join(); }

  function build() {
    var rows = [];
    if (tasks.length) rows.push(pills("task", ui.task, tasks.map(function (t) { return { value: t, text: words.tasks[t] }; }),
      function (v) { return v === state.task; }, function (v) {
        state.task = v;
        if (v === "words" && state.level === 5) state.level = 4;
        show(true);
      }));
    if (kind === "money") rows.push(pills("cur", ui.cur, W.currencies.map(function (c) { return { value: c, text: W.cur[c] }; }),
      function (v) { return v === state.cur; }, function (v) { state.cur = v; show(true); }));
    if (kind === "tables") {
      rows.push(pills("tables", ui.tables, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return { value: n, text: String(n) }; }),
        function (v) { return state.tables.indexOf(v) !== -1; }, function (v, input) {
          var next = state.tables.filter(function (x) { return x !== v; });
          if (input.checked) next.push(v);
          if (!next.length) { input.checked = true; return; }   // one table at least
          state.tables = next.sort(function (a, b) { return a - b; });
          show(true);
        }, true));
      rows.push(pills("level", ui.level, [1, 2, 3, 4, 5].map(function (n) { return { value: n, text: words.levels[n - 1] }; }),
        function (v) { return same(state.tables, E.TABLES[v]); }, function (v) { state.tables = E.TABLES[v].slice(); show(true); }));
    } else {
      var list = [];
      for (var n = 1; n <= most; n++) {
        list.push({ value: n, text: n + " \u00b7 " + D.levelName({ kind: kind, level: n, task: state.task, cur: state.cur }, lang), off: state.task === "words" && n === 5 });
      }
      rows.push(pills("level", ui.level, list, function (v) { return v === state.level; }, function (v) { state.level = v; show(true); }));
    }
    rows.push(pills("paper", ui.paper, [{ value: "a4", text: "A4" }, { value: "letter", text: ui.letter }],
      function (v) { return (v === "letter") === state.letter; }, function (v) { state.letter = v === "letter"; show(false); }));

    var focus = document.activeElement && controls.contains(document.activeElement) ? document.activeElement : null;
    var key = focus && focus.name ? [focus.name, focus.value] : null;
    controls.replaceChildren.apply(controls, rows);
    if (key) {
      var back = controls.querySelector('input[name="' + key[0] + '"][value="' + key[1] + '"]');
      if (back) back.focus({ preventScroll: true });
    }
  }

  // ------------------------------------------------------- the sheet

  function make() {
    if (kind === "pyramids") return E.pyramids(state.level, state.n);
    if (kind === "clocks") return E.clocks(state.level, state.task, state.n);
    if (kind === "money") return E.money(state.level, state.task, state.cur, state.n);
    return state.task === "grid" ? E.grid(state.tables, state.n, W.upTo) : E.tables(state.tables, state.task, state.n, W.upTo);
  }

  function show(renew) {
    if (renew) state.n = fresh();
    build();
    var sheet = make();
    // drawn from numbers and this file's own words only, so markup is safe
    sheets.innerHTML = '<div class="paper">' + D.draw(sheet, lang, { letter: state.letter }) + "</div>" +
      '<div class="paper solution">' + D.draw(sheet, lang, { letter: state.letter, solved: true }) + "</div>";
    paperStyle.textContent = "@page{size:" + (state.letter ? "letter" : "A4") + " portrait;margin:0}";
    sheets.classList.toggle("sheet-only", !both.checked);
    write();
  }

  again.addEventListener("click", function () { show(true); });
  print.addEventListener("click", function () { window.print(); });
  both.addEventListener("change", function () { sheets.classList.toggle("sheet-only", !both.checked); });

  tool.replaceChildren(
    controls,
    el("div", { class: "go" }, [again, print, el("label", { class: "check" }, [both, el("span", { text: ui.withSolutions })])]),
    sheets
  );
  show(false);
})();
