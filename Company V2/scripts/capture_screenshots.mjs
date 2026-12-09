import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const output = new URL('../screenshots/', import.meta.url);
const outputPath = fileURLToPath(output);
await mkdir(output, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
});

const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await page.screenshot({ path: join(outputPath, 'homepage.png') });

await page.locator('#team').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.locator('#team').screenshot({ path: join(outputPath, 'team-section.png') });
await page.locator('#cvs').screenshot({ path: join(outputPath, 'cv-centre.png') });

await page.getByRole('button', { name: 'View', exact: true }).first().click();
await page.getByLabel('Page 1 of 1').waitFor({ state: 'visible' });
await page.locator('.viewer-modal').screenshot({ path: join(outputPath, 'cv-viewer.png') });
await page.getByRole('dialog').getByRole('button', { name: 'Email', exact: true }).click();
await page.getByRole('dialog', { name: /Send Syed Agha Shah Hussain/ }).screenshot({ path: join(outputPath, 'email-modal.png') });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
mobile.on('pageerror', (error) => errors.push(`mobile: ${error.message}`));
await mobile.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
await mobile.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await mobile.screenshot({ path: join(outputPath, 'mobile-homepage.png') });

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Captured homepage, team, CV centre, PDF viewer, email modal, and mobile screenshots.');
}
