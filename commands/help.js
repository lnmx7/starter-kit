const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { color } = require('../config');
module.exports = {
  data: new SlashCommandBuilder().setName('help').setDescription('قائمة أوامر البوت'),
  async execute(i) {
    const list = [...i.client.commands.values()].map(c => `**/${c.data.name}** — ${c.data.description}`).join('\n');
    i.reply({ embeds: [new EmbedBuilder().setColor(color).setTitle('الأوامر').setDescription(list)], ephemeral: true });
  },
};
