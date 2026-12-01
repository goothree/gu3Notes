# gu3Notes

A rich note-taking app with full text editing — character colors, highlights, bullets, headings, and more. Notes are saved in your browser.

## Hosting (Cloudflare)

Production site: **https://gu3notes.pages.dev/**

### Automatic deploys (recommended)
GitHub Actions deploys on every push to `main` (more reliable than Cloudflare’s Git webhook).

Add these **GitHub repo secrets** (Settings → Secrets and variables → Actions):

| Secret | Value |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | API token value only (see below) |
| `CLOUDFLARE_ACCOUNT_ID` | `bbb8e2c90696d1b8b06b319b22d91272` |

**Create the API token** at [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) → **Create Token** → **Create Custom Token**:

- Permissions: **Account** → **Cloudflare Pages** → **Edit**
- Account Resources: include your account
- Copy the token **once** into the GitHub secret — paste only the token string (no `Bearer`, no quotes, no extra spaces/newlines)

If deploy fails with `Invalid format for Authorization header` / code `6111`, the secret value is wrong or corrupted — edit `CLOUDFLARE_API_TOKEN` and paste a fresh token.

Then open **Actions → Deploy to Cloudflare Pages → Run workflow** once to verify.

### Cloudflare Workers Builds form (optional / manual)
| Field | Value |
| --- | --- |
| **Project Name** | `gu3notes` |
| **Build Command** | `npm ci` |
| **Deploy Command** | `npm run deploy` |
| **Non-production Branch Deploy Command** | `npm run deploy` |
| **Path** | leave blank |
| **API Token** | custom token with **Account → Cloudflare Pages → Edit** |

`npm run deploy` creates the `gu3notes` Pages project if needed, then publishes `docs/`.

If Cloudflare’s own Deployments list never shows new builds after a Git push, the Git webhook is broken — use the GitHub Actions path above (or reconnect the Git integration in Cloudflare).

## Features

- Create, search, and delete notes
- Rich text editing powered by TipTap
- Font & size toolbar controls (apply to selection / typed text; system fonts)
- Text color and multicolor highlight
- Bullet and numbered lists (bullet styles with a remembered default)
- Bold, italic, underline, strikethrough
- Headings and blockquotes
- Local persistence via `localStorage`
- Responsive layout (sidebar drawer on mobile)
- Follows system light / dark appearance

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
