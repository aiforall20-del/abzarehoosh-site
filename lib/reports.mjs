// گزارش روزانهٔ بازار: هر روز یک «عکس» از قیمت‌ها و تیترها ذخیره می‌شود (در شاخهٔ data گیت‌هاب)
export const REPORT_KEYS = ['usd', 'usdt', 'eur', 'aed', 'gbp', 'try', 'gold18', 'gold24', 'mesghal', 'ons', 'sekee', 'sekeb', 'nim', 'rob', 'gerami', 'silver', 'brent', 'bourse'];

// کلید روز به تاریخ شمسی و وقت تهران، مثل 1405-09-10
export function dayKey(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(d)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}

const uniq = (arr) => { const seen = new Set(); return arr.filter((n) => n && !seen.has(n.link) && seen.add(n.link)); };

export function snapshot(prices = {}, news = {}, at = new Date()) {
  const ir = prices.iran || {}, key = dayKey(at), iran = {};
  for (const k of REPORT_KEYS) if (ir[k]) iran[k] = { p: ir[k].p, h: ir[k].h, l: ir[k].l, dp: ir[k].dp };
  return {
    key, at: new Date(at).toISOString(), iran,
    crypto: (prices.crypto || []).slice(0, 15).map((c) => ({ id: c.id, fa: c.fa, symbol: c.symbol, price: c.price, ch24h: c.ch24h, cap: c.cap })),
    global: prices.global ? { cap: prices.global.cap, btcDom: prices.global.btcDom } : null,
    fng: prices.fng ? { value: prices.fng.value, label: prices.fng.label } : null,
    news: (news.items || []).filter((n) => dayKey(n.date) === key).slice(0, 15).map((n) => ({ title: n.title, link: n.link, source: n.source, cat: n.cat }))
  };
}

// گزارش امروز را با آخرین داده‌ها به‌روز می‌کند (روزهای قبل دست نمی‌خورند)
export function updateReports(reports = {}, prices, news, at = new Date()) {
  const s = snapshot(prices, news, at);
  if (!Object.keys(s.iran).length && !s.crypto.length) return reports;
  const old = reports[s.key];
  reports[s.key] = {
    ...s,
    news: uniq([...(old?.news || []), ...s.news]).slice(0, 20),
    open: old?.open || { usd: s.iran.usd?.p, gold18: s.iran.gold18?.p, sekee: s.iran.sekee?.p, btc: s.crypto.find((c) => c.id === 'bitcoin')?.price }
  };
  const keys = Object.keys(reports).sort();
  while (keys.length > 400) delete reports[keys.shift()];
  return reports;
}

// ادغام گزارش‌های سرور و گیت‌هاب (نسخهٔ تازه‌تر هر روز می‌ماند)
export function mergeReports(a = {}, b = {}) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) {
    const o = out[k];
    if (!o || new Date(v.at) > new Date(o.at)) out[k] = { ...v, open: o?.open || v.open, news: uniq([...(o?.news || []), ...(v.news || [])]).slice(0, 20) };
  }
  return out;
}
