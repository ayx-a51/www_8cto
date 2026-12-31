"""Writes the practice-sheet pages: `python3 tool/sheet_pages.py`.

Six pages in four languages share one frame, so they are written by this
script from the texts in sheet_texts/<lang>.py. Change a text there, or the
frame here, and run it again; `--check` writes nothing and fails if a page on
disk is not what a run would write. The pages themselves are plain files and
need no build to be served.

Links are relative, so the pages also work from a folder on disk.
"""
import html
import importlib.util
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://8cto.net/"
DATE = "2026-12-31"   # lastmod in the sitemap: change it with the texts
LANGS = ["en", "de", "es", "fr"]   # the order of the site's own switcher
NAMES = {"en": "English", "de": "Deutsch", "es": "Español", "fr": "Français"}
LOCALE = {"en": "en_GB", "de": "de_CH", "es": "es_ES", "fr": "fr_FR"}
FOLDER = {"en": "worksheets/", "de": "de/arbeitsblaetter/", "es": "es/fichas/", "fr": "fr/fiches/"}
PRIVACY = {"en": "privacy.html", "de": "de/datenschutz.html", "es": "es/privacidad.html", "fr": "fr/confidentialite.html"}
HOME = {"en": "", "de": "de/", "es": "es/", "fr": "fr/"}
FILE = {
    "hub": dict.fromkeys(LANGS, ""),
    "pyramids": {"en": "number-pyramids.html", "de": "zahlenmauern.html", "es": "piramides-de-numeros.html", "fr": "pyramides-additives.html"},
    "clocks": {"en": "telling-the-time.html", "de": "uhrzeit.html", "es": "las-horas.html", "fr": "lire-l-heure.html"},
    "money": {"en": "counting-money.html", "de": "geld.html", "es": "contar-dinero.html", "fr": "monnaie.html"},
    "tables": {"en": "times-tables.html", "de": "einmaleins.html", "es": "tablas-de-multiplicar.html", "fr": "tables-de-multiplication.html"},
    "card": {"en": "station-card.html", "de": "postenkarte.html", "es": "ficha-de-rincon.html", "fr": "fiche-atelier.html"},
}
PAGES = list(FILE)


def texts(lang):
    path = ROOT / "tool" / "sheet_texts" / f"{lang}.py"
    spec = importlib.util.spec_from_file_location(f"sheet_{lang}", path)
    module = importlib.util.module_from_spec(spec)
    sys.dont_write_bytecode = True
    spec.loader.exec_module(module)
    return tidy(module.T, lang)


