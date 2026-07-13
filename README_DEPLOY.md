# Euphratica Strategy site — redesign (Cloudflare-ready)

This folder is the complete site. No build step, no git needed.

## Preview locally
Just **double-click `index.html`** — it opens in your browser and everything
works (all pages, styling, animations). No server required.

## Deploy via Cloudflare Pages (drag & drop)
1. https://dash.cloudflare.com → **Workers & Pages → Create → Pages →
   "Upload assets"** (direct upload, no git).
2. Name the project (e.g. `euphratica-strategy`), drag this whole folder in,
   deploy. You get `<project>.pages.dev` immediately with TLS.
3. **Custom domain:** Pages project → Custom domains → add your domain
   (e.g. `www.euphratica-strategy.com`). If the domain's DNS is on Cloudflare,
   it wires itself; otherwise add the CNAME it shows you.
4. Updating later: same screen → "Create new deployment" → drag the folder again.

## Chinese version
- Full Chinese edition lives in `zh/` (5 pages, not machine translation —
  written natively with proper quant terminology). Every page has an
  English/中文 switch in the nav. Deploying the folder deploys both languages;
  Chinese home page is `/zh/index.html`.
- Elliot's Chinese name is intentionally NOT rendered in characters on
  zh/about.html (unverified) — supply the exact characters to add them.

## Notes
- **Contact form**: converted from Netlify Forms (which only works on Netlify)
  to FormSubmit.co sending to euphraticastrategy@gmail.com. After the first
  live submission, FormSubmit emails you an activation link — click it once
  and the form is live. Free tier, no account.
- `_redirects` gives clean URLs (`/research` → `research.html`) on Cloudflare
  Pages. Harmless if ignored.
- This copy matches git branch `redesign-2026-07` commit `7933c00` in
  `C:\Users\Elliot\Euphratica-site` (plus the form swap). The GitHub repo /
  Netlify setup is now optional — if Cloudflare becomes the permanent home,
  we can retire the Netlify config and keep the repo purely as backup.
