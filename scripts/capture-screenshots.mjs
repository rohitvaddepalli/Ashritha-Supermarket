import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'out');
const SCREENSHOT_DIR = path.join(ROOT, 'screenshots');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url ?? '/').split('?')[0] ?? '/');
      let filePath = path.join(OUT_DIR, path.normalize(cleanPath));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        filePath = path.join(OUT_DIR, '404.html');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

async function revealAndWait(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = Math.max(360, window.innerHeight * 0.65);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 350));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
  await page.waitForLoadState('networkidle');
}

async function run() {
  fs.rmSync(SCREENSHOT_DIR, { recursive: true, force: true });
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  });

  const routes = [
    { route: '/', slug: '01-home' },
    { route: '/departments/', slug: '02-departments' },
    { route: '/experience/', slug: '03-experience' },
    { route: '/stores/', slug: '04-stores' },
    { route: '/about/', slug: '05-about' },
    { route: '/contact/', slug: '06-contact' },
    { route: '/privacy/', slug: '07-privacy' },
    { route: '/does-not-exist/', slug: '08-404' },
  ];

  try {
    // Capture desktop (1440px) & mobile (390px) full-page screenshots for all routes
    for (const { route, slug } of routes) {
      for (const vp of [
        { label: 'desktop', width: 1440, height: 900 },
        { label: 'mobile', width: 390, height: 844 },
      ]) {
        const page = await browser.newPage({
          viewport: { width: vp.width, height: vp.height },
        });
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
        await revealAndWait(page);
        const fileName = `${vp.label}-${slug}-${vp.width}.png`;
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, fileName),
          fullPage: true,
        });
        await page.close();
        console.log(`Captured ${fileName}`);
      }
    }

    // Extra state: Store Directory empty search state (desktop)
    const emptyPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await emptyPage.goto(`${baseUrl}/stores/`, { waitUntil: 'networkidle' });
    await emptyPage.getByLabel(/search by store name or area/i).fill('Unknown Area');
    await emptyPage.waitForTimeout(200);
    await emptyPage.screenshot({
      path: path.join(SCREENSHOT_DIR, 'desktop-09-stores-empty-state-1440.png'),
      fullPage: true,
    });
    await emptyPage.close();
    console.log('Captured desktop-09-stores-empty-state-1440.png');

    // Extra state: Accessible mobile menu open (mobile)
    const menuPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await menuPage.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await menuPage.evaluate(async () => {
      await document.fonts.ready;
    });
    await menuPage.getByRole('button', { name: /open navigation menu/i }).click();
    await menuPage.waitForTimeout(200);
    await menuPage.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-09-menu-open-390.png'),
      fullPage: false,
    });
    await menuPage.close();
    console.log('Captured mobile-09-menu-open-390.png');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
