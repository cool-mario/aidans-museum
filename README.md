# Aidan’s Museum! =)

[**Visit the museum**](https://cool-mario.github.io/aidans-museum/)

There were a lot of times when I was bored and I wanted to see what cool things I could create with AI. There were also times when doing a tedious task, I realized that asking AI to make a tool could help me do them much more efficiently.
Then I wanted to share them with the world! This museum is where I keep both kinds of projects.

Hover over an illustration to peek inside. If you can’t decide, try **Surprise me**.

## What’s on the board?

| Exhibit | Try this |
| --- | --- |
| [Cloth & Net](https://cool-mario.github.io/aidans-museum/projects/cloth-physics/) | Turn on the wind, grab a thread and see how far it stretches before it snaps. |
| [Covert](https://cool-mario.github.io/aidans-museum/projects/photo-steganography/) | Hide a note in a photo, save the PNG and load it again to reveal the note. Keep the original PNG intact. The message is hidden but unencrypted. |
| [RSVP Reader](https://cool-mario.github.io/aidans-museum/projects/rsvp-reader/) | Paste a paragraph and read it one word at a time. Press Space to pause. |
| [What Your Browser Knows](https://cool-mario.github.io/aidans-museum/projects/what-your-browser-knows/) | Watch the signal change as you move your mouse, then see what a page can learn about your device. |
| [Canvas Link Cleaner](https://cool-mario.github.io/aidans-museum/projects/canvas-link-cleaner/) | Remove “Links to an external site.” from a Canvas list and keep the links and numbering. |
| [Cue Card Maker](https://cool-mario.github.io/aidans-museum/projects/cue-card-maker/) | Bold the phrases you want to remember, then rehearse from the cards. The example involves a very determined duck. |
| [Date Calculator](https://cool-mario.github.io/aidans-museum/projects/date-calculator/) | Pick two dates and let The Interval count the minutes between them. |
| [Page Gauge](https://cool-mario.github.io/aidans-museum/projects/page-gauge/) | Enter 4,500 characters and switch from double to single spacing. Click the stack to spread out the pages. |
| [Force Graph Editor](https://cool-mario.github.io/aidans-museum/projects/force-graph-editor/) | Select a bubble, type an idea and press Enter. Drag your new connection around and watch the others follow. |
| [Rich Text to Markdown](https://cool-mario.github.io/aidans-museum/projects/rich-text-markdown-convert/) | Type two asterisks (`**`) on each side of a word in the Markdown panel and watch it turn bold. |
| [Snowbound](https://cool-mario.github.io/aidans-museum/projects/snowbound/) | Drag through the snow, lift a snowball and stack three to build a snowman. Tap it to change its outfit. |
| [Class Schedule](https://cool-mario.github.io/aidans-museum/projects/semester-planner/) | Try the sample timetable or start blank, add your classes and export the week as a PNG. |
| [Photo Studio](https://cool-mario.github.io/aidans-museum/projects/photostudio/) | Give the little sailboat a sunset, then hold the picture to compare it with the original. |
| [Amino Acid Trainer](https://cool-mario.github.io/aidans-museum/projects/amino-acid-trainer/) | Choose what goes on each side of a flashcard, flip it and mark the ones you want to see again. |
| [Matrix Digital Rain](https://cool-mario.github.io/aidans-museum/projects/matrix-digital-rain/) | Press C or tap the rain to cycle through colors. Use + and − for speed, [ and ] for density, and the backtick to show the controls. |

Use **← Archive** inside any exhibit to find your way back. The sun and moon switch changes the museum wall. Each exhibit keeps its own colors.

## How the cards work

Each card has two small pieces of artwork. The [front illustration](assets/thumbnails/) slides up to reveal a [still preview](assets/previews/). That’s why you can peek at the cloth simulation without starting a physics engine, or preview the browser experiment without it reading your device.

The museum uses HTML, CSS and JavaScript. [The catalog](projects.js) connects each pair of SVGs to its [project folder](projects/). To explore a local copy, download or clone the repository and open `index.html` in your browser. There’s nothing to build.

## A note on privacy

There’s no museum account. The homepage remembers your theme in your browser. The reading, photo and writing tools process your input on your device. Force Graph Editor opens and saves graph files locally and includes [D3](projects/force-graph-editor/vendor/D3-LICENSE.txt). Class Schedule saves edits in this browser. Its HTML and JSON exports include all entries, even hidden ones. Rich Text to Markdown includes local copies of [Turndown, its GFM plugin, Marked and DOMPurify](projects/rich-text-markdown-convert/vendor/). Some exhibits load fonts from Google Fonts or CDNFonts. In the browser experiment, the public IP lookup contacts ipapi.co only when you choose it. You can skip the permission prompts and still explore the rest.

Found a bug or have an idea for an exhibit? [Leave a note on GitHub](https://github.com/cool-mario/aidans-museum/issues).
