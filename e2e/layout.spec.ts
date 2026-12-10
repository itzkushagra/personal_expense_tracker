import { test, expect } from "./fixtures";
import { apiResponse } from "./layout-data";

/**
 * Each app page at phone and tablet sizes with made-up data (see playwright.layout.config.ts).
 * Fails if anything sticks out past the right edge of the screen, and saves a full-page
 * screenshot of every page for a visual check.
 */
const pages = [
  "/dashboard", "/expenses", "/expenses/add", "/income", "/accounts", "/accounts/acc-sbi", "/investments",
  "/people", "/reimbursements", "/rent", "/bills", "/budgets", "/goals", "/reports", "/yearly", "/settings", "/tips",
];

test.beforeEach(async ({ page }) => {
  // Answer every API call with sample data; nothing reaches the real backend.
  await page.route("**/api/**", async (route) => {
    const url = new URL(route.request().url());
    if (route.request().method() !== "GET") return route.fulfill({ json: { data: null } });
    return route.fulfill({ json: apiResponse(url.pathname, url.searchParams) ?? { data: [] } });
  });
  await page.route(/supabase\.co/, (route) => route.fulfill({ json: {} }));
});

for (const path of pages) {
  test(`${path} fits the screen`, async ({ page }, testInfo) => {
    await page.goto(path);
    // Wait for the page's data to arrive (spinners gone).
    await expect(page.locator(".animate-spin").first()).toBeHidden({ timeout: 20_000 }).catch(() => {});
    await page.waitForTimeout(400);

    // Elements whose right edge passes the screen (ignoring hidden ones and deliberate scrollable
    // strips, e.g. a wide table in its own scroll box). <main> scrolls vertically, which makes its
    // horizontal overflow "auto" too, so it doesn't count as a deliberate strip.
    const offenders = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const out: string[] = [];
      const main = document.querySelector("main");
      if (main && main.scrollWidth > main.clientWidth + 1) out.push(`main scrolls sideways: ${main.scrollWidth}px of ${main.clientWidth}px`);
      for (const el of Array.from(document.querySelectorAll("main *, body > div *"))) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || r.right <= w + 1) continue;
        let p: Element | null = el.parentElement;
        let clipped = false;
        while (p && p.tagName !== "MAIN") {
          const s = getComputedStyle(p);
          if (/(auto|scroll|hidden|clip)/.test(s.overflowX) && p.getBoundingClientRect().right <= w + 1) { clipped = true; break; }
          p = p.parentElement;
        }
        if (clipped) continue;
        const label = `${el.tagName.toLowerCase()}.${String((el as HTMLElement).className).split(" ").slice(0, 3).join(".")} "${(el.textContent || "").trim().slice(0, 40)}" right=${Math.round(r.right)}`;
        out.push(label);
      }
      return out.slice(0, 15);
    });

    // The app scrolls inside <main> (the shell is one screen tall); unroll it so the screenshot
    // shows the whole page. Only for the picture: the check above ran on the real layout.
    await page.addStyleTag({ content: ".h-screen{height:auto!important;overflow:visible!important} main{overflow:visible!important;min-width:0!important;max-width:100vw!important}" });
    await page.screenshot({ path: testInfo.outputPath(`${path.slice(1).replace(/\//g, "_")}.png`), fullPage: true });
    expect(offenders, `elements wider than the ${testInfo.project.name} screen`).toEqual([]);
  });
}
