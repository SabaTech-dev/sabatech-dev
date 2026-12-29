import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection("blog", ({ data, id }) => !data.draft && id.startsWith("en/")))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const lastBuildDate = posts[0]?.data.pubDate ?? new Date();

  return rss({
    title: 'SabaTech Blog (English)',
    description: 'Technical insights on AI security, QA automation, DevSecOps, and multi-agent orchestration.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/en/blog/${post.id.replace(/^en\//, "")}`,
      author: post.data.author,
      categories: post.data.tags,
    })),
    customData: `<language>en</language>\n<lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>`,
  });
}
