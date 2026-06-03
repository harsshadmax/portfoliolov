import { useState } from "react";
import { SectionTitle } from "../SectionTitle";
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "").trim();
    const message = String(form.get("message") || "").trim();
    const errs: Record<string, string> = {};
    if (!name || name.length > 100) errs.name = "Name is required (max 100).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Valid email required.";
    if (!subject || subject.length > 150) errs.subject = "Subject required (max 150).";
    if (!message || message.length > 1000) errs.message = "Message required (max 1000).";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const mailto = `mailto:harsshadpa@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
    window.location.href = mailto;
    setSent(true);
  };

  const contacts = [
    { icon: Mail, label: "Email", value: "harsshadpa@gmail.com", href: "mailto:harsshadpa@gmail.com" },
    { icon: Github, label: "GitHub", value: "github.com/harsshadmax", href: "https://github.com/harsshadmax" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/harsshad-pa", href: "https://www.linkedin.com/in/harsshad-pa-215000370" },
    { icon: MapPin, label: "Location", value: "Chennai, India", href: "#" },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="connect.init" title="Get In Touch" subtitle="Open a secure channel — let's collaborate." />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="glass-strong hover-lift flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20 text-[var(--neon-cyan)]">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</div>
                  <div className="font-semibold">{c.value}</div>
                </div>
              </a>
            ))}
          </div>

          <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 md:p-8" noValidate>
            <p className="mono mb-5 text-xs neon-text-green">$ ./send_message --secure</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" error={errors.name} />
              <Field label="Email" name="email" type="email" placeholder="you@example.com" error={errors.email} />
            </div>
            <div className="mt-4">
              <Field label="Subject" name="subject" placeholder="Internship opportunity..." error={errors.subject} />
            </div>
            <div className="mt-4">
              <label className="mono mb-1.5 block text-[10px] uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                maxLength={1000}
                placeholder="Tell me about your project, internship, or just say hi..."
                className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-[var(--neon-cyan)] focus:shadow-[0_0_0_3px_var(--neon-cyan)]/20"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)] px-5 py-3 text-sm font-semibold text-background transition hover:shadow-[var(--shadow-neon-cyan)]"
            >
              {sent ? <><CheckCircle2 className="h-4 w-4" /> Channel opened — check your mail app</> : <><Send className="h-4 w-4" /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mono mb-1.5 block text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-[var(--neon-cyan)]"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
