# naru-notif

Cloudflare Workers + Cron job that polls a reservation source and sends Telegram notifications when new slots are available.

## Setup

1. Install deps:

```bash
pnpm i # or npm i / yarn
```

2. Configure KV namespace:

```bash
npx wrangler kv namespace create naru-notif-state
# Add the returned id(s) to wrangler.toml under [[kv_namespaces]] id/preview_id
```

3. Set secrets:

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_IDS # comma separated
npx wrangler secret put SOURCE_URL
```

4. Dev

```bash
npm run dev
```

5. Deploy

```bash
npm run deploy
```

## Customize
- Implement `src/domain/normalize.ts` using your source JSON to produce `Opening[]`.
- Optionally adjust cron schedule in `wrangler.toml`. 