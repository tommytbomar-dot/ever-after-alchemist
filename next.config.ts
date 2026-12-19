import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = isGithubPages
  ? {
      output: "export",
      basePath: "/ever-after-alchemist",
      trailingSlash: true,
      images: {
        loader: "custom",
        loaderFile: "./src/lib/imageLoader.ts",
      },
    }
  : {
      images: {
        unoptimized: true,
      },
      async redirects() {
        return [
          {
            source: "/blank",
            destination: "/reserve",
            permanent: true,
          },
          {
            source: "/blank-1",
            destination: "/rental-policy",
            permanent: true,
          },
          {
            source: "/inquiry-services-page",
            destination: "/rentals",
            permanent: true,
          },
          {
            source: "/terms-conditions",
            destination: "/terms",
            permanent: true,
          },
        ];
      },
    };

export default nextConfig;
