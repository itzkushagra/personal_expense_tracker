import { afterEach, describe, expect, it, vi } from "vitest";
import { layoutPreview } from "@/lib/supabase/middleware";

afterEach(() => vi.unstubAllEnvs());

describe("layout preview (pages without sign-in, for screenshots)", () => {
  it("is off unless the flag is set", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("SPENDWISE_LAYOUT_PREVIEW", "");
    expect(layoutPreview()).toBe(false);
  });

  it("is on only in development with the flag", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("SPENDWISE_LAYOUT_PREVIEW", "1");
    expect(layoutPreview()).toBe(true);
  });

  it("can never be on in a production build, even with the flag", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SPENDWISE_LAYOUT_PREVIEW", "1");
    expect(layoutPreview()).toBe(false);
  });
});
