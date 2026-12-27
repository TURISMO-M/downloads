const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const GITHUB_PAGES_BASE = 'https://turismo-m.github.io/downloads';

const RELEASE_CATALOG = [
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
    mimeType: 'application/vnd.microsoft.portable-executable',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'stock-manager', 'Stock-Manager-1.1-Windows-Setup.exe'),
      path.join(__dirname, 'Stock_Manager', 'Stock-Manager-1.1-Windows-Setup.exe')
    ],
    downloadName: 'Stock-Manager-1.1-Windows-Setup.exe',
    downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Windows-Setup.exe',
    legacyRoutes: [
      '/Stock_Manager/Stock-Manager-1.1-Windows-Setup.exe',
      '/downloads/stock-manager/windows',
      '/stock_manager/Stock-Manager-1.1-Windows-Setup.exe',
      '/Stock_Manager/Stock_Manager_1-0_Windows.exe',
      '/stock_manager/Stock_Manager_1-0_Windows.exe',
      '/Stock_Manager_1-0_Windows.exe'
    ],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/stock-manager/Stock-Manager-1.1-Windows-Setup.exe`,
      `${GITHUB_PAGES_BASE}/Stock_Manager/Stock-Manager-1.1-Windows-Setup.exe`
    ],
    releaseDate: '2026-11-28T13:53:36Z'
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
    mimeType: 'application/x-apple-diskimage',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'stock-manager', 'Stock-Manager-1.1-macOS.dmg'),
      path.join(__dirname, 'Stock_Manager', 'Stock-Manager-1.1-macOS.dmg')
    ],
    downloadName: 'Stock-Manager-1.1-macOS.dmg',
    downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-macOS.dmg',
    legacyRoutes: [
      '/Stock_Manager/Stock-Manager-1.1-macOS.dmg',
      '/downloads/stock-manager/macos',
      '/stock_manager/Stock-Manager-1.1-macOS.dmg',
      '/Stock_Manager/Stock_Manager_1-0_macOS.dmg',
      '/stock_manager/Stock_Manager_1-0_macOS.dmg',
      '/Stock_Manager/Stock_Manager_1-0_macOS',
      '/stock_manager/Stock_Manager_1-0_macOS'
    ],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/stock-manager/Stock-Manager-1.1-macOS.dmg`,
      `${GITHUB_PAGES_BASE}/Stock_Manager/Stock-Manager-1.1-macOS.dmg`
    ],
    releaseDate: '2026-11-28T13:53:36Z'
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
    mimeType: 'application/vnd.debian.binary-package',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'stock-manager', 'Stock-Manager-1.1-Linux-amd64.deb'),
      path.join(__dirname, 'Stock_Manager', 'Stock-Manager-1.1-Linux-amd64.deb')
    ],
    downloadName: 'Stock-Manager-1.1-Linux-amd64.deb',
    downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Linux-amd64.deb',
    legacyRoutes: [
      '/Stock_Manager/Stock-Manager-1.1-Linux-amd64.deb',
      '/downloads/stock-manager/linux',
      '/stock_manager/Stock-Manager-1.1-Linux-amd64.deb',
      '/Stock_Manager/Stock_Manager_1-0_Linux',
      '/stock_manager/Stock_Manager_1-0_Linux'
    ],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/stock-manager/Stock-Manager-1.1-Linux-amd64.deb`,
      `${GITHUB_PAGES_BASE}/Stock_Manager/Stock-Manager-1.1-Linux-amd64.deb`
    ],
    releaseDate: '2026-11-28T13:53:36Z'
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
    mimeType: 'application/vnd.android.package-archive',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'stock-manager', 'Stock-Manager-1.1-Android.apk'),
      path.join(__dirname, 'Stock_Manager', 'Stock-Manager-1.1-Android.apk')
    ],
    downloadName: 'Stock-Manager-1.1-Android.apk',
    downloadUrl: 'releases/apps/stock-manager/Stock-Manager-1.1-Android.apk',
    legacyRoutes: [
      '/Stock_Manager/Stock-Manager-1.1-Android.apk',
      '/downloads/stock-manager/android',
      '/stock_manager/Stock-Manager-1.1-Android.apk',
      '/Stock_Manager/Stock_Manager_1-0_Android.apk',
      '/stock_manager/Stock_Manager_1-0_Android.apk'
    ],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/stock-manager/Stock-Manager-1.1-Android.apk`,
      `${GITHUB_PAGES_BASE}/Stock_Manager/Stock-Manager-1.1-Android.apk`
    ],
    releaseDate: '2026-11-28T13:54:31Z'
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
    mimeType: 'application/vnd.android.package-archive',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'tchat', 'TChat.apk'),
      path.join(__dirname, 'releases', 'apps', 'tchat', 'tchat.apk'),
      path.join(__dirname, 'TChat', 'TChat.apk'),
      path.join(__dirname, 'TChat', 'tchat.apk')
    ],
    downloadName: 'TChat.apk',
    downloadUrl: 'releases/apps/tchat/TChat.apk',
    legacyRoutes: ['/TChat/TChat.apk', '/downloads/tchat/android', '/TChat.apk', '/tchat.apk', '/TChat/tchat.apk', '/tchat/tchat.apk'],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/tchat/TChat.apk`,
      `${GITHUB_PAGES_BASE}/TChat/TChat.apk`
    ],
    releaseDate: '2026-12-20T21:37:43Z'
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
    mimeType: 'application/octet-stream',
    filePaths: [
      path.join(__dirname, 'releases', 'apps', 'tchat', 'tchat-1.36-ios.ipa'),
      path.join(__dirname, 'releases', 'apps', 'tchat', 'TChat.ipa')
    ],
    downloadName: 'tchat-1.36-ios.ipa',
    downloadUrl: 'releases/apps/tchat/tchat-1.36-ios.ipa',
    legacyRoutes: ['/downloads/tchat/ios', '/releases/apps/tchat/TChat.ipa'],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/apps/tchat/tchat-1.36-ios.ipa`
    ],
    releaseDate: '2026-12-27T18:36:18Z'
  },
  {
    id: 'car-rox-android',
    appId: 'car-rox',
    appName: 'Car-Rox',
    version: '',
    category: 'mobile',
    isGame: true,
    platform: 'Android',
    platformKey: 'android',
    arch: 'Android APK',
    format: '.apk',
    mimeType: 'application/vnd.android.package-archive',
    filePaths: [
      path.join(__dirname, 'releases', 'games', 'car-rox', 'Car-Rox-Android.apk'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'car-rox-android.apk'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'Car-Rox.apk'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'car-rox.apk')
    ],
    scanDir: path.join(__dirname, 'releases', 'games', 'car-rox'),
    scanUrlPrefix: 'releases/games/car-rox',
    extensions: ['.apk'],
    downloadName: 'Car-Rox-Android.apk',
    downloadUrl: 'releases/games/car-rox/Car-Rox-Android.apk',
    legacyRoutes: ['/downloads/car-rox/android'],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/Car-Rox-Android.apk`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/car-rox-android.apk`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/Car-Rox.apk`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/car-rox.apk`
    ],
    releaseDate: null,
    comingSoon: true
  },
  {
    id: 'car-rox-windows',
    appId: 'car-rox',
    appName: 'Car-Rox',
    version: '',
    category: 'desktop',
    isGame: true,
    platform: 'Windows',
    platformKey: 'windows',
    arch: 'Windows PC',
    format: '.exe',
    mimeType: 'application/vnd.microsoft.portable-executable',
    filePaths: [
      path.join(__dirname, 'releases', 'games', 'car-rox', 'Car-Rox-Windows.exe'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'car-rox-windows.exe'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'Car-Rox-Windows-Setup.exe'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'Car-Rox.exe'),
      path.join(__dirname, 'releases', 'games', 'car-rox', 'car-rox.exe')
    ],
    scanDir: path.join(__dirname, 'releases', 'games', 'car-rox'),
    scanUrlPrefix: 'releases/games/car-rox',
    extensions: ['.exe', '.zip'],
    downloadName: 'Car-Rox-Windows.exe',
    downloadUrl: 'releases/games/car-rox/Car-Rox-Windows.exe',
    legacyRoutes: ['/downloads/car-rox/windows'],
    remoteUrls: [
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/Car-Rox-Windows.exe`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/car-rox-windows.exe`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/Car-Rox-Windows-Setup.exe`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/Car-Rox.exe`,
      `${GITHUB_PAGES_BASE}/releases/games/car-rox/car-rox.exe`
    ],
    releaseDate: null,
    comingSoon: true
  }
];

