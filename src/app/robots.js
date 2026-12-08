// src/app/robots.js
// Crawl ostaje dozvoljen da bi Google video noindex i izbacio stare rezultate; bez sitemap-a
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/login", "/api/"],
      },
    ],
  };
}
