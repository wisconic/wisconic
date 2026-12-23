import { expect, test } from "vite-plus/test";
import { render } from "vitest-browser-react";
import { Footer } from "./Footer";

test("footer links to GitHub and the RSS feed", async () => {
  const screen = await render(<Footer />);

  await expect
    .element(screen.getByRole("link", { name: "GitHub" }))
    .toHaveAttribute("href", "https://github.com/wisconic");
  await expect
    .element(screen.getByRole("link", { name: "RSS" }))
    .toHaveAttribute("href", "/rss.xml");
});
