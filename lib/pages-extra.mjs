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

// -------- ابزارها و ماشین‌حساب‌های هوشمند --------
const COINS_META = [
  ['sekee', 'سکه امامی (طرح جدید)', 7.3197],
  ['sekeb', 'سکه بهار آزادی (طرح قدیم)', 7.3197],
  ['nim', 'نیم سکه', 3.65985],
  ['rob', 'ربع سکه', 1.829925],
  ['gerami', 'سکه گرمی', 0.909]
];
const purePerGramFromGold18 = (ir) => (ir?.gold18?.p ? R.toman(ir.gold18.p) / 0.75 : null);
const purePerGramFromOns = (ir) => (ir?.ons?.p && ir?.usd?.p ? (ir.ons.p * R.toman(ir.usd.p)) / 31.1034768 : null);

PAGES.calculators = {
  meta: () => ({
    title: `محاسبه‌گر آنلاین حباب سکه، قیمت طلا و تبدیل ارز | ${SITE.name}`,
    desc: 'مجموعهٔ ابزارهای رایگان و هوشمند نبض بازار: محاسبه‌گر آنلاین حباب سکه امامی، نیم، ربع و گرمی، ماشین‌حساب خرید طلا با اجرت و مالیات و مبدل لحظه‌ای ارز و کریپتو.',
    path: '/calculator',
    crumbs: [['خانه', '/'], ['محاسبه‌گرها', '/calculator']]
  }),
  sec: () => ({}),
  tpl: () => `<h1 class="page-title">ابزارها و محاسبه‌گرهای هوشمند بازار</h1>
    <p class="page-sub">محاسبه‌گرهای رایگان متصل به قیمت لحظه‌ای طلا، سکه، دلار و ارز دیجیتال</p>
    <section class="grid g3">
      <a class="card pad tool-card-lg" href="/calculator/coin-bubble"><span class="tool-ico">🧮</span><h2>محاسبه‌گر آنلاین حباب سکه</h2><p class="muted">محاسبهٔ ارزش ذاتی، مبلغ حباب به تومان و درصد حباب سکه امامی، بهار آزادی، نیم، ربع و گرمی بر اساس نرخ لحظه‌ای.</p><span class="more">باز کردن ابزار ←</span></a>
      <a class="card pad tool-card-lg" href="/calculator/gold-price"><span class="tool-ico">⚖️</span><h2>ماشین‌حساب خرید طلا</h2><p class="muted">محاسبهٔ دقیق فاکتور طلافروشی شامل قیمت خام طلای ۱۸ عیار، اجرت ساخت (درصدی یا تومانی)، سود فروشنده و مالیات.</p><span class="more">باز کردن ابزار ←</span></a>
      <a class="card pad tool-card-lg" href="/converter"><span class="tool-ico">⇄</span><h2>مبدل لحظه‌ای ارز و کریپتو</h2><p class="muted">تبدیل تتر، بیت‌کوین، اتریوم، دلار، یورو، درهم و ۱۰۰ ارز دیجیتال دیگر به تومان یا دلار با نرخ روز.</p><span class="more">باز کردن ابزار ←</span></a>
    </section>
    <section class="card pad prose"><h2>چرا ابزارهای محاسباتی ${SITE.name}؟</h2>
      <p>در خرید طلا و سکه، دانستن عدد خام تابلو به‌تنهایی کافی نیست. <b>حباب سکه</b> نشان می‌دهد چقدر بیشتر از ارزش طلای واقعی پرداخت می‌کنید و در خرید طلای زینتی هم <b>اجرت ساخت، سود و مالیات</b> قیمت نهایی را بالا می‌برد. همهٔ ماشین‌حساب‌های این صفحه به‌صورت خودکار با نرخ لحظه‌ای بازار آزاد تهران پر می‌شوند و می‌توانید عددها را دلخواه ویرایش کنید.</p>
      <p>برای آشنایی عمیق‌تر با فرمول‌ها، مقاله‌های <a href="/learn/coin-bubble">حباب سکه چیست؟</a> و <a href="/learn/gold-price-formula">فرمول محاسبه قیمت طلا در طلافروشی</a> را بخوانید.</p></section>`
};

