// The Privacy policy (/privacy), layout B: head, the short version, the
// contents held still beside the sections from 860px and folded on phones,
// anchors landing under the navigation, the current-section mark, the still
// version, and the copy against src/content/privacy.tsx. Phone and desktop.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const source = readFileSync(new URL("../src/content/privacy.tsx", import.meta.url), "utf8");
const sections = [...source.matchAll(/id: "([^"]+)",\s*title: "([^"]+)"/g)].map((m) => ({ id: m[1], title: m[2] }));
const isPhone = (testInfo) => testInfo.project.name === "phone";

test("the source has the 15 sections, in order", () => {
  expect(sections.map((s) => s.id)).toEqual([
    "who-we-are",
    "booking-a-call",
    "while-you-browse",
    "cookies-and-analytics",
    "how-we-use-it",
    "legal-basis",
    "who-handles-it",
    "where-its-stored",
    "how-long-we-keep-it",
    "your-rights",
    "requests-and-complaints",
    "keeping-it-safe",
    "whatsapp-and-links",
    "age",
    "changes",
  ]);
});

test("head: title, description, eyebrow, H1, lead, last updated", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page).toHaveTitle("Privacy policy | CareerHaki");
  await expect(page.locator("meta[name='description']")).toHaveAttribute(
    "content",
    "What CareerHaki collects when you visit the site or book a discovery call, why, who handles it, how long we keep it and how to see or delete it.",
  );
  const head = page.locator("main header");
  await expect(head.locator("p").first()).toHaveText("Legal");
  await expect(page.locator("h1")).toHaveText("Privacy policy");
  await expect(head).toContainText("This page lists what the site collects when you visit or book a discovery call");
  await expect(head.locator("time")).toHaveAttribute("datetime", "2026-11-26");
  await expect(head).toContainText("Last updated: 26 November 2026");
});

test("the short version: a surface panel with four points", async ({ page }) => {
  await page.goto("/privacy");
  const panel = page.getByRole("region", { name: "The short version" });
  await expect(panel.locator("li")).toHaveCount(4);
  await expect(panel.getByRole("link", { name: "nithish@careerhaki.com" })).toHaveAttribute(
    "href",
    "mailto:nithish@careerhaki.com",
  );
  const s = await panel.evaluate((el) => ({
    bg: getComputedStyle(el).backgroundColor,
    radius: getComputedStyle(el).borderTopLeftRadius,
  }));
  expect(s).toEqual({ bg: "rgb(242, 234, 223)", radius: "18px" });
});

