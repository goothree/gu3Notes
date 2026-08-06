# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare Pages)

Same model as theguthries: **no build step** — Cloudflare just publishes the `docs/` folder.

### Connect / fix the project

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → your **gu3Notes** project  
2. **Settings → Builds & deployments → Build configurations → Edit**  
3. Set exactly:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `docs`
   - **Root directory:** *(leave empty)*
4. **Save** → **Deployments → Retry deployment** (or create a new deployment)

You should get `https://gu3notes.pages.dev` in about a minute.

### After changing the app

Rebuild and refresh `docs/` on `main`:

```bash
npm run build
rm -rf docs && mkdir docs && cp -a dist/. docs/ && cp docs/index.html docs/404.html
printf '/*    /index.html   200\n' > docs/_redirects
```

## Features

- Create, search, and delete notes
- Rich text editing powered by TipTap
- System font picker (fonts installed on the device)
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
