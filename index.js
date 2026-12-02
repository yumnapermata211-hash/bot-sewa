const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('Halo ka! 👋 Selamat datang di Bot Sewa!\n\nKetik /harga untuk liat harga\nKetik /sewa untuk sewa');
});

bot.command('harga', (ctx) => {
  ctx.reply('💰 HARGA SEWA:\n\n1 Hari : 5k\n3 Hari : 12k\n7 Hari : 25k\n30 Hari : 80k\n\nKetik /sewa untuk order!');
});

bot.command('sewa', (ctx) => {
  ctx.reply('Untuk sewa, chat admin ya ka: @zrray1_\n\nFormat: Mau sewa berapa hari?');
});

bot.launch();
console.log('Bot jalan!');
