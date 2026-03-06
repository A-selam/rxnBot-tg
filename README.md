# Reaction Bot

Telegram inline reaction bot with webhook mode, Express, and MongoDB.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and set values.

3. Start dev server:

```bash
npm run dev
```

## Render Deployment (Webhook)

Deploy this project as a **Web Service** on Render (not a background worker), because Telegram webhook requires a public HTTPS endpoint.

### Render Settings

- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Auto Deploy: enabled

### Required Environment Variables

- `BOT_TOKEN`: Telegram bot token from BotFather
- `MONGO_URI`: MongoDB connection string (Atlas recommended)
- `WEBHOOK_SECRET_TOKEN`: random long string (recommended)

### Optional Environment Variables

- `WEBHOOK_URL`: public base URL for your app. If omitted, app uses Render's `RENDER_EXTERNAL_URL`.
- `PORT`: Render sets this automatically.

### Webhook Endpoint

The app exposes webhook at:

- `/webhook`

Health check endpoint:

- `/health`

### Notes

- Do not use an `ngrok` URL in production `WEBHOOK_URL`.
- If bot token was ever committed to source control, rotate it in BotFather immediately.
