import { expect, test } from "@playwright/test";

test.describe("Portfolio E2E", () => {
  test("renders hero, projects, experience tracks, workflow, and contact with zero errors or overflow", async ({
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

    const bootSkip = page.getByTestId("cli-boot-skip");
    await expect(bootSkip).toBeVisible();
    await bootSkip.click();

    // 1. Hero identity & Canvas2D schematic mount + resize resilience
    await expect(
      page.getByRole("heading", {
        name: /Building web platforms, design systems/i,
      }),
    ).toBeVisible();
    await expect(page.getByTestId("hero-typewriter-line")).toBeVisible();
    await expect(
      page.getByText("Frontend Team Lead @Docthub | AI-native developer"),
    ).toBeVisible();

    const canvas = page.getByTestId("hero-schematic-canvas");
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(200);
    expect(box!.height).toBeGreaterThan(200);

    // Pointer hover + node tab switch updates readout
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.getByRole("tab", { name: "Design Systems" }).click();
    await expect(page.getByTestId("hero-node-readout")).toContainText(
      "95% AI-migrated",
    );

    // Tab traversal across interactive controls
    await page.keyboard.press("Tab");
    const focusedTag = await page.evaluate(
      () => document.activeElement?.tagName ?? "",
    );
    expect(["BUTTON", "A", "INPUT"]).toContain(focusedTag);

    // Check zero horizontal overflow at initial viewport
    const initialOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(initialOverflow).toBe(false);

    // Resize to 320px narrow mobile and check canvas + overflow resilience
    const currentSize = page.viewportSize();
    await page.setViewportSize({ width: 320, height: 700 });
    const narrowBox = await canvas.boundingBox();
    expect(narrowBox).not.toBeNull();
    expect(narrowBox!.width).toBeGreaterThan(200);
    expect(narrowBox!.width).toBeLessThanOrEqual(320);

    const narrowOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(narrowOverflow).toBe(false);

    if (currentSize) {
      await page.setViewportSize(currentSize);
    }

    // 2. Featured Projects filter, search, and detail drawer flow
    await expect(page.getByTestId("project-count")).toHaveText("8 of 8 shown");
    await page.getByTestId("filter-pill-Personal Products").click();
    await expect(page.getByTestId("project-count")).toHaveText("4 of 8 shown");
    await expect(
      page.getByTestId("featured-project-codebase-crypt"),
    ).toBeVisible();
    await expect(
      page.getByTestId("featured-project-validateitnow"),
    ).toBeVisible();
    await expect(
      page.getByTestId("featured-project-getkavoo"),
    ).toBeVisible();
    await expect(
      page.getByTestId("featured-project-relentless"),
    ).toBeVisible();

    await page.getByTestId("filter-pill-All").click();
    await page.getByTestId("project-search-input").fill("Base UI");
    await expect(
      page.getByTestId(
        "featured-project-docthub-design-system-base-ui-migration",
      ),
    ).toBeVisible();

    // Open drawer via keyboard Space and close via Escape with focus restoration
    const inspectButton = page.getByTestId(
      "inspect-project-docthub-design-system-base-ui-migration",
    );
    await inspectButton.focus();
    await page.keyboard.press("Space");

    const drawer = page.getByTestId("project-detail-drawer");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("95% AI-automated");

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(inspectButton).toBeFocused();
    await page.getByTestId("project-search-input").fill("");

    // 3. Experience tracks switcher
    await expect(page.getByTestId("experience-entry-docthub")).toBeVisible();
    await expect(page.getByTestId("experience-entry-docthub")).toContainText(
      "5-member frontend team",
    );
    await page.getByTestId("track-tab-Founder & Independent").click();
    await expect(page.getByTestId("experience-entry-getkavoo")).toBeVisible();
    await expect(
      page.getByTestId("experience-entry-validateitnow"),
    ).toBeVisible();
    await expect(page.getByTestId("experience-entry-oneauth")).toBeVisible();

    // 4. Workflow & Beyond Code sections visible
    await expect(
      page.getByTestId("workflow-stage-verification-loop"),
    ).toBeVisible();
    await expect(page.getByTestId("about-section")).toBeVisible();
    await expect(page.getByTestId("about-section")).toContainText("Relentless");

    // 5. Contact validation & fallback submission
    await page.getByTestId("submit-inquiry-button").click();
    await expect(page.getByTestId("error-name")).toBeVisible();
    await expect(page.getByTestId("error-email")).toBeVisible();
    await expect(page.getByTestId("error-message")).toBeVisible();

    await page.getByLabel("Name *").fill("Priya Nair");
    await page.getByLabel("Email *").fill("priya@example.com");
    await page.getByLabel("Company / Team (optional)").fill("Northwind Labs");
    await page
      .getByLabel("Message *")
      .fill("Interested in discussing a frontend architecture engagement.");
    await page.getByTestId("submit-inquiry-button").click();

    await expect(page.getByTestId("contact-confirmation")).toBeVisible();
    await expect(page.getByTestId("contact-confirmation")).toContainText(
      "thedineshk24@gmail.com",
    );
    await expect(page.getByTestId("contact-confirmation")).toContainText(
      "Northwind Labs",
    );

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("honors prefers-reduced-motion: reduce", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByTestId("cli-boot-overlay")).toBeHidden();
    await expect(page.getByTestId("hero-motion-mode")).toHaveText(
      "Static (Reduced Motion)",
    );
  });
});
