# YouTube Sidebar website

This repository contains the public GitHub Pages website for [YouTube Sidebar](https://github.com/Ugwattu/youtubesidebar).

**Live site:** https://ugwattu.github.io/YouTube-SideBar-website/  
**Extension source:** https://github.com/Ugwattu/youtubesidebar  
**Latest release:** https://github.com/Ugwattu/youtubesidebar/releases/latest

## Release information stays in sync automatically

The extension repository's GitHub Releases page is the source of truth for published versions. `script.js` requests the latest release from the GitHub API and updates:

- The version badge in the navigation bar (which also links directly to that release).
- The “Latest release” version in the hero metrics.
- The Chrome / Edge / Brave download URL, using the ZIP asset attached to that release.

The website does not contain a manually maintained extension version or versioned ZIP filename. If GitHub's API is unavailable, the website keeps the `releases/latest` link as a fallback and tells visitors to use the release page.

The extension repository's README uses a dynamic Shields.io release badge for the same reason. Version numbers in the two extension manifests must still match before tagging a new release.

## Website contents

| File | Purpose |
|---|---|
| `index.html` | Single-page landing page, feature overview, install instructions and FAQ |
| `script.js` | Interactive demo, screenshot gallery, shortcut filters, browser switcher and release metadata sync |
| `styles.css` | Custom site styles |
| `images/` | Website logo, Firefox logo and gallery screenshots |
| `LICENSE` | Project license |

## Screenshots

The extension repository is the source of truth for extension UI captures in `Screenshot/`. The website gallery reads matching files from `images/screenshots/`.

When a screenshot changes, copy the same file into this repository using the identical filename. The gallery's entries are declared at the top of `script.js`; update its caption there when the visible feature changes. The README in the extension repository also references these screenshots.

Current gallery captures include the sidebar tabs, A-B loop, keyboard shortcuts, settings popup and onboarding appearance screen.

## Preview and publish

There is no build step. Open `index.html` in a browser or serve this folder with a local static-file server. The site loads Tailwind CSS and the Inter font from CDNs, and fetches public release metadata from `api.github.com`; previewing those parts requires an internet connection.

GitHub Pages serves the `main` branch from the repository root. Website content changes are published when committed and pushed to that branch. Extension version updates do not require a website edit because the latest release is fetched at runtime.

## Related links

- [Extension repository](https://github.com/Ugwattu/youtubesidebar)
- [Latest GitHub release](https://github.com/Ugwattu/youtubesidebar/releases/latest)
- [All GitHub releases](https://github.com/Ugwattu/youtubesidebar/releases)
- [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/youtubesidebar/)
- [Issue tracker](https://github.com/Ugwattu/youtubesidebar/issues)
