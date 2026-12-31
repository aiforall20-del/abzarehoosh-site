// سرور ابزارهوش روی لیارا: موتور دادهٔ لحظه‌ای + رندر سمت سرور (SEO) + API
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
import * as S from './lib/sources.mjs';
import { PAGES, renderDocument, ASSETS, CAT, SITE, CONV } from './public/assets/render.mjs';
import { ARTICLES } from './lib/articles.mjs';
import * as RP from './lib/reports.mjs';
import './lib/pages-extra.mjs';

const ROOT = join(process.cwd(), 'public');
const PORT = process.env.PORT || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.woff2': 'font/woff2'
};

// ---------------- موتور داده ----------------
const readSeed = async (f) => { try { return JSON.parse(await readFile(join(ROOT, 'data', f), 'utf8')); } catch { return {}; } };
const D = { prices: await readSeed('prices.json'), news: await readSeed('news.json') };
D.news.items ||= [];
D.articles = ARTICLES;
D.reports = await readSeed('reports.json');
const T = { crypto: 0, global: 0, fng: 0, iran: 0, news: 0 }; // زمان آخرین دادهٔ تازهٔ هر بخش
const status = {};
const touch = () => { D.prices.updated = new Date().toISOString(); };

function every(name, ms, fn, delay = 0) {
  const run = async () => {
    const t0 = Date.now();
    try { const info = await fn(); status[name] = { ok: true, at: new Date().toISOString(), ms: Date.now() - t0, info }; }
    catch (e) { status[name] = { ok: false, at: new Date().toISOString(), ms: Date.now() - t0, error: String(e.message || e) }; }
    setTimeout(run, ms);
  };
  setTimeout(run, delay);
}

every('tgju', 60e3, async () => { D.prices.iran = await S.fetchIran(D.prices.iran || {}); T.iran = Date.now(); touch(); return Object.keys(D.prices.iran).length; });
every('coingecko', 60e3, async () => {
  const list = await S.fetchMarkets();
  const keepSpark = Object.fromEntries((D.prices.crypto || []).map((c) => [c.id, c.spark]));
  D.prices.crypto = list.map((c) => ({ ...c, spark: c.spark?.length ? c.spark : keepSpark[c.id] }));
  T.crypto = Date.now(); touch(); return list.length;
}, 2000);
every('coingecko-global', 5 * 60e3, async () => { D.prices.global = await S.fetchGlobal(); T.global = Date.now(); return 'ok'; }, 8000);
every('fear-greed', 15 * 60e3, async () => { D.prices.fng = await S.fetchFng(); T.fng = Date.now(); return D.prices.fng.value; }, 4000);
// پشتیبان: اگر CoinGecko از ایران در دسترس نبود، قیمت‌ها از نوبیتکس به‌روز می‌شوند
every('nobitex', 60e3, async () => {
  const crypto = D.prices.crypto || [];
  const nb = await S.fetchNobitex(crypto.slice(0, 60).map((c) => c.symbol));
  if (nb.USDT_RLS && Date.now() - T.iran > 5 * 60e3 && D.prices.iran) {
    D.prices.iran.usdt = { ...(D.prices.iran.usdt || { fa: 'تتر (تومانی)', group: 'currency' }), ...nb.USDT_RLS, ts: null };
  }
  if (Date.now() - T.crypto < 3 * 60e3) return 'standby';
  let n = 0;
  for (const c of crypto) { const x = nb[c.symbol]; if (x && c.symbol !== 'USDT') { Object.assign(c, { price: x.price, ch24h: x.ch24h ?? c.ch24h, high: x.high ?? c.high, low: x.low ?? c.low }); n++; } }
  if (n) touch();
  return n + ' coins';
}, 6000);
every('news', 2 * 60e3, async () => {
  const { items, status: st } = await S.fetchNews(D.news.items);
  D.news = { items, updated: new Date().toISOString() }; T.news = Date.now();
  return st;
}, 1000);
// دادهٔ پشتیبان از گیت‌هاب (شاخهٔ data که GitHub Actions هر ۱۰ دقیقه می‌سازد)
every('github', 3 * 60e3, async () => {
  const base = `https://raw.githubusercontent.com/${S.GH_REPO}/data/`;
  const [p, n] = await Promise.all([S.get(base + 'prices.json?t=' + Date.now()), S.get(base + 'news.json?t=' + Date.now())]);
  const gt = new Date(p.updated || 0).getTime(), used = [];
  for (const k of ['crypto', 'global', 'fng', 'iran']) {
    if (p[k] && gt > T[k] + 60e3) { D.prices[k] = p[k]; T[k] = gt; used.push(k); }
  }
  try { const rp = await S.get(base + 'reports.json?t=' + Date.now()); D.reports = RP.mergeReports(D.reports, rp); used.push('reports'); } catch {}
  if (n.items?.length) { const before = D.news.items[0]?.link; D.news.items = S.mergeNews(n.items, D.news.items); if (D.news.items[0]?.link !== before) used.push('news'); }
  if (used.length) touch();
  return used.length ? 'used: ' + used.join(',') : 'up to date';
}, 3000);

