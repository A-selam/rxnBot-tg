import dotenv from "dotenv";

dotenv.config();

const {
  BOT_TOKEN,
  WEBHOOK_URL,
  RENDER_EXTERNAL_URL,
  WEBHOOK_SECRET_TOKEN,
  MONGO_URI,
  PORT,
} = process.env;

if (!BOT_TOKEN) {
  throw new Error("BOT_TOKEN is required. Add it to your .env");
}

if (!MONGO_URI) {
  throw new Error("MONGO_URI is required. Add it to your .env");
}

const webhookBaseUrl = WEBHOOK_URL || RENDER_EXTERNAL_URL;

if (!webhookBaseUrl) {
  throw new Error(
    "WEBHOOK_URL or RENDER_EXTERNAL_URL is required. Configure one for Telegram webhook mode.",
  );
}

export const config = {
  botToken: BOT_TOKEN,
  mongoUri: MONGO_URI,
  webhookUrl: webhookBaseUrl,
  webhookSecretToken: WEBHOOK_SECRET_TOKEN,
  port: PORT ? Number(PORT) : 4000,
};
