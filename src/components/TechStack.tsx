import Image from "next/image";
import { Map } from "lucide-react";

const groups = [
  ["Web", ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js"]],
  ["Data & AI", ["Python", "NumPy", "Pandas", "R", "Google Colab"]],
  ["Tools & Services", ["Git", "GitHub", "VS Code", "Figma", "Notion", "Postman", "Supabase"]],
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
    return <span aria-hidden="true" className="size-5 shrink-0" style={{
      mask: `url(/tech/marks/${mark[0]}.svg) center / contain no-repeat`, backgroundColor: mark[1],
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

export default function TechStack() {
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
