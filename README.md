# koodh.com

Website of Koodh, built with Next.js (App Router). Pages are rendered on the server, so search engines get finished HTML with titles, descriptions and structured data.

## Structure

| Path | What |
| --- | --- |
| `/` | Home: core services, how we work, Clara, latest news, about |
| `/services/[slug]` | One page per service: websites, microsoft-365, networks, it-support |
| `/clara` | Clara, Clara Frames, Clara Campaigns |
| `/nieuws`, `/nieuws/[slug]` | News from the Clara API, refreshed every 60 seconds (ISR) |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Generated sitemap including every article |

Content (texts, services, clients) lives in `lib/site.ts`. News comes from Clara (`lib/clara.ts`); article HTML is sanitised on the server (`lib/sanitize.ts`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
docker build -t koodh-web .
docker run -d --name koodh-web --restart unless-stopped -p 127.0.0.1:3000:3000 koodh-web
```

Put nginx in front (see `deploy/nginx.conf`). Security headers (CSP, HSTS, X-Frame-Options and so on) are set by Next.js in `next.config.ts`.

Optional environment variables:

- `CLARA_API_BASE` (default `https://clr.koodh.com/api/news`)
- `CLARA_SITE` / `CLARA_CATEGORY` (default `koodh` / `koodh`)

When building outside Docker, remove `.next` first so no old build output is reused.
