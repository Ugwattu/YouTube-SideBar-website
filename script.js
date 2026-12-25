// Theme toggle
const themeDarkIcon = document.getElementById('theme-dark-icon');
const themeLightIcon = document.getElementById('theme-light-icon');

function syncThemeIcon() {
    const dark = document.documentElement.classList.contains('dark');
    themeLightIcon.classList.toggle('hidden', !dark);
    themeDarkIcon.classList.toggle('hidden', dark);
}

syncThemeIcon();

document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
        localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
    } catch (e) {}
    syncThemeIcon();
});

// Mobile menu
const mobileMenu = document.getElementById('mobile-menu');
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Hero Interactive Mini Demo
const demoContent = {
    related: [
        '<div class="flex gap-2 items-center"><div class="w-12 h-7 rounded bg-slate-200 dark:bg-zinc-800 shrink-0"></div><div class="space-y-1 flex-1"><div class="h-2 rounded bg-slate-300 dark:bg-zinc-700 w-4/5"></div><div class="h-1.5 rounded bg-slate-200 dark:bg-zinc-800 w-1/2"></div></div></div>',
        '<div class="flex gap-2 items-center"><div class="w-12 h-7 rounded bg-slate-200 dark:bg-zinc-800 shrink-0"></div><div class="space-y-1 flex-1"><div class="h-2 rounded bg-slate-300 dark:bg-zinc-700 w-3/4"></div><div class="h-1.5 rounded bg-slate-200 dark:bg-zinc-800 w-2/5"></div></div></div>',
        '<div class="flex gap-2 items-center"><div class="w-12 h-7 rounded bg-slate-200 dark:bg-zinc-800 shrink-0"></div><div class="space-y-1 flex-1"><div class="h-2 rounded bg-slate-300 dark:bg-zinc-700 w-5/6"></div><div class="h-1.5 rounded bg-slate-200 dark:bg-zinc-800 w-1/3"></div></div></div>',
        '<div class="text-[10px] text-slate-400 dark:text-zinc-500 pt-1">Scrolls inside the tab — page stays still.</div>'
    ].join(''),
    info: '<div class="font-semibold text-slate-900 dark:text-white text-[11px]">Video description</div><p class="text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">Links, timestamps, and full metadata sit right beside the player so you never scroll away.</p>',
    comments: '<div class="space-y-2"><div class="p-2 rounded-lg bg-slate-50 dark:bg-zinc-800/70 text-[10px]"><strong>Live Chat / Comments</strong><br>Read &amp; reply while watching.</div><div class="p-2 rounded-lg bg-slate-50 dark:bg-zinc-800/70 text-[10px]">Zero page jump when switching tabs.</div></div>',
    chapters: '<div class="space-y-1.5 text-[10px]"><div class="flex justify-between"><span>00:00 Intro</span><span class="text-amber-600 dark:text-amber-400 font-mono">Docked</span></div><div class="flex justify-between"><span>02:14 Setup</span><span class="text-slate-400">Temp tab</span></div><div class="flex justify-between"><span>05:40 Demo</span><span class="text-slate-400">Auto-hides</span></div></div>'
};

let demoTab = 'related';
let demoSimple = false;
let demoLoopOn = false;

const demoBody = document.getElementById('demo-tab-body');
const demoChaptersTab = document.getElementById('demo-chapters-tab');

function renderDemo() {
    demoBody.innerHTML = demoContent[demoTab] || demoContent.related;
    document.querySelectorAll('.demo-tab').forEach((btn) => {
        const active = btn.dataset.demoTab === demoTab;
        const radius = demoSimple ? 'rounded-md' : 'rounded-full';
        if (btn.id === 'demo-chapters-tab') {
            btn.className = `demo-tab ${demoChaptersTab.classList.contains('hidden') ? 'hidden' : ''} text-[10px] font-semibold px-2.5 py-1 ${radius} ${active ? 'bg-amber-500 text-white' : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'} transition-colors`;
        } else {
            btn.className = `demo-tab text-[10px] font-semibold px-2.5 py-1 ${radius} ${active ? (demoSimple ? 'bg-slate-900 dark:bg-white text-white dark:text-zinc-950' : 'bg-red-600 text-white') : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300'} transition-colors`;
        }
    });
}

