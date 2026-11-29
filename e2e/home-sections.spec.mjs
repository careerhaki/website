// The homepage's sections after the logo strip use content-visibility: auto
// (src/app/home-sections.css). While a section is skipped it takes the height
// set there, so those heights must match the real ones, or end-of-page and
// scroll positions move when a section renders. Run with motion and with
// reduce motion, on the phone and on the desktop screen.
import { expect, test } from "@playwright/test";

const lower = "main > #alumni ~ section";
const nextFrame = (page) =>
  page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

for (const reducedMotion of ["reduce", "no-preference"]) {
  test(`lower sections skip rendering off screen, and their set heights match the real ones (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const sections = page.locator(lower);
    await expect(sections).toHaveCount(7);
    const styles = await sections.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).contentVisibility),
    );
    expect(styles).toEqual(Array(7).fill("auto"));

    // The last section is far below the screen at load, so it is skipped.
    // (The section itself is never skipped; its contents are.)
    const skipped = await sections
      .last()
      .evaluate((el) => !el.firstElementChild.checkVisibility({ contentVisibilityAuto: true }));
    expect(skipped, "the call-to-action band is skipped at load").toBe(true);

    // Set height (used while skipped) against the real one, content box.
    const heights = await sections.evaluateAll(async (els) => {
      const set = els.map((el) => parseFloat(getComputedStyle(el).getPropertyValue("--home-section-height")));
      // Draw every section, then read its real content height.
      const style = document.createElement("style");
      style.textContent = "main > section { content-visibility: visible !important; }";
      document.head.append(style);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const real = els.map((el) => {
        const s = getComputedStyle(el);
        return el.getBoundingClientRect().height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
      });
      style.remove();
      return els.map((el, i) => ({ id: el.getAttribute("aria-labelledby"), set: set[i], real: real[i] }));
    });
    // Within one line of body text (17px × 1.6): text can wrap one line
    // differently from machine to machine (the stories section on CI's
    // phone, 28 Nov). More than a line off means the content changed: measure
    // again (src/app/home-sections.css).
    for (const { id, set, real } of heights) {
      expect(Math.abs(set - real), `${id}: set ${set}px, real ${real.toFixed(1)}px`).toBeLessThanOrEqual(28);
    }
  });

  test(`the end of the page doesn't move as sections render (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    // A stored choice keeps the consent banner closed: on phones it opens on
    // the first move and adds room for itself at the end of the page.
    await page.addInitScript(() =>
      localStorage.setItem(
        "careerhaki:consent:v1",
        JSON.stringify({ choice: "rejected", at: new Date().toISOString() }),
      ),
    );
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    // The logo strip adds its belt, or its still wall, on the first move;
    // make that move first, so this checks the lower sections alone.
    await page.evaluate(() => window.scrollTo(0, 1));
    await page.waitForTimeout(300);
    // Jump straight to the end, as the End key does.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await nextFrame(page);
    const atEnd = await page.evaluate(
      () => Math.abs(scrollY + innerHeight - document.documentElement.scrollHeight) < 2,
    );
    expect(atEnd, "still at the very end after the last sections render").toBe(true);
  });
}
