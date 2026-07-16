import { SITE_URL } from "@/lib/site";

// Private/no-value routes — no SEO benefit, and we don't want them indexed.
const DISALLOW = ["/admin", "/cart"];

// AI / LLM crawlers, explicitly allowed so the store can be cited in AI answers
// (ChatGPT, Claude, Perplexity, Gemini grounding, etc).
// Note: Google's AI Overviews are powered by normal Googlebot indexing —
// Google-Extended only governs Gemini grounding/training, not AI Overviews.
const AI_BOTS = [
  "GPTBot", // OpenAI — ChatGPT training
  "OAI-SearchBot", // OpenAI — ChatGPT search results
  "ChatGPT-User", // OpenAI — user-initiated browsing
  "ClaudeBot", // Anthropic — Claude
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot", // Perplexity
  "Perplexity-User",
  "Google-Extended", // Google — Gemini grounding/training
  "Applebot", // Apple — Siri/Spotlight
  "Applebot-Extended", // Apple Intelligence
  "CCBot", // Common Crawl (feeds many LLM datasets)
  "Bingbot", // Bing / Copilot
  "meta-externalagent", // Meta AI
  "cohere-ai",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
