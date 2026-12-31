// به‌روزرسانی زنده در مرورگر — بدون رفرش صفحه
import { sections, fa } from './render.mjs';

const $ = (s, r = document) => r.querySelector(s);
const route = JSON.parse($('#route').textContent);
const st = { ...(route.st || {}) };
const D = { prices: null, news: null };
let lastTop = null;

const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

async function getJSON(u) { try { const r = await fetch(u, { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch { return null; } }

function render() {
  if (!D.prices) return;
  const before = {};
  document.querySelectorAll('[data-k]').forEach((el) => { before[el.dataset.k] = el.textContent; });
  const s = sections(route, D, st);
  for (const [k, html] of Object.entries(s)) {
    const el = document.querySelector(`[data-s="${k}"]`);
    if (el && el.innerHTML !== html) el.innerHTML = html;
  }
  document.querySelectorAll('[data-k]').forEach((el) => {
    const old = before[el.dataset.k];
    if (old && old !== el.textContent) {
      const n = (t) => parseFloat(t.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d.]/g, ''));
      el.classList.remove('flash-up', 'flash-down'); void el.offsetWidth;
      el.classList.add(n(el.textContent) >= n(old) ? 'flash-up' : 'flash-down');
    }
  });
  if (route.page === 'converter') calc();
}

async function refreshPrices() { const p = await getJSON('/api/prices'); if (p) { D.prices = p; render(); } }
async function refreshNews() {
  const n = await getJSON('/api/news'); if (!n) return;
  const top = n.items?.[0]?.link;
  if (lastTop && top && top !== lastTop) {
    const fresh = n.items.findIndex((x) => x.link === lastTop);
    toast(`${fa(fresh > 0 ? fresh : 1)} خبر جدید رسید`);
  }
  lastTop = top; D.news = n; render();
}
function toast(t) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = '🔔 ' + t; el.className = 'show';
  clearTimeout(el._t); el._t = setTimeout(() => (el.className = ''), 5000);
}

