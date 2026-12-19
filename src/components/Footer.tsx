import { ArrowUp, ArrowUpRight } from "lucide-react";

const profiles = [
  { name: "GitHub", href: "https://github.com/ychanwoo" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/youngchan-woo/" },
];

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-18 bg-ink px-gutter text-paper">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8 py-section">
          <div className="min-w-0">
            <h2 className="eyebrow mb-5 text-lane" lang="en">Contact</h2>
            <a href="mailto:wooych4931@gmail.com" className="display-font inline-flex items-center gap-2 text-[clamp(1.25rem,5.5vw,4rem)] tracking-tight hover:text-lane">
              wooych4931@gmail.com <ArrowUpRight size="0.8em" aria-hidden="true" />
            </a>
          </div>
          <div className="flex gap-6">
            {profiles.map(({ name, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-lane">
                {name}<span className="sr-only"> (새 탭)</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/25 py-6 text-xs">
          <p>© {new Date().getFullYear()} Youngchan Woo</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-lane">
            맨 위로 <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
