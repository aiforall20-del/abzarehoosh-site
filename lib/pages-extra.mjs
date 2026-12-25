// صفحه‌های گزارش روزانه و آموزش (فقط سمت سرور؛ محتوا ثابت است و زنده عوض نمی‌شود)
import * as R from '../public/assets/render.mjs';
import { ARTICLES, ARTICLE_BY_SLUG } from './articles.mjs';

const { esc, fa, usd, big, jdate, SITE, ASSETS, PAGES } = R;
const keys = (D) => Object.keys(D.reports || {}).sort();
const keyDate = (D, k) => D.reports?.[k]?.at;
const chg = (now, prev) => (now != null && prev ? ((now - prev) / prev) * 100 : null);
const nameOf = (k) => ASSETS[k][1];
const priceText = (k, v) => `${R.val(k, v)} ${R.unitName(k)}`;
const MAIN = ['usd', 'usdt', 'eur', 'aed', 'gold18', 'gold24', 'mesghal', 'ons', 'sekee', 'sekeb', 'nim', 'rob', 'gerami', 'brent', 'bourse'];

function reportSummary(r, prev) {
  const s = [], ir = r.iran || {}, pi = prev?.iran || {};
  const line = (k, verb = 'رسید') => {
    const x = ir[k]; if (!x) return;
    const c = chg(x.p, pi[k]?.p) ?? x.dp;
    s.push(`${nameOf(k)} ${c ? `با ${fa(Math.abs(c), 2)} درصد ${R.dir(c)} ` : ''}به ${priceText(k, x.p)} ${verb}.`);
  };
  line('usd'); line('usdt'); line('gold18'); line('sekee'); line('ons');
  const btc = (r.crypto || []).find((c) => c.id === 'bitcoin'), eth = (r.crypto || []).find((c) => c.id === 'ethereum');
  if (btc) s.push(`در بازار ارزهای دیجیتال، بیت‌کوین ${btc.ch24h != null ? `با ${fa(Math.abs(btc.ch24h), 2)} درصد ${R.dir(btc.ch24h, 'رشد', 'افت')} در ۲۴ ساعت ` : ''}در ${usd(btc.price)} معامله شد${eth ? ` و اتریوم به ${usd(eth.price)} رسید` : ''}.`);
  if (r.global?.cap) s.push(`ارزش کل بازار کریپتو ${big(r.global.cap)} و دامیننس بیت‌کوین ${fa(r.global.btcDom, 1)} درصد بود.`);
  if (r.fng) s.push(`شاخص ترس و طمع هم روی عدد ${fa(r.fng.value)} قرار داشت.`);
  return s.join(' ');
}

