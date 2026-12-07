import { test, expect } from "@playwright/test";
import { mockRadio, collectPageErrors } from "./helpers.mjs";

test("la route #miaou rend la rediffusion de la Miaou Session #01, le player reste intact", async ({ page }) => {
  const errors = collectPageErrors(page);
  await mockRadio(page);
  // Le lecteur Bandcamp n'est pas chargé pendant les tests : seule son adresse compte.
  await page.route("https://bandcamp.com/**", (route) => route.fulfill({ status: 200, body: "" }));
  await page.goto("/#miaou");

  await expect(page).toHaveTitle(/Miaou Sessions/);
  await expect(page.locator(".page-title")).toHaveText("Miaou Sessions");
  await expect(page.locator(".main-nav a[data-route='miaou']")).toHaveClass(/is-active/);
  await expect(page.locator("#playButton")).toBeVisible();
  await expect(page.locator(".miaou-artist")).toHaveCount(5);
  await expect(page.locator(".miaou-player__frame")).toHaveAttribute("src", /EmbeddedPlayer\/album=1640524167\//);
  await expect(page.locator(".carousel__slide")).toHaveCount(24);
  await expect(page.locator(".carousel__slide video")).toHaveCount(3);
  await expect(page.locator("[data-carousel-count]")).toHaveText("1 / 24");
  await page.click("[data-carousel-step='1']");
  await expect(page.locator("[data-carousel-count]")).toHaveText("2 / 24");
  await page.click("[data-carousel-step='-1']");
  await page.click("[data-carousel-step='-1']");
  await expect(page.locator("[data-carousel-count]")).toHaveText("24 / 24");
  expect(errors.filter((e) => e.startsWith("pageerror"))).toEqual([]);
});
