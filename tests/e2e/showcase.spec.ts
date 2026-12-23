import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("publishes accessible, reusable component stories", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Component system" }),
  ).toBeVisible();
  const brandLogo = page.getByRole("img", { name: "Nex UI" });
  await expect(brandLogo).toBeVisible();
  await expect(brandLogo).toHaveAttribute(
    "src",
    "/branding/nex-ui-logo-horizontal-light.svg",
  );
  await expect(page.getByRole("button", { name: "Primary" })).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Workspace name" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Search" })).toBeVisible();
});

test("switches the complete component gallery between themes", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByRole("combobox", { name: "Theme mode" }).selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-nex-theme", "dark");
  await expect(page.getByRole("img", { name: "Nex UI" })).toHaveAttribute(
    "src",
    "/branding/nex-ui-logo-horizontal-dark.svg",
  );
  await expect(
    page.getByRole("heading", { name: "Component system" }),
  ).toBeVisible();

  await page
    .getByRole("combobox", { name: "Theme mode" })
    .selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-nex-theme", "light");
  await expect(page.getByRole("img", { name: "Nex UI" })).toHaveAttribute(
    "src",
    "/branding/nex-ui-logo-horizontal-light.svg",
  );
});

test("meets automated accessibility checks in light and dark themes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  for (const theme of ["light", "dark"]) {
    await page
      .getByRole("combobox", { name: "Theme mode" })
      .selectOption(theme);
    const accessibilityResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(accessibilityResults.violations).toEqual([]);
  }
});

test("matches representative desktop and mobile theme screenshots", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(page).toHaveScreenshot("nex-ui-light-desktop.png", {
    animations: "disabled",
    fullPage: true,
  });

  await page.getByRole("combobox", { name: "Theme mode" }).selectOption("dark");
  await expect(page).toHaveScreenshot("nex-ui-dark-desktop.png", {
    animations: "disabled",
    fullPage: true,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .getByRole("combobox", { name: "Theme mode" })
    .selectOption("light");
  await expect(page).toHaveScreenshot("nex-ui-light-mobile.png", {
    animations: "disabled",
    fullPage: true,
  });

  await page.getByRole("combobox", { name: "Theme mode" }).selectOption("dark");
  await expect(page).toHaveScreenshot("nex-ui-dark-mobile.png", {
    animations: "disabled",
    fullPage: true,
  });
});
