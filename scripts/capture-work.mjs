#!/usr/bin/env node
/**
 * Re-captures the project screenshots in assets/work from the live sites.
 *
 *   npm run capture:work               # every project
 *   npm run capture:work plusconverter # one project
 *
 * Uses the local Chrome install. Set CHROME_PATH to use another Chromium.
 * Each project gets a 16:10 frame for the desktop preview and a 4:3 crop
 * taken at tablet width, so the UI stays legible on phones.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../assets/work/", import.meta.url));

/** Scroll so the first visible element whose text matches sits near the top. */
async function scrollToText(page, pattern, offset) {
  await page.evaluate(
    async ([source, offset]) => {
      const re = new RegExp(source);
      // Reveal-on-scroll sections only render once they have been passed.
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      const el = [...document.querySelectorAll("body *")].find(
        (e) => e.children.length === 0 && re.test(e.textContent ?? "") && e.getClientRects().length,
      );
      if (!el) throw new Error(`No visible element matches ${source}`);
      scrollTo(0, el.getBoundingClientRect().top + scrollY - offset);
    },
    [pattern.source, offset],
  );
}

const SHOTS = {
  plusconverter: {
    url: "https://plusconverter.ge",
    prepare: (page) => page.locator('select:has(option[value="en"])').first().selectOption("en"),
    wide: { width: 1152, height: 720, scroll: (page) => page.evaluate(() => scrollTo(0, 0)) },
    small: { width: 760, height: 570, scroll: (page) => page.evaluate(() => scrollTo(0, 170)) },
  },
  aimly: {
    url: "https://tryaimly.com",
    wide: { width: 1440, height: 900, scroll: (page) => scrollToText(page, /One dashboard/, 150) },
    small: { width: 760, height: 570, scroll: (page) => scrollToText(page, /Command Center/, 90) },
  },
};

async function capture(browser, shot, frame) {
  const page = await browser.newPage({
    viewport: { width: frame.width, height: frame.height },
    deviceScaleFactor: 2,
    colorScheme: "dark",
  });
  await page.goto(shot.url, { waitUntil: "networkidle" });
  if (shot.prepare) await shot.prepare(page);
  await frame.scroll(page);
  await page.waitForTimeout(2500); // let entrance animations settle
  const png = await page.screenshot();
  await page.close();
  return png;
}

const only = process.argv.slice(2);
const slugs = only.length ? only : Object.keys(SHOTS);
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);

try {
  for (const slug of slugs) {
    const shot = SHOTS[slug];
    if (!shot) throw new Error(`Unknown project "${slug}". Known: ${Object.keys(SHOTS).join(", ")}`);

    const wide = await capture(browser, shot, shot.wide);
    await sharp(wide).resize(1920, 1200).webp({ quality: 82 }).toFile(`${OUT}${slug}.webp`);

    const small = await capture(browser, shot, shot.small);
    await sharp(small).resize(1200, 900).webp({ quality: 82 }).toFile(`${OUT}${slug}-sm.webp`);

    console.log(`✓ ${slug}`);
  }
} finally {
  await browser.close();
}
