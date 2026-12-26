# Aidan’s Museum

Open [index.html](index.html) to browse the collection or [compare.html](compare.html) to see both themes. No install or build step is needed. Hover over a card or focus it with Tab to preview the opening screen. On a touchscreen, tap the artwork once to preview and again to open. Tapping the title opens the project directly.

## Run locally

Opening the HTML directly works for the static catalog. For a local web server, run this from the museum folder and visit [localhost](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

For a repository subpath test, start the server in the parent folder and open `http://127.0.0.1:8000/aidans_museum/`. Use Ctrl+C to stop it. A few projects load external fonts or rely on browser permissions. Those features can differ offline.

## Where things live

| File or folder | Purpose |
| --- | --- |
| `projects.js` | One JSON-formatted array in a classic script. Its order sets the card order. |
| `projects/<folder>/` | An independent project, its own index.html and local assets. |
| `assets/thumbnails/` | Editable, hand-coded SVG artwork for the card fronts. |
| `assets/previews/` | Static opening screens revealed by the sliding artwork. |
| `assets/illustrations/` | The museum emblem, ticket stamp, paper and cork textures. |
| `assets/css/` | Museum styles and the small archive link shared by local projects. |
| `assets/js/` | Card generation, preview loading, input handling and homepage theme preference. |
| `tools/check_catalog.py` | Optional local checks using Python 3 and its standard library. |

## Add an exhibit

1. Checkpoint your current work in Git. Put the new project in its own folder, including any CSS, JavaScript, fonts, audio and other files it needs. Use lowercase names and dashes. Keep asset URLs relative and preserve the original app’s layout and controls.
2. Add the stylesheet to the project head and the return link in a convenient header area. These paths assume the page is two levels below the museum root.

   ```html
   <link rel="stylesheet" href="../../assets/css/back-button.css">
   <a class="archive-link" href="../../index.html" aria-label="Back to archive">← Archive</a>
   ```

3. Draw original SVG artwork with a `0 0 600 410` viewBox. Make the main object readable at small sizes. Keep the upper center clear for the tape.
4. Save a static preview with the same proportions, such as 1080 × 738. The existing SVGs use an XHTML `foreignObject` with the opening layout and embedded styles. Freeze the desktop layout and include the initial content, including any canvas drawing or example output. Remove scripts, event handlers, external loads, active links, and private data. Use sample values for device readings. Refresh the preview when the app changes. Some SVGs can contain raster content, such as the cloth canvas frame.
5. Append an entry to the array in `projects.js`. Keep the array valid JSON with double quotes, commas between objects and no trailing comma.

   ```json
   {
     "id": "paper-plane",
     "title": "Paper Plane",
     "url": "./projects/paper-plane/index.html",
     "thumbnail": "./assets/thumbnails/paper-plane.svg",
     "preview": "./assets/previews/paper-plane.svg",
     "description": "Fold a plane and see how far it flies.",
     "style": "plane"
   }
   ```

6. Give each project a unique ID. The optional description is read by assistive technology. Omit the preview field to keep the illustration visible. For a custom title, add a rule like `[data-style="plane"] .name { font-style: italic }` in `assets/css/museum.css`. The style field is optional.
7. Check your changes using the steps below, then save a Git checkpoint.

To edit or reorder an exhibit, update the catalog object or move it within the array. To unlist it, remove the object. The old project URL remains accessible until its files are removed from the published site. Check for shared assets before deleting files.

## Verify a change

Run `python3 tools/check_catalog.py` from the museum folder. It checks IDs, case-sensitive local paths, SVG structure and archive links. It does not open a browser or contact external sites.

- Open both themes and scroll through every row. Check narrow phone, tablet and desktop widths. Verify that labels fit, the card artwork loads and each preview matches its destination.
- Test Tab, Enter, hover, touch, reduced motion, Surprise me and the preferred theme after refresh. The comparison page uses explicit preview themes and leaves the saved preference alone.
- Launch each new project, try its primary controls and use the return link. Check that scripts, images and fonts still resolve under the repository subpath.

## GitHub Pages and custom domains

1. Push the reviewed source to your GitHub repository. Keep private notes, credentials and local checkpoint bundles out of the published tree. Treat all client-side code as public.
2. In repository **Settings → Pages**, choose **Deploy from a branch**, select your publishing branch and **/(root)**, then save. After deployment, check the URL listed by GitHub. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. For a custom domain, [verify ownership in GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) first. Save the domain in the repository’s Pages settings before changing its routing records.
4. For a subdomain such as www, set its DNS CNAME to your account’s `username.github.io` hostname without the repository path. For a bare domain, use the current apex records in [GitHub’s domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Keep the CNAME file GitHub creates. Enable **Enforce HTTPS** when available, then test the domain and deep links.

## External apps

For an app that needs a server, deploy it separately and use its full HTTPS URL in the same catalog. Keep the artwork and a safe, static preview in this repository. Put any private keys on that app’s server. If you control its UI, link back to the museum’s published URL. No change to the homepage renderer is needed.
