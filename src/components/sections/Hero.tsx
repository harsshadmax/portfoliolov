import { useState } from "react";
import { Download, Mail, FolderGit2, Github, Linkedin, Terminal } from "lucide-react";
import { ParticleField } from "../ParticleField";
import { TerminalRotator } from "../TerminalRotator";
import { profile } from "@/data/profile";

export function Hero() {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 cyber-grid opacity-40" />
      <ParticleField />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-60 animate-scan"
      />

      <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1.4fr_1fr]">
        <div className="animate-slide-up">
          <div className="mono mb-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs neon-text-green">
            <span className="h-2 w-2 rounded-full bg-[var(--neon-green)] shadow-[0_0_10px_var(--neon-green)]" />
            STATUS: AVAILABLE FOR INTERNSHIPS
          </div>

          <h1 className="font-display text-5xl font-black leading-tight md:text-7xl">
            <span className="block text-foreground">HARSSHAD</span>
            <span className="block gradient-text">PA</span>
          </h1>

          <p className="mt-4 text-lg font-medium tracking-wide text-muted-foreground md:text-xl">
            Cybersecurity Researcher{" "}
            <span className="neon-text-cyan">/</span> OSINT Specialist{" "}
            <span className="neon-text-purple">/</span> Future Red Team Operator
          </p>

          <p className="mt-5 max-w-xl text-muted-foreground">
            Passionate cybersecurity enthusiast focused on penetration testing, OSINT
            investigations, web application security, cloud technologies, and modern web
            deployment.
          </p>

          <div className="mt-7">
            <TerminalRotator />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-blue)] px-5 py-3 text-sm font-semibold text-background transition hover:shadow-[var(--shadow-neon-cyan)] animate-pulse-glow"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#contact"
              className="glass-strong inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-foreground transition hover:border-[var(--neon-cyan)]"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--neon-purple)] px-5 py-3 text-sm font-semibold text-[var(--neon-purple)] transition hover:bg-[var(--neon-purple)]/10 hover:shadow-[var(--shadow-neon-purple)]"
            >
              <FolderGit2 className="h-4 w-4" /> View Projects
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="glass hover-lift flex h-12 w-12 items-center justify-center rounded-lg"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/harsshad-pa-215000370"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="glass hover-lift flex h-12 w-12 items-center justify-center rounded-lg"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:harsshadpa@gmail.com"
              aria-label="Email"
              className="glass hover-lift flex h-12 w-12 items-center justify-center rounded-lg"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right: avatar card */}
        <div className="relative mx-auto w-full max-w-sm animate-slide-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--neon-cyan)]/30 via-[var(--neon-purple)]/20 to-transparent blur-2xl" />
          <div className="glass-strong relative rounded-3xl p-6">
            <div className="mono mb-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 neon-text-cyan" /> identity.sys
              </span>
              <span className="neon-text-green">// VERIFIED</span>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-[var(--neon-cyan)]/60 shadow-[0_0_40px_var(--neon-cyan)]/40 mx-auto max-w-[260px]">
              <div className="absolute inset-0 cyber-grid opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-cyan)]/10 via-transparent to-[var(--neon-purple)]/20" />
              {!imgError ? (
                <img
                  src={profile.profileImage}
                  alt={`${profile.name} avatar`}
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-7xl font-black gradient-text">HP</div>
                    <div className="mono mt-2 text-xs text-muted-foreground">/ avatar.placeholder</div>
                  </div>
                </div>
              )}
              <div className="scan-line absolute inset-0" />
            </div>
            <dl className="mono mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-muted-foreground">ROLE</dt>
                <dd className="neon-text-cyan">Red Team Hacker</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">LOCATION</dt>
                <dd className="text-foreground">Chennai, IN</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">FOCUS</dt>
                <dd className="text-foreground">PenTest / OSINT</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">UPTIME</dt>
                <dd className="neon-text-green">24/7</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
