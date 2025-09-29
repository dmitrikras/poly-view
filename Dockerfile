FROM node:22.20.0-alpine AS build

RUN corepack enable && corepack prepare pnpm@10.17.1 --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

ARG VITE_SENTRY_DSN_KEY
ARG VITE_POLYMARKET_GAMMA_API_URL
ARG VITE_POLYMARKET_DATA_V2_API_URL
ARG VITE_DEFILLAMA_API_URL
ARG VITE_POLYMARKET_REF_CODE
ARG VITE_POSTHOG_KEY

COPY . .
RUN pnpm build

FROM nginx:1.28.0-alpine

COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~ ^/assets/.+\.(js|css)$ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
EOF

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
