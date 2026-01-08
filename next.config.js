/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    domains: [
      "images.unsplash.com",
      "varam.renaatus.com",
      "api-in.renaatus.com",
    ],
  },

  async redirects() {
    return [
      // 1️⃣ /index.html → /
      {
        source: "/index.html",
        destination: "/",
        permanent: true, // 301
      },

      // 2️⃣ /404 → /
      {
        source: "/404",
        destination: "/",
        permanent: true, // 301
      },

      // 3️⃣ non-www → www (works only on Vercel)
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "renaatusvaram.com",
          },
        ],
        destination: "https://www.renaatusvaram.com/:path*",
        permanent: true, // 301
      },
    ];
  },
};

module.exports = nextConfig;
