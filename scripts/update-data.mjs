// به‌روزرسانی خودکار قیمت‌ها و اخبار — توسط GitHub Actions اجرا می‌شود
// خروجی: public/data/prices.json و public/data/news.json
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const DATA_DIR = new URL('../public/data/', import.meta.url);
const UA = 'Mozilla/5.0 (compatible; AbzarehooshBot/1.0; +https://abzarehoosh.ir)';

async function get(url, type = 'json', timeout = 20000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json, application/xml, text/xml, text/html' }, signal: ctrl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return type === 'json' ? await r.json() : await r.text();
  } finally { clearTimeout(t); }
}
async function readOld(name) {
  try { return JSON.parse(await readFile(new URL(name, DATA_DIR), 'utf8')); } catch { return {}; }
}
const num = (s) => { const n = parseFloat(String(s ?? '').replace(/,/g, '')); return isFinite(n) ? n : null; };

// ---------------- ارزهای دیجیتال (CoinGecko) ----------------
const FA_NAMES = {
  bitcoin: 'بیت‌کوین', ethereum: 'اتریوم', tether: 'تتر', binancecoin: 'بی‌ان‌بی', solana: 'سولانا',
  ripple: 'ریپل', 'usd-coin': 'یو‌اس‌دی کوین', dogecoin: 'دوج‌کوین', cardano: 'کاردانو', tron: 'ترون',
  'the-open-network': 'تون‌کوین', toncoin: 'تون‌کوین', 'shiba-inu': 'شیبا اینو', 'avalanche-2': 'آوالانچ',
  chainlink: 'چین‌لینک', polkadot: 'پولکادات', 'bitcoin-cash': 'بیت‌کوین کش', litecoin: 'لایت‌کوین',
  stellar: 'استلار', 'hedera-hashgraph': 'هدرا', sui: 'سویی', uniswap: 'یونی‌سواپ', 'pepe': 'پپه',
  'near': 'نیر', aptos: 'اپتوس', 'internet-computer': 'اینترنت کامپیوتر', 'ethereum-classic': 'اتریوم کلاسیک',
  monero: 'مونرو', cosmos: 'کازماس', 'matic-network': 'پالیگان', 'polygon-ecosystem-token': 'پالیگان',
  filecoin: 'فایل‌کوین', arbitrum: 'آربیتروم', optimism: 'آپتیمیزم', 'render-token': 'رندر',
  'wrapped-bitcoin': 'رپد بیت‌کوین', dai: 'دای', 'staked-ether': 'اتر استیک‌شده', 'leo-token': 'لئو',
  'hyperliquid': 'هایپرلیکوئید', 'bittensor': 'بیت‌تنسور', 'kaspa': 'کاسپا', 'aave': 'آوه', 'mantle': 'منتل',
  'vechain': 'وی‌چین', 'algorand': 'الگوراند', 'the-sandbox': 'سندباکس', 'decentraland': 'دیسنترالند',
  'tether-gold': 'تتر گلد', 'pax-gold': 'پکس گلد', 'notcoin': 'نات‌کوین', 'dogs-2': 'داگز', 'trump': 'ترامپ',
  'official-trump': 'ترامپ', 'world-liberty-financial': 'ورلد لیبرتی', 'ethena-usde': 'اتنا یو‌اس‌دی'
};

async function updateCrypto(old) {
  const out = { ...old };
  try {
    const list = await get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d');
    out.crypto = list.map((c) => ({
      id: c.id, symbol: (c.symbol || '').toUpperCase(), name: c.name, fa: FA_NAMES[c.id] || c.name,
      image: c.image, rank: c.market_cap_rank, price: c.current_price,
      ch1h: c.price_change_percentage_1h_in_currency, ch24h: c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h,
      ch7d: c.price_change_percentage_7d_in_currency, cap: c.market_cap, vol: c.total_volume,
      high: c.high_24h, low: c.low_24h, ath: c.ath,
      spark: (c.sparkline_in_7d?.price || []).filter((_, i, a) => i % Math.ceil(a.length / 42) === 0).map((v) => +v.toPrecision(6))
    }));
    console.log('✓ CoinGecko markets:', out.crypto.length);
  } catch (e) { console.warn('✗ CoinGecko markets:', e.message); }
  try {
    const g = (await get('https://api.coingecko.com/api/v3/global')).data;
    out.global = { cap: g.total_market_cap?.usd, vol: g.total_volume?.usd, capChange: g.market_cap_change_percentage_24h_usd, btcDom: g.market_cap_percentage?.btc, ethDom: g.market_cap_percentage?.eth, coins: g.active_cryptocurrencies };
    console.log('✓ CoinGecko global');
  } catch (e) { console.warn('✗ CoinGecko global:', e.message); }
  try {
    const f = (await get('https://api.alternative.me/fng/?limit=8')).data;
    out.fng = { value: +f[0].value, label: f[0].value_classification, history: f.map((x) => +x.value) };
    console.log('✓ Fear & Greed:', out.fng.value);
  } catch (e) { console.warn('✗ Fear & Greed:', e.message); }
  return out;
}

