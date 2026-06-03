import { SectionTitle } from "../SectionTitle";
import { Shield, Cloud, Code2, Sparkles } from "lucide-react";

const groups = [
  {
    icon: Shield,
    title: "Cybersecurity",
    color: "var(--neon-cyan)",
    skills: [
      { name: "Penetration Testing", level: 65 },
      { name: "Web Application Security", level: 70 },
      { name: "OSINT Investigations", level: 80 },
      { name: "Network Security", level: 60 },
      { name: "Vulnerability Assessment", level: 65 },
      { name: "Security Research", level: 75 },
    ],
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    color: "var(--neon-purple)",
    skills: [
      { name: "AWS", level: 15 },
      { name: "Git & GitHub", level: 80 },
      { name: "Vercel Deployment", level: 85 },
      { name: "Hostinger Hosting", level: 70 },
      { name: "DevOps Practices", level: 50 },
    ],
  },
  {
    icon: Code2,
    title: "Programming",
    color: "var(--neon-green)",
    skills: [
      { name: "Python (Basic)", level: 40 },
      { name: "C Programming (Basic)", level: 45 },
      { name: "HTML / CSS / JS", level: 45 },
    ],
  },
  {
    icon: Sparkles,
    title: "Other Skills",
    color: "var(--neon-blue)",
    skills: [
      { name: "Website Deployment", level: 80 },
      { name: "Vibe Coding", level: 90 },
      { name: "Problem Solving", level: 80 },
      { name: "Research & Analysis", level: 85 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="absolute inset-0 cyber-grid opacity-20" />
      <div className="container relative mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="capabilities.exe" title="Skill Matrix" subtitle="A growing arsenal across offense, cloud, and code." />

        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className="glass-strong hover-lift rounded-2xl p-6">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ background: `linear-gradient(135deg, ${g.color}30, ${g.color}10)`, color: g.color }}
                >
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
              </div>
              <ul className="space-y-4">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="mono mb-1.5 flex justify-between text-xs">
                      <span className="text-foreground">{s.name}</span>
                      <span style={{ color: g.color }}>{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${s.level}%`,
                          background: `linear-gradient(90deg, ${g.color}, var(--neon-purple))`,
                          boxShadow: `0 0 10px ${g.color}`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