PAGES.report = {
  meta(D, k) {
    const r = D.reports?.[k]; if (!r) return null;
    const ir = r.iran || {};
    return {
      title: `قیمت طلا، سکه و دلار ${jdate(r.at)} | ${SITE.name}`,
      desc: `گزارش بازار ${jdate(r.at)}: ${ir.usd ? `دلار ${priceText('usd', ir.usd.p)}، ` : ''}${ir.gold18 ? `طلای ۱۸ عیار ${priceText('gold18', ir.gold18.p)}، ` : ''}${ir.sekee ? `سکه امامی ${priceText('sekee', ir.sekee.p)}` : ''} و مهم‌ترین اخبار اقتصادی و کریپتو همان روز.`,
      path: `/report/${k}`, kw: `قیمت طلا ${jdate(r.at)}، قیمت دلار ${jdate(r.at)}، قیمت سکه ${jdate(r.at)}`,
      crumbs: [['خانه', '/'], ['گزارش روزانه', '/report'], [jdate(r.at), `/report/${k}`]]
    };
  },
  sec: () => ({}),
  tpl(b, D, k) {
    const ks = keys(D), i = ks.indexOf(k), r = D.reports[k], prev = i > 0 ? D.reports[ks[i - 1]] : null, next = ks[i + 1];
    const ir = r.iran || {}, pi = prev?.iran || {};
    const rows = MAIN.filter((x) => ir[x]).map((x) => { const c = chg(ir[x].p, pi[x]?.p) ?? ir[x].dp; return `<tr><td><a href="/price/${ASSETS[x][0]}"><b>${esc(nameOf(x))}</b></a></td><td><b class="ltr">${R.val(x, ir[x].p)}</b> <small class="muted">${R.unitName(x)}</small></td><td>${R.pct(c)}</td><td class="hide-sm ltr">${ir[x].l ? R.val(x, ir[x].l) : '—'}</td><td class="hide-sm ltr">${ir[x].h ? R.val(x, ir[x].h) : '—'}</td></tr>`; }).join('');
    const crows = (r.crypto || []).slice(0, 10).map((c) => `<tr><td><a href="/coin/${esc(c.id)}"><b>${esc(c.fa)}</b> <span class="muted ltr">${esc(c.symbol)}</span></a></td><td><b class="ltr">${usd(c.price)}</b></td><td>${R.pct(c.ch24h)}</td><td class="hide-sm ltr">${big(c.cap)}</td></tr>`).join('');
    const isToday = i === ks.length - 1;
    return `<article class="report">
      <h1 class="page-title">گزارش بازار ${jdate(r.at)}</h1>
      <p class="page-sub">${isToday ? 'گزارش امروز — تا پایان روز به‌طور خودکار کامل می‌شود' : 'قیمت‌های پایانی ثبت‌شده در این روز'} · آخرین ثبت: ${new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' }).format(new Date(r.at))}</p>
      <section class="card pad prose"><h2>خلاصهٔ بازار</h2><p>${reportSummary(r, prev)}</p>${prev ? `<p class="muted">تغییرات نسبت به گزارش روز قبل (${jdate(prev.at)}) محاسبه شده است.</p>` : ''}</section>
      <section><div class="sec-head"><h2>قیمت طلا، سکه و ارز در این روز</h2></div>${R.table('<tr><th>عنوان</th><th>قیمت</th><th>تغییر</th><th class="hide-sm">کمترین</th><th class="hide-sm">بیشترین</th></tr>', rows)}</section>
      <section><div class="sec-head"><h2>ارزهای دیجیتال برتر</h2></div>${R.table('<tr><th>ارز</th><th>قیمت</th><th>تغییر ۲۴ساعته</th><th class="hide-sm">ارزش بازار</th></tr>', crows)}</section>
      ${(r.news || []).length ? `<section class="card pad"><div class="sec-head"><h2>مهم‌ترین تیترهای این روز</h2></div><ul class="linklist">${r.news.map((n) => `<li><a href="${esc(n.link)}" target="_blank" rel="noopener nofollow">${esc(n.title)}</a> <small class="muted">— ${esc(n.source)}</small></li>`).join('')}</ul></section>` : ''}
      <nav class="pager">${prev ? `<a class="btn ghost" href="/report/${ks[i - 1]}">→ گزارش روز قبل</a>` : '<span></span>'}<a class="btn ghost" href="/report">آرشیو گزارش‌ها</a>${next ? `<a class="btn ghost" href="/report/${next}">گزارش روز بعد ←</a>` : '<span></span>'}</nav>
    </article>`;
  }
};

PAGES.reports = {
  meta: () => ({ title: `آرشیو گزارش روزانهٔ بازار طلا، سکه، دلار و کریپتو | ${SITE.name}`, desc: 'آرشیو روزبه‌روز قیمت طلا، سکه، دلار، تتر و بیت‌کوین همراه با خلاصهٔ بازار و مهم‌ترین اخبار هر روز؛ مقایسهٔ قیمت‌ها با روز قبل و دنبال کردن روند بازار.', path: '/report', crumbs: [['خانه', '/'], ['گزارش روزانه', '/report']] }),
  sec: () => ({}),
  tpl(b, D) {
    const ks = keys(D).reverse();
    return `<h1 class="page-title">گزارش روزانهٔ بازار</h1><p class="page-sub">هر روز یک گزارش ثابت از قیمت‌ها و اخبار مهم ذخیره می‌شود</p>
      <div class="grid">${ks.map((k) => { const r = D.reports[k], ir = r.iran || {}, btc = (r.crypto || []).find((c) => c.id === 'bitcoin'); return `<a class="card pad rep-item" href="/report/${k}"><b>گزارش بازار ${jdate(r.at)}</b><span class="muted">${[ir.usd && `دلار ${R.val('usd', ir.usd.p)}`, ir.gold18 && `طلا ۱۸ عیار ${R.val('gold18', ir.gold18.p)}`, ir.sekee && `سکه ${R.val('sekee', ir.sekee.p)}`, btc && `بیت‌کوین ${usd(btc.price)}`].filter(Boolean).join(' · ')}</span></a>`; }).join('') || '<div class="card empty">اولین گزارش به‌زودی ساخته می‌شود.</div>'}</div>`;
  }
};

