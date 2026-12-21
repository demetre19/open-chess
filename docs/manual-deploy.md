# Manual deploy — chess.massiveorganic.com.au (no GitHub Actions)

Everything runs locally. GitHub hosts the git remote only; there is no CI and
no Pages automation. The public site is served by our own Apache server.

## Server (already set up)

- Host: `massiveorganic.com.au` (194.29.100.195), ssh alias `massiveorganic.com.au`
  (root, key `~/.ssh/id_ed25519_massiveorganic`, via the `backups` jump host).
- DNS: `chess.massiveorganic.com.au` → 194.29.100.195.
- Apache vhost: `/etc/apache2/sites-available/chess.massiveorganic.com.au.conf`
  (enabled), bound to `194.29.100.195:80` like every other site on the box,
  DocumentRoot `/var/www/chess.massiveorganic.com.au`.
  Note: a `*:80` vhost is shadowed by the IP-bound set — keep the IP bind.
- TLS: Let's Encrypt via certbot (`certbot --apache -d chess.massiveorganic.com.au`),
  HTTP→HTTPS redirect on, expiry 2027-03-10 at issue time. Auto-renewal:
  `certbot.timer` + `/etc/cron.d/certbot` run daily.

## Publish a build

```bash
npm ci            # node >= 22; postinstall copies Stockfish into public/stockfish
npm run lint
npm test
npm run typecheck
npm run build     # tsc + vite build -> dist/
rsync -az --delete dist/ massiveorganic.com.au:/var/www/chess.massiveorganic.com.au/
curl -s https://chess.massiveorganic.com.au/ | grep -o '<title>[^<]*</title>'
```

The same `dist/` also works under a subpath or the legacy GitHub Pages slot
(`sh scripts/deploy-pages.sh`); only the rsync target changes. GitHub Pages on
the fork was closed once the own-domain site verified live.

## Hosting notes

- **Base path is relative** (`base: './'` in `vite.config.ts`), so one build
  works at the domain root or any subpath. No rebuild per path.
- **Routing is hash-based** (`HashRouter` in `src/App.tsx`): URLs look like
  `/#/lessons/...`, so no SPA fallback/rewrite rules are needed.
- **Canonical/OG URLs** in `index.html` point at
  `https://chess.massiveorganic.com.au/` (canonical link, `og:url`, `og:image`,
  JSON-LD `url`/`image`). Change all five together if the domain ever moves.
- **Supabase (optional, off by default):** set `VITE_SUPABASE_URL` /
  `VITE_SUPABASE_ANON_KEY` before `npm run build` to enable; Vite inlines them
  at build time and the CSP allows that origin automatically.
- **Updates:** rebuild + rsync. The service worker picks up the new build on
  the next visit. Nothing to purge server-side; hashed assets cache forever,
  `index.html` revalidates.

## The backup relay (`/xfer`)

Copying a backup link in the profile uploads the (already compressed, opaque)
payload to a tiny relay on the same box and copies a short link instead;
the payload is deleted on first read or after five minutes, whichever comes
first. If the relay is unreachable the copy silently falls back to the long
self-contained link, so the feature degrades rather than breaks.

- **Service:** `server/xferd.py` (stdlib only) installed at `/opt/chess-xfer/xferd.py`,
  run by `server/chess-xfer.service` (`/etc/systemd/system/chess-xfer.service`)
  as a systemd dynamic user. Payloads live in `/var/lib/private/chess-xfer`
  (mode 0700, owned by that throwaway user alone, outside every web root).
- **Apache:** the chess TLS vhost proxies only the `/xfer` prefix to the
  service on `127.0.0.1:8471` (`ProxyPass`/`ProxyPassReverse` plus a
  `LimitRequestBody` in `chess.massiveorganic.com.au-le-ssl.conf`). Everything
  else stays pure static. The service is unreachable from outside directly.
- **Updating it:** copy the new `xferd.py` over `/opt/chess-xfer/xferd.py` and
  `sudo systemctl restart chess-xfer`. It is not part of `dist/`; the rsync
  deploy neither ships nor deletes it.
- **Shape lock:** the service only stores text matching `ocb1.` plus the
  base64url alphabet — compressed binary in text form. Nothing else is ever
  written to disk, nothing is ever executed, and responses are `text/plain`
  with `nosniff`.

## Android (separate artifact)

`npm run android` builds the same `dist/` and syncs it into the Capacitor
project. Not needed for web hosting.

## Git workflow (manual)

1. Branch from `main`, do the work, gate locally: `lint`, `test`, `typecheck`
   (and `e2e` when screens change).
2. Push the branch, open a PR against the fork's `main`, squash-merge it when
   the local gates are green. GitHub Actions is disabled on the fork
   (`enabled: false` in the actions-permissions API) — by choice, no billing.
3. Rebuild and rsync `dist/` to the server; verify the live title/asset.
