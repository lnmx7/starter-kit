/* إعدادات لكل سيرفر تُحفظ في settings.json بجانب البوت (حفظ مؤجّل وآمن).
 * الاستخدام:
 *   const settings = require('../lib/settings');
 *   const s = settings.get(guildId, { color: '#5865f2' });  // يرجع الإعدادات مع القيم الافتراضية
 *   settings.set(guildId, { color: '#ff8800' });              // يحدّث ويحفظ
 */
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'settings.json');
let data = {};
try { data = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { /* لا يوجد ملف بعد */ }

let timer = null;
function flush() {
  timer = null;
  try { fs.writeFileSync(FILE + '.tmp', JSON.stringify(data, null, 2)); fs.renameSync(FILE + '.tmp', FILE); }
  catch (e) { console.error('تعذّر حفظ settings.json:', e.message); }
}
const later = () => { if (!timer) timer = setTimeout(flush, 2000); timer.unref?.(); };
process.on('exit', () => { if (timer) flush(); });

module.exports = {
  get: (guildId, defaults = {}) => ({ ...defaults, ...(data[guildId] || {}) }),
  set: (guildId, patch) => { data[guildId] = { ...(data[guildId] || {}), ...patch }; later(); return data[guildId]; },
  reset: guildId => { delete data[guildId]; later(); },
};
