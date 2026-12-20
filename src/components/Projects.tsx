import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import asicLayout from "@/assets/projects/asic-innovus-layout.jpg";
import sim2realTrajectory from "@/assets/projects/sim2real-trajectory.jpg";

type GroupId = "chip" | "sw" | "ml" | "hw";

interface Project {
  group: GroupId;
  short: string;
  title: string;
  subtitle: string;
  description: string | React.ReactNode;
  tags: string[];
  image?: string;
  imageAlt?: string;
}

const groups: { id: GroupId; label: string }[] = [
  { id: "chip", label: "Chip Design" },
  { id: "sw", label: "Software Engineering" },
  { id: "ml", label: "Machine Learning" },
  { id: "hw", label: "Hardware, Embedded Systems & Robotics" },
];

const projects: Project[] = [
  {
    group: "chip",
    short: "Bachelor Thesis",
    title: "Bachelor Thesis: Energy-Efficient AI Inference on Chiplets",
    subtitle: "TUM • Chair of Electronic Design Automation • in preparation",
    description: (
      <>
        Preparing my bachelor thesis at the{" "}
        <a href="https://www.ce.cit.tum.de/en/eda/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Chair of Electronic Design Automation</a> of Prof. Ulf
        Schlichtmann, supervised by Christopher Wolters. The work is about mapping and scheduling AI workloads
        on chiplet systems, and about lower bounds that show how close a schedule is to the best achievable
        energy and latency.
      </>
    ),
    tags: ["Chiplets", "Optimization", "Scheduling", "EDA"],
  },
  {
    group: "chip",
    short: "RISC-V ASIC",
    title: "RISC-V Processor with Caches",
    subtitle: "EECS 151 • UC Berkeley • Jan – May 2026",
    description:
      "Team project in the Berkeley ASIC lab, taking a pipelined RISC-V processor from SystemVerilog RTL through simulation, synthesis and place-and-route in the SkyWater 130 nm process. I implemented the register file and immediate generator, integrated the pipeline and compared cache variants with an automated experiment pipeline. Our design reached a 500% figure-of-merit increase.",
    tags: ["RISC-V", "SystemVerilog", "ASIC", "Cadence Innovus"],
    image: asicLayout,
    imageAlt: "Place-and-route layout in Cadence Innovus from the EECS 151 ASIC lab",
  },
  {
    group: "chip",
    short: "MACHT-AI Workshop",
    title: "MACHT-AI Workshop on TSMC 16 nm FinFET",
    subtitle: "TUM • Chair of AI Processor Design • July 2026",
    description: (
      <>
        One-week hands-on training with Prof. Hussam Amrouch at the{" "}
        <a href="https://www.ce.cit.tum.de/aipd/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Chair of AI Processor Design</a>. Ran the full RTL-to-GDS flow
        with synthesis, floorplanning, placement and routing, and practiced DRC/LVS, parasitic extraction and
        static timing analysis with Design Compiler, IC Compiler II and PrimeTime.
      </>
    ),
    tags: ["RTL-to-GDS", "FinFET", "Static Timing", "Synopsys"],
  },
  {
    group: "hw",
    short: "Sim-to-Real Research",
    title: "Sim-to-Real Validation Research",
    subtitle: "EECS 149 • UC Berkeley • Aug – Dec 2025",
    description: (
      <>
        Co-authored{" "}
        <a href="/Sim2Real_Research_Project_UC_Berkeley_2025.pdf" target="_blank" rel="noopener noreferrer" className="text-primary underline">
          Closing the Sim-to-Real Gap: Falsification-Driven Testing on a Pololu 3pi+ Robot
        </a>
        . We ran the same multi-waypoint navigation in Webots and on real hardware, varied terrain and
        speed, and used falsification to find the conditions where the simulation stops matching reality.
      </>
    ),
    tags: ["Robotics", "Formal Methods", "Webots", "Research"],
    image: sim2realTrajectory,
    imageAlt: "Tracked trajectory of the Pololu 3pi+ robot on the test track",
  },
  {
    group: "sw",
    short: "Nuno Labs",
    title: "Installation Planning & Agent Monitoring at Nuno Labs",
    subtitle: "Founder's Associate, CTO team • since Nov 2026",
    description: (
      <>
        At <a href="https://nuno-labs.de" target="_blank" rel="noopener noreferrer" className="text-primary underline">Nuno Labs</a> I build
        internal software for planning sensor installations and managing hardware, connected to ERPNext, with
        React/TypeScript and Python/FastAPI. I also built an agent harness that runs a headless AI agent on
        Google Cloud to monitor our sensor hubs and backend systems, read their error logs and report what it
        finds.
      </>
    ),
    tags: ["React", "FastAPI", "ERPNext", "AI Agents"],
  },
  {
    group: "sw",
    short: "LabPilot",
    title: "LabPilot: AI Research Automation",
    subtitle: "Hack-Nation Venture Track • Apr – Aug 2026",
    description: (
      <>
        At the 5th <a href="https://hack-nation.ai" target="_blank" rel="noopener noreferrer" className="text-primary underline">Hack-Nation</a> AI hackathon we built an agentic web app that helps
        plan biology lab experiments with references, timelines, budgets and protocols. Our team was accepted
        into the Venture Track incubation program as one of 30 teams out of 1,400 participants.
      </>
    ),
    tags: ["LLM Agents", "React", "Node.js", "Hackathon"],
  },
  {
    group: "sw",
    short: "Tutoring Platform",
    title: "Tutoring Platform for Independent Online Tutors",
    subtitle: "ENGIN 183E • UC Berkeley",
    description:
      "Developed a full-stack software solution for independent online tutors after 50+ customer interviews. Built the frontend and backend with Google Auth, Calendar integration, and OpenAI API features, and began working with beta users.",
    tags: ["Full-Stack", "Google Auth", "Calendar API", "OpenAI"],
  },
  {
    group: "sw",
    short: "Tube Mill Control",
    title: "Website for Tube Mill Control",
    subtitle: "Client project • 2026",
    description: (
      <>
        Designed and developed the website of{" "}
        <a href="https://www.tubemillcontrol.de" target="_blank" rel="noopener noreferrer" className="text-primary underline">Tube Mill Control GmbH</a>, a provider of inline weld seam monitoring,
        end to end: frontend and Node.js backend with employee login, content management and a download area,
        followed by testing and handover.
      </>
    ),
    tags: ["Node.js", "Web Development", "CMS"],
  },
  {
    group: "hw",
    short: "Embedded Systems",
    title: "Embedded Cyber-Physical Systems",
    subtitle: "EECS 149 • UC Berkeley",
    description: (
      <>
        Programmed{" "}
        <a href="https://www.lf-lang.org/embedded-lab/index.html" target="_blank" rel="noopener noreferrer" className="text-primary underline">embedded systems in C and Lingua Franca</a>{" "}
        on the Pololu 3pi+ 2040 and Raspberry Pi Pico: sensors, actuators, state machines and PID control.
      </>
    ),
    tags: ["Embedded Systems", "C", "Lingua Franca", "PID Control"],
  },
  {
    group: "sw",
    short: "BJC Teacher Tracker",
    title: "BJC Teacher Tracker Rails Project",
    subtitle: "CS 169L • UC Berkeley",
    description: (
      <>
        Worked on{" "}
        <a href="https://github.com/beautyjoy/BJC-Teacher-Tracker" target="_blank" rel="noopener noreferrer" className="text-primary underline">BJC Teacher Tracker</a>
        , a Ruby on Rails curriculum management system for UC Berkeley. Practiced maintainable team software through code review,
        automated testing, feature flags, documentation, and legacy-code integration.
      </>
    ),
    tags: ["Ruby on Rails", "Testing", "Feature Flags", "Team Software"],
  },
  {
    group: "ml",
    short: "AI Search & Learning",
    title: "AI Search & Learning Algorithms",
    subtitle: "CS 188 • UC Berkeley",
    description:
      "Implemented DFS, BFS, A*, minimax with alpha-beta pruning, Q-learning, and Bayes network inference with particle filtering. Comprehensive AI fundamentals project series.",
    tags: ["AI", "Machine Learning", "Python", "Algorithms"],
  },
  {
    group: "hw",
    short: "Hardware Builds",
    title: "Hardware Engineering Projects",
    subtitle: "Independent Work",
    description:
      "Solar-powered climate control device, ballistic optimization trebuchet, and chemical propulsion rocket.",
    tags: ["Hardware", "Physics", "Design", "Prototyping"],
  },
];


