#!/usr/bin/env node

/**
 * Export CPL Hero Logo to high-resolution PNG using Puppeteer.
 *
 * Usage:
 *   node export-png.js
 *   # or: npx puppeteer node export-png.js
 */

const path = require('path');

const HTML_FILE = path.join(__dirname, 'logo-hero-standalone.html');
const OUTPUT_PNG = path.join(__dirname, 'CPL-Logo-Hero.png');
const OUTPUT_PNG_TRANSPARENT = path.join(__dirname, 'CPL-Logo-Hero-transparent.png');

async function run() {
  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch {
    console.error('Puppeteer not found. Trying to install...');
    const { execSync } = require('child_process');
    execSync('npm install puppeteer', { cwd: __dirname, stdio: 'inherit' });
    puppeteer = require('puppeteer');
  }

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Set high DPI viewport
  await page.setViewport({ width: 1200, height: 1200, deviceScaleFactor: 3 });

  // Load the standalone HTML file
  await page.goto(`file://${HTML_FILE}`, { waitUntil: 'networkidle0' });

  // Wait for Google Fonts to load
  await page.waitForFunction(() => document.fonts.ready.then(() => true), { timeout: 5000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 2000));

  // --- White background version ---
  const logoEl = await page.$('#logo-container');
  if (!logoEl) {
    console.error('Could not find #logo-container element');
    await browser.close();
    process.exit(1);
  }

  await logoEl.screenshot({ path: OUTPUT_PNG, type: 'png', omitBackground: false });
  console.log(`Saved: ${OUTPUT_PNG}`);

  // --- Transparent background version ---
  // Remove the white background from body and container
  await page.evaluate(() => {
    document.body.style.background = 'transparent';
    document.documentElement.style.background = 'transparent';
    document.querySelector('#logo-container').style.background = 'transparent';
  });

  await logoEl.screenshot({ path: OUTPUT_PNG_TRANSPARENT, type: 'png', omitBackground: true });
  console.log(`Saved: ${OUTPUT_PNG_TRANSPARENT}`);

  await browser.close();
  console.log('Done!');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
