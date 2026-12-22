import type { MetadataRoute } from "next";

const blockedAiCrawlers = [
  "Amazonbot",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "cohere-ai",
  "Diffbot",
  "GPTBot",
  "Google-Extended",
  "ImagesiftBot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "OAI-SearchBot",
  "PerplexityBot",
  "YouBot",
  "anthropic-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_debug/"],
      },
      {
        userAgent: blockedAiCrawlers,
        disallow: "/",
      },
    ],
    sitemap: "https://www.heireachmedia.com/sitemap.xml",
  };
}
