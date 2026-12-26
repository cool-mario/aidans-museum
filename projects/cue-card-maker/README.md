# Cue Card Maker — README

`index.html` is a standalone page: type or paste an interview answer, bold the phrases worth remembering, and it turns them into small "cue cards" (one per section) that you can copy for practice. No build step, no dependencies to install — open the file in a browser and it works. The only external resource is a Google Fonts `<link>`; if it can't load (e.g. offline), the page just falls back to system fonts.

This doc is for anyone (including future-you) who needs to understand or change the file.

---

## 1. Quick start

Double-click `index.html`, or open it via `File → Open` in a browser. That's it — the editor, styles and logic live in this file. The museum return link uses `../../assets/css/back-button.css`.

To edit it: open it in any text/code editor, make changes, save, refresh the browser tab.

---

## 2. The pipeline — how a keystroke becomes a cue card

Everything happens client-side, in one `<script>` IIFE. On every edit, the whole pipeline reruns (debounced ~90ms) so the cards panel stays in sync with what you're typing:

1. **You edit `#editor`** — a `contenteditable` div (the "SCRIPT" panel). You can type directly, use the **BOLD** button / `Ctrl`+`B`, or paste from somewhere else (Google Docs, Word, plain text, etc.).

2. **Pasted content is sanitized — `sanitizePastedHtml()`**
   The `paste` event is intercepted so the browser never inserts the clipboard's raw HTML directly. Instead, this function parses it in a detached document and rebuilds a clean version containing *only* two things: line breaks (as `<div>` elements) and bold runs (as `<b>` tags). Every other tag, class, inline color, font, and highlight is discarded. This is also where bold-detection lives — see §5, because this is the part that had a real bug.

3. **The editor is read back out as "lines" — `getLines()` / `splitDivIntoLines()`**
   The editor's DOM is walked and split into an array of *lines*, where each line is itself an array of DOM nodes. A line boundary is a `<div>`/`<p>` boundary or a `<br>` (so both "hard" Enter presses and "soft" Shift+Enter breaks are handled).

4. **Each line is analyzed — `extractLineInfo()`**
   For one line's nodes, this walks every text node and, using `isBoldNode()`, sorts characters into:
   - `fullText` — the whole line, plain, whitespace-collapsed.
   - `runs` — an array of just the bold *substrings*, in order (e.g. `["sophomore", "three-person", "Research & Creativity Showcase", …]`). Consecutive bold text merges into one run; a run breaks wherever non-bold text interrupts it.

5. **Lines become cards — `buildCards()`**
   The list of lines is turned into a list of card objects, each shaped like `{ title: string|null, body: string[] }`:
   - A line matching `/^([^:]{1,60}):\s*(.*)$/` (a short label, a colon, then optionally more text) **starts a new card**. The label becomes `title`. If there's text after the colon, its bold runs are joined with `" • "` and pushed as the card's first body line. This is what lets both of these work:
     ```
     Situation:
     During my sophomore year…            → title "Situation", body from the next line

     Situation: I consider consistency…   → title "Situation", body from the same line
     ```
   - Any other non-blank line just appends a body line to the *current* card (its bold runs joined with `" • "`, or the plain text if it has no bold at all).
   - A blank line closes the current card, so the next non-blank line starts a fresh (possibly untitled) one.

6. **Cards are rendered — `render()`**
   Clears `#cardsOutput` and rebuilds it from the card list: one `.card` element per card, with a `.card-title` and a `.card-body-line` per body entry, plus a per-card copy button.

7. **Copying — `cardPlainText()`**
   Turns one card object back into a single plain-text line: `Title: bullet • bullet • bullet`. Used by both the per-card copy button and "Copy all" (which joins all cards with a blank line between them).

---

## 3. File structure

One file, three parts, in this order:

| Section | Roughly | Contents |
|---|---|---|
| `<style>` | lines ~10–294 | All CSS. Colors/spacing driven by custom properties in `:root` (§4). |
| `<body>` markup | lines ~296–325 | Header (title + intro), then two panels: `.script-panel` (contains `#editor`) and `.cards-panel` (contains `#cardsOutput`). |
| `<script>` | lines ~327–702 | One IIFE with all logic: paste sanitizing, line/card extraction, rendering, toolbar wiring, and the title typewriter effect. |

Line numbers will drift as the file is edited — search for the function names below instead of trusting exact numbers.

---

## 4. Theming — CSS custom properties

All colors are defined once in `:root` at the top of `<style>`:

| Variable | Used for |
|---|---|
| `--ink` | Main text color (on paper/card backgrounds) |
| `--paper` / `--paper-line` | Script panel background / its ruled lines |
| `--card-paper` / `--card-line` | Cue card background / its ruled lines |
| `--rule-red` | Card title text + the red margin rule on each card |
| `--highlighter` / `--highlighter-dark` | The BOLD button, active-state accents, the "CUE CARDS" tab |
| `--desk` / `--desk-2` | Page background / toolbar & panel chrome |
| `--muted` / `--paper-muted` | Secondary/placeholder text |

Fonts: **Special Elite** (typewriter look — headings, tabs, card titles, the BOLD button) and **IBM Plex Sans** (body text, editor, buttons), both loaded via the Google Fonts `<link>` tags in `<head>`.

---

## 5. Bold detection — the one genuinely tricky part

Two functions decide "is this text bold?", and they intentionally use the *same* logic:

- `boldSignal()` inside `sanitizePastedHtml()` — runs once, at paste time, on the raw clipboard HTML.
- `isBoldNode()` — runs continuously, reading bold state back out of the live editor after typing, bolding, or pasting.

Both check an element's **own inline `font-weight` first**. An explicit `bold`/`700`+ wins as "bold"; an explicit `normal`/`400`- wins as "not bold" — and either one overrides anything inherited from an ancestor. Only if an element has *no* style opinion at all does it fall back to "is this a `<b>`/`<strong>` tag." See §6 for why the order here matters — it wasn't always written this way.

---

## 6. Mistakes made and how they were fixed

### Pasting bold text from Google Docs made *everything* bold

**Symptom:** Copying a Google Doc with some bold and some non-bold text, then pasting into the editor, resulted in the entire pasted block showing up bold — the bold/non-bold distinction was completely lost.

**Root cause:** Google Docs (and Word, Outlook, and others) commonly wrap clipboard content in something like:
```html
<b id="docs-internal-guid-…" style="font-weight:normal">
  … your actual content, including real bold spans …
</b>
```
That outer `<b>` tag exists for internal bookkeeping, and its `style="font-weight:normal"` is meant to *cancel out* the tag's default boldness. The original detection code checked `tag === 'B' || tag === 'STRONG'` **before** looking at that same element's own inline style, so it returned "bold" immediately and never saw the cancellation. Because the "is this bold?" result was then only ever OR'd together going down the tree (`bold || isBoldEl(node)`), that incorrect `true` couldn't be turned back off for anything nested inside — so the whole pasted block, bold and non-bold text alike, was treated as bold.

**The fix:** Rewrote both `isBoldEl` (now `boldSignal`, inside `sanitizePastedHtml`) and `isBoldNode` to check an element's own inline `font-weight` *first*, and treat the result as one of three states — explicitly bold, explicitly not-bold, or "no opinion, inherit from the parent." Only in the "no opinion" case does it fall back to checking the tag name. This lets an inner `style="font-weight:normal"` correctly override an outer `<b>` tag, which fixes the Google Docs case (and the equivalent Word/Outlook quirks) without changing behavior for ordinary bold text.

**Lesson for future edits:** if you ever touch `boldSignal()` or `isBoldNode()`, keep the "check this element's own style before falling back to its tag" order. Reintroducing a tag-name check that fires before the style check will silently reopen this exact bug.

<!-- Add further entries above this line, in the same Symptom / Root cause / Fix / Lesson format, as the file evolves. -->

---

## 7. Common changes you might want to make

- **Change the bullet separator** (currently `•`): search for `'\u2022'` (its escape code) in `buildCards()` and `cardPlainText()`, and replace both with whatever string you want.
- **Change what counts as a "title" line**: the regex in `buildCards()` — `/^([^:]{1,60}):\s*(.*)$/`. The `{1,60}` caps how long a label can be before the tool gives up looking for a title on that line; the character class `[^:]` just means "anything but a colon."
- **Change colors or fonts**: edit the `:root` custom properties, or swap the font names in the two `<link>` tags and the matching `font-family` declarations in `<style>`.
- **Change the typewriter speed**: in `typeTitle()`, `setTimeout(step, 35 + Math.random() * 55)` — the first number is the minimum delay per letter (ms), the second is the extra random jitter on top.
- **Change the example text** that loads by default: the `EXAMPLE_HTML` constant near the top of the script.
- **Add a new toolbar button**: add a `<button>` inside `.toolbar` in the markup, then wire up a `click` listener near the bottom of the script (copy the pattern used for `clearFormatBtn` or `eraseBtn`).

---

## 8. Known limitations

- Uses `document.execCommand`, a deprecated-but-still-widely-supported browser API. It's the simplest way to get a working bold toggle and paste-insertion without pulling in a rich-text editor library. If browsers ever drop it entirely, the BOLD button and paste handling would need rewriting on top of the Selection/Range APIs directly.
- Line detection assumes each visual line is a `<div>` (enforced via `execCommand('defaultParagraphSeparator', …, 'div')` at startup). Reliable in current Chrome, Edge, and Safari; unusual or very old browsers could behave differently.
- Title detection is a heuristic (first colon in a line, short label before it). A line with an early colon for an unrelated reason could be misread as a heading — an acceptable trade-off for this tool's use case (STAR-style interview answers), but worth knowing about.
- Nothing is saved between visits — refreshing the page clears your text. Since this is a plain HTML file (not a hosted app), adding persistence via `localStorage` or a "save to file" button would be straightforward if you want it.
