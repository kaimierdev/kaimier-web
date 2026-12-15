FROM node:20-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@12.23.0 --activate
COPY package.json ./
RUN pnpm install --frozen-lockfile=false --allow-build=esbuild,@parcel/watcher

COPY . .
RUN pnpm generate

FROM nginx:1.27-alpine
COPY --from=builder /app/.output/public /usr/share/nginx/html
