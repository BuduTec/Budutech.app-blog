
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
const aiBots = ['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','Claude-User','Google-Extended','PerplexityBot','Perplexity-User','Bingbot','Googlebot'];
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...aiBots.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: `${SITE.blogUrl}/sitemap.xml`,
  };
}
