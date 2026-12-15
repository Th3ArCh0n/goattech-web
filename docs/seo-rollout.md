# GOAT Tech website SEO rollout

This is a website-only change. It does not change Goatboard, the GOAT customer
portal, Google Business Profile, Search Console, DNS, or any live messaging
destination. Do not use a live inquiry to test without approval.

## Before rollout

- Run `npm ci`, `npm run typecheck`, and `npm run build`. Start the local
  production server with `npm run start -- --port 3327`, then run
  `node scripts/seo-smoke.mjs`. This script uses GET only.
- Test the contact flow using a mock Telegram response. Do not use real lead
  details or production credentials. The topic is optional and allowlisted; only
  email and message are required. Confirm current publishing hours independently
  before changing the public listing.
- Preserve the active Coolify revision and existing hostname configuration.
  Verify that the reverse proxy passes the original `Host` on www HTTPS requests.
  If the edge terminates HTTP independently, configure HTTP host normalization
  there after confirming the DNS/TLS setup. Do not blindly rewrite other domains.

## Publish and verify

- Roll out only the GOAT Tech marketing site with the existing health check.
- GET both public hosts for the homepage and /phones, including a UTM parameter.
  Host redirects should preserve the path and query without loops; /elevator
  should still lead to /phones and /portal should still reach GOAT Portal.
- Confirm /robots.txt and /sitemap.xml return 200 on the preferred HTTPS host.
  Run `SEO_SMOKE_URL=https://goattechllc.com SEO_SMOKE_SKIP_HOST=1 node scripts/seo-smoke.mjs`
  after the rollout, then check host redirects directly on public DNS. Inspect Home,
  Phones and Business IT using Search Console. Submit the sitemap to the verified
  preferred property. Check excluded utility URLs are crawlable and show noindex.
- With separate approval, verify one labeled form test end to end and confirm
  receipt in the configured Telegram chat. Confirm the existing Google Business
  Profile website and actual public hours before any profile changes.

## Legacy domain

The old public URLs are under `thegoattech.com`. Ownership and web-routing
authority must be confirmed before DNS or hosting changes. Make a DNS backup.
Keep mail records and unrelated services intact. Enable valid TLS for both old
hosts before routing them. Do not redirect unknown paths to the homepage.

| Old path | Intended target |
| --- | --- |
| / or /home | https://goattechllc.com/ |
| /business-it, /phones, /contact, /verticals, /surveillance, /flags | Same path on https://goattechllc.com |
| /elevator | https://goattechllc.com/phones |
| /portal | https://goatportal.com/ |
| Other old pages and PDFs | Inventory through Search Console and historical links; match equivalent content where available |

Use a permanent server/edge redirect for verified same-content mappings. Test
both old hosts over HTTPS, preserve useful query parameters, and avoid redirect
chains. If the owner controls both Search Console properties and is completing a
domain move, consider Change of Address only after the redirects work.

## Rollback

Restore the prior Coolify website revision and previous proxy settings if the
new host redirect misbehaves. Recheck apex /, /phones, /api/health, and /portal.
Rollback legacy DNS separately using the saved snapshot if those changes are ever
approved. Permanent redirects may already be cached; recheck with a fresh client.
