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

Static site files are in `docs/` (same branch-deploy model as [theguthries](https://goothree.github.io/theguthries/)).

Pages settings: **Deploy from a branch** → `main` / `/docs`.

After changing the app, rebuild and refresh `docs/`:

```bash
npm run build
rm -rf docs && mkdir docs && cp -a dist/. docs/ && cp docs/index.html docs/404.html && touch docs/.nojekyll
```
