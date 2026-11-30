import { chromium } from "playwright-core";

const base = "http://localhost:4173";
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const routes = [
  "/",
  "/about",
  "/services",
  "/facilities",
  "/team",
  "/membership",
  "/offers",
  "/timetable",
  "/gallery",
  "/testimonials",
  "/faq",
  "/contact",
];

const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});
page.on("response", (response) => {
  if (response.status() >= 400) errors.push(`http ${response.status()}: ${response.url()}`);
});

let failures = 0;
const check = (label, condition, detail = "") => {
  if (condition) {
    console.log(`PASS ${label}`);
  } else {
    failures += 1;
    console.log(`FAIL ${label}${detail ? ` — ${detail}` : ""}`);
  }
};

for (const route of routes) {
  await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
  const heading = await page.locator("h1").first().textContent().catch(() => null);
  check(`route ${route} renders a heading`, Boolean(heading && heading.trim()), heading || "no h1");
  const body = await page.locator("body").innerText();
  check(`route ${route} has no placeholder text leak`, !body.includes("undefined") && !body.includes("[object Object]"));
}

await page.goto(`${base}/`, { waitUntil: "networkidle" });
const waLinks = page.locator('a[href^="https://wa.me/"]');
check("home has WhatsApp links", (await waLinks.count()) > 3);
const unlabelledWa = await page.locator('a[href^="https://wa.me/"]:not([aria-label])').count();
check("all WhatsApp links have labels", unlabelledWa === 0, `${unlabelledWa} unlabelled`);
const heroH1 = await page.locator(".hero h1").first().textContent();
check("hero slide headline renders", Boolean(heroH1 && heroH1.trim()), heroH1 || "empty");
await page.waitForTimeout(7200);
const heroH1Later = await page.locator(".hero h1").first().textContent();
check("hero slideshow advances automatically", heroH1Later !== heroH1, `${heroH1} -> ${heroH1Later}`);

const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
await reduced.goto(`${base}/`, { waitUntil: "networkidle" });
const reducedFirst = await reduced.locator(".hero h1").first().textContent();
await reduced.waitForTimeout(7200);
const reducedLater = await reduced.locator(".hero h1").first().textContent();
check("hero respects reduced motion (no autoplay)", reducedFirst === reducedLater, `${reducedFirst} -> ${reducedLater}`);
await reduced.close();

await page.goto(`${base}/gallery`, { waitUntil: "networkidle" });
const photoButton = page.getByRole("button", { name: "Photos", exact: true });
await photoButton.click();
await page.waitForTimeout(400);
const photoTiles = await page.locator(".gallery-tile").count();
check("photo filter shows photos", photoTiles > 0, `${photoTiles} tiles`);
const videoButton = page.getByRole("button", { name: "Videos", exact: true });
await videoButton.click();
await page.waitForTimeout(400);
const emptyText = await page.locator(".gallery-empty").innerText().catch(() => "");
check("video empty state is shown without approved URLs", emptyText.toLowerCase().includes("videos are on their way"), emptyText);
await page.getByRole("button", { name: "All", exact: true }).click();
await page.waitForTimeout(400);
await page.locator(".gallery-tile").first().click();
check("lightbox opens", await page.locator('[role="dialog"]').isVisible());
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
check("lightbox closes on Escape", (await page.locator('[role="dialog"]').count()) === 0);

for (const [label, width, height] of [
  ["mobile", 390, 844],
  ["tablet", 768, 1024],
  ["desktop", 1440, 900],
]) {
  await page.setViewportSize({ width, height });
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`${label}: no horizontal overflow`, overflow <= 1, `${overflow}px`);
  const heroBox = await page.locator(".hero h1").first().boundingBox();
  check(`${label}: hero headline within viewport`, Boolean(heroBox && heroBox.x >= -1 && heroBox.x + heroBox.width <= width + 1));
  const brokenLocal = await page.evaluate(() =>
    [...document.images]
      .filter((img) => img.src.startsWith(location.origin) && img.complete && img.naturalWidth === 0)
      .map((img) => img.src)
  );
  check(`${label}: local images load`, brokenLocal.length === 0, brokenLocal.join(", "));
}

check("no runtime console errors", errors.length === 0, errors.slice(0, 6).join(" | "));

await browser.close();
console.log(failures === 0 ? "\nAll smoke checks passed." : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
