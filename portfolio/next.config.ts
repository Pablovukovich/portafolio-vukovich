import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Lets React's <ViewTransition> animate route changes: a project's picture
    // morphs from its card on the home page into the case study (and back).
    // Without browser support the navigation just happens without animation.
    viewTransition: true,
  },
};

export default nextConfig;
