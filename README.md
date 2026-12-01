# Discord Bot Starter Kit

> A tidy starting point for any Discord bot: auto-loaded commands and events folders, slash command registration on startup, per-command cooldowns, error handling, and a .env token loader with no extra packages. Ships with /ping, /help and /say as examples; to add a command you just copy a file and edit it. It also ships a ready per-server settings pattern (lib/settings.js) with a /setup example command, so you can add settings that change from inside Discord without editing code.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/starter-kit) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/starter_kit.zip)

**Version:** 1.1.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Dark Studio` `Starter Kit` `Template` `Boilerplate` `Command Handler` `Event Handler`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes
4. Set the token in `DISCORD_TOKEN`
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. (Optional) Copy `.env.example` to `.env` and put the token there instead of the environment variable
7. Start it with the {{Run command}}
8. Included: `/ping`, `/help` and `/say`. To add a command copy `commands/example.js`
9. Open commands/setup.js as an example for adding your own settings that change from inside Discord.

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن (ما يحتاج Intents خاصة)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands`
4. أضف التوكن إلى `DISCORD_TOKEN`
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. (اختياري) انسخ `.env.example` إلى `.env` وضع التوكن فيه بدل خطوة متغير البيئة (اختياري)
7. شغّل المشروع عن طريق {{أمر التشغيل}}
8. الأوامر الجاهزة: `/ping` و`/help` و`/say`. لإضافة أمر انسخ `commands/example.js`
9. افتح commands/setup.js كمثال لإضافة إعداداتك الخاصة التي تتغيّر من داخل ديسكورد.

## 📝 بالعربي

**قالب بوت ديسكورد جاهز**

قالب منظّم لبدء أي بوت ديسكورد بسرعة: مجلدات للأوامر والأحداث تتحمّل تلقائياً، تسجيل أوامر السلاش عند التشغيل، كولداون لكل أمر، معالجة أخطاء، وقراءة التوكن من ملف .env بدون مكتبات إضافية. فيه أوامر /ping و/help و/say كأمثلة، ولإضافة أمر جديد تنسخ ملف وتعدّل. وفيه نمط جاهز لإعدادات كل سيرفر (lib/settings.js) مع أمر /setup كمثال، فتضيف إعدادات تتغيّر من داخل ديسكورد بدون تعديل الكود.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/starter-kit/releases)
