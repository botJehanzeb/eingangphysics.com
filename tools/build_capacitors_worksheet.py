#!/usr/bin/env python3
"""Generate worksheets/capacitors/index.html from the capacitors data bundle."""
from html import escape
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = Path(sys.argv[1] if len(sys.argv) > 1 else "/cursor/stores/bot/worksheets/capacitors")
OUT = ROOT / "worksheets" / "capacitors" / "index.html"

DIFF = {"Foundation": "foundation", "Standard": "standard", "Top grade": "top"}
CONCEPTS = [
    "charging and discharging",
    "capacitance",
    "exponential decay graphs",
    "time constant",
    "energy stored",
    "capacitors in series and parallel",
    "electric fields",
    "electromagnetic induction",
]


def display_size(width, height):
    """Figures were cropped from 250 DPI renders, so show them near printed size.

    Keep the full-resolution file for retina. Display at 0.5× stored pixels.
    """
    width = int(width)
    height = int(height)
    disp_w = max(1, round(width * 0.5))
    disp_h = max(1, round(height * disp_w / width))
    return disp_w, disp_h


def figure_html(fig):
    name = Path(fig["file"]).name
    caption = fig.get("caption") or ""
    cap = f"<figcaption>{escape(caption)}</figcaption>" if caption else ""
    disp_w, disp_h = display_size(fig["width"], fig["height"])
    return (
        f'<figure class="ws-figure">'
        f'<img src="../../img/worksheets/capacitors/{escape(name)}" '
        f'width="{disp_w}" height="{disp_h}" '
        f'alt="{escape(fig["alt"])}" loading="lazy" decoding="async">'
        f"{cap}</figure>"
    )


def part_html(part):
    marks = part["marks"]
    mark = f' <span class="ws-part-marks">({marks})</span>' if marks else ""
    return (
        f'<div class="ws-part"><p class="ws-part-label"><strong>{escape(part["label"])}</strong>{mark}</p>'
        f'{part["html"]}</div>'
    )


def card_html(q, n):
    concepts = q["concepts"]
    tags = "".join(f'<span class="tag">{escape(c)}</span>' for c in concepts)
    figures = "".join(figure_html(f) for f in q["figures"])
    parts = "".join(part_html(p) for p in q["parts"])
    marks = q["marks"]
    mark_label = "1 mark" if marks == 1 else f"{marks} marks"
    return f'''<article class="ws-card" id="{escape(q["id"])}" data-difficulty="{DIFF[q["difficulty"]]}" data-concepts="{escape("|".join(concepts))}" data-marks="{marks}">
<p class="ws-label">{escape(q["source"])}</p>
<div class="ws-meta">
<span class="ws-diff">{escape(q["difficulty"])}</span>
{tags}
<span class="ws-marks">{mark_label}</span>
</div>
<h2>Question {n}</h2>
<div class="ws-stem">{q["stem_html"]}</div>
{figures}
{parts}
<details class="answer-toggle">
<summary>Show mark scheme</summary>
<div class="answer-body">{q["markscheme_html"]}</div>
</details>
<div class="ws-actions"><a href="../../capacitors/#videos">Watch the capacitors walkthrough</a></div>
</article>'''


def concept_buttons():
    labels = {
        "charging and discharging": "Charging and discharging",
        "capacitance": "Capacitance",
        "exponential decay graphs": "Exponential decay graphs",
        "time constant": "Time constant",
        "energy stored": "Energy stored",
        "capacitors in series and parallel": "Capacitors in series and parallel",
        "electric fields": "Electric fields",
        "electromagnetic induction": "Electromagnetic induction",
    }
    return "\n".join(
        f'<button type="button" class="chip" data-filter-concept="{escape(c)}" aria-pressed="false">{escape(labels[c])}</button>'
        for c in CONCEPTS
    )


def main():
    questions = json.loads((BUNDLE / "questions.json").read_text())
    if len(questions) != 40:
        raise SystemExit(f"expected 40 questions, got {len(questions)}")
    total_marks = sum(q["marks"] for q in questions)
    cards = "\n\n".join(card_html(q, i) for i, q in enumerate(questions, 1))
    html = f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Capacitors Worksheet: 40 Edexcel IAL Past Paper Questions | EinGang Physics</title>
