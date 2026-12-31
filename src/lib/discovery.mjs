const normalize = text => text.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");

/** @param {import("../types/post").Post[]} posts
 * @param {{q?:string, category?:string, tag?:string, series?:string}} filters
 * @param {(slug:string) => string} readBody */
export function findPosts(posts, filters, readBody) {
  const { q = "", category, tag, series } = filters;
  const words = normalize(q).split(" ").filter(Boolean);
  const matches = posts.filter(post => {
    if (category && category !== post.category) return false;
    if (tag && !post.tags.includes(tag)) return false;
    if (series && series !== post.series) return false;
    if (!words.length) return true;
    const text = normalize([post.title, post.subtitle, ...post.tags, post.category, post.series, readBody(post.slug)].join(" "));
    return words.every(word => text.includes(word));
  });
  return series ? matches.sort((a, b) => a.position - b.position) : matches;
}

/** @param {import("../types/post").Post[]} posts
 * @param {import("../types/post").Post} current */
export function relatedPosts(posts, current) {
  return posts.filter(post => post.slug !== current.slug)
    .map(post => ({
      post,
      score: (current.projectSlug && current.projectSlug === post.projectSlug ? 8 : 0)
        + (current.series && current.series === post.series ? 4 : 0)
        + (post.tags.some(tag => current.tags.includes(tag)) ? 2 : 0)
        + (post.category === current.category ? 1 : 0),
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, 3).map(item => item.post);
}