// ---------------- طلا، سکه و ارز (tgju) — قیمت‌ها به ریال ----------------
const TGJU = {
  usd: ['price_dollar_rl', 'دلار آمریکا', 'currency'], eur: ['price_eur', 'یورو', 'currency'],
  gbp: ['price_gbp', 'پوند انگلیس', 'currency'], aed: ['price_aed', 'درهم امارات', 'currency'],
  try: ['price_try', 'لیر ترکیه', 'currency'], cny: ['price_cny', 'یوان چین', 'currency'],
  iqd: ['price_iqd', 'دینار عراق', 'currency'], usdt: ['crypto-tether-irr', 'تتر (تومانی)', 'currency'],
  gold18: ['geram18', 'طلای ۱۸ عیار (گرم)', 'gold'], gold24: ['geram24', 'طلای ۲۴ عیار (گرم)', 'gold'],
  mesghal: ['mesghal', 'مثقال طلا', 'gold'], ons: ['ons', 'انس جهانی طلا (دلار)', 'global'],
  sekee: ['sekee', 'سکه امامی', 'coin'], sekeb: ['sekeb', 'سکه بهار آزادی', 'coin'],
  nim: ['nim', 'نیم سکه', 'coin'], rob: ['rob', 'ربع سکه', 'coin'], gerami: ['gerami', 'سکه گرمی', 'coin'],
  silver: ['silver_999', 'نقره ۹۹۹ (گرم)', 'gold'], silverOns: ['silver', 'انس نقره (دلار)', 'global'],
  brent: ['oil_brent', 'نفت برنت (دلار)', 'global'], bourse: ['bourse', 'شاخص کل بورس', 'global']
};
async function updateIran(old) {
  const out = { ...(old || {}) };
  for (const host of ['call1', 'call2', 'call3', 'call4']) {
    try {
      const cur = (await get(`https://${host}.tgju.org/ajax.json`)).current || {};
      let n = 0;
      for (const [k, [key, fa, group]] of Object.entries(TGJU)) {
        const v = cur[key];
        if (!v || num(v.p) == null) continue;
        const sign = v.dt === 'low' ? -1 : 1;
        out[k] = { fa, group, p: num(v.p), d: (num(v.d) || 0) * sign, dp: (num(v.dp) || 0) * sign, h: num(v.h), l: num(v.l), ts: v.ts || null };
        n++;
      }
      console.log(`✓ tgju (${host}):`, n, 'items');
      if (n) break;
    } catch (e) { console.warn(`✗ tgju (${host}):`, e.message); }
  }
  return out;
}

// ---------------- اخبار (RSS) ----------------
const g = (q) => `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:2d')}&hl=fa&gl=IR&ceid=IR:fa`;
const FEEDS = [
  { url: 'https://arzdigital.com/feed/', source: 'ارزدیجیتال', cat: 'crypto' },
  { url: 'https://nobitex.ir/mag/feed/', source: 'مجله نوبیتکس', cat: 'crypto' },
  { url: 'https://wallex.ir/blog/feed', source: 'بلاگ والکس', cat: 'crypto' },
  { url: 'https://www.tejaratnews.com/feed', source: 'تجارت نیوز' },
  { url: 'https://www.eghtesadnews.com/fa/rss/allnews', source: 'اقتصاد نیوز' },
  { url: 'https://www.ecoiran.com/fa/rss/allnews', source: 'اکوایران' },
  { url: 'https://donya-e-eqtesad.com/fa/rss/allnews', source: 'دنیای اقتصاد' },
  { url: g('بیت کوین'), cat: 'crypto', google: true },
  { url: g('ارز دیجیتال'), cat: 'crypto', google: true },
  { url: g('قیمت طلا'), cat: 'gold', google: true },
  { url: g('قیمت سکه'), cat: 'gold', google: true },
  { url: g('قیمت دلار'), cat: 'currency', google: true },
  { url: g('بورس تهران'), cat: 'bourse', google: true },
  { url: g('اقتصاد ایران'), cat: 'economy', google: true }
];
const CATS = [
  ['crypto', /بیت[‌\s]?کوین|اتریوم|ارز(?:های)?[‌\s]?دیجیتال|رمز[‌\s]?ارز|کریپتو|آلت[‌\s]?کوین|بلاک[‌\s]?چین|تتر|سولانا|ریپل|دوج|میم[‌\s]?کوین|استیبل|صرافی|ETF|بایننس|NFT|توکن|ماینینگ|استخراج/i],
  ['gold', /طلا|سکه|انس|نقره|مثقال|زعفران/],
  ['currency', /دلار|یورو|درهم|نرخ ارز|بازار ارز|لیر|پوند|یوان|ارز(?!\s*دیجیتال)/],
  ['bourse', /بورس|سهام|شاخص|فرابورس|صندوق|سهام‌داران|عرضه اولیه/],
  ['economy', /./]
];
const decode = (s = '') => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const strip = (s = '') => decode(decode(s)).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? m[1] : ''; };

