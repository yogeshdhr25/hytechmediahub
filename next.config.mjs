/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Lets images load from the current live site while you are still
    // migrating (see NEXT_PUBLIC_ASSET_BASE in .env.example).
    remotePatterns: [
      { protocol: "https", hostname: "hytechmediahub.com" },
      { protocol: "https", hostname: "www.hytechmediahub.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
