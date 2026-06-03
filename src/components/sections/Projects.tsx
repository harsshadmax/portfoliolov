import { SectionTitle } from "../SectionTitle";
import { Github, ExternalLink, Lock, FolderGit2 } from "lucide-react";
import { projects, type Project, type ProjectStatus } from "@/data/profile";

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "neon-text-green border-[var(--neon-green)]/40",
  "In Progress": "neon-text-cyan border-[var(--neon-cyan)]/40",
  Planned: "text-muted-foreground border-white/15",
};

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="repo --list" title="Featured Projects" subtitle="Code that ships, secured and shipped." />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const accent = p.accent ?? "var(--neon-cyan)";
  return (
    <article className="glass-strong hover-lift group relative overflow-hidden rounded-2xl p-7">
      <div
        className="absolute -inset-px rounded-2xl opacity-0 transition group-hover:opacity-100"
        style={{ boxShadow: `0 0 40px ${accent}40`, border: `1px solid ${accent}` }}
      />
      <div className="relative">
        {p.image && (
          <div className="mb-5 overflow-hidden rounded-xl border border-white/10">
            <img
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              className="aspect-video w-full object-cover transition group-hover:scale-105"
            />
          </div>
        )}

        <div className="flex items-center justify-between">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: `linear-gradient(135deg, ${accent}30, transparent)`, color: accent }}
          >
            {p.category.toLowerCase().includes("security") ? <Lock className="h-6 w-6" /> : <FolderGit2 className="h-6 w-6" />}
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground">{p.category}</span>
            <span className={`mono rounded-full border px-2 py-0.5 text-[9px] uppercase tracking-widest ${statusStyles[p.status]}`}>
              {p.status}
            </span>
          </div>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold">
          <span className="gradient-text">{p.title}</span>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>

        <div className="mt-5">
          <p className="mono mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">// tech stack</p>
          <div className="flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <span key={t} className="glass mono rounded-full px-3 py-1 text-xs" style={{ color: accent }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {p.features && p.features.length > 0 && (
          <div className="mt-4">
            <p className="mono mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">// features</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, boxShadow: `0 0 6px ${accent}` }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition hover:border-[var(--neon-cyan)]"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-background"
              style={{ background: `linear-gradient(135deg, ${accent}, var(--neon-purple))` }}
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
