# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare Workers Builds form)

Fill the create/settings form **exactly** like this:

| Field | Value |
| --- | --- |
| **Project Name** | `gu3notes` |
| **Build Command** | `npm ci` |
| **Deploy Command** | `npm run deploy` |
| **Non-production Branch Deploy Command** | `npm run deploy` |
| **Path** | leave blank |
| **API Token** | custom token with **Account → Cloudflare Pages → Edit** |
| **Variables** | leave empty |

Do **not** type `wrangler pages deploy ...` into the form yourself — `npm run deploy` already has the correct flags (avoids the `-- project-name` spacing bug).

### API token
https://dash.cloudflare.com/profile/api-tokens → Create Token → Custom token:

- Permission: **Account** → **Cloudflare Pages** → **Edit**
- Account Resources: include your account

If deploy still says `Authentication error [code: 10000]`, the token is missing Pages Edit.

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
rm -rf docs && mkdir docs && cp -a dist/. docs/ && cp docs/index.html docs/404.html
printf '/*    /index.html   200\n' > docs/_redirects
```
