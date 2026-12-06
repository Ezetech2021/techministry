import { describe, expect, it } from "vitest";
import { blockSchema, blocksSchema, blockMeta, embedUrl, slugify } from "@/lib/blocks";
import { formatCents, parseAmountToCents, TestPaymentProvider } from "@/lib/payments";
import { utcToZonedInput, zonedToUtc } from "@/lib/tz";
import { themeStyle } from "@/lib/themes";

describe("blocks", () => {
  it("accepts every starter block", () => {
    for (const m of Object.values(blockMeta)) expect(blockSchema.safeParse(m.starter).success).toBe(true);
  });
  it("rejects unknown block types and too many cards", () => {
    expect(blockSchema.safeParse({ type: "script", src: "x" }).success).toBe(false);
    const items = Array.from({ length: 7 }, () => ({ title: "a", text: "b" }));
    expect(blockSchema.safeParse({ type: "features", heading: "", items }).success).toBe(false);
  });
  it("caps a page at 40 sections", () => {
    expect(blocksSchema.safeParse(Array.from({ length: 41 }, () => blockMeta.text.starter)).success).toBe(false);
  });
  it("only embeds YouTube and Vimeo", () => {
    expect(embedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(embedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(embedUrl("https://vimeo.com/123456")).toBe("https://player.vimeo.com/video/123456");
    expect(embedUrl("https://evil.example/watch?v=dQw4w9WgXcQ")).toBeNull();
    expect(embedUrl("javascript:alert(1)")).toBeNull();
  });
  it("slugifies titles", () => {
    expect(slugify("  Plan a Visit! ")).toBe("plan-a-visit");
    expect(slugify("Café Night")).toBe("cafe-night");
  });
});

describe("payments", () => {
  it("parses dollar amounts", () => {
    expect(parseAmountToCents("25")).toBe(2500);
    expect(parseAmountToCents("$1,250.5")).toBe(125050);
    expect(parseAmountToCents("10.05")).toBe(1005);
    expect(parseAmountToCents("abc")).toBeNaN();
    expect(parseAmountToCents("-5")).toBeNaN();
    expect(parseAmountToCents("1.234")).toBeNaN();
  });
  it("formats cents", () => {
    expect(formatCents(125050)).toBe("$1,250.50");
  });
  it("test provider records without charging and enforces limits", async () => {
    const p = new TestPaymentProvider();
    const base = { tenantId: "t", currency: "usd" as const, description: "Gift", payerName: "A", payerEmail: "a@b.co", frequency: "once" as const, idempotencyKey: "k1" };
    const ok = await p.charge({ ...base, amountCents: 5000 });
    expect(ok).toMatchObject({ ok: true, testMode: true, providerRef: "test_k1" });
    expect((await p.charge({ ...base, amountCents: 50 })).ok).toBe(false);
    expect((await p.charge({ ...base, amountCents: 6_000_000 })).ok).toBe(false);
  });
});

describe("time zones", () => {
  it("converts church-local times to UTC across DST", () => {
    expect(zonedToUtc("2026-12-20T10:30", "America/Chicago").toISOString()).toBe("2026-12-20T16:30:00.000Z");
    expect(zonedToUtc("2026-07-05T10:30", "America/Chicago").toISOString()).toBe("2026-07-05T15:30:00.000Z");
    expect(zonedToUtc("2026-07-05T10:30", "America/New_York").toISOString()).toBe("2026-07-05T14:30:00.000Z");
  });
  it("round-trips for form inputs", () => {
    const d = zonedToUtc("2026-03-08T09:00", "America/Denver");
    expect(utcToZonedInput(d, "America/Denver")).toBe("2026-03-08T09:00");
  });
  it("rejects malformed input", () => {
    expect(Number.isNaN(zonedToUtc("next sunday", "America/Chicago").getTime())).toBe(true);
  });
});

describe("themes", () => {
  it("falls back to the default theme", () => {
    expect(themeStyle("nope")["--c-primary"]).toBe(themeStyle("evergreen")["--c-primary"]);
  });
});
