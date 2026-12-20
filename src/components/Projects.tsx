import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import asicLayout from "@/assets/projects/asic-innovus-layout.jpg";
import sim2realTrajectory from "@/assets/projects/sim2real-trajectory.jpg";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string | React.ReactNode;
  tags: string[];
  image?: string;
  imageAlt?: string;
  delay: number;
}

const ProjectCard = ({ title, subtitle, description, tags, image, imageAlt, delay }: ProjectCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`break-inside-avoid mb-8 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <Card className="p-6 shadow-elegant transition-all duration-300 ease-out transform-gpu hover:-translate-y-1 hover:scale-[1.01] hover:shadow-deep group">
        <div className="space-y-3">
          {image && (
            <img
              src={image}
              alt={imageAlt ?? title}
              loading="lazy"
              className="w-full h-48 object-cover rounded-md border border-border"
            />
          )}
          <div>
            <h3 className="text-xl font-bold mb-1">{title}</h3>
            <p className="text-primary font-medium text-sm">{subtitle}</p>
          </div>

          <p className="text-muted-foreground leading-relaxed">{description}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="bg-accent/10 text-accent">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export const Projects = () => {
  const projects = [
    {
      group: "chip",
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
      group: "ml",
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
      title: "Installation Planning Software at Nuno Labs",
      subtitle: "Founder's Associate, CTO team • since Nov 2026",
      description: (
        <>
          At <a href="https://nuno-labs.de" target="_blank" rel="noopener noreferrer" className="text-primary underline">Nuno Labs</a> I build internal software for planning sensor installations
          and managing hardware, connected to ERPNext. I implement web interfaces and APIs with React/TypeScript
          and Python/FastAPI.
        </>
      ),
      tags: ["React", "TypeScript", "FastAPI", "ERPNext"],
    },
    {
      group: "sw",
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
      title: "Tutoring Platform for Independent Online Tutors",
      subtitle: "ENGIN 183E • UC Berkeley",
      description:
        "Developed a full-stack software solution for independent online tutors after 50+ customer interviews. Built the frontend and backend with Google Auth, Calendar integration, and OpenAI API features, and began working with beta users.",
      tags: ["Full-Stack", "Google Auth", "Calendar API", "OpenAI"],
    },
    {
      group: "sw",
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
      title: "AI Search & Learning Algorithms",
      subtitle: "CS 188 • UC Berkeley",
      description:
        "Implemented DFS, BFS, A*, minimax with alpha-beta pruning, Q-learning, and Bayes network inference with particle filtering. Comprehensive AI fundamentals project series.",
      tags: ["AI", "Machine Learning", "Python", "Algorithms"],
    },
    {
      group: "hw",
      title: "Hardware Engineering Projects",
      subtitle: "Independent Work",
      description:
        "Solar-powered climate control device, ballistic optimization trebuchet, and chemical propulsion rocket.",
      tags: ["Hardware", "Physics", "Design", "Prototyping"],
    },
  ];

  const groups = [
    { id: "chip", label: "Chip Design" },
    { id: "sw", label: "Software Engineering" },
    { id: "ml", label: "Machine Learning & Robotics" },
    { id: "hw", label: "Hardware & Embedded Systems" },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Projects <span className="text-accent">&</span> Research
          </h2>
        </div>

        <div className="space-y-16">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-2xl lg:text-3xl font-bold mb-8 border-b border-border pb-3">{group.label}</h3>
              <div className="columns-1 md:columns-2 gap-8">
                {projects
                  .filter((project) => project.group === group.id)
                  .map((project, index) => (
                    <ProjectCard key={project.title} {...project} delay={index * 150} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
