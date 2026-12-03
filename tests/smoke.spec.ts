import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/puppies",
  "/puppies/maltipoo-max-male",
  "/puppies/poodle-teddy-male",
  "/happy-families",
  "/how-it-works",
  "/faq",
  "/contact",
  "/gone-home",
  "/admin/enquiries",
  "/sitemap.xml",
  "/robots.txt",
];

test.describe("routes", () => {
  for (const path of ROUTES) {
    test(`${path} responds 200`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
    });
  }

  test("unknown puppy is a real 404", async ({ page }) => {
    const res = await page.goto("/puppies/not-a-real-puppy");
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This page has wandered off")).toBeVisible();
  });

  test("unknown page is a 404", async ({ request }) => {
    const res = await request.get("/definitely-missing");
    expect(res.status()).toBe(404);
  });

  test("admin page is not indexable", async ({ page }) => {
    await page.goto("/admin/enquiries");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
});

test.describe("puppy filters", () => {
  test("chips update the URL and survive a reload", async ({ page }) => {
    await page.goto("/puppies");
    const status = page.getByRole("status").filter({ hasText: /looking for a home|match/ });
    await expect(status).toContainText("15 puppies");

    await page.getByRole("button", { name: "Korean Teacup" }).click();
    await expect(page).toHaveURL(/origin=korean-teacup/);
    await page.getByRole("button", { name: "Girls" }).click();
    await expect(page).toHaveURL(/sex=girl/);
    await expect(status).toContainText("4 puppies");
    await expect(page.getByRole("button", { name: "Girls" })).toHaveAttribute("aria-pressed", "true");

    await page.reload();
    await expect(page.getByRole("button", { name: "Girls" })).toHaveAttribute("aria-pressed", "true");
    await expect(status).toContainText("4 puppies");

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(page).toHaveURL(/\/puppies$/);
  });
});

test.describe("forms", () => {
  test("puppy enquiry shows inline validation errors", async ({ page }) => {
    await page.goto("/puppies/copper-male");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#enq-name-err")).toHaveText("Please tell us your name.");
    await expect(page.locator("#enq-phone-err")).toHaveText("Please add a phone or WhatsApp number.");

    await page.fill("#enq-phone", "12");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#enq-phone-err")).toContainText("include the country code");
  });

  test("contact letter shows validation errors when empty", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Post my letter" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText("Please tell us your name.");
  });
});

test.describe("mascot", () => {
  test("Teddy leaves paw prints while walking down the home page", async ({ page, isMobile }) => {
    test.skip(isMobile, "On phones Teddy sits in the corner and does not walk.");
    await page.goto("/");
    await page.waitForSelector(".tp-prints", { state: "attached" });
    // Count every print stamped during the scroll (they fade and remove themselves).
    await page.evaluate(() => {
      const w = window as unknown as { __prints: number };
      w.__prints = 0;
      new MutationObserver((m) => m.forEach((r) => (w.__prints += r.addedNodes.length))).observe(
        document.querySelector(".tp-prints")!,
        { childList: true },
      );
    });
    for (let i = 0; i < 60; i++) {
      await page.mouse.wheel(0, 80);
      await page.waitForTimeout(50);
    }
    await expect
      .poll(() => page.evaluate(() => (window as unknown as { __prints: number }).__prints), { timeout: 10_000 })
      .toBeGreaterThan(0);
  });
});
