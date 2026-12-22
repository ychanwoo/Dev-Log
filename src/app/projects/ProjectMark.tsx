import Image from "next/image";
import type { ProjectSlug } from "@/lib/projects";

export function ProjectMark({ slug }: { slug: ProjectSlug }) {
  return (
    <div aria-hidden="true" className={`project-cover cover-${slug} relative aspect-[2/1] overflow-hidden`}>
      {slug === "hobbism" ? (
        <>
          <Image className="bear" src="/projects/bear.webp" width={1159} height={1208} alt="" />
          <Image className="bear" src="/projects/bear.webp" width={1159} height={1208} alt="" />
          <Image className="w-[38%]" src="/projects/hobbism.webp" width={736} height={289} alt="" />
          <span>취미 쇼핑 &amp; 커뮤니티 서비스를 한 곳에서!</span>
        </>
      ) : (
        <Image src={`/projects/${slug}.webp`} alt="" fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover" />
      )}
    </div>
  );
}
