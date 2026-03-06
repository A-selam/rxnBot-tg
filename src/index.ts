import express from "express";
import { webhookCallback } from "grammy";
import { bot } from "./bot/bot";
import { connectDB } from "./db/mongo";
import { config } from "./config/env";

const app = express();
app.use(express.json());

const PORT = config.port;

const start = async () => {
  await connectDB();

  app.use(
    "/webhook",
    webhookCallback(bot, "express", {
      secretToken: config.webhookSecretToken,
    }),
  );

  app.get("/health", (_, res) => {
    res.send("OK");
  });

  app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);

    await bot.api.setWebhook(`${config.webhookUrl}/webhook`, {
      secret_token: config.webhookSecretToken,
    });
    console.log("Webhook set");
  });
};

start();
