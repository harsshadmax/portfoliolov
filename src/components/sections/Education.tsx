import { SectionTitle } from "../SectionTitle";
import { GraduationCap, Award, Cloud, Terminal } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    title: "Bachelor of Technology — Information Technology",
    org: "Sathyabama University",
    period: "2025 – 2029",
    status: "First-Year Student",
    desc: "Pursuing core IT fundamentals with a focus on cybersecurity, networks, and modern web technologies.",
  },
  {
    icon: Award,
    title: "CPT / Penetration Testing Certification",
    org: "Self-Study + Online Labs",
    period: "In Progress",
    status: "Active",
    desc: "Structured study path through penetration testing methodology, web exploitation, and reporting.",
  },
  {
    icon: Terminal,
    title: "Cybersecurity Self-Learning",
    org: "TryHackMe / HTB / Open Resources",
    period: "Ongoing",
    status: "Daily Practice",
    desc: "Hands-on CTFs, vulnerability labs, and OSINT exercises to sharpen offensive security skills.",
  },
  {
    icon: Cloud,
    title: "DevOps & AWS Cloud Fundamentals",
    org: "Self-Paced Learning",
    period: "Ongoing",
    status: "Building",
    desc: "Exploring cloud architecture, CI/CD, and deploying secure modern applications on AWS.",
  },
];

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <SectionTitle eyebrow="trace --route academic" title="Education & Learning" />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-[var(--neon-cyan)] to-transparent md:left-1/2" />

          <div className="space-y-10">
            {items.map((it, i) => (
              <div
                key={it.title}
                className={`relative grid gap-6 md:grid-cols-2 ${i % 2 ? "" : ""}`}
              >
                <div className="absolute left-4 top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_15px_var(--neon-cyan)] md:left-1/2" />
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:order-2 md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="mono text-xs uppercase tracking-widest neon-text-cyan">{it.period}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{it.status}</div>
                </div>
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:pr-12" : "md:order-2 md:pl-12"}`}>
                  <div className="glass-strong hover-lift rounded-2xl p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 text-[var(--neon-cyan)]">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold">{it.title}</h3>
                    </div>
                    <p className="text-sm font-semibold neon-text-purple">{it.org}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
