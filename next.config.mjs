/** @type {import('next').NextConfig} */
const nextConfig = {
  // Address used in canonical links, the sitemap and WhatsApp messages. On Vercel it is always the
  // production domain that is really connected, so search engines are never sent to a dead address.
  env: {
    NEXT_PUBLIC_SITE_URL:
      (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://activon-embroidery.vercel.app",
  },
  // Matches the requested URL style: /embroidered-patches/
  trailingSlash: true,
  poweredByHeader: false,
  // Ready-made sizes; see src/lib/image-loader.ts
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
