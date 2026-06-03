export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="mono text-xs uppercase tracking-[0.4em] neon-text-cyan">// {eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold md:text-5xl">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{subtitle}</p>
      )}
      <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent" />
    </div>
  );
}
