const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

/* يقرأ ملف .env لو موجود (بدون مكتبات خارجية) */
if (fs.existsSync('.env')) for (const l of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = l.match(/^\s*([\w.]+)\s*=\s*(.*?)\s*$/); if (m && !l.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
if (!process.env.DISCORD_TOKEN) { console.error('ضع التوكن في .env أو في متغير البيئة DISCORD_TOKEN'); process.exit(1); }

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.commands = new Collection();
client.cooldowns = new Collection();

/* حمّل كل الأوامر من مجلد commands */
const files = d => fs.readdirSync(path.join(__dirname, d)).filter(f => f.endsWith('.js'));
for (const f of files('commands')) {
  const c = require(`./commands/${f}`);
  if (!c.data || !c.execute) { console.warn(`تجاهل commands/${f}: ينقصه data أو execute`); continue; }
  client.commands.set(c.data.name, c);
}
/* حمّل كل الأحداث من مجلد events */
for (const f of files('events')) {
  const e = require(`./events/${f}`);
  client[e.once ? 'once' : 'on'](e.name, (...a) => e.execute(...a, client));
}
process.on('unhandledRejection', e => console.error('Unhandled:', e));
client.login(process.env.DISCORD_TOKEN);