<meta name="description" content="40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included.">
<link rel="canonical" href="https://eingangphysics.com/worksheets/capacitors/">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:site_name" content="Eingang Physics"><meta property="og:title" content="Capacitors Worksheet: 40 Edexcel IAL Past Paper Questions | EinGang Physics"><meta property="og:description" content="40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included."><meta property="og:url" content="https://eingangphysics.com/worksheets/capacitors/"><meta property="og:image" content="https://i.ytimg.com/vi/Ybhjo1Ei-pI/hqdefault.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../../assets/site.css">
<script defer src="../../assets/site.js"></script>
<script defer src="../../assets/worksheets.js"></script>
<script type="application/ld+json">{{"@context":"https://schema.org","@graph":[{{"@type":"Organization","@id":"https://eingangphysics.com/#organization","name":"Eingang Physics","url":"https://eingangphysics.com/","logo":"https://eingangphysics.com/favicon.svg","sameAs":["https://www.youtube.com/@eingang_physics","https://www.instagram.com/eingang_physics/"]}},{{"@type":"WebSite","@id":"https://eingangphysics.com/#website","name":"Eingang Physics","url":"https://eingangphysics.com/","publisher":{{"@id":"https://eingangphysics.com/#organization"}}}},{{"@type":["WebPage","LearningResource"],"name":"Capacitors Worksheet: 40 Edexcel IAL Past Paper Questions","description":"40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included.","url":"https://eingangphysics.com/worksheets/capacitors/","educationalLevel":"A Level","learningResourceType":"Practice questions","isPartOf":{{"@id":"https://eingangphysics.com/#website"}},"author":{{"@type":"Person","name":"Jehanzeb Waqar","url":"https://jehanzebwaqar.com"}},"provider":{{"@id":"https://eingangphysics.com/#organization"}}}},{{"@type":"BreadcrumbList","itemListElement":[{{"@type":"ListItem","position":1,"name":"Home","item":"https://eingangphysics.com/"}},{{"@type":"ListItem","position":2,"name":"Worksheets","item":"https://eingangphysics.com/worksheets/"}},{{"@type":"ListItem","position":3,"name":"Capacitors","item":"https://eingangphysics.com/worksheets/capacitors/"}}]}}]}}</script>
</head>
<body class="page-apple">
<header><div class="wrap nav">
<a class="logo" href="../../">Eingang<span>Physics</span></a>
<nav aria-label="Main">
<span class="mega"><a href="../../edexcel-ial/" aria-haspopup="true">Units ▾</a>
<span class="mega-panel">
<span><h4>AS · Year 1</h4><a href="../../edexcel-ial/#unit-1">WPH11 · Mechanics &amp; Materials</a><a href="../../edexcel-ial/#unit-2">WPH12 · Waves &amp; Electricity</a><a href="../../edexcel-ial/#unit-3">WPH13 · Practical Skills I</a></span>
<span><h4>A2 · Year 2</h4><a href="../../edexcel-ial/#unit-4">WPH14 · Further Mechanics &amp; Fields</a><a href="../../unit5-thermodynamics-radiation-oscillations-and-cosmology/">WPH15 · Thermodynamics, Radiation, Oscillations and Cosmology</a><a href="../../unit6-practical-skills-ii/">WPH16 · Practical Skills II</a></span>
<span><h4>Coming soon</h4><a href="../../#ap-physics">AP Physics</a><a href="../../#ib-physics">IB Physics</a></span>
<span><h4>Library</h4><a href="../../edexcel-ial/">All topics</a><a href="../../practice-packs/">Free practice packs</a><a href="../">Worksheets</a><a href="../walkthroughs/">Video walkthroughs</a></span>
</span></span>
<a href="../../edexcel-ial/">Topics</a><a href="../../#how">How it works</a><a href="../../#about">About</a>
</nav>
<span class="spacer"></span>
<label class="searchbox">⌕ <input id="head-search" type="search" placeholder="Search topics" aria-label="Search topics" autocomplete="off"><span class="search-results" id="search-results" hidden></span></label>
<a class="btn" href="../../practice-packs/">Free practice packs</a>
<button class="burger" aria-label="Menu">☰</button>
</div></header>

<main class="wrap ws-page ws-sheet">
<nav aria-label="Breadcrumb" class="crumb"><a href="../../">Home</a> <span aria-hidden="true">/</span> <a href="../">Worksheets</a> <span aria-hidden="true">/</span> <strong aria-current="page">Capacitors</strong></nav>
<section class="topic-hero">
<h1>Capacitors worksheet</h1>
<p class="hub-callout">40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included.</p>
<p class="ws-attrib">Questions and mark schemes are © Pearson Education Ltd, reproduced for educational practice.</p>
<p class="meta"><span>By <b>Jehanzeb Waqar</b></span><span>MSc Experimental Particle Physics</span><span>Updated 31 Dec 2026</span></p>
</section>

