// قالب‌ساز مشترک: هم سرور (SEO) و هم مرورگر (به‌روزرسانی زنده) از این فایل استفاده می‌کنند
export const SITE = { name: 'ابزارهوش', tagline: 'قیمت لحظه‌ای طلا، دلار و کریپتو', domain: 'abzarehoosh.ir', url: 'https://abzarehoosh.ir', alt: ['نبض بازار', 'Abzarehoosh', 'Abzar-e Hoosh'] };
const LOGO = '<span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 13h4l2.5-6 4 11 3-8 1.8 3H22" fill="none" stroke="#1a1000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
export const NAV = [['/crypto', 'ارزهای دیجیتال'], ['/market', 'طلا، سکه و ارز'], ['/news', 'اخبار'], ['/report', 'گزارش روزانه'], ['/learn', 'آموزش'], ['/converter', 'مبدل']];
export const CAT = { crypto: ['ارز دیجیتال', '₿'], gold: ['طلا و سکه', '🏅'], currency: ['ارز و دلار', '💵'], bourse: ['بورس', '📈'], economy: ['اقتصاد', '🏦'] };
const FNG_FA = { 'Extreme Fear': 'ترس شدید', Fear: 'ترس', Neutral: 'خنثی', Greed: 'طمع', 'Extreme Greed': 'طمع شدید' };
// کلید: [اسلاگ، نام کوتاه، آیکن، واحد]  واحد: t=تومان، $=دلار، i=شاخص
export const ASSETS = {
  usd: ['dollar', 'دلار', '🇺🇸', 't'], usdt: ['tether-toman', 'تتر', '₮', 't'], eur: ['euro', 'یورو', '🇪🇺', 't'],
  gbp: ['pound', 'پوند', '🇬🇧', 't'], aed: ['dirham', 'درهم امارات', '🇦🇪', 't'], try: ['lira', 'لیر ترکیه', '🇹🇷', 't'],
  cny: ['yuan', 'یوان چین', '🇨🇳', 't'], iqd: ['iraqi-dinar', 'دینار عراق', '🇮🇶', 't'],
  gold18: ['gold-18k', 'طلا ۱۸ عیار', '🟡', 't'], gold24: ['gold-24k', 'طلا ۲۴ عیار', '🟨', 't'], mesghal: ['mesghal', 'مثقال طلا', '⚖️', 't'],
  ons: ['gold-ounce', 'انس طلا', '🌍', '$'], sekee: ['emami-coin', 'سکه امامی', '🏅', 't'], sekeb: ['bahar-azadi-coin', 'سکه بهار آزادی', '🏅', 't'],
  nim: ['half-coin', 'نیم سکه', '🏅', 't'], rob: ['quarter-coin', 'ربع سکه', '🏅', 't'], gerami: ['gerami-coin', 'سکه گرمی', '🏅', 't'],
  silver: ['silver', 'نقره', '⚪', 't'], silverOns: ['silver-ounce', 'انس نقره', '🥈', '$'], brent: ['brent-oil', 'نفت برنت', '🛢️', '$'],
  bourse: ['tehran-stock-index', 'شاخص بورس تهران', '📈', 'i']
};
export const SLUG2KEY = Object.fromEntries(Object.entries(ASSETS).map(([k, v]) => [v[0], k]));
// عبارت‌های رایجی که مردم برای هر قیمت جستجو می‌کنند
export const SYN = {
  usd: ['قیمت دلار امروز', 'نرخ دلار آزاد', 'قیمت دلار بازار آزاد تهران', 'دلار تهران'], usdt: ['قیمت تتر به تومان', 'قیمت USDT', 'نرخ تتر امروز'],
  eur: ['قیمت یورو امروز', 'نرخ یورو آزاد'], gbp: ['قیمت پوند امروز', 'نرخ پوند انگلیس'], aed: ['قیمت درهم امروز', 'نرخ درهم دبی'], try: ['قیمت لیر ترکیه', 'نرخ لیر امروز'],
  cny: ['قیمت یوان', 'نرخ یوان چین'], iqd: ['قیمت دینار عراق', 'نرخ دینار'],
  gold18: ['قیمت طلا امروز', 'قیمت طلای ۱۸ عیار', 'قیمت هر گرم طلا', 'قیمت طلا ۱۸ عیار امروز'], gold24: ['قیمت طلای ۲۴ عیار', 'قیمت طلای خالص', 'قیمت شمش طلا'],
  mesghal: ['قیمت مثقال طلا', 'قیمت طلای آب‌شده', 'قیمت آبشده امروز'], ons: ['قیمت انس طلا', 'اونس جهانی طلا', 'قیمت جهانی طلا'],
  sekee: ['قیمت سکه امروز', 'قیمت سکه امامی', 'قیمت سکه تمام طرح جدید'], sekeb: ['قیمت سکه بهار آزادی', 'قیمت سکه طرح قدیم'],
  nim: ['قیمت نیم سکه امروز', 'نیم سکه امامی'], rob: ['قیمت ربع سکه امروز', 'ربع سکه امامی'], gerami: ['قیمت سکه گرمی', 'سکه یک گرمی'],
  silver: ['قیمت نقره امروز', 'قیمت هر گرم نقره'], silverOns: ['قیمت انس نقره', 'قیمت جهانی نقره'], brent: ['قیمت نفت برنت', 'قیمت جهانی نفت'],
  bourse: ['شاخص بورس امروز', 'شاخص کل بورس تهران']
};
// مقالهٔ آموزشی مرتبط با هر قیمت/ارز
export const LEARN = { bitcoin: 'what-is-bitcoin', tether: 'what-is-tether', usdt: 'what-is-tether', sekee: 'emami-vs-bahar-azadi', sekeb: 'emami-vs-bahar-azadi', nim: 'emami-vs-bahar-azadi', rob: 'emami-vs-bahar-azadi', gerami: 'emami-vs-bahar-azadi', gold18: 'gold-18k-vs-24k', gold24: 'gold-18k-vs-24k', mesghal: 'gold-18k-vs-24k', ons: 'gold-ounce' };
const learnLink = (k) => LEARN[k] ? `<p>📘 بیشتر بخوانید: <a href="/learn/${LEARN[k]}">${{ 'what-is-bitcoin': 'بیت‌کوین چیست؟', 'what-is-tether': 'تتر چیست و چرا قیمتش با دلار تغییر می‌کند؟', 'emami-vs-bahar-azadi': 'فرق سکه امامی و بهار آزادی', 'gold-18k-vs-24k': 'فرق طلای ۱۸ و ۲۴ عیار و مثقال', 'gold-ounce': 'انس طلا چیست؟' }[LEARN[k]]}</a></p>` : '';
const plain = (t) => String(t).split(String.fromCharCode(8204)).join(' ');