document.querySelectorAll('.demo-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
        if (btn.id === 'demo-chapters-tab' && demoTab === 'chapters') {
            demoChaptersTab.classList.add('hidden');
            demoTab = 'related';
        } else {
            demoTab = btn.dataset.demoTab;
        }
        renderDemo();
    });
});

document.getElementById('demo-dock-btn').addEventListener('click', () => {
    demoChaptersTab.classList.remove('hidden');
    demoTab = 'chapters';
    renderDemo();
});

document.getElementById('demo-style-btn').addEventListener('click', (e) => {
    demoSimple = !demoSimple;
    e.currentTarget.textContent = demoSimple ? 'Style: Simple' : 'Style: YouTube';
    renderDemo();
});

document.getElementById('demo-loop-toggle').addEventListener('click', (e) => {
    demoLoopOn = !demoLoopOn;
    e.currentTarget.textContent = demoLoopOn ? 'Loop: On (A–B)' : 'Loop: Off';
    document.getElementById('demo-loop-badge').classList.toggle('hidden', !demoLoopOn);
    document.getElementById('demo-marker-a').classList.toggle('hidden', !demoLoopOn);
    document.getElementById('demo-marker-b').classList.toggle('hidden', !demoLoopOn);
});

renderDemo();

// Screenshots Gallery + Lightbox
const screenshots = [
    { src: 'images/screenshots/01-sidebar-related.png', title: 'Related videos', caption: 'Related videos always in view beside the player.', category: 'tabs' },
    { src: 'images/screenshots/02-info-tab.png', title: 'Info tab', caption: 'Read the full video description without scrolling.', category: 'tabs' },
    { src: 'images/screenshots/03-comments-tab.png', title: 'Comments tab', caption: 'Browse and reply to comments right beside the video.', category: 'tabs' },
    { src: 'images/screenshots/04-live-chat-tab.png', title: 'Live chat tab', caption: 'Integrated live chat on live streams and premieres.', category: 'tabs' },
    { src: 'images/screenshots/05-playlist-tab.png', title: 'Playlist tab', caption: 'Your current playlist queue, one click away.', category: 'tabs' },
    { src: 'images/screenshots/06-ab-loop.png', title: 'A-B loop', caption: 'Repeat any segment with two draggable progress-bar markers.', category: 'controls' },
    { src: 'images/screenshots/07-keyboard-shortcuts.png', title: 'Keyboard shortcuts', caption: 'Plain-key navigation that never collides with the browser.', category: 'controls' },
    { src: 'images/screenshots/08-settings-popup.png', title: 'Settings popup', caption: 'Sidebar toggle, Hide Shorts, icons, and styles in one click.', category: 'settings' },
    { src: 'images/screenshots/09-button-styles.png', title: 'Button styles', caption: 'Choose from the available selected-tab styles.', category: 'settings' },
    { src: 'images/screenshots/10-onboarding-appearance.png', title: 'Onboarding appearance', caption: 'Preview tab styles and choose the Default or Red selected-tab color.', category: 'settings' }
];

let activeFilter = 'all';
let visibleShots = [...screenshots];
let shotIdx = 0;

