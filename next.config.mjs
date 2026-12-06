/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site is plain HTML/CSS/JS in `out/`.
  // On Vercel this is served from the CDN with no serverless functions,
  // so it stays comfortably inside the free (Hobby) tier.
  output: "export",
  images: { unoptimized: true }, // no Image Optimization usage
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
