import Image from "next/image";

export default function BrandPortrait({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "about-portrait" : "mx-auto w-full max-w-[25rem] lg:mr-0"}>
      <div className="relative isolate aspect-square">
        <svg aria-hidden="true" className="absolute inset-0 size-full text-track" viewBox="0 0 420 420">
          <g transform="rotate(36 210 210)" fill="none" stroke="currentColor">
            {[0, 12, 24, 36, 48].map((offset) => (
              <rect
                key={offset}
                x={55 + offset}
                y={5 + offset}
                width={310 - 2 * offset}
                height={410 - 2 * offset}
                rx={155 - offset}
                strokeWidth={offset === 48 ? 3 : 1}
              />
            ))}
            <path d="M55 210h48m214 0h48" />
            <path d="M317 184h12m0 -14h12m0 -14h12m0 -14h12" strokeWidth="3" />
          </g>
        </svg>
        <div className="absolute inset-[15%] overflow-hidden rounded-full">
          <Image src="/profile.png" alt="우영찬 프로필 일러스트" fill sizes={compact ? "150px" : "(max-width: 1023px) 26vw, 280px"} priority />
        </div>
      </div>
      {!compact && <figcaption className="eyebrow mt-5 flex flex-wrap justify-between gap-2 border-t border-ink/30 pt-3" lang="en">
        <span>Youngchan Woo</span>
        <span>Running &amp; Data</span>
      </figcaption>}
    </figure>
  );
}
