import { describe, expect, it } from "vitest";
import { looksLikeSpam, parseLead } from "@/lib/lead-validation";

const now = 1_000_000_000;
const human = { honeypot: "", startedAt: now - 20_000, interacted: "1", now };

describe("looksLikeSpam", () => {
  it("passes a normal human submission", () => expect(looksLikeSpam(human)).toBeNull());
  it("catches the honeypot", () => expect(looksLikeSpam({ ...human, honeypot: "http://x" })).toBe("honeypot"));
  it("catches instant submits", () => expect(looksLikeSpam({ ...human, startedAt: now - 500 })).toBe("too-fast"));
  it("catches a missing timer", () => expect(looksLikeSpam({ ...human, startedAt: Number("") || NaN })).toBe("no-timer"));
  it("catches no interaction", () => expect(looksLikeSpam({ ...human, interacted: "" })).toBe("no-interaction"));
});

describe("parseLead", () => {
  it("requires consultation fields", () => {
    const r = parseLead("consultation", { email: "pastor@example.org" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(expect.arrayContaining(["firstName", "lastName", "phone", "organization", "orgType"]));
  });
  it("rejects a bad email", () => {
    const r = parseLead("newsletter", { email: "not-an-email" });
    expect(r.ok).toBe(false);
  });
  it("accepts a valid newsletter signup and lowercases the email", () => {
    const r = parseLead("newsletter", { email: "Pastor@Example.org " });
    expect(r.ok && r.value.email).toBe("pastor@example.org");
  });
  it("rejects a bad phone and website", () => {
    const r = parseLead("contact", { firstName: "A", email: "a@b.co", message: "hi", phone: "abc", website: "nope" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(expect.arrayContaining(["phone", "website"]));
  });
});
