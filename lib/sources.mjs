// منابع داده — مشترک بین سرور لیارا و GitHub Actions
export const GH_REPO = 'aiforall20-del/abzarehoosh-site';
const UA = 'Mozilla/5.0 (compatible; AbzarehooshBot/2.0; +https://abzarehoosh.ir)';

export async function get(url, type = 'json', timeout = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json, application/rss+xml, application/xml, text/xml, text/html' }, signal: ctrl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return type === 'json' ? await r.json() : await r.text();
  } finally { clearTimeout(t); }
}
const num = (s) => { const n = parseFloat(String(s ?? '').replace(/,/g, '')); return isFinite(n) ? n : null; };

// ---------------- ارزهای دیجیتال ----------------
export const FA_NAMES = {
  bitcoin: 'بیت‌کوین', ethereum: 'اتریوم', tether: 'تتر', binancecoin: 'بی‌ان‌بی', solana: 'سولانا',
  ripple: 'ریپل', 'usd-coin': 'یو‌اس‌دی کوین', dogecoin: 'دوج‌کوین', cardano: 'کاردانو', tron: 'ترون',
  'the-open-network': 'تون‌کوین', toncoin: 'تون‌کوین', 'shiba-inu': 'شیبا اینو', 'avalanche-2': 'آوالانچ',
  chainlink: 'چین‌لینک', polkadot: 'پولکادات', 'bitcoin-cash': 'بیت‌کوین کش', litecoin: 'لایت‌کوین',
  stellar: 'استلار', 'hedera-hashgraph': 'هدرا', sui: 'سویی', uniswap: 'یونی‌سواپ', pepe: 'پپه',
  near: 'نیر', aptos: 'اپتوس', 'internet-computer': 'اینترنت کامپیوتر', 'ethereum-classic': 'اتریوم کلاسیک',
  monero: 'مونرو', cosmos: 'کازماس', 'matic-network': 'پالیگان', 'polygon-ecosystem-token': 'پالیگان',
  filecoin: 'فایل‌کوین', arbitrum: 'آربیتروم', optimism: 'آپتیمیزم', 'render-token': 'رندر',
  'wrapped-bitcoin': 'رپد بیت‌کوین', dai: 'دای', 'staked-ether': 'اتر استیک‌شده', 'leo-token': 'لئو',
  hyperliquid: 'هایپرلیکوئید', bittensor: 'بیت‌تنسور', kaspa: 'کاسپا', aave: 'آوه', mantle: 'منتل',
  vechain: 'وی‌چین', algorand: 'الگوراند', 'the-sandbox': 'سندباکس', decentraland: 'دیسنترالند',
  'tether-gold': 'تتر گلد', 'pax-gold': 'پکس گلد', notcoin: 'نات‌کوین', 'dogs-2': 'داگز', trump: 'ترامپ',
  'official-trump': 'ترامپ', 'world-liberty-financial': 'ورلد لیبرتی', 'ethena-usde': 'اتنا یو‌اس‌دی'
};

