# Euphratica Strategy — Netlify Deployment Guide

## What's In This Package

```
euphratica-site/
├── index.html        ← Homepage
├── about.html        ← About page (mission, team)
├── services.html     ← Services page (3 service details)
├── research.html     ← Research & projects page
├── contact.html      ← Contact page with form
├── styles.css        ← All styling
├── main.js           ← Scroll effects, nav, mobile menu
├── favicon.svg       ← Browser tab icon
├── netlify.toml      ← Netlify config (redirects, headers, caching)
└── DEPLOY_GUIDE.md   ← This file
```

## Step-by-Step: Deploy to Netlify

### Step 1: Create a Netlify Account
- Go to **https://app.netlify.com/signup**
- Sign up with email or GitHub

### Step 2: Deploy via Drag & Drop (Easiest)
1. Go to **https://app.netlify.com**
2. On the dashboard, find the section that says **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"**
3. **Drag the entire `euphratica-site` folder** onto that area
4. Netlify will deploy it instantly and give you a random URL like `random-name-123.netlify.app`

### Step 3: Set Your Custom Domain
1. In Netlify, go to **Site settings → Domain management → Add custom domain**
2. Enter: `www.euphratica-strategy.com`
3. Netlify will give you DNS instructions

### Step 4: Update DNS (at your domain registrar)
You have two options:

**Option A — Point your domain to Netlify (recommended):**
1. Log in to your domain registrar (wherever you bought euphratica-strategy.com)
2. Go to DNS settings
3. Remove any existing A records or CNAME records for `www`
4. Add a **CNAME record**:
   - Host: `www`
   - Value: `your-site-name.netlify.app` (the URL Netlify gave you)
5. For the root domain (`euphratica-strategy.com` without www), add:
   - An **A record** pointing to `75.2.60.5` (Netlify's load balancer)
   - Or set up a redirect from root to www

**Option B — Use Netlify DNS (simpler):**
1. In Netlify, go to **Domains → Set up Netlify DNS**
2. Netlify will give you nameservers like `dns1.p01.nsone.net`
3. At your registrar, change your nameservers to the ones Netlify provides
4. This hands over all DNS management to Netlify (easiest)

### Step 5: Enable HTTPS
1. In Netlify, go to **Site settings → Domain management → HTTPS**
2. Click **"Verify DNS configuration"** then **"Provision certificate"**
3. Netlify provides free SSL via Let's Encrypt
4. This usually takes a few minutes

### Step 6: Test the Contact Form
- The contact form uses **Netlify Forms** (built-in, free up to 100 submissions/month)
- The `data-netlify="true"` attribute on the form tag makes this work automatically
- After deploying, submit a test message
- View submissions at: **Netlify dashboard → Forms**
- To get email notifications: **Forms → Form notifications → Add notification → Email**

## Making Updates

### Quick edits:
1. Edit the files locally on your computer
2. Go to Netlify dashboard → **Deploys**
3. Drag and drop the updated folder again
4. Netlify will replace the old version instantly

### Better workflow (optional):
1. Push the site files to a **GitHub repository**
2. In Netlify, connect the GitHub repo
3. Every time you push changes to GitHub, Netlify auto-deploys

## Customization Notes

### To change content:
- All text is directly in the HTML files — just edit and re-deploy
- Team info is in `about.html`
- Research projects are in `research.html`
- Service descriptions are in `services.html`

### To change colors:
- Open `styles.css` and edit the CSS variables at the top (`:root { ... }`)

### To change fonts:
- The Google Fonts link is in each HTML `<head>`
- Update both the `<link>` tag and the `font-family` values in CSS

### To add a new page:
1. Copy any existing page as a template
2. Update the `<title>`, content, and navigation active state
3. Add a redirect rule in `netlify.toml` if you want clean URLs
