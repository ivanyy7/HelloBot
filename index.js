require('dotenv').config();
const { Bot } = require('grammy');

const token = process.env.BOT_TOKEN?.trim();
if (!token) {
  console.error('Ошибка: BOT_TOKEN не найден в .env');
  process.exit(1);
}

const bot = new Bot(token);

const greetings = ['Привет!', 'Здравствуйте!', 'Добрый день!'].sort(() => Math.random() - 0.5);
let messageCount = 0;

bot.on('message', (ctx) => {
  const greeting = greetings[messageCount % greetings.length];
  messageCount += 1;
  ctx.reply(greeting);
});

bot.start().then(() => {
  console.log('Бот запущен.');
});
