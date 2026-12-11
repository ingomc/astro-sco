import { expect, test } from "@playwright/test";

test("Besuchsinfos stehen nur auf Sportheim vor den Angebotstexten", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#besuch-planen")).toHaveCount(0);
  for (const path of ["/sportheim"]) {
    await page.goto(path);
    const visit = page.locator("#besuch-planen");
    await expect(
      visit.getByRole("link", { name: "Öffnungszeiten & Anfahrt" }),
    ).toHaveCount(0);
    await expect(page.locator('main a[href^="tel:"]')).toHaveCount(0);
    await expect(page.locator('footer a[href^="tel:"]')).toHaveCount(1);
    await expect(
      visit.getByRole("heading", { name: "Öffnungszeiten", exact: true }),
    ).toBeVisible();
    await expect(
      visit.getByRole("heading", { name: "Anschrift & Anfahrt" }),
    ).toBeVisible();
    await expect(visit).toContainText("regulären Sportheimbetrieb");
    const href = await visit
      .getByRole("link", { name: "Route planen" })
      .getAttribute("href");
    const url = new URL(href);
    expect(url.searchParams.get("destination")).toContain("Lützelbucher");
    expect(
      await visit.evaluate((el) =>
        Boolean(
          el.compareDocumentPosition(
            document.querySelector("[data-dart-training-callout]") ||
              document.querySelector("section.prose"),
          ) & Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("Feieranfrage hat eine ausgefüllte E-Mail-Vorlage und steht mobil vor dem Fließtext", async ({
  page,
}) => {
  await page.goto("/sportheim/feiern");
  const link = page.getByRole("link", { name: "Feier per E-Mail anfragen" });
  const href = await link.getAttribute("href");
  const url = new URL(href);
  expect(url.protocol).toBe("mailto:");
  expect(url.searchParams.get("subject")).toContain("Private Feier");
  expect(url.searchParams.get("body")).toContain("Wunschtermin:");
  expect(url.searchParams.get("body")).toContain("Personenzahl:");
  await expect(
    page.locator(
      'main a[href^="tel:"], main a[href^="sms:"], main a[href^="https://wa.me/"]',
    ),
  ).toHaveCount(0);
  await expect(page.getByText(/Die Mobilkontakte/)).toHaveCount(0);
  if (page.viewportSize().width < 1024) {
    expect((await link.boundingBox()).y).toBeLessThan(
      (
        await page
          .getByRole("heading", { name: "Private Feiern im Sportheim" })
          .boundingBox()
      ).y,
    );
  }
});
