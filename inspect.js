const pages = context.pages();
const local = pages.find(p => p.url().includes("localhost:3000")) || pages[pages.length - 1];
await local.setViewportSize({ width: 1440, height: 900 });
if (!local.url().includes("localhost:3000/")) {
  await local.goto("http://localhost:3000/", { waitUntil: "load", timeout: 60000 });
}
await local.waitForTimeout(6000);
const errors = await local.evaluate(() => window.__errs || []);
const failed = await local.evaluate(() => performance.getEntriesByType("resource").filter(r => r.responseStatus && r.responseStatus >= 400).map(r => r.name).slice(0, 30));
const loaded = await local.evaluate(() => ({
  imgs: document.images.length,
  brokenImgs: Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src).slice(0, 15),
  cssCount: document.styleSheets.length,
  fontsReady: document.fonts.status,
  bodyBg: getComputedStyle(document.body).backgroundColor
}));
const shot = await local.screenshot({ fullPage: false });
return { url: local.url(), failed, loaded, shotPath: shot.path };
