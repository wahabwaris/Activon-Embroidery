/** @type {import('next').NextConfig} */
const nextConfig = {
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
