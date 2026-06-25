/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Curated Unsplash photography (see src/data/images.ts).
    // TODO: Replace remote placeholders with real, self-hosted smart-home
    // photography and tighten/remove this allowlist before launch.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
