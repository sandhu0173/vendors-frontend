# Multi-Vendor Marketplace — Frontend (Nuxt)

SSR storefront for the marketplace: product listings, product pages, vendor stores, cart and checkout, customer account, and the vendor and admin dashboards. It consumes the Laravel API in `../backend`.

- Nuxt 4 (Vue 3), Pinia, Tailwind CSS
- Server-side rendering for SEO-friendly product and store pages

---

## Local development

```bash
npm install
echo "NUXT_PUBLIC_API_BASE=http://localhost:8000/api" > .env
npm run dev
```

`.env`:

```dotenv
NUXT_PUBLIC_API_BASE=http://localhost:8000/api
```

The app runs at `http://localhost:3000`. Start the backend first (see `../backend/README.md`).

---

## Deploying on Ubuntu (22.04 / 24.04)

This guide uses these example domains. Replace them with your own:

| Service  | Domain                              |
|----------|-------------------------------------|
| Frontend | `vendors.gurpreetsandhu.tech`       |
| API      | `vendors-api.gurpreetsandhu.tech`   |

Stack: **Node.js 22 + PM2 (process manager) + Nginx reverse proxy + Let's Encrypt SSL**.

Deploy the backend first so the API is reachable.

### 1. Install Node.js, PM2 and Nginx

```bash
sudo apt update
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx git
sudo npm install -g pm2
node -v   # should print v22.x
```

### 2. Upload the code

```bash
sudo mkdir -p /var/www/multi-vendor
sudo chown $USER:$USER /var/www/multi-vendor
cd /var/www/multi-vendor
git clone <your-repo-url> .     # skip if already cloned for the backend
cd frontend
```

### 3. Configure the API URL

Create `.env`:

```dotenv
NUXT_PUBLIC_API_BASE=https://vendors-api.gurpreetsandhu.tech/api
```

> **The URL must end in `/api`.** Laravel serves every route under `/api`, and CORS is only enabled for `api/*`. If `/api` is missing, requests such as `.../register` fail with *"No 'Access-Control-Allow-Origin' header is present"*.

### 4. Build

```bash
npm ci
npm run build
```

This creates `.output/`. The server entry point is `.output/server/index.mjs`.

### 5. Run with PM2

Create `ecosystem.config.cjs` in the `frontend/` folder:

```js
module.exports = {
  apps: [
    {
      name: 'marketplace-frontend',
      script: '.output/server/index.mjs',
      cwd: '/var/www/multi-vendor/frontend',
      instances: 'max',          // one per CPU core
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: 3000,
        NUXT_PUBLIC_API_BASE: 'https://vendors-api.gurpreetsandhu.tech/api',
      },
    },
  ],
}
```

Start it and enable start-on-boot:

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup systemd    # run the command it prints
```

Useful commands: `pm2 status`, `pm2 logs marketplace-frontend`, `pm2 restart marketplace-frontend`.

### 6. Nginx reverse proxy

Create `/etc/nginx/sites-available/vendors-frontend`:

```nginx
server {
    listen 80;
    server_name vendors.gurpreetsandhu.tech;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    # Long cache for hashed build assets
    location /_nuxt/ {
        proxy_pass http://127.0.0.1:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

Enable it:

```bash
sudo ln -s /etc/nginx/sites-available/vendors-frontend /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### 7. SSL (Let's Encrypt)

Point the domain's DNS **A record** to the server IP first, then run:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d vendors.gurpreetsandhu.tech
```

### 8. Connect to the backend

In the backend's `.env`, allow this frontend's origin, then rebuild the config cache:

```dotenv
FRONTEND_URL=https://vendors.gurpreetsandhu.tech
```

```bash
cd /var/www/multi-vendor/backend && php artisan config:cache
```

### 9. Verify

Open `https://vendors.gurpreetsandhu.tech` and try to register or log in. In the browser DevTools Network tab, requests should go to `https://vendors-api.gurpreetsandhu.tech/api/...`.

---

## Updating an existing deployment

```bash
cd /var/www/multi-vendor/frontend
git pull
npm ci
npm run build
pm2 reload marketplace-frontend    # zero-downtime reload
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| CORS error / request goes to `.../register` without `/api` | Set `NUXT_PUBLIC_API_BASE` to end in `/api`, then rebuild and `pm2 reload`. |
| CORS error with a correct URL | Backend `FRONTEND_URL` must exactly match `https://vendors.gurpreetsandhu.tech`. Run `php artisan config:cache`. |
| 502 Bad Gateway | The Nuxt process isn't running. Check `pm2 status` and `pm2 logs`. |
| Old version still showing | Rebuild with `npm run build`, then `pm2 reload marketplace-frontend`. |
| Port 3000 already in use | Change `PORT` in `ecosystem.config.cjs` and the `proxy_pass` port in Nginx. |