// مبدل
const numIn = (el) => parseFloat(String(el?.value ?? '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/,/g, '')) || 0;
function calc() {
  const from = $('#from'), to = $('#to'), amt = $('#amt'); if (!from || !D.prices) return;
  const ir = D.prices.iran || {};
  const fiatT = (k) => ir[k]?.p ? ir[k].p / 10 : NaN;
  const usdPage = route.param === 'usd-to-toman' && ir.usd?.p;
  const rate = ((usdPage ? ir.usd.p : 0) || ir.usdt?.p || ir.usd?.p || 0) / 10;
  const price = (id) => {
    if (id === 'USD') return 1;
    if (id === 'IRT') return rate ? 1 / rate : NaN;
    if (['EUR', 'AED', 'GBP', 'TRY'].includes(id)) {
      const ft = fiatT(id.toLowerCase());
      return rate && ft ? ft / rate : NaN;
    }
    return (D.prices.crypto || []).find((c) => c.id === id)?.price;
  };
  const a = numIn(amt);
  const f = from.value, o = to.value;
  let r;
  if (o === 'IRT' && ['USD', 'EUR', 'AED', 'GBP', 'TRY'].includes(f)) r = a * fiatT(f.toLowerCase());
  else if (f === 'IRT' && ['USD', 'EUR', 'AED', 'GBP', 'TRY'].includes(o)) r = a / fiatT(o.toLowerCase());
  else r = (a * price(f)) / price(o);
  $('#res').innerHTML = isFinite(r) ? `<span class="ltr">${fa(r, r < 1 ? 8 : r < 100 ? 4 : 0)}</span> <small class="muted">${to.options[to.selectedIndex]?.text || ''}</small>` : '—';
  const noteKey = ['USD', 'EUR', 'AED', 'GBP', 'TRY'].includes(f) && o === 'IRT' ? f.toLowerCase() : null;
  $('#rateNote').textContent = noteKey && isFinite(fiatT(noteKey))
    ? `نرخ لحظه‌ای ${from.options[from.selectedIndex]?.text || ''} در بازار آزاد: ${fa(Math.round(fiatT(noteKey)))} تومان`
    : (rate ? `نرخ دلار به تومان بر اساس قیمت لحظه‌ای ${usdPage ? 'دلار آزاد' : 'تتر'}: ${fa(Math.round(rate))} تومان` : '');
}

// محاسبه‌گر حباب سکه
function calcCoinBubble() {
  const box = $('#coinBubbleCalc'); if (!box) return;
  const sel = $('#cbType'), opt = sel.options[sel.selectedIndex];
  const weight = parseFloat(opt?.dataset.w) || 7.3197;
  const method = $('#cbMethod').value;
  $('#cbG18Wrap').style.display = method === 'gold18' ? '' : 'none';
  $('#cbOnsWrap').style.display = method === 'ons' ? '' : 'none';
  $('#cbUsdWrap').style.display = method === 'ons' ? '' : 'none';
  const mkt = numIn($('#cbMarket'));
  const pure = method === 'gold18'
    ? numIn($('#cbGold18')) / 0.75
    : (numIn($('#cbOns')) * numIn($('#cbUsd'))) / 31.1034768;
  const intr = pure > 0 ? pure * weight : 0;
  const bub = intr > 0 && mkt > 0 ? mkt - intr : 0;
  const pctVal = intr > 0 && mkt > 0 ? (bub / intr) * 100 : 0;
  $('#cbIntrinsic').textContent = intr > 0 ? fa(Math.round(intr)) + ' تومان' : '—';
  const bel = $('#cbBubble'), pel = $('#cbBubblePct');
  bel.textContent = intr > 0 && mkt > 0 ? (bub > 0 ? '+' : '') + fa(Math.round(bub)) + ' تومان' : '—';
  bel.className = 'ltr ' + (bub > 0 ? 'down' : bub < 0 ? 'up' : '');
  pel.textContent = intr > 0 && mkt > 0 ? (pctVal > 0 ? '+' : '') + fa(pctVal, 2) + '%' : '—';
  pel.className = 'ltr ' + (pctVal > 15 ? 'down' : pctVal > 0 ? 'up' : '');
}

// ماشین‌حساب خرید طلا
function calcGoldPrice() {
  const box = $('#goldPriceCalc'); if (!box) return;
  const rate = numIn($('#gpRate')), w = numIn($('#gpWeight'));
  const feeType = $('#gpFeeType').value, feeAmt = numIn($('#gpFee'));
  const profitPct = numIn($('#gpProfit')), taxPct = numIn($('#gpTax'));
  const raw = rate * w;
  const fee = feeType === 'pct' ? raw * (feeAmt / 100) : feeAmt * w;
  const profit = (raw + fee) * (profitPct / 100);
  const tax = (fee + profit) * (taxPct / 100);
  const total = raw + fee + profit + tax;
  $('#gpRaw').textContent = fa(Math.round(raw)) + ' تومان';
  $('#gpFeeVal').textContent = fa(Math.round(fee)) + ' تومان';
  $('#gpProfitVal').textContent = fa(Math.round(profit)) + ' تومان';
  $('#gpTaxVal').textContent = fa(Math.round(tax)) + ' تومان';
  $('#gpTotal').innerHTML = total > 0 ? `<span class="ltr">${fa(Math.round(total))}</span> <small class="muted">تومان (قیمت نهایی تقریبی)</small>` : '—';
}

// رویدادها
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('#themeBtn')) { const v = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = v; lsSet('theme', v); }
  if (t.closest('#menuBtn')) $('#nav').classList.toggle('open');
  const tab = t.closest('[data-tab]'); if (tab) { st.cat = tab.dataset.tab; render(); }
  const th = t.closest('th[data-sort]'); if (th) { const k = th.dataset.sort, s = st.sort || { k: 'rank', d: 1 }; st.sort = { k, d: s.k === k ? -s.d : k === 'rank' ? 1 : -1 }; render(); }
  const u = t.closest('#unit button'); if (u) { st.tm = u.dataset.u === 't'; document.querySelectorAll('#unit button').forEach((x) => x.classList.toggle('on', x === u)); render(); }
  if (t.closest('#loadMore')) { st.shown = (st.shown || 30) + 30; render(); }
  if (t.closest('#swap')) { const f = $('#from'), o = $('#to'); [f.value, o.value] = [o.value, f.value]; calc(); }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'cbType') {
    const opt = e.target.options[e.target.selectedIndex];
    if (opt?.dataset.p && Number(opt.dataset.p) > 0) $('#cbMarket').value = opt.dataset.p;
    calcCoinBubble();
  }
  if (['cbMethod'].includes(e.target.id)) calcCoinBubble();
  if (['gpFeeType'].includes(e.target.id)) calcGoldPrice();
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { st.q = e.target.value.trim(); render(); }
  if (e.target.id === 'nq') { st.q = e.target.value.trim(); st.shown = 30; render(); }
  if (['from', 'to', 'amt'].includes(e.target.id)) calc();
  if (['cbMarket', 'cbGold18', 'cbOns', 'cbUsd'].includes(e.target.id)) calcCoinBubble();
  if (['gpRate', 'gpWeight', 'gpFee', 'gpProfit', 'gpTax'].includes(e.target.id)) calcGoldPrice();
});

(async function init() {
  if (lsGet('theme')) document.documentElement.dataset.theme = lsGet('theme');
  if (route.page === 'converter') {
    const qs = new URLSearchParams(location.search);
    $('#from').value = qs.get('from') || $('#from').dataset.def || 'bitcoin'; $('#to').value = 'IRT';
  }
  if (route.st?.q && $('#nq')) $('#nq').value = route.st.q;
  calcCoinBubble();
  calcGoldPrice();
  await Promise.all([refreshPrices(), refreshNews()]);
  setInterval(() => { if (!document.hidden) refreshPrices(); }, 20000);
  setInterval(() => { if (!document.hidden) refreshNews(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshPrices(); refreshNews(); } });
})();
