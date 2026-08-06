# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Live site

**https://goothree.github.io/gu3Notes/**

## Features

- Create, search, and delete notes
- Rich text editing powered by TipTap
- Text color and multicolor highlight
- Bullet and numbered lists
- Bold, italic, underline, strikethrough
- Headings and blockquotes
- Local persistence via `localStorage`
- Responsive layout (sidebar drawer on mobile)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

Published at **https://goothree.github.io/gu3Notes/**

CI builds with **Node.js 24** and deploys via GitHub Actions (`.github/workflows/deploy-pages.yml`).

Pages settings: **Settings → Pages → Source: GitHub Actions**.

A `docs/` copy is also kept as a fallback for branch-based publishing (`main` / `/docs`).