// ---------- قالب‌بندی ----------
export const esc = (s = '') => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fa = (n, d = 0) => (n == null || isNaN(n) ? '—' : Number(n).toLocaleString('fa-IR', { maximumFractionDigits: d }));
export const usd = (n) => n == null ? '—' : '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: n >= 1000 ? 0 : n >= 1 ? 2 : n >= 0.01 ? 4 : 8 });
export const big = (n) => n == null ? '—' : n >= 1e12 ? '$' + (n / 1e12).toFixed(2) + 'T' : n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + 'M' : usd(n);
const pct = (n) => n == null || isNaN(n) ? '<span class="muted">—</span>' : `<span class="chip ${n >= 0 ? 'up' : 'down'}">${n >= 0 ? '▲' : '▼'} ${Math.abs(n).toFixed(2)}%</span>`;
const cls = (n) => (n >= 0 ? 'up' : 'down');
const toman = (r) => (r == null ? null : r / 10);
const TZ = 'Asia/Tehran';
export const jdate = (d = new Date()) => { const p = Object.fromEntries(new Intl.DateTimeFormat('fa-IR-u-ca-persian', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(new Date(d)).map((x) => [x.type, x.value])); return `${p.weekday} ${p.day} ${p.month} ${p.year}`; };
const jshort = (d = new Date()) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { timeZone: TZ, day: 'numeric', month: 'long' }).format(new Date(d));
const jtime = (d) => new Intl.DateTimeFormat('fa-IR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(new Date(d));
const tsDate = (ts) => (ts ? ts.replace(' ', 'T') + '+03:30' : null);
export const ago = (iso) => {
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  if (isNaN(m)) return '';
  if (m < 1) return 'لحظاتی پیش';
  if (m < 60) return fa(m) + ' دقیقه پیش';
  if (m < 1440) return fa(Math.floor(m / 60)) + ' ساعت پیش';
  return fa(Math.floor(m / 1440)) + ' روز پیش';
};
const rateOf = (D) => toman(D.prices?.iran?.usdt?.p) || toman(D.prices?.iran?.usd?.p);
const val = (k, v) => { const u = ASSETS[k]?.[3] || 't'; return u === '$' ? usd(v) : u === 'i' ? fa(v) : fa(toman(v)); };
const unitName = (k) => ({ t: 'تومان', $: '', i: 'واحد' }[ASSETS[k]?.[3] || 't']);
const dir = (n, up = 'افزایش', down = 'کاهش') => (n >= 0 ? up : down);

// ---------- اجزای کوچک ----------
export function spark(arr, up, w = 110, h = 34, area = false) {
  if (!arr || arr.length < 2) return '';
  const min = Math.min(...arr), max = Math.max(...arr);
  const pts = arr.map((v, i) => `${((i / (arr.length - 1)) * w).toFixed(1)},${(h - 3 - ((v - min) / (max - min || 1)) * (h - 6)).toFixed(1)}`).join(' ');
  const col = up ? 'var(--up)' : 'var(--down)';
  return `<svg class="${area ? 'chart' : 'spark'}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${area ? `<polygon fill="${col}" opacity=".12" points="0,${h} ${pts} ${w},${h}"/>` : ''}<polyline fill="none" stroke="${col}" stroke-width="${area ? 2 : 1.6}" points="${pts}"/></svg>`;
}
const coinIcon = (c) => `<img src="${esc(c.image)}" alt="${esc(c.fa)}" width="28" height="28" loading="lazy" onerror="this.outerHTML='<span class=av>${esc(c.symbol.slice(0, 3))}</span>'">`;
const thumb = (n) => `<div class="thumb"><div class="ph">${(CAT[n.cat] || CAT.economy)[1]}</div>${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</div>`;
const tagHtml = (c) => `<span class="tag ${c}">${(CAT[c] || CAT.economy)[0]}</span>`;
const link = (n) => `href="${esc(n.link)}" target="_blank" rel="noopener nofollow"`;
const meta = (n) => `<div class="meta">${tagHtml(n.cat)}<span>${esc(n.source)}</span><time datetime="${esc(n.date)}">${ago(n.date)}</time></div>`;
const newsCard = (n) => `<a class="card ncard" ${link(n)}>${thumb(n)}<div class="body"><h3>${esc(n.title)}</h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}${meta(n)}</div></a>`;
const newsRow = (n) => `<article class="card nrow"><a ${link(n)}>${thumb(n)}</a><div>${meta(n)}<h3><a ${link(n)}>${esc(n.title)}</a></h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}</div></article>`;
const empty = (t = 'داده در حال دریافت است…') => `<div class="card empty">${t}</div>`;

function cryptoRows(list, rate, { tm = false, full = false } = {}) {
  return list.map((c) => `<tr>
    <td class="muted hide-sm">${fa(c.rank)}</td>
    <td><a class="coin" href="/coin/${esc(c.id)}">${coinIcon(c)}<div><b>${esc(c.fa)}</b><br><span class="ltr">${esc(c.symbol)}</span></div></a></td>
    <td><b class="ltr" data-k="c-${esc(c.id)}">${tm && rate ? fa(c.price * rate, c.price * rate < 10 ? 2 : 0) : usd(c.price)}</b>${tm && rate ? ' <small class="muted">تومان</small>' : ''}</td>
    ${full ? `<td class="hide-sm">${pct(c.ch1h)}</td>` : ''}
    <td>${pct(c.ch24h)}</td>
    <td class="hide-sm">${pct(c.ch7d)}</td>
    <td class="hide-sm ltr">${big(c.cap)}</td>
    ${full ? `<td class="hide-sm ltr">${big(c.vol)}</td>` : ''}
    <td class="hide-sm">${spark(c.spark, (c.ch7d ?? 0) >= 0)}</td></tr>`).join('');
}
const cryptoHead = (full) => `<tr><th class="hide-sm" data-sort="rank">#</th><th>نام</th><th data-sort="price">قیمت</th>${full ? '<th class="hide-sm" data-sort="ch1h">۱ ساعت</th>' : ''}<th data-sort="ch24h">۲۴ ساعت</th><th class="hide-sm" data-sort="ch7d">۷ روز</th><th class="hide-sm" data-sort="cap">ارزش بازار</th>${full ? '<th class="hide-sm" data-sort="vol">حجم ۲۴ساعته</th>' : ''}<th class="hide-sm">نمودار ۷ روز</th></tr>`;
function priceCard(k, x) {
  if (!x) return '';
  const a = ASSETS[k];
  return `<a class="card pcard" href="/price/${a[0]}"><div class="t"><span>${esc(x.fa)}</span><span class="ico">${a[2]}</span></div>
    <div class="p"><span class="ltr" data-k="a-${k}">${val(k, x.p)}</span> <small>${a[3] === 't' ? 'تومان' : ''}</small></div>
    <div class="t">${pct(x.dp)}<span class="hl">${x.ts ? jtime(tsDate(x.ts)) : ''}</span></div></a>`;
}
function marketRows(keys, ir) {
  return keys.filter((k) => ir[k]).map((k) => {
    const x = ir[k];
    return `<tr><td><a href="/price/${ASSETS[k][0]}"><b>${esc(x.fa)}</b></a></td><td><b class="ltr" data-k="a-${k}">${val(k, x.p)}</b></td><td>${pct(x.dp)}</td><td class="hide-sm ltr ${cls(x.d)}">${x.d ? val(k, Math.abs(x.d)) : '—'}</td><td class="hide-sm ltr">${x.l ? val(k, x.l) : '—'}</td><td class="hide-sm ltr">${x.h ? val(k, x.h) : '—'}</td></tr>`;
  }).join('');
}
const marketHead = (u) => `<tr><th>عنوان</th><th>قیمت ${u ? `<small>(${u})</small>` : ''}</th><th>تغییر</th><th class="hide-sm">مقدار تغییر</th><th class="hide-sm">کمترین</th><th class="hide-sm">بیشترین</th></tr>`;
const table = (head, rows) => `<div class="card tbl-wrap"><table><thead>${head}</thead><tbody>${rows || '<tr><td class="empty" colspan="9">—</td></tr>'}</tbody></table></div>`;
function fngGauge(f) {
  if (!f) return '<div class="empty">—</div>';
  const a = Math.PI * (1 - f.value / 100), x = 90 + 70 * Math.cos(a), y = 85 - 70 * Math.sin(a);
  const col = f.value < 25 ? 'var(--down)' : f.value < 45 ? '#ff8c3a' : f.value < 56 ? 'var(--accent)' : f.value < 75 ? '#8bd34a' : 'var(--up)';
  return `<div class="gauge"><svg width="180" height="100" viewBox="0 0 180 100" aria-hidden="true"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#f0475a"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#16c784"/></linearGradient></defs><path d="M20 85 A70 70 0 0 1 160 85" fill="none" stroke="url(#gg)" stroke-width="12" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${col}" stroke="var(--card)" stroke-width="3"/></svg>
    <div class="val" style="color:${col}">${fa(f.value)}</div><b>${FNG_FA[f.label] || f.label}</b><span class="muted" style="font-size:12px">شاخص ترس و طمع بازار کریپتو</span></div>`;
}
const statBox = (k, v, c, key) => `<div class="card stat"><div class="k">${k}</div><div class="v ltr"${key ? ` data-k="${key}"` : ''}>${v}</div><div class="c">${c == null ? '&nbsp;' : pct(c)}</div></div>`;
const crumbsHtml = (cr) => cr && cr.length ? `<nav class="crumbs" aria-label="مسیر">${cr.map(([n, p], i) => i < cr.length - 1 ? `<a href="${p}">${esc(n)}</a>` : `<span>${esc(n)}</span>`).join(' › ')}</nav>` : '';

export function marketSummary(D) {
  const p = D.prices; if (!p) return '';
  const c = Object.fromEntries((p.crypto || []).map((x) => [x.id, x]));
  const ir = p.iran || {}, s = [];
  if (c.bitcoin) s.push(`بیت‌کوین در ۲۴ ساعت گذشته با ${fa(Math.abs(c.bitcoin.ch24h), 2)} درصد ${dir(c.bitcoin.ch24h, 'رشد', 'افت')} به ${usd(c.bitcoin.price)} رسیده${c.ethereum ? ` و اتریوم نیز ${fa(Math.abs(c.ethereum.ch24h), 2)} درصد ${dir(c.ethereum.ch24h, 'بالا', 'پایین')} رفته و در ${usd(c.ethereum.price)} معامله می‌شود` : ''}.`);
  if (p.global?.cap) s.push(`ارزش کل بازار ارزهای دیجیتال ${big(p.global.cap)} است و سهم بیت‌کوین از بازار به ${fa(p.global.btcDom, 1)} درصد می‌رسد.`);
  if (p.fng) s.push(`شاخص ترس و طمع روی عدد ${fa(p.fng.value)} و در وضعیت «${FNG_FA[p.fng.label] || p.fng.label}» قرار دارد.`);
  if (ir.usd) s.push(`در بازار آزاد تهران، دلار ${fa(toman(ir.usd.p))} تومان${ir.usd.dp ? ` (${dir(ir.usd.dp)} ${fa(Math.abs(ir.usd.dp), 2)} درصدی)` : ''}${ir.usdt ? ` و تتر ${fa(toman(ir.usdt.p))} تومان` : ''} قیمت خورده است.`);
  if (ir.gold18 || ir.sekee) s.push(`${ir.gold18 ? `هر گرم طلای ۱۸ عیار ${fa(toman(ir.gold18.p))} تومان` : ''}${ir.gold18 && ir.sekee ? ' و ' : ''}${ir.sekee ? `سکه امامی ${fa(toman(ir.sekee.p))} تومان` : ''} است${ir.ons ? `؛ انس جهانی طلا هم ${usd(ir.ons.p)} معامله می‌شود` : ''}.`);
  const mv = (p.crypto || []).filter((x) => x.ch24h != null).sort((a, b) => b.ch24h - a.ch24h);
  if (mv.length > 2) s.push(`بیشترین رشد در میان ۱۰۰ ارز برتر متعلق به ${mv[0].fa} (${fa(mv[0].ch24h, 1)}+ درصد) و بیشترین افت مربوط به ${mv.at(-1).fa} (${fa(Math.abs(mv.at(-1).ch24h), 1)}- درصد) بوده است.`);
  return s.join(' ');
}
const relatedNews = (D, words, n = 6) => {
  const re = new RegExp(words.filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[‌\s]/g, '[‌\\s]?')).join('|'), 'i');
  return (D.news?.items || []).filter((x) => re.test(x.title + ' ' + x.excerpt)).slice(0, n);
};

