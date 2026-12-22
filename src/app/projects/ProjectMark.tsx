import { Footprints, MapPinned, ShoppingBag, Activity, MapPin } from "lucide-react";
import type { ProjectSlug } from "@/lib/projects";

const marks = {
  shoeplan: [Footprints, "bg-lane"],
  "bomnae-masil": [MapPinned, "bg-[#dfd29c]"],
  hobbism: [ShoppingBag, "bg-[#dbd4e4]"],
  traini: [Activity, "bg-mist"],
  pinwish: [MapPin, "bg-[#e9c4b6]"],
} as const;

export function ProjectMark({ slug }: { slug: ProjectSlug }) {
  const [Icon, tone] = marks[slug];
  return (
    <div aria-hidden="true" className={`relative grid aspect-[2/1] place-items-center overflow-hidden ${tone}`}>
      {[40, 52, 64, 76, 88].map((size) => (
        <span key={size} className="absolute aspect-square rounded-full border border-ink/20"
          style={{ width: size + "%" }} />
      ))}
      <Icon className="size-1/2" strokeWidth={1.15} />
    </div>
  );
}
