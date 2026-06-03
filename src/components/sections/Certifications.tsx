import { SectionTitle } from "../SectionTitle";
import { Award, Lock } from "lucide-react";

const certs = [
  { name: "CPT", full: "Certified Penetration Tester", status: "In Progress", active: true },
  { name: "CEH", full: "Certified Ethical Hacker", status: "Planned", active: false },
  { name: "eJPT", full: "Junior Penetration Tester", status: "Planned", active: false },
  { name: "Security+", full: "CompTIA Security+", status: "Planned", active: false },
  { name: "OSCP", full: "Offensive Security Certified Pro", status: "Long-term Goal", active: false },
];

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="certs.vault"
          title="Certifications"
          subtitle="Active progress and roadmap toward elite credentials."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => (
            <div
              key={c.name}
              className={`glass-strong hover-lift relative overflow-hidden rounded-2xl p-6 ${
                c.active ? "animate-pulse-glow" : "opacity-80"
              }`}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    c.active
                      ? "bg-gradient-to-br from-[var(--neon-cyan)]/30 to-[var(--neon-purple)]/30 text-[var(--neon-cyan)]"
                      : "bg-white/5 text-muted-foreground"
                  }`}
                >
                  {c.active ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                </div>
                <span
                  className={`mono rounded-full px-2.5 py-1 text-[10px] uppercase tracking-widest ${
                    c.active ? "neon-text-green border border-[var(--neon-green)]/40" : "text-muted-foreground border border-white/10"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold">
                <span className={c.active ? "gradient-text" : ""}>{c.name}</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.full}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
