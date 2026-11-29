const { REST, Routes } = require('discord.js');
const { guildId } = require('../config');
module.exports = {
  name: 'ready', once: true,
  async execute(client) {
    const body = [...client.commands.values()].map(c => c.data.toJSON());
    const route = guildId ? Routes.applicationGuildCommands(client.user.id, guildId) : Routes.applicationCommands(client.user.id);
    await new REST().setToken(process.env.DISCORD_TOKEN).put(route, { body });
    console.log(`Ready: ${client.user.tag} • ${body.length} أمر`);
  },
};
