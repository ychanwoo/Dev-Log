const dayMs = 86400000;

// GitHub exposes the date and intensity on the cell, and the count on its
// associated tooltip. The document is ordered by weekday, not by date.
export function parseCalendar(html) {
  const heading = html.match(/<h2\b[^>]*id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\b/i);
  const counts = new Map();
  for (const [, attrs, count] of html.matchAll(/<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions? on /gi)) {
    const id = attrs.match(/\bfor="([^"]+)"/)?.[1];
    if (id) counts.set(id, count.toLowerCase() === "no" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1]);
    const level = Number(cell.match(/data-level="([0-4])"/)?.[1]);
    if (!date || !Number.isSafeInteger(count) || !Number.isInteger(level) || (count === 0) !== (level === 0)) {
      throw new Error("Incomplete GitHub contribution cell");
    }
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const total = days.reduce((sum, day) => sum + day.count, 0);
  if (!heading || total !== Number(heading[1].replaceAll(",", "")) || days.length < 365 || days.length > 372 ||
      days.some(({ date }, i) => Date.parse(date) !== Date.parse(days[0].date) + i * dayMs)) {
    throw new Error("Invalid GitHub contribution calendar");
  }
  return days;
}
