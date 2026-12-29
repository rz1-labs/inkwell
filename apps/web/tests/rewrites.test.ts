import { afterEach, expect, test, vi } from "vitest";
import nextConfig from "../next.config";

afterEach(() => vi.unstubAllEnvs());

test("API calls are forwarded without doubling the /api/v1 prefix", async () => {
  vi.stubEnv("API_INTERNAL_URL", "http://api:8000/api/v1");

  expect(await nextConfig.rewrites?.()).toEqual([
    { source: "/api/v1/:path*", destination: "http://api:8000/api/v1/:path*" },
  ]);
});

test("a missing API_INTERNAL_URL is an error, not a broken proxy", async () => {
  vi.stubEnv("API_INTERNAL_URL", "");

  await expect(nextConfig.rewrites?.()).rejects.toThrow("API_INTERNAL_URL");
});
