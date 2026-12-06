# EWU Class Routine Maker

A web application deployed on Cloudflare Workers.

## Live application

https://ewu-class-routine-maker.zubairseam.workers.dev

## Deploy

Install Wrangler and authenticate with your Cloudflare account:

```bash
npm install -g wrangler
wrangler login
wrangler deploy
```

The application source is in `worker.js`. The app's frontend is embedded as compressed data in the Worker source and served at the root route.

## Project

- Platform: Cloudflare Workers
- Entry point: `worker.js`
- Compatibility date: `2026-12-06`
