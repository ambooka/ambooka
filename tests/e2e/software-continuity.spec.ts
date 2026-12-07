import { test, expect } from "@playwright/test";

test("software background is accessible without duplicating homepage sections", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("link", { name: "Explore software projects" });
  await expect(links).toHaveCount(1);
  await links.click();
  await expect(page.getByRole("button", { name: "Software engineering", exact: true })).toHaveAttribute("aria-pressed", "true");
  const grid = page.getByTestId("project-list");
  await expect(grid.getByRole("heading", { name: "M-Pesa Payment Integration Library", exact: true })).toBeVisible();
  await expect(grid.getByRole("heading", { name: "Computer Vision Surveillance System", exact: true })).toBeVisible();
  await expect(grid.getByRole("heading", { name: "Company IT Infrastructure Rollout", exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "All work", exact: true }).click();
  await expect(grid.getByRole("heading", { name: "Company IT Infrastructure Rollout", exact: true })).toHaveCount(1);
  await expect(grid.getByRole("heading", { name: "M-Pesa Payment Integration Library", exact: true })).toHaveCount(1);
});

test("selected software case studies remain reachable", async ({ page }) => {
  for (const slug of ["mpesa-payment-integration-library", "computer-vision-surveillance-system", "ambooka-dev-portfolio-platform"]) {
    const response = await page.goto("/case-studies/" + slug);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("main")).toBeVisible();
  }
});
