# Haroon Akram — Portfolio

A distinctive, AI-themed personal portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to deploy in one click on **Vercel**.

![tech](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![tech](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![tech](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![tech](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![tech](https://img.shields.io/badge/Framer%20Motion-11-0055FF)

---

## ✨ Features

- **Live neural-network background** — animated canvas of interconnected nodes
- **Dark, terminal-inspired aesthetic** — obsidian + cyan/lime accents (no purple gradients)
- **Editorial typography** — Instrument Serif display + JetBrains Mono + Inter
- **Cursor glow** that tracks your mouse
- **Scrolling marquee** of capabilities
- **Live London time** in the nav
- **Scroll-triggered reveals** with Framer Motion
- **Custom grain overlay**, scanlines, and grid backgrounds
- **Fully responsive** — mobile, tablet, desktop
- **SEO-ready** — Open Graph, Twitter card, semantic HTML
- **All your social links wired in**: GitHub, LinkedIn, Facebook

---

## 🚀 Deploy to Vercel (1 minute)

### Option A — One-click deploy

1. Push this folder to a new GitHub repo
2. Go to <https://vercel.com/new>
3. Import the repo → click **Deploy**
4. Done. You'll have a live URL like `haroon-akram-portfolio.vercel.app`

### Option B — From the terminal

```bash
npm install -g vercel
vercel login
vercel
# answer the prompts, then:
vercel --prod
```

### Custom domain

In your Vercel dashboard → **Settings → Domains** → add `haroonakram.com` (or any domain you own). Vercel handles SSL automatically.

---

## 🛠️ Local development

```bash
# install
npm install

# run dev server
npm run dev
# → http://localhost:3000

# build for production
npm run build

# run production build locally
npm start
```

---

## 📁 Structure

```
.
├── app/
│   ├── globals.css       # custom CSS, animations, fonts
│   ├── layout.tsx        # root layout + metadata
│   └── page.tsx          # main page
├── components/
│   ├── Nav.tsx           # top nav with live London time
│   ├── Hero.tsx          # hero + neural net + status badge
│   ├── NeuralNet.tsx     # animated canvas background
│   ├── Marquee.tsx       # scrolling capabilities ticker
│   ├── About.tsx         # about + stats grid
│   ├── Stack.tsx         # tech stack categorized
│   ├── Projects.tsx      # selected work showcase
│   ├── Contact.tsx       # contact + social cards
│   ├── CursorGlow.tsx    # mouse-tracking glow
│   └── Footer.tsx        # footer
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── vercel.json
```

---

## 🎨 Customization cheat sheet

**Change the headline copy** → `components/Hero.tsx`

**Update projects** → edit the `projects` array in `components/Projects.tsx`

**Edit your tech stack** → `stackGroups` array in `components/Stack.tsx`

**Tweak colors** → `tailwind.config.js` (the `colors` block) and `app/globals.css`

**Change fonts** → `app/globals.css` (Google Fonts import line) + `tailwind.config.js`

---

## 🔗 Wired-in links

- **GitHub**: <https://github.com/haroonakram>
- **LinkedIn**: <https://www.linkedin.com/in/haroonakramchaudhry/>
- **Facebook**: <https://www.facebook.com/HaroonAkramChaudhry>

---

## 📝 License

MIT — yours to fork, tweak, ship.

Built by Claude for Haroon Akram, April 2026.
