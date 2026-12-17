import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import matter from "gray-matter";

const directory = "src/content/posts";
const files = readdirSync(directory).filter((file) => file.endsWith(".mdx"));

test("the public archive contains posts", () => {
  assert.ok(files.length > 0);
});

for (const file of files) {
  test(`${file} has publishable metadata, content and a thumbnail`, () => {
    const { data, content } = matter(readFileSync(join(directory, file), "utf8"));
    assert.match(data.title, /\S/);
    assert.match(data.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(data.date).toISOString().slice(0, 10), data.date);

    const tags = Array.isArray(data.tags) ? data.tags : [data.tags];
    assert.ok(tags.length > 0);
    for (const tag of tags) assert.match(tag, /\S/);

    assert.match(content, /\S/);
    assert.match(data.image, /^\//);
    assert.ok(!data.image.split("/").includes(".."));
    assert.ok(statSync(join("public", data.image)).isFile(), data.image);
  });
}
