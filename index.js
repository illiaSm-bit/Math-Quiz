import { Telegraf, Markup, session } from "telegraf";
import { callbackQuery } from "telegraf/filters";
import "dotenv/config";
import { registerStart } from "./actions/actions_index.js";

const bot = new Telegraf(process.env.BOT_API);
bot.use(session({ defaultSession: () => ({}) }));
registerStart(bot);

bot.launch();
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
