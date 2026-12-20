import { useEffect, useState } from "react";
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

const groups: { id: GroupId; label: string; x: number; y: number }[] = [
  { id: "chip", label: "Chip Design", x: 270, y: 220 },
  { id: "sw", label: "Software Engineering", x: 730, y: 220 },
  { id: "ml", label: "Machine Learning", x: 270, y: 560 },
  { id: "hw", label: "Hardware, Embedded Systems & Robotics", x: 730, y: 560 },
];

// Graph coordinates live in a 1000 x 780 box.
const W = 1000;
const H = 780;
const CENTER = { x: 500, y: 390 };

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
    title: "RISC-V Processor with Caches: ASIC Competition Winner",
    subtitle: "EECS 151 • UC Berkeley • Jan – May 2026",
    description:
      "Team project in the Berkeley ASIC lab, taking a pipelined RISC-V processor from SystemVerilog RTL through simulation, synthesis and place-and-route in the SkyWater 130 nm process. I implemented the register file and immediate generator, integrated the pipeline and compared cache variants with an automated experiment pipeline. Our design reached a 500% figure-of-merit increase and won first place among 30+ teams.",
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


const layout = () => {
  const positions: Record<string, { x: number; y: number }> = {};
  for (const group of groups) {
    const members = projects.filter((p) => p.group === group.id);
    const base = Math.atan2(group.y - CENTER.y, group.x - CENTER.x);
    const spread = members.length > 3 ? (32 * Math.PI) / 180 : (42 * Math.PI) / 180;
    const radius = members.length > 3 ? 175 : 160;
    members.forEach((p, k) => {
      const angle = base + (k - (members.length - 1) / 2) * spread;
      positions[p.title] = {
        x: group.x + radius * Math.cos(angle),
        y: group.y + radius * Math.sin(angle),
      };
    });
  }
  return positions;
};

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

const ProjectGraph = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const positions = layout();

  useEffect(() => {
    const close = () => {
      setPinned(null);
      setHovered(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const active = hovered ?? pinned;
  const activeGroup = active ? projects.find((p) => p.title === active)?.group : undefined;
  const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
        {groups.map((g) => (
          <line
            key={g.id}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={g.x}
            y2={g.y}
            stroke="hsl(var(--foreground))"
            strokeOpacity={activeGroup === g.id ? 0.7 : 0.25}
            strokeWidth={1}
          />
        ))}
        {projects.map((p) => {
          const g = groups.find((group) => group.id === p.group)!;
          const pos = positions[p.title];
          return (
            <line
              key={p.title}
              x1={g.x}
              y1={g.y}
              x2={pos.x}
              y2={pos.y}
              stroke="hsl(var(--foreground))"
              strokeOpacity={active === p.title ? 0.7 : 0.15}
              strokeWidth={1}
            />
          );
        })}
      </svg>

      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
        style={pct(CENTER.x, CENTER.y)}
      >
        <h2 className="text-3xl lg:text-4xl font-bold whitespace-nowrap bg-background px-4 py-2">
          Projects <span className="text-accent">&</span> Research
        </h2>
      </div>

      {groups.map((g) => (
        <div
          key={g.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap"
          style={pct(g.x, g.y)}
        >
          <div className="bg-card px-4 py-2 text-sm font-bold shadow-elegant">
            {g.label}
          </div>
        </div>
      ))}

      {projects.map((p) => {
        const pos = positions[p.title];
        const open = active === p.title;
        const left = pos.x < CENTER.x;
        const top = pos.y < CENTER.y;
        return (
          <div
            key={p.title}
            className="absolute"
            style={{ ...pct(pos.x, pos.y), zIndex: open ? 30 : 10 }}
            onMouseEnter={() => setHovered(p.title)}
            onMouseLeave={() => setHovered(null)}
            onClick={(e) => {
              e.stopPropagation();
              setPinned(p.title);
            }}
          >
            {open ? (
              <div
                className="w-80 bg-card p-5 shadow-deep cursor-default"
                style={{
                  transform: `translate(${left ? "-20%" : "-80%"}, ${top ? "-24px" : "calc(-100% + 24px)"})`,
                }}
              >
                <ProjectDetails project={p} />
              </div>
            ) : (
              <button
                type="button"
                className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-background px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                aria-label={`Show ${p.title}`}
              >
                {p.short}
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
  <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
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
