import { expect, test } from "@playwright/test";

test.describe("D3 Code IDE Features", () => {
  test("supports Quick Jump (Ctrl+K), Portfolio AI Guide, Integrated Terminal, and Sections Explorer", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    const bootSkip = page.getByTestId("cli-boot-skip");
    await expect(bootSkip).toBeVisible();
    await bootSkip.click();
    await expect(page.getByTestId("hero-schematic-canvas")).toBeVisible();

    // 1. Open Quick Jump Palette (keyboard shortcut on desktop, search button on mobile) and switch theme
    if (isMobile) {
      await page.getByTestId("mobile-command-palette-trigger").click();
    } else {
      await page.locator("body").click({ position: { x: 10, y: 10 } });
      await page.keyboard.press("ControlOrMeta+k");
    }
    const palette = page.getByTestId("command-palette");
    await expect(palette).toBeVisible();

    await page.getByTestId("command-palette-input").fill("Dracula");
    await page.getByTestId("palette-item-theme-dracula").click();
    await expect(palette).toBeHidden();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dracula");

    // Reset back to Synthwave '84
    await page.getByTestId("theme-picker-trigger").click();
    await expect(page.getByTestId("theme-picker-menu")).toBeVisible();
    await page.getByTestId("theme-option-synthwave84").click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "synthwave84",
    );

    // 2. Open AI Portfolio Guide panel (single IDE UI, no multi-editor tabs) and ask a grounded question
    await page.getByTestId("toggle-ai-panel").click();
    const aiPanel = page.getByTestId("cursor-ai-panel");
    await expect(aiPanel).toBeVisible();
    await expect(aiPanel).toContainText("D3 AI · Portfolio Guide");

    await page.getByTestId("ai-panel-input").fill("Tell me about Validateitnow");
    await page.getByTestId("ai-panel-submit").click();
    await expect(aiPanel).toContainText("https://validateitnow.xyz");
    await expect(aiPanel).toContainText("Read(src/data/projects.ts#validateitnow)");
    await page.getByTestId("close-ai-panel").click();
    await expect(aiPanel).toBeHidden();

    // 3. Open Portfolio Shell Terminal and execute commands
    await page.getByTestId("toggle-terminal-button").click();
    const terminal = page.getByTestId("ide-terminal");
    await expect(terminal).toBeVisible();
    await page.getByTestId("terminal-input").fill("whoami");
    await page.getByTestId("terminal-input").press("Enter");
    await expect(terminal).toContainText("Dinesh Katariya");

    await page.getByTestId("terminal-input").fill("theme tokyo-night");
    await page.getByTestId("terminal-input").press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "tokyo-night");

    await page.getByTestId("close-terminal").click();
    await expect(terminal).toBeHidden();

    // 4. Inspect Tech Stack (package.json) from Sections Explorer (mobile drawer or desktop sidebar)
    const mobileExplorerBtn = page.getByTestId("mobile-explorer-button");
    if (await mobileExplorerBtn.isVisible()) {
      await mobileExplorerBtn.click();
    }
    await page
      .locator('[data-testid="explorer-file-package-json"]:visible')
      .click();
    const preview = page.getByTestId("virtual-file-preview");
    await expect(preview).toBeVisible();
    await expect(preview).toContainText("dinesh-katariya-portfolio");
    await page.keyboard.press("Escape");
    await expect(preview).toBeHidden();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
  });
});
