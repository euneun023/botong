#!/usr/bin/env bash
# Cloudflare Pages build: static export into ./out.
# Applies the static-export settings at build time only, so next.config.ts and
# the app routes stay unchanged for other environments.
set -euo pipefail

sed -i '/cacheComponents/d;/partialPrefetching/d' next.config.ts
sed -i 's#const nextConfig: NextConfig = {#const nextConfig: NextConfig = {\n  output: "export",\n  images: { unoptimized: true },#' next.config.ts
for f in app/sitemap.ts app/robots.ts; do
  sed -i "1i export const dynamic = 'force-static';" "$f"
done

npx next build