function parseFeed(xml, feed) {
  const items = [];
  for (const m of xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)) {
    const x = m[0];
    let title = strip(tag(x, 'title'));
    let link = decode(tag(x, 'link')).trim() || (x.match(/<link[^>]*href="([^"]+)"/i) || [])[1] || '';
    const date = new Date(strip(tag(x, 'pubDate') || tag(x, 'published') || tag(x, 'updated') || tag(x, 'dc:date')));
    let source = feed.source || strip(tag(x, 'source'));
    if (feed.google) { const i = title.lastIndexOf(' - '); if (i > 0) { source = source || title.slice(i + 3); title = title.slice(0, i); } }
    const rawDesc = tag(x, 'description') || tag(x, 'summary') || tag(x, 'content:encoded') || '';
    const content = tag(x, 'content:encoded') + rawDesc;
    const img = (x.match(/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i) || x.match(/<enclosure[^>]*url="([^"]+\.(?:jpe?g|png|webp)[^"]*)"/i) || decode(content).match(/<img[^>]*src="([^"]+)"/i) || [])[1] || '';
    let excerpt = feed.google ? '' : strip(rawDesc).replace(/The post .*$|نوشته .* اولین بار .*$/s, '').trim();
    if (excerpt.length > 190) excerpt = excerpt.slice(0, 185).replace(/\s\S*$/, '') + '…';
    if (!title || !link || isNaN(date)) continue;
    const text = title + ' ' + excerpt;
    const cat = feed.cat && feed.cat !== 'economy' ? feed.cat : CATS.find(([, re]) => re.test(text))[0];
    items.push({ title, link, source: source || 'منبع', date: date.toISOString(), cat, excerpt, image: img.startsWith('http') ? img : '' });
  }
  return items;
}

async function updateNews(old) {
  const all = [];
  await Promise.all(FEEDS.map(async (f) => {
    try { const it = parseFeed(await get(f.url, 'text'), f); all.push(...it); console.log('✓', f.source || f.url.slice(0, 70), it.length); }
    catch (e) { console.warn('✗', f.source || f.url.slice(0, 70), e.message); }
  }));
  const norm = (t) => t.replace(/[\s‌،؛:«»"'!؟?.\-–—]/g, '').slice(0, 40);
  const seen = new Set();
  const perSrc = {};
  const merged = [...all, ...(old.items || [])]
    .sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0))
    .filter((n) => { const k = norm(n.title); if (seen.has(k)) return false; seen.add(k); return true; })
    .filter((n) => Date.now() - new Date(n.date) < 4 * 864e5 && new Date(n.date) <= Date.now() + 36e5)
    .filter((n) => /[\u0600-\u06FF]/.test(n.title))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .filter((n) => (perSrc[n.source] = (perSrc[n.source] || 0) + 1) <= 35)
    .slice(0, 150);
  return { items: merged };
}

// ---------------- اجرا ----------------
await mkdir(DATA_DIR, { recursive: true });
const oldPrices = await readOld('prices.json');
const oldNews = await readOld('news.json');
const prices = await updateCrypto(oldPrices);
prices.iran = await updateIran(oldPrices.iran);
prices.updated = new Date().toISOString();
const news = await updateNews(oldNews);
news.updated = new Date().toISOString();
await writeFile(new URL('prices.json', DATA_DIR), JSON.stringify(prices));
await writeFile(new URL('news.json', DATA_DIR), JSON.stringify(news));
console.log('done:', prices.crypto?.length || 0, 'coins,', Object.keys(prices.iran || {}).length, 'iran items,', news.items.length, 'news');
