/** @param {string} value */
function xml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

/**
 * @param {string} origin
 * @param {string} title
 * @param {Array<{title:string, description:string, url:string, date:string, category:string}>} entries
 */
export function rss(origin, title, entries) {
  const items = entries.map(entry => `    <item>
      <title>${xml(entry.title)}</title>
      <link>${xml(entry.url)}</link>
      <guid isPermaLink="true">${xml(entry.url)}</guid>
      <pubDate>${new Date(entry.date).toUTCString()}</pubDate>
      <category>${xml(entry.category)}</category>
      <description>${xml(entry.description)}</description>
    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(title)}</title>
    <link>${xml(origin)}/posts</link>
    <atom:link href="${xml(origin)}/rss.xml" rel="self" type="application/rss+xml" />
    <language>ko</language>
    <description>우영찬의 전공 공부와 프로젝트 문제 해결 기록</description>
${items.join("\n")}
  </channel>
</rss>`;
}
