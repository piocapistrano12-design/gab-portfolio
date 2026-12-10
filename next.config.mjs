/** Static export: `npm run build` writes a plain site to /out, ready for Vercel, GitHub Pages or any host. */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
