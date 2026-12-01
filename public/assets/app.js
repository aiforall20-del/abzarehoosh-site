// ابزارهوش — اخبار و قیمت لحظه‌ای بازار
const SITE = { name: 'ابزارهوش', tagline: 'اخبار و قیمت لحظه‌ای بازار', domain: 'abzarehoosh.ir' };
const NAV = [['/', 'خانه'], ['/crypto', 'ارزهای دیجیتال'], ['/market', 'طلا، سکه و ارز'], ['/news', 'اخبار'], ['/converter', 'مبدل']];
const CAT = { crypto: ['ارز دیجیتال', '₿'], gold: ['طلا و سکه', '🪙'], currency: ['ارز و دلار', '💵'], bourse: ['بورس', '📈'], economy: ['اقتصاد', '🏦'] };
const FNG_FA = { 'Extreme Fear': 'ترس شدید', Fear: 'ترس', Neutral: 'خنثی', Greed: 'طمع', 'Extreme Greed': 'طمع شدید' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fa = (n, d = 0) => (n == null || isNaN(n) ? '—' : Number(n).toLocaleString('fa-IR', { maximumFractionDigits: d, minimumFractionDigits: 0 }));
const usd = (n) => n == null ? '—' : '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: n >= 1000 ? 0 : n >= 1 ? 2 : n >= 0.01 ? 4 : 8 });
const big = (n) => n == null ? '—' : n >= 1e12 ? '$' + (n / 1e12).toFixed(2) + 'T' : n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + 'M' : usd(n);
const pct = (n) => n == null || isNaN(n) ? '<span class="muted">—</span>' : `<span class="chip ${n >= 0 ? 'up' : 'down'}">${n >= 0 ? '▲' : '▼'} ${Math.abs(n).toFixed(2)}%</span>`;
const cls = (n) => (n >= 0 ? 'up' : 'down');
const toman = (rial) => (rial == null ? null : rial / 10);
const ago = (iso) => {
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  if (isNaN(m)) return '';
  if (m < 1) return 'لحظاتی پیش';
  if (m < 60) return fa(m) + ' دقیقه پیش';
  if (m < 1440) return fa(Math.floor(m / 60)) + ' ساعت پیش';
  return fa(Math.floor(m / 1440)) + ' روز پیش';
};
const jdate = (d = new Date()) => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const jtime = (d) => new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' }).format(new Date(d));

const DATA = { prices: null, news: null };
async function load(name) {
  try { const r = await fetch(`/data/${name}.json?v=${Math.floor(Date.now() / 6e4)}`); return r.ok ? await r.json() : null; } catch { return null; }
}
const usdtToman = () => toman(DATA.prices?.iran?.usdt?.p) || toman(DATA.prices?.iran?.usd?.p);

// ---------- قالب مشترک ----------
function layout() {
  const path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="ticker" aria-label="نوار قیمت"><div class="ticker-track" id="ticker"></div></div>
  <header class="site"><div class="wrap hdr">
    <a href="/" class="logo"><span class="logo-mark">◆</span><span>${SITE.name}<small>${SITE.tagline}</small></span></a>
    <nav class="main" id="nav">${NAV.map(([h, t]) => `<a href="${h}" class="${path === h ? 'active' : ''}">${t}</a>`).join('')}</nav>
    <div class="hdr-tools">
      <span class="updated-badge"><span class="dot"></span><span id="upd">در حال بارگذاری…</span></span>
      <button class="icon-btn" id="themeBtn" title="تغییر تم" aria-label="تغییر تم">🌓</button>
      <button class="icon-btn" id="menuBtn" aria-label="منو">☰</button>
    </div></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="site"><div class="wrap">
    <div class="fgrid">
      <div><div class="logo"><span class="logo-mark">◆</span><span>${SITE.name}<small>${SITE.tagline}</small></span></div>
        <p class="disclaimer">${SITE.name} هر ساعت قیمت ارزهای دیجیتال، طلا، سکه و ارز و تازه‌ترین تیترهای اقتصادی را از منابع معتبر جمع‌آوری می‌کند. اخبار متعلق به منبع اصلی‌شان هستند و با کلیک روی هر خبر به سایت منبع می‌روید. مطالب این سایت توصیهٔ مالی یا سرمایه‌گذاری نیست.</p></div>
      <div><h4>دسترسی سریع</h4><ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="/about">درباره ما</a></li></ul></div>
      <div><h4>دسته‌بندی اخبار</h4><ul>${Object.entries(CAT).map(([k, [t]]) => `<li><a href="/news?cat=${k}">${t}</a></li>`).join('')}</ul></div>
    </div>
    <div class="copy"><span>© ${fa(new Intl.DateTimeFormat('en-u-ca-persian', { year: 'numeric' }).format(new Date()).replace(/\D/g, ''))} ${SITE.name} — ${SITE.domain}</span><span>منابع داده: CoinGecko، TGJU و خبرگزاری‌ها</span></div>
  </div></footer>`);
  const saved = localGet('theme');
  if (saved) document.documentElement.dataset.theme = saved;
  $('#themeBtn').onclick = () => {
    const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = t; localSet('theme', t);
  };
  $('#menuBtn').onclick = () => $('#nav').classList.toggle('open');
}
function localGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function localSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

function renderTicker() {
  const p = DATA.prices; if (!p) return;
  const ir = p.iran || {};
  const items = [];
  (p.crypto || []).slice(0, 10).forEach((c) => items.push([c.fa, usd(c.price), c.ch24h]));
  [['usd', 'تومان'], ['usdt', 'تومان'], ['gold18', 'تومان'], ['sekee', 'تومان'], ['ons', '$'], ['eur', 'تومان']].forEach(([k, u]) => {
    const x = ir[k]; if (!x) return;
    items.push([x.fa.replace(/ \(.*\)/, ''), u === '$' ? usd(x.p) : fa(toman(x.p)) + ' ' + u, x.dp]);
  });
  const html = items.map(([n, v, ch]) => `<span class="ticker-item"><b>${esc(n)}</b><span class="ltr">${v}</span><span class="${cls(ch)} ltr">${ch == null ? '' : (ch >= 0 ? '+' : '') + Number(ch).toFixed(2) + '%'}</span></span>`).join('');
  $('#ticker').innerHTML = html + html;
  const u = p.updated || DATA.news?.updated;
  $('#upd').textContent = u ? 'به‌روزرسانی: ' + ago(u) : 'داده‌ها به‌زودی';
}

// ---------- اجزا ----------
function spark(arr, up) {
  if (!arr || arr.length < 2) return '';
  const min = Math.min(...arr), max = Math.max(...arr), w = 110, h = 34;
  const pts = arr.map((v, i) => `${(i / (arr.length - 1)) * w},${h - 3 - ((v - min) / (max - min || 1)) * (h - 6)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polyline fill="none" stroke="${up ? 'var(--up)' : 'var(--down)'}" stroke-width="1.6" points="${pts}"/></svg>`;
}
function coinIcon(c) {
  return `<img src="${esc(c.image)}" alt="" loading="lazy" onerror="this.outerHTML='<span class=av>${esc(c.symbol.slice(0, 3))}</span>'">`;
}
function thumb(n, cls = '') {
  const ph = `<div class="ph">${(CAT[n.cat] || CAT.economy)[1]}</div>`;
  return `<div class="thumb ${cls}">${ph}${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</div>`;
}
const tagHtml = (c) => `<span class="tag ${c}">${(CAT[c] || CAT.economy)[0]}</span>`;
const link = (n) => `href="${esc(n.link)}" target="_blank" rel="noopener nofollow"`;
const meta = (n) => `<div class="meta">${tagHtml(n.cat)}<span>${esc(n.source)}</span><span>${ago(n.date)}</span></div>`;
const newsCard = (n) => `<a class="card ncard" ${link(n)}>${thumb(n)}<div class="body"><h3>${esc(n.title)}</h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}${meta(n)}</div></a>`;
const newsRow = (n) => `<a class="card nrow" ${link(n)}>${thumb(n)}<div><div class="meta">${tagHtml(n.cat)}<span>${esc(n.source)}</span><span>${ago(n.date)}</span></div><h3>${esc(n.title)}</h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}</div></a>`;

function cryptoRows(list, { toman: tm = false, full = false } = {}) {
  const rate = usdtToman();
  return list.map((c) => `<tr>
    <td class="muted hide-sm">${fa(c.rank)}</td>
    <td><div class="coin">${coinIcon(c)}<div><b>${esc(c.fa)}</b><br><span class="ltr">${esc(c.symbol)}</span></div></div></td>
    <td><span class="ltr"><b>${tm && rate ? fa(c.price * rate, c.price * rate < 10 ? 2 : 0) : usd(c.price)}</b></span>${tm && rate ? ' <small class="muted">تومان</small>' : ''}</td>
    ${full ? `<td class="hide-sm">${pct(c.ch1h)}</td>` : ''}
    <td>${pct(c.ch24h)}</td>
    <td class="hide-sm">${pct(c.ch7d)}</td>
    <td class="hide-sm ltr">${big(c.cap)}</td>
    ${full ? `<td class="hide-sm ltr">${big(c.vol)}</td>` : ''}
    <td class="hide-sm">${spark(c.spark, (c.ch7d ?? 0) >= 0)}</td></tr>`).join('');
}
function cryptoHead(full) {
  return `<tr><th class="hide-sm" data-sort="rank">#</th><th>نام</th><th data-sort="price">قیمت</th>${full ? '<th class="hide-sm" data-sort="ch1h">۱ ساعت</th>' : ''}<th data-sort="ch24h">۲۴ ساعت</th><th class="hide-sm" data-sort="ch7d">۷ روز</th><th class="hide-sm" data-sort="cap">ارزش بازار</th>${full ? '<th class="hide-sm" data-sort="vol">حجم ۲۴ساعته</th>' : ''}<th class="hide-sm">نمودار ۷ روز</th></tr>`;
}
function priceCard(x, icon, unit = 'تومان') {
  if (!x) return '';
  const v = unit === '$' ? usd(x.p) : fa(toman(x.p));
  return `<div class="card pcard"><div class="t"><span>${esc(x.fa)}</span><span class="ico">${icon}</span></div>
    <div class="p"><span class="ltr">${v}</span> <small>${unit === '$' ? '' : unit}</small></div>
    <div class="t">${pct(x.dp)}<span class="hl">${x.ts ? jtime(x.ts.replace(' ', 'T') + '+03:30') : ''}</span></div></div>`;
}
function marketRows(keys, ir) {
  return keys.filter((k) => ir[k]).map((k) => {
    const x = ir[k]; const g = x.group === 'global';
    const f = (v) => g ? (k === 'bourse' ? fa(v) : usd(v)) : fa(toman(v));
    return `<tr><td><b>${esc(x.fa)}</b></td><td><b class="ltr">${f(x.p)}</b></td><td>${pct(x.dp)}</td><td class="hide-sm ltr ${cls(x.d)}">${x.d ? f(Math.abs(x.d)) : '—'}</td><td class="hide-sm ltr">${x.l ? f(x.l) : '—'}</td><td class="hide-sm ltr">${x.h ? f(x.h) : '—'}</td></tr>`;
  }).join('');
}
const marketHead = (unit) => `<tr><th>عنوان</th><th>قیمت ${unit ? `<small>(${unit})</small>` : ''}</th><th>تغییر</th><th class="hide-sm">مقدار تغییر</th><th class="hide-sm">کمترین</th><th class="hide-sm">بیشترین</th></tr>`;

function fngGauge(f) {
  if (!f) return '<div class="empty">—</div>';
  const a = Math.PI * (1 - f.value / 100), r = 70, cx = 90, cy = 85;
  const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
  const col = f.value < 25 ? 'var(--down)' : f.value < 45 ? '#ff8c3a' : f.value < 56 ? 'var(--accent)' : f.value < 75 ? '#8bd34a' : 'var(--up)';
  return `<div class="gauge"><svg width="180" height="100" viewBox="0 0 180 100">
    <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#f0475a"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#16c784"/></linearGradient></defs>
    <path d="M20 85 A70 70 0 0 1 160 85" fill="none" stroke="url(#gg)" stroke-width="12" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="8" fill="${col}" stroke="var(--card)" stroke-width="3"/></svg>
    <div class="val" style="color:${col}">${fa(f.value)}</div><b>${FNG_FA[f.label] || f.label}</b>
    <span class="muted" style="font-size:12px">شاخص ترس و طمع بازار کریپتو</span></div>`;
}

function marketSummary() {
  const p = DATA.prices; if (!p) return '';
  const c = Object.fromEntries((p.crypto || []).map((x) => [x.id, x]));
  const ir = p.iran || {};
  const dir = (n, up = 'افزایش', down = 'کاهش') => (n >= 0 ? up : down);
  const s = [];
  if (c.bitcoin) s.push(`بیت‌کوین در ۲۴ ساعت گذشته با ${fa(Math.abs(c.bitcoin.ch24h), 2)} درصد ${dir(c.bitcoin.ch24h, 'رشد', 'افت')} به ${usd(c.bitcoin.price)} رسیده${c.ethereum ? ` و اتریوم نیز ${fa(Math.abs(c.ethereum.ch24h), 2)} درصد ${dir(c.ethereum.ch24h, 'بالا', 'پایین')} رفته و در ${usd(c.ethereum.price)} معامله می‌شود` : ''}.`);
  if (p.global?.cap) s.push(`ارزش کل بازار ارزهای دیجیتال ${big(p.global.cap)} است و سهم بیت‌کوین از بازار به ${fa(p.global.btcDom, 1)} درصد می‌رسد.`);
  if (p.fng) s.push(`شاخص ترس و طمع روی عدد ${fa(p.fng.value)} و در وضعیت «${FNG_FA[p.fng.label] || p.fng.label}» قرار دارد.`);
  if (ir.usd) s.push(`در بازار آزاد تهران، دلار ${fa(toman(ir.usd.p))} تومان${ir.usd.dp ? ` (${dir(ir.usd.dp)} ${fa(Math.abs(ir.usd.dp), 2)} درصدی)` : ''}${ir.usdt ? ` و تتر ${fa(toman(ir.usdt.p))} تومان` : ''} قیمت خورده است.`);
  if (ir.gold18 || ir.sekee) s.push(`${ir.gold18 ? `هر گرم طلای ۱۸ عیار ${fa(toman(ir.gold18.p))} تومان` : ''}${ir.gold18 && ir.sekee ? ' و ' : ''}${ir.sekee ? `سکه امامی ${fa(toman(ir.sekee.p))} تومان` : ''} است${ir.ons ? `؛ انس جهانی طلا هم ${usd(ir.ons.p)} معامله می‌شود` : ''}.`);
  const movers = (p.crypto || []).filter((x) => x.ch24h != null && x.rank <= 100).sort((a, b) => b.ch24h - a.ch24h);
  if (movers.length > 2) s.push(`بیشترین رشد در میان ۱۰۰ ارز برتر متعلق به ${movers[0].fa} (${fa(movers[0].ch24h, 1)}+ درصد) و بیشترین افت مربوط به ${movers.at(-1).fa} (${fa(Math.abs(movers.at(-1).ch24h), 1)}- درصد) بوده است.`);
  return s.join(' ');
}

// ---------- صفحه‌ها ----------
const PAGES = {
  home() {
    const p = DATA.prices || {}, ir = p.iran || {}, news = DATA.news?.items || [];
    const g = p.global || {};
    const btc = (p.crypto || []).find((c) => c.id === 'bitcoin');
    $('#stats').innerHTML = [
      ['ارزش کل بازار کریپتو', big(g.cap), g.capChange],
      ['حجم معاملات ۲۴ ساعت', big(g.vol), null],
      ['دامیننس بیت‌کوین', g.btcDom ? fa(g.btcDom, 1) + '٪' : '—', null],
      ['بیت‌کوین', btc ? usd(btc.price) : '—', btc?.ch24h],
      ['دلار آزاد (تومان)', ir.usd ? fa(toman(ir.usd.p)) : '—', ir.usd?.dp],
      ['تتر (تومان)', ir.usdt ? fa(toman(ir.usdt.p)) : '—', ir.usdt?.dp]
    ].map(([k, v, c]) => `<div class="card stat"><div class="k">${k}</div><div class="v ltr" style="text-align:right">${v}</div><div class="c">${c == null ? '&nbsp;' : pct(c)}</div></div>`).join('');

    const withImg = news.filter((n) => n.image);
    const feat = withImg[0] || news[0];
    const side = news.filter((n) => n !== feat).slice(0, 4);
    $('#hero').innerHTML = feat ? `
      <a class="card feat" ${link(feat)}>${feat.image ? `<img src="${esc(feat.image)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : `<div class="ph" style="font-size:80px">${(CAT[feat.cat] || CAT.economy)[1]}</div>`}
        <div class="in">${tagHtml(feat.cat)}<h3>${esc(feat.title)}</h3>${feat.excerpt ? `<p>${esc(feat.excerpt)}</p>` : ''}<div class="meta" style="margin-top:8px"><span>${esc(feat.source)}</span><span>${ago(feat.date)}</span></div></div></a>
      <div class="side-news">${side.map((n) => `<a class="card mini" ${link(n)}>${thumb(n)}<div><h4>${esc(n.title)}</h4><div class="meta"><span>${esc(n.source)}</span><span>${ago(n.date)}</span></div></div></a>`).join('')}</div>`
      : '<div class="card empty">اخبار به‌زودی اینجا نمایش داده می‌شود.</div>';

    $('#summary').innerHTML = `<h3>📊 خلاصه بازار امروز — ${jdate()}</h3><p>${marketSummary() || 'داده‌ها در حال به‌روزرسانی است.'}</p>`;
    $('#topCrypto thead').innerHTML = cryptoHead(false);
    $('#topCrypto tbody').innerHTML = cryptoRows((p.crypto || []).slice(0, 10)) || '<tr><td colspan="7" class="empty">—</td></tr>';

    $('#goldCards').innerHTML = [['gold18', '🟡'], ['sekee', '🪙'], ['mesghal', '⚖️'], ['ons', '🌍', '$'], ['nim', '🪙'], ['rob', '🪙'], ['gold24', '🟨'], ['silver', '⚪']].map(([k, i, u]) => priceCard(ir[k], i, u)).join('');
    $('#fxCards').innerHTML = [['usd', '🇺🇸'], ['usdt', '₮'], ['eur', '🇪🇺'], ['aed', '🇦🇪'], ['gbp', '🇬🇧'], ['try', '🇹🇷'], ['cny', '🇨🇳'], ['brent', '🛢️', '$']].map(([k, i, u]) => priceCard(ir[k], i, u)).join('');

    const mv = (p.crypto || []).filter((c) => c.ch24h != null).sort((a, b) => b.ch24h - a.ch24h);
    const mrow = (c) => `<div class="mover"><div class="coin">${coinIcon(c)}<b>${esc(c.fa)}</b></div><span class="ltr">${usd(c.price)}</span>${pct(c.ch24h)}</div>`;
    $('#gainers').innerHTML = mv.slice(0, 5).map(mrow).join('') || '—';
    $('#losers').innerHTML = mv.slice(-5).reverse().map(mrow).join('') || '—';
    $('#fng').innerHTML = fngGauge(p.fng);

    const tabs = $('#newsTabs'); let cur = 'all';
    const draw = () => {
      const list = news.filter((n) => cur === 'all' || n.cat === cur).slice(0, 9);
      $('#newsGrid').innerHTML = list.map(newsCard).join('') || '<div class="card empty">خبری در این دسته نیست.</div>';
      $('#moreNews').href = '/news' + (cur === 'all' ? '' : '?cat=' + cur);
    };
    tabs.innerHTML = [['all', 'همه']].concat(Object.entries(CAT).map(([k, [t]]) => [k, t])).map(([k, t]) => `<button data-c="${k}" class="${k === 'all' ? 'on' : ''}">${t}</button>`).join('');
    tabs.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.c; $$('button', tabs).forEach((x) => x.classList.toggle('on', x === b)); draw(); };
    draw();
  },

  crypto() {
    let sort = { k: 'rank', d: 1 }, tm = false, q = '';
    const draw = () => {
      let list = (DATA.prices?.crypto || []).filter((c) => !q || (c.fa + c.name + c.symbol).toLowerCase().includes(q));
      list = list.sort((a, b) => ((a[sort.k] ?? -1e18) - (b[sort.k] ?? -1e18)) * sort.d);
      $('#cryptoTbl thead').innerHTML = cryptoHead(true);
      $('#cryptoTbl tbody').innerHTML = cryptoRows(list, { toman: tm, full: true }) || '<tr><td colspan="9" class="empty">ارزی پیدا نشد.</td></tr>';
    };
    const g = DATA.prices?.global || {};
    $('#cstats').innerHTML = [['ارزش کل بازار', big(g.cap), g.capChange], ['حجم ۲۴ ساعت', big(g.vol)], ['دامیننس بیت‌کوین', g.btcDom ? fa(g.btcDom, 1) + '٪' : '—'], ['دامیننس اتریوم', g.ethDom ? fa(g.ethDom, 1) + '٪' : '—'], ['ترس و طمع', DATA.prices?.fng ? fa(DATA.prices.fng.value) + ' — ' + (FNG_FA[DATA.prices.fng.label] || '') : '—'], ['قیمت تتر', usdtToman() ? fa(usdtToman()) + ' ت' : '—']]
      .map(([k, v, c]) => `<div class="card stat"><div class="k">${k}</div><div class="v">${v}</div><div class="c">${c == null ? '&nbsp;' : pct(c)}</div></div>`).join('');
    $('#q').oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    $('#unit').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; tm = b.dataset.u === 't'; $$('#unit button').forEach((x) => x.classList.toggle('on', x === b)); draw(); };
    $('#cryptoTbl thead').onclick = (e) => { const th = e.target.closest('th[data-sort]'); if (!th) return; const k = th.dataset.sort; sort = { k, d: sort.k === k ? -sort.d : k === 'rank' ? 1 : -1 }; draw(); };
    draw();
    liveCrypto(draw);
  },

  market() {
    const ir = DATA.prices?.iran || {};
    $('#goldTbl').innerHTML = `<thead>${marketHead('تومان')}</thead><tbody>${marketRows(['gold18', 'gold24', 'mesghal', 'silver'], ir)}</tbody>`;
    $('#coinTbl').innerHTML = `<thead>${marketHead('تومان')}</thead><tbody>${marketRows(['sekee', 'sekeb', 'nim', 'rob', 'gerami'], ir)}</tbody>`;
    $('#fxTbl').innerHTML = `<thead>${marketHead('تومان')}</thead><tbody>${marketRows(['usd', 'usdt', 'eur', 'gbp', 'aed', 'try', 'cny', 'iqd'], ir)}</tbody>`;
    $('#globalTbl').innerHTML = `<thead>${marketHead()}</thead><tbody>${marketRows(['ons', 'silverOns', 'brent', 'bourse'], ir)}</tbody>`;
    $('#mcards').innerHTML = [['gold18', '🟡'], ['sekee', '🪙'], ['usd', '🇺🇸'], ['ons', '🌍', '$']].map(([k, i, u]) => priceCard(ir[k], i, u)).join('');
    const news = (DATA.news?.items || []).filter((n) => n.cat === 'gold' || n.cat === 'currency').slice(0, 6);
    $('#mnews').innerHTML = news.map(newsCard).join('') || '<div class="card empty">—</div>';
  },

  news() {
    const all = DATA.news?.items || [];
    let cur = new URLSearchParams(location.search).get('cat') || 'all', q = '', shown = 20;
    const tabs = $('#ntabs');
    tabs.innerHTML = [['all', 'همه']].concat(Object.entries(CAT).map(([k, [t]]) => [k, t])).map(([k, t]) => `<button data-c="${k}" class="${k === cur ? 'on' : ''}">${t} <small>(${fa(k === 'all' ? all.length : all.filter((n) => n.cat === k).length)})</small></button>`).join('');
    const draw = () => {
      const list = all.filter((n) => (cur === 'all' || n.cat === cur) && (!q || (n.title + n.excerpt + n.source).includes(q)));
      $('#nlist').innerHTML = list.slice(0, shown).map(newsRow).join('') || '<div class="card empty">خبری پیدا نشد.</div>';
      $('#loadMore').style.display = list.length > shown ? '' : 'none';
      document.title = `${cur === 'all' ? 'آخرین اخبار اقتصادی' : 'اخبار ' + CAT[cur][0]} | ${SITE.name}`;
    };
    tabs.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.c; shown = 20; $$('button', tabs).forEach((x) => x.classList.toggle('on', x === b)); history.replaceState(null, '', cur === 'all' ? '/news' : '/news?cat=' + cur); draw(); };
    $('#nq').oninput = (e) => { q = e.target.value.trim(); shown = 20; draw(); };
    $('#loadMore').onclick = () => { shown += 20; draw(); };
    draw();
  },

  converter() {
    const coins = DATA.prices?.crypto || [];
    const opts = [['IRT', 'تومان ایران', 1 / (usdtToman() || 1)], ['USD', 'دلار آمریکا (USD)', 1]].concat(coins.map((c) => [c.id, `${c.fa} (${c.symbol})`, c.price]));
    const html = opts.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
    const from = $('#from'), to = $('#to'), amt = $('#amt');
    from.innerHTML = to.innerHTML = html;
    from.value = 'bitcoin'; to.value = usdtToman() ? 'IRT' : 'USD';
    const price = (id) => (opts.find((o) => o[0] === id) || [])[2];
    const calc = () => {
      const a = parseFloat(String(amt.value).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/,/g, '')) || 0;
      const r = (a * price(from.value)) / price(to.value);
      const name = to.options[to.selectedIndex]?.text || '';
      $('#res').innerHTML = isFinite(r) ? `<span class="ltr">${fa(r, r < 1 ? 8 : r < 100 ? 4 : 0)}</span> <small class="muted">${esc(name)}</small>` : '—';
      $('#rateNote').textContent = usdtToman() ? `نرخ تبدیل دلار به تومان بر اساس قیمت تتر: ${fa(usdtToman())} تومان` : '';
    };
    [from, to, amt].forEach((el) => el.addEventListener('input', calc));
    $('#swap').onclick = () => { [from.value, to.value] = [to.value, from.value]; calc(); };
    calc();
  },
  about() {}
};

// به‌روزرسانی زنده‌ی قیمت کریپتو (در صورت دسترسی)
function liveCrypto(redraw) {
  const tick = async () => {
    try {
      const r = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&price_change_percentage=1h,24h,7d');
      if (!r.ok) return;
      const live = Object.fromEntries((await r.json()).map((c) => [c.id, c]));
      (DATA.prices?.crypto || []).forEach((c) => {
        const l = live[c.id]; if (!l) return;
        c.price = l.current_price; c.ch24h = l.price_change_percentage_24h_in_currency ?? c.ch24h;
        c.ch1h = l.price_change_percentage_1h_in_currency ?? c.ch1h; c.ch7d = l.price_change_percentage_7d_in_currency ?? c.ch7d;
        c.cap = l.market_cap; c.vol = l.total_volume;
      });
      redraw(); renderTicker(); $('#upd').textContent = 'قیمت‌های زنده';
    } catch {}
  };
  setTimeout(tick, 1500); setInterval(tick, 90000);
}

(async function init() {
  layout();
  [DATA.prices, DATA.news] = await Promise.all([load('prices'), load('news')]);
  renderTicker();
  const page = document.body.dataset.page;
  try { PAGES[page]?.(); } catch (e) { console.error(e); }
  setInterval(async () => {
    const p = await load('prices');
    if (p?.updated && p.updated !== DATA.prices?.updated) { DATA.prices = p; renderTicker(); if (page === 'market' || page === 'home') try { PAGES[page](); } catch {} }
    else renderTicker();
  }, 5 * 60000);
})();
