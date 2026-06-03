import { Github, Linkedin, Mail, Shield } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="glass-strong rounded-2xl p-8 text-center">
          <Shield className="mx-auto h-8 w-8 neon-text-cyan" />
          <p className="mt-3 font-display text-lg italic neon-text-cyan">
            "Security is not a product, but a process."
          </p>
          <p className="mono mt-1 text-xs text-muted-foreground">— Bruce Schneier</p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 pb-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="font-display text-lg font-bold gradient-text">HARSSHAD PA</div>
            <p className="mono text-xs text-muted-foreground">// Cybersecurity Researcher</p>
          </div>

          <ul className="flex gap-6 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-[var(--neon-cyan)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            <a href="https://github.com/harsshadmax" target="_blank" rel="noreferrer" aria-label="GitHub" className="glass hover-lift flex h-10 w-10 items-center justify-center rounded-lg"><Github className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/harsshad-pa-215000370" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass hover-lift flex h-10 w-10 items-center justify-center rounded-lg"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:harsshadpa@gmail.com" aria-label="Email" className="glass hover-lift flex h-10 w-10 items-center justify-center rounded-lg"><Mail className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="border-t border-white/5 py-6 text-center">
          <p className="mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Harsshad PA · Built with{" "}
            <span className="neon-text-cyan">vibe coding</span> &{" "}
            <span className="neon-text-purple">cyber spirit</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
