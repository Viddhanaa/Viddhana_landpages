# Deployment Guide

This guide covers deploying the VIDDHANA platform to production.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Deployment Options](#deployment-options)
  - [Cloudflare Tunnel (Recommended)](#cloudflare-tunnel-recommended)
  - [Vercel](#vercel)
  - [Docker](#docker)
  - [Traditional VPS](#traditional-vps)
- [SSL/TLS Configuration](#ssltls-configuration)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

- Node.js 18.17 or later
- npm or yarn
- Domain name configured
- SSL certificate (auto-managed with Cloudflare)

## Environment Variables

Create `.env.production`:

```env
# Required
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Optional - API Keys
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key
PROMETHEUS_API_KEY=your_prometheus_key

# Optional - Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Deployment Options

### Cloudflare Tunnel (Recommended)

Cloudflare Tunnel provides secure, zero-trust access without exposing ports.

#### 1. Install Cloudflared

```bash
# Debian/Ubuntu
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb

# Or via package manager
sudo apt install cloudflared
```

#### 2. Authenticate

```bash
cloudflared tunnel login
```

#### 3. Create Tunnel

```bash
cloudflared tunnel create viddhana
```

#### 4. Configure Tunnel

Create `/etc/cloudflared/config.yml`:

```yaml
tunnel: viddhana
credentials-file: /etc/cloudflared/viddhana.json
protocol: quic

ingress:
  - hostname: viddhana.com
    service: http://localhost:3200
  - hostname: www.viddhana.com
    service: http://localhost:3200
  - service: http_status:404
```

#### 5. Add DNS Routes

```bash
cloudflared tunnel route dns viddhana viddhana.com
cloudflared tunnel route dns viddhana www.viddhana.com
```

#### 6. Install as Service

```bash
sudo cloudflared service install
sudo systemctl enable cloudflared
sudo systemctl start cloudflared
```

#### 7. Build and Start Application

```bash
cd /path/to/viddhana-platform
npm run build
PORT=3200 npm run start
```

#### 8. Create Systemd Service (Optional)

Create `/etc/systemd/system/viddhana.service`:

```ini
[Unit]
Description=VIDDHANA Platform
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/viddhana-platform
ExecStart=/usr/bin/npm run start
Restart=on-failure
RestartSec=10
Environment=PORT=3200
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable viddhana
sudo systemctl start viddhana
```

---

### Vercel

The easiest deployment option for Next.js applications.

#### 1. Install Vercel CLI

```bash
npm i -g vercel
```

#### 2. Deploy

```bash
vercel

# For production
vercel --prod
```

#### 3. Configure Environment Variables

Set environment variables in Vercel Dashboard:
- Project Settings → Environment Variables
- Add all required variables

#### 4. Custom Domain

1. Go to Project Settings → Domains
2. Add `viddhana.com`
3. Configure DNS records as instructed

---

### Docker

#### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy necessary files
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
```

#### docker-compose.yml

```yaml
version: '3.8'

services:
  viddhana:
    build: .
    ports:
      - "3200:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=${WALLETCONNECT_PROJECT_ID}
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/"]
      interval: 30s
      timeout: 10s
      retries: 3
```

#### Build and Run

```bash
# Build image
docker build -t viddhana-platform .

# Run container
docker run -d -p 3200:3000 --name viddhana viddhana-platform

# Or with docker-compose
docker-compose up -d
```

---

### Traditional VPS

#### 1. Setup Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2
```

#### 2. Clone and Build

```bash
cd /var/www
git clone https://github.com/viddhana/viddhana-platform.git
cd viddhana-platform
npm install
npm run build
```

#### 3. Start with PM2

```bash
# Start application
PORT=3200 pm2 start npm --name "viddhana" -- start

# Save PM2 process list
pm2 save

# Setup startup script
pm2 startup
```

#### 4. Nginx Reverse Proxy

Create `/etc/nginx/sites-available/viddhana`:

```nginx
server {
    listen 80;
    server_name viddhana.com www.viddhana.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name viddhana.com www.viddhana.com;

    ssl_certificate /etc/letsencrypt/live/viddhana.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/viddhana.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3200;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/viddhana /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## SSL/TLS Configuration

### Cloudflare (Automatic)

SSL is automatically managed by Cloudflare when using Tunnel.

### Let's Encrypt (Manual)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d viddhana.com -d www.viddhana.com

# Auto-renewal is configured automatically
sudo certbot renew --dry-run
```

---

## Monitoring

### Health Check Endpoint

The application responds to health checks at `/`:

```bash
curl -I https://viddhana.com/
# Should return HTTP 200
```

### PM2 Monitoring

```bash
# View logs
pm2 logs viddhana

# Monitor resources
pm2 monit

# View status
pm2 status
```

### Cloudflare Analytics

Monitor traffic, performance, and security in Cloudflare Dashboard.

---

## Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Find process using port
lsof -i :3200

# Kill process
sudo fuser -k 3200/tcp
```

#### Build Failures

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

#### Cloudflare Tunnel Not Connecting

```bash
# Check tunnel status
cloudflared tunnel info viddhana

# View logs
sudo journalctl -u cloudflared -f

# Restart tunnel
sudo systemctl restart cloudflared
```

#### Application Crashes

```bash
# Check PM2 logs
pm2 logs viddhana --lines 100

# Check system logs
sudo journalctl -u viddhana -f
```

### Useful Commands

```bash
# Rebuild and restart
npm run build && pm2 restart viddhana

# Check application status
curl -s -o /dev/null -w "%{http_code}" https://viddhana.com

# View resource usage
pm2 monit
```

---

## Checklist

Before going live:

- [ ] Environment variables configured
- [ ] SSL certificate valid
- [ ] Health checks passing
- [ ] DNS propagated
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Error tracking configured
- [ ] Performance optimized

---

## Support

For deployment issues:
- Check [GitHub Issues](https://github.com/viddhana/viddhana-platform/issues)
- Join [Discord #dev-ops](https://discord.gg/viddhana)
- Email: devops@viddhana.com
