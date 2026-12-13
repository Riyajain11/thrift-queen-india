import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { port: 4191, host: "127.0.0.1", strictPort: true },
});
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const errors = [];
  const page = await browser.newPage({ baseURL: "http://127.0.0.1:4191" });
  page.setDefaultTimeout(3000);
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    for (const route of [
      "/",
      "/shop",
      "/looks",
      "/privacy",
      "/about",
      "/saved",
      "/disclosure",
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/") {
        assert.equal(await page.getByLabel("Menu").isVisible(), width < 768);
        if (width >= 768)
          assert(
            await page.evaluate(
              () =>
                document.querySelector("header .logo").getBoundingClientRect()
                  .right <
                document.querySelector("nav").getBoundingClientRect().left,
            ),
          );
        await page.evaluate(() =>
          Promise.all(document.getAnimations().map((a) => a.finished)),
        );
      }
      assert.equal(await page.locator("h1").count(), 1, route);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + width,
      );
      if (route === "/" && process.env.SHOTS)
        await page.screenshot({ path: "/tmp/home" + width + ".png" });
    }
  }
  await page.goto("/");
  await page.getByText("Under ₹299").click();
  await page.waitForFunction(
    () => document.querySelector('[aria-label="Budget"]')?.value === "299",
  );
  const link = page.locator("article a");
  assert.equal(await link.getAttribute("href"), "https://myntr.it/YxfTgDM");
  assert.match(await link.getAttribute("rel"), /sponsored noopener/);
  await page.getByLabel("Category").selectOption("Tops");
  await page.getByLabel("Sort").selectOption("-1");
  await page.getByRole("searchbox").fill("zzzzz");
  await page.getByText("No matching finds").waitFor();
  await page.getByRole("searchbox").fill("black dressberry");
  await page.locator("article button").click();
  await page.getByLabel("Saved finds").click();
  await page.locator("article button").click();
  await page.getByText("Browse the shop").waitFor();
  await page.setViewportSize({ width: 390, height: 800 });
  await page.getByLabel("Menu").click();
  await page.getByText("Shop the Look").click();
  await page.locator(".look").first().waitFor();
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  await browser.close();
  await server.close();
}
