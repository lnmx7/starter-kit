const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('ping').setDescription('سرعة استجابة البوت'),
  cooldown: 3, // ثواني (اختياري)
  async execute(i) {
    const s = await i.reply({ content: '🏓 ...', fetchReply: true });
    i.editReply(`🏓 البوت: **${s.createdTimestamp - i.createdTimestamp}ms** • الاتصال: **${Math.round(i.client.ws.ping)}ms**`);
  },
};
