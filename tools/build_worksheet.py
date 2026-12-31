#!/usr/bin/env python3
"""Generate a topic worksheet page from a read-only data bundle."""
from html import escape
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
DIFF = {"Foundation": "foundation", "Standard": "standard", "Top grade": "top"}

TOPICS = {
    "capacitors": {
        "slug": "capacitors",
        "bundle": "/cursor/stores/bot/worksheets/capacitors",
        "expected_questions": 40,
        "expected_marks": 251,
        "title": "Capacitors Worksheet: 40 Edexcel IAL Past Paper Questions | EinGang Physics",
        "page_name": "Capacitors Worksheet: 40 Edexcel IAL Past Paper Questions",
        "description": "40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included.",
        "h1": "Capacitors worksheet",
        "crumb": "Capacitors",
        "intro": "40 Edexcel IAL Unit 4 past-paper questions on capacitors, 251 marks, filter by difficulty and concept, mark schemes included.",
        "walkthrough_href": "../../capacitors/#videos",
        "walkthrough_label": "Watch the capacitors walkthrough",
        "walkthrough_aria": "Watch the capacitors walkthrough",
        "walkthrough_next": "Capacitors past paper questions",
        "video_thumb": "https://i.ytimg.com/vi/Ybhjo1Ei-pI/hqdefault.jpg",
        "video_alt": "Capacitors video thumbnail",
        "video_text": "Charging, discharging, time constants and energy, worked through past-paper questions in detail.",
        "formula_title": "Formula sheet: capacitors",
        "formula_html": """<p><strong>Capacitance</strong><br><span class="math">C</span> = <span class="math">Q</span> / <span class="math">V</span></p>
<p><strong>Energy stored in capacitor</strong><br>
<span class="math">W</span> = ½<span class="math">QV</span><br>
<span class="math">W</span> = ½<span class="math">CV</span><sup>2</sup><br>
<span class="math">W</span> = <span class="math">Q</span><sup>2</sup> / 2<span class="math">C</span> &nbsp;(½ <span class="math">Q</span><sup>2</sup>/<span class="math">C</span>)</p>
<p><strong>Capacitor discharge</strong><br>
<span class="math">Q</span> = <span class="math">Q</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup></p>
<p><strong>Resistor-capacitor discharge</strong><br>
<span class="math">I</span> = <span class="math">I</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup><br>
<span class="math">V</span> = <span class="math">V</span><sub>0</sub>e<sup>−<span class="math">t</span>/<span class="math">RC</span></sup><br>
ln <span class="math">Q</span> = ln <span class="math">Q</span><sub>0</sub> − <span class="math">t</span>/<span class="math">RC</span></p>""",
        "concepts": [
            ("charging and discharging", "Charging and discharging"),
            ("capacitance", "Capacitance"),
            ("exponential decay graphs", "Exponential decay graphs"),
            ("time constant", "Time constant"),
            ("energy stored", "Energy stored"),
            ("capacitors in series and parallel", "Capacitors in series and parallel"),
            ("electric fields", "Electric fields"),
            ("electromagnetic induction", "Electromagnetic induction"),
        ],
        "notes": [
            {
                "id": "jan22-q14",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: the alternative methods for (c) print “0.65–0.75 s” and “0.56 A, 0.7 s”; these appear to mean “6.5–7.5 s” and “0.056 mA, 7 s”.",
            },
        ],
    },
    "momentum-and-impulse": {
        "slug": "momentum-and-impulse",
        "bundle": "/cursor/stores/bot/worksheets/momentum-and-impulse",
        "expected_questions": 50,
        "expected_marks": 205,
        "title": "Momentum & Collisions Worksheet: 50 Edexcel IAL Past Paper Questions | EinGang Physics",
        "page_name": "Momentum & Collisions Worksheet: 50 Edexcel IAL Past Paper Questions",
        "description": "50 Edexcel IAL Unit 4 past-paper questions on momentum and collisions, 205 marks, filter by difficulty and concept, mark schemes included.",
        "h1": "Momentum &amp; collisions worksheet",
        "crumb": "Momentum &amp; collisions",
        "intro": "50 Edexcel IAL Unit 4 past-paper questions on momentum and collisions, 205 marks, filter by difficulty and concept, mark schemes included.",
        "walkthrough_href": "../../momentum-and-impulse/#videos",
        "walkthrough_label": "Watch the momentum walkthrough",
        "walkthrough_aria": "Watch the momentum walkthrough",
        "walkthrough_next": "Momentum and impulse past paper questions",
        "video_thumb": "https://i.ytimg.com/vi/VIsxcSB7GCE/hqdefault.jpg",
        "video_alt": "Momentum and Impulse video thumbnail",
        "video_text": "Momentum, impulse and collisions in one and two dimensions, worked through past-paper questions in detail.",
        "formula_title": "Formula sheet: momentum",
        "formula_html": None,
        "concepts": [
            ("conservation of momentum", "Conservation of momentum"),
            ("collisions in two dimensions", "Collisions in two dimensions"),
            ("elastic and inelastic collisions", "Elastic and inelastic collisions"),
            ("impulse and force-time graphs", "Impulse and force-time graphs"),
            ("kinetic energy and momentum", "Kinetic energy and momentum"),
            ("nuclear and particle physics", "Nuclear and particle physics"),
            ("momentum", "Momentum"),
            ("Newton's second law (F = Δp/Δt)", "Newton's second law (F = Δp/Δt)"),
        ],
        "notes": [
            {
                "id": "jun21-q15",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: part (c) also prints “(θ = 8.3°)” next to the answer, which does not match the correct value of 1.45 × 10⁻⁷ rad.",
            },
        ],
    },
    "circular-motion": {
        "slug": "circular-motion",
        "bundle": "/cursor/stores/bot/worksheets/circular-motion",
        "expected_questions": 33,
        "expected_marks": 217,
        "title": "Circular Motion Worksheet: 33 Edexcel IAL Past Paper Questions | EinGang Physics",
        "page_name": "Circular Motion Worksheet: 33 Edexcel IAL Past Paper Questions",
        "description": "33 Edexcel IAL Unit 4 past-paper questions on circular motion, 217 marks, filter by difficulty and concept, mark schemes included.",
        "h1": "Circular motion worksheet",
        "crumb": "Circular motion",
        "intro": "33 Edexcel IAL Unit 4 past-paper questions on circular motion, 217 marks, filter by difficulty and concept, mark schemes included.",
        "walkthrough_href": "../../circular-motion/#videos",
        "walkthrough_label": "Watch the circular motion walkthrough",
        "walkthrough_aria": "Watch the circular motion walkthrough",
        "walkthrough_next": "Circular motion past paper questions",
        "video_thumb": "https://i.ytimg.com/vi/nB5LAnnZxXQ/hqdefault.jpg",
        "video_alt": "Circular Motion video thumbnail",
        "video_text": "Angular velocity, centripetal force and circles of every kind, worked through past-paper questions in detail.",
        "formula_title": "Formula sheet: circular motion",
        "formula_html": None,
        "concepts": [
            ("centripetal force", "Centripetal force"),
            ("angular velocity and radians", "Angular velocity and radians"),
            ("centripetal acceleration", "Centripetal acceleration"),
            ("vertical circles", "Vertical circles"),
            ("banked and horizontal circles", "Banked and horizontal circles"),
            ("conical pendulum", "Conical pendulum"),
            ("work, energy and mechanics", "Work, energy and mechanics"),
            ("electric fields", "Electric fields"),
        ],
        "notes": [
            {
                "id": "jan21-q12",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: “v = 2πfr/T” has an extra “/T”; it should read v = 2πfr (or v = 2πr/T).",
            },
            {
                "id": "jan22-q15",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: “a = ω²/r” should read a = rω².",
            },
            {
                "id": "jan23-q13",
                "where": "question",
                "text": "Note: the question gives 52 m s⁻¹ in the introduction and 54 m s⁻¹ in part (a)(i). The mark scheme accepts either value.",
            },
            {
                "id": "jan25-q15",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: “0.429 s” in the example calculation should read 0.0429 s.",
            },
            {
                "id": "oct19-q13",
                "where": "markscheme",
                "text": "Likely typographical slip in the published mark scheme example for (b): “62 s / 60” and a doubled “= =”.",
            },
            {
                "id": "jun20-q16",
                "where": "question",
                "text": "Note: “circular path or radius r” should read “of radius r”, and the paper uses both R and r for the same radius.",
            },
            {
                "id": "jun21-q13",
                "where": "markscheme",
                "text": "Possible misprint in the published mark scheme: 0.071 J appears to be the change in gravitational potential energy rather than the required kinetic energy (about 0.0178 J).",
            },
            {
                "id": "jun23-q15",
                "where": "markscheme",
                "text": "Likely misprint in the published mark scheme: “0.0095 g” should read 0.0095 kg.",
            },
        ],
    },
}


