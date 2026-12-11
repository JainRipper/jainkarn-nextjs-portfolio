import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders the core portfolio sections and project link", async ({
  page,
  isMobile,
}) => {
  await expect(page.getByRole("link", { name: "Back to top" })).toHaveText(
    "JK.JainKarn",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: /Hi, I’m Jainkarn/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Personal Projects" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Work Experience" }),
  ).toBeVisible();
  await expect(page.locator("#experience > article")).toHaveCount(3);
  await expect(page.locator("#experience > article img")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { name: "Now Digital" }),
  ).toBeVisible();
  await expect(
    page.getByText("(ending 16 December 2026)", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page
      .locator(".project-card")
      .filter({ hasText: "MyTasker" })
      .getByRole("link", { name: /Live website/ }),
  ).toHaveAttribute("href", "https://mytasker.bid/login");
  await expect(page.locator(".project-card")).toHaveCount(isMobile ? 3 : 5);
});

test("serves the JK favicon", async ({ request }) => {
  const response = await request.get("/favicon.svg");

  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain("<title>JK</title>");
});

test("reveals earlier projects two rows at a time", async ({
  page,
  isMobile,
}) => {
  const grid = page.locator("#earlier-project-grid");
  const cardsPerBatch = isMobile ? 2 : 4;

  await expect(grid.locator(".project-card")).toHaveCount(cardsPerBatch);
  await expect(page.locator(".archive-project-status")).toContainText(
    `Showing ${cardsPerBatch} of 10`,
  );

  await page.getByRole("button", { name: "Show more projects" }).click();
  await expect(grid.locator(".project-card")).toHaveCount(
    Math.min(cardsPerBatch * 2, 10),
  );

  const showMore = page.getByRole("button", { name: "Show more projects" });
  while (await showMore.isVisible()) {
    await showMore.click();
  }

  await expect(grid.locator(".project-card")).toHaveCount(10);
  await page.getByRole("button", { name: "Show less projects" }).click();
  await expect(grid.locator(".project-card")).toHaveCount(cardsPerBatch);
});

test("tracks a subtle pointer and project-card spotlight", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Pointer spotlight is intentionally disabled on touch");

  const spotlight = page.locator(".pointer-spotlight");
  const card = page.locator(".project-card").first();
  await card.scrollIntoViewIfNeeded();
  const cardBox = await card.boundingBox();
  expect(cardBox).not.toBeNull();

  await page.mouse.move(
    cardBox!.x + cardBox!.width / 2,
    cardBox!.y + cardBox!.height / 2,
  );

  await expect(spotlight).toHaveClass(/is-visible/);
  await expect(card).toHaveClass(/is-pointer-active/);
  await expect
    .poll(() =>
      card.evaluate((element) =>
        element.style.getPropertyValue("--card-pointer-x"),
      ),
    )
    .not.toBe("");
});

test("keeps the navigation surface consistent under the pointer spotlight", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Pointer spotlight is intentionally disabled on touch");

  const header = page.locator("header.site-header");
  const themeButton = page
    .getByRole("button", { name: "Switch to light theme" })
    .first();
  const buttonBox = await themeButton.boundingBox();
  expect(buttonBox).not.toBeNull();

  const backgroundBefore = await header.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  await page.mouse.move(
    buttonBox!.x + buttonBox!.width / 2,
    buttonBox!.y + buttonBox!.height / 2,
  );
  const backgroundAfter = await header.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  expect(backgroundBefore).not.toBe("rgba(0, 0, 0, 0)");
  expect(backgroundAfter).toBe(backgroundBefore);
});

test("disables pointer spotlights for reduced motion", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Touch devices do not enable pointer spotlights");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();

  const card = page.locator(".project-card").first();
  await card.scrollIntoViewIfNeeded();
  const cardBox = await card.boundingBox();
  expect(cardBox).not.toBeNull();
  await page.mouse.move(cardBox!.x + 20, cardBox!.y + 20);

  await expect(page.locator(".pointer-spotlight")).not.toHaveClass(
    /is-visible/,
  );
  await expect(card).not.toHaveClass(/is-pointer-active/);
});

test("links company logos and names to their official websites", async ({
  page,
}) => {
  const companyUrls = [
    "https://ocean.software/",
    "https://amadeus.com/en",
    "https://nowdigital.com.au/",
    "https://www.alloc8.io/",
    "https://www.telstra.com.au/",
    "https://www.vic.gov.au/department-premier-and-cabinet",
    "https://en.forth.co.th/",
    "https://www.dtac.co.th/en/home.html",
    "https://www.debuz.com/",
  ];

  for (const companyUrl of companyUrls) {
    const links = page.locator(`#experience a[href="${companyUrl}"]`);
    await expect(links).toHaveCount(2);
    await expect(links.first()).toHaveAttribute("target", "_blank");
  }
});

test("labels technologies consistently across work experience", async ({
  page,
}) => {
  await expect(
    page.getByText("Key contributions", { exact: true }),
  ).toHaveCount(0);
  await expect(page.getByText("Technologies", { exact: true })).toHaveCount(10);

  const earlierExperience = page.locator("#experience .earlier-experience");
  await earlierExperience.locator("summary").click();
  const alloc8Tag = earlierExperience
    .locator(".experience-item")
    .filter({ hasText: "Alloc8" })
    .locator(".skill-tag")
    .first();
  await expect(alloc8Tag).toHaveCSS("color", "rgb(250, 250, 250)");
  await expect(page.locator("#experience .project-name")).toHaveCount(10);
});

