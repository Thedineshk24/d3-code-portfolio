import { expect, test } from "@playwright/test";

test.describe("App shell & theme foundation", () => {
  test("loads dark-first with zero errors and persists theme toggle", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/");

    const bootOverlay = page.getByTestId("cli-boot-overlay");
    await expect(bootOverlay).toBeVisible();
    await expect(bootOverlay).toContainText("consciousness");

    await page.getByTestId("cli-boot-input").fill("whoami");
    await page.getByTestId("cli-boot-input").press("Enter");
    await expect(page.getByTestId("cli-boot-history")).toContainText(
      "Dinesh Katariya",
    );

    await page.getByTestId("cli-boot-skip").click();
    await expect(bootOverlay).toBeHidden();

    await expect(
      page.getByRole("heading", {
        name: /Building web platforms, design systems/i,
      }),
    ).toBeVisible();
    await expect(page.getByText("Dinesh Katariya").first()).toBeVisible();

    const html = page.locator("html");
    await expect(html).toHaveClass(/\bdark\b/);

    const toggle = page.getByTestId("theme-toggle");
    await toggle.click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(html).toHaveAttribute("data-theme", "daylight");

    await page.reload();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(toggle).toHaveAttribute("aria-label", "Switch to dark theme");

    await toggle.click();
    await expect(html).toHaveClass(/\bdark\b/);

    // Switch to another famous IDE theme via the Base UI Theme Picker
    await page.getByTestId("theme-picker-trigger").click();
    await expect(page.getByTestId("theme-picker-menu")).toBeVisible();
    await page.getByTestId("theme-option-tokyo-night").click();
    await expect(html).toHaveAttribute("data-theme", "tokyo-night");
    await expect(html).toHaveClass(/\bdark\b/);

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "tokyo-night");

    // Reset back to Synthwave '84
    await page.getByTestId("theme-picker-trigger").click();
    await expect(page.getByTestId("theme-picker-menu")).toBeVisible();
    await page.getByTestId("theme-option-synthwave84").click();
    await expect(html).toHaveAttribute("data-theme", "synthwave84");

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