// ---------- بخش‌های مشترک (نوار قیمت و وضعیت) ----------
function common(D) {
  const p = D.prices || {}, ir = p.iran || {}, items = [];
  (p.crypto || []).slice(0, 10).forEach((c) => items.push([c.fa, usd(c.price), c.ch24h, `/coin/${c.id}`]));
  ['usd', 'usdt', 'gold18', 'sekee', 'ons', 'eur'].forEach((k) => { const x = ir[k]; if (x) items.push([ASSETS[k][1], val(k, x.p) + (ASSETS[k][3] === 't' ? ' ت' : ''), x.dp, `/price/${ASSETS[k][0]}`]); });
  const html = items.map(([n, v, ch, h]) => `<a class="ticker-item" href="${h}"><b>${esc(n)}</b><span class="ltr">${v}</span><span class="${cls(ch)} ltr">${ch == null ? '' : (ch >= 0 ? '+' : '') + Number(ch).toFixed(2) + '%'}</span></a>`).join('');
  return { ticker: html + html, upd: p.updated ? 'به‌روزرسانی: ' + ago(p.updated) : 'در حال دریافت…' };
}

// ---------- صفحه‌ها ----------
// هر صفحه: meta (عنوان/توضیح/مسیر)، sec (بخش‌های زنده)، tpl (چیدمان)
export const PAGES = {
  home: {
    meta: (D) => ({ title: `${SITE.name} | قیمت لحظه‌ای دلار، طلا، سکه و ارز دیجیتال + اخبار اقتصادی امروز`, desc: `قیمت لحظه‌ای بیت‌کوین و ارزهای دیجیتال، قیمت طلا، سکه، دلار و تتر امروز ${jshort()} به‌همراه تازه‌ترین اخبار اقتصادی و کریپتو؛ به‌روزرسانی خودکار هر دقیقه.`, path: '/' }),
    sec(D, st) {
      const p = D.prices || {}, ir = p.iran || {}, g = p.global || {}, news = D.news?.items || [];
      const btc = (p.crypto || []).find((c) => c.id === 'bitcoin');
      const feat = news.find((n) => n.image) || news[0];
      const side = news.filter((n) => n !== feat).slice(0, 4);
      const mv = (p.crypto || []).filter((c) => c.ch24h != null).sort((a, b) => b.ch24h - a.ch24h);
      const mrow = (c) => `<a class="mover" href="/coin/${c.id}"><span class="coin">${coinIcon(c)}<b>${esc(c.fa)}</b></span><span class="ltr">${usd(c.price)}</span>${pct(c.ch24h)}</a>`;
      const cat = st.cat || 'all';
      return {
        stats: [statBox('ارزش کل بازار کریپتو', big(g.cap), g.capChange), statBox('حجم معاملات ۲۴ ساعت', big(g.vol)), statBox('دامیننس بیت‌کوین', g.btcDom ? fa(g.btcDom, 1) + '٪' : '—'),
          statBox('بیت‌کوین', btc ? usd(btc.price) : '—', btc?.ch24h, 'c-bitcoin'), statBox('دلار آزاد (تومان)', ir.usd ? fa(toman(ir.usd.p)) : '—', ir.usd?.dp, 'a-usd'), statBox('تتر (تومان)', ir.usdt ? fa(toman(ir.usdt.p)) : '—', ir.usdt?.dp, 'a-usdt')].join(''),
        hero: feat ? `<a class="card feat" ${link(feat)}>${feat.image ? `<img src="${esc(feat.image)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : `<div class="ph" style="font-size:80px">${(CAT[feat.cat] || CAT.economy)[1]}</div>`}
          <div class="in">${tagHtml(feat.cat)}<h2>${esc(feat.title)}</h2>${feat.excerpt ? `<p>${esc(feat.excerpt)}</p>` : ''}<div class="meta"><span>${esc(feat.source)}</span><span>${ago(feat.date)}</span></div></div></a>
          <div class="side-news">${side.map((n) => `<a class="card mini" ${link(n)}>${thumb(n)}<div><h3>${esc(n.title)}</h3><div class="meta"><span>${esc(n.source)}</span><span>${ago(n.date)}</span></div></div></a>`).join('')}</div>` : empty(),
        summary: `<h2>📊 خلاصه بازار امروز — ${jdate()}</h2><p>${marketSummary(D) || 'داده‌ها در حال به‌روزرسانی است.'}</p>`,
        top: table(cryptoHead(false), cryptoRows((p.crypto || []).slice(0, 10), rateOf(D))),
        ntabs: [['all', 'همه'], ...Object.entries(CAT).map(([k, [t]]) => [k, t])].map(([k, t]) => `<button data-tab="${k}" class="${k === cat ? 'on' : ''}">${t}</button>`).join(''),
        ngrid: news.filter((n) => cat === 'all' || n.cat === cat).slice(0, 9).map(newsCard).join('') || empty('خبری در این دسته نیست.'),
        gold: ['gold18', 'sekee', 'mesghal', 'ons', 'nim', 'rob', 'gold24', 'silver'].map((k) => priceCard(k, ir[k])).join(''),
        fx: ['usd', 'usdt', 'eur', 'aed', 'gbp', 'try', 'cny', 'brent'].map((k) => priceCard(k, ir[k])).join(''),
        gainers: mv.slice(0, 5).map(mrow).join('') || '—', losers: mv.slice(-5).reverse().map(mrow).join('') || '—', fng: fngGauge(p.fng)
      };
    },
    tpl: (b, D) => `<h1 class="sr-only">قیمت لحظه‌ای ارز دیجیتال، طلا، سکه و دلار و اخبار اقتصادی امروز</h1>
      ${b('stats', 'stats')}<section>${b('hero', 'hero')}</section><section>${b('summary', 'card summary')}</section>
      <section><div class="sec-head"><h2>قیمت ارزهای دیجیتال</h2><a class="more" href="/crypto">مشاهده همه ←</a></div>${b('top')}</section>
      <section><div class="sec-head"><h2>آخرین اخبار</h2>${b('ntabs', 'tabs')}</div>${b('ngrid', 'grid g3')}<div class="center" style="margin-top:18px"><a class="btn ghost" href="/news">اخبار بیشتر</a></div></section>
      <section><div class="sec-head"><h2>قیمت طلا و سکه</h2><a class="more" href="/market">جدول کامل ←</a></div>${b('gold', 'grid g4')}</section>
      <section><div class="sec-head"><h2>قیمت ارز و دلار</h2><a class="more" href="/market">جدول کامل ←</a></div>${b('fx', 'grid g4')}</section>
      <section class="grid g3"><div class="card pad"><div class="sec-head"><h2>بیشترین رشد ۲۴ ساعت</h2></div>${b('gainers')}</div><div class="card pad"><div class="sec-head"><h2>بیشترین افت ۲۴ ساعت</h2></div>${b('losers')}</div><div class="card pad"><div class="sec-head"><h2>ترس و طمع</h2></div>${b('fng')}</div></section>${homeExtra(D)}`
  },

  crypto: {
    meta: () => ({ title: `قیمت لحظه‌ای ارزهای دیجیتال امروز (دلاری و تومانی) | ${SITE.name}`, desc: 'قیمت لحظه‌ای ۱۰۰ ارز دیجیتال برتر شامل بیت‌کوین، اتریوم، تتر و سولانا به دلار و تومان؛ تغییرات ۲۴ ساعته و هفتگی، ارزش بازار و نمودار.', path: '/crypto', crumbs: [['خانه', '/'], ['ارزهای دیجیتال', '/crypto']] }),
    sec(D, st) {
      const g = D.prices?.global || {}, f = D.prices?.fng, r = rateOf(D), sort = st.sort || { k: 'rank', d: 1 }, q = (st.q || '').toLowerCase();
      const list = (D.prices?.crypto || []).filter((c) => !q || (c.fa + c.name + c.symbol).toLowerCase().includes(q))
        .sort((a, b) => ((a[sort.k] ?? -1e18) - (b[sort.k] ?? -1e18)) * sort.d);
      return {
        cstats: [statBox('ارزش کل بازار', big(g.cap), g.capChange), statBox('حجم ۲۴ ساعت', big(g.vol)), statBox('دامیننس بیت‌کوین', g.btcDom ? fa(g.btcDom, 1) + '٪' : '—'), statBox('دامیننس اتریوم', g.ethDom ? fa(g.ethDom, 1) + '٪' : '—'), statBox('ترس و طمع', f ? fa(f.value) + ' — ' + (FNG_FA[f.label] || '') : '—'), statBox('قیمت تتر', r ? fa(r) + ' ت' : '—', null, 'a-usdt')].join(''),
        ctable: table(cryptoHead(true), cryptoRows(list, r, { tm: st.tm, full: true }))
      };
    },
    tpl: (b) => `<h1 class="page-title">قیمت ارزهای دیجیتال</h1><p class="page-sub">قیمت لحظه‌ای ۱۰۰ ارز دیجیتال برتر بر اساس ارزش بازار — به دلار و تومان</p>${b('cstats', 'stats')}
      <div class="controls"><input class="input" id="q" placeholder="جستجوی ارز… (مثلاً بیت‌کوین یا BTC)" autocomplete="off" aria-label="جستجوی ارز"><div class="seg" id="unit"><button data-u="d" class="on">دلار</button><button data-u="t">تومان</button></div></div>
      ${b('ctable')}<p class="disclaimer">قیمت تومانی بر اساس نرخ لحظه‌ای تتر در بازار ایران محاسبه می‌شود. برای دیدن جزئیات هر ارز روی نام آن بزنید.</p>`
  },

  coin: {
    find: (D, id) => (D.prices?.crypto || []).find((c) => c.id === id),
    meta(D, id) {
      const c = this.find(D, id); if (!c) return null;
      const r = rateOf(D);
      return { title: `قیمت ${c.fa} (${c.symbol}) امروز به دلار و تومان — لحظه‌ای | ${SITE.name}`, desc: `قیمت لحظه‌ای ${c.fa} (${c.name}) امروز ${usd(c.price)}${r ? ` معادل ${fa(c.price * r, c.price * r < 10 ? 2 : 0)} تومان` : ''}؛ تغییرات ۲۴ ساعته، ارزش بازار، نمودار هفتگی و آخرین اخبار ${c.fa}.`, path: `/coin/${c.id}`, kw: [`قیمت ${plain(c.fa)}`, `قیمت ${c.fa} امروز`, `${plain(c.fa)} به تومان`, `قیمت ${c.symbol}`, `${c.name} price`].join('، '), crumbs: [['خانه', '/'], ['ارزهای دیجیتال', '/crypto'], [`قیمت ${c.fa}`, `/coin/${c.id}`]] };
    },
    sec(D, st, id) {
      const c = this.find(D, id); if (!c) return {};
      const r = rateOf(D), up = (c.ch7d ?? 0) >= 0;
      const athGap = c.ath ? ((c.ath - c.price) / c.ath) * 100 : null;
      const news = relatedNews(D, [c.fa, c.name, c.symbol.length > 2 ? c.symbol : null]);
      const others = (D.prices?.crypto || []).filter((x) => x.id !== c.id).slice(0, 16);
      return {
        chead: `<div class="coin big">${coinIcon(c)}<div><h1>قیمت ${esc(c.fa)} <span class="ltr muted">${esc(c.symbol)}</span></h1><span class="muted">${esc(c.name)} · رتبه ${fa(c.rank)}</span></div></div>
          <div class="bigprice"><b class="ltr" data-k="c-${c.id}">${usd(c.price)}</b> ${pct(c.ch24h)}</div>${r ? `<div class="muted">≈ <b class="ltr">${fa(c.price * r, c.price * r < 10 ? 2 : 0)}</b> تومان</div>` : ''}`,
        cstats: [statBox('تغییر ۱ ساعت', '', c.ch1h), statBox('تغییر ۷ روز', '', c.ch7d), statBox('ارزش بازار', big(c.cap)), statBox('حجم ۲۴ ساعت', big(c.vol)), statBox('کمترین / بیشترین ۲۴ساعت', `${usd(c.low)} / ${usd(c.high)}`), statBox('سقف تاریخی (ATH)', usd(c.ath))].join(''),
        cchart: `<div class="sec-head"><h2>نمودار قیمت ${esc(c.fa)} در ۷ روز گذشته</h2>${pct(c.ch7d)}</div>${spark(c.spark, up, 600, 200, true) || empty('—')}`,
        cabout: `<h2>قیمت ${esc(c.fa)} امروز ${jshort()}</h2>
          <p>${esc(c.fa)} (${esc(c.name)}) با نماد ${esc(c.symbol)} در حال حاضر رتبهٔ ${fa(c.rank)} بازار ارزهای دیجیتال را از نظر ارزش بازار در اختیار دارد. قیمت هر واحد ${esc(c.fa)} اکنون ${usd(c.price)} است${r ? ` که با احتساب نرخ تتر (${fa(r)} تومان) معادل حدود ${fa(c.price * r, c.price * r < 10 ? 2 : 0)} تومان می‌شود` : ''}. ${c.ch24h != null ? `این ارز در ۲۴ ساعت گذشته ${fa(Math.abs(c.ch24h), 2)} درصد ${dir(c.ch24h)}` : ''}${c.ch7d != null ? ` و در هفت روز اخیر ${fa(Math.abs(c.ch7d), 2)} درصد ${dir(c.ch7d)} داشته است` : ''}.</p>
          <p>ارزش کل بازار ${esc(c.fa)} ${big(c.cap)} و حجم معاملات ۲۴ ساعتهٔ آن ${big(c.vol)} است.${c.ath ? ` بالاترین قیمت تاریخ ${esc(c.fa)} ${usd(c.ath)} بوده و قیمت فعلی ${fa(Math.max(athGap, 0), 1)} درصد پایین‌تر از این سقف قرار دارد.` : ''}${c.low ? ` کمترین و بیشترین قیمت ۲۴ ساعت گذشته به‌ترتیب ${usd(c.low)} و ${usd(c.high)} بوده است.` : ''}</p>
          <h3>${esc(c.fa)} چند تومان است؟</h3><p>${r ? `هر ${esc(c.fa)} امروز حدود ${fa(c.price * r, c.price * r < 10 ? 2 : 0)} تومان قیمت دارد. برای تبدیل مقدارهای دیگر از <a href="/converter?from=${c.id}">مبدل ارز دیجیتال</a> استفاده کنید.` : 'نرخ تومانی در حال دریافت است.'}</p>
          <p>اگر «قیمت ${esc(plain(c.fa))}»، «${esc(plain(c.fa))} به تومان»، «قیمت ${esc(c.symbol)}» یا «${esc(c.name)} price» را جستجو کرده‌اید، قیمت لحظه‌ای ${esc(c.fa)} به دلار و تومان را در بالای همین صفحه می‌بینید.</p>${learnLink(c.id)}
          <p class="disclaimer">این صفحه به‌صورت خودکار و لحظه‌ای به‌روز می‌شود و توصیهٔ خرید یا فروش نیست.</p>`,
        cnews: news.length ? news.map(newsCard).join('') : empty(`خبر تازه‌ای دربارهٔ ${esc(c.fa)} نیست.`),
        cothers: others.map((x) => `<a class="chip-link" href="/coin/${x.id}">قیمت ${esc(x.fa)}</a>`).join('')
      };
    },
    tpl: (b) => `<section class="card pad coinhead">${b('chead')}</section>${b('cstats', 'stats')}<section class="card pad">${b('cchart')}</section>
      <section class="card pad prose">${b('cabout')}</section><section><div class="sec-head"><h2>آخرین اخبار مرتبط</h2></div>${b('cnews', 'grid g3')}</section>
      <section><div class="sec-head"><h2>قیمت سایر ارزها</h2></div>${b('cothers', 'chips')}</section>`
  },

  market: {
    meta: () => ({ title: `قیمت طلا، سکه، دلار و ارز امروز ${jshort()} — لحظه‌ای | ${SITE.name}`, desc: `قیمت لحظه‌ای طلای ۱۸ عیار، سکه امامی و بهار آزادی، نیم و ربع سکه، دلار آزاد، یورو، درهم و انس جهانی طلا امروز ${jshort()}.`, path: '/market', crumbs: [['خانه', '/'], ['طلا، سکه و ارز', '/market']] }),
    sec(D) {
      const ir = D.prices?.iran || {};
      return {
        mcards: ['gold18', 'sekee', 'usd', 'ons'].map((k) => priceCard(k, ir[k])).join(''),
        goldT: table(marketHead('تومان'), marketRows(['gold18', 'gold24', 'mesghal', 'silver'], ir)),
        coinT: table(marketHead('تومان'), marketRows(['sekee', 'sekeb', 'nim', 'rob', 'gerami'], ir)),
        fxT: table(marketHead('تومان'), marketRows(['usd', 'usdt', 'eur', 'gbp', 'aed', 'try', 'cny', 'iqd'], ir)),
        globalT: table(marketHead(), marketRows(['ons', 'silverOns', 'brent', 'bourse'], ir)),
        mnews: (D.news?.items || []).filter((n) => n.cat === 'gold' || n.cat === 'currency').slice(0, 6).map(newsCard).join('') || empty()
      };
    },
    tpl: (b) => `<h1 class="page-title">قیمت طلا، سکه و ارز امروز</h1><p class="page-sub">قیمت‌های لحظه‌ای بازار آزاد تهران به تومان</p>${b('mcards', 'grid g4')}
      <section class="grid g2"><div><div class="sec-head"><h2>قیمت طلا</h2></div>${b('goldT')}</div><div><div class="sec-head"><h2>قیمت سکه</h2></div>${b('coinT')}</div></section>
      <section class="grid g2"><div><div class="sec-head"><h2>قیمت دلار و ارز</h2></div>${b('fxT')}</div><div><div class="sec-head"><h2>بازارهای جهانی و بورس</h2></div>${b('globalT')}</div></section>
      <section><div class="sec-head"><h2>اخبار طلا و ارز</h2><a class="more" href="/news/gold">همه ←</a></div>${b('mnews', 'grid g3')}</section>
      <p class="disclaimer">قیمت‌ها جنبهٔ اطلاع‌رسانی دارند و ممکن است با قیمت معامله در بازار تفاوت داشته باشند.</p>`
  },

  price: {
    meta(D, slug) {
      const k = SLUG2KEY[slug], x = D.prices?.iran?.[k]; if (!x) return null;
      const n = ASSETS[k][1];
      return { title: `قیمت ${n} امروز ${jshort()} — لحظه‌ای | ${SITE.name}`, desc: `قیمت ${n} امروز ${jdate()}: ${val(k, x.p)} ${unitName(k)}؛ تغییرات روزانه، کمترین و بیشترین قیمت امروز و آخرین اخبار ${n} به‌صورت لحظه‌ای.`, path: `/price/${slug}`, kw: (SYN[k] || []).join('، '), crumbs: [['خانه', '/'], ['طلا، سکه و ارز', '/market'], [`قیمت ${n}`, `/price/${slug}`]] };
    },
    sec(D, st, slug) {
      const k = SLUG2KEY[slug], ir = D.prices?.iran || {}, x = ir[k]; if (!x) return {};
      const [, n, icon] = ASSETS[k], u = unitName(k);
      const words = { usd: ['دلار'], usdt: ['تتر'], eur: ['یورو'], gbp: ['پوند'], aed: ['درهم'], try: ['لیر'], cny: ['یوان'], iqd: ['دینار'], gold18: ['طلا'], gold24: ['طلا'], mesghal: ['طلا', 'مثقال'], ons: ['انس', 'طلا'], silver: ['نقره'], silverOns: ['نقره'], brent: ['نفت'], bourse: ['بورس', 'شاخص'] }[k] || ['سکه'];
      const news = relatedNews(D, words);
      const others = Object.keys(ASSETS).filter((o) => o !== k && ir[o]);
      return {
        phead: `<div class="coin big"><span class="ico xl">${icon}</span><div><h1>قیمت ${esc(n)} امروز</h1><span class="muted">${jdate()}</span></div></div>
          <div class="bigprice"><b class="ltr" data-k="a-${k}">${val(k, x.p)}</b> <small>${u}</small> ${pct(x.dp)}</div>`,
        pstats: [statBox('تغییر امروز', x.d ? val(k, Math.abs(x.d)) : '—', x.dp), statBox('کمترین امروز', x.l ? val(k, x.l) : '—'), statBox('بیشترین امروز', x.h ? val(k, x.h) : '—'), statBox('آخرین به‌روزرسانی', x.ts ? jtime(tsDate(x.ts)) : '—')].join(''),
        pabout: `<h2>قیمت ${esc(n)} امروز چند است؟</h2><p>قیمت ${esc(n)} امروز ${jdate()} ${val(k, x.p)} ${u} است${x.dp ? ` که نسبت به روز گذشته ${fa(Math.abs(x.dp), 2)} درصد ${dir(x.dp)} نشان می‌دهد` : ''}.${x.l && x.h ? ` کمترین قیمت ${esc(n)} امروز ${val(k, x.l)} و بیشترین آن ${val(k, x.h)} ${u} بوده است.` : ''}${x.ts ? ` آخرین به‌روزرسانی این قیمت ساعت ${jtime(tsDate(x.ts))} به وقت تهران انجام شده است.` : ''}</p>
          <p>این صفحه به‌صورت خودکار و لحظه‌ای به‌روز می‌شود. برای مقایسه با سایر بازارها، <a href="/market">جدول کامل قیمت طلا، سکه و ارز</a> و <a href="/crypto">قیمت ارزهای دیجیتال</a> را ببینید.</p>${SYN[k] ? `<p>اگر عبارت‌هایی مثل ${SYN[k].map((x) => `«${x}»`).join('، ')} را جستجو کرده‌اید، قیمت لحظه‌ای و به‌روز آن را در بالای همین صفحه می‌بینید.</p>` : ''}${learnLink(k)}`,
        pnews: news.length ? news.map(newsCard).join('') : empty('خبر تازه‌ای در این زمینه نیست.'),
        pothers: others.map((o) => `<a class="chip-link" href="/price/${ASSETS[o][0]}">قیمت ${esc(ASSETS[o][1])}</a>`).join('')
      };
    },
    tpl: (b) => `<section class="card pad coinhead">${b('phead')}</section>${b('pstats', 'stats s4')}<section class="card pad prose">${b('pabout')}</section>
      <section><div class="sec-head"><h2>آخرین اخبار مرتبط</h2></div>${b('pnews', 'grid g3')}</section><section><div class="sec-head"><h2>قیمت‌های دیگر</h2></div>${b('pothers', 'chips')}</section>`
  },

  news: {
    meta(D, cat, q) {
      if (cat && !CAT[cat]) return null;
      const name = cat ? CAT[cat][0] : '';
      return { title: q ? `جستجوی «${q}» در اخبار | ${SITE.name}` : cat ? `اخبار ${name} امروز — آخرین خبرهای ${name} | ${SITE.name}` : `آخرین اخبار اقتصادی، ارز دیجیتال، طلا و دلار امروز | ${SITE.name}`, desc: cat ? `تازه‌ترین اخبار ${name} امروز ${jshort()} از معتبرترین رسانه‌ها؛ به‌روزرسانی خودکار و لحظه‌ای.` : `تازه‌ترین تیترهای اخبار ارز دیجیتال، طلا و سکه، دلار، بورس و اقتصاد ایران امروز ${jshort()}؛ به‌روزرسانی خودکار هر چند دقیقه.`, path: cat ? `/news/${cat}` : '/news', noindex: !!q, crumbs: [['خانه', '/'], ['اخبار', '/news'], ...(cat ? [[`اخبار ${name}`, `/news/${cat}`]] : [])] };
    },
    sec(D, st, cat) {
      const all = D.news?.items || [], q = st.q || '', shown = st.shown || 30;
      const list = all.filter((n) => (!cat || n.cat === cat) && (!q || (n.title + n.excerpt + n.source).includes(q)));
      return {
        ntabs: [['', 'همه'], ...Object.entries(CAT).map(([k, [t]]) => [k, t])].map(([k, t]) => `<a href="/news${k ? '/' + k : ''}" class="${(cat || '') === k ? 'on' : ''}">${t} <small>(${fa(k ? all.filter((n) => n.cat === k).length : all.length)})</small></a>`).join(''),
        nlist: list.slice(0, shown).map(newsRow).join('') || empty('خبری پیدا نشد.'),
        nmore: list.length > shown ? '<button class="btn ghost" id="loadMore">نمایش بیشتر</button>' : ''
      };
    },
    tpl: (b, D, cat) => `<h1 class="page-title">${cat ? 'اخبار ' + CAT[cat][0] : 'آخرین اخبار اقتصادی'}</h1><p class="page-sub">تیترهای تازه از رسانه‌های اقتصادی — هر چند دقیقه خودکار به‌روز می‌شود؛ برای خواندن کامل روی خبر بزنید</p>
      <form class="controls" action="/news" role="search"><input class="input" id="nq" name="q" placeholder="جستجو در اخبار…" autocomplete="off" aria-label="جستجو در اخبار"></form>
      ${b('ntabs', 'tabs')}${b('nlist', 'grid', 'div', 'style="margin-top:16px"')}${b('nmore', 'center', 'div', 'style="margin-top:18px"')}`
  },

  converter: {
    meta: () => ({ title: `مبدل ارز دیجیتال به تومان و دلار (بیت‌کوین، تتر، اتریوم) | ${SITE.name}`, desc: 'تبدیل آنلاین بیت‌کوین، اتریوم، تتر و ۱۰۰ ارز دیجیتال دیگر به تومان و دلار با قیمت لحظه‌ای.', path: '/converter', crumbs: [['خانه', '/'], ['مبدل', '/converter']] }),
    sec: () => ({}),
    tpl: (b, D) => {
      const opts = [['IRT', 'تومان ایران'], ['USD', 'دلار آمریکا (USD)'], ...(D.prices?.crypto || []).map((c) => [c.id, `${c.fa} (${c.symbol})`])].map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
      return `<h1 class="page-title center">مبدل ارز دیجیتال</h1><p class="page-sub center">تبدیل ارزهای دیجیتال به تومان، دلار یا به یکدیگر با قیمت لحظه‌ای</p>
      <div class="card conv"><label for="amt">مقدار</label><input class="input" id="amt" value="1" inputmode="decimal" style="width:100%">
      <label for="from">از</label><select class="input" id="from" style="width:100%">${opts}</select><div class="swap"><button class="icon-btn" id="swap" title="جابجایی" type="button">⇅</button></div>
      <label for="to">به</label><select class="input" id="to" style="width:100%">${opts}</select><div class="res" id="res">—</div><p class="disclaimer center" id="rateNote"></p></div>`;
    }
  },

  about: {
    meta: () => ({ title: `درباره ما | ${SITE.name}`, desc: `دربارهٔ ${SITE.name}، مرجع لحظه‌ای قیمت و اخبار بازارهای مالی.`, path: '/about', crumbs: [['خانه', '/'], ['درباره ما', '/about']] }),
    sec: () => ({}),
    tpl: () => `<div class="card pad prose" style="max-width:780px;margin:20px auto"><h1 class="page-title">درباره ${SITE.name}</h1>
      <p>${SITE.name} (ابزارهوش) یک مرجع لحظه‌ای قیمت و اخبار بازار است که قیمت ارزهای دیجیتال، طلا، سکه، دلار و سایر ارزها را هر دقیقه و تازه‌ترین تیترهای اقتصادی را هر چند دقیقه به‌صورت خودکار جمع‌آوری می‌کند.</p>
      <p>قیمت ارزهای دیجیتال از CoinGecko و نوبیتکس، قیمت طلا، سکه و ارز از TGJU و تیترهای خبری از رسانه‌های اقتصادی گرفته می‌شوند. حق نشر هر خبر متعلق به منبع اصلی آن است و با کلیک روی خبر به سایت منبع هدایت می‌شوید.</p>
      <p class="muted">مطالب و قیمت‌های این سایت صرفاً جنبهٔ اطلاع‌رسانی دارد و توصیهٔ خرید، فروش یا سرمایه‌گذاری نیست.</p></div>`
  },

  notfound: {
    meta: () => ({ title: `صفحه پیدا نشد | ${SITE.name}`, desc: 'صفحه پیدا نشد', path: null, noindex: true }),
    sec: () => ({}),
    tpl: () => `<div class="card empty" style="margin:60px auto;max-width:520px"><div style="font-size:60px;font-weight:800;color:var(--brand)">۴۰۴</div><p>صفحه‌ای که دنبالش بودید پیدا نشد.</p><a class="btn" href="/" style="display:inline-block;margin-top:14px">بازگشت به خانه</a></div>`
  }
};

// همهٔ بخش‌های زندهٔ یک صفحه (برای سرور و مرورگر)
export function sections(route, D, st = {}) {
  const P = PAGES[route.page];
  return { ...common(D), ...(P ? P.sec.call(P, D, st, route.param) : {}) };
}

// ---------- صفحهٔ کامل HTML (فقط سرور) ----------
export function renderDocument(route, D, m) {
  const P = PAGES[route.page];
  const s = sections(route, D, route.st || {});
  const b = (name, c = '', tag = 'div', attrs = '') => `<${tag}${c ? ` class="${c}"` : ''} data-s="${name}"${attrs ? ' ' + attrs : ''}>${s[name] ?? ''}</${tag}>`;
  const url = m.path ? SITE.url + m.path : null;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, alternateName: SITE.alt, url: SITE.url + '/', inLanguage: 'fa-IR', potentialAction: { '@type': 'SearchAction', target: SITE.url + '/news?q={search_term_string}', 'query-input': 'required name=search_term_string' } },
    { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, alternateName: SITE.alt, url: SITE.url + '/', logo: SITE.url + '/favicon.svg' },
    url && { '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, description: m.desc, url, inLanguage: 'fa-IR', dateModified: D.prices?.updated || new Date().toISOString(), isPartOf: { '@id': SITE.url + '/' } },
    m.crumbs && { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: m.crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + p })) }
  ].filter(Boolean);
  const path = m.path || '';
  const active = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  const popular = [['/price/dollar', 'قیمت دلار'], ['/price/gold-18k', 'قیمت طلا'], ['/price/emami-coin', 'قیمت سکه'], ['/price/tether-toman', 'قیمت تتر'], ['/coin/bitcoin', 'قیمت بیت‌کوین'], ['/coin/ethereum', 'قیمت اتریوم'], ['/price/euro', 'قیمت یورو'], ['/price/gold-ounce', 'قیمت انس طلا']];
  return `<!doctype html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
${m.kw ? `<meta name="keywords" content="${esc(m.kw)}">\n` : ''}${m.noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'}
${url ? `<link rel="canonical" href="${url}">` : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}"><meta property="og:locale" content="fa_IR">
<meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.desc)}">${url ? `<meta property="og:url" content="${url}">` : ''}
<meta name="twitter:card" content="summary"><meta name="theme-color" content="#0a0e16">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="stylesheet" href="/assets/style.css?v=3">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u' + '003c')}</script>`).join('\n')}
</head>
<body data-page="${route.page}">
<div class="ticker" aria-label="نوار قیمت">${b('ticker', 'ticker-track')}</div>
<header class="site"><div class="wrap hdr">
  <a href="/" class="logo">${LOGO}<span>${SITE.name}<small>${SITE.tagline}</small></span></a>
  <nav class="main" id="nav">${NAV.map(([h, t]) => `<a href="${h}"${active(h) ? ' class="active"' : ''}>${t}</a>`).join('')}</nav>
  <div class="hdr-tools"><span class="updated-badge"><span class="dot"></span>${b('upd', '', 'span')}</span>
  <button class="icon-btn" id="themeBtn" title="تغییر تم" aria-label="تغییر تم" type="button">🌓</button><button class="icon-btn" id="menuBtn" aria-label="منو" type="button">☰</button></div>
</div></header>
<main class="wrap">${crumbsHtml(m.crumbs)}
${P.tpl(b, D, route.param)}
</main>
<footer class="site"><div class="wrap"><div class="fgrid">
  <div><div class="logo">${LOGO}<span>${SITE.name}<small>${SITE.tagline}</small></span></div>
  <p class="disclaimer">${SITE.name} قیمت ارزهای دیجیتال، طلا، سکه و ارز را هر دقیقه و تازه‌ترین تیترهای اقتصادی را هر چند دقیقه به‌صورت خودکار از منابع معتبر جمع‌آوری می‌کند. اخبار متعلق به منبع اصلی‌شان هستند. مطالب این سایت توصیهٔ مالی یا سرمایه‌گذاری نیست.</p></div>
  <div><h4>قیمت‌های پربازدید</h4><ul>${popular.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
  <div><h4>اخبار</h4><ul>${Object.entries(CAT).map(([k, [t]]) => `<li><a href="/news/${k}">اخبار ${t}</a></li>`).join('')}<li><a href="/report">گزارش روزانهٔ بازار</a></li><li><a href="/learn">آموزش بازار</a></li><li><a href="/converter">مبدل ارز</a></li><li><a href="/about">درباره ما</a></li></ul></div>
</div><div class="copy"><span>© ${SITE.name} — ${SITE.domain}</span><span>منابع داده: CoinGecko، نوبیتکس، TGJU و رسانه‌های اقتصادی</span></div></div></footer>
<script type="application/json" id="route">${JSON.stringify(route).replace(/</g, '\\u' + '003c')}</script>
<script type="module" src="/assets/app.mjs?v=3"></script>
</body>
</html>`;
}

// بخش گزارش‌ها و آموزش در صفحهٔ اصلی (فقط سمت سرور)
function homeExtra(D) {
  const reps = Object.keys(D.reports || {}).sort().reverse().slice(0, 5);
  const arts = (D.articles || []).slice(0, 5);
  if (!reps.length && !arts.length) return '';
  return `<section class="grid g2">
    <div class="card pad"><div class="sec-head"><h2>گزارش روزانهٔ بازار</h2><a class="more" href="/report">آرشیو ←</a></div><ul class="linklist">${reps.map((k) => `<li><a href="/report/${k}">گزارش بازار ${jdate(D.reports[k].at)}</a></li>`).join('') || '<li class="muted">به‌زودی</li>'}</ul></div>
    <div class="card pad"><div class="sec-head"><h2>آموزش بازار</h2><a class="more" href="/learn">همه ←</a></div><ul class="linklist">${arts.map((a) => `<li><a href="/learn/${a.slug}">${esc(a.title)}</a></li>`).join('')}</ul></div></section>`;
}
export { pct, cls, toman, val, unitName, dir, rateOf, jshort, jtime, newsCard, newsRow, empty, table, statBox, priceCard, marketRows, marketHead, cryptoRows, cryptoHead, coinIcon };
