# YouTube Sidebar

Simplify and Enhance your YouTube viewing experience by reorganizing page elements into a clean, tabbed sidebar.

## Overview

YouTube Sidebar is a browser extension that moves essential sections—such as comments, video descriptions, related videos, and playlists—into a dedicated right-side panel. This allows for a more focused experience, ensuring you never have to scroll away from the video to interact with the community or view metadata.

## Key Features

- **📑 Tabbed Sidebar Layout**: Reorganize the page into specific tabs:
    - **Meta**: Video metadata and information.
    - **Comments**: Instant interaction without scrolling.
    - **Related**: Recommended videos at a glance.
    - **List**: Current playlist management.
    - **Chat**: Integrated live chat.
- **🔁 Advanced Video Looper**: Custom A-B loop functionality with visual drag-and-drop handles on the progress bar.
- **⚙️ Customizable Settings**: Tailor the UI via the extension popup, including default tab selection and UI themes (Google-inspired vs. Clean).

## Technical Architecture

The extension is built with modern standards and performance in mind:

- **Manifest V3**: Compliant with the latest Chrome Extension security and performance standards.
- **Content Scripts (`chrome.js`)**: Handles dynamic DOM manipulation and layout reorganization on the fly.
- **Background Service (`background.js`)**: Manages state across tabs and handles core extension events.
- **User Interface**: Powered by **jQuery 3.3.1** and custom CSS (`youtubestyle.css`) for smooth integration with YouTube's native UI.

## Getting Started

### Firefox
Install directly from the Firefox Add-on Store.

### Chrome/Edge (Manual Install)
1. Clone the repository: `git clone https://github.com/Ugwattu/youtubesidebar.git`
2. Navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extension folder.

## Development and Contributions

Open source and built for the community. If you encounter bugs or have feature requests, please open an issue.

---
© 2026 Ugwattu.
