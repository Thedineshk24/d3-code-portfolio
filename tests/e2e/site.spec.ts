import { expect, type Page, test } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}

test.describe("homepage (dinesh.md)", () => {
  test("renders the cover and HUD without errors", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Dinesh Katariya" })).toBeVisible();
    await expect(page.getByRole("button", { name: "chapters" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Play the day" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("chapters sheet jumps to selected work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "chapters" }).click();
    const sheet = page.getByRole("navigation", { name: "Chapters" });
    const row = sheet.getByRole("link", { name: /selected work/ });
    await expect(row).toBeVisible();
    await row.click();
    await expect(page.getByRole("region", { name: "3. selected work" })).toBeInViewport();
    await expect(page.getByText("Nine things I’m proud of.")).toBeVisible();
  });

  test("contact form validates, then hands off to email", async ({ page }) => {
    // Never reach a real mail provider from tests.
    await page.route("**/api/contact", (route) =>
      route.fulfill({
        json: {
          ok: true,
          mode: "fallback",
          fallbackEmail: "thedineshk24@gmail.com",
          inquiry: { name: "Test Visitor", email: "visitor@example.test", message: "Testing the contact form." },
        },
      }),
    );
    await page.goto("/#contact");
    const form = page.locator("form.pf-form");
    await form.getByRole("button", { name: "send it" }).click();
    await expect(form.getByText("Name must be at least 2 characters.")).toBeVisible();

    await form.getByLabel("your name").fill("Test Visitor");
    await form.getByLabel("email").fill("visitor@example.test");
    await form.getByLabel("what are we building?").fill("Testing the contact form.");
    await form.getByRole("button", { name: "send it" }).click();

    const link = page.getByRole("link", { name: "open in my email app" });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /^mailto:thedineshk24@gmail\.com\?subject=/);
  });
});

test.describe("long-form pages", () => {
  test("optimist.md loads", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/optimism");
    await expect(page.getByRole("heading", { level: 1, name: "optimist.md" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("the opening still has a real height", async ({ page }) => {
    await page.goto("/optimism");
    await page.getByRole("button", { name: "chapters" }).click();
    const sheet = page.getByRole("navigation", { name: "Chapters" });
    await sheet.getByRole("link", { name: /why this file exists/ }).click();
    const photo = page.getByRole("img", { name: /boulder/ });
    await expect(photo).toBeVisible();
    const box = await photo.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThan(0);
  });

});

test.describe("navigation between pages", () => {
  test("the HUD switcher moves between both pages and lands at the top", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    const pages = page.getByRole("navigation", { name: "Pages" });
    await expect(pages.getByRole("link", { name: /dinesh\.md/ })).toHaveAttribute("aria-current", "page");

    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight / 2, behavior: "instant" }));
    await pages.getByRole("link", { name: "optimist.md" }).click();
    await expect(page).toHaveURL(/\/optimism$/);
    await expect(page.getByRole("heading", { level: 1, name: "optimist.md" })).toBeVisible();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await pages.getByRole("link", { name: "dinesh.md" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Dinesh Katariya" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("the chapters sheet lists every page", async ({ page }) => {
    await page.goto("/optimism");
    await page.getByRole("button", { name: "chapters" }).click();
    const sheet = page.getByRole("navigation", { name: "Chapters" });
    await expect(sheet.getByRole("link", { name: /optimist\.md/ })).toHaveAttribute("aria-current", "page");
    await sheet.getByRole("link", { name: /dinesh\.md/ }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("the removed /manifesto route redirects to optimist.md", async ({ page }) => {
    await page.goto("/manifesto");
    await expect(page).toHaveURL(/\/optimism$/);
  });
});
