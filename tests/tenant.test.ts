import { describe, expect, it } from "vitest";
import { classifyHost, parseHostList } from "@/lib/tenant";

const marketing = parseHostList("localhost:3000,techministry.com,www.techministry.com");
const base = "techministry.app";

describe("classifyHost", () => {
  it("serves the sales site on marketing hosts", () => {
    expect(classifyHost("www.techministry.com", marketing, base)).toEqual({ kind: "marketing" });
    expect(classifyHost("localhost:3000", marketing, base)).toEqual({ kind: "marketing" });
    expect(classifyHost("localhost:4000", marketing, base)).toEqual({ kind: "marketing" });
    expect(classifyHost("my-app-git-x.vercel.app", marketing, base)).toEqual({ kind: "marketing" });
  });
  it("routes church subdomains by slug", () => {
    expect(classifyHost("GraceChurch.techministry.app", marketing, base)).toEqual({ kind: "tenant-subdomain", slug: "gracechurch", host: "gracechurch.techministry.app" });
  });
  it("routes other domains as church custom domains", () => {
    expect(classifyHost("www.gracechurch.org", marketing, base)).toEqual({ kind: "tenant-custom", host: "www.gracechurch.org" });
  });
  it("rejects nested or invalid subdomains", () => {
    expect(classifyHost("a.b.techministry.app", marketing, base)).toEqual({ kind: "marketing" });
  });
});

import { classifyHost as ch } from "@/lib/tenant";
import { it as it2, expect as ex2 } from "vitest";
it2("serves the sales site on Cloudflare workers.dev previews", () => {
  ex2(ch("techministry.oliver.workers.dev", [], "techministry.app")).toEqual({ kind: "marketing" });
});
