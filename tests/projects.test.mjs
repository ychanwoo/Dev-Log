import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const catalog = JSON.parse(readFileSync("src/content/projects.json", "utf8"));

test("portfolio entries document roles, tradeoffs and traceable changes", () => {
  for (const [slug, project] of Object.entries(catalog)) {
    for (const field of ["role", "contribution", "problem", "cause", "fix", "verification"]) {
      assert.ok(project[field]?.trim(), slug + " is missing " + field);
    }
    assert.ok(project.technologyUses.length);
    for (const use of project.technologyUses) {
      assert.ok(use.title.trim() && use.detail.trim() && use.tools.length);
      for (const tool of use.tools) assert.ok(project.stack.includes(tool), slug + ": " + tool);
    }
    assert.match(project.repo, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/);
    assert.ok(project.work.length && project.commits.length);
    for (const sha of project.commits) assert.match(sha, /^[0-9a-f]{7,40}$/);
    for (const entry of project.work) {
      assert.ok(entry.title.trim() && entry.text.trim() && entry.prs.length);
    }
    for (const n of [project.casePR, ...project.work.flatMap(entry => entry.prs)]) {
      assert.ok(Number.isSafeInteger(n) && n > 0, slug + " has an invalid PR number");
    }
  }
});

test("role summaries and work entries use short noun phrases", () => {
  for (const project of Object.values(catalog)) {
    for (const text of [project.description, project.contribution, ...project.work.map(entry => entry.text)]) {
      assert.doesNotMatch(text, /다[.!]?$/);
    }
  }
});
