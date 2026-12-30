import { test } from "node:test";
import assert from "node:assert/strict";
import { rss } from "../src/lib/feed.mjs";
import { readFileSync } from "node:fs";

test("RSS escapes XML and keeps stable URLs and publication dates", () => {
  const feed = rss("https://example.org", "A & B", [{
    title: '한글 <b> "test"', url: "https://example.org/posts/test",
    date: "2025-10-11", category: "A & B", description: "x < y & y > z",
  }]);
  assert.match(feed, /한글 &lt;b&gt; &quot;test&quot;/);
  assert.match(feed, /<category>A &amp; B<\/category>/);
  assert.match(feed, /<description>x &lt; y &amp; y &gt; z<\/description>/);
  assert.ok(feed.includes('<guid isPermaLink="true">https://example.org/posts/test</guid>'));
  assert.ok(feed.includes("Sat, 11 Oct 2025 00:00:00 GMT"));
});

test("all section cards are 1200 x 630 PNGs", () => {
  for (const name of ["home", "about", "posts", "projects"]) {
    const png = readFileSync(`public/og/${name}.png`);
    assert.equal(png.toString("ascii", 1, 4), "PNG");
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  }
});
