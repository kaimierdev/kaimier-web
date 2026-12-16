FROM node:20-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@12.23.0 --activate
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile=false --allow-build=esbuild,@parcel/watcher

COPY . .
RUN pnpm build

FROM nginx:1.27-alpine
COPY redirects.conf /etc/nginx/conf.d/redirects.conf
COPY --from=builder /app/.output/public /usr/share/nginx/html