const grid = document.getElementById('screenshot-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function renderScreenshots() {
    visibleShots = activeFilter === 'all' ? screenshots : screenshots.filter((s) => s.category === activeFilter);
    grid.innerHTML = visibleShots
        .map(
            (s, i) => `
                <button type="button" data-idx="${i}" class="shot-card group text-left bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-lg hover:border-red-300 dark:hover:border-red-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-red-500">
                    <div class="aspect-[16/10] bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                        <img src="${s.src}" alt="${s.title}" loading="lazy" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300">
                    </div>
                    <div class="p-4">
                        <div class="font-bold text-slate-900 dark:text-white text-sm mb-1">${s.title}</div>
                        <div class="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">${s.caption}</div>
                    </div>
                </button>
            `
        )
        .join('');

    grid.querySelectorAll('.shot-card').forEach((btn) => {
        btn.addEventListener('click', () => openLightbox(parseInt(btn.dataset.idx, 10)));
    });
}

function openLightbox(i) {
    shotIdx = i;
    const s = visibleShots[shotIdx];
    if (!s) return;
    lightboxImg.src = s.src;
    lightboxImg.alt = s.title;
    lightboxCaption.textContent = `${s.title} — ${s.caption}`;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
}

function stepLightbox(delta) {
    if (!visibleShots.length) return;
    openLightbox((shotIdx + delta + visibleShots.length) % visibleShots.length);
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
});

document.querySelectorAll('.shot-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.shot-filter').forEach((b) => {
            b.className = 'shot-filter px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors';
        });
        btn.className = 'shot-filter px-3.5 py-1.5 rounded-full text-xs font-semibold bg-red-600 text-white transition-colors';
        renderScreenshots();
    });
});

renderScreenshots();

// Interactive Keyboard Shortcuts Filter
const shortcuts = [
    { keys: ['G', 'H'], join: 'then', desc: 'Go to Home', cat: 'nav' },
    { keys: ['G', 'S'], join: 'then', desc: 'Go to Subscriptions', cat: 'nav' },
    { keys: ['G', 'Y'], join: 'then', desc: 'Go to History', cat: 'nav' },
    { keys: ['G', 'P'], join: 'then', desc: 'Go to Playlists', cat: 'nav' },
    { keys: ['G', 'W'], join: 'then', desc: 'Go to Watch later', cat: 'nav' },
    { keys: ['G', 'L'], join: 'then', desc: 'Go to Liked videos', cat: 'nav' },
    { keys: ['G', 'U'], join: 'then', desc: 'Go to You', cat: 'nav' },
    { keys: ['G', 'Q'], join: 'then', desc: 'Focus the search box', cat: 'nav' },
    { keys: [']', '['], join: '/', desc: 'Next / previous sidebar tab', cat: 'sidebar' },
    { keys: ['D', 'U'], join: '/', desc: 'Scroll open sidebar tab down / up (hold to repeat)', cat: 'sidebar' },
    { keys: ['Esc'], join: '', desc: 'Leave search box or cancel pending G sequence', cat: 'nav' },
    { keys: ['\\', 'R'], join: '/', desc: 'Toggle loop on / off', cat: 'loop' },
    { keys: ['A', 'B'], join: '/', desc: 'Set loop start / end to current time', cat: 'loop' },
    { keys: ['X'], join: '', desc: 'Clear the A-B loop range', cat: 'loop' }
];

let scCat = 'all';
const scList = document.getElementById('shortcut-list');
const scSearch = document.getElementById('shortcut-search');

function renderShortcuts() {
    const q = scSearch.value.trim().toLowerCase();
    const items = shortcuts.filter(
        (s) => (scCat === 'all' || s.cat === scCat) && (!q || s.desc.toLowerCase().includes(q) || s.keys.join(' ').toLowerCase().includes(q))
    );
    if (!items.length) {
        scList.innerHTML = '<div class="p-6 text-center text-sm text-slate-500 dark:text-zinc-400">No shortcuts match that filter.</div>';
        return;
    }
    scList.innerHTML = items
        .map((s) => {
            const keyHtml = s.keys
                .map((k) => `<kbd class="bg-slate-100 text-slate-800 border border-slate-300 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700">${k}</kbd>`)
                .join(`<span class="text-xs text-slate-400 mx-1">${s.join}</span>`);
            return `<div class="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                <span class="text-slate-700 dark:text-zinc-200">${s.desc}</span>
                <div class="shrink-0 flex items-center">${keyHtml}</div>
            </div>`;
        })
        .join('');
}

