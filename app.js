(function () {
  'use strict';

  const FALLBACK_RELEASES = [
    {
      id: 'stock-manager-windows',
      appId: 'stock-manager',
      appName: 'Stock Manager',
      version: '1.1',
      category: 'desktop',
      platform: 'Windows',
      platformKey: 'windows',
      arch: 'Windows Setup (32/64-bit)',
      format: 'Setup .exe',
      filename: 'Stock-Manager-1.1-Windows-Setup.exe',
      downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Windows-Setup.exe',
      sizeBytes: 2581593,
      sizeFormatted: '2.46 MB',
      updatedAt: '2026-11-28T13:53:36Z',
      available: true
    },
    {
      id: 'stock-manager-macos',
      appId: 'stock-manager',
      appName: 'Stock Manager',
      version: '1.1',
      category: 'desktop',
      platform: 'macOS',
      platformKey: 'macos',
      arch: 'Apple Silicon (arm64)',
      format: '.dmg',
      filename: 'Stock-Manager-1.1-macOS.dmg',
      downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-macOS.dmg',
      sizeBytes: 1069859,
      sizeFormatted: '1.02 MB',
      updatedAt: '2026-11-28T13:53:36Z',
      available: true
    },
    {
      id: 'stock-manager-linux',
      appId: 'stock-manager',
      appName: 'Stock Manager',
      version: '1.1',
      category: 'desktop',
      platform: 'Linux',
      platformKey: 'linux',
      arch: 'Debian / Ubuntu (amd64)',
      format: '.deb',
      filename: 'Stock-Manager-1.1-Linux-amd64.deb',
      downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Linux-amd64.deb',
      sizeBytes: 876940,
      sizeFormatted: '856.4 KB',
      updatedAt: '2026-11-28T13:53:36Z',
      available: true
    },
    {
      id: 'stock-manager-android',
      appId: 'stock-manager',
      appName: 'Stock Manager',
      version: '1.1',
      category: 'mobile',
      platform: 'Android',
      platformKey: 'android',
      arch: 'Android APK',
      format: '.apk',
      filename: 'Stock-Manager-1.1-Android.apk',
      downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Android.apk',
      sizeBytes: 16107755,
      sizeFormatted: '15.36 MB',
      updatedAt: '2026-11-28T13:54:31Z',
      available: true
    },
    {
      id: 'tchat-android',
      appId: 'tchat',
      appName: 'TChat',
      version: '1.36.0',
      category: 'mobile',
      platform: 'Android',
      platformKey: 'android',
      arch: 'Android 5.0+',
      format: '.apk',
      filename: 'TChat.apk',
      downloadUrl: 'releases/apps/tchat/TChat.apk',
      sizeBytes: 11446464,
      sizeFormatted: '10.92 MB',
      updatedAt: '2026-12-20T21:37:43Z',
      available: true
    },
    {
      id: 'tchat-ios',
      appId: 'tchat',
      appName: 'TChat',
      version: '1.36.0',
      category: 'mobile',
      platform: 'iOS',
      platformKey: 'ios',
      arch: 'iOS IPA',
      format: '.ipa',
      filename: 'tchat-1.36-ios.ipa',
      downloadUrl: 'releases/apps/tchat/tchat-1.36-ios.ipa',
      sizeBytes: 2640616,
      sizeFormatted: '2.52 MB',
      updatedAt: '2026-12-27T18:36:18Z',
      available: true
    },
    {
      id: 'car-rox-android',
      appId: 'car-rox',
      appName: 'Car-Rox',
      version: '1.0',
      category: 'mobile',
      isGame: true,
      platform: 'Android',
      platformKey: 'android',
      arch: 'Android APK',
      format: '.apk',
      filename: 'Car-Rox-Android-1.0.apk',
      downloadUrl: 'https://github.com/TURISMO-M/downloads/releases/download/car-rox/Car-Rox-Android-1.0.apk',
      sizeBytes: 5050951,
      sizeFormatted: '4.82 MB',
      updatedAt: '2026-12-28T17:55:15Z',
      available: true,
      comingSoon: false
    },
    {
      id: 'car-rox-windows',
      appId: 'car-rox',
      appName: 'Car-Rox',
      version: '1.0',
      category: 'desktop',
      isGame: true,
      platform: 'Windows',
      platformKey: 'windows',
      arch: 'Windows PC',
      format: '.exe',
      filename: 'Car-Rox-Windows-1.0.exe',
      downloadUrl: 'https://github.com/TURISMO-M/downloads/releases/download/car-rox/Car-Rox-Windows-1.0.exe',
      sizeBytes: 154457050,
      sizeFormatted: '147.30 MB',
      updatedAt: '2026-12-28T17:51:16Z',
      available: true,
      comingSoon: false
    }
  ];

  const APP_DEFINITIONS = [
    {
      id: 'stock-manager',
      name: 'Stock Manager',
      categoryLabel: 'Inventory',
      isGame: false,
      bannerKicker: 'Retarox',
      bannerTheme: 'theme-mint',
      iconType: 'svg-sm',
      version: '1.1',
      description: 'Cross-platform inventory and retail stock management with low-stock alerts, Dark Mode, and offline storage.',
      order: 1
    },
    {
      id: 'tchat',
      name: 'TChat',
      categoryLabel: 'Messaging',
      isGame: false,
      bannerKicker: 'Retarox',
      bannerTheme: 'theme-cream',
      iconType: 'image',
      iconSrc: 'app_icon.png',
      iconAlt: 'TChat app icon',
      version: '1.36.0',
      description: 'Fast, lightweight messaging app for Android and iOS built for clean real-time conversations.',
      order: 2
    },
    {
      id: 'car-rox',
      name: 'Car-Rox',
      categoryLabel: 'Game',
      isGame: true,
      bannerKicker: 'Retarox',
      bannerTheme: 'theme-blue',
      iconType: 'svg-car',
      version: '1.0',
      description: 'Fast-paced racing game available for Android and Windows.',
      order: 3
    }
  ];

  let releases = FALLBACK_RELEASES.slice();
  const detectedOs = detectUserOs();
  const selectedOsByApp = {
    'stock-manager': detectedOs === 'ios' ? 'windows' : detectedOs,
    tchat: detectedOs === 'ios' ? 'ios' : 'android',
    'car-rox': detectedOs === 'android' ? 'android' : 'windows'
  };
  let activeCategoryFilter = 'all';
  let searchQuery = '';
  let sortMode = 'relevance';
  let toastTimer = null;

  function detectUserOs() {
    const ua = navigator.userAgent || '';
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    const combined = `${ua} ${platform}`.toLowerCase();
    if (/iphone|ipad|ipod/.test(combined)) return 'ios';
    if (combined.includes('android')) return 'android';
    if (combined.includes('mac')) return 'macos';
    if (combined.includes('linux')) return 'linux';
    return 'windows';
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    const mb = kb / 1024;
    return `${mb.toFixed(2)} MB`;
  }

  function formatDate(isoString) {
    if (!isoString) return 'Latest';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return 'Latest';
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function isInIframe() {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  }

  async function triggerSafeDownload(anchor) {
    if (anchor.classList.contains('is-disabled')) return;
    const url = anchor.getAttribute('href');
    const filename = anchor.getAttribute('download') || 'download';
    if (!url || url.startsWith('#')) return;

    const labelSpan = anchor.querySelector('span');
    const originalText = labelSpan ? labelSpan.textContent : anchor.textContent;
    anchor.classList.add('is-downloading');
    if (labelSpan) labelSpan.textContent = 'Downloading...';

    try {
      const response = await fetch(url, { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const tempLink = document.createElement('a');
      tempLink.href = blobUrl;
      tempLink.download = filename;
      tempLink.style.display = 'none';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
      showToast(`Started download: ${filename}`);
    } catch {
      const direct = document.createElement('a');
      direct.href = url;
      direct.download = filename;
      direct.style.display = 'none';
      document.body.appendChild(direct);
      direct.click();
      document.body.removeChild(direct);
    } finally {
      anchor.classList.remove('is-downloading');
      if (labelSpan) labelSpan.textContent = originalText;
    }
  }

  function getAppBuilds(appId) {
    return releases.filter((item) => item.appId === appId);
  }

  function getSelectedBuild(appId) {
    const builds = getAppBuilds(appId);
    if (!builds.length) return null;
    const preferredKey = selectedOsByApp[appId];
    return builds.find((b) => b.platformKey === preferredKey) || builds[0];
  }

  function buildAppCards() {
    return APP_DEFINITIONS.map((app) => {
      const builds = getAppBuilds(app.id);
      if (activeCategoryFilter === 'games') {
        if (!app.isGame) return null;
      } else if (activeCategoryFilter !== 'all') {
        const hasCat = builds.some((b) => b.category === activeCategoryFilter);
        if (!hasCat) return null;
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const haystack = [
          app.name,
          app.categoryLabel,
          app.isGame ? 'game' : 'app',
          app.description,
          app.version,
          ...builds.map((b) => `${b.platform} ${b.format} ${b.filename}`)
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return null;
      }

      let selected = getSelectedBuild(app.id);
      if (activeCategoryFilter !== 'all' && activeCategoryFilter !== 'games' && selected && selected.category !== activeCategoryFilter) {
        const matching = builds.find((b) => b.category === activeCategoryFilter);
        if (matching) {
          selectedOsByApp[app.id] = matching.platformKey;
          selected = matching;
        }
      }

      const newestTime = builds.reduce((max, b) => {
        const t = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return Number.isFinite(t) && t > max ? t : max;
      }, 0);

      return { app, builds, selected, newestTime };
    }).filter(Boolean);
  }

  function sortAppCards(cards) {
    const sorted = cards.slice();
    if (sortMode === 'name') {
      sorted.sort((a, b) => a.app.name.localeCompare(b.app.name));
    } else if (sortMode === 'newest') {
      sorted.sort((a, b) => b.newestTime - a.newestTime);
    } else if (sortMode === 'size-asc') {
      sorted.sort((a, b) => (a.selected?.sizeBytes || 0) - (b.selected?.sizeBytes || 0));
    } else if (sortMode === 'size-desc') {
      sorted.sort((a, b) => (b.selected?.sizeBytes || 0) - (a.selected?.sizeBytes || 0));
    } else {
      sorted.sort((a, b) => a.app.order - b.app.order);
    }
    return sorted;
  }

  function createSvgElement(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function createTileBanner(app, builds) {
    const banner = document.createElement('div');
    banner.className = `tile-banner ${app.bannerTheme}`;

    const iconBox = document.createElement('div');
    iconBox.className = app.iconType === 'svg-sm' ? 'tile-icon-box tile-icon-sm' : 'tile-icon-box';

    if (app.iconType === 'image') {
      const fallback = document.createElement('div');
      fallback.className = 'tile-icon-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = 'TC';
      iconBox.appendChild(fallback);

      const img = document.createElement('img');
      img.src = app.iconSrc;
      img.alt = app.iconAlt;
      img.className = 'tile-icon-img';
      img.setAttribute('referrerpolicy', 'no-referrer');
      img.addEventListener('load', () => iconBox.classList.add('has-image'));
      img.addEventListener('error', () => { img.style.display = 'none'; });
      iconBox.appendChild(img);
    } else if (app.iconType === 'svg-car') {
      const svg = createSvgElement('svg', { viewBox: '0 0 48 48', width: '42', height: '42', 'aria-hidden': 'true' });
      svg.appendChild(createSvgElement('path', {
        d: 'M10 27l3.5-8.5A4 4 0 0 1 17.2 16h13.6a4 4 0 0 1 3.7 2.5L38 27',
        fill: 'none',
        stroke: '#60a5fa',
        'stroke-width': '2.6',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));
      svg.appendChild(createSvgElement('rect', {
        x: '7',
        y: '25',
        width: '34',
        height: '10',
        rx: '4',
        fill: '#2563eb'
      }));
      svg.appendChild(createSvgElement('circle', { cx: '14.5', cy: '35', r: '3.8', fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('circle', { cx: '33.5', cy: '35', r: '3.8', fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': '2' }));
      svg.appendChild(createSvgElement('rect', { x: '35', y: '28', width: '4', height: '2.5', rx: '1', fill: '#fde047' }));
      iconBox.appendChild(svg);
    } else {
      const svg = createSvgElement('svg', { viewBox: '0 0 48 48', width: '40', height: '40', 'aria-hidden': 'true' });
      svg.appendChild(createSvgElement('rect', { x: '8', y: '24', width: '7', height: '14', rx: '2', fill: '#34d399' }));
      svg.appendChild(createSvgElement('rect', { x: '20.5', y: '15', width: '7', height: '23', rx: '2', fill: '#38bdf8' }));
      svg.appendChild(createSvgElement('rect', { x: '33', y: '10', width: '7', height: '28', rx: '2', fill: '#a78bfa' }));
      iconBox.appendChild(svg);
    }

    const textWrap = document.createElement('div');
    textWrap.className = 'tile-banner-text';

    const kicker = document.createElement('span');
    kicker.className = 'tile-banner-kicker';
    kicker.textContent = app.bannerKicker;

    const name = document.createElement('span');
    name.className = 'tile-banner-name';
    name.textContent = app.name;

    const meta = document.createElement('span');
    meta.className = 'tile-banner-meta tabular-nums';
    const platformList = builds.map((b) => b.platform).join(', ');
    meta.textContent = app.version ? `v${app.version} · ${platformList}` : platformList;

    textWrap.appendChild(kicker);
    textWrap.appendChild(name);
    textWrap.appendChild(meta);

    banner.appendChild(iconBox);
    banner.appendChild(textWrap);
    return banner;
  }

  function renderGrid() {
    const grid = document.getElementById('app-grid');
    const emptyState = document.getElementById('empty-state');
    const countEl = document.getElementById('results-count');
    if (!grid) return;

    const cards = sortAppCards(buildAppCards());
    if (countEl) {
      if (activeCategoryFilter === 'games') {
        countEl.textContent = cards.length === 1 ? '1 game' : `${cards.length} games`;
      } else {
        countEl.textContent = cards.length === 1 ? '1 item' : `${cards.length} items`;
      }
    }

    grid.replaceChildren();

    if (!cards.length) {
      if (emptyState) emptyState.hidden = false;
      return;
    }
    if (emptyState) emptyState.hidden = true;

    cards.forEach(({ app, builds, selected }) => {
      if (!selected) return;

      const article = document.createElement('article');
      article.className = 'app-tile';
      article.dataset.appId = app.id;

      article.appendChild(createTileBanner(app, builds));

      const body = document.createElement('div');
      body.className = 'tile-body';

      // Category + version row (clean unboxed text)
      const catRow = document.createElement('div');
      catRow.className = 'tile-category-row';
      const cat = document.createElement('span');
      cat.className = 'tile-category';
      cat.textContent = app.categoryLabel;
      catRow.appendChild(cat);
      const displayVersion = selected.version || app.version;
      if (displayVersion) {
        const sep = document.createElement('span');
        sep.className = 'tile-meta-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        const ver = document.createElement('span');
        ver.className = 'tile-version tabular-nums';
        ver.textContent = `v${displayVersion}`;
        catRow.appendChild(sep);
        catRow.appendChild(ver);
      }

      const title = document.createElement('h2');
      title.className = 'tile-title';
      title.textContent = app.name;

      const desc = document.createElement('p');
      desc.className = 'tile-desc';
      desc.textContent = app.description;

      // System selector INSIDE the tile
      const osSection = document.createElement('div');
      osSection.className = 'tile-os-section';
      const osLabel = document.createElement('span');
      osLabel.className = 'tile-os-label';
      osLabel.textContent = builds.length > 1 ? 'Select system' : 'Platform';
      const osGroup = document.createElement('div');
      osGroup.className = 'tile-os-group';
      osGroup.setAttribute('role', 'group');
      osGroup.setAttribute('aria-label', `${app.name} operating system`);

      builds.forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = b.platformKey === selected.platformKey;
        btn.className = isActive ? 'os-choice is-active' : 'os-choice';
        btn.setAttribute('aria-pressed', String(isActive));
        btn.textContent = b.platform;
        btn.addEventListener('click', () => {
          selectedOsByApp[app.id] = b.platformKey;
          renderGrid();
        });
        osGroup.appendChild(btn);
      });

      osSection.appendChild(osLabel);
      osSection.appendChild(osGroup);

      // Download button
      const dlBtn = document.createElement('a');
      const isExternal = selected.available && /^https?:\/\//i.test(selected.downloadUrl);
      dlBtn.className = selected.available ? 'tile-download-btn' : 'tile-download-btn is-disabled';
      dlBtn.href = selected.available ? selected.downloadUrl : '#';
      if (selected.available) {
        dlBtn.setAttribute('download', selected.filename);
        if (isExternal) {
          dlBtn.setAttribute('target', '_blank');
          dlBtn.setAttribute('rel', 'noopener noreferrer');
        }
      }
      dlBtn.setAttribute('aria-disabled', String(!selected.available));

      const dlLabel = document.createElement('span');
      if (selected.available) {
        const dlIcon = createSvgElement('svg', { viewBox: '0 0 24 24', width: '18', height: '18', 'aria-hidden': 'true' });
        dlIcon.appendChild(createSvgElement('path', { fill: 'currentColor', d: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z' }));
        dlBtn.appendChild(dlIcon);
        dlLabel.textContent = `Download for ${selected.platform}`;
      } else if (selected.comingSoon) {
        dlLabel.textContent = `${selected.platform} · Coming soon`;
      } else {
        dlLabel.textContent = `${selected.platform} Unavailable`;
      }
      dlBtn.appendChild(dlLabel);

      // Bottom metadata row (date + size, matching reference screenshot)
      const footer = document.createElement('div');
      footer.className = 'tile-footer';
      const dateSpan = document.createElement('span');
      dateSpan.className = 'tabular-nums';
      dateSpan.textContent = selected.comingSoon ? 'In progress' : formatDate(selected.updatedAt);

      const sizeSpan = document.createElement('span');
      sizeSpan.className = 'tile-footer-size tabular-nums';
      if (selected.available) {
        sizeSpan.textContent = `${selected.format} · ${selected.sizeFormatted}`;
      } else if (selected.comingSoon) {
        sizeSpan.textContent = `${selected.format} · Coming soon`;
      } else {
        sizeSpan.textContent = 'Unavailable';
      }

      footer.appendChild(dateSpan);
      footer.appendChild(sizeSpan);

      body.appendChild(catRow);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(osSection);
      body.appendChild(dlBtn);
      body.appendChild(footer);

      article.appendChild(body);
      grid.appendChild(article);
    });
  }

  function setCategoryFilter(filter) {
    activeCategoryFilter = filter || 'all';
    document.querySelectorAll('[data-nav-filter]').forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-nav-filter') === activeCategoryFilter);
    });
    renderGrid();
  }

  async function probeStaticFiles() {
    const updated = await Promise.all(
      FALLBACK_RELEASES.map(async (item) => {
        if (/^https?:\/\//i.test(item.downloadUrl)) {
          return item;
        }
        try {
          const res = await fetch(item.downloadUrl, { method: 'HEAD', cache: 'no-store' });
          if (res.ok) {
            const encoding = res.headers.get('content-encoding');
            const isUncompressed = !encoding || encoding === 'identity';
            const len = isUncompressed ? (Number(res.headers.get('content-length')) || 0) : 0;
            return {
              ...item,
              sizeBytes: len > 0 ? len : item.sizeBytes,
              sizeFormatted: len > 0 ? formatBytes(len) : item.sizeFormatted,
              available: true
            };
          }
          if (res.status === 405 || res.status === 501) {
            return { ...item, available: true };
          }
          if (item.comingSoon) {
            return item;
          }
          return { ...item, available: false };
        } catch {
          return item;
        }
      })
    );
    releases = updated;
  }

  async function loadReleases() {
    let loadedFromApi = false;
    try {
      const response = await fetch('api/releases', { cache: 'no-store' });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const payload = await response.json();
          if (Array.isArray(payload.releases) && payload.releases.length > 0) {
            releases = payload.releases;
            loadedFromApi = true;
          }
        }
      }
    } catch {
      // Static host (GitHub Pages) has no /api/releases endpoint
    }

    if (!loadedFromApi) {
      await probeStaticFiles();
    }

    renderGrid();
  }

  const THEME_STORAGE_KEY = 'retarox-theme';

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (toggleBtn) {
      const nextLabel = resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      toggleBtn.setAttribute('aria-label', nextLabel);
      toggleBtn.setAttribute('title', nextLabel);
      toggleBtn.setAttribute('aria-pressed', String(resolved === 'light'));
    }
  }

  function initTheme() {
    let initial = 'dark';
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY) === 'light') {
        initial = 'light';
      }
    } catch {
      initial = 'dark';
    }
    applyTheme(initial);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }

  function bindEvents() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const resetBtn = document.getElementById('reset-search-btn');

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', toggleTheme);
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        searchQuery = searchInput.value.trim();
        renderGrid();
      });

      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        renderGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortMode = sortSelect.value || 'relevance';
        renderGrid();
      });
    }

    if (resetBtn && searchInput) {
      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        setCategoryFilter('all');
      });
    }

    document.querySelectorAll('[data-nav-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        setCategoryFilter(link.getAttribute('data-nav-filter') || 'all');
      });
    });

    document.addEventListener('click', (event) => {
      const anchor = event.target.closest('a[download]');
      if (!anchor) return;
      if (anchor.classList.contains('is-disabled')) {
        event.preventDefault();
        return;
      }
      const href = anchor.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) {
        return;
      }
      if (isInIframe()) {
        event.preventDefault();
        triggerSafeDownload(anchor);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    renderGrid();
    loadReleases();
  });
})();
