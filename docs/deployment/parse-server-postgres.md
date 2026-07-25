# Parse Server + PostgreSQL deployment

## Server

- Host: `root@14.225.218.245`
- Domain: `https://backend.weekendcoding.net`
- Parse API base URL: `https://backend.weekendcoding.net/parse`
- Health check: `https://backend.weekendcoding.net/parse/health`
- Admin UI: `https://backend.weekendcoding.net/dashboard/`
- App ID: `e0c78ff34e374881a1448b6df0fb7a36c565a140d95bed06`
- JavaScript key: `1ccc23875624e8e37be714e728cf88a0fce77edeb8cbb3f827c6807cc0e87501`

## Runtime Layout

- Compose project: `/opt/bokeper-backend`
- Environment secrets: `/opt/bokeper-backend/.env`
- Parse config: `/opt/bokeper-backend/config/parse-server.json`
- Parse Dashboard config: `/opt/bokeper-backend/dashboard/parse-dashboard.json`
- Cloud Code: `/opt/bokeper-backend/cloud/main.js`
- Nginx site: `/etc/nginx/sites-available/backend.weekendcoding.net`
- TLS cert: `/etc/letsencrypt/live/backend.weekendcoding.net/`

## Services

- `bokeper-postgres`: `postgres:16-alpine`
- `bokeper-parse`: `parseplatform/parse-server:9.10.0`
- `bokeper-dashboard`: `parseplatform/parse-dashboard:latest`
- Nginx proxies `/parse/` to `http://127.0.0.1:1337`
- Nginx proxies `/dashboard/` to `http://127.0.0.1:4040`
- Parse Dashboard runs with `--allowInsecureHTTP true` because Cloudflare terminates public HTTPS before proxying to the origin.
- Parse Server sets `masterKeyIps` and `readOnlyMasterKeyIps` to `0.0.0.0/0` and `::/0` so the browser-based Dashboard can use the master key through the public domain. Protect Dashboard access carefully.
- Certbot manages Let's Encrypt renewal.

## Client Headers

Parse client calls must send both headers:

```http
X-Parse-Application-Id: e0c78ff34e374881a1448b6df0fb7a36c565a140d95bed06
X-Parse-Javascript-Key: 1ccc23875624e8e37be714e728cf88a0fce77edeb8cbb3f827c6807cc0e87501
```

The master key is restricted to local/private server use via `masterKeyIps` and must not be used from public clients.

## Useful Commands

```bash
cd /opt/bokeper-backend
docker compose ps
docker compose logs -f parse
docker compose logs -f postgres
docker compose logs -f dashboard
docker compose restart parse
docker compose restart dashboard
curl -sS http://127.0.0.1:1337/parse/health
```

## Verified

- Local Parse health returned `{"status":"ok"}`.
- Public health returned `{"status":"ok"}` through `https://backend.weekendcoding.net/parse/health`.
- Local master-key write to `Category` succeeded and persisted in PostgreSQL.
- Public user signup via `https://backend.weekendcoding.net/parse/users` succeeded with app id + JavaScript key.
- Public dashboard login page at `https://backend.weekendcoding.net/dashboard/login` returned `200 OK`.
- Public master-key query through `https://backend.weekendcoding.net/parse` returned `200 OK`, which is required for Parse Dashboard data browsing.