def tidy(x, lang):
    """French punctuation takes a no-break space (U+00A0, as on the rest of
    the site); numbers keep their unit, in every language."""
    if isinstance(x, dict):
        return {k: tidy(v, lang) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return type(x)(tidy(v, lang) for v in x)
    if not isinstance(x, str):
        return x
    if lang == "fr":
        x = re.sub(r" ([;:!?»])", "\u00a0\\1", x).replace("« ", "«\u00a0")
        x = re.sub(r"(\d) h (\d)", "\\1\u00a0h\u00a0\\2", x)
    x = re.sub(r"(\d) (€|Uhr|Fr\.|Rappen|Franken|Cent|centimes|céntimos|Min\.|min)", "\\1\u00a0\\2", x)
    return re.sub(r" ([−×·÷:=]) (?=[\d?])", "\u00a0\\1\u00a0", x)


def path(page, lang):
    return FOLDER[lang] + FILE[page][lang]


def up(lang):
    return "../" * FOLDER[lang].count("/")


def body_of(sections, links):
    out = []
    for head, parts in sections:
        out.append(f"    <h2>{head}</h2>")
        for part in parts:
            if isinstance(part, list):
                out.append("    <ul>")
                out += [f"      <li>{li}</li>" for li in part]
                out.append("    </ul>")
            else:
                out.append(f"    <p>{part}</p>")
    text = "\n".join(out)
    for k, v in links.items():
        text = text.replace("{" + k + "}", v)
    return text


def card_html(c):
    e = html.escape
    steps = "\n".join(f'        <li><b>{e(t)}</b><span>{e(s)}</span></li>' for t, s in c["steps"])
    slip = f"""      <section class="slip">
        <h3>{e(c['slip_h'])}</h3>
        <p class="line"><span>{{name}}</span><i></i><span>{{date}}</span><i class="short"></i></p>
        <p class="line"><span>{e(c['slip_right'])}</span><i class="short"></i><span>{e(c['slip_of'])}</span></p>
        <p>{e(c['slip_three'])}</p>
        <p class="line sum"><i></i><span>{{sign}}</span><i></i><span>=</span><i></i></p>
        <p class="line sum"><i></i><span>{{sign}}</span><i></i><span>=</span><i></i></p>
        <p class="line sum"><i></i><span>{{sign}}</span><i></i><span>=</span><i></i></p>
        <p>{e(c['slip_trick'])}</p>
        <p class="line"><i></i></p>
      </section>"""
    return f"""  <div class="station">
    <article class="sheet-page">
      <header><h2>{e(c['head'])}</h2><p>{" · ".join(e(m) for m in c['meta'])}</p></header>
      <h3>{e(c['aim_h'])}</h3>
      <p class="aim">{e(c['aim'])}</p>
      <h3>{e(c['need_h'])}</h3>
      <ul>
{chr(10).join(f'        <li>{e(n)}</li>' for n in c['need'])}
      </ul>
      <h3>{e(c['steps_h'])}</h3>
      <ol class="steps">
{steps}
      </ol>
      <h3>{e(c['alt_h'])}</h3>
      <p>{e(c['alt'])}</p>
      <h3>{e(c['easy_h'])}</h3>
      <p>{e(c['easy'])}</p>
      <p class="foot">{e(c['sheet_link'])}</p>
    </article>
    <div class="sheet-page slips">
{chr(10).join([slip] * 4)}
    </div>
  </div>"""


NAME_DATE = {"en": ("Name", "Date", "×"), "de": ("Name", "Datum", "·"), "es": ("Nombre", "Fecha", "×"), "fr": ("Prénom", "Date", "×")}


def page(name, lang, t):
    p, root, here = t[name], up(lang), SITE + path(name, lang)
    e = lambda s: html.escape(s, quote=True)
    links = {"home": root + HOME[lang], "card": FILE["card"][lang], "tables": FILE["tables"][lang]}
    alternates = "\n".join(
        f'<link rel="alternate" hreflang="{l}" href="{SITE}{path(name, l)}">' for l in LANGS
    ) + f'\n<link rel="alternate" hreflang="x-default" href="{SITE}{path(name, "en")}">'
    menu = "\n".join(
        f'      <li><span aria-current="page" lang="{l}">{NAMES[l]}</span></li>' if l == lang else
        f'      <li><a href="{root}{path(name, l)}" hreflang="{l}" lang="{l}">{NAMES[l]}</a></li>' for l in LANGS)
    foot = "\n".join(f'    <a href="{root}{path(name, l)}" hreflang="{l}" lang="{l}">{NAMES[l]}</a>' for l in LANGS if l != lang)
    tiles = "\n".join(
        f'    <a class="tile" href="{FILE[k][lang]}"><h3>{t["tiles"][k][0]}</h3><p>{t["tiles"][k][1]}</p></a>'
        for k in PAGES if k not in ("hub", name))
    crumb = "" if name == "hub" else f'    <p class="crumb"><a href="./">{t["crumb"]}</a></p>\n'
    if name == "hub":
        main = f'  <div class="wrap tiles">\n{tiles}\n  </div>'
    elif name == "card":
        n, d, s = NAME_DATE[lang]
        card = card_html(p).replace("{name}", n).replace("{date}", d).replace("{sign}", s)
        main = (f'  <div class="wrap card tool">\n    <div class="go"><button type="button" class="btn btn-sun" id="print">{t["print"]}</button></div>\n{card}\n  </div>')
    else:
        main = f'  <div class="wrap card tool" id="sheet-tool" data-kind="{name}">\n    <noscript><p>{t["noscript"]}</p></noscript>\n  </div>'
    more = "" if name == "hub" else f'  <section class="wrap">\n    <h2>{t["more"]}</h2>\n    <div class="tiles">\n{tiles}\n    </div>\n  </section>\n'
    scripts = "" if name in ("hub", "card") else "".join(
        f'<script src="{root}sheets/{f}.js"></script>\n' for f in ("engine", "words", "draw", "page"))
    data = {
        "@context": "https://schema.org",
        "@type": "CollectionPage" if name == "hub" else "LearningResource",
        "name": p["h1"], "description": p["desc"], "url": here, "inLanguage": lang,
        "isAccessibleForFree": True,
        "publisher": {"@type": "Organization", "@id": "https://a51.io/#organization", "name": "A51", "url": "https://a51.io/"},
    }
    if name != "hub":
        data["learningResourceType"] = {"en": "Worksheet", "de": "Arbeitsblatt", "es": "Ficha de ejercicios", "fr": "Fiche d’exercices"}[lang]
    image = "og.png" if lang == "en" else f"og-{lang}.png"
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<!-- Written by tool/sheet_pages.py from tool/sheet_texts/{lang}.py: change it there. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p['title'])}</title>
<meta name="description" content="{e(p['desc'])}">
<meta name="theme-color" content="#0B3C5D">
<meta property="og:title" content="{e(p['h1'])}">
<meta property="og:description" content="{e(p['desc'])}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="8ctoMath">
<meta property="og:url" content="{here}">
<meta property="og:image" content="{SITE}img/{image}">
<meta property="og:locale" content="{LOCALE[lang]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{here}">
{alternates}
<link rel="icon" href="{root}favicon.ico" sizes="any">
<link rel="icon" href="{root}favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="{root}apple-touch-icon.png">
<link rel="stylesheet" href="{root}sheets/sheets.css">
<script type="application/ld+json">
{json.dumps(data, ensure_ascii=False, indent=2)}
</script>
</head>
<body>

