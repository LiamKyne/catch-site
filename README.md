# Catch — marketing site

The public marketing / waitlist site for **Catch** (the rowing app). Plain
static HTML/CSS/JS — no build step, no dependencies. Deploys to Vercel as-is.

## Structure

```
catch-site/
  index.html          Home
  features.html       Full feature showcase
  progress.html       Building-in-public roadmap / status board
  about.html          Story + pricing
  assets/
    css/styles.css    Design system (tokens ported 1:1 from the app)
    js/site.js        Scroll-reveal + mobile nav
    js/waitlist.js    Waitlist form → Supabase
    js/config.js      Public Supabase URL + anon key (safe to expose)
    brand/            Catch logo mark
    icons/            Favicon + touch/PWA icons
    screenshots/      Real app screenshots (device frames)
```

## Branding

Colors, fonts (Geist), radii, shadows and the animation vocabulary are ported
directly from the live app (`strokedata/src/index.css`). Brand blue `#3B6EF8`,
dark background `#121212`. Keep these in sync if the app's tokens change.

## Waitlist

Emails post to a Supabase table `waitlist_signups` (insert-only for the anon
role — the anon key in `config.js` is safe to expose publicly). See
`config.js` for the project URL + anon key.

## Deploy

Vercel → import the repo → framework preset **Other** (no build command,
output = repo root). That's it; it serves the static files.

## Local preview

Any static server, e.g.:

```
npx serve .
# or
python -m http.server 5500
```

© 2026 Kyne Creative Studio.
