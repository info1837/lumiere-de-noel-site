// Local uniquement. Intercepter tous les envois avant toute navigation.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
assert.match(base, /^http:\/\/(127\.0\.0\.1|localhost):\d+$/);
const paths = [
  "/",
  "/services/lumieres-de-noel-commercial",
  "/en/christmas-light-installation",
  "/soumission?service=commercial",
  "/services/lumieres-de-noel-residentiel",
  "/secteur/blainville",
];
(async () => {
  const b = await chromium.launch();
  try {
    for (const width of [390, 320, 1440]) {
      const p = await b.newPage({
        viewport: { width, height: width === 1440 ? 900 : 844 },
        isMobile: width < 500,
        hasTouch: width < 500,
      });
      let payload = null;
      await p.route("**/*", (r) => {
        const u = r.request().url();
        if (u === base + "/api/lead") {
          payload = r.request().postDataJSON();
          return r.fulfill({ json: { ok: true } });
        }
        return u.startsWith(base + "/") &&
          !u.includes("/api/") &&
          r.request().method() === "GET"
          ? r.continue()
          : r.abort();
      });
      p.on("pageerror", (e) => {
        throw e;
      });
      for (const [i, path] of paths.entries()) {
        await p.goto(base + path, { timeout: 60000 });
        await p.locator("h1").waitFor();

        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
        if (i === 1) {
          assert(
            !/ma maison|1 000/.test(
              await p.locator(".hero-section").innerText(),
            ),
          );
          if (width < 500) {
            await p.locator(".hero-film").waitFor();
            assert.equal(
              await p.locator(".hero-video").getAttribute("src"),
              null,
            );
            await p.locator(".hero-film").click({ timeout: 4000 });
            await p.waitForSelector(".hero-video.est-active", {
              timeout: 5000,
            });
            await p.locator(".hero-film").click();
          } else
            await p.locator(".hero-video[src]").waitFor({ state: "attached" });
        }
        if (i === 2 || i === 4)
          assert.equal(await p.locator("link[hreflang]").count(), 3);
        if ((i === 2 || i === 3) && width !== 320) {
          payload = null;
          const form = p.locator("form").first();
          await form.locator("#qf-nom").fill("Test");
          await form.locator("#qf-tel").fill("5145550123");
          await form.locator("#qf-adresse").fill("123 rue Exemple, Laval");
          if (width < 500)
            await form.locator(".formulaire__continuer button").click();
          await form.locator("button[type=submit]").click();
          await form.locator("[role=alert]").waitFor();
          assert.equal(payload, null);
          await form.locator("#qf-consent").check();
          await form.locator("button[type=submit]").click();
          await p.waitForURL("**/merci?*", {
            timeout: 30000,
            waitUntil: "domcontentloaded",
          });
          assert.match(payload.service, i === 2 ? /résidentiel/ : /commercial/);
          if (i === 2)
            assert.match(await p.locator("h1").innerText(), /Thank you/i);
          console.log(width, payload.service, "OK");
        }
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
