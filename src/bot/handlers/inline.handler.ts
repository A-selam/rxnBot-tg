import { Bot } from "grammy";
import { InlineQueryResultBuilder } from "grammy";

import { Reaction } from "../../models/Reaction";

export const registerInlineHandler = (bot: Bot) => {
  bot.on("inline_query", async (ctx) => {
    const telegramId = ctx.from?.id;
    const query = ctx.inlineQuery?.query?.trim() || "";

    if (!telegramId) {
      return ctx.answerInlineQuery([]);
    }

    // 3. Text search (fallback to recent if no query)
    const searchFilter = query
      ? {
          $text: { $search: query },
        }
      : {};

    const reactions = await Reaction.find(
      searchFilter,
      query ? { score: { $meta: "textScore" } } : undefined,
    )
      .sort(query ? { score: { $meta: "textScore" } } : { createdAt: -1 })
      .limit(20);

    // 4. Format results (InlineQueryResultCachedAudio does NOT support title)
    const results = reactions.map((r) => {
      return InlineQueryResultBuilder.voiceCached(
        r._id.toString(),
        r.title,
        r.telegramFileId,
      );
    });

    try {
      return await ctx.answerInlineQuery(results, { cache_time: 0 });
    } catch (err) {
      console.error("answerInlineQuery failed", err);
      throw err;
    }
  });
};
