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
    await expect(page.getByRole("button", { name: "copy the note" })).toBeVisible();
  });

  test("a direct #contact link lands on the form", async ({ page }) => {
    await page.goto("/#contact");
    await expect(page.getByRole("button", { name: "send it" })).toBeInViewport();
  });

  test("empty submit focuses the first invalid field", async ({ page }) => {
    await page.goto("/#contact");
    const form = page.locator("form.pf-form");
    await form.getByRole("button", { name: "send it" }).click();
    await expect(form.getByLabel("your name")).toBeFocused();
    await expect(form.getByText("Name must be at least 2 characters.")).toBeVisible();
    await form.getByLabel("your name").fill("Al");
    await expect(form.getByText("Name must be at least 2 characters.")).toHaveCount(0);
  });

  test("a failed send still offers the address to copy", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.abort());
    await page.goto("/#contact");
    const form = page.locator("form.pf-form");
    await form.getByLabel("your name").fill("Test Visitor");
    await form.getByLabel("email").fill("visitor@example.test");
    await form.getByLabel("what are we building?").fill("Testing a dropped request.");
    await form.getByRole("button", { name: "send it" }).click();
    await expect(page.locator(".pf-error-block")).toContainText("thedineshk24@gmail.com");
    await expect(page.getByRole("button", { name: "copy thedineshk24@gmail.com" })).toBeVisible();
  });

  test("keyboard focus stays inside the chapters sheet", async ({ page }) => {
    await page.goto("/");
    const chapters = page.getByRole("button", { name: "chapters" });
    await chapters.click();
    for (let i = 0; i < 16; i++) await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => document.getElementById("op-sheet")?.contains(document.activeElement) ?? false);
    expect(inside).toBe(true);
    await page.keyboard.press("Escape");
    await expect(chapters).toBeFocused();
  });

  test("the project on stage can be clicked", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "chapters" }).click();
    await page.getByRole("navigation", { name: "Chapters" }).getByRole("link", { name: /selected work/ }).click();
    await expect(page.getByText("Nine things I’m proud of.")).toBeVisible();
    await expect.poll(async () =>
      page.evaluate(() => {
        const frame = document.querySelector("#work .op-frame[data-hot]");
        return frame ? getComputedStyle(frame).pointerEvents : "missing";
      }),
    ).toBe("auto");
  });

  test("reduced motion hides auto-scroll and still shows the cover", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Dinesh Katariya" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Play the day" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "chapters" })).toBeVisible();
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

  test("DINESH.md loads in the portfolio chrome", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/manifesto");
    await expect(page.getByRole("heading", { level: 1, name: "DINESH.md" })).toBeVisible();
    await expect(page.getByRole("button", { name: "chapters" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Play the day" })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
