import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { findPosts, relatedPosts } from "../src/lib/discovery.mjs";

const groups = JSON.parse(readFileSync("src/content/reading.json", "utf8"));
test("reading paths reference published articles once and have distinct names", () => {
  const names = Object.values(groups).flatMap(Object.keys);
  const slugs = Object.values(groups).flatMap(group => Object.values(group).flat());
  assert.equal(names.length, new Set(names).size);
  assert.equal(slugs.length, new Set(slugs).size);
  const files = readdirSync("src/content/posts");
  for (const slug of slugs) assert.ok(files.includes(slug + ".mdx"));
});

const posts = ["two", "one", "other"].map((slug, i) => ({
  slug, title: "React", category: "웹", series: i < 2 ? "기초" : "심화",
  position: i === 0 ? 2 : 1, tags: ["JS"], date: "2025-10-18",
}));
test("combine normalized text, category, tag and series in reading order", () => {
  const filters = { q: " REACT  상태 ", category: "웹", tag: "JS", series: "기초" };
  const body = () => "상태 관리";
  assert.deepEqual(findPosts(posts, filters, body), [posts[1], posts[0]]);
  for (const key of Object.keys(filters)) {
    assert.deepEqual(findPosts(posts, { ...filters, [key]: "없음" }, body), []);
  }
  assert.deepEqual(findPosts(posts, {}, body), posts);
});
test("original headlines remain searchable after moving to subtitles", () => {
  const renamed = { ...posts[0], subtitle: "History API로 뒤로 가기" };
  assert.deepEqual(findPosts([...posts, renamed], { q: "React history 뒤로" }, () => ""), [renamed]);
});

test("related results exclude the current slug and prioritize its series", () => {
  assert.deepEqual(relatedPosts(posts, { ...posts[1] }), [posts[0], posts[2]]);
});
