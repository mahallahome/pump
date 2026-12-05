# Pump push server: setup (Cloudflare Worker + D1, free plan)

What it is: one Worker (`index.js`) that stores each phone's push subscription and reminder times in a D1 database, and a cron trigger every minute that sends what is due using Web Push (VAPID). No third-party relay, no 250-message limit, no 3-day horizon.

## What must exist on the Cloudflare account
1. Worker name: `pump-push` (URL will be `https://pump-push.<account-subdomain>.workers.dev`).
2. D1 database: name `pump-push`. Copy its database_id into `wrangler.toml` (`REPLACE_WITH_D1_DATABASE_ID`). Run `schema.sql` on it once:
   `wrangler d1 execute pump-push --remote --file=schema.sql`
3. Secret: `VAPID_PRIVATE_JWK` = the JSON in `vapid-private.jwk.json` (made by `node gen-vapid.mjs`). Set with `wrangler secret put VAPID_PRIVATE_JWK` and paste the file's content. It is never committed, never in the app.
4. Plain variables already in `wrangler.toml`: `ALLOW_ORIGIN=https://mahallahome.github.io`, `VAPID_SUBJECT=mailto:mohamedelmasry129129@gmail.com`.
5. Cron: `* * * * *` (in `wrangler.toml`). Free plan allows it.
6. Deploy: `wrangler deploy`.

## App side, after the Worker URL is known
- In `v61-push.js` set `var PUSH_API = 'https://pump-push.<account-subdomain>.workers.dev';`
- In `index.html` CSP `connect-src` replace `https://ntfy.sh` with that exact Worker origin.
- Replace the ntfy privacy sentence with: "لو فعّلت التنبيهات، السيرفر بتاعنا بيخزن عنوان الإشعار على موبايلك ومواعيد التنبيهات وتوقيتك، ومفيش بيانات صحية. تقدر توقفها في أي وقت."
- Bump the service worker cache, publish.

## Verified in preview (real Chrome, real Google push service, Worker code run against SQLite standing in for D1)
Wrong origin refused (403). A subscription on a non-push host refused (400). `/v1/test` delivered. `/v1/sync` stored a workout rule, the cron fired at the due minute, Chrome showed the notification with the page closed, and the next reminder was set for the next day. `/v1/off` with a wrong auth secret did nothing.
Not verified here: the real Cloudflare runtime and D1 (no account), Apple's push service, a physical phone.
