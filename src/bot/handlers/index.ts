import { Bot } from "grammy";
import { registerInlineHandler } from "./inline.handler";

export const registerHandlers = (bot: Bot) => {
  registerInlineHandler(bot);
};