PAGES.calcCoinBubble = {
  meta: (D) => {
    const ir = D.prices?.iran || {}, pure = purePerGramFromGold18(ir) || purePerGramFromOns(ir);
    const b = pure && ir.sekee?.p ? R.toman(ir.sekee.p) - pure * 7.3197 : null;
    const bp = b != null && pure ? (b / (pure * 7.3197)) * 100 : null;
    return {
      title: `محاسبه‌گر آنلاین حباب سکه امروز ${R.jshort()} | ${SITE.name}`,
      desc: b != null
        ? `محاسبه آنلاین حباب سکه امامی، بهار آزادی، نیم، ربع و گرمی با قیمت لحظه‌ای امروز؛ حباب فعلی سکه امامی حدود ${fa(Math.round(b))} تومان (${fa(bp, 1)} درصد) است.`
        : 'محاسبه‌گر آنلاین حباب سکه امامی، بهار آزادی، نیم، ربع و گرمی با قیمت لحظه‌ای بازار آزاد تهران و اونس جهانی طلا؛ نمایش ارزش ذاتی، حباب تومانی و درصدی.',
      path: '/calculator/coin-bubble',
      kw: 'محاسبه حباب سکه، محاسبه‌گر حباب سکه، حباب سکه امامی امروز، ارزش ذاتی سکه، حباب نیم سکه، حباب ربع سکه',
      crumbs: [['خانه', '/'], ['محاسبه‌گرها', '/calculator'], ['محاسبه‌گر حباب سکه', '/calculator/coin-bubble']],
      faq: [
        ['حباب سکه چطور محاسبه می‌شود؟', 'ابتدا ارزش ذاتی سکه از ضرب وزن طلای خالص سکه (سکه تمام ۷٫۳۲ گرم، نیم ۳٫۶۶ گرم، ربع ۱٫۸۳ گرم و گرمی ۰٫۹۱ گرم) در قیمت هر گرم طلای ۲۴ عیار به دست می‌آید؛ سپس اختلاف قیمت بازار با ارزش ذاتی برابر حباب سکه است.'],
        ['حباب سکه چند درصد باشد طبیعی است؟', 'در شرایط متعادل بازار معمولاً حباب سکه تمام کمتر از ۱۰ تا ۱۵ درصد است. سکه‌های کوچک‌تر مثل ربع و گرمی به دلیل هزینهٔ ضرب بالاتر، معمولاً درصد حباب بیشتری دارند.'],
        ['حباب منفی سکه یعنی چه؟', 'اگر قیمت بازار سکه کمتر از ارزش طلای خالص داخل آن باشد، حباب منفی است. این اتفاق نادر است و معمولاً در دوره‌های رکود یا افزایش ناگهانی عرضه رخ می‌دهد.']
      ]
    };
  },
  sec: () => ({}),
  tpl(b, D) {
    const ir = D.prices?.iran || {};
    const pure18 = purePerGramFromGold18(ir) || 0;
    const pureOns = purePerGramFromOns(ir) || 0;
    const pure = pure18 || pureOns;
    const g18 = ir.gold18?.p ? R.toman(ir.gold18.p) : 0;
    const usdT = ir.usd?.p ? R.toman(ir.usd.p) : 0;
    const onsV = ir.ons?.p || 0;
    const sekeeP = ir.sekee?.p ? R.toman(ir.sekee.p) : 0;
    const rows = COINS_META.filter(([k]) => ir[k]?.p).map(([k, name, w]) => {
      const mkt = R.toman(ir[k].p);
      const intr = pure ? pure * w : null;
      const bub = intr ? mkt - intr : null;
      const bp = intr ? (bub / intr) * 100 : null;
      const cls = bp == null ? 'muted' : bp > 15 ? 'down' : bp > 0 ? 'up' : 'flat';
      return `<tr><td><a href="/price/${ASSETS[k][0]}"><b>${esc(name)}</b></a></td><td class="ltr">${fa(w, 2)} گرم</td><td class="ltr"><b>${fa(Math.round(mkt))}</b></td><td class="ltr">${intr ? fa(Math.round(intr)) : '—'}</td><td class="ltr ${bub > 0 ? 'down' : 'up'}">${bub != null ? fa(Math.round(bub)) : '—'}</td><td>${bp != null ? `<span class="chip ${cls}">${fa(bp, 1)}%</span>` : '—'}</td></tr>`;
    }).join('');
    const appLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'محاسبه‌گر آنلاین حباب سکه', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', url: SITE.url + '/calculator/coin-bubble', inLanguage: 'fa-IR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'IRR' } };
    return `<h1 class="page-title">محاسبه‌گر آنلاین حباب سکه</h1>
      <p class="page-sub">محاسبهٔ خودکار ارزش ذاتی، حباب تومانی و درصد حباب سکه‌ها با قیمت لحظه‌ای ${R.jdate()}</p>
      <div class="card conv calc-box" id="coinBubbleCalc">
        <div class="calc-grid">
          <div><label for="cbType">نوع سکه</label>
            <select class="input" id="cbType">${COINS_META.map(([k, name, w]) => `<option value="${k}" data-w="${w}" data-p="${ir[k]?.p ? Math.round(R.toman(ir[k].p)) : 0}">${name} (${fa(w, 2)} گرم طلای خالص)</option>`).join('')}</select></div>
          <div><label for="cbMethod">مبنای محاسبهٔ ارزش ذاتی</label>
            <select class="input" id="cbMethod"><option value="gold18">قیمت طلای ۱۸ عیار بازار</option><option value="ons">انس جهانی طلا × دلار آزاد</option></select></div>
          <div><label for="cbMarket">قیمت بازار سکه (تومان)</label><input class="input ltr" id="cbMarket" inputmode="decimal" value="${Math.round(sekeeP)}"></div>
          <div id="cbG18Wrap"><label for="cbGold18">قیمت هر گرم طلای ۱۸ عیار (تومان)</label><input class="input ltr" id="cbGold18" inputmode="decimal" value="${Math.round(g18)}"></div>
          <div id="cbOnsWrap" style="display:none"><label for="cbOns">انس جهانی طلا (دلار)</label><input class="input ltr" id="cbOns" inputmode="decimal" value="${onsV}"></div>
          <div id="cbUsdWrap" style="display:none"><label for="cbUsd">دلار آزاد (تومان)</label><input class="input ltr" id="cbUsd" inputmode="decimal" value="${Math.round(usdT)}"></div>
        </div>
        <div class="calc-summary" id="cbResult">
          <div><span class="muted">ارزش ذاتی سکه</span><b class="ltr" id="cbIntrinsic">—</b></div>
          <div><span class="muted">حباب به تومان</span><b class="ltr" id="cbBubble">—</b></div>
          <div><span class="muted">درصد حباب</span><b class="ltr" id="cbBubblePct">—</b></div>
        </div>
        <p class="disclaimer center" id="cbNote">عددها به‌صورت پیش‌فرض با نرخ لحظه‌ای بازار آزاد تهران پر شده‌اند و می‌توانید هر مقدار را دلخواه تغییر دهید.</p>
      </div>
      <section><div class="sec-head"><h2>جدول حباب لحظه‌ای همهٔ سکه‌ها</h2><a class="more" href="/market">قیمت طلا و سکه ←</a></div>
        ${R.table('<tr><th>نوع سکه</th><th>طلای خالص</th><th>قیمت بازار (تومان)</th><th>ارزش ذاتی (تومان)</th><th>حباب (تومان)</th><th>درصد حباب</th></tr>', rows)}</section>
      <section class="card pad prose"><h2>فرمول محاسبهٔ حباب سکه</h2>
        <p>ارزش ذاتی سکه از ضرب وزن طلای خالص داخل آن در قیمت هر گرم طلای ۲۴ عیار محاسبه می‌شود. اختلاف قیمت بازار با ارزش ذاتی همان <b>حباب سکه</b> است. برای آموزش کامل و مثال عددی، مقالهٔ <a href="/learn/coin-bubble">حباب سکه چیست؟</a> را بخوانید و اگر قصد مقایسه با طلای زینتی دارید، به <a href="/calculator/gold-price">ماشین‌حساب خرید طلا</a> سر بزنید.</p>
      </section>
      <script type="application/ld+json">${JSON.stringify(appLd).split('<').join('\\u' + '003c')}</script>`;
  }
};

