import snapshot from "@/content/github-calendar.json";
import { parseCalendar } from "./contributions.mjs";

export type Contribution = (typeof snapshot)[number];

export async function getCalendar(): Promise<{ days: Contribution[]; archived: boolean }> {
  try {
    // Fetch only what a signed-out visitor can see. Never forward cookies or tokens.
    const response = await fetch("https://github.com/users/ychanwoo/contributions", {
      headers: { "Accept-Language": "en-US", Accept: "text/html" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) return { days: parseCalendar(await response.text()), archived: false };
  } catch {
    // A timeout or an upstream markup change must not take down the home page.
  }
  return { days: snapshot, archived: true };
}
