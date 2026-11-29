module.exports = {
  name: 'interactionCreate',
  async execute(i, client) {
    if (!i.isChatInputCommand()) return;
    const cmd = client.commands.get(i.commandName); if (!cmd) return;
    /* كولداون لكل مستخدم */
    if (cmd.cooldown) {
      const k = `${i.commandName}:${i.user.id}`, until = client.cooldowns.get(k) || 0;
      if (Date.now() < until) return i.reply({ content: `⏳ انتظر ${Math.ceil((until - Date.now()) / 1000)} ثانية`, ephemeral: true });
      client.cooldowns.set(k, Date.now() + cmd.cooldown * 1000);
    }
    try { await cmd.execute(i, client); }
    catch (e) {
      console.error(`خطأ في /${i.commandName}:`, e);
      const m = { content: '❌ صار خطأ أثناء تنفيذ الأمر', ephemeral: true };
      (i.deferred || i.replied ? i.followUp(m) : i.reply(m)).catch(() => {});
    }
  },
};
