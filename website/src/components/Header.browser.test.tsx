import { expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { renderWithRouter } from "#/test/render-route";
import { Header } from "./Header";

test("desktop navigation marks the current page", async () => {
  await page.viewport(1280, 720);
  const screen = await renderWithRouter(<Header />, "/about");

  await expect
    .element(
      screen.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "About" }),
    )
    .toHaveAttribute("aria-current", "page");
});

test("the mobile menu opens the primary pages", async () => {
  await page.viewport(390, 844);
  const screen = await renderWithRouter(<Header />);

  await screen.getByRole("button", { name: "Menu" }).click();
  await expect.element(screen.getByRole("dialog", { name: "Menu" })).toBeVisible();
  await expect
    .element(screen.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "About" }))
    .toBeVisible();
});
