import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Playwright is a CommonJS package, so load it via createRequire (.mjs is ESM).
const require = createRequire(import.meta.url);
const { chromium } = require('/home/hatch/workspace/playwright-automation/node_modules/playwright');

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(dir, 'broadsheet.html');
const outPath = path.join(dir, 'entry.png');

const browser = await chromium.launch({
  executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});

try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  await page.goto('file://' + htmlPath, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }));
  if (overflow.scrollWidth > 1024 || overflow.scrollHeight > 1024) {
    throw new Error('overflow: ' + JSON.stringify(overflow));
  }
  // Make sure the lead photo has actually painted before capturing.
  await page.locator('img.lead-photo').evaluate((img) => {
    if (!img.complete || img.naturalWidth === 0) throw new Error('lead photo did not load');
  });
  await page.screenshot({ path: outPath });
  const { statSync } = await import('node:fs');
  console.log('wrote', outPath, statSync(outPath).size + ' bytes');
} finally {
  await browser.close();
}
