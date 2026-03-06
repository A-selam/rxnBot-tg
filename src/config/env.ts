import dotenv from "dotenv";

dotenv.config();

const { BOT_TOKEN, WEBHOOK_URL, PORT } = process.env;

if (!BOT_TOKEN) {
  throw new Error("BOT_TOKEN is required. Add it to your .env");
}

if (!WEBHOOK_URL) {
  throw new Error("WEBHOOK_URL is required. Add it to your .env");
}

export const config = {
  botToken: BOT_TOKEN,
  webhookUrl: WEBHOOK_URL,
  port: PORT ? Number(PORT) : 4000,
};
