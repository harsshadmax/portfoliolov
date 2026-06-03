# Harsshad PA — Cybersecurity Portfolio

Premium, futuristic cyberpunk + glassmorphism portfolio for **Harsshad PA** — B.Tech IT student, cybersecurity researcher, and aspiring red team operator.

Built with **TanStack Start (React 19 + Vite 7)** and **Tailwind CSS v4**.

---

## 🚀 Quick Deploy

### 1. Push to GitHub (from Lovable)
1. In the Lovable editor, click the **+ (Plus)** menu in the chat input → **GitHub** → **Connect project**.
2. Authorize the Lovable GitHub App and pick the account/org.
3. Click **Create Repository** — Lovable pushes the full codebase. From now on every Lovable change auto-syncs to GitHub.

### 2. Import into Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and **Import** the GitHub repo.
2. Vercel auto-detects settings from `vercel.json`:
   - **Install:** `bun install`
   - **Build:** `bun run build`
   - **Output:** `.output/public`
3. Click **Deploy**. Done — your site is live at `https://<project>.vercel.app`.

> Every `git push` (or every Lovable change) redeploys automatically.

---

## 🛠 Local Development

```bash
bun install
bun run dev
```

Open http://localhost:5173

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── images/
│       └── profile.jpg          # Drop your avatar here (auto-falls back to "HP" placeholder)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ParticleField.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── TerminalRotator.tsx
│   │   └── sections/            # Hero, About, Skills, Projects, etc.
│   ├── data/
│   │   └── profile.ts           # 👈 SINGLE SOURCE OF TRUTH — edit this file
│   ├── routes/                  # TanStack Start file-based routes
│   └── styles.css               # Design tokens (neon palette, glass, animations)
├── vercel.json
├── vite.config.ts
├── package.json
└── README.md
```

---

## ✏️ Updating Content (No code changes needed)

Everything recruiter-facing lives in **`src/data/profile.ts`**:

| What to update          | Where in `profile.ts` |
| ----------------------- | --------------------- |
| Name / role / bio       | `profile` object      |
| Email / GitHub / LinkedIn | `profile` object   |
| Resume URL              | `RESUME_URL`          |
| Profile picture path    | `PROFILE_IMAGE`       |
| Statistics cards        | `profile.stats`       |
| Projects list           | `projects` array      |

### Add a new project
Just append to the `projects` array — the Projects section renders it automatically.

```ts
{
  title: "My New Tool",
  description: "What it does...",
  technologies: ["Python", "Flask"],
  github: "https://github.com/harsshadmax/my-new-tool",
  demo: "https://my-new-tool.vercel.app",
  image: "/images/projects/my-new-tool.png",  // optional, lazy-loaded
  category: "Cybersecurity Tool",
  status: "In Progress",   // "Completed" | "In Progress" | "Planned"
  features: ["Feature A", "Feature B"],
  accent: "var(--neon-cyan)",
}
```

### Swap the profile picture
Drop a square image at `public/images/profile.jpg`. No code changes — the Hero picks it up automatically.

---

## 🎨 Design

- **Style:** Cyberpunk + Glassmorphism
- **Palette:** Neon cyan / purple / green / blue on deep navy
- **Fonts:** Orbitron (display), Rajdhani (body), JetBrains Mono (code)
- **Effects:** Animated particle field, scanlines, gradient glows, glass cards

---

## 📜 License

© Harsshad PA. All rights reserved.
