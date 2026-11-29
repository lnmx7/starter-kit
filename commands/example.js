/* قالب أمر جديد: انسخ هذا الملف وغيّر الاسم والمحتوى، والبوت يحمّله تلقائياً عند التشغيل */
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('say').setDescription('البوت يكرر كلامك (للمشرفين)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages).setDMPermission(false)
    .addStringOption(o => o.setName('text').setDescription('النص').setRequired(true).setMaxLength(1500)),
  cooldown: 5,
  async execute(i) {
    await i.reply({ content: i.options.getString('text'), allowedMentions: { parse: [] } });
  },
};