// گزارش روزانه: هر ۵ دقیقه گزارش امروز با آخرین قیمت‌ها و تیترها کامل می‌شود
every('reports', 5 * 60e3, async () => { if (!T.iran && !T.crypto) return 'waiting'; RP.updateReports(D.reports, D.prices, D.news); return Object.keys(D.reports).length + ' days'; }, 90e3);

// ---------------- مسیرها ----------------
// آدرس‌های نسخهٔ قدیمی سایت که در گوگل ثبت شده‌اند (برای رفع خطای 404 در Search Console)
const LEGACY = [
  [/^\/prompts(\/.*)?$/, '/learn'], [/^\/courses(_?\/learn)?$/, '/learn'], [/^\/courses_\/learn$/, '/learn'],
  [/^\/tools(\/.*)?$/, '/'], [/^\/shop(\/.*)?$/, '/'], [/^\/(track|receipts|orders|checkout)$/, '/'],
  [/^\/(contact|tickets|refund|rules|privacy|ads)$/, '/about'],
  [/^\/gold$/, '/price/gold-18k'], [/^\/dollar$/, '/price/dollar']
];
const legacy = (p) => { for (const [re, to] of LEGACY) if (re.test(p)) return to; return null; };
const REDIRECT = { '/index.html': '/', '/index': '/', '/crypto.html': '/crypto', '/market.html': '/market', '/news.html': '/news', '/converter.html': '/converter', '/about.html': '/about', '/404.html': '/' };
function route(pathname, qs) {
  const p = pathname;
  if (p === '/') return { page: 'home' };
  if (['/crypto', '/market', '/converter', '/about'].includes(p)) return { page: p.slice(1) };
  if (p.startsWith('/converter/') && CONV[p.slice(11)]) return { page: 'converter', param: p.slice(11) };
  if (p === '/news') return { page: 'news', st: qs.get('q') ? { q: qs.get('q').slice(0, 60) } : undefined };
  let m;
  if ((m = p.match(/^\/news\/([a-z]+)$/)) && CAT[m[1]]) return { page: 'news', param: m[1] };
  if ((m = p.match(/^\/coin\/([a-z0-9-]+)$/))) return { page: 'coin', param: m[1] };
  if ((m = p.match(/^\/price\/([a-z0-9-]+)$/))) return { page: 'price', param: m[1] };
  if (p === '/calculator') return { page: 'calculators' };
  if (p === '/calculator/coin-bubble') return { page: 'calcCoinBubble' };
  if (p === '/calculator/gold-price') return { page: 'calcGoldPrice' };
  if (p === '/report') return { page: 'reports' };
  if ((m = p.match(/^\/report\/(\d{4}-\d{2}-\d{2})$/))) return { page: 'report', param: m[1] };
  if (p === '/learn') return { page: 'learn' };
  if ((m = p.match(/^\/learn\/([a-z0-9-]+)$/))) return { page: 'article', param: m[1] };
  return null;
}
function sitemap() {
  const liveMod = D.prices.updated || new Date().toISOString();
  const latestArt = ARTICLES.map((a) => a.date).filter(Boolean).sort().pop() || '2026-12-31';
  const repKeys = Object.keys(D.reports || {}).sort();
  const latestRep = repKeys.length ? D.reports[repKeys.at(-1)].at : liveMod;
  const aboutMod = '2026-12-31';
  const urls = [
    ['/', 'always', '1.0', liveMod], ['/crypto', 'always', '0.9', liveMod], ['/market', 'always', '0.9', liveMod], ['/news', 'always', '0.9', liveMod],
    ['/converter', 'daily', '0.7', liveMod], ...Object.keys(CONV).map((k) => [`/converter/${k}`, 'hourly', '0.7', liveMod]),
    ['/calculator', 'weekly', '0.8', liveMod], ['/calculator/coin-bubble', 'hourly', '0.8', liveMod], ['/calculator/gold-price', 'hourly', '0.8', liveMod],
    ['/about', 'monthly', '0.4', aboutMod],
    ...Object.keys(CAT).map((k) => [`/news/${k}`, 'always', '0.8', liveMod]),
    ...Object.entries(ASSETS).filter(([k]) => D.prices.iran?.[k]).map(([, a]) => [`/price/${a[0]}`, 'always', '0.8', liveMod]),
    ...(D.prices.crypto || []).map((c) => [`/coin/${c.id}`, 'hourly', c.rank <= 20 ? '0.8' : '0.6', liveMod]),
    ['/report', 'daily', '0.7', latestRep], ...repKeys.map((k) => [`/report/${k}`, 'monthly', '0.5', D.reports[k].at || latestRep]),
    ['/learn', 'weekly', '0.7', latestArt], ...ARTICLES.map((a) => [`/learn/${a.slug}`, 'monthly', '0.7', a.date || latestArt])
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, f, p, mod]) => `<url><loc>${SITE.url}${u}</loc><lastmod>${mod}</lastmod><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`;
}