export async function fetchMarkets() {
  const list = await get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d');
  if (!Array.isArray(list) || !list.length) throw new Error('empty');
  return list.map((c) => {
    const cleanName = String(c.name || '').replace(/[^\x20-\x7E\u0600-\u06FF\u200C]+/g, ' ').replace(/\s+/g, ' ').trim();
    const sym = (c.symbol || '').toUpperCase();
    return {
      id: c.id, symbol: sym, name: cleanName || sym, fa: FA_NAMES[c.id] || cleanName || sym,
      image: c.image, rank: c.market_cap_rank, price: c.current_price,
      ch1h: c.price_change_percentage_1h_in_currency, ch24h: c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h,
      ch7d: c.price_change_percentage_7d_in_currency, cap: c.market_cap, vol: c.total_volume,
      high: c.high_24h, low: c.low_24h, ath: c.ath, supply: c.circulating_supply,
      spark: (c.sparkline_in_7d?.price || []).filter((_, i, a) => i % Math.ceil(a.length / 60) === 0).map((v) => +v.toPrecision(6))
    };
  });
}
export async function fetchGlobal() {
  const g = (await get('https://api.coingecko.com/api/v3/global')).data;
  return { cap: g.total_market_cap?.usd, vol: g.total_volume?.usd, capChange: g.market_cap_change_percentage_24h_usd, btcDom: g.market_cap_percentage?.btc, ethDom: g.market_cap_percentage?.eth, coins: g.active_cryptocurrencies };
}
export async function fetchFng() {
  const f = (await get('https://api.alternative.me/fng/?limit=8')).data;
  return { value: +f[0].value, label: f[0].value_classification, history: f.map((x) => +x.value) };
}
// قیمت‌های زنده از نوبیتکس (پشتیبان وقتی CoinGecko در دسترس نیست)
export async function fetchNobitex(symbols) {
  const src = [...new Set(symbols.map((s) => s.toLowerCase()).filter((s) => /^[a-z0-9]{2,10}$/.test(s) && s !== 'usdt'))].slice(0, 60);
  const r = await get(`https://api.nobitex.ir/market/stats?srcCurrency=${src.join(',')},usdt&dstCurrency=usdt,rls`);
  const out = {};
  for (const [pair, v] of Object.entries(r.stats || {})) {
    const [s, d] = pair.split('-');
    if (v.isClosed || num(v.latest) == null) continue;
    if (d === 'usdt') out[s.toUpperCase()] = { price: num(v.latest), ch24h: num(v.dayChange), high: num(v.dayHigh), low: num(v.dayLow) };
    if (pair === 'usdt-rls') out.USDT_RLS = { p: num(v.latest), dp: num(v.dayChange), h: num(v.dayHigh), l: num(v.dayLow) };
  }
  if (!Object.keys(out).length) throw new Error('empty');
  return out;
}