def display_size(width, height):
    """Figures were cropped from 250 DPI renders, so show them near printed size.

    Keep the full-resolution file for retina. Display at 0.5× stored pixels.
    """
    width = int(width)
    height = int(height)
    disp_w = max(1, round(width * 0.5))
    disp_h = max(1, round(height * disp_w / width))
    return disp_w, disp_h


def figure_html(fig, slug):
    name = Path(fig["file"]).name
    caption = fig.get("caption") or ""
    cap = f"<figcaption>{escape(caption)}</figcaption>" if caption else ""
    disp_w, disp_h = display_size(fig["width"], fig["height"])
    return (
        f'<figure class="ws-figure">'
        f'<img src="../../img/worksheets/{escape(slug)}/{escape(name)}" '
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


def note_html(topic, qid, where):
    notes = [
        item for item in topic.get("notes", [])
        if item["id"] == qid and item["where"] == where
    ]
    return "".join(
        f'<p class="ws-note">⚠︎ {escape(item["text"])}</p>'
        for item in notes
    )


def card_html(q, n, topic):
    concepts = q["concepts"]
    tags = "".join(f'<span class="tag">{escape(c)}</span>' for c in concepts)
    figures = "".join(figure_html(f, topic["slug"]) for f in q["figures"])
    parts = "".join(part_html(p) for p in q["parts"])
    marks = q["marks"]
    mark_label = "1 mark" if marks == 1 else f"{marks} marks"
    walk = topic["walkthrough_href"]
    question_notes = note_html(topic, q["id"], "question")
    markscheme_notes = note_html(topic, q["id"], "markscheme")
    return f'''<article class="ws-card" id="{escape(q["id"])}" data-difficulty="{DIFF[q["difficulty"]]}" data-concepts="{escape("|".join(concepts))}" data-marks="{marks}">
<p class="ws-label">{escape(q["source"])}</p>
<div class="ws-meta">
<span class="ws-diff">{escape(q["difficulty"])}</span>
{tags}
<span class="ws-marks">{mark_label}</span>
</div>
<h2>Question {n}</h2>
<div class="ws-stem">{q["stem_html"]}</div>
{question_notes}
{figures}
{parts}
<details class="answer-toggle">
<summary>Show mark scheme</summary>
<div class="answer-body">{q["markscheme_html"]}{markscheme_notes}</div>
</details>
<div class="ws-actions"><a href="{walk}">{escape(topic["walkthrough_label"])}</a></div>
</article>'''


def concept_buttons(topic):
    return "\n".join(
        f'<button type="button" class="chip" data-filter-concept="{escape(key)}" aria-pressed="false">{escape(label)}</button>'
        for key, label in topic["concepts"]
    )


def formula_body(topic, bundle):
    if topic["formula_html"] is not None:
        return topic["formula_html"]
    data = json.loads((bundle / "formulas.json").read_text())
    blocks = []
    for item in data["formulas"]:
        blocks.append(f'<p><strong>{escape(item["name"])}</strong><br>{item["html"]}</p>')
    return "\n".join(blocks)


def build(topic_key, bundle_override=None):
    topic = TOPICS[topic_key]
    bundle = Path(bundle_override or topic["bundle"])
    out = ROOT / "worksheets" / topic["slug"] / "index.html"
    questions = json.loads((bundle / "questions.json").read_text())
    if len(questions) != topic["expected_questions"]:
        raise SystemExit(f"expected {topic['expected_questions']} questions, got {len(questions)}")
    total_marks = sum(q["marks"] for q in questions)
    if total_marks != topic["expected_marks"]:
        raise SystemExit(f"expected {topic['expected_marks']} marks, got {total_marks}")
    known = {key for key, _ in topic["concepts"]}
    used = {c for q in questions for c in q["concepts"]}
    if used != known:
        raise SystemExit(f"concept mismatch: extra {sorted(used - known)} missing {sorted(known - used)}")
    ids = {q["id"] for q in questions}
    for item in topic.get("notes", []):
        if item["id"] not in ids:
            raise SystemExit(f"note for unknown question {item['id']}")
        if item["where"] not in {"question", "markscheme"}:
            raise SystemExit(f"note where must be question or markscheme, got {item['where']}")
    cards = "\n\n".join(card_html(q, i, topic) for i, q in enumerate(questions, 1))
    formulas = formula_body(topic, bundle)
    canonical = f"https://eingangphysics.com/worksheets/{topic['slug']}/"
    title = escape(topic["title"])
    desc = escape(topic["description"])
    html = f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canonical}">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:site_name" content="Eingang Physics"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{canonical}"><meta property="og:image" content="{topic["video_thumb"]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../../assets/site.css">
<script defer src="../../assets/site.js"></script>
<script defer src="../../assets/worksheets.js"></script>
<script defer src="../../assets/meme.js"></script>
<script type="application/ld+json">{{"@context":"https://schema.org","@graph":[{{"@type":"Organization","@id":"https://eingangphysics.com/#organization","name":"Eingang Physics","url":"https://eingangphysics.com/","logo":"https://eingangphysics.com/favicon.svg","sameAs":["https://www.youtube.com/@eingang_physics","https://www.instagram.com/eingang_physics/"]}},{{"@type":"WebSite","@id":"https://eingangphysics.com/#website","name":"Eingang Physics","url":"https://eingangphysics.com/","publisher":{{"@id":"https://eingangphysics.com/#organization"}}}},{{"@type":["WebPage","LearningResource"],"name":"{topic["page_name"]}","description":"{desc}","url":"{canonical}","educationalLevel":"A Level","learningResourceType":"Practice questions","isPartOf":{{"@id":"https://eingangphysics.com/#website"}},"author":{{"@type":"Person","name":"Jehanzeb Waqar","url":"https://jehanzebwaqar.com"}},"provider":{{"@id":"https://eingangphysics.com/#organization"}}}},{{"@type":"BreadcrumbList","itemListElement":[{{"@type":"ListItem","position":1,"name":"Home","item":"https://eingangphysics.com/"}},{{"@type":"ListItem","position":2,"name":"Worksheets","item":"https://eingangphysics.com/worksheets/"}},{{"@type":"ListItem","position":3,"name":"{topic["crumb"].replace("&amp;", "&")}","item":"{canonical}"}}]}}]}}</script>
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
<nav aria-label="Breadcrumb" class="crumb"><a href="../../">Home</a> <span aria-hidden="true">/</span> <a href="../">Worksheets</a> <span aria-hidden="true">/</span> <strong aria-current="page">{topic["crumb"]}</strong></nav>
<section class="topic-hero">
<h1>{topic["h1"]}</h1>
<p class="hub-callout">{topic["intro"]}</p>
<p class="ws-attrib">Questions and mark schemes are © Pearson Education Ltd, reproduced for educational practice.</p>
<p class="meta"><span>By <b>Jehanzeb Waqar</b></span><span>MSc Experimental Particle Physics</span><span>Updated 31 Dec 2026</span></p>
</section>

<div class="ws-layout">
<aside class="ws-side" aria-label="Worksheet tools">
<!-- Video card copy: edit here only. -->
<article class="ws-video-card">
<a class="ws-video-thumb" href="{topic["walkthrough_href"]}" aria-label="{escape(topic["walkthrough_aria"])}"><img src="{topic["video_thumb"]}" alt="{escape(topic["video_alt"])}" width="480" height="360" loading="lazy" decoding="async"></a>
<div class="ws-video-copy">
<p class="ws-video-label">▶ The whole topic in one video</p>
<p class="ws-video-text">{escape(topic["video_text"])}</p>
<a class="btn" href="{topic["walkthrough_href"]}">Watch now</a>
</div>
</article>
<article class="ws-meme-card meme-gated" hidden>
<p class="ws-video-label">Meme of the day</p>
<a href="../../meme/">Open today’s meme →</a>
</article>

<div class="ws-toolbar">
<p class="ws-count" id="ws-count">Showing {len(questions)} of {len(questions)} questions · {total_marks} marks</p>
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
{concept_buttons(topic)}
</div>
</div>
</form>

<p class="ws-empty" id="ws-empty" hidden>No questions match those filters.</p>

<details class="ws-formula">
<summary>{escape(topic["formula_title"])}</summary>
<div class="ws-formula-body">
<p class="ws-formula-note">From the Edexcel IAL list of data, formulae and relationships</p>
{formulas}
</div>
</details>
</aside>

<div class="ws-main">
{cards}
<nav class="prevnext cluster-nav" aria-label="More worksheets"><a href="../"><span>← All worksheets</span><b>Physics worksheets</b></a><a href="{topic["walkthrough_href"]}"><span>Walkthrough →</span><b>{escape(topic["walkthrough_next"])}</b></a></nav>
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
    out.write_text(html)
    print(f"wrote {out} ({out.stat().st_size} bytes), {len(questions)} questions, {total_marks} marks")


def main():
    args = sys.argv[1:]
    topic = "capacitors"
    bundle = None
    if args and not args[0].startswith("/"):
        topic = args[0]
        args = args[1:]
    if args:
        bundle = args[0]
    if topic not in TOPICS:
        raise SystemExit(f"unknown topic {topic}; choose from {', '.join(TOPICS)}")
    build(topic, bundle)


if __name__ == "__main__":
    main()
