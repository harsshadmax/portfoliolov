import { SectionTitle } from "../SectionTitle";
import { ShieldCheck, Search, Rocket, Zap } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Web Application Security Testing",
    desc: "Identify security vulnerabilities and improve website security posture through structured assessments.",
  },
  {
    icon: Search,
    title: "OSINT Investigations",
    desc: "Gather, analyze, and interpret publicly available intelligence for research and cybersecurity purposes.",
  },
  {
    icon: Rocket,
    title: "Website Deployment",
    desc: "Deploy modern, performant websites using Vercel, Hostinger, and cloud platforms with CI/CD pipelines.",
  },
  {
    icon: Zap,
    title: "Vibe Coding",
    desc: "Rapidly build and ship creative projects using modern development tools and AI-assisted workflows.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="services.run" title="What I Offer" subtitle="Hands-on services I'm building expertise in." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="glass-strong hover-lift group relative overflow-hidden rounded-2xl p-6"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--neon-cyan)]/10 blur-3xl transition group-hover:bg-[var(--neon-purple)]/20" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 text-[var(--neon-cyan)] transition group-hover:scale-110">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <div className="mono mt-4 text-[10px] uppercase tracking-widest neon-text-green opacity-0 transition group-hover:opacity-100">
                  // ready to engage
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
