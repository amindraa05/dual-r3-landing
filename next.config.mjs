/** @type {import('next').NextConfig} */
// Static export → free GitHub Pages (no Vercel account needed)
const basePath = process.env.GITHUB_PAGES === "1" ? "/dual-r3-landing" : "";

const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: true,
};

export default nextConfig;
