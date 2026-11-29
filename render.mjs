// render.mjs — render broadsheet.html (folder ini) ke entry.png 1024x1024.
// Playwright + Chromium lokal, file:// saja, tanpa network/random/tanggal hari ini.
// Deterministik: dua render beruntun harus byte-identical (dicek verify.mjs).
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/hatch/workspace/playwright-automation/node_modules/playwright');

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, 'broadsheet.html');
const outPath = join(here, 'entry.png');

const browser = await chromium.launch({
  executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + htmlPath, { waitUntil: 'load' });
await page.waitForTimeout(400);
const overflow = await page.evaluate(() => ({
  sw: document.documentElement.scrollWidth,
  sh: document.documentElement.scrollHeight,
}));
if (overflow.sw > 1024 || overflow.sh > 1024) {
  await browser.close();
  throw new Error(`overflow: ${overflow.sw}x${overflow.sh}, halaman harus 1024x1024`);
}
await page.screenshot({ path: outPath });
await browser.close();
console.log('wrote', outPath);
