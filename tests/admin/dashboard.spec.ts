import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.route(/^https:\/\/fonts\./, (route) => route.abort());
});

test("story blocks, formatting, preview, draft and publication", async ({ page }) => {
    await page.goto("/admin/stories/new");
    const button = (name: string) => page.getByRole("button", { name, exact: true });
    await button("Publish").click();
    await expect(page.getByRole("alert")).toContainText("Title");
    await page.locator("#title").fill("First workshop");
    await page.locator("#excerpt").fill("How it all began.");
    await page.locator("#founder").fill("Mina");
    await page.locator(".tiptap p").first().click();
    await page.keyboard.type("Our first paragraph");
    await page.keyboard.press("Shift+Home");
    await button("Bold").click();
    await expect(page.locator(".tiptap strong")).toHaveText("Our first paragraph");
    const file = page.locator("input[type=file]");
    await file.setInputFiles("public/images/favour.png");
    await expect(page.locator(".cover img")).toBeVisible();
    await button("+ Image").click();
    await file.setInputFiles("public/images/ada.png");
    await expect(page.locator(".tiptap img")).toBeVisible();
    for (const block of ["Heading", "Quote", "Columns", "Highlight box", "Divider line", "Paragraph"]) {
        await button("+ " + block).click();
    }
    await expect(page.locator(".blockStart")).toHaveCount(8);
    await button("Preview").click();
    await expect(page.locator("dialog strong")).toHaveText("Our first paragraph");
    await button("Close").click();
    await button("Save draft").click();
    await expect(page.locator("h1")).toHaveText("Edit story");
    await expect(page.locator(".blockStart")).toHaveCount(8);
    await button("Publish").click();
    await expect(page.locator(".badge")).toHaveText("Published");
    await page.setViewportSize({ width: 390, height: 844 });
    await button("Move down").first().click();
    await expect(page.locator(".blockStart").first()).toContainText("Image");
    await button("Remove block").first().click();
    await expect(page.locator(".blockStart")).toHaveCount(7);
    await button("Undo").click();
    await expect(page.locator(".tiptap img")).toBeVisible();
});

test("review queues, moderation, settings and sign out", async ({ page }) => {
    await page.goto("/admin/submissions");
    const click = (name: string) => page.getByText(name, { exact: true }).first().click();
    await click("Start review");
    await click("Create draft");
    await expect(page.locator("#title")).toHaveValue(/Chumaka Ere/);
    await page.locator('nav a[href="/admin/nominations"]').click();
    await click("Start review");
    await click("Approve");
    await expect(page.locator(".Approved")).toHaveCount(1);
    await click("Comments");
    await click("Approve");
    await expect(page.locator("article")).toHaveCount(1);
    await click("Settings");
    await page.getByLabel("Name", { exact: true }).fill("Ayo");
    await click("Save changes");
    await click("Overview");
    await expect(page.locator("h1")).toContainText("Ayo");
    await click("Sign out");
    await click("Continue as Sarah");
    await expect(page.locator("h1")).toContainText("Sarah");
});

test("dashboard layouts fit phones, tablets and desktop", async ({ page }) => {
    for (const route of [
        "",
        "/stories",
        "/stories/new",
        "/stories/0",
        "/nominations",
        "/submissions",
        "/categories",
        "/comments",
        "/settings",
    ]) {
        await page.goto("/admin" + route);
        await expect(page.locator(".admin h1")).toBeVisible();
        for (const width of [320, 390, 768, 900, 1110, 1440]) {
            await page.setViewportSize({ width, height: 900 });
            if (route === "" || route === "/stories/new") {
                const columns = await page
                    .locator(route ? ".composer" : ".stats")
                    .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
                const expected = route ? (width > 860 ? 2 : 1) : width > 680 ? 4 : 2;
                expect(columns).toBe(expected);
            }
            expect(
                await page.evaluate(() => document.documentElement.scrollWidth),
                route,
            ).toBeLessThanOrEqual(width);
        }
    }
});

test("public landing routes remain separate", async ({ page }) => {
    for (const route of ["/", "/stories", "/submit-story", "/nominate"]) {
        await page.goto(route);
        await expect(page.locator("h1").first()).toBeVisible();
        await expect(page.locator(".admin")).toHaveCount(0);
    }
});

test("desktop story drag and drop, undo and navigation guard", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1080 });
    await page.goto("/admin/stories/0");
    const labels = page.locator(".blockStart");
    await page
        .getByRole("button", { name: "Move block", exact: true })
        .first()
        .dragTo(page.locator(".tiptap h2").first());
    await expect(labels.first()).toContainText("Image");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(labels.first()).toContainText("Text");
    await page.locator("#title").fill("Unsaved draft");
    page.once("dialog", (dialog) => dialog.dismiss());
    await page.getByLabel("Back to stories").click();
    await expect(page.locator("#title")).toHaveValue("Unsaved draft");
});

test("public HTML is available without JavaScript", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
    for (const path of ["/", "/stories", "/submit-story", "/404.html"]) {
        await page.goto(path);
        await expect(page.locator("#root")).toHaveAttribute(
            "data-page",
            path === "/404.html" ? "/404" : path,
        );
        await expect(page.locator("h1").first()).toBeAttached();
        await expect(page.locator("head title")).not.toBeEmpty();
    }
    await page.close();
});
