import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/login", "/signup", "/org-chart", "/api/"],
      },
    ],
    sitemap: "https://a4tool.com/sitemap.xml",
  };
}
