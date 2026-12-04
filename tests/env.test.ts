import { describe, expect, it } from "vitest";
import { parseEnv } from "@/config/env";

describe("parseEnv", () => {
  it("applies defaults when nothing is set", () => {
    expect(parseEnv({}).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("treats empty strings as not set", () => {
    const env = parseEnv({ RESEND_API_KEY: "", NEXT_PUBLIC_SITE_URL: "" });
    expect(env.RESEND_API_KEY).toBeUndefined();
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("keeps indexing off unless explicitly enabled", () => {
    expect(parseEnv({}).ALLOW_INDEXING).toBe(false);
    expect(parseEnv({ ALLOW_INDEXING: "true" }).ALLOW_INDEXING).toBe(true);
    expect(() => parseEnv({ ALLOW_INDEXING: "yes" })).toThrow(/ALLOW_INDEXING/);
  });

  it("rejects an invalid site URL with a readable message", () => {
    expect(() => parseEnv({ NEXT_PUBLIC_SITE_URL: "not-a-url" })).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("rejects an invalid contact email", () => {
    expect(() => parseEnv({ CONTACT_TO_EMAIL: "nope" })).toThrow(/CONTACT_TO_EMAIL/);
  });
});
