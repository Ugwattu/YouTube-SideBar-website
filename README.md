<p align="center">
  <img src="images/youtubesidebar.png" alt="YouTube Sidebar logo" width="128">
</p>

<h1 align="center">YouTube Sidebar — Official Website</h1>

<p align="center">
  Landing page for the <strong>YouTube Sidebar</strong> browser extension — move the description, comments, related videos,
  playlist, live chat, and docked panels into a clean tabbed sidebar beside the player.
</p>

<p align="center">
  <a href="https://github.com/Ugwattu/youtubesidebar/releases">
    <img src="https://img.shields.io/badge/version-v4.5.4-DC2626?style=flat-square" alt="Version v4.5.4">
  </a>
  <a href="https://addons.mozilla.org/firefox/addon/youtubesidebar/">
    <img src="https://img.shields.io/badge/Firefox-140%2B-FF7139?style=flat-square&logo=firefox-browser&logoColor=white" alt="Firefox 140+">
  </a>
  <a href="https://github.com/Ugwattu/youtubesidebar/releases">
    <img src="https://img.shields.io/badge/Chrome%20%7C%20Edge%20%7C%20Brave-MV3-2563EB?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome, Edge, Brave MV3">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-GPL--3.0-16A34A?style=flat-square" alt="License: GPL-3.0">
  </a>
  <img src="https://img.shields.io/badge/data%20collection-none-0F766E?style=flat-square" alt="Zero Data Collection">
</p>

<p align="center">
  <a href="https://ugwattu.github.io/YouTube-SideBar-website/"><strong>🌐 Live Website</strong></a> ·
  <a href="https://github.com/Ugwattu/youtubesidebar"><strong>💻 Extension Repo</strong></a> ·
  <a href="https://addons.mozilla.org/firefox/addon/youtubesidebar/"><strong>🦊 Firefox Add-ons</strong></a> ·
  <a href="https://github.com/Ugwattu/youtubesidebar/releases"><strong>📦 Releases</strong></a> ·
  <a href="LICENSE"><strong>📄 License</strong></a>
</p>

---

## 📸 Screenshots

| | |
|---|---|
| ![Related videos always in view](images/screenshots/01-sidebar-related.png)<br>**Related videos** always in view beside the player | ![Description without scrolling](images/screenshots/02-info-tab.png)<br>**Info tab:** read the full description without scrolling |
| ![Comments beside the video](images/screenshots/03-comments-tab.png)<br>**Comments tab:** read and reply in place | ![Live chat in the sidebar](images/screenshots/04-live-chat-tab.png)<br>**Live chat:** integrated on streams and premieres |
| ![Playlist tab](images/screenshots/05-playlist-tab.png)<br>**Playlist tab:** current queue one click away | ![A-B loop](images/screenshots/06-ab-loop.png)<br>**A-B loop:** two draggable progress-bar markers |
| ![Keyboard shortcuts](images/screenshots/07-keyboard-shortcuts.png)<br>**Keyboard shortcuts:** plain-key YouTube navigation | ![Settings popup](images/screenshots/08-settings-popup.png)<br>**Settings popup:** tabs, icons, Hide Shorts & more |
| ![Button styles](images/screenshots/09-button-styles.png)<br>**Button styles:** YouTube-style or Simple flat theme | |

---

## ✨ What's on the Website

- **Hero & Quick Downloads** — Direct links to Firefox Add-ons (140+) and Chrome / Edge / Brave releases.
- **v4.5.4 Features Grid** — Tabbed sidebar layout, temporary docked panels (Chapters, Transcript, Ask / Gemini), A-B looper, custom tab icons, Hide Shorts, and zero data collection.
- **Interactive Screenshot Gallery** — Filterable by category (*All*, *Sidebar Tabs*, *Player & Shortcuts*, *Settings*) with a full-screen keyboard-navigable lightbox.
- **Keyboard Shortcuts Reference** — Full plain-key navigation, tab switching, scrolling, and A-B loop controls.
- **Dark / Light Mode** — Respects system preference and persists your choice locally.
- **Architecture Overview** — Accurate dual-manifest (MV2 Firefox / MV3 Chromium) and jQuery 3.6.1 breakdown.

---

## 🚀 Installing the Extension

### 🦊 Firefox (140+)
Install directly from [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/youtubesidebar/), or download the signed `.xpi` attached to the latest [GitHub Release](https://github.com/Ugwattu/youtubesidebar/releases).

### 🌐 Chrome / Edge / Brave
1. Download `youtube-sidebar-chrome-4.5.4.zip` from [GitHub Releases](https://github.com/Ugwattu/youtubesidebar/releases) and extract it.
2. Open `chrome://extensions/` (or `edge://extensions/` / `brave://extensions/`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.

---

## ⌨️ Keyboard Shortcuts Quick Reference

| Keys | Action | Keys | Action |
|---|---|---|---|
| `G` then `H` | Home | `]` / `[` | Next / previous sidebar tab |
| `G` then `S` | Subscriptions | `\` / `R` | Toggle loop on / off |
| `G` then `Y` | History | `A` / `B` | Set loop start / end |
| `G` then `P` | Playlists | `X` | Clear A-B range |
| `G` then `W` | Watch later | `D` / `U` | Scroll sidebar tab down / up |
| `G` then `L` | Liked videos | `G` then `Q` | Focus search box |
| `G` then `U` | You | `Esc` | Leave search / cancel `G` |

> Plain keys only — never touches `Ctrl` / `Alt` / `Cmd` / `Shift` combos and never fires while typing.

---

## 📁 Repository Structure

```text
YouTube-SideBar-website/
├── index.html                  # Main semantic HTML page
├── styles.css                  # Custom CSS styles
├── script.js                   # Interactive JS (demo, lightbox, shortcuts, tabs)
├── images/
│   ├── youtubesidebar.png      # Extension logo
│   ├── firefox-logo.png        # Firefox Add-ons button logo
│   └── screenshots/            # 9 extension showcase screenshots (01–09)
├── LICENSE                     # GNU General Public License v3.0
└── README.md                   # This file
```

## 🔄 Updating the Site
To publish a new extension release:
1. Update the version badge and Chrome zip filename in `index.html`.
2. Replace any updated captures in `images/screenshots/`.
3. Commit and push to `main` — GitHub Pages redeploys automatically.

## 📄 License & Credits
A fork of the *youstyle* extension. Released under the **GNU General Public License v3.0** — see [`LICENSE`](LICENSE) for the full text.