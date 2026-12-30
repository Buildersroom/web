import { expect, test } from "@playwright/test";
import { hasPermission } from "../../src/features/admin/auth/permissions";
import { user } from "../../src/features/admin/auth/data/users";

test.beforeEach(async ({ page }) => {
    await page.route(/^https:\/\/fonts\./, (route) => route.abort());
});

test("the only mock account is a super-admin and staff templates limit actions", () => {
    expect(user.role).toBe("super-admin");
    expect(hasPermission(user.role, "deleteStories")).toBe(true);
    expect(hasPermission("publisher", "publish")).toBe(true);
    expect(hasPermission("publisher", "deleteStories")).toBe(false);
    expect(hasPermission("editor", "publish")).toBe(false);
    expect(hasPermission("analyst", "stories")).toBe(false);
    expect(hasPermission("moderator", "comments")).toBe(true);
    expect(hasPermission("reviewer", "nominations")).toBe(true);
    expect(hasPermission("reviewer", "categories")).toBe(false);
});

test("mobile demo recovery validates the form and accepts the new password", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto("/admin/login");
    await page.getByText("Forgot password?").click();
    const email = page.getByLabel("Email address");
    await email.fill("invalid");
    await page.getByText("Create reset link").click();
    await expect(page.getByRole("alert")).toContainText("valid email");
    await email.fill(user.email);
    await page.getByText("Create reset link").click();
    await page.getByText("Open reset link").click();
    const password = "local-only-demo";
    await page.getByLabel("New password").fill(password);
    await page.getByLabel("Confirm password").fill("mismatch");
    const reset = page.getByRole("button", { name: "Reset password" });
    await reset.click();
    await expect(page.getByRole("alert")).toContainText("do not match");
    await page.getByLabel("Confirm password").fill(password);
    await reset.click();
    await expect(page.getByRole("heading", { name: "Password reset" })).toBeVisible();
    await page.goBack();
    await page.goForward();
    await expect(page.getByText("Link unavailable")).toBeVisible();
    await page.getByText("Request another link").click();
    await page.getByText("Back to sign in").click();
    await page.getByLabel("Demo password").fill("wrong");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("alert")).toContainText("Incorrect");
    await page.getByLabel("Demo password").fill(password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.locator("h1")).toContainText("Sarah");
});

test("expired and missing reset links offer a new request", async ({ page }) => {
    await page.clock.install();
    await page.goto("/admin/reset-password");
    await page.getByText("Request another link").click();
    await page.getByText("Create reset link").click();
    await page.clock.fastForward("16:00");
    await page.getByText("Open reset link").click();
    await expect(page.getByText("Link unavailable")).toBeVisible();
});
