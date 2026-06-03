import { useEffect, useState } from "react";

const phrases = [
  "Penetration Testing",
  "OSINT Investigations",
  "Web Security",
  "DevOps",
  "AWS Cloud",
  "Vibe Coding",
];

export function TerminalRotator() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < current.length) setText(current.slice(0, text.length + 1));
          else setTimeout(() => setDeleting(true), 1400);
        } else {
          if (text.length > 0) setText(current.slice(0, text.length - 1));
          else {
            setDeleting(false);
            setPhraseIdx((i) => (i + 1) % phrases.length);
          }
        }
      },
      deleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIdx]);

  return (
    <div className="glass-strong mono inline-flex items-center gap-3 rounded-lg px-5 py-3 text-sm md:text-base">
      <span className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
        <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.85_0.18_85)]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--neon-green)]" />
      </span>
      <span className="neon-text-green">harsshad@redteam:~$</span>
      <span className="text-foreground">{text}</span>
      <span className="animate-blink neon-text-cyan">▊</span>
    </div>
  );
}
