# Redrape AI

An AI-powered fashion studio that gives your old clothes a new life. Upload a
photo of a garment you own, choose a style, and let AI redesign it — then save,
compare and download the result.

Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.

> ⭐ **This project is being built one phase at a time.**
> Phases **1 and 2** are complete: setup, landing page and every main page UI.
> Supabase, real uploads and the AI image editor come in later phases.
>
> **Demo mode:** signup/login, saved designs and the studio currently use your
> browser's local storage so you can test the whole journey. Every demo screen
> is labelled. Nothing is sent to a server yet.

---

## 1. What you need installed

| Tool | Why | Check command |
| --- | --- | --- |
| Node.js 20+ | Runs the app | `node --version` |
| npm | Installs packages | `npm --version` |
| Git | Version control (Phase 8) | `git --version` |

On this computer these were installed as **portable tools** (no administrator
rights needed) and added to your user PATH:

- Node.js: `C:\Users\bangt\AppData\Local\Programs\nodejs\node-v26.13.1-win-x64`
- Git: `C:\Users\bangt\AppData\Local\Programs\Git\bin`

**Open a new terminal window** so it picks up the updated PATH.

> If `npm` gives an execution-policy error in PowerShell, use `npm.cmd`
> instead of `npm`. That is a Windows PowerShell setting, not a project bug.

---

## 2. Run the project

```bash
cd C:\Users\bangt\OneDrive\Desktop\redrape
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

To stop the server, press `Ctrl + C` in the terminal.

---

## 3. Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Checks the production build (catches many errors) |
| `npm run lint` | Checks code style and common mistakes |
| `npx tsc --noEmit` | Checks TypeScript types without building |

Run these often — they are your safety net.

---

## 4. Project structure

```
redrape/
├── public/                  Static files (images, icons) go here
├── src/
│   ├── app/                 Pages and API routes (file-based routing)
│   │   ├── layout.tsx       Shared layout: fonts, Navbar, Footer
│   │   ├── page.tsx         Landing page  ← the page built in Phase 1
│   │   └── globals.css      Colours, fonts and small animations
│   ├── components/          Reusable UI pieces
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/                 Helpers (Supabase + AI in later phases)
│   └── types/               Shared TypeScript types
├── .env.example             Template for secret keys (safe to commit)
├── .env.local               Your real keys — NEVER commit this
├── next.config.ts           Next.js settings (allowed image hosts, etc.)
└── README.md                This file
```

### Beginner notes

- A **page** is a `.tsx` file inside `src/app`. Its folder name becomes the URL.
  For example, `src/app/gallery/page.tsx` will be shown at `/gallery`.
- A **component** is a reusable piece of UI. `Navbar` and `Footer` are used in
  the root layout, so they appear on every page automatically.
- `"use client"` at the top of a file means it needs browser interactivity
  (like the mobile menu). Files without it run on the server and are faster.
- `bg-cream`, `text-ink` and `font-display` are custom classes defined in
  `src/app/globals.css`. Tailwind turns them into real CSS for us.

---

## 5. Environment variables

Copy `.env.example` to `.env.local` only when a phase asks for it:

```bash
copy .env.example .env.local
```

`.env.local` is ignored by Git. Never paste secret keys into code, screenshots
or chat messages.

---

## 6. Roadmap

| Phase | Status |
| --- | --- |
| 1. Project setup + landing page | ✅ Complete |
| 2. Frontend pages (auth, dashboard, studio, results, gallery, profile) | ✅ Complete |
| 3. Supabase database + authentication | ⬜ Next |
| 4. Secure image upload | ⬜ |
| 5. Real AI image editing | ⬜ |
| 6. Gallery backed by the database | ⬜ |
| 7. Testing and fixes | ⬜ |
| 8. GitHub + Vercel deployment | ⬜ |

---

## 7. Testing Phase 2 by hand

1. Go to `/signup`, enter a name, email and matching 8+ character passwords.
   You land on the dashboard. The navbar now shows Dashboard, Gallery and Log out.
2. Open `/studio`. Drag in a JPG/PNG/WebP under 5 MB, pick a category and
   style, add an instruction and press **Generate redesign**. If you are not
   sure what to write, open **Need a starting point?** and click one of the
   seven ready-made ideas — it fills the form for you.
3. On `/results`, drag the comparison slider, download the image and press
   **Save design**.
4. Open `/gallery`. Filter by style, view details, download and delete a design
   (a confirmation dialog appears).
5. Open `/profile`, change your name, save, then press **Log out**. The navbar
   should return to Log in / Get started.
6. Try `/login` with any email and an 8+ character password, and
   `/forgot-password` with a valid-looking email.

Demo data lives in `localStorage` under keys beginning with `redrape.demo`.
To reset everything, clear site data for `localhost:3000` in your browser.
