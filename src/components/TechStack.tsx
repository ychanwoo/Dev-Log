import Image from "next/image";
import { Map } from "lucide-react";

const groups = [
  ["Frontend", ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js"]],
  ["Data & AI", ["Python", "NumPy", "Pandas", "R", "Google Colab"]],
  ["Tools & Services", ["Git", "GitHub", "VS Code", "Figma", "Notion", "Postman", "Supabase", "Node.js"]],
] as const;

const marks: Record<string, [string, string]> = {
  GitHub: ["github", "#222"],
  "Google Colab": ["googlecolab", "#d88900"],
  Notion: ["notion", "#222"],
  Postman: ["postman", "#e54e21"],
  Supabase: ["supabase", "#159765"],
  "ONNX Runtime": ["onnx", "#18345b"],
  YOLO26s: ["yolo", "#3267cf"],
  FastAPI: ["fastapi", "#008c7e"],
  Expo: ["expo", "#15212f"],
  "Kakao Maps": ["kakao", "#482b14"],
  Vercel: ["vercel", "#161616"],
  "Garmin FIT": ["garmin", "#1b6590"],
  Vite: ["vite", "#8061d9"],
  AWS: ["amazonwebservices", "#29374a"],
};

const files: Record<string, string> = {
  "VS Code": "vscode.svg",
  "Next.js": "nextjs.png",
  "Node.js": "node.png",
  "React Native": "react.png",
  "Tailwind CSS": "tailwindcss.png",
};

function ToolIcon({ name }: { name: string }) {
  const mark = marks[name];
  if (mark) {
    return <span aria-hidden="true" className="tool-mark size-5 shrink-0 bg-current" style={{
      mask: `url(/tech/marks/${mark[0]}.svg) center / contain no-repeat`, color: mark[1],
    }} />;
  }
  if (name === "GeoJSON") return <Map size={20} aria-hidden="true" className="text-track" />;
  const file = files[name] ?? name.toLowerCase() + ".png";
  return <Image alt="" src={`/tech/${file}`} width={20} height={20} className="size-5 object-contain" />;
}

export function Tools({ items }: { items: readonly string[] }) {
  return (
    <ul className="tools flex flex-wrap gap-x-5 gap-y-3 text-sm" lang="en">
      {items.map(name => (
        <li key={name} className="inline-flex items-center gap-2">
          <ToolIcon name={name} />{name}
        </li>
      ))}
    </ul>
  );
}

function StackGrid({ items }: { items: readonly string[] }) {
  const accents = ["#d8a8a2", "#c7b77e", "#c8c1d2", "#b8c7c0", "#d7c788", "#cfb5b0", "#bfc8d6"];
  return <ul data-scroll-focus="" lang="en" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
    {items.map((tech, index) => <li key={tech} className="skill-card group relative min-h-36 overflow-hidden rounded-xl border border-black/10 bg-[#faf8f4] p-4 shadow-[3px_4px_0_rgba(32,32,39,0.12)] transition-shadow hover:shadow-[6px_8px_0_rgba(32,32,39,0.17)]">
      <div className="absolute -right-5 -top-7 h-22 w-22 rounded-full opacity-55 blur-[1px]" style={{ backgroundColor: accents[index % accents.length] }} />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/65 shadow-sm"><ToolIcon name={tech} /></div><span className="text-[0.62rem] tracking-[0.16em] text-muted">{String(index + 1).padStart(2, "0")}</span></div>
        <div><div className="mb-2 h-px w-full bg-black/10"><div className="h-px w-2/3 bg-ink/50 transition-all duration-300 group-hover:w-full" /></div><span className="text-sm font-medium text-ink">{tech}</span></div>
      </div>
    </li>)}
  </ul>;
}

export default function TechStack({ cards = false }: { cards?: boolean }) {
  if (cards) return (
    <div className="mt-8 space-y-10">
      {groups.map(([title, items]) => (
        <div key={title}>
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="display-font text-2xl">{title}</h3>
            <span className="text-xs text-muted">01 — {String(items.length).padStart(2, "0")}</span>
          </div>
          <StackGrid items={items} />
        </div>
      ))}
    </div>
  );
  return (
    <div className="space-y-8">
      {groups.map(([title, items]) => (
        <div key={title}>
          <h3 lang="en" className="eyebrow mb-4 text-track">{title}</h3>
          <Tools items={items} />
        </div>
      ))}
    </div>
  );
}