// ---------------- طلا، سکه و ارز (tgju) — قیمت‌ها به ریال ----------------
export const TGJU = {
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
export async function fetchIran(old = {}) {
  let lastErr;
  for (const host of ['call1', 'call2', 'call3', 'call4']) {
    try {
      const cur = (await get(`https://${host}.tgju.org/ajax.json?t=${Date.now()}`)).current || {};
      const out = { ...old };
      let n = 0;
      for (const [k, [key, fa, group]] of Object.entries(TGJU)) {
        const v = cur[key];
        if (!v || num(v.p) == null) continue;
        const sign = v.dt === 'low' ? -1 : 1;
        out[k] = { fa, group, p: num(v.p), d: (num(v.d) || 0) * sign, dp: (num(v.dp) || 0) * sign, h: num(v.h), l: num(v.l), ts: v.ts || null };
        n++;
      }
      if (n) return out;
      lastErr = new Error('no items');
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

// ---------------- اخبار (RSS) ----------------
export const FEEDS = [
  { url: 'https://arzdigital.com/feed/', source: 'ارزدیجیتال', cat: 'crypto' },
  { url: 'https://nobitex.ir/mag/feed/', source: 'مجله نوبیتکس', cat: 'crypto' },
  { url: 'https://ramzarz.news/feed/', source: 'رمزارز نیوز', cat: 'crypto' },
  { url: 'https://mihanblockchain.com/feed/', source: 'میهن بلاکچین', cat: 'crypto' },
  { url: 'https://wallex.ir/blog/feed', source: 'بلاگ والکس', cat: 'crypto' },
  { url: 'https://www.tejaratnews.com/feed', source: 'تجارت نیوز' },
  { url: 'https://donya-e-eqtesad.com/fa/rss/allnews', source: 'دنیای اقتصاد' },
  { url: 'https://www.eghtesadonline.com/fa/rss/allnews', source: 'اقتصادآنلاین' },
  { url: 'https://www.boursenews.ir/fa/rss/allnews', source: 'بورس نیوز', cat: 'bourse' },
  { url: 'https://www.isna.ir/rss/tp/34', source: 'ایسنا' },
  { url: 'https://www.mehrnews.com/rss/tp/25', source: 'خبرگزاری مهر' },
  { url: 'https://www.khabaronline.ir/rss/tp/5', source: 'خبرآنلاین' },
  { url: 'https://www.hamshahrionline.ir/rss/tp/10', source: 'همشهری آنلاین' },
  { url: 'https://www.irna.ir/rss/tp/20', source: 'ایرنا' },
  { url: 'https://www.entekhab.ir/fa/rss/5', source: 'انتخاب' }
];
// مرز کلمهٔ فارسی تا زیررشته‌هایی مثل «اطلاعیه» (طلا) یا «مبارزه» (ارز) اشتباه دسته‌بندی نشوند
const CATS = [
  ['crypto', /(?<![آ-ی])(?:بیت[‌\s]?کوین|اتریوم|ارز(?:های)?[‌\s]?دیجیتال|رمز[‌\s]?ارز|رمزپول|کریپتو|آلت[‌\s]?کوین|بلاک[‌\s]?چین|تتر|سولانا|ریپل|دوج[‌\s]?کوین|میم[‌\s]?کوین|استیبل[‌\s]?کوین|بایننس|ماینینگ|توکن)(?![آ-ی])|استخراج\s+(?:بیت|رمز|ارز|کریپتو)|\b(?:BTC|ETH|USDT|XRP|SOL|ETF|NFT|DeFi)\b/i],
  ['gold', /(?<![آ-ی])(?:طلا(?:ی|یی|فروش|سازی)?|سکه(?:ٔ|‌ها|ها)?|اونس|نقره|مثقال|شمش|آب[‌\s]?شده)(?![آ-ی])|(?<![آ-ی])انس(?=\s+(?:جهانی|طلا|نقره))/],
  ['currency', /(?<![آ-ی])(?:دلار|یورو|درهم|لیر|پوند|یوان|دینار|صرافی|نرخ\s+ارز|بازار\s+ارز|مرکز\s+مبادله|دلار\s+آزاد|ارز\s+(?:آزاد|نیما|نیمایی|مبادله|دولتی|توافقی|ترجیحی))(?![آ-ی])/],
  ['bourse', /(?<![آ-ی])(?:بورس|فرابورس|سهام|سهامدار|کدال|عرضه\s+اولیه|شاخص\s+کل)(?![آ-ی])|صندوق\s+(?:طلا|درآمد|سهام|اهرمی|سرمایه‌گذاری|بازار\s+سرمایه)/],
  ['economy', /./]
];
const OFF_TOPIC_RE = /(?<![آ-ی])(?:استقلال\s+تهران|در\s+استقلال|پرسپولیس|تراکتور|سپاهان|خیبر\s+خرم|لیگ\s+برتر|فوتبال|والیبال|بسکتبال|کشتی|سردار\s+آزمون|ورزشگاه|لر\s+آرنا|سرمربی|مهاجم|دروازه‌بان|تعطیلی\s+مدارس|امتحانات\s+مدارس|مدارس\s+(?:سراسر|کشور|شنبه|فردا|استان)|آموزش[\u200c\s]?و[\u200c\s]?پرورش|دانشگاه\s+آزاد|کارشناسی\s+ارشد|کنکور|ایدز|HIV|سرطان|انفجار\s+مین|تصادف|قتل|سرقت|یخ[‌\s]?زدگی\s+کنتور|آبفا|کارت\s+بلیت\s+مترو|هکر\s+ایرانی|حکم\s+برائت|موساد|نتانیاهو|آیزنکوت|پهپاد(?:های)?\s*(?:FPV|مشکوک)|MQ-9|شورای\s+امنیت|حمله\s+به\s+کوبا|کره\s+جنوبی|سفارت\s+ایران|پاپ\s+لئو|واتیکان|سیلاب|پاراگوئه|رژیم\s+صهیونیستی|میلاد\s+حضرت)(?![آ-ی])/i;
const ECON_RE = /(?<![آ-ی])(?:اقتصاد|اقتصادی|تورم|بانک\s+مرکزی|بانک(?:‌ها|ها)?|بودجه|مالیات|مؤدی|صادرات|صادراتی|واردات|وارداتی|ترخیص|تجارت|گمرک|تولید|نفت|بنزین|گاز|انرژی|مسکن|اجاره|خودرو|ایران[‌\s]?خودرو|سایپا|حقوق|دستمزد|یارانه|کالابرگ|بازنشست|تأمین\s+اجتماعی|تامین\s+اجتماعی|قیمت|بازار|نقدینگی|نرخ\s+بهره|فدرال\s+رزرو|تحریم|سرمایه‌گذاری|صنعت|معدن|وام|تسهیلات|بدهی|معیشت|شاخص|رشد\s+اقتصادی|رکود|حباب|دلار|طلا|سکه|بورس|ارز|رمزپول|رمزارز|مالی)(?![آ-ی])/;
const decode = (s = '') => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const strip = (s = '') => decode(decode(s)).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, 'i')); return m ? m[1] : ''; };

export function cleanExcerpt(raw = '') {
  let excerpt = strip(raw)
    .replace(/\s+(?:The post|نوشته|پست)(?=\s)[\s\S]*?(?:اولین\s*بار(?:\s*در)?|appeared\s+first\s+on)[\s\S]*$/i, '')
    .replace(/([.!?؟])\s+(?:The post|نوشته|پست)\s+[\s\S]*$/i, '$1')
    .replace(/\s+پست\s+[\s\S]*(?:تجارت\s*نیوز|ارزدیجیتال|رمزارز\s*نیوز|میهن\s*بلاکچین|بلاگ\s*والکس)[….\s]*$/i, '')
    .trim();
  if (excerpt.length > 190) excerpt = excerpt.slice(0, 185).replace(/\s\S*$/, '') + '…';
  return excerpt;
}
export function classifyNews(text, feedCat) {
  if (feedCat) return feedCat;
  if (OFF_TOPIC_RE.test(text)) return null;
  for (const [c, re] of CATS) {
    if (c === 'economy') return ECON_RE.test(text) ? 'economy' : null;
    if (re.test(text)) return c;
  }
  return null;
}

export function parseFeed(xml, feed) {
  const items = [];
  for (const m of xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)) {
    const x = m[0];
    const title = strip(tag(x, 'title'));
    const link = decode(tag(x, 'link')).trim() || (x.match(/<link[^>]*href="([^"]+)"/i) || [])[1] || '';
    const date = new Date(strip(tag(x, 'pubDate') || tag(x, 'published') || tag(x, 'updated') || tag(x, 'dc:date')));
    const rawDesc = tag(x, 'description') || tag(x, 'summary') || tag(x, 'content:encoded') || '';
    const content = tag(x, 'content:encoded') + rawDesc;
    const img = (x.match(/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i) || x.match(/<enclosure[^>]*url="([^"]+\.(?:jpe?g|png|webp)[^"]*)"/i) || decode(content).match(/<img[^>]*src="([^"]+)"/i) || [])[1] || '';
    const excerpt = cleanExcerpt(rawDesc);
    if (!title || !/^https?:\/\//.test(link) || isNaN(date)) continue;
    const cat = classifyNews(title + ' ' + excerpt, feed.cat);
    if (!cat) continue;
    items.push({ title, link, source: feed.source, date: date.toISOString(), cat, excerpt, image: img.startsWith('http') ? img : '' });
  }
  return items;
}

const STOP = new Set(['در', 'از', 'به', 'با', 'برای', 'که', 'این', 'آن', 'را', 'و', 'یا', 'تا', 'شد', 'شدند', 'است', 'هست', 'بود', 'می', 'های', 'ها', 'یک', 'هم', 'بر', 'روی', 'چه', 'چطور', 'چرا', 'اگر', 'پس', 'هر']);
const normTitle = (t = '') => t
  .replace(/^(?:رویترز|الجزیره|بلومبرگ|نیویورک‌تایمز|نیویورک\s+تایمز|فوری|اختصاصی|گزارش|تحلیل|ببینید|ویدیو|فیلم|اینفوگرافی|جدول)\s*[:\/|]\s*/i, '')
  .replace(/[\s‌،؛:«»"'!؟?.\-–—\/|+]/g, '')
  .slice(0, 36);
const titleTokens = (t = '') => new Set(
  t.replace(/^(?:رویترز|الجزیره|بلومبرگ|فوری|اختصاصی|گزارش|تحلیل|ببینید|اینفوگرافی)\s*[:\/|]\s*/i, '')
    .split(/[\s‌،؛:«»"'!؟?.\-–—\/|+()]+/)
    .filter((w) => w.length >= 2 && !STOP.has(w))
);
function isDupTitle(t, keptTokens) {
  const tok = titleTokens(t);
  if (tok.size < 4) return false;
  for (const prev of keptTokens) {
    if (prev.size < 4) continue;
    let inter = 0;
    for (const w of tok) if (prev.has(w)) inter++;
    const union = tok.size + prev.size - inter;
    if (union && inter / union >= 0.65) return true;
  }
  return false;
}

const FIXED_CAT_SRCS = new Set(['ارزدیجیتال', 'مجله نوبیتکس', 'رمزارز نیوز', 'میهن بلاکچین', 'بلاگ والکس', 'بورس نیوز']);
export function mergeNews(fresh, old = []) {
  const seen = new Set(), keptTokens = [], perSrc = {};
  const now = Date.now();
  return [...fresh, ...old]
    .sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0))
    .map((n) => {
      if (!n?.title) return null;
      const excerpt = cleanExcerpt(n.excerpt || '');
      const feedCat = FIXED_CAT_SRCS.has(n.source) ? (n.source === 'بورس نیوز' ? 'bourse' : 'crypto') : undefined;
      const cat = classifyNews(n.title + ' ' + excerpt, feedCat);
      return cat ? { ...n, excerpt, cat } : null;
    })
    .filter((n) => {
      if (!n || !/[؀-ۿ]/.test(n.title)) return false;
      const k = normTitle(n.title);
      if (seen.has(k) || isDupTitle(n.title, keptTokens)) return false;
      seen.add(k);
      keptTokens.push(titleTokens(n.title));
      return true;
    })
    .filter((n) => now - new Date(n.date) < 3 * 864e5 && new Date(n.date) <= now + 36e5)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .filter((n) => (perSrc[n.source] = (perSrc[n.source] || 0) + 1) <= 25)
    .slice(0, 300);
}

// همهٔ فیدها را می‌گیرد؛ منبعی که پشت‌سرهم خطا بدهد، موقتاً کنار گذاشته می‌شود (هر ۳۰ دقیقه دوباره امتحان می‌شود)
const fails = new Map();
export async function fetchNews(oldItems = []) {
  const fresh = [], status = {}, now = Date.now();
  await Promise.all(FEEDS.map(async (f) => {
    const fl = fails.get(f.url) || { n: 0, at: 0 };
    if (fl.n >= 3 && now - fl.at < 30 * 60e3) { status[f.source] = `کنار گذاشته شد (${fl.err})`; return; }
    try {
      const it = parseFeed(await get(f.url, 'text', 12000), f);
      if (!it.length) throw new Error('خبری نداشت');
      fresh.push(...it); status[f.source] = it.length; fails.delete(f.url);
    } catch (e) { fails.set(f.url, { n: fl.n + 1, at: now, err: e.message }); status[f.source] = 'خطا: ' + e.message; }
  }));
  return { items: mergeNews(fresh, oldItems), status };
}

// برای GitHub Actions: همه‌چیز را یک‌جا جمع می‌کند
export async function collectAll(oldP = {}, oldN = {}) {
  const prices = { ...oldP };
  const log = (ok, name, info = '') => console.log(ok ? '✓' : '✗', name, info);
  try { prices.crypto = await fetchMarkets(); log(1, 'CoinGecko markets', prices.crypto.length); } catch (e) { log(0, 'CoinGecko markets', e.message); }
  try { prices.global = await fetchGlobal(); log(1, 'CoinGecko global'); } catch (e) { log(0, 'CoinGecko global', e.message); }
  try { prices.fng = await fetchFng(); log(1, 'Fear & Greed', prices.fng.value); } catch (e) { log(0, 'Fear & Greed', e.message); }
  try { prices.iran = await fetchIran(oldP.iran); log(1, 'tgju', Object.keys(prices.iran).length); } catch (e) { log(0, 'tgju', e.message); }
  prices.updated = new Date().toISOString();
  const { items, status } = await fetchNews(oldN.items || []);
  for (const [s, v] of Object.entries(status)) log(typeof v === 'number', s, v);
  return { prices, news: { items, updated: new Date().toISOString() } };
}