document.querySelectorAll('.sc-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
        scCat = btn.dataset.scCat;
        document.querySelectorAll('.sc-filter').forEach((b) => {
            b.className = 'sc-filter px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 transition-colors';
        });
        btn.className = 'sc-filter px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-zinc-950 transition-colors';
        renderShortcuts();
    });
});

scSearch.addEventListener('input', renderShortcuts);
renderShortcuts();

// Install browser switcher
const installFirefox = document.getElementById('install-firefox');
const installChrome = document.getElementById('install-chrome');

document.querySelectorAll('.install-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
        const isFirefox = btn.dataset.browser === 'firefox';
        installFirefox.classList.toggle('hidden', !isFirefox);
        installChrome.classList.toggle('hidden', isFirefox);
        document.querySelectorAll('.install-tab').forEach((b) => {
            if (b === btn) {
                b.className = isFirefox
                    ? 'install-tab px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#FF7139] text-white transition-colors'
                    : 'install-tab px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white transition-colors';
            } else {
                b.className = 'install-tab px-5 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 transition-colors';
            }
        });
    });
});


// Keep the website's release badge and Chromium download in sync with the
// extension repository. The published GitHub Release is the single source
// of truth; no website version or ZIP filename needs to be edited per release.
(async function syncLatestRelease() {
    const releasesPage = 'https://github.com/Ugwattu/youtubesidebar/releases/latest';
    const apiUrl = 'https://api.github.com/repos/Ugwattu/youtubesidebar/releases/latest';
    const versionTargets = [document.getElementById('latest-version'), document.getElementById('latest-release-version')].filter(Boolean);
    const releaseBadgeLink = document.getElementById('latest-release-link');
    const downloadLink = document.getElementById('chrome-release-download');
    const downloadStatus = document.getElementById('release-asset-status');

    try {
        const response = await fetch(apiUrl, { headers: { Accept: 'application/vnd.github+json' } });
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
        const release = await response.json();
        const tag = typeof release.tag_name === 'string' ? release.tag_name.trim() : '';
        if (!tag) throw new Error('The latest release did not include a tag name.');

        versionTargets.forEach((node) => { node.textContent = tag; });
        const releaseUrl = release.html_url || releasesPage;
        if (releaseBadgeLink) releaseBadgeLink.href = releaseUrl;
        const zipAsset = (Array.isArray(release.assets) ? release.assets : []).find((asset) =>
            typeof asset.name === 'string' && /chrome/i.test(asset.name) && /\.zip$/i.test(asset.name) && typeof asset.browser_download_url === 'string'
        );

        if (downloadLink) {
            downloadLink.href = zipAsset ? zipAsset.browser_download_url : releaseUrl;
            downloadLink.textContent = zipAsset ? 'Download the latest Chrome / Edge / Brave ZIP' : 'Open the latest GitHub release';
        }
        if (downloadStatus) {
            downloadStatus.textContent = zipAsset
                ? `Latest release: ${tag} · asset: ${zipAsset.name}`
                : `Latest release: ${tag}. Open the release page to see available downloads.`;
        }
    } catch (error) {
        // Keep a working route to the Releases page if the API is unavailable.
        versionTargets.forEach((node) => { node.textContent = 'Latest release'; });
        if (releaseBadgeLink) releaseBadgeLink.href = releasesPage;
        if (downloadLink) {
            downloadLink.href = releasesPage;
            downloadLink.textContent = 'Open the latest GitHub release';
        }
        if (downloadStatus) downloadStatus.textContent = 'Live release details could not be loaded. Use GitHub Releases to see the current version and downloads.';
        console.warn('Could not sync latest YouTube Sidebar release metadata:', error);
    }
})();