const ProjectDetails = ({ project }: { project: Project }) => (
  <div className="space-y-3 text-left">
    {project.image && (
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        loading="lazy"
        className="w-full h-36 object-cover rounded-md border border-border"
      />
    )}
    <div>
      <h3 className="text-lg font-bold leading-snug mb-1">{project.title}</h3>
      <p className="text-primary font-medium text-xs">{project.subtitle}</p>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
    <div className="flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <Badge key={tag} variant="secondary" className="bg-accent/10 text-accent">
          {tag}
        </Badge>
      ))}
    </div>
  </div>
);

type Pt = { x: number; y: number };
type Size = { w: number; h: number };

const ROOT = "root";
const groupKey = (id: GroupId) => `group:${id}`;
const allIds = [ROOT, ...groups.map((g) => groupKey(g.id)), ...projects.map((p) => p.title)];
const links: [string, string][] = [
  ...projects.map((p) => [groupKey(p.group), p.title] as [string, string]),
];

// Small force layout: springs along links, rectangle-aware repulsion between all nodes,
// the title fixed at the top, and an expanded card held in place so the rest moves away from it.
const computeLayout = (width: number, sizes: Record<string, Size>, fixed: Record<string, Pt>) => {
  const size = (id: string) => sizes[id] ?? { w: 120, h: 32 };
  const pos: Record<string, Pt> = {};
  const rootH = size(ROOT).h;
  const top = rootH / 2 + 8;
  pos[ROOT] = { x: width / 2, y: top };
  groups.forEach((g, i) => {
    pos[groupKey(g.id)] = { x: (width * (i + 0.5)) / groups.length, y: top + 120 };
  });
  groups.forEach((g, i) => {
    const members = projects.filter((p) => p.group === g.id);
    const gx = (width * (i + 0.5)) / groups.length;
    members.forEach((p, k) => {
      pos[p.title] = { x: gx + (k - (members.length - 1) / 2) * 60, y: top + 260 + k * 70 };
    });
  });
  Object.entries(fixed).forEach(([id, pt]) => {
    const { w, h } = size(id);
    pos[id] = {
      x: Math.min(width - w / 2 - 4, Math.max(w / 2 + 4, pt.x)),
      y: Math.max(rootH + 40 + h / 2, pt.y),
    };
  });

  const ids = allIds;
  const rowY = top + 120;
  const isGroup = (id: string) => id.startsWith("group:");
  const iterations = 400;
  for (let it = 0; it < iterations; it++) {
    const force: Record<string, Pt> = {};
    ids.forEach((id) => (force[id] = { x: 0, y: 0 }));

    for (const [a, b] of links) {
      const dx = pos[b].x - pos[a].x;
      const dy = pos[b].y - pos[a].y;
      const d = Math.max(Math.hypot(dx, dy), 1);
      const rest = a === ROOT ? 190 : 110 + (size(b).h + size(b).w) / 6;
      const f = 0.06 * (d - rest);
      force[a].x += (f * dx) / d;
      force[a].y += (f * dy) / d;
      force[b].x -= (f * dx) / d;
      force[b].y -= (f * dy) / d;
    }

    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = ids[i];
        const b = ids[j];
        const dx = pos[b].x - pos[a].x || 0.01 * (j - i);
        const dy = pos[b].y - pos[a].y || 0.01;
        const d = Math.max(Math.hypot(dx, dy), 1);
        const charge = 40000 / (d * d);
        force[a].x -= (charge * dx) / d;
        force[a].y -= (charge * dy) / d;
        force[b].x += (charge * dx) / d;
        force[b].y += (charge * dy) / d;
        const pad = 28;
        const ox = (size(a).w + size(b).w) / 2 + pad - Math.abs(dx);
        const oy = (size(a).h + size(b).h) / 2 + pad - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) {
            const s = Math.sign(dx) * ox * 0.5;
            force[a].x -= s;
            force[b].x += s;
          } else {
            const s = Math.sign(dy) * oy * 0.5;
            force[a].y -= s;
            force[b].y += s;
          }
        }
      }
    }

    groups.forEach((g, i) => {
      const id = groupKey(g.id);
      force[id].x += 0.25 * ((width * (i + 0.5)) / groups.length - pos[id].x);
    });
    for (const p of projects) {
      const g = pos[groupKey(p.group)];
      const minY = g.y + 70;
      if (pos[p.title].y < minY) force[p.title].y += 0.5 * (minY - pos[p.title].y);
      force[p.title].x += 0.08 * (g.x - pos[p.title].x);
    }

    const step = 0.9 * (1 - it / iterations) + 0.05;
    for (const id of ids) {
      if (id === ROOT || fixed[id]) continue;
      const { w, h } = size(id);
      const fx = Math.max(-40, Math.min(40, force[id].x));
      const fy = Math.max(-40, Math.min(40, force[id].y));
      pos[id].x = Math.min(width - w / 2 - 4, Math.max(w / 2 + 4, pos[id].x + fx * step));
      pos[id].y = Math.max(rootH + 40 + h / 2, pos[id].y + fy * step);
      if (isGroup(id)) pos[id].y = rowY;
    }
  }
  // Final pass: separate any boxes that still overlap, without the other forces.
  for (let it = 0; it < 300; it++) {
    let moved = false;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = ids[i];
        const b = ids[j];
        const dx = pos[b].x - pos[a].x || 0.01;
        const dy = pos[b].y - pos[a].y || 0.01;
        const pad = 16;
        const ox = (size(a).w + size(b).w) / 2 + pad - Math.abs(dx);
        const oy = (size(a).h + size(b).h) / 2 + pad - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        moved = true;
        const aStays = a === ROOT || isGroup(a);
        const bStays = b === ROOT || isGroup(b);
        const shareA = aStays ? 0 : bStays ? 1 : 0.5;
        const shareB = bStays ? 0 : aStays ? 1 : 0.5;
        const bothRow = isGroup(a) && isGroup(b);
        if (bothRow || (ox < oy && !(a === ROOT || b === ROOT))) {
          const sx = Math.sign(dx) * ox;
          pos[a].x -= sx * (bothRow ? 0.5 : shareA);
          pos[b].x += sx * (bothRow ? 0.5 : shareB);
        } else {
          const sy = Math.sign(dy) * oy;
          pos[a].y -= sy * shareA;
          pos[b].y += sy * shareB;
        }
        for (const id of [a, b]) {
          const { w, h } = size(id);
          pos[id].x = Math.min(width - w / 2 - 4, Math.max(w / 2 + 4, pos[id].x));
          if (id !== ROOT) pos[id].y = Math.max(rootH + 40 + h / 2, pos[id].y);
          const project = projects.find((p) => p.title === id);
          if (project) {
            const g = groupKey(project.group);
            pos[id].y = Math.max(pos[g].y + (size(g).h + h) / 2 + 24, pos[id].y);
          }
        }
      }
    }
    if (!moved) break;
  }
  const height = Math.max(...ids.map((id) => pos[id].y + size(id).h / 2)) + 24;
  return { pos, height };
};

