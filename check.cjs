const { chromium } = require("playwright");
const { pathToFileURL, fileURLToPath } = require("node:url");
const path = require("node:path");
const fs = require("node:fs");
const assert = require("node:assert/strict");

async function check() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  const errors = [];
  try {
    for (const width of [1440, 1024, 768, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(4000);
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("requestfailed", (request) => errors.push(request.url()));
      const base = process.env.PORTFOLIO_URL || pathToFileURL(path.resolve("site/index.html")).href;
      await page.goto(base);
      assert.equal(await page.locator("h1").count(), 1);
      if (process.env.SCREENSHOTS) {
        await page.screenshot({
          path: path.join(process.env.SCREENSHOTS, width + ".png"),
          fullPage: true,
        });
      }
      for (const url of await page
        .locator("a")
        .evaluateAll((links) => links.map((a) => a.href))) {
        const target = new URL(url);
        if (target.protocol === "file:") {
          assert(fs.existsSync(fileURLToPath(target)), url);
          if (target.hash)
            assert.equal(await page.locator(target.hash).count(), 1, url);
        }
      }
      const menu = page.locator("#menu");
      if (await menu.isVisible()) {
        await menu.click();
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
        await menu.click();
      }
      await page.locator("nav a").first().click();
      assert.equal(
        await page.locator("nav a").count(),
        (await page.locator("#sections section").count()) + 1,
      );
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((element) => element.decode());
      }
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      assert.equal(await page.locator('a[download][href="Thai_Minh_Ngoc_CV.pdf"]').count(), 2);
      assert.equal(await page.locator('a[href^="mailto:"]').count(), 0);
      for (const poster of await page.locator(".poster").all()) {
        await poster.click();
        await page.locator("dialog img").evaluate((img) => img.decode());
        await page.keyboard.press("Escape");
        assert(await page.locator("dialog").isHidden());
      }
      for (const summary of await page.locator("summary").all())
        await summary.click();
      assert.equal(await page.locator("details:not([open])").count(), 0);
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
      for (const hash of ["research", "journal"]) {
        await page.goto(base + "#" + hash);
        await page.waitForFunction(() => Math.abs(document.querySelector("#research").getBoundingClientRect().top) < 160);
      }
      await page.addStyleTag({content:"html {font-size:125%}"});
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
      await page.close();
      console.log(width, "px passed");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
check().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
