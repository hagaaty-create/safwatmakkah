import { SITE_CONFIG } from "@/lib/site-config";
import { BLOG_POSTS } from "@/lib/blog-data";

export async function GET() {
  const base = SITE_CONFIG.domain.replace(/\/$/, "");
  const itemsXml = BLOG_POSTS.map(
    (post) => `    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${base}/blog/${post.slug}</link>
      <guid isPermaLink="true">${base}/blog/${post.slug}</guid>
      <description><![CDATA[${post.metaDescription}]]></description>
      <category><![CDATA[${post.category}]]></category>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
    </item>`
  ).join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${SITE_CONFIG.brandFullName} — المدونة والدليل الإرشادي]]></title>
    <link>${base}</link>
    <description><![CDATA[أحدث المقالات والنصائح في تنظيف المنازل بالبخار وعزل الخزانات ومكافحة الحشرات والنمل الأبيض بمكة المكرمة]]></description>
    <language>ar-sa</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
