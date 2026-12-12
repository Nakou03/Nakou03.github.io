import type { NextConfig } from "next";

// Export statique : le dossier out/ se dépose tel quel sur GitHub Pages, Netlify ou Vercel.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
