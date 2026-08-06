# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare)

Cloudflare’s create form now looks like **Workers Builds** (Build command / Deploy command). Use these exact values:

| Field | Value |
| --- | --- |
| **Project Name** | `gu3notes` |
| **Build Command** | `npm ci` |
| **Deploy Command** | `npx wrangler pages deploy docs --project-name=gu3notes` |
| **Non-production Branch Deploy Command** | `npx wrangler pages deploy docs --project-name=gu3notes` |
| **Path** | leave blank |
| **API Token** | leave Cloudflare’s default (don’t create a new one unless it asks) |
| **Variable Name / Value** | leave empty |

Then deploy. You should get a `*.pages.dev` URL.

Site files are already in the `docs/` folder (same idea as theguthries’ static publish).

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
# refresh docs/ for Cloudflare:
rm -rf docs && mkdir docs && cp -a dist/. docs/ && cp docs/index.html docs/404.html
printf '/*    /index.html   200\n' > docs/_redirects
```