PAGES.calcGoldPrice = {
  meta: (D) => {
    const g18 = D.prices?.iran?.gold18?.p ? R.toman(D.prices.iran.gold18.p) : null;
    return {
      title: `ماشین‌حساب خرید طلا ۱۸ عیار (اجرت، سود و مالیات) | ${SITE.name}`,
      desc: `محاسبه آنلاین قیمت نهایی خرید طلا با احتساب ${g18 ? `نرخ روز طلای ۱۸ عیار (${fa(Math.round(g18))} تومان)، ` : ''}اجرت ساخت (درصدی یا تومانی)، سود طلافروش و مالیات بر ارزش افزوده.`,
      path: '/calculator/gold-price',
      kw: 'ماشین حساب طلا، محاسبه قیمت طلا، محاسبه اجرت طلا، محاسبه سود و مالیات طلا، فرمول قیمت طلا طلافروشی',
      crumbs: [['خانه', '/'], ['محاسبه‌گرها', '/calculator'], ['ماشین‌حساب خرید طلا', '/calculator/gold-price']],
      faq: [
        ['مالیات بر ارزش افزوده طلا روی کل قیمت حساب می‌شود؟', 'خیر؛ طبق قانون مالیات بر ارزش افزوده، اصل طلا معاف است و مالیات تنها روی مجموع اجرت ساخت و سود فروشنده محاسبه می‌شود.'],
        ['سود استاندارد طلافروش چند درصد است؟', 'حداکثر سود قانونی فروشنده معمولاً ۷ درصد روی مجموع قیمت خام طلا و اجرت ساخت است.'],
        ['فرمول محاسبه قیمت نهایی طلای نو چیست؟', 'قیمت خام طلا (وزن × نرخ گرم ۱۸ عیار) + اجرت ساخت + سود فروشنده + مالیات بر ارزش افزوده (معمولاً ۱۰ درصد روی اجرت و سود).']
      ]
    };
  },
  sec: () => ({}),
  tpl(b, D) {
    const g18 = D.prices?.iran?.gold18?.p ? Math.round(R.toman(D.prices.iran.gold18.p)) : 0;
    const appLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'ماشین‌حساب قیمت خرید طلا', applicationCategory: 'FinanceApplication', operatingSystem: 'Web', url: SITE.url + '/calculator/gold-price', inLanguage: 'fa-IR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'IRR' } };
    return `<h1 class="page-title">ماشین‌حساب آنلاین خرید طلا (اجرت، سود و مالیات)</h1>
      <p class="page-sub">محاسبهٔ شفاف فاکتور خرید طلای ۱۸ عیار با قیمت لحظه‌ای ${R.jdate()}</p>
      <div class="card conv calc-box" id="goldPriceCalc">
        <div class="calc-grid">
          <div><label for="gpRate">قیمت هر گرم طلای ۱۸ عیار (تومان)</label><input class="input ltr" id="gpRate" inputmode="decimal" value="${g18}"></div>
          <div><label for="gpWeight">وزن طلا (گرم)</label><input class="input ltr" id="gpWeight" inputmode="decimal" value="5"></div>
          <div><label for="gpFeeType">نوع اجرت ساخت</label>
            <select class="input" id="gpFeeType"><option value="pct">درصدی (٪)</option><option value="toman">تومانی به ازای هر گرم</option></select></div>
          <div><label for="gpFee">مقدار اجرت ساخت</label><input class="input ltr" id="gpFee" inputmode="decimal" value="12"></div>
          <div><label for="gpProfit">سود فروشنده (٪)</label><input class="input ltr" id="gpProfit" inputmode="decimal" value="7"></div>
          <div><label for="gpTax">مالیات بر ارزش افزوده اجرت و سود (٪)</label><input class="input ltr" id="gpTax" inputmode="decimal" value="10"></div>
        </div>
        <div class="res" id="gpTotal">—</div>
        <div class="calc-breakdown" id="gpBreak">
          <div><span>قیمت خام طلا</span><b class="ltr" id="gpRaw">—</b></div>
          <div><span>اجرت ساخت</span><b class="ltr" id="gpFeeVal">—</b></div>
          <div><span>سود فروشنده</span><b class="ltr" id="gpProfitVal">—</b></div>
          <div><span>مالیات (روی اجرت + سود)</span><b class="ltr" id="gpTaxVal">—</b></div>
        </div>
        <p class="disclaimer center">برای طلای دست‌دوم یا آب‌شده معمولاً اجرت ساخت صفر است. این محاسبه جهت برآورد است و فاکتور رسمی طلافروشی ملاک معامله است.</p>
      </div>
      <section class="card pad prose"><h2>راهنمای محاسبهٔ فاکتور طلا</h2>
        <p>قیمت هر گرم <a href="/price/gold-18k">طلای ۱۸ عیار</a> روی تابلو فقط ارزش طلای خام است. هنگام خرید زیورآلات نو، فروشنده ابتدا اجرت ساخت را اضافه می‌کند، سپس سود قانونی (معمولاً ۷ درصد) را روی جمع طلا و اجرت حساب می‌کند و در پایان مالیات بر ارزش افزوده را فقط روی مجموع اجرت و سود می‌افزاید. توضیح گام‌به‌گام با مثال واقعی را در مقالهٔ <a href="/learn/gold-price-formula">فرمول محاسبه قیمت طلا</a> بخوانید.</p>
        <div class="chips" style="margin-top:12px"><a class="chip-link" href="/price/gold-18k">قیمت طلای ۱۸ عیار</a><a class="chip-link" href="/price/mesghal">قیمت مثقال طلا</a><a class="chip-link" href="/calculator/coin-bubble">محاسبه‌گر حباب سکه</a><a class="chip-link" href="/learn/melted-gold-vs-coin">طلای آب‌شده بهتر است یا سکه؟</a></div>
      </section>
      <script type="application/ld+json">${JSON.stringify(appLd).split('<').join('\\u' + '003c')}</script>`;
  }
};
