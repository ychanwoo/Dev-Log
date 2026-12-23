import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parseCalendar } from "../src/lib/contributions.mjs";

const days = JSON.parse(readFileSync("src/content/github-calendar.json", "utf8"));
const cells = days.map(({ date, level }, i) => `<td data-level="${level}" id="d${i}" data-date="${date}"></td>`);
const tips = days.map(({ count }, i) =>
  `<tool-tip for="d${i}">${count || "No"} contribution${count === 1 ? "" : "s"} on date.</tool-tip>`);
const total = days.reduce((sum, day) => sum + day.count, 0);
const html = `<h2 id="js-contribution-activity-description">${total.toLocaleString("en-US")} contributions</h2>`
  + cells.toReversed().join("") + tips.join("");

test("calendar joins counts by cell ID and restores chronological order", () => {
  assert.deepEqual(parseCalendar(html), days);
});
test("missing counts and invalid intensities cannot silently become zero activity", () => {
  assert.throws(() => parseCalendar(html.replace(tips[0], "")));
  assert.throws(() => parseCalendar(html.replace('data-level="0"', 'data-level="9"')));
});
test("reject duplicate dates, partial calendars and mismatched totals", () => {
  assert.throws(() => parseCalendar(html.replace(days[1].date, days[0].date)));
  assert.throws(() => parseCalendar(html.replace(cells[3], "")));
  assert.throws(() => parseCalendar(html.replace(total.toLocaleString("en-US"), "99999")));
});
