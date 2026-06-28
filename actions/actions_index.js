export function registerStart(bot) {
  bot.start(async (ctx) => await ctx.reply("Hello"));
}
