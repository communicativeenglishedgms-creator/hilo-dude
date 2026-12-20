# Cloudflare Launch Guide

This project builds as a fast, zero-backend static site with `npm run build` and outputs directly to `dist/`.

## Cloudflare Pages

1. Connect this repository in the Cloudflare Dashboard under **Workers & Pages > Create > Pages**.
2. Use these build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Deploy. SPA fallback routing (`public/_redirects`) and security/cache headers (`public/_headers`) are copied into `dist/` automatically during the build.

## Cloudflare Workers Static Assets (CLI)

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` is preconfigured to serve `./dist` with single-page application routing.