function send(req, res, status, body, type, extra = {}) {
  const headers = { 'content-type': type, 'x-content-type-options': 'nosniff', ...extra };
  let buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  if (/gzip/.test(req.headers['accept-encoding'] || '') && /html|css|javascript|json|svg|xml|text/.test(type) && buf.length > 1024) {
    buf = gzipSync(buf); headers['content-encoding'] = 'gzip'; headers.vary = 'Accept-Encoding';
  }
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : buf);
}
const JSONT = 'application/json; charset=utf-8', HTML = 'text/html; charset=utf-8';
const htmlCache = new Map();

createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x');
    let p = decodeURIComponent(u.pathname);
    if (p.length > 1 && p.endsWith('/')) return send(req, res, 301, '', HTML, { location: p.replace(/\/+$/, '') + u.search });
    if (REDIRECT[p]) return send(req, res, 301, '', HTML, { location: REDIRECT[p] });
    { const lg = legacy(p); if (lg) return send(req, res, 301, '', HTML, { location: lg }); }
    if (req.headers.host && /^www\./.test(req.headers.host)) return send(req, res, 301, '', HTML, { location: SITE.url + p + u.search });

    // API
    if (p === '/api/prices' || p === '/data/prices.json') return send(req, res, 200, JSON.stringify(D.prices), JSONT, { 'cache-control': 'no-cache', 'access-control-allow-origin': '*' });
    if (p === '/api/news' || p === '/data/news.json') return send(req, res, 200, JSON.stringify(D.news), JSONT, { 'cache-control': 'no-cache', 'access-control-allow-origin': '*' });
    if (p === '/api/status') return send(req, res, 200, JSON.stringify({ now: new Date().toISOString(), uptime: process.uptime() | 0, fresh: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v ? Math.round((Date.now() - v) / 1000) + 's ago' : 'never'])), coins: D.prices.crypto?.length, news: D.news.items.length, status }, null, 2), JSONT, { 'cache-control': 'no-store' });
    if (p === '/sitemap.xml') return send(req, res, 200, sitemap(), 'application/xml; charset=utf-8', { 'cache-control': 'public, max-age=600' });
    if (p === '/robots.txt') return send(req, res, 200, `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /data/\n\nSitemap: ${SITE.url}/sitemap.xml\n`, 'text/plain; charset=utf-8');

    // صفحه‌ها (رندر سمت سرور)
    const r = route(p, u.searchParams);
    if (r) {
      const P = PAGES[r.page];
      const m = P.meta.call(P, D, r.param, r.st?.q);
      if (m) {
        const key = p + u.search;
        const c = htmlCache.get(key);
        let html;
        if (c && Date.now() - c.t < 15000) html = c.html;
        else { html = renderDocument(r, D, m); htmlCache.set(key, { t: Date.now(), html }); if (htmlCache.size > 500) htmlCache.clear(); }
        return send(req, res, 200, html, HTML, { 'cache-control': 'no-cache', 'content-language': 'fa' });
      }
    }

    // فایل‌های ثابت
    if (!p.endsWith('.html')) {
      const file = normalize(join(ROOT, p));
      if (file.startsWith(ROOT)) {
        try {
          if ((await stat(file)).isFile()) {
            const ext = extname(file);
            return send(req, res, 200, await readFile(file), TYPES[ext] || 'application/octet-stream', { 'cache-control': /\.(css|mjs|js)$/.test(ext) ? 'public, max-age=3600' : 'public, max-age=86400' });
          }
        } catch {}
      }
    }
    const nf = { page: 'notfound' };
    return send(req, res, 404, renderDocument(nf, D, PAGES.notfound.meta()), HTML);
  } catch (e) {
    console.error(e);
    send(req, res, 500, 'خطای سرور', 'text/plain; charset=utf-8');
  }
}).listen(PORT, () => console.log('ابزارهوش روی پورت', PORT));