test("sections: every heading and anchor, in order; no placeholders or price words", async ({ page }) => {
  await page.goto("/privacy");
  const headings = page.locator("main section[id] > h2");
  await expect(headings).toHaveText(sections.map((s) => s.title.replace(/'/g, "’")));
  expect(await page.locator("main section[id]").evaluateAll((els) => els.map((el) => el.id))).toEqual(
    sections.map((s) => s.id),
  );
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/\[(Lawyer|CONFIRM|ASSUMED)/i);
  expect(text).not.toMatch(/\$|price|fee|guarantee/i);
  // The facts the text commits to.
  for (const fact of ["24 months", "14 months", "within 30 days", "16 or older", "We don’t record or transcribe"]) {
    expect(text).toContain(fact);
  }
});

test("contents: held still on the left from 860px, folded on phones", async ({ page }, testInfo) => {
  await page.goto("/privacy");
  const side = page.getByRole("navigation", { name: "On this page" });
  if (isPhone(testInfo)) {
    await expect(side.locator("a").first()).toBeHidden();
    const fold = page.locator("main details");
    await expect(fold.locator("summary")).toHaveText("On this page");
    await fold.locator("summary").click();
    await expect(fold.getByRole("link")).toHaveText(sections.map((s) => s.title.replace(/'/g, "’")));
    const heights = await fold.getByRole("link").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  } else {
    await expect(page.locator("main details")).toBeHidden();
    await expect(side).toHaveCount(1);
    await expect(side.getByRole("link")).toHaveText(sections.map((s) => s.title.replace(/'/g, "’")));
    // Sticky: still beside the text far down the page, and never taller than the screen.
    await page.locator("#your-rights").scrollIntoViewIfNeeded();
    const box = await side.boundingBox();
    const vh = page.viewportSize().height;
    expect(box.y).toBeGreaterThan(0);
    expect(box.y + box.height).toBeLessThanOrEqual(vh);
    // 5fr / 7fr: the text column starts right of the list.
    const textX = (await page.locator("#who-we-are").boundingBox()).x;
    expect(textX).toBeGreaterThan(box.x + box.width);
  }
});

test("a contents link lands its section under the navigation", async ({ page }, testInfo) => {
  await page.goto("/privacy");
  if (isPhone(testInfo)) await page.locator("main details summary").click();
  const link = isPhone(testInfo)
    ? page.locator("main details").getByRole("link", { name: "Cookies and analytics" })
    : page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Cookies and analytics" });
  await link.click();
  await expect(page).toHaveURL(/#cookies-and-analytics$/);
  await expect
    .poll(async () => {
      const top = await page.locator("#cookies-and-analytics").evaluate((el) => el.getBoundingClientRect().top);
      const head = await page.locator("body > header").evaluate((el) => el.getBoundingClientRect().bottom);
      return top >= head - 1 && top < head + 80;
    })
    .toBe(true);
});

test("/privacy#cookies-and-analytics opens at that section (the banner's link)", async ({ page }) => {
  await page.goto("/privacy#cookies-and-analytics");
  await expect(page.locator("#cookies-and-analytics h2")).toBeInViewport();
});

test("still version (reduce motion): hairlines and headings in place, no current-section mark", async ({ page }, testInfo) => {
  test.skip(isPhone(testInfo), "the mark is desktop only");
  await page.goto("/privacy");
  await page.locator("#your-rights").scrollIntoViewIfNeeded();
  const links = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
  const colours = await links.evaluateAll((els) => [...new Set(els.map((el) => getComputedStyle(el).color))]);
  expect(colours).toEqual(["rgb(92, 88, 82)"]);
  const anims = await page
    .locator("main section[id] > h2")
    .evaluateAll((els) => [...new Set(els.map((el) => getComputedStyle(el).animationName))]);
  expect(anims).toEqual(["none"]);
});

test.describe("motion (no reduce motion)", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the section being read is marked in ink with an accent rule; one at a time", async ({ page }, testInfo) => {
    test.skip(isPhone(testInfo), "the mark is desktop only");
    await page.goto("/privacy");
    const links = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
    const marked = () =>
      links.evaluateAll((els) =>
        els.filter((el) => getComputedStyle(el).color === "rgb(38, 38, 38)").map((el) => el.textContent),
      );
    for (const s of [sections[5], sections[9]]) {
      await page.locator(`#${s.id}`).evaluate((el) => {
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4);
      });
      await expect.poll(marked).toEqual([s.title.replace(/'/g, "’")]);
      const rule = await links.nth(sections.indexOf(s)).evaluate((el) => getComputedStyle(el).borderLeftColor);
      expect(rule).toBe("rgb(225, 112, 50)");
    }
  });

  test("each section's hairline draws and its heading settles as it enters", async ({ page }) => {
    await page.goto("/privacy");
    const h2 = page.locator("#your-rights h2");
    const name = await h2.evaluate((el) => getComputedStyle(el).animationName);
    expect(name).toMatch(/legal-settle/);
    await h2.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2));
    await expect.poll(() => h2.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  });
});

test("keyboard: the contents come before the sections' own links", async ({ page }, testInfo) => {
  test.skip(isPhone(testInfo), "desktop contents");
  await page.goto("/privacy");
  const order = await page.evaluate(() => {
    const all = [...document.querySelectorAll("main a[href], main summary")].filter((el) => el.offsetParent !== null);
    return all.map((el) => el.textContent.trim());
  });
  expect(order.indexOf("Who we are")).toBeLessThan(order.indexOf("priv.gc.ca"));
});

test("no sideways scroll on a 360px phone, contents open", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/privacy");
  await page.locator("main details summary").click();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("the footer's Privacy link leads here", async ({ page }) => {
  await page.goto("/");
  await page.locator("body > footer").getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/\/privacy$/);
});
