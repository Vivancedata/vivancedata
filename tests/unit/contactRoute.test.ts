import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../../src/app/api/contact/route";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

// Each test uses its own client IP so the shared in-memory rate limiter
// buckets never leak between cases.
const postContact = (body: Record<string, unknown>, ip: string) =>
  POST(
    new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip,
      },
      body: JSON.stringify(body),
    })
  );

const validBody = {
  firstName: "Dana",
  lastName: "O'Brien",
  email: "Dana@Example.COM",
  company: "Northside Mechanical",
  serviceInterest: "consulting",
  message: "We re-key submittals by hand and would like to stop.",
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    sendMock.mockReset();
    sendMock.mockResolvedValue({ data: { id: "sent" }, error: null });
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_DRY_RUN", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sends the enquiry to the inbox and nothing to the address in the form", async () => {
    const response = await postContact(validBody, "198.51.100.10");

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ success: true });
    // Bots fill the form with strangers' addresses; a confirmation to that
    // address was mail from this domain to someone who never wrote.
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock).not.toHaveBeenCalledWith(
      expect.objectContaining({ to: expect.stringContaining("dana@example.com") })
    );
  });

  it("drops an enquiry whose bot trap is filled, and still reports success", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const response = await postContact(
      { ...validBody, contactCheck: "https://spam.example" },
      "198.51.100.22"
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ success: true });
    expect(sendMock).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("bot trap"));
  });

  it("sends an enquiry whose bot trap is empty", async () => {
    const response = await postContact({ ...validBody, contactCheck: "" }, "198.51.100.23");

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("normalizes the address it replies to", async () => {
    await postContact(validBody, "198.51.100.11");

    expect(sendMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ replyTo: "dana@example.com" })
    );
  });

  it("leaves the subject line unescaped", async () => {
    await postContact(validBody, "198.51.100.12");

    // The apostrophe used to arrive as O&#039;Brien: the names were escaped
    // for HTML and then interpolated into a plain-text header.
    expect(sendMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ subject: expect.stringContaining("O'Brien") })
    );
  });

  it("reports a missing field without naming it", async () => {
    const response = await postContact({ ...validBody, message: "" }, "198.51.100.13");

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: "Some required fields are still empty." });
  });

  it("reports an invalid address", async () => {
    const response = await postContact(
      { ...validBody, email: "not-an-email" },
      "198.51.100.14"
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: "That email address doesn't look right." });
  });

  it("prefers the missing-field message when both are wrong", async () => {
    const response = await postContact(
      { ...validBody, message: "", email: "not-an-email" },
      "198.51.100.15"
    );

    // Preserves the precedence of the two sequential checks this replaced.
    await expect(response.json()).resolves.toEqual({ error: "Some required fields are still empty." });
  });

  it("fails the request when the enquiry itself cannot be sent", async () => {
    sendMock.mockResolvedValueOnce({ data: null, error: { message: "rejected" } });

    const response = await postContact(validBody, "198.51.100.16");

    expect(response.status).toBe(502);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("hands over a direct address rather than lying when unconfigured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");

    const response = await postContact(validBody, "198.51.100.18");

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      success: false,
      error: expect.stringContaining("lorenzo@vivancedata.com"),
    });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("reports success without sending under EMAIL_DRY_RUN", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("EMAIL_DRY_RUN", "1");

    const response = await postContact(validBody, "198.51.100.19");

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ success: true });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("writes the notification it would have sent to EMAIL_OUTBOX_DIR under a dry run", async () => {
    const outbox = await mkdtemp(path.join(tmpdir(), "outbox-"));
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("EMAIL_DRY_RUN", "1");
    vi.stubEnv("EMAIL_OUTBOX_DIR", outbox);
    vi.stubEnv("CONTACT_FORM_TO_EMAIL", "owner@example.com");

    try {
      const response = await postContact(
        { ...validBody, phone: "555-0142" },
        "198.51.100.24"
      );

      expect(response.status).toBe(200);
      expect(sendMock).not.toHaveBeenCalled();
      const files = await readdir(outbox);
      expect(files).toHaveLength(1);
      const email = JSON.parse(await readFile(path.join(outbox, files[0]), "utf8"));
      expect(email).toMatchObject({
        to: "owner@example.com",
        replyTo: "dana@example.com",
        subject: "New Contact Form Submission from Dana O'Brien",
      });
      expect(email.html).toContain("555-0142");
      expect(email.html).toContain("We re-key submittals by hand");
    } finally {
      await rm(outbox, { recursive: true, force: true });
    }
  });

  it("rejects a service that is not on the form instead of crashing", async () => {
    // "constructor" resolved through the plain-object lookup to a function,
    // and escaping it threw before the enquiry was sent: a 500, lead lost.
    const response = await postContact(
      { ...validBody, serviceInterest: "constructor" },
      "198.51.100.16"
    );

    expect(response.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("accepts the empty service the contact form sends by default", async () => {
    const response = await postContact({ ...validBody, serviceInterest: "" }, "198.51.100.17");

    expect(response.status).toBe(200);
  });

  it("says so when a field is longer than the form accepts", async () => {
    const response = await postContact(
      { ...validBody, message: "x".repeat(10_001) },
      "198.51.100.18"
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "Something you entered is longer than this form accepts.",
    });
  });

  it("refuses a line break in a name that becomes the subject line", async () => {
    const response = await postContact(
      { ...validBody, lastName: "O'Brien\r\nBcc: someone@example.com" },
      "198.51.100.19"
    );

    expect(response.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON with a 500 rather than throwing", async () => {
    const response = await POST(
      new NextRequest("http://localhost/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": "198.51.100.20",
        },
        body: "{not json",
      })
    );

    expect(response.status).toBe(500);
  });

  it("rate limits after five requests from the same client", async () => {
    const ip = "198.51.100.21";

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const allowed = await postContact(validBody, ip);
      expect(allowed.status).toBe(200);
    }

    const blocked = await postContact(validBody, ip);
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
  });
});
