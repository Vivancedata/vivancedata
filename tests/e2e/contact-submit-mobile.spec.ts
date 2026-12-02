import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test, expect } from "@playwright/test";
import { CONSENT_STORAGE_KEY, DEFAULT_COOKIE_PREFERENCES } from "@/lib/cookieConsent";

/** The emails the dry-run server would have sent (see playwright.config.ts). */
async function outboxEmails(): Promise<Array<Record<string, string>>> {
  const dir = process.env.EMAIL_OUTBOX_DIR!;
  const files = await readdir(dir);
  return Promise.all(
    files.map(async (file) => JSON.parse(await readFile(path.join(dir, file), "utf8")))
  );
}

// The buyer is an operator on a phone between jobs. This is the one case that
// submits the contact form at a phone viewport and follows it through the real
// /api/contact route to the "it is in my inbox" state. The validation specs
// only prove the form refuses bad input; nothing proved a good one gets through.
test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("an operator on a 390px phone can send the contact form", async ({ page }) => {
  // A visitor who has already answered the consent banner. Unanswered, it opens
  // on the first pointerdown and covers the lower half of a 390px screen, and
  // when that happens is not something an emulated tap reproduces reliably.
  await page.addInitScript(
    ([key, value]) => localStorage.setItem(key, value),
    [CONSENT_STORAGE_KEY, JSON.stringify(DEFAULT_COOKIE_PREFERENCES)] as const
  );
  await page.goto("/contact");

  const form = page.getByRole("form", { name: "Contact form" });
  await expect(form).toBeVisible();

  await form.locator('input[name="firstName"]').fill("Dana");
  await form.locator('input[name="lastName"]').fill("Ruiz");
  await form.locator('input[name="email"]').fill("dana@ruizheating.com");
  await form.locator('input[name="phone"]').fill("555-0142");
  await form.locator('input[name="company"]').fill("Ruiz Heating");
  // Unique per run, so the notification found below is this run's and not one
  // left in the outbox by an earlier run.
  const message = `We miss calls while the crew is on a roof. Can you look at how leads reach us? (${Date.now()})`;
  await form.locator('textarea[name="message"]').fill(message);

  // Nothing on the page may push the layout wider than the phone.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);

  const submitted = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/contact") && response.request().method() === "POST"
  );
  await form.getByRole("button", { name: /send|submit|book/i }).first().tap();

  const response = await submitted;
  expect(response.status()).toBe(200);
  expect(response.request().postDataJSON()).toMatchObject({
    firstName: "Dana",
    lastName: "Ruiz",
    email: "dana@ruizheating.com",
    phone: "555-0142",
    company: "Ruiz Heating",
  });

  await expect(page.getByRole("heading", { name: "Message received." })).toBeVisible();

  // The owner is notified: the enquiry went to the team inbox, with the
  // details needed to call back and a reply-to that reaches the visitor.
  const notification = (await outboxEmails()).find((email) => email.html.includes(message));
  expect(notification).toMatchObject({
    to: "lorenzo@vivancedata.com",
    replyTo: "dana@ruizheating.com",
    subject: "New Contact Form Submission from Dana Ruiz",
  });
  expect(notification!.html).toContain("555-0142");
  expect(notification!.html).toContain("Ruiz Heating");
  await test.info().attach("owner-notification.json", {
    body: JSON.stringify(notification, null, 2),
    contentType: "application/json",
  });
});