test("shows link hints and removes the About section", async ({ page }) => {
  await expect(page.locator("#about")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "About" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "title",
    "Download CV",
  );
  await expect(
    page.getByRole("link", { name: "Visit Ocean Software website" }),
  ).toHaveAttribute("title", "Visit Ocean Software website");
});

test("uses the accent name and About copy in the hero", async ({ page }) => {
  await expect(page.locator(".hero-name")).toHaveText("Jainkarn");
  await expect(page.locator(".hero-name")).toHaveCSS(
    "color",
    "rgb(134, 239, 172)",
  );
  await page.locator(".hero-summary > summary").click();
  await expect(
    page.getByText("I’m a Melbourne-based software engineer", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByText("Most recently at Ocean Software", { exact: false }),
  ).toHaveCount(0);
  await expect(page.getByText("Tech stack:", { exact: false })).toHaveCount(0);
});

test("shows university logos and the Monash academic project", async ({
  page,
}) => {
  const universityLogos = page.locator("#education .education-logo img");

  await expect(universityLogos).toHaveCount(2);
  await expect(universityLogos.nth(0)).toHaveAttribute("src", /monash\.png/);
  await expect(universityLogos.nth(1)).toHaveAttribute("src", /mahidol\.png/);

  for (const logo of await universityLogos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        logo.evaluate(
          (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }

  await expect(
    page.getByText("Academic Project:", { exact: false }),
  ).toContainText("Trip Planner");
});

test("serves archived personal projects as live websites", async ({
  request,
}) => {
  const liveProjects = [
    "pig-game",
    "typing-speed",
    "weather-forecast",
    "jedsada-travel",
    "front-end-responsive",
    "agent-management",
    "controlling-robot",
    "vending-machine",
    "jainkarn-site",
  ];

  for (const project of liveProjects) {
    const response = await request.get(
      `/legacy-projects/${project}/index.html`,
    );
    expect(response.ok()).toBe(true);
  }
});

test("links archived projects to their GitHub repositories", async ({
  page,
}) => {
  const repositories = [
    "https://github.com/JainRipper/agent_management",
    "https://github.com/JainRipper/bootstrap-jedsada-travel",
    "https://github.com/JainRipper/angularjs-weather-forecast",
    "https://github.com/JainRipper/js-typing-speed",
    "https://github.com/JainRipper/js-pig-game",
    "https://github.com/JainRipper/controlling-robot",
    "https://github.com/JainRipper/jainkarn-site",
  ];

  const showMore = page.getByRole("button", { name: "Show more projects" });
  while (await showMore.isVisible()) {
    await showMore.click();
  }

  for (const repository of repositories) {
    await expect(page.locator(`#projects a[href="${repository}"]`)).toHaveCount(
      1,
    );
  }
});

test("switches theme and persists it after reload", async ({ page }) => {
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page
    .getByRole("button", { name: "Switch to light theme" })
    .first()
    .click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
});

test("navigation links target sections", async ({ page, isMobile }) => {
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "#projects",
  );
  await page.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test("mobile navigation opens and layout has no horizontal overflow", async ({
  page,
  isMobile,
}) => {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(
      page.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeVisible();
  }
});

test("resume download points to the supplied PDF", async ({ page }) => {
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "href",
    "/resume.pdf",
  );
});

test("keeps the header visible after anchor navigation", async ({
  page,
  isMobile,
}) => {
  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
  }
  await page.getByRole("link", { name: "Projects" }).click();
  const header = page.locator("header.site-header");
  await expect(header).toBeInViewport();
  const top = await header.evaluate(
    (element) => element.getBoundingClientRect().top,
  );
  expect(top).toBeGreaterThanOrEqual(-1);
  expect(top).toBeLessThanOrEqual(20);
});

test("shows the revised expandable content and MyTasker artwork", async ({
  page,
  isMobile,
}) => {
  const hero = page.locator(".hero");
  await expect(
    hero.getByText("Open to new opportunities", { exact: true }),
  ).toHaveCount(0);
  await expect(
    hero.getByText("Melbourne, Australia", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByText("Frontend Software Engineer with 8+ years", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: /MyTasker brand artwork/ }),
  ).toHaveAttribute("src", /mytasker-brand\.png/);
  if (!isMobile) {
    const cardHeight = await page
      .locator(".project-card")
      .first()
      .evaluate((element) => element.getBoundingClientRect().height);
    expect(cardHeight).toBeLessThan(360);
  }
  await expect(
    page.getByText("Independently developed from concept", { exact: false }),
  ).not.toBeVisible();
  const featuredCard = page.locator(".project-card").first();
  const imagePositionInCard = () =>
    featuredCard.evaluate((card) => {
      const image = card.querySelector(".project-image-wrap");
      if (!image) throw new Error("Project image was not found");
      return (
        image.getBoundingClientRect().top - card.getBoundingClientRect().top
      );
    });
  const imageTopBefore = await imagePositionInCard();
  await featuredCard
    .locator(".project-description")
    .getByText("Read more")
    .click();
  const imageTopAfter = await imagePositionInCard();
  expect(Math.abs(imageTopAfter - imageTopBefore)).toBeLessThanOrEqual(1);
  await expect(
    page.getByText("Independently developed from concept", { exact: false }),
  ).toBeVisible();

  const earlierExperience = page.locator("#experience .earlier-experience");
  await earlierExperience.locator("summary").click();
  const dtacExperience = earlierExperience
    .locator(".experience-item")
    .filter({ hasText: "Total Access Communication (DTAC)" });
  await expect(dtacExperience.locator("img")).toHaveAttribute(
    "src",
    /dtac\.png/,
  );
});
