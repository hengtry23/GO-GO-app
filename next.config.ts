import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // This app has two root layouts, (main) and (auth), so there is no
    // single top-level app/layout.tsx to compose a normal not-found.tsx
    // under for genuinely unmatched URLs. global-not-found.tsx covers
    // that case; see src/app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
