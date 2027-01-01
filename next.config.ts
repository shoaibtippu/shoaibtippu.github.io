import type { NextConfig } from "next";

/**
 * PAGES_URL turns on the static build, for hosts that only serve files (GitHub Pages).
 * It is the full public address, e.g. https://name.github.io or https://name.github.io/repo. A path in it becomes the base path.
 * Without it, this is the normal build with a server, which can deliver letters.
 */
const pages = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;
const basePath = pages?.pathname.replace(/\/+$/, "") ?? "";

const nextConfig: NextConfig = {
  // Files named *.server.ts need a server, so the static build leaves them out.
  pageExtensions: pages ? ["tsx", "ts"] : ["server.ts", "tsx", "ts"],
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC: pages ? "1" : "" },
  ...(pages && { output: "export", basePath, images: { unoptimized: true } }),
};

export default nextConfig;