PAGES.learn = {
  meta: () => ({ title: `آموزش بازار طلا، سکه، دلار و ارز دیجیتال به زبان ساده | ${SITE.name}`, desc: 'مقاله‌های آموزشی ساده دربارهٔ بیت‌کوین، تتر، حباب سکه، دلار آزاد و نیمایی، عیار طلا، انس جهانی، پرامپت‌های هوش مصنوعی برای تحلیل بازار و شاخص‌های کریپتو.', path: '/learn', crumbs: [['خانه', '/'], ['آموزش', '/learn']] }),
  sec: () => ({}),
  tpl: () => `<h1 class="page-title">آموزش بازار</h1><p class="page-sub">مفاهیم مهم بازار طلا، ارز و ارزهای دیجیتال به زبان ساده</p>
    <div class="grid g2">${ARTICLES.map((a) => `<a class="card pad rep-item" href="/learn/${a.slug}"><b>${esc(a.title)}</b><span class="muted">${esc(a.desc)}</span></a>`).join('')}</div>`
};

PAGES.article = {
  meta(D, slug) {
    const a = ARTICLE_BY_SLUG[slug]; if (!a) return null;
    return { title: a.title.length <= 58 ? `${a.title} | ${SITE.name}` : a.title, desc: a.desc, path: `/learn/${a.slug}`, type: 'article', article: a, crumbs: [['خانه', '/'], ['آموزش', '/learn'], [a.title, `/learn/${a.slug}`]] };
  },
  sec: () => ({}),
  tpl(b, D, slug) {
    const a = ARTICLE_BY_SLUG[slug];
    let live = '';
    const c = a.coin && (D.prices?.crypto || []).find((x) => x.id === a.coin);
    const x = a.asset && D.prices?.iran?.[a.asset];
    if (x) live = `<a class="card pad livebox" href="/price/${ASSETS[a.asset][0]}"><span class="muted">قیمت لحظه‌ای ${esc(nameOf(a.asset))}</span><b class="ltr">${R.val(a.asset, x.p)} <small>${R.unitName(a.asset)}</small></b>${R.pct(x.dp)}</a>`;
    else if (c) live = `<a class="card pad livebox" href="/coin/${c.id}"><span class="muted">قیمت لحظه‌ای ${esc(c.fa)}</span><b class="ltr">${usd(c.price)}</b>${R.pct(c.ch24h)}</a>`;
    const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'fa-IR', datePublished: a.date, dateModified: a.date, author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: SITE.url + '/logo.png' } }, mainEntityOfPage: SITE.url + '/learn/' + a.slug };
    return `<article class="card pad prose learn"><h1 class="page-title">${esc(a.title)}</h1>${live}${a.body}
      <p class="disclaimer">این مطلب جنبهٔ آموزشی دارد و توصیهٔ سرمایه‌گذاری نیست.</p></article>
      <script type="application/ld+json">${JSON.stringify(ld).split('<').join('\\u' + '003c')}</script>
      <section><div class="sec-head"><h2>مطالب آموزشی دیگر</h2></div><div class="chips">${ARTICLES.filter((o) => o.slug !== a.slug).map((o) => `<a class="chip-link" href="/learn/${o.slug}">${esc(o.title)}</a>`).join('')}</div></section>`;
  }
};