function findExistingLocalPath(entry) {
  for (const candidate of entry.filePaths) {
    if (fs.existsSync(candidate)) {
      return { filePath: candidate, filename: path.basename(candidate), downloadUrl: entry.downloadUrl };
    }
  }
  if (entry.scanDir && Array.isArray(entry.extensions) && fs.existsSync(entry.scanDir)) {
    const files = fs.readdirSync(entry.scanDir);
    for (const file of files) {
      if (file.startsWith('.')) continue;
      const ext = path.extname(file).toLowerCase();
      if (entry.extensions.includes(ext)) {
        const fullPath = path.join(entry.scanDir, file);
        if (fs.statSync(fullPath).isFile()) {
          return {
            filePath: fullPath,
            filename: file,
            downloadUrl: `${entry.scanUrlPrefix}/${encodeURIComponent(file)}`
          };
        }
      }
    }
  }
  return null;
}

function getRemoteCandidates(entry) {
  if (Array.isArray(entry.remoteUrls) && entry.remoteUrls.length > 0) {
    return entry.remoteUrls;
  }
  return entry.remoteUrl ? [entry.remoteUrl] : [];
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

const cachedRemoteMetadata = new Map();

async function getEntryMetadata(entry) {
  const localMatch = findExistingLocalPath(entry);
  if (localMatch) {
    const stat = fs.statSync(localMatch.filePath);
    const detectedFormat = entry.scanDir ? path.extname(localMatch.filename).toLowerCase() || entry.format : entry.format;
    return {
      id: entry.id,
      appId: entry.appId,
      appName: entry.appName,
      version: entry.version,
      category: entry.category,
      isGame: Boolean(entry.isGame),
      platform: entry.platform,
      platformKey: entry.platformKey,
      arch: entry.arch,
      format: detectedFormat,
      filename: localMatch.filename,
      downloadUrl: localMatch.downloadUrl,
      sizeBytes: stat.size,
      sizeFormatted: formatBytes(stat.size),
      updatedAt: entry.releaseDate || stat.mtime.toISOString(),
      source: 'local',
      available: true,
      comingSoon: false
    };
  }

  // Fallback to GitHub Pages remote check when a large binary is not stored locally
  const cachedRemote = cachedRemoteMetadata.get(entry.id);
  if (cachedRemote && Date.now() - cachedRemote.checkedAt < 60000) {
    return cachedRemote.data;
  }

  for (const remoteUrl of getRemoteCandidates(entry)) {
    try {
      const headRes = await fetch(remoteUrl, {
        method: 'HEAD',
        headers: { 'Accept-Encoding': 'identity' }
      });
      if (headRes.ok) {
        const len = Number(headRes.headers.get('content-length')) || 0;
        const remoteName = path.basename(new URL(remoteUrl).pathname);
        const data = {
          id: entry.id,
          appId: entry.appId,
          appName: entry.appName,
          version: entry.version,
          category: entry.category,
          isGame: Boolean(entry.isGame),
          platform: entry.platform,
          platformKey: entry.platformKey,
          arch: entry.arch,
          format: entry.format,
          filename: remoteName || entry.downloadName,
          downloadUrl: entry.scanUrlPrefix ? `${entry.scanUrlPrefix}/${remoteName}` : entry.downloadUrl,
          sizeBytes: len,
          sizeFormatted: len > 0 ? formatBytes(len) : 'Available',
          updatedAt: entry.releaseDate || headRes.headers.get('last-modified') || null,
          source: 'mirror',
          available: true,
          comingSoon: false
        };
        cachedRemoteMetadata.set(entry.id, { checkedAt: Date.now(), data });
        return data;
      }
    } catch {
      // Try next candidate URL
    }
  }

  return {
    id: entry.id,
    appId: entry.appId,
    appName: entry.appName,
    version: entry.version,
    category: entry.category,
    isGame: Boolean(entry.isGame),
    platform: entry.platform,
    platformKey: entry.platformKey,
    arch: entry.arch,
    format: entry.format,
    filename: entry.downloadName,
    downloadUrl: entry.downloadUrl,
    sizeBytes: 0,
    sizeFormatted: entry.comingSoon ? 'Coming soon' : 'Unavailable',
    updatedAt: entry.releaseDate || null,
    source: 'none',
    available: false,
    comingSoon: Boolean(entry.comingSoon)
  };
}

async function serveReleaseEntry(req, res, entry) {
  const localMatch = findExistingLocalPath(entry);
  if (localMatch) {
    const stat = fs.statSync(localMatch.filePath);
    res.setHeader('Content-Type', entry.mimeType || 'application/octet-stream');
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Content-Disposition', `attachment; filename="${localMatch.filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method === 'HEAD') {
      return res.status(200).end();
    }
    return fs.createReadStream(localMatch.filePath).pipe(res);
  }

  for (const remoteUrl of getRemoteCandidates(entry)) {
    try {
      const upstream = await fetch(remoteUrl, {
        method: req.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: { 'Accept-Encoding': 'identity' }
      });
      if (!upstream.ok) {
        continue;
      }
      const len = upstream.headers.get('content-length');
      const remoteName = path.basename(new URL(remoteUrl).pathname) || entry.downloadName;
      res.setHeader('Content-Type', entry.mimeType || 'application/octet-stream');
      if (len) res.setHeader('Content-Length', len);
      res.setHeader('Content-Disposition', `attachment; filename="${remoteName}"`);
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      if (req.method === 'HEAD' || !upstream.body) {
        return res.status(200).end();
      }
      const { Readable } = require('stream');
      return Readable.fromWeb(upstream.body).pipe(res);
    } catch {
      // Try next candidate URL
    }
  }

  return res.status(404).json({ error: `${entry.downloadName} was not found.` });
}

app.get('/api/releases', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const releases = await Promise.all(RELEASE_CATALOG.map(getEntryMetadata));
  res.json({
    publisher: 'Retarox',
    releases
  });
});

for (const entry of RELEASE_CATALOG) {
  const routes = [`/${entry.downloadUrl}`, ...entry.legacyRoutes];
  app.get(routes, (req, res) => serveReleaseEntry(req, res, entry));
  app.head(routes, (req, res) => serveReleaseEntry(req, res, entry));
}

app.use('/src', express.static(path.join(__dirname, 'src'), { dotfiles: 'ignore' }));

app.use((req, res, next) => {
  const blocked = new Set([
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/bun.lock'
  ]);
  if (blocked.has(req.path) || req.path.startsWith('/node_modules')) {
    return res.status(404).send('Not found');
  }
  return next();
});

app.use(express.static(__dirname, {
  dotfiles: 'ignore',
  setHeaders: (res, filePath) => {
    if (/\.(html|js|css)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-store');
    }
  }
}));

app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Retarox Downloads listening on http://${HOST}:${PORT}`);
});
