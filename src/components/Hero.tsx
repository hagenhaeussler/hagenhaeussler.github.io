import profileImage from "@/assets/profile.jpg";
import { Mail, Linkedin, Moon, Sun, Github } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setMounted(true);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
              Hagen{" "}
              <span className="text-xl lg:text-2xl">Haeussler/Häußler</span>
            </h1>

            <div className="space-y-4 mt-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm an Engineering Science student at the{" "}
                <a href="https://www.tum.de/en/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Technical University of Munich</a>, graduating in March 2027,
                with a focus on integrated circuit design, embedded systems and control theory. I'm preparing my
                bachelor thesis at the{" "}
                <a href="https://www.ce.cit.tum.de/en/eda/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Chair of Electronic Design Automation</a>{" "}
                on energy-efficient AI inference on chiplet systems.
              </p>
              <p>
                From August 2025 to May 2026 I studied electrical engineering and computer science at{" "}
                <a href="https://www.berkeley.edu" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">UC Berkeley</a> as a visiting student, fully funded by the{" "}
                <a href="https://www.studienstiftung.de/en" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Studienstiftung des deutschen Volkes</a>. There my team won
                the EECS 151 ASIC project competition. Since November 2026 I work as a Founder's Associate in the
                CTO team of <a href="https://nuno-labs.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Nuno Labs</a>.
              </p>
              <p>
                Before university I graduated from the{" "}
                <a href="https://www.georg-cantor-gymnasium.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Georg-Cantor-Gymnasium</a> in Halle (Saale) with an
                Abitur of 1.0 and spent an exchange year at{" "}
                <a href="https://www.parkerschoolhawaii.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Parker School</a> in Hawaii. Outside of engineering I hold
                a black belt in judo and serve on the board of the{" "}
                <a href="https://www.agv-muenchen.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Akademischer Gesangverein München</a>.
              </p>
              <p>
                I'm passionate about application-specific integrated circuits, machine learning in cyber-physical
                systems, robots and full-stack software development.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="mailto:hagen.haeussler@gmx.de"
                className="round-control w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/hagen-häußler-6bb293289"
                target="_blank"
                rel="noopener noreferrer"
                className="round-control w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/hagenhaeussler"
                target="_blank"
                rel="noopener noreferrer"
                className="round-control w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="round-control w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors ml-2"
                aria-label="Toggle theme"
              >
                {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
              </button>
            </div>
          </div>

          <div
            className={`flex justify-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-accent blur-3xl opacity-20 animate-pulse" />
              <img
                src={profileImage}
                alt="Hagen Häußler"
                className="relative shadow-elegant w-full max-w-md object-cover aspect-square"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
