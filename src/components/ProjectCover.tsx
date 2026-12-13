import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Placeholder cover art, generated from the project so every card gets a
 * distinct image without any asset files. Set `project.image` to replace it
 * with a real screenshot.
 */

// Small deterministic PRNG so a project's art is stable between renders.
const seeded = (seed: string) => {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
};

type Motif = "network" | "waves" | "scatter" | "rings" | "blocks";

const motifFor = (platform: string): Motif => {
  const p = platform.toLowerCase();
  if (p.includes("rag") || p.includes("generative")) return "network";
  if (p.includes("nlp")) return "waves";
  if (p.includes("desktop")) return "rings";
  if (p.includes("backend") || p.includes("fastapi")) return "blocks";
  return "scatter";
};

const W = 400;
const H = 225;

const Motifs: Record<Motif, (r: () => number, a: string, b: string) => JSX.Element> = {
  network: (r, a, b) => {
    const nodes = Array.from({ length: 14 }, () => [30 + r() * (W - 60), 25 + r() * (H - 50)] as const);
    return (
      <g>
        {nodes.flatMap(([x1, y1], i) =>
          nodes.slice(i + 1).map(([x2, y2], j) =>
            Math.hypot(x2 - x1, y2 - y1) < 120 ? (
              <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={a} strokeOpacity={0.35} />
            ) : null,
          ),
        )}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 7 : 3.5} fill={i % 4 === 0 ? b : a} />
        ))}
      </g>
    );
  },
  waves: (r, a, b) => (
    <g fill="none" strokeWidth={2}>
      {Array.from({ length: 9 }, (_, i) => {
        const amp = 10 + r() * 22;
        const freq = 0.015 + r() * 0.02;
        const y0 = 30 + i * 20;
        const d = Array.from({ length: 41 }, (_, k) => {
          const x = (k / 40) * W;
          return `${k ? "L" : "M"}${x.toFixed(1)},${(y0 + Math.sin(x * freq + i) * amp).toFixed(1)}`;
        }).join("");
        return <path key={i} d={d} stroke={i % 3 === 0 ? b : a} strokeOpacity={0.3 + (i / 9) * 0.6} />;
      })}
    </g>
  ),
  scatter: (r, a, b) => {
    const pts = Array.from({ length: 60 }, () => {
      const x = 20 + r() * (W - 40);
      const above = r() > 0.5;
      const line = H - 30 - (x / W) * (H - 60);
      return [x, line + (above ? -1 : 1) * (8 + r() * 45), above] as const;
    });
    return (
      <g>
        <line x1={10} y1={H - 25} x2={W - 10} y2={35} stroke={a} strokeWidth={2} strokeDasharray="6 6" />
        {pts.map(([x, y, above], i) => (
          <circle key={i} cx={x} cy={y} r={4} fill={above ? b : a} fillOpacity={0.85} />
        ))}
      </g>
    );
  },
  rings: (r, a, b) => {
    const cx = W * (0.55 + r() * 0.2);
    const cy = H * 0.5;
    return (
      <g fill="none">
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={14 + i * 17}
            stroke={i % 3 === 0 ? b : a}
            strokeWidth={i === 0 ? 6 : 2}
            strokeOpacity={1 - i * 0.1}
            strokeDasharray={i % 2 ? `${4 + r() * 30} ${4 + r() * 12}` : undefined}
          />
        ))}
        <circle cx={cx} cy={cy} r={6} fill={b} />
      </g>
    );
  },
  blocks: (r, a, b) => (
    <g>
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 10 }, (_, col) => {
          const v = r();
          if (v < 0.3) return null;
          return (
            <rect
              key={`${row}-${col}`}
              x={22 + col * 37}
              y={20 + row * 32}
              width={28}
              height={22}
              rx={3}
              fill={v > 0.85 ? b : a}
              fillOpacity={v > 0.85 ? 1 : 0.25 + v * 0.4}
            />
          );
        }),
      )}
    </g>
  ),
};

interface ProjectCoverProps {
  project: Pick<Project, "slug" | "title" | "platform" | "image">;
  className?: string;
}

const ProjectCover = ({ project, className }: ProjectCoverProps) => {
  const frame = cn("aspect-video w-full overflow-hidden rounded-md border border-border", className);

  if (project.image) {
    return (
      <img src={project.image} alt={`${project.title} preview`} width={1280} height={720} loading="lazy" decoding="async" className={cn(frame, "object-cover object-left-top")} />
    );
  }

  const rand = seeded(project.slug);
  const hue = Math.floor(rand() * 360);
  const bg1 = `hsl(${hue} 45% 14%)`;
  const bg2 = `hsl(${(hue + 50) % 360} 50% 22%)`;
  const a = `hsl(${(hue + 160) % 360} 70% 70%)`;
  const b = `hsl(${(hue + 30) % 360} 90% 65%)`;
  const gid = `cover-${project.slug}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${project.title} cover art`} className={frame}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {Motifs[motifFor(project.platform)](rand, a, b)}
    </svg>
  );
};

export default ProjectCover;
