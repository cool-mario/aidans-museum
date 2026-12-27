# Aidan’s Museum

This is a static collection of independent web experiments on GitHub Pages.
Keep it fast, personal and handmade. The homepage is a corkboard of taped
illustrations in light mode and a dark archive at night. Each project keeps
its own look, theme, controls and storage. Use vanilla HTML, CSS and JS.

## When Aidan says “update the museum” or adds projects

Integrate every new project in scope end to end. Reuse the existing card
renderer. Do not rebuild the homepage, add a build system or introduce a
backend for a new card. Use projects.js for catalog examples and README.md for local setup.

1. **Find the delta.** Run `git status --short --branch` and inspect
   `projects/`, incoming files and `projects.js`. Match folders by catalog
   **URL**, since the ID can differ (e.g. `covert`). Check for replacements
   and renamed downloads before adding entries. Preserve order, stable IDs,
   published URLs and unrelated edits. Never overwrite a different version
   on a guess.
2. **Inspect before running or staging.** Identify the entry point, local
   dependencies, external requests, permissions, sample content and primary
   interactions. Treat the repository and all shipped files as public.
   Review code, SVGs, embedded data and metadata for credentials, personal
   examples, machine paths and private data. Keep secrets and local backups
   out of Git, including `.env`, `.checkpoints/`, bundles and `.DS_Store`.
   Redact findings. Flag unsafe inputs before publishing them. Use sample
   values instead of real device readings or clipboard data.
3. **Checkpoint before major changes.** Use the current repository, check the
   commit identity is suitable for a public repo, and stage only reviewed
   task files. A clean HEAD is a baseline for tracked files. Preserve new
   originals before renaming. If Git writes are blocked, keep a private
   backup outside the published tree and report the limitation. Never reset
   someone’s work. Do not push, deploy, change Git identity or rewrite history
   unless explicitly asked.
4. **Integrate the app.** For a new local project use
   `projects/<lowercase-slug>/index.html` and keep its assets together. Fix
   relative paths including CSS URLs, module imports and worker files. Avoid
   leading slashes so file opening and the Pages repository subpath both work.
   Add the stylesheet in the head and place one small link in the existing
   header, away from app controls. Adjust the path depth if needed.

   ```html
   <link rel="stylesheet" href="../../assets/css/back-button.css">
   <a class="archive-link" href="../../index.html" aria-label="Back to archive">← Archive</a>
   ```

   Scope any placement overrides in `assets/css/back-button.css`. For an
   externally hosted project, use its HTTPS URL and keep both card assets
   local. No local wrapper is needed.
5. **Create both SVGs.** Reuse the conventions in neighboring files.
   - `assets/thumbnails/<id>.svg` is original hand-coded art, with
     `viewBox="0 0 600 410"`. Draw a distinctive object or action from the
     project. Use cut paper, ink, halftones, uneven lines or small imperfections.
     Leave room at top center for tape. No generated illustrations, generic
     stock icons, exhibit numbers or corner arrows.
   - `assets/previews/<id>.svg` shows the actual opening screen at the same
     ratio, usually 1080 × 738. Derive it from the app’s HTML and CSS. Use
     self-contained SVG or XHTML in `foreignObject`, with scoped styles,
     fixed desktop dimensions and XML-safe markup. Freeze dynamic initial
     content, canvas drawings and example output. Strip scripts, handlers,
     active links, external resources and private values. A preview must not
     run the app, request permissions or make network calls. Refresh it when
     the app changes.
6. **Register once.** Append a JSON object to the `const projects = [...];`
   array in `projects.js`. Keep double quotes, no trailing commas and no
   comments inside the array. Include a unique lowercase hyphenated `id`,
   short `title`, `subtitle`, `url`, `thumbnail`, `preview` and an accessible one-sentence
   `description`. Use paths relative to the homepage starting with `./`.
   Use Aidan’s exact subtitle when supplied. Otherwise draft a short, playful
   line about what visitors can do and flag it for review. Aim for one or
   two lines on the card. Keep the more descriptive screen reader text in
   `description`. The renderer displays `subtitle` in a muted serif below the
   left-aligned title. Edit the wording only in `projects.js`.
   An optional `style` selects a scoped `[data-style="…"] .name` rule in
   `assets/css/museum.css`. Keep titles legible at the smallest card width.
   The grid, theme comparison, preview loading and Surprise me use the catalog.
   The component viewer's organizer exports the complete catalog in its new
   order. Preserve every entry and field if changing the organizer.
   Keep the public README exhibit list up to date. Avoid hard-coded counts
   or one-off homepage logic.

## Verify before handing back

- Run `python3 tools/check_catalog.py`, `git diff --check` and
  `git diff --cached --check`. Review untracked files separately. Check
  changed assets for exact filename case and unintended external requests.
- Where available, test the changed **local** site at desktop and phone
  widths, including the repository subpath. Use `compare.html` for both
  themes and `index.html` for saved preference. Scroll to later rows. Verify
  the illustration slides up to reveal the correct preview on hover and
  keyboard focus, Enter opens it, the first touch previews, a second touch
  or a tap on the title or subtitle opens the project, and reduced motion works.
  Check subtitle contrast and wrapping in both themes. Test the new app’s primary
  action, Archive return link and one existing card. Check for clipped
  titles, missing assets and console errors.
- The catalog checker does not render SVGs or test interactions. If browser
  access is blocked, run the remaining checks, inspect the artwork and state
  exactly what remains unverified. Never present a mockup as a screenshot.
- Review the final diff, record the checkpoint when appropriate, and report
  additions, tests and limitations. Distinguish local edits from live changes.
