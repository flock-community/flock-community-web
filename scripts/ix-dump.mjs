// Dev helper: dump Webflow IX2 interaction data (events + action lists) from the original
// into .cache/ix2.json - the reference for animations reimplemented in src/assets/js.

import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { preparePage } from '../tests/support/snapshot.mjs';
const browser = await chromium.launch();
const page = await browser.newPage();
await preparePage(page, 'http://localhost:8081/', { width: 1440, height: 900 });
const data = await page.evaluate(() => window.Webflow.require('ix2').store.getState().ixData);
writeFileSync('.cache/ix2.json', JSON.stringify(data, null, 1));
console.log(Object.keys(data), Object.keys(data.events).length, Object.keys(data.actionLists).length);
await browser.close();