<header class="wrap top">
  <a class="home" href="{root}{HOME[lang]}">
    <img src="{root}img/mark.png" alt="" width="46" height="46">
    <span class="name">8ctoMath</span>
  </a>
  <details class="lang">
    <summary aria-label="{t['language']}">{lang.upper()}<span class="chev" aria-hidden="true"></span></summary>
    <ul>
{menu}
    </ul>
  </details>
</header>

<main>
  <div class="wrap head">
{crumb}    <h1>{p['h1']}</h1>
    <p class="lede">{p['intro']}</p>
  </div>

{main}

  <section class="wrap card words">
{body_of(p['sections'], links)}
  </section>

{more}
  <p class="wrap about">{t['about'].replace('{home}', links['home'])}</p>
</main>

<footer>
  <div class="wrap frow">
    <img src="{root}img/mark.png" alt="{t['logo']}" width="28" height="28">
    <a href="{root}{PRIVACY[lang]}">{t['privacy']}</a>
    <a href="mailto:hi@8cto.net">hi@8cto.net</a>
{foot}
    <span class="copy">&copy; <a href="https://a51.io">A51</a></span>
  </div>
</footer>

{scripts}<script src="{root}sheets/menu.js"></script>
</body>
</html>
"""


def sitemap():
    """The sheets' own sitemap, named in robots.txt beside the site's."""
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for name in PAGES:
        for lang in LANGS:
            out += ["  <url>", f"    <loc>{SITE}{path(name, lang)}</loc>", f"    <lastmod>{DATE}</lastmod>"]
            out += [f'    <xhtml:link rel="alternate" hreflang="{l}" href="{SITE}{path(name, l)}"/>' for l in LANGS]
            out += [f'    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{path(name, "en")}"/>', "  </url>"]
    return "\n".join(out + ["</urlset>", ""])


def main():
    check, wrong = "--check" in sys.argv, []
    files = {"sitemap-sheets.xml": sitemap()}
    for lang in LANGS:
        t = texts(lang)
        for name in PAGES:
            files[path(name, lang) + ("index.html" if name == "hub" else "")] = page(name, lang, t)
    for rel, content in files.items():
        f = ROOT / rel
        if check:
            if not f.exists() or f.read_text(encoding="utf-8") != content:
                wrong.append(rel)
            continue
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(content, encoding="utf-8")
    print(f"{len(files)} files" + (f", not up to date: {', '.join(wrong)}" if wrong else " up to date" if check else " written"))
    sys.exit(1 if wrong else 0)


if __name__ == "__main__":
    main()
