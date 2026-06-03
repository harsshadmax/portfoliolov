import { SectionTitle } from "../SectionTitle";
import { Brain, Shield, Search, Cloud, Code2, Puzzle, BookOpen, Target } from "lucide-react";
import { profile } from "@/data/profile";

const highlights = [
  { icon: Shield, label: "Cybersecurity Enthusiast" },
  { icon: Search, label: "OSINT Specialist" },
  { icon: Target, label: "Future Red Team Operator" },
  { icon: Cloud, label: "Cloud & DevOps Learner" },
  { icon: Code2, label: "Vibe Coder" },
  { icon: Puzzle, label: "Problem Solver" },
  { icon: BookOpen, label: "Continuous Learner" },
  { icon: Brain, label: "Security Researcher" },
];

const stats = profile.stats;

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="whoami" title="About Me" subtitle="Decrypting passion, one packet at a time." />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="glass-strong rounded-2xl p-8">
            <p className="mono mb-3 text-xs neon-text-green">$ cat profile.md</p>
            <p className="leading-relaxed text-muted-foreground">
              I am a first-year <span className="text-foreground font-semibold">B.Tech Information Technology</span> student at
              Sathyabama University with a strong passion for cybersecurity, ethical hacking, and philosophy. My goal
              is to become a <span className="neon-text-cyan">professional penetration tester</span> and{" "}
              <span className="neon-text-purple">red team operator</span>. I actively build cybersecurity projects,
              explore web security vulnerabilities, perform OSINT research, and continuously improve my technical
              skills through hands-on learning and certifications.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass hover-lift rounded-xl p-4 text-center"
                >
                  <div className="font-display text-2xl font-bold gradient-text md:text-3xl">{s.value}</div>
                  <div className="mono mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="glass hover-lift flex items-center gap-3 rounded-xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 text-[var(--neon-cyan)]">
                  <h.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
