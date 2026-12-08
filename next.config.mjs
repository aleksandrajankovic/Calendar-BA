/** @type {import('next').NextConfig} */
const nextConfig = {
  // bez "x-powered-by: Next.js" zaglavlja — ne otkrivamo na čemu sajt radi
  poweredByHeader: false,
  experimental: {
    // CSS ide direktno u HTML umjesto kao zasebni fajlovi koji blokiraju
    // prvo iscrtavanje (PageSpeed: "Render-blocking requests").
    inlineCss: true,
  },
  images: {
    // /uploads/ imena su hash-ovana po sadržaju, pa se optimizovane verzije mogu keširati godinu dana
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",    value: "nosniff" },
          { key: "X-XSS-Protection",          value: "1; mode=block" },
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
          // domen kalendara je samo iframe izvor — ne indeksira se (važi i za slike iz /uploads i /_next/image)
          { key: "X-Robots-Tag",              value: "noindex, nofollow, noimageindex" },
        ],
      },
      {
        // /uploads/ imena su hash-ovana po sadržaju (api/upload) — isto ime je uvek isti fajl
        source: "/uploads/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Content-Security-Policy", value: "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox" },
        ],
      },
      {
        // admin i login ne smiju da se prikazuju u tuđem iframe-u (clickjacking)
        source: "/admin/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/login",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
