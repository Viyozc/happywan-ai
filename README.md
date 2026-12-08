# HappyWan AI Video

Next.js (vinext) app on Cloudflare Workers for **HappyWan** video generation.

- **Production:** https://happywanai.site (also https://www.happywanai.site)
- **Workers.dev:** https://happywan-ai.viyozhang.workers.dev
- **No image generation module** — video only: text-to-video, image-to-video, reference-to-video, edit/extend
- **D1** stores jobs and asset metadata
- **R2** stores uploads and generated outputs
- Mock provider by default (`HAPPYWAN_MOCK=1`); wire Alibaba Model Studio when ready

## Stack

- Next.js App Router via [vinext](https://github.com/cloudflare/vinext)
- Tailwind CSS + lucide-react
- Cloudflare Workers + D1 + R2 (`cloudflare.config.ts`)

## Setup

```bash
yarn install --ignore-engines   # cf CLI currently wants a newer Node patch
yarn dev
```

Open `http://localhost:5173/` (or the port Vite prints).  
D1 tables are created automatically on first API request via `lib/schema.ts`. Remote deploys can also use `migrations/0001_init.sql` with `cf d1 migrations apply <database-id>`.

## Scripts

| Script | Purpose |
| --- | --- |
| `yarn dev` | Local Vite + Workers runtime |
| `yarn build` | Production Worker build |
| `yarn start` | Preview built Worker |
| `yarn deploy` | Deploy with `vinext-cloudflare` |
| `yarn db:migrate:local` | Apply D1 migrations locally |
| `yarn db:migrate` | Apply D1 migrations remotely |
| `yarn cf-typegen` | Generate Cloudflare binding types |

## Bindings

Configured in `cloudflare.config.ts`:

- `DB` → D1 database `happywan-db`
- `MEDIA` → R2 bucket `happywan-media`
- `HAPPYWAN_API_KEY` (secret)
- `HAPPYWAN_WORKSPACE_HOST` (workspace host for Model Studio)
- `HAPPYWAN_MOCK` (`1` = local mock generation)

Local secrets live in `.dev.vars`.

## Pages

- `/` studio landing
- `/text-to-video`
- `/image-to-video`
- `/reference-to-video`
- `/video-editor`
- `/jobs`

Legacy Seevio static clone is kept under `legacy/` for reference only.
