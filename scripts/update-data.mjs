// اجرا در GitHub Actions: داده‌ها را در پوشهٔ داده‌شده (پیش‌فرض public/data) می‌نویسد
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { collectAll } from '../lib/sources.mjs';
import { updateReports } from '../lib/reports.mjs';

const dir = process.argv[2] || 'public/data';
await mkdir(dir, { recursive: true });
const read = async (f) => { try { return JSON.parse(await readFile(join(dir, f), 'utf8')); } catch { return {}; } };
const { prices, news } = await collectAll(await read('prices.json'), await read('news.json'));
await writeFile(join(dir, 'prices.json'), JSON.stringify(prices));
await writeFile(join(dir, 'news.json'), JSON.stringify(news));
const reports = updateReports(await read('reports.json'), prices, news);
await writeFile(join(dir, 'reports.json'), JSON.stringify(reports));
console.log('done:', prices.crypto?.length || 0, 'coins,', Object.keys(prices.iran || {}).length, 'iran,', news.items.length, 'news,', Object.keys(reports).length, 'report days');