<div class="ws-layout">
<aside class="ws-side" aria-label="Worksheet tools">
<!-- Video card copy: edit here only. -->
<article class="ws-video-card">
<a class="ws-video-thumb" href="../../capacitors/#videos" aria-label="Watch the capacitors walkthrough"><img src="https://i.ytimg.com/vi/Ybhjo1Ei-pI/hqdefault.jpg" alt="Capacitors video thumbnail" width="480" height="360" loading="lazy" decoding="async"></a>
<div class="ws-video-copy">
<p class="ws-video-label">▶ The whole topic in one video</p>
<p class="ws-video-text">Charging, discharging, time constants and energy, worked through past-paper questions in detail.</p>
<a class="btn" href="../../capacitors/#videos">Watch now</a>
</div>
</article>

<div class="ws-toolbar">
<p class="ws-count" id="ws-count">Showing 40 of 40 questions · {total_marks} marks</p>
<button type="button" class="btn ghost ws-print" id="ws-print">Print</button>
</div>

<form class="ws-filters" aria-label="Filter questions" onsubmit="return false">
<div class="ws-filter-row">
<h2>Difficulty</h2>
<div class="chips" role="group" aria-label="Difficulty">
<button type="button" class="chip" data-filter-difficulty="all" aria-pressed="true">All</button>
<button type="button" class="chip" data-filter-difficulty="foundation" aria-pressed="false">Foundation</button>
<button type="button" class="chip" data-filter-difficulty="standard" aria-pressed="false">Standard</button>
<button type="button" class="chip" data-filter-difficulty="top" aria-pressed="false">Top grade</button>
</div>
</div>
<div class="ws-filter-row ws-concept-row">
<h2>Concept</h2>
<div class="chips ws-concept-chips" role="group" aria-label="Concept">
{concept_buttons()}
</div>
</div>
</form>

<p class="ws-empty" id="ws-empty" hidden>No questions match those filters.</p>

<details class="ws-formula">
<summary>Formula sheet: capacitors</summary>
<div class="ws-formula-body">
<p class="ws-formula-note">From the Edexcel IAL list of data, formulae and relationships</p>
<p><strong>Capacitance</strong><br><span class="math">C</span> = <span class="math">Q</span> / <span class="math">V</span></p>
<p><strong>Energy stored in capacitor</strong><br>
<span class="math">W</span> = ½<span class="math">QV</span><br>
<span class="math">W</span> = ½<span class="math">CV</span><sup>2</sup><br>
<span class="math">W</span> = <span class="math">Q</span><sup>2</sup> / 2<span class="math">C</span> &nbsp;(½ <span class="math">Q</span><sup>2</sup>/<span class="math">C</span>)</p>
<p><strong>Capacitor discharge</strong><br>
<span class="math">Q</span> = <span class="math">Q</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup></p>
<p><strong>Resistor-capacitor discharge</strong><br>
<span class="math">I</span> = <span class="math">I</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup><br>
<span class="math">V</span> = <span class="math">V</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup><br>
ln <span class="math">Q</span> = ln <span class="math">Q</span><sub>0</sub> − <span class="math">t</span>/<span class="math">RC</span></p>
</div>
</details>
</aside>

<div class="ws-main">
{cards}
<nav class="prevnext cluster-nav" aria-label="More worksheets"><a href="../"><span>← All worksheets</span><b>Physics worksheets</b></a><a href="../../capacitors/#videos"><span>Walkthrough →</span><b>Capacitors past paper questions</b></a></nav>
</div>
</div>
</main>

<footer><div class="wrap foot">
<div><h4>Eingang Physics</h4><a href="../../">Home</a><a href="../../edexcel-ial/">All topics</a><a href="../../practice-packs/">Free practice packs</a><a href="../">Worksheets</a><a href="../walkthroughs/">Video walkthroughs</a><a href="../../#about">About</a></div>
<div><h4>Courses</h4><a href="../../edexcel-ial/">Edexcel IAL</a><a href="../../unit3-practical-skills/">Unit 3 Practical Skills</a><a href="../../unit4-further-mechanics-fields-particles/">Unit 4 Further Mechanics, Fields &amp; Particles</a><a href="../../unit5-thermodynamics-radiation-oscillations-and-cosmology/">Unit 5 Thermodynamics, Radiation, Oscillations and Cosmology</a><a href="../../unit6-practical-skills-ii/">Unit 6 Practical Skills II</a></div>
<div><h4>Elsewhere</h4><a href="https://www.youtube.com/@eingang_physics">YouTube</a><a href="https://www.instagram.com/eingang_physics/">Instagram</a><a href="https://jehanzebwaqar.com">Research journal</a></div>
<p style="flex-basis:100%">Diagrams credited to their original Pearson/Edexcel papers. Eingang Physics is not affiliated with Pearson.</p>
</div></footer>
</body></html>
'''
    OUT.write_text(html)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes), {len(questions)} questions, {total_marks} marks")


if __name__ == "__main__":
    main()
