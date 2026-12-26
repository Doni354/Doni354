import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const studioRoot = path.resolve(__dirname, '..');
const portfolioRoot = path.resolve(studioRoot, '..');
const capturesDir = path.join(studioRoot, 'public', 'captures');
const publicAssetsDir = path.join(studioRoot, 'public', 'assets');

fs.mkdirSync(capturesDir, { recursive: true });
fs.mkdirSync(publicAssetsDir, { recursive: true });

// 1. Copy verified portfolio assets into video-studio/public/assets for staticFile()
const assetsToCopy = [
  'me.jpg',
  'fiksi2024.png',
  'VeLinked.png',
  'VeLinkedB.png',
  'vorce.png',
  'infria.png',
  'KasirIDon.jpg',
  'noury.png',
  'smartschool.png',
  'wisnufarma.png',
  'spmb.png',
  'elecomp.png',
  'BEM.png',
  'piralarm.png',
  'rfid.png',
  'cetakkartu.png',
  'classlyai.png',
  'simplempg.png',
  'EPPG.png',
  'Foodies.png',
  'LogoCode.png',
];

for (const name of assetsToCopy) {
  const src = path.join(portfolioRoot, 'assets', name);
  const dst = path.join(publicAssetsDir, name);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  } else {
    console.warn(`[WARN] Missing source asset: ${src}`);
  }
}
console.log(`Copied ${assetsToCopy.length} real assets into public/assets.`);

// 2. Start ephemeral local HTTP server for live portfolio captures
const mime = {
  '.html': 'text/html;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.js': 'application/javascript;charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const filePath = path.join(portfolioRoot, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}/`;
console.log(`Serving live portfolio at ${baseUrl}`);

// 3. Launch local Google Chrome via puppeteer-core
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--font-render-hinting=none'],
});

async function preparePage(page, width, height, theme) {
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  await page.goto(baseUrl, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(async (mode) => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    // Ensure all scroll-revealed items are fully visible for static captures
    document.querySelectorAll('.reveal-item, .reveal-slide-left').forEach((el) => {
      el.classList.add('is-visible');
    });
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  }, theme);
  await new Promise((r) => setTimeout(r, 700));
}

try {
  const page = await browser.newPage();

  // Desktop Light Hero & About
  await preparePage(page, 1360, 860, 'light');
  await page.screenshot({ path: path.join(capturesDir, 'desktop-hero-light.png') });

  // Desktop Dark Hero
  await preparePage(page, 1360, 860, 'dark');
  await page.screenshot({ path: path.join(capturesDir, 'desktop-hero-dark.png') });

  // Desktop Light Projects Grid (scrolled to #projects)
  await preparePage(page, 1360, 860, 'light');
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
    window.scrollBy(0, -84);
  });
  await new Promise((r) => setTimeout(r, 450));
  await page.screenshot({ path: path.join(capturesDir, 'desktop-projects-light.png') });

  // Desktop Light Case Study Modal (VeLinked)
  await page.evaluate(() => {
    const btn = document.querySelector('.view-project-details-btn[data-project="velinked"]');
    if (btn) btn.click();
  });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: path.join(capturesDir, 'desktop-case-velinked.png') });

  // Mobile Light Top Tall Capture (for smooth vertical scroll inside phone mockup)
  await preparePage(page, 412, 892, 'light');
  await page.screenshot({
    path: path.join(capturesDir, 'mobile-scroll-light.png'),
    clip: { x: 0, y: 0, width: 412, height: 2200 },
  });

  // Mobile Dark Top Tall Capture
  await preparePage(page, 412, 892, 'dark');
  await page.screenshot({
    path: path.join(capturesDir, 'mobile-scroll-dark.png'),
    clip: { x: 0, y: 0, width: 412, height: 2200 },
  });

  console.log('Captured all 6 Hi-DPI live portfolio screenshots cleanly.');
} finally {
  await browser.close();
  server.close();
}

