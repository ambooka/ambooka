import { test, expect } from "@playwright/test";

test("founder footer has valid navigation and company link", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo", { name: "Site footer" });
  await expect(footer).toBeVisible();
  await expect(footer.getByRole("link", { name: "About", exact: true })).toHaveAttribute("href", "/about");
  await expect(footer.getByRole("link", { name: "SUFRONE.", exact: true })).toHaveAttribute("href", "https://sufrone.com");
  await expect(footer.getByRole("link", { name: "Case studies", exact: true })).toHaveAttribute("href", "/case-studies");
});

test("mobile footer remains readable above fixed navigation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const footer = page.getByRole("contentinfo", { name: "Site footer" });
  const top = footer.getByRole("link", { name: "Back to top" });
  await expect(top).toBeVisible();
  const [linkBox, navBox] = await Promise.all([top.boundingBox(), page.locator(".glass-nav").boundingBox()]);
  expect(linkBox).not.toBeNull();
  expect(navBox).not.toBeNull();
  expect(linkBox!.y + linkBox!.height).toBeLessThanOrEqual(navBox!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
