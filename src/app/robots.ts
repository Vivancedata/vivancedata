import { MetadataRoute } from 'next';

/**
 * The crawlers that fetch pages for AI answers and AI search: ChatGPT search,
 * Claude, Perplexity, Gemini, Apple Intelligence, Bing/Copilot, DuckDuckGo,
 * Amazon and Mistral. `*` already allows them; naming them says so for
 * operators that only honour a group naming their own bot.
 */
const AI_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'Amzn-SearchBot',
  'MistralAI-User',
];

// Not /_next/: it holds the CSS and JS a crawler needs to render the page.
const allow = '/';
const disallow = ['/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    // A crawler matching a named group ignores `*`, so the group repeats it.
    rules: [
      { userAgent: '*', allow, disallow },
      { userAgent: AI_CRAWLERS, allow, disallow },
    ],
    sitemap: 'https://www.vivancedata.com/sitemap.xml',
  };
}
