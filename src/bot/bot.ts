import { Bot } from "grammy";
import { config } from "../config/env";
import { registerHandlers } from "./handlers";

export const bot = new Bot(config.botToken);

registerHandlers(bot);

bot.command("start", async (ctx) => {
  await ctx.reply("Welcome to Reaction Bot 🎧");
});
