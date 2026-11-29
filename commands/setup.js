/* مثال على إعدادات تتغيّر من داخل ديسكورد بدل تعديل الكود.
 * /setup بدون خيارات = عرض الإعدادات، ومع خيارات = حفظها. أي أمر آخر يقدر يقرأها من lib/settings.js */
const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ChannelType, MessageFlags } = require('discord.js');
const settings = require('../lib/settings');
const config = require('../config');

const DEFAULTS = { color: '#' + config.color.toString(16).padStart(6, '0'), logChannel: null };

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup').setDescription('إعدادات البوت لهذا السيرفر (بدون خيارات = عرض الإعدادات الحالية)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild).setDMPermission(false)
    .addStringOption(o => o.setName('color').setDescription('لون الرسائل بصيغة HEX مثل #ff8800').setMaxLength(7))
    .addChannelOption(o => o.setName('log_channel').setDescription('روم السجلات').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement))
    .addBooleanOption(o => o.setName('reset').setDescription('إرجاع الإعدادات الافتراضية')),
  cooldown: 3,
  async execute(i) {
    const eph = MessageFlags.Ephemeral;
    if (i.options.getBoolean('reset')) settings.reset(i.guildId);
    const color = i.options.getString('color'), ch = i.options.getChannel('log_channel');
    const patch = {};
    if (color) {
      if (!/^#?[0-9a-f]{6}$/i.test(color.trim())) return i.reply({ content: '❌ اللون لازم يكون HEX مثل `#ff8800`', flags: eph });
      patch.color = '#' + color.trim().replace('#', '').toLowerCase();
    }
    if (ch) patch.logChannel = ch.id;
    if (Object.keys(patch).length) settings.set(i.guildId, patch);
    const s = settings.get(i.guildId, DEFAULTS);
    const embed = new EmbedBuilder().setColor(parseInt(s.color.slice(1), 16))
      .setTitle(Object.keys(patch).length ? '✅ تم حفظ الإعدادات' : '⚙️ إعدادات السيرفر')
      .setDescription(`🎨 اللون: \`${s.color}\`\n📋 روم السجلات: ${s.logChannel ? `<#${s.logChannel}>` : 'غير محدد'}`);
    return i.reply({ embeds: [embed], flags: eph });
  },
};