const curve = (a: Pt, ah: number, b: Pt, bh: number) => {
  const down = b.y >= a.y;
  const y1 = a.y + (down ? ah / 2 : -ah / 2);
  const y2 = b.y + (down ? -bh / 2 : bh / 2);
  const my = (y1 + y2) / 2;
  return `M ${a.x} ${y1} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${y2}`;
};

const ProjectGraph = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [width, setWidth] = useState(0);
  const [sizes, setSizes] = useState<Record<string, Size>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [pos, setPos] = useState<Record<string, Pt> | null>(null);
  const [height, setHeight] = useState(700);
  const posRef = useRef<Record<string, Pt> | null>(null);
  const hoverTimer = useRef<number>();
  const frame = useRef<number>();
  const [peeked, setPeeked] = useState<Record<string, boolean>>({});
  const peekTimers = useRef<Record<string, number>>({});

  const open = hovered ?? pinned;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const close = () => {
      window.clearTimeout(hoverTimer.current);
      setPinned(null);
      setHovered(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  // Measure every node after each render; a change in size triggers a new layout.
  useLayoutEffect(() => {
    let changed = false;
    const next: Record<string, Size> = { ...sizes };
    for (const id of allIds) {
      const el = nodeRefs.current[id];
      if (!el) continue;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!next[id] || Math.abs(next[id].w - w) > 1 || Math.abs(next[id].h - h) > 1) {
        next[id] = { w, h };
        changed = true;
      }
    }
    if (changed) setSizes(next);
  });

  const animateTo = useCallback((target: Record<string, Pt>) => {
    const from = posRef.current;
    window.cancelAnimationFrame(frame.current ?? 0);
    if (!from) {
      posRef.current = target;
      setPos(target);
      return;
    }
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const cur: Record<string, Pt> = {};
      for (const id of allIds) {
        const a = from[id] ?? target[id];
        cur[id] = { x: a.x + (target[id].x - a.x) * e, y: a.y + (target[id].y - a.y) * e };
      }
      posRef.current = cur;
      setPos(cur);
      if (t < 1) frame.current = window.requestAnimationFrame(tick);
    };
    frame.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!width || allIds.some((id) => !sizes[id])) return;
    const fixed: Record<string, Pt> = {};
    if (open && posRef.current) fixed[open] = posRef.current[open];
    const result = computeLayout(width, sizes, fixed);
    setHeight(result.height);
    animateTo(result.pos);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, sizes, open]);

  // A quick pass over a leaf gives it a small preview that lingers for a moment;
  // resting on it (or clicking) opens the full card.
  const enter = (id: string) => {
    window.clearTimeout(peekTimers.current[id]);
    setPeeked((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    window.clearTimeout(hoverTimer.current);
    if (hovered === id) return;
    hoverTimer.current = window.setTimeout(() => setHovered(id), 900);
  };
  const leave = (id: string) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setHovered(null), 300);
    window.clearTimeout(peekTimers.current[id]);
    peekTimers.current[id] = window.setTimeout(
      () => setPeeked((prev) => ({ ...prev, [id]: false })),
      1600,
    );
  };

  const at = (id: string) => pos?.[id] ?? { x: width / 2, y: 40 };
  const sz = (id: string) => sizes[id] ?? { w: 0, h: 0 };

  return (
    <div
      ref={containerRef}
      className="relative w-full transition-[height] duration-[1400ms] ease-in-out"
      style={{ height, visibility: pos ? "visible" : "hidden" }}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        {links.map(([a, b]) => {
          return (
            <path
              key={`${a}-${b}`}
              d={curve(at(a), sz(a).h, at(b), sz(b).h)}
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeOpacity={0.18}
              strokeWidth={1}
            />
          );
        })}
      </svg>

      <div
        ref={(el) => (nodeRefs.current[ROOT] = el)}
        className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
        style={{ left: at(ROOT).x, top: at(ROOT).y }}
      >
        <h2 className="text-4xl lg:text-5xl font-bold px-4">
          Projects <span className="text-accent">&</span> Research
        </h2>
      </div>

      {groups.map((g) => (
        <div
          key={g.id}
          ref={(el) => (nodeRefs.current[groupKey(g.id)] = el)}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-card px-4 py-2 text-sm font-bold shadow-elegant"
          style={{ left: at(groupKey(g.id)).x, top: at(groupKey(g.id)).y }}
        >
          {g.label}
        </div>
      ))}

      {projects.map((p) => {
        const isOpen = open === p.title;
        return (
          <div
            key={p.title}
            ref={(el) => (nodeRefs.current[p.title] = el)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: at(p.title).x, top: at(p.title).y, zIndex: isOpen ? 20 : 10 }}
            onMouseEnter={() => enter(p.title)}
            onMouseLeave={() => leave(p.title)}
            onClick={(e) => {
              e.stopPropagation();
              window.clearTimeout(hoverTimer.current);
              setPinned(p.title);
              setHovered(null);
            }}
          >
            {isOpen ? (
              <div className="w-80 bg-card p-5 shadow-elegant cursor-default animate-in fade-in zoom-in-95 duration-1000">
                <ProjectDetails project={p} />
              </div>
            ) : (
              <button
                type="button"
                className={`relative block whitespace-nowrap px-2 py-1 text-sm transition-all duration-500 ease-out ${
                  peeked[p.title]
                    ? "scale-125 bg-card text-foreground shadow-elegant"
                    : "bg-background text-muted-foreground"
                }`}
                aria-label={`Show ${p.title}`}
              >
                {p.short}
                <span
                  className={`pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap pt-1 text-[11px] text-muted-foreground transition-opacity duration-500 ${
                    peeked[p.title] ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {p.subtitle}
                </span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

const ProjectList = () => (
  <div className="space-y-12">
    <h2 className="text-4xl font-bold text-center">
      Projects <span className="text-accent">&</span> Research
    </h2>
    {groups.map((g) => (
      <div key={g.id}>
        <h3 className="text-2xl font-bold mb-6 border-b border-border pb-3">{g.label}</h3>
        <div className="space-y-6">
          {projects
            .filter((p) => p.group === g.id)
            .map((p) => (
              <div key={p.title} className="bg-card p-5 shadow-elegant">
                <ProjectDetails project={p} />
              </div>
            ))}
        </div>
      </div>
    ))}
  </div>
);

export const Projects = () => (
  <section id="projects" className="px-6 py-20">
    <div className="container max-w-6xl">
      <div className="hidden lg:block">
        <ProjectGraph />
      </div>
      <div className="lg:hidden">
        <ProjectList />
      </div>
    </div>
  </section>
);
