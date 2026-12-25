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
function calc() {
  const from = $('#from'), to = $('#to'), amt = $('#amt'); if (!from || !D.prices) return;
  const ir = D.prices.iran || {}, usdPage = route.param === 'usd-to-toman' && ir.usd?.p, rate = ((usdPage ? ir.usd.p : 0) || ir.usdt?.p || ir.usd?.p || 0) / 10;
  const price = (id) => id === 'USD' ? 1 : id === 'IRT' ? (rate ? 1 / rate : NaN) : (D.prices.crypto || []).find((c) => c.id === id)?.price;
  const a = parseFloat(String(amt.value).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/,/g, '')) || 0;
  const r = (a * price(from.value)) / price(to.value);
  $('#res').innerHTML = isFinite(r) ? `<span class="ltr">${fa(r, r < 1 ? 8 : r < 100 ? 4 : 0)}</span> <small class="muted">${to.options[to.selectedIndex]?.text || ''}</small>` : '—';
  $('#rateNote').textContent = rate ? `نرخ دلار به تومان بر اساس قیمت لحظه‌ای ${usdPage ? 'دلار آزاد' : 'تتر'}: ${fa(rate)} تومان` : '';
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
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { st.q = e.target.value.trim(); render(); }
  if (e.target.id === 'nq') { st.q = e.target.value.trim(); st.shown = 30; render(); }
  if (['from', 'to', 'amt'].includes(e.target.id)) calc();
});

(async function init() {
  if (lsGet('theme')) document.documentElement.dataset.theme = lsGet('theme');
  if (route.page === 'converter') {
    const qs = new URLSearchParams(location.search);
    $('#from').value = qs.get('from') || $('#from').dataset.def || 'bitcoin'; $('#to').value = 'IRT';
  }
  if (route.st?.q && $('#nq')) $('#nq').value = route.st.q;
  await Promise.all([refreshPrices(), refreshNews()]);
  setInterval(() => { if (!document.hidden) refreshPrices(); }, 20000);
  setInterval(() => { if (!document.hidden) refreshNews(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshPrices(); refreshNews(); } });
})();
