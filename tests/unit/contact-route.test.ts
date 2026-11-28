import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";

describe("POST /api/contact", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("returns 400 on malformed JSON", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: "{bad json",
      headers: { "Content-Type": "application/json" },
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  it("returns 400 with field errors on invalid inquiry fields", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "A",
        email: "not-an-email",
        message: "Too short",
      }),
      headers: { "Content-Type": "application/json" },
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.errors.name).toBeTruthy();
    expect(json.errors.email).toBeTruthy();
    expect(json.errors.message).toBeTruthy();
  });

  it("returns 200 fallback mode when RESEND_API_KEY is unset", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "  Alex Rivera ",
        email: "alex@example.com",
        company: " Acme ",
        message: "Would love to discuss a design system architecture role.",
      }),
      headers: { "Content-Type": "application/json" },
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.mode).toBe("fallback");
    expect(json.fallbackEmail).toBe("thedineshk24@gmail.com");
    expect(json.inquiry.name).toBe("Alex Rivera");
  });

  it("dispatches via Resend and returns mode sent when RESEND_API_KEY is configured", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "email_123" }), { status: 200 }),
      );

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Alex Rivera",
        email: "alex@example.com",
        message: "Interested in collaborating on an AI-native frontend build.",
      }),
      headers: { "Content-Type": "application/json" },
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.mode).toBe("sent");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("returns 502 with fallbackEmail when Resend fails", async () => {
    process.env.RESEND_API_KEY = "re_test_123";
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Upstream error", { status: 500 }),
    );

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Alex Rivera",
        email: "alex@example.com",
        message: "Interested in collaborating on an AI-native frontend build.",
      }),
      headers: { "Content-Type": "application/json" },
    });

    const res = await POST(req);
    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.fallbackEmail).toBe("thedineshk24@gmail.com");
  });
});
