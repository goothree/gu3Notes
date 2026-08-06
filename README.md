# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare Pages)

Same approach as [theguthries](https://goothree.github.io/theguthries/):

1. Open [dash.cloudflare.com](https://dash.cloudflare.com)
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select the `gu3Notes` repo
4. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** `24`
5. **Save and Deploy**

You’ll get a URL like `https://gu3notes.pages.dev` in about a minute. Every push to `main` redeploys automatically.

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
