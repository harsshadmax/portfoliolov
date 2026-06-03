import { SectionTitle } from "../SectionTitle";
import { Briefcase, CheckCircle2 } from "lucide-react";

const activities = [
  "Cybersecurity Research",
  "Hands-on Security Learning",
  "Vulnerability Analysis",
  "Project Development",
  "Internship Preparation",
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <SectionTitle eyebrow="journey.log" title="Career Journey" subtitle="Where I am, and where I'm headed." />

        <div className="glass-strong relative overflow-hidden rounded-2xl p-8">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--neon-cyan)]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[var(--neon-purple)]/10 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center md:items-start">
              <div className="animate-pulse-glow flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-purple)] text-background">
                <Briefcase className="h-7 w-7" />
              </div>
              <div className="mono mt-3 text-xs neon-text-green">// active</div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold">
                <span className="gradient-text">Cybersecurity Researcher</span>
              </h3>
              <p className="mono text-xs uppercase tracking-widest text-muted-foreground">
                Student Researcher · 2025 — Present
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {activities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 neon-text-cyan" />
                    <span className="text-muted-foreground">{a}</span>
                  </li>
                ))}
              </ul>

              <div className="glass mt-6 rounded-xl p-4">
                <p className="mono mb-1 text-[10px] uppercase tracking-widest neon-text-cyan">// current goal</p>
                <p className="text-sm text-foreground">
                  Actively seeking <span className="neon-text-purple">cybersecurity internships</span> and
                  opportunities to gain practical industry experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
