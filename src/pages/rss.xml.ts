import type { APIRoute } from 'astro';
import { news } from '../data/news';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const site = 'https://replaydevs.github.io';
  const items = [...news]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((item) => {
      const link = `${site}/news/#${escapeXml(item.id)}`;
      const pubDate = new Date(`${item.date}T00:00:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(item.title.en)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(item.summary.en)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>RePlayDevs News</title>
    <link>${site}/</link>
    <description>Project updates and releases from RePlayDevs.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
