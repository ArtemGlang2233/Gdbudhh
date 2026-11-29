// Скачивает анимации подарков Telegram в папку anim/ (Lottie .json или .webm + index.json).
// Запуск: node export-anim.mjs   (нужен Node 22+ и интернет)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
try { for (const l of fs.readFileSync(path.join(root, '.env'), 'utf8').split('\n')) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ''); } } catch {}
let TOKEN = (process.env.BOT_TOKEN || '').trim();
if (!TOKEN) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  TOKEN = (await rl.question('Вставьте токен бота (BotFather) и нажмите Enter: ')).trim(); rl.close();
}
if (!TOKEN) { console.error('Токен не указан.'); process.exit(1); }

const out = path.join(root, 'anim');
fs.mkdirSync(out, { recursive: true });
const api = async (method, body = {}) => (await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json();

const r = await api('getAvailableGifts');
if (!r.ok) { console.error('getAvailableGifts:', r.description || 'нет ответа (проверьте токен и интернет)'); process.exit(1); }
const gifts = r.result?.gifts || [];
console.log('Подарков в каталоге Telegram:', gifts.length);

const index = { updated: Date.now(), gifts: {} };
let ok = 0, skip = 0;
for (const g of gifts) {
  const st = g.sticker; const id = String(g.id || '');
  if (!id || !st || (!st.is_animated && !st.is_video)) { skip++; continue; }
  try {
    const f = await api('getFile', { file_id: st.file_id });
    if (!f.ok) throw new Error(f.description || 'getFile');
    const res = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.result.file_path}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (st.is_video) { fs.writeFileSync(path.join(out, id + '.webm'), buf); index.gifts[id] = 'webm'; }
    else { const json = zlib.gunzipSync(buf).toString('utf8'); JSON.parse(json); fs.writeFileSync(path.join(out, id + '.json'), json); index.gifts[id] = 'json'; }
    ok++; process.stdout.write('.');
  } catch (e) { skip++; console.error('\nПодарок ' + id + ': ' + e.message); }
}
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(index));
console.log(`\nГотово: скачано ${ok}, пропущено ${skip}. Загрузите ВСЁ из папки anim в репозиторий GitHub (папка anim).`);
