# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare Pages)

Same approach as theguthries — usually deploys in under a minute.

1. Open [dash.cloudflare.com](https://dash.cloudflare.com)
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select the **gu3Notes** repo
4. Build settings:
   - **Framework preset:** Vite (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (leave blank)
5. Under **Environment variables** (Production), add:
   - `NODE_VERSION` = `22`
6. **Save and Deploy**

You should get a URL like `https://gu3notes.pages.dev`.

### If a deploy fails
Open the failed build → **View build log**. Common fixes:
- Set `NODE_VERSION=22` (do not leave Cloudflare on Node 18)
- Confirm output directory is exactly `dist`
- Retry deploy after this repo’s latest `main` is connected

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
