// قالب‌ساز مشترک: هم سرور (SEO) و هم مرورگر (به‌روزرسانی زنده) از این فایل استفاده می‌کنند
export const SITE = { name: 'نبض بازار', tagline: 'قیمت لحظه‌ای طلا، دلار و کریپتو', domain: 'abzarehoosh.ir', url: 'https://abzarehoosh.ir', alt: ['ابزارهوش', 'Abzarehoosh', 'Nabz-e Bazar'] };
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
const COINS_L = ['emami-vs-bahar-azadi', 'coin-bubble'];
export const LEARN = { bitcoin: ['what-is-bitcoin'], tether: ['what-is-tether', 'tether-toman-price'], usdt: ['tether-toman-price', 'what-is-tether'], usd: ['free-nima-exchange-dollar'], sekee: COINS_L, sekeb: COINS_L, nim: COINS_L, rob: COINS_L, gerami: COINS_L, gold18: ['gold-18k-vs-24k'], gold24: ['gold-18k-vs-24k'], mesghal: ['gold-18k-vs-24k'], ons: ['gold-ounce'] };
export const LEARN_T = { 'what-is-bitcoin': 'بیت‌کوین چیست؟', 'what-is-tether': 'تتر چیست و چرا قیمتش با دلار تغییر می‌کند؟', 'emami-vs-bahar-azadi': 'فرق سکه امامی و بهار آزادی', 'gold-18k-vs-24k': 'فرق طلای ۱۸ و ۲۴ عیار و مثقال', 'gold-ounce': 'انس طلا چیست؟', 'coin-bubble': 'حباب سکه چیست و چطور حساب می‌شود؟', 'free-nima-exchange-dollar': 'فرق دلار آزاد، دلار نیما و دلار مبادله‌ای', 'tether-toman-price': 'قیمت تتر به تومان چطور تعیین می‌شود؟', 'ai-prompts-market-analysis': 'پرامپت‌های آماده هوش مصنوعی برای تحلیل بازار', 'gold-price-formula': 'فرمول محاسبه قیمت طلا در طلافروشی (اجرت، سود و مالیات)', 'usdt-vs-dollar-arbitrage': 'اختلاف قیمت تتر با دلار آزاد یعنی چه و چطور محاسبه می‌شود؟', 'melted-gold-vs-coin': 'طلای آب‌شده بهتر است یا سکه؟ مقایسه کامل ریسک و حباب' };
const learnLink = (k) => LEARN[k] ? `<p>📘 بیشتر بخوانید: ${LEARN[k].map((a) => `<a href="/learn/${a}">${LEARN_T[a]}</a>`).join('، ')}</p>` : '';
const plain = (t) => String(t).split(String.fromCharCode(8204)).join(' ');
// توضیح متا بین ۱۲۰ تا ۱۶۰ نویسه: تکه‌های اختیاری تا وقتی جا هست اضافه می‌شوند
const fit = (base, ...more) => { let s = base; for (const x of more) { const y = Array.isArray(x) ? x.find((z) => (s + z).length <= 160) : x; if (y && (s + y).length <= 160) s += y; } return s; };

// ---------- متن معرفی صفحه‌ها (دیده می‌شود؛ فقط سمت سرور) ----------
const INTRO = {
  home: `نبض بازار قیمت لحظه‌ای <a href="/price/dollar">دلار</a>، <a href="/price/tether-toman">تتر</a>، <a href="/price/gold-18k">طلای ۱۸ عیار</a>، <a href="/price/emami-coin">سکه امامی</a> و ارزهای دیجیتال را یک‌جا نشان می‌دهد تا برای دیدن هر نرخ لازم نباشد سراغ سایت جداگانه‌ای بروید. نرخ‌های بازار آزاد تهران هر دقیقه از منابع معتبر خوانده می‌شوند و قیمت بیت‌کوین و صد ارز دیجیتال برتر هم به دلار و هم به تومان آمده است. در ادامهٔ صفحه خلاصهٔ بازار امروز، تازه‌ترین تیترهای اقتصادی، بیشترین رشد و افت کریپتو و شاخص ترس و طمع را می‌بینید. برای حساب‌وکتاب سریع از <a href="/converter">مبدل ارز</a> استفاده کنید و روند روزهای گذشته را در <a href="/report">گزارش روزانهٔ بازار</a> دنبال کنید.`,
  market: `در این صفحه قیمت لحظه‌ای طلا، سکه و ارز در بازار آزاد تهران را به تومان می‌بینید: از <a href="/price/gold-18k">هر گرم طلای ۱۸ عیار</a> و <a href="/price/mesghal">مثقال طلا</a> تا <a href="/price/emami-coin">سکه امامی</a>، بهار آزادی، نیم و ربع سکه و نرخ <a href="/price/dollar">دلار</a>، یورو، درهم و لیر. کنار هر نرخ، تغییر نسبت به روز قبل و کمترین و بیشترین قیمت امروز آمده است. چون قیمت طلای داخلی از <a href="/price/gold-ounce">انس جهانی</a> و نرخ دلار اثر می‌گیرد، جدول بازارهای جهانی هم کنار آن قرار گرفته است. قیمت‌ها بدون اجرت و سود فروشنده‌اند و جنبهٔ اطلاع‌رسانی دارند؛ روند روزهای قبل را در <a href="/report">گزارش روزانهٔ بازار</a> ببینید.`,
  crypto: `جدول زیر قیمت لحظه‌ای صد ارز دیجیتال برتر را بر اساس ارزش بازار نشان می‌دهد؛ از <a href="/coin/bitcoin">بیت‌کوین</a> و <a href="/coin/ethereum">اتریوم</a> تا <a href="/coin/tether">تتر</a> و آلت‌کوین‌های کوچک‌تر. قیمت‌ها به دلار هستند و با دکمهٔ «تومان» بر اساس نرخ لحظه‌ای تتر به تومان تبدیل می‌شوند. ستون‌های تغییر یک‌ساعته، روزانه و هفتگی کمک می‌کنند جهت حرکت هر ارز را سریع ببینید. با زدن روی نام هر ارز، صفحهٔ اختصاصی آن با نمودار هفت‌روزه، سقف تاریخی و اخبار مرتبط باز می‌شود. برای تبدیل مقدار دلخواه از <a href="/converter">مبدل ارز دیجیتال</a> کمک بگیرید.`,
  converter: `با این مبدل می‌توانید هر مقدار از بیت‌کوین، اتریوم، تتر و صد ارز دیجیتال دیگر را به تومان، دلار یا به یکدیگر تبدیل کنید. محاسبه با قیمت جهانی لحظه‌ای هر ارز انجام می‌شود و برای رسیدن به تومان، نرخ روز تتر در بازار ایران به‌کار می‌رود؛ به همین دلیل نتیجه به قیمت صرافی‌های داخلی نزدیک است. کافی است مقدار را وارد کنید و ارز مبدأ و مقصد را انتخاب کنید تا نتیجه بی‌درنگ نمایش داده شود. پرجستجوترین تبدیل‌ها صفحهٔ جداگانه دارند: <a href="/converter/usdt-to-toman">تبدیل تتر به تومان</a>، <a href="/converter/btc-to-toman">تبدیل بیت‌کوین به تومان</a> و <a href="/converter/usd-to-toman">تبدیل دلار به تومان</a>.`
};
// معرفی هر قیمت = یک جملهٔ اختصاصی + یک بند گروهی
const ABOUT = {
  usd: 'دلار آمریکا مهم‌ترین ارز خارجی در اقتصاد ایران است و نرخ آن روی قیمت طلا، سکه، خودرو و بسیاری از کالاها اثر مستقیم دارد.',
  usdt: 'تتر (USDT) استیبل‌کوینی هم‌ارزش دلار است و قیمت تومانی آن در صرافی‌های ارز دیجیتال ایران تقریباً هم‌پای دلار آزاد تغییر می‌کند.',
  eur: 'یورو پول رایج بیشتر کشورهای اتحادیهٔ اروپاست و بعد از دلار پرمعامله‌ترین ارز در بازار آزاد ایران به شمار می‌رود.',
  gbp: 'پوند انگلیس از قدیمی‌ترین و گران‌ترین ارزهای جهان است و بیشتر برای تحصیل، سفر و نقل‌وانتقال پول به بریتانیا خرید و فروش می‌شود.',
  aed: 'درهم امارات به دلیل حجم بالای تجارت ایران با دبی اهمیت زیادی دارد و ارزش آن با نسبتی ثابت به دلار آمریکا گره خورده است.',
  try: 'لیر ترکیه برای مسافران و تاجرانی که با ترکیه کار می‌کنند مهم است و ارزش آن در سال‌های اخیر نوسان زیادی داشته است.',
  cny: 'یوان چین ارز بزرگ‌ترین شریک تجاری ایران است و در واردات کالا و پرداخت‌های تجاری نقش پررنگی دارد.',
  iqd: 'دینار عراق بیشتر برای زائران، مسافران و تجارت مرزی با عراق کاربرد دارد و نرخ هر واحد آن در مقایسه با تومان پایین است.',
  gold18: 'طلای ۱۸ عیار رایج‌ترین طلای زینتی در ایران است؛ یعنی از هر هزار قسمت آن ۷۵۰ قسمت طلای خالص است.',
  gold24: 'طلای ۲۴ عیار تقریباً طلای خالص است و بیشتر به شکل شمش و طلای سرمایه‌ای معامله می‌شود تا زیورآلات.',
  mesghal: 'مثقال واحد سنتی معاملهٔ طلای آب‌شده است و هر مثقال حدود ۴٫۶ گرم وزن دارد؛ قیمت آن مرجع اصلی بازار عمدهٔ طلاست.',
  ons: 'انس یا اونس طلا قیمت جهانی هر ۳۱٫۱ گرم طلای خالص به دلار است و پایهٔ محاسبهٔ قیمت طلا در همهٔ کشورها به شمار می‌رود.',
  sekee: 'سکه امامی یا سکه تمام طرح جدید پرمعامله‌ترین سکهٔ طلای بانک مرکزی است و حدود ۸٫۱۳ گرم طلای ۲۱٫۶ عیار دارد.',
  sekeb: 'سکه بهار آزادی یا طرح قدیم هم‌وزن و هم‌عیار سکه امامی است، اما به دلیل تفاوت طرح معمولاً کمی ارزان‌تر از آن معامله می‌شود.',
  nim: 'نیم سکه نصف وزن سکه تمام، یعنی حدود ۴٫۰۶ گرم طلای ۲۱٫۶ عیار دارد و برای پس‌انداز با سرمایهٔ کمتر محبوب است.',
  rob: 'ربع سکه حدود ۲٫۰۳ گرم طلای ۲۱٫۶ عیار دارد و به دلیل قیمت پایین‌تر، برای هدیه و پس‌انداز خرد طرفداران زیادی دارد.',
  gerami: 'سکه گرمی یا یک‌گرمی سبک‌ترین سکهٔ طلای بازار است و بیشتر به‌عنوان هدیه خرید و فروش می‌شود.',
  silver: 'نقره ارزان‌ترین فلز گران‌بهای پرطرفدار است و هم در جواهرسازی و هم در صنعت کاربرد گسترده دارد.',
  silverOns: 'انس نقره قیمت جهانی هر ۳۱٫۱ گرم نقرهٔ خالص به دلار است و معمولاً هم‌جهت با طلا اما با نوسان بیشتر حرکت می‌کند.',
  brent: 'نفت برنت شاخص اصلی قیمت نفت خام در بازارهای جهانی است و روی درآمد ارزی کشورهای صادرکنندهٔ نفت، از جمله ایران، اثر مستقیم دارد.',
  bourse: 'شاخص کل بورس تهران میانگین وزنی قیمت سهام شرکت‌های پذیرفته‌شده است و تصویری کلی از وضعیت بازار سهام ایران می‌دهد.'
};
const GROUP = { usd: 'fx', eur: 'fx', gbp: 'fx', aed: 'fx', try: 'fx', cny: 'fx', iqd: 'fx', usdt: 'usdt', gold18: 'gold', gold24: 'gold', mesghal: 'gold', sekee: 'coin', sekeb: 'coin', nim: 'coin', rob: 'coin', gerami: 'coin', ons: 'world', silverOns: 'world', brent: 'world', silver: 'silver', bourse: 'bourse' };
const GROUP_TXT = {
  fx: 'عددی که در این صفحه می‌بینید نرخ بازار آزاد تهران به تومان است و با نرخ‌های رسمی بانکی و مرکز مبادله تفاوت دارد. قیمت هر دقیقه از منابع معتبر خوانده می‌شود و کمترین و بیشترین نرخ امروز، مقدار تغییر نسبت به روز قبل و اخبار مرتبط هم کنار آن آمده است.',
  usdt: 'نرخ این صفحه قیمت تتر در بازار ارز دیجیتال ایران است و هر دقیقه به‌روز می‌شود. چون بیشتر رمزارزها در ایران با تتر قیمت‌گذاری می‌شوند، همین عدد مبنای محاسبهٔ قیمت تومانی بیت‌کوین و دیگر ارزهای دیجیتال در سایت هم هست. تغییر روزانه و کمترین و بیشترین نرخ امروز را کنار آن می‌بینید.',
  gold: 'قیمت طلا در ایران بیشتر از دو عامل اثر می‌گیرد: انس جهانی طلا و نرخ دلار در بازار آزاد. قیمت‌های این صفحه نرخ خام بازار است و اجرت ساخت، سود فروشنده و مالیات را شامل نمی‌شود؛ پس قیمت نهایی در طلافروشی کمی بالاتر خواهد بود. نرخ هر دقیقه به‌روز می‌شود.',
  coin: 'قیمت سکه علاوه بر ارزش طلای داخل آن به عرضه و تقاضای بازار هم بستگی دارد و فاصلهٔ این دو را حباب سکه می‌نامند. نرخ این صفحه قیمت بازار آزاد تهران است که هر دقیقه به‌روز می‌شود و تغییر روزانه و کمترین و بیشترین قیمت امروز هم کنار آن آمده است.',
  world: 'این نرخ در بازارهای جهانی و به دلار تعیین می‌شود و در ساعات کاری بازارهای بین‌المللی پیوسته تغییر می‌کند. قیمت‌های جهانی روی نرخ داخلی طلا، نقره و ارز اثر می‌گذارند؛ برای همین دنبال کردن آن‌ها برای فعالان بازار ایران هم مفید است.',
  silver: 'قیمت نقره در ایران از انس جهانی نقره و نرخ دلار اثر می‌گیرد. نرخ این صفحه قیمت هر گرم نقره در بازار آزاد به تومان است که بدون اجرت ساخت و سود فروشنده محاسبه شده و هر دقیقه به‌روز می‌شود؛ تغییر روزانه و کمترین و بیشترین قیمت امروز هم کنار آن آمده است.',
  bourse: 'عدد این صفحه آخرین مقدار شاخص کل در جلسهٔ معاملاتی بورس تهران است و تغییر آن نسبت به روز قبل نشان می‌دهد بازار سهام در مجموع رشد کرده یا افت داشته است. شاخص فقط در روزهای کاری و ساعت معاملات تغییر می‌کند.'
};
const introHtml = (html) => `<section class="card pad prose intro"><p>${html}</p></section>`;
// پیوندهای داخلی مرتبط هر قیمت
const REL = {
  fx: ['usd', 'usdt', 'eur', 'aed'], usdt: ['usd', 'eur', 'aed'], gold: ['gold18', 'gold24', 'mesghal', 'ons', 'sekee'], coin: ['sekee', 'sekeb', 'nim', 'rob', 'gerami', 'gold18'],
  world: ['ons', 'silverOns', 'brent', 'gold18'], silver: ['silverOns', 'gold18', 'ons'], bourse: ['usd', 'gold18', 'sekee']
};
const REL_X = {
  usd: [['/converter/usd-to-toman', 'تبدیل دلار به تومان'], ['/coin/bitcoin', 'قیمت بیت‌کوین']],
  usdt: [['/converter/usdt-to-toman', 'تبدیل تتر به تومان'], ['/coin/tether', 'قیمت تتر به دلار'], ['/converter/btc-to-toman', 'تبدیل بیت‌کوین به تومان']],
  eur: [['/converter/eur-to-toman', 'تبدیل یورو به تومان']],
  aed: [['/converter/aed-to-toman', 'تبدیل درهم به تومان']],
  gold18: [['/calculator/gold-price', 'ماشین‌حساب خرید طلا'], ['/calculator/coin-bubble', 'محاسبه‌گر حباب سکه']],
  gold24: [['/calculator/gold-price', 'ماشین‌حساب خرید طلا']],
  mesghal: [['/calculator/gold-price', 'ماشین‌حساب خرید طلا']],
  sekee: [['/calculator/coin-bubble', 'محاسبه‌گر آنلاین حباب سکه']],
  sekeb: [['/calculator/coin-bubble', 'محاسبه‌گر آنلاین حباب سکه']],
  nim: [['/calculator/coin-bubble', 'محاسبه‌گر آنلاین حباب سکه']],
  rob: [['/calculator/coin-bubble', 'محاسبه‌گر آنلاین حباب سکه']],
  gerami: [['/calculator/coin-bubble', 'محاسبه‌گر آنلاین حباب سکه']],
  ons: [['/coin/bitcoin', 'قیمت بیت‌کوین'], ['/calculator/gold-price', 'ماشین‌حساب خرید طلا']]
};

// ---------- پرسش‌های متداول (هم در صفحه دیده می‌شود و هم در FAQPage) ----------
const faqLive = (D, k, pre) => { const x = D.prices?.iran?.[k]; return x ? `${pre} امروز ${jdate()} حدود ${val(k, x.p)} ${unitName(k)} است${x.dp ? ` و نسبت به روز قبل ${fa(Math.abs(x.dp), 2)} درصد ${dir(x.dp)} داشته است` : ''}. این نرخ هر دقیقه در همین صفحه به‌روز می‌شود.` : `${pre} هر دقیقه در همین صفحه به‌روز می‌شود.`; };
export const FAQ = {
  home: (D) => [
    ['قیمت دلار امروز چند است؟', faqLive(D, 'usd', 'قیمت دلار آزاد در بازار تهران')],
    [`قیمت‌های ${SITE.name} هر چند وقت یک‌بار به‌روز می‌شوند؟`, 'قیمت طلا، سکه و ارز هر دقیقه از TGJU و قیمت ارزهای دیجیتال هر دقیقه از CoinGecko و نوبیتکس خوانده می‌شود. اخبار هم هر چند دقیقه از رسانه‌های اقتصادی جمع‌آوری می‌شوند و صفحه بدون نیاز به رفرش به‌روز می‌ماند.'],
    ['قیمت تومانی ارزهای دیجیتال چطور محاسبه می‌شود؟', 'قیمت جهانی هر ارز دیجیتال به دلار در نرخ لحظه‌ای تتر در بازار ایران ضرب می‌شود. برای همین قیمت تومانی بیت‌کوین و دیگر ارزها هم با نوسان جهانی آن‌ها تغییر می‌کند و هم با بالا و پایین رفتن نرخ تتر.'],
    ['آیا می‌توان با این قیمت‌ها خرید و فروش کرد؟', 'قیمت‌ها جنبهٔ اطلاع‌رسانی دارند و نرخ معامله در صرافی، طلافروشی یا بانک ممکن است به دلیل کارمزد، اجرت ساخت، سود فروشنده و مالیات کمی متفاوت باشد. پیش از معامله قیمت نهایی را از فروشنده بپرسید.']
  ],
  usd: (D) => [
    ['قیمت دلار امروز چند است؟', faqLive(D, 'usd', 'قیمت دلار آمریکا در بازار آزاد تهران')],
    ['فرق دلار آزاد با دلار نیما و مبادله‌ای چیست؟', 'دلار آزاد نرخی است که مردم و صرافی‌ها با آن دلار نقدی خرید و فروش می‌کنند. دلار نیما و مبادله‌ای نرخ‌های رسمی‌اند که فقط برای واردات کالا و معاملات تجاری تعیین می‌شوند و معمولاً از دلار آزاد ارزان‌ترند.'],
    ['چرا قیمت تتر با قیمت دلار آزاد کمی فرق دارد؟', 'تتر در صرافی‌های ارز دیجیتال و دلار نقدی در صرافی‌های سنتی معامله می‌شود. عرضه و تقاضای این دو بازار جداست و هزینهٔ جابه‌جایی پول هم متفاوت است، برای همین معمولاً چندصد تا چند هزار تومان با هم فاصله دارند.'],
    ['قیمت دلار در این صفحه از کجا می‌آید؟', 'نرخ دلار هر دقیقه از TGJU که قیمت بازار آزاد تهران را منتشر می‌کند خوانده می‌شود. کمترین و بیشترین نرخ امروز و تغییر نسبت به روز قبل هم از همین منبع است.']
  ],
  gold18: (D) => [
    ['قیمت هر گرم طلای ۱۸ عیار امروز چند است؟', faqLive(D, 'gold18', 'قیمت هر گرم طلای ۱۸ عیار در بازار تهران')],
    ['قیمت طلای ۱۸ عیار چطور محاسبه می‌شود؟', 'قیمت تقریبی هر گرم طلای ۱۸ عیار از حاصل‌ضرب انس جهانی طلا در نرخ دلار، تقسیم بر عدد ۴۱٫۴۷ به دست می‌آید. این عدد از تقسیم وزن یک انس (۳۱٫۱ گرم) بر عیار ۰٫۷۵ می‌آید و قیمت بازار ممکن است کمی با آن فاصله داشته باشد.'],
    ['چرا قیمت طلا در طلافروشی بیشتر از این عدد است؟', 'این صفحه قیمت خام هر گرم طلا را نشان می‌دهد. در طلافروشی اجرت ساخت، سود فروشنده و مالیات بر ارزش افزودهٔ اجرت و سود هم به آن اضافه می‌شود و قیمت نهایی را بالاتر می‌برد.'],
    ['فرق طلای ۱۸ عیار و ۲۴ عیار چیست؟', 'در طلای ۱۸ عیار ۷۵۰ قسمت از هر هزار قسمت طلای خالص است و بقیه فلزهایی مثل مس و نقره‌اند که آن را محکم‌تر می‌کنند. طلای ۲۴ عیار تقریباً خالص است و بیشتر به شکل شمش معامله می‌شود.']
  ],
  sekee: (D) => [
    ['قیمت سکه امامی امروز چند است؟', faqLive(D, 'sekee', 'قیمت سکه امامی (تمام طرح جدید) در بازار تهران')],
    ['سکه امامی چند گرم طلا دارد؟', 'وزن هر سکه امامی حدود ۸٫۱۳ گرم با عیار ۹۰۰ (معادل ۲۱٫۶ عیار) است؛ یعنی حدود ۷٫۳۲ گرم طلای خالص در آن وجود دارد. نیم سکه و ربع سکه به‌ترتیب نصف و یک‌چهارم این وزن را دارند.'],
    ['حباب سکه چیست؟', 'حباب سکه فاصلهٔ قیمت بازار سکه با ارزش طلای داخل آن است. ارزش ذاتی از وزن طلای خالص سکه و قیمت روز طلا حساب می‌شود و هرچه حباب بیشتر باشد، ریسک خرید سکه بالاتر است.'],
    ['فرق سکه امامی و بهار آزادی چیست؟', 'هر دو سکه وزن و عیار یکسانی دارند و تفاوتشان فقط در طرح است: سکه امامی طرح جدید با تصویر امام خمینی و بهار آزادی طرح قدیم است. سکه امامی معمولاً کمی گران‌تر معامله می‌شود.']
  ]
};
const faqHtml = (list) => list?.length ? `<section class="card pad prose faq"><h2>پرسش‌های متداول</h2>${list.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>` : '';

// صفحه‌های مبدل پرجستجو: [ارز مبدأ در مبدل، نام، نماد، کلید قیمت در ایران]
export const CONV = {
  'usdt-to-toman': { from: 'tether', n: 'تتر', sym: 'USDT', amounts: [1, 10, 50, 100, 500, 1000, 5000, 10000], page: '/price/tether-toman', intro: 'تتر (USDT) استیبل‌کوینی است که ارزشش تقریباً برابر یک دلار آمریکا نگه داشته می‌شود؛ به همین دلیل قیمت تومانی آن تقریباً هم‌پای نرخ دلار در بازار آزاد حرکت می‌کند. در این صفحه هر مقدار تتر را با نرخ لحظه‌ای بازار ایران به تومان تبدیل می‌کنید و جدول مقادیر رایج، از یک تا ده هزار تتر، هم آماده است. اختلاف اندک قیمت میان صرافی‌ها طبیعی است و به عرضه و تقاضا و کارمزد هر صرافی برمی‌گردد. روند روزانه را در صفحهٔ <a href="/price/tether-toman">قیمت تتر امروز</a> و سازوکار قیمت‌گذاری را در مقالهٔ <a href="/learn/tether-toman-price">قیمت تتر چطور تعیین می‌شود</a> ببینید.' },
  'btc-to-toman': { from: 'bitcoin', n: 'بیت‌کوین', sym: 'BTC', amounts: [0.0001, 0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1], page: '/coin/bitcoin', intro: 'قیمت بیت‌کوین در بازار جهانی به دلار تعیین می‌شود و قیمت تومانی آن از ضرب همین عدد در نرخ لحظه‌ای تتر به دست می‌آید. پس تومانی بیت‌کوین هم با نوسان جهانی آن تغییر می‌کند و هم با بالا و پایین رفتن دلار در ایران. با این مبدل هر مقدار بیت‌کوین، حتی کسرهای کوچکی مثل یک‌هزارم واحد، را به تومان حساب کنید؛ جدول زیر هم مقدارهای پرکاربرد را نشان می‌دهد. نمودار هفت‌روزه و اخبار را در صفحهٔ <a href="/coin/bitcoin">قیمت بیت‌کوین</a> و مبانی آن را در مقالهٔ <a href="/learn/what-is-bitcoin">بیت‌کوین چیست</a> ببینید.' },
  'xrp-to-toman': { from: 'ripple', n: 'ریپل', sym: 'XRP', amounts: [1, 10, 50, 100, 500, 1000, 5000, 10000], page: '/coin/ripple', intro: 'ریپل (XRP) ارز دیجیتالی است که برای انتقال سریع و کم‌هزینهٔ پول میان بانک‌ها و مؤسسه‌های مالی طراحی شده و قیمت جهانی آن به دلار تعیین می‌شود. قیمت تومانی آن از ضرب همین عدد در نرخ لحظه‌ای تتر در بازار ایران به دست می‌آید. در این صفحه هر تعداد ریپل را به تومان تبدیل می‌کنید و جدول مقادیر رایج، از یک تا ده هزار ریپل، آماده است. نمودار و جزئیات را در صفحهٔ <a href="/coin/ripple">قیمت ریپل</a> ببینید و برای ارزهای دیگر از <a href="/converter">مبدل ارز دیجیتال</a> استفاده کنید.' },
  'trx-to-toman': { from: 'tron', n: 'ترون', sym: 'TRX', amounts: [1, 10, 100, 500, 1000, 5000, 10000, 100000], page: '/coin/tron', intro: 'ترون (TRX) ارز دیجیتال شبکهٔ بلاکچینی ترون است؛ شبکه‌ای که بخش بزرگی از انتقال تتر (USDT) در آن انجام می‌شود و به همین دلیل کارمزد پایین و کاربرد زیادی دارد. قیمت جهانی ترون به دلار تعیین می‌شود و قیمت تومانی آن از ضرب همین عدد در نرخ لحظه‌ای تتر در بازار ایران به دست می‌آید. در این صفحه هر تعداد ترون را به تومان تبدیل می‌کنید و جدول مقادیر رایج، از یک تا صد هزار ترون، آماده است. نمودار و جزئیات را در صفحهٔ <a href="/coin/tron">قیمت ترون</a> ببینید و برای ارزهای دیگر از <a href="/converter">مبدل ارز دیجیتال</a> استفاده کنید.' },
  'zec-to-toman': { from: 'zcash', n: 'زی‌کش', sym: 'ZEC', amounts: [0.1, 0.5, 1, 5, 10, 50, 100, 1000], page: '/coin/zcash', intro: 'زی‌کش (ZEC) ارز دیجیتالی متمرکز بر حریم خصوصی است که امکان تراکنش‌های محافظت‌شده را فراهم می‌کند. قیمت جهانی زی‌کش به دلار اعلام می‌شود و قیمت تومانی آن از ضرب این عدد در نرخ لحظه‌ای تتر در بازار ایران به دست می‌آید. در این صفحه هر مقدار زی‌کش را به تومان تبدیل می‌کنید و جدول مقادیر رایج، از ۰٫۱ تا هزار زی‌کش، آماده است. نمودار و جزئیات را در صفحهٔ <a href="/coin/zcash">قیمت زی‌کش</a> ببینید و برای ارزهای دیگر از <a href="/converter">مبدل ارز دیجیتال</a> استفاده کنید.' },
  'xaut-to-toman': { from: 'tether-gold', n: 'تتر گلد', sym: 'XAUT', amounts: [0.01, 0.1, 0.5, 1, 2, 5, 10], page: '/coin/tether-gold', intro: 'تتر گلد (XAUT) توکنی دیجیتال است که هر واحد آن معادل یک اونس طلای فیزیکی است و قیمتش با قیمت جهانی انس طلا حرکت می‌کند. قیمت جهانی آن به دلار اعلام می‌شود و قیمت تومانی از ضرب این عدد در نرخ لحظه‌ای تتر در بازار ایران به دست می‌آید. در این صفحه هر مقدار تتر گلد را به تومان تبدیل می‌کنید و جدول مقادیر رایج آماده است. جزئیات و نمودار را در صفحهٔ <a href="/coin/tether-gold">قیمت تتر گلد</a> ببینید و برای ارزهای دیگر از <a href="/converter">مبدل ارز دیجیتال</a> استفاده کنید.' },
  'sol-to-toman': { from: 'solana', n: 'سولانا', sym: 'SOL', amounts: [0.1, 0.5, 1, 5, 10, 50, 100, 1000], page: '/coin/solana', intro: 'سولانا (SOL) ارز دیجیتال شبکهٔ بلاکچینی سولاناست؛ شبکه‌ای با سرعت تراکنش بالا و کارمزد کم که برای برنامه‌های غیرمتمرکز، توکن‌ها و NFT استفاده می‌شود. قیمت جهانی سولانا به دلار اعلام می‌شود و قیمت تومانی آن از ضرب این عدد در نرخ لحظه‌ای تتر در بازار ایران به دست می‌آید. در این صفحه هر مقدار سولانا را به تومان تبدیل می‌کنید و جدول مقادیر رایج، از ۰٫۱ تا هزار سولانا، آماده است. نمودار و جزئیات را در صفحهٔ <a href="/coin/solana">قیمت سولانا</a> ببینید و برای ارزهای دیگر از <a href="/converter">مبدل ارز دیجیتال</a> استفاده کنید.' },
  'eth-to-toman': { from: 'ethereum', n: 'اتریوم', sym: 'ETH', amounts: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5], page: '/coin/ethereum', intro: 'اتریوم (ETH) دومین ارز دیجیتال بزرگ جهان است و پایهٔ بیشتر برنامه‌های غیرمتمرکز و شبکهٔ انتقال بسیاری از توکن‌ها به شمار می‌رود. قیمت تومانی اتریوم از ضرب قیمت دلاری جهانی آن در نرخ لحظه‌ای تتر در بازار ایران محاسبه می‌شود. در این صفحه هر مقدار اتریوم را با قیمت روز به تومان تبدیل کنید و جدول مقادیر پرکاربرد را ببینید. جزئیات، سقف تاریخی و نمودار هفت‌روزه در صفحهٔ <a href="/coin/ethereum">قیمت اتریوم</a> در دسترس است.' },
  'doge-to-toman': { from: 'dogecoin', n: 'دوج‌کوین', sym: 'DOGE', amounts: [1, 10, 50, 100, 500, 1000, 5000, 10000], page: '/coin/dogecoin', intro: 'دوج‌کوین (DOGE) محبوب‌ترین میم‌کوین بازار ارزهای دیجیتال است که با نوسان‌های سریع و حجم معاملهٔ بالا شناخته می‌شود. قیمت تومانی دوج‌کوین از ضرب قیمت جهانی آن به دلار در نرخ لحظه‌ای تتر به دست می‌آید. با ماشین‌حساب زیر هر تعداد دوج‌کوین را بی‌درنگ به تومان تبدیل کنید و برای دیدن نمودار و تغییرات روزانه به صفحهٔ <a href="/coin/dogecoin">قیمت دوج‌کوین</a> سر بزنید.' },
  'eur-to-toman': { from: 'EUR', n: 'یورو', sym: 'EUR', asset: 'eur', amounts: [1, 10, 50, 100, 200, 500, 1000, 5000], page: '/price/euro', intro: 'یورو دومین ارز پرمعامله در بازار آزاد ایران پس از دلار است و برای سفر، تحصیل در اروپا و بازرگانی اهمیت زیادی دارد. ماشین‌حساب و جدول این صفحه بر اساس نرخ لحظه‌ای یورو در بازار آزاد تهران محاسبه می‌شوند و هر دقیقه به‌روز می‌مانند. برای دیدن کمترین و بیشترین نرخ امروز و اخبار مرتبط، به صفحهٔ <a href="/price/euro">قیمت یورو امروز</a> بروید.' },
  'aed-to-toman': { from: 'AED', n: 'درهم امارات', sym: 'AED', asset: 'aed', amounts: [1, 10, 50, 100, 500, 1000, 5000, 10000], page: '/price/dirham', intro: 'درهم امارات به دلیل تجارت گسترده میان ایران و دبی و هم‌بستگی ثابتش با دلار آمریکا، یکی از مهم‌ترین نرخ‌های بازار ارز است. در این صفحه هر مقدار درهم را با نرخ لحظه‌ای بازار آزاد تهران به تومان تبدیل می‌کنید و جدول مقادیر رایج را یک‌جا می‌بینید. روند روزانه را در صفحهٔ <a href="/price/dirham">قیمت درهم امروز</a> دنبال کنید.' },
  'usd-to-toman': { from: 'USD', n: 'دلار', sym: 'USD', asset: 'usd', amounts: [1, 10, 50, 100, 200, 500, 1000, 5000], page: '/price/dollar', intro: 'در این صفحه دلار آمریکا را به تومان تبدیل می‌کنید. ماشین‌حساب و جدول زیر هر دو بر اساس نرخ دلار آزاد در بازار تهران کار می‌کنند که هر دقیقه به‌روز می‌شود؛ پس عددی که می‌بینید به قیمت خرید و فروش دلار نقدی در صرافی‌ها نزدیک است. دلار نیما و مبادله‌ای نرخ‌های رسمی تجاری هستند و برای خرید شخصی کاربرد ندارند. توضیح کامل این تفاوت را در مقالهٔ <a href="/learn/free-nima-exchange-dollar">فرق دلار آزاد، نیما و مبادله‌ای</a> بخوانید و روند روزانه را در <a href="/price/dollar">قیمت دلار امروز</a> دنبال کنید.' }
};
const convRate = (D, cv) => { if (!cv) return null; if (cv.asset) return toman(D.prices?.iran?.[cv.asset]?.p); const c = (D.prices?.crypto || []).find((x) => x.id === cv.from), r = rateOf(D); return c && r ? c.price * r : null; };

// ---------- قالب‌بندی ----------
export const esc = (s = '') => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fa = (n, d = 0) => (n == null || isNaN(n) ? '—' : Number(n).toLocaleString('fa-IR', { maximumFractionDigits: d }));
export const usd = (n) => n == null ? '—' : '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: n >= 1000 ? 0 : n >= 1 ? 2 : n >= 0.01 ? 4 : 8 });
export const big = (n) => n == null ? '—' : n >= 1e12 ? '$' + (n / 1e12).toFixed(2) + 'T' : n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + 'M' : usd(n);
const pct = (n) => {
  if (n == null || isNaN(n)) return '<span class="muted">—</span>';
  const v = Number(n);
  if (Math.abs(v) < 0.005) return '<span class="chip flat">0.00%</span>';
  return `<span class="chip ${v > 0 ? 'up' : 'down'}">${v > 0 ? '▲' : '▼'} ${Math.abs(v).toFixed(2)}%</span>`;
};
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
  const fmt = (ch) => ch == null || isNaN(ch) ? '' : Math.abs(ch) < 0.005 ? '0.00%' : (ch > 0 ? '+' : '') + Number(ch).toFixed(2) + '%';
  const tcls = (ch) => ch == null || isNaN(ch) || Math.abs(ch) < 0.005 ? 'muted' : cls(ch);
  const html = items.map(([n, v, ch, h]) => `<a class="ticker-item" href="${h}"><b>${esc(n)}</b><span class="ltr">${v}</span><span class="${tcls(ch)} ltr">${fmt(ch)}</span></a>`).join('');
  return { ticker: html + `<span class="ticker-dup" aria-hidden="true">${html}</span>`, upd: p.updated ? 'به‌روزرسانی: ' + ago(p.updated) : 'در حال دریافت…' };
}

// ---------- صفحه‌ها ----------
// هر صفحه: meta (عنوان/توضیح/مسیر)، sec (بخش‌های زنده)، tpl (چیدمان)
export const PAGES = {
  home: {
    meta: (D) => { const ir = D.prices?.iran || {}; return { title: `قیمت دلار، طلا و سکه امروز ${jshort()} | ${SITE.name}`, desc: fit(`قیمت لحظه‌ای دلار${ir.usd ? ` (${fa(toman(ir.usd.p))} تومان)` : ''}، طلای ۱۸ عیار، سکه امامی، تتر و بیت‌کوین امروز ${jshort()}`, ' به‌همراه خلاصهٔ بازار و تازه‌ترین اخبار اقتصادی', '؛ به‌روزرسانی هر دقیقه.', '.'), path: '/', faq: FAQ.home(D) }; },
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
    tpl: (b, D) => `<div class="hero-top"><div><h1 class="hero-title">قیمت لحظه‌ای دلار، طلا، سکه و ارز دیجیتال</h1><p class="hero-sub">نرخ بازار آزاد تهران و ۱۰۰ ارز دیجیتال برتر — ${jdate()}</p></div>
      <div class="hero-actions"><a class="pill-btn primary" href="/calculator/coin-bubble">محاسبه‌گر حباب سکه</a><a class="pill-btn" href="/calculator/gold-price">ماشین‌حساب طلا</a><a class="pill-btn" href="/converter">مبدل ارز</a></div></div>
      ${b('stats', 'stats')}${toolsStrip()}${introHtml(INTRO.home)}<section>${b('hero', 'hero')}</section><section>${b('summary', 'card summary')}</section>
      <section><div class="sec-head"><h2>قیمت ارزهای دیجیتال</h2><a class="more" href="/crypto">مشاهده همه ←</a></div>${b('top')}</section>
      <section><div class="sec-head"><h2>آخرین اخبار</h2>${b('ntabs', 'tabs')}</div>${b('ngrid', 'grid g3')}<div class="center" style="margin-top:18px"><a class="btn ghost" href="/news">اخبار بیشتر</a></div></section>
      <section><div class="sec-head"><h2>قیمت طلا و سکه</h2><a class="more" href="/market">جدول کامل ←</a></div>${b('gold', 'grid g4')}</section>
      <section><div class="sec-head"><h2>قیمت ارز و دلار</h2><a class="more" href="/market">جدول کامل ←</a></div>${b('fx', 'grid g4')}</section>
      <section class="grid g3"><div class="card pad"><div class="sec-head"><h2>بیشترین رشد ۲۴ ساعت</h2></div>${b('gainers')}</div><div class="card pad"><div class="sec-head"><h2>بیشترین افت ۲۴ ساعت</h2></div>${b('losers')}</div><div class="card pad"><div class="sec-head"><h2>ترس و طمع</h2></div>${b('fng')}</div></section>${homeExtra(D)}${faqHtml(FAQ.home(D))}`
  },

  crypto: {
    meta: () => ({ title: `قیمت ارزهای دیجیتال امروز به دلار و تومان | ${SITE.name}`, desc: `قیمت لحظه‌ای ۱۰۰ ارز دیجیتال برتر امروز ${jshort()} شامل بیت‌کوین، اتریوم، تتر و سولانا به دلار و تومان؛ تغییرات ۲۴ ساعته و هفتگی، ارزش بازار و نمودار هفت‌روزه.`, path: '/crypto', crumbs: [['خانه', '/'], ['ارزهای دیجیتال', '/crypto']] }),
    sec(D, st) {
      const g = D.prices?.global || {}, f = D.prices?.fng, r = rateOf(D), sort = st.sort || { k: 'rank', d: 1 }, q = (st.q || '').toLowerCase();
      const list = (D.prices?.crypto || []).filter((c) => !q || (c.fa + c.name + c.symbol).toLowerCase().includes(q))
        .sort((a, b) => ((a[sort.k] ?? -1e18) - (b[sort.k] ?? -1e18)) * sort.d);
      return {
        cstats: [statBox('ارزش کل بازار', big(g.cap), g.capChange), statBox('حجم ۲۴ ساعت', big(g.vol)), statBox('دامیننس بیت‌کوین', g.btcDom ? fa(g.btcDom, 1) + '٪' : '—'), statBox('دامیننس اتریوم', g.ethDom ? fa(g.ethDom, 1) + '٪' : '—'), statBox('ترس و طمع', f ? fa(f.value) + ' — ' + (FNG_FA[f.label] || '') : '—'), statBox('قیمت تتر', r ? fa(r) + ' ت' : '—', null, 'a-usdt')].join(''),
        ctable: table(cryptoHead(true), cryptoRows(list, r, { tm: st.tm, full: true }))
      };
    },
    tpl: (b) => `<h1 class="page-title">قیمت ارزهای دیجیتال</h1><p class="page-sub">قیمت لحظه‌ای ۱۰۰ ارز دیجیتال برتر بر اساس ارزش بازار — به دلار و تومان</p>${introHtml(INTRO.crypto)}${b('cstats', 'stats')}
      <div class="controls"><input class="input" id="q" placeholder="جستجوی ارز… (مثلاً بیت‌کوین یا BTC)" autocomplete="off" aria-label="جستجوی ارز"><div class="seg" id="unit"><button data-u="d" class="on">دلار</button><button data-u="t">تومان</button></div></div>
      ${b('ctable')}<p class="disclaimer">قیمت تومانی بر اساس نرخ لحظه‌ای تتر در بازار ایران محاسبه می‌شود. برای دیدن جزئیات هر ارز روی نام آن بزنید.</p>`
  },

  coin: {
    find: (D, id) => (D.prices?.crypto || []).find((c) => c.id === id),
    meta(D, id) {
      const c = this.find(D, id); if (!c) return null;
      const r = rateOf(D);
      const t = [`قیمت ${c.fa} (${c.symbol}) امروز به تومان و دلار | ${SITE.name}`, `قیمت ${c.fa} (${c.symbol}) امروز | ${SITE.name}`].find((x) => x.length <= 65) || `قیمت ${c.fa} امروز | ${SITE.name}`;
      return { title: t, desc: fit(`قیمت لحظه‌ای ${c.fa} (${c.name}) امروز ${usd(c.price)}${r ? ` معادل ${fa(c.price * r, c.price * r < 10 ? 2 : 0)} تومان` : ''}`, [`؛ تبدیل ${c.fa} به تومان، تغییرات ۲۴ ساعته، نمودار هفتگی و اخبار`, `؛ تبدیل به تومان، تغییرات ۲۴ ساعته و نمودار`, '؛ تغییرات ۲۴ ساعته و نمودار'], '.'), path: `/coin/${c.id}`, kw: [`قیمت ${plain(c.fa)}`, `قیمت ${c.fa} امروز`, `${plain(c.fa)} به تومان`, `قیمت ${c.symbol}`, `${c.name} price`].join('، '), crumbs: [['خانه', '/'], ['ارزهای دیجیتال', '/crypto'], [`قیمت ${c.fa}`, `/coin/${c.id}`]] };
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
          <h3>${esc(c.fa)} چند تومان است؟</h3><p>${r ? `هر ${esc(c.fa)} امروز حدود ${fa(c.price * r, c.price * r < 10 ? 2 : 0)} تومان قیمت دارد. برای تبدیل مقدارهای دیگر از ${c.id === 'bitcoin' ? '<a href="/converter/btc-to-toman">مبدل بیت‌کوین به تومان</a>' : c.id === 'tether' ? '<a href="/converter/usdt-to-toman">مبدل تتر به تومان</a>' : `<a href="/converter?from=${c.id}">مبدل ارز دیجیتال</a>`} استفاده کنید.` : 'نرخ تومانی در حال دریافت است.'}</p>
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
    meta: () => ({ title: `قیمت طلا، سکه، دلار و ارز امروز ${jshort()} | ${SITE.name}`, desc: `قیمت لحظه‌ای طلای ۱۸ عیار، مثقال، سکه امامی و بهار آزادی، نیم و ربع سکه، دلار آزاد، یورو، درهم و انس جهانی طلا امروز ${jshort()}؛ کمترین و بیشترین قیمت روز.`, path: '/market', crumbs: [['خانه', '/'], ['طلا، سکه و ارز', '/market']] }),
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
    tpl: (b) => `<h1 class="page-title">قیمت طلا، سکه و ارز امروز</h1><p class="page-sub">قیمت‌های لحظه‌ای بازار آزاد تهران به تومان</p>${introHtml(INTRO.market)}${b('mcards', 'grid g4')}${toolsStrip()}
      <section class="grid g2"><div><div class="sec-head"><h2>قیمت طلا</h2></div>${b('goldT')}</div><div><div class="sec-head"><h2>قیمت سکه</h2></div>${b('coinT')}</div></section>
      <section class="grid g2"><div><div class="sec-head"><h2>قیمت دلار و ارز</h2></div>${b('fxT')}</div><div><div class="sec-head"><h2>بازارهای جهانی و بورس</h2></div>${b('globalT')}</div></section>
      <section><div class="sec-head"><h2>اخبار طلا و ارز</h2><a class="more" href="/news/gold">همه ←</a></div>${b('mnews', 'grid g3')}</section>
      <p class="disclaimer">قیمت‌ها جنبهٔ اطلاع‌رسانی دارند و ممکن است با قیمت معامله در بازار تفاوت داشته باشند.</p>`
  },

  price: {
    meta(D, slug) {
      const k = SLUG2KEY[slug], x = D.prices?.iran?.[k]; if (!x) return null;
      const n = ASSETS[k][1], q = ASSETS[k][3] === 'i' ? n : `قیمت ${n}`, u = unitName(k);
      return { title: `${q} امروز ${jshort()} | ${SITE.name}`, desc: fit(`${q} امروز ${jdate()}: ${val(k, x.p)}${u ? ' ' + u : ''}${x.dp ? ` (${fa(Math.abs(x.dp), 2)}٪ ${dir(x.dp)})` : ''}`, '؛ کمترین و بیشترین قیمت امروز', `، تغییرات روزانه و آخرین اخبار ${n}`, ' به‌صورت لحظه‌ای', '؛ به‌روزرسانی هر دقیقه', '.'), path: `/price/${slug}`, kw: (SYN[k] || []).join('، '), faq: FAQ[k]?.(D), crumbs: [['خانه', '/'], ['طلا، سکه و ارز', '/market'], [q, `/price/${slug}`]] };
    },
    sec(D, st, slug) {
      const k = SLUG2KEY[slug], ir = D.prices?.iran || {}, x = ir[k]; if (!x) return {};
      const [, n, icon] = ASSETS[k], u = unitName(k);
      const words = { usd: ['دلار'], usdt: ['تتر'], eur: ['یورو'], gbp: ['پوند'], aed: ['درهم'], try: ['لیر'], cny: ['یوان'], iqd: ['دینار'], gold18: ['طلا'], gold24: ['طلا'], mesghal: ['طلا', 'مثقال'], ons: ['انس', 'طلا'], silver: ['نقره'], silverOns: ['نقره'], brent: ['نفت'], bourse: ['بورس', 'شاخص'] }[k] || ['سکه'];
      const news = relatedNews(D, words);
      const others = Object.keys(ASSETS).filter((o) => o !== k && ir[o]);
      return {
        phead: `<div class="coin big"><span class="ico xl">${icon}</span><div><h1>${ASSETS[k][3] === 'i' ? '' : 'قیمت '}${esc(n)} امروز</h1><span class="muted">${jdate()}</span></div></div>
          <div class="bigprice"><b class="ltr" data-k="a-${k}">${val(k, x.p)}</b> <small>${u}</small> ${pct(x.dp)}</div>`,
        pstats: [statBox('تغییر امروز', x.d ? val(k, Math.abs(x.d)) : '—', x.dp), statBox('کمترین امروز', x.l ? val(k, x.l) : '—'), statBox('بیشترین امروز', x.h ? val(k, x.h) : '—'), statBox('آخرین به‌روزرسانی', x.ts ? jtime(tsDate(x.ts)) : '—')].join(''),
        pabout: `<h2>قیمت ${esc(n)} امروز چند است؟</h2><p>قیمت ${esc(n)} امروز ${jdate()} ${val(k, x.p)} ${u} است${x.dp ? ` که نسبت به روز گذشته ${fa(Math.abs(x.dp), 2)} درصد ${dir(x.dp)} نشان می‌دهد` : ''}.${x.l && x.h ? ` کمترین قیمت ${esc(n)} امروز ${val(k, x.l)} و بیشترین آن ${val(k, x.h)} ${u} بوده است.` : ''}${x.ts ? ` آخرین به‌روزرسانی این قیمت ساعت ${jtime(tsDate(x.ts))} به وقت تهران انجام شده است.` : ''}</p>
          <p>این صفحه به‌صورت خودکار و لحظه‌ای به‌روز می‌شود. برای مقایسه با سایر بازارها، <a href="/market">جدول کامل قیمت طلا، سکه و ارز</a> و <a href="/crypto">قیمت ارزهای دیجیتال</a> را ببینید.</p>${SYN[k] ? `<p>اگر عبارت‌هایی مثل ${SYN[k].map((x) => `«${x}»`).join('، ')} را جستجو کرده‌اید، قیمت لحظه‌ای و به‌روز آن را در بالای همین صفحه می‌بینید.</p>` : ''}${learnLink(k)}`,
        pnews: news.length ? news.map(newsCard).join('') : empty('خبر تازه‌ای در این زمینه نیست.'),
        pothers: others.map((o) => `<a class="chip-link" href="/price/${ASSETS[o][0]}">قیمت ${esc(ASSETS[o][1])}</a>`).join('')
      };
    },
    tpl(b, D, slug) {
      const k = SLUG2KEY[slug], ir = D.prices?.iran || {}, g = GROUP[k];
      const rk = Object.keys(D.reports || {}).sort().pop();
      const rel = [...(REL[g] || []).filter((o) => o !== k && ir[o]).map((o) => [`/price/${ASSETS[o][0]}`, `قیمت ${ASSETS[o][1]}`]), ...(REL_X[k] || []), ...(LEARN[k] || []).map((a) => [`/learn/${a}`, LEARN_T[a]]),
        rk ? [`/report/${rk}`, 'آخرین گزارش روزانهٔ بازار'] : ['/report', 'گزارش روزانهٔ بازار'], ['/market', 'جدول کامل طلا، سکه و ارز'], ['/converter', 'مبدل ارز']];
      return `<section class="card pad coinhead">${b('phead')}</section>${ABOUT[k] ? introHtml(`${ABOUT[k]} ${GROUP_TXT[g]}`) : ''}${b('pstats', 'stats s4')}<section class="card pad prose">${b('pabout')}</section>${faqHtml(FAQ[k]?.(D))}
      <section><div class="sec-head"><h2>صفحه‌های مرتبط</h2></div><div class="chips">${rel.map(([h, t]) => `<a class="chip-link" href="${h}">${esc(t)}</a>`).join('')}</div></section>
      <section><div class="sec-head"><h2>آخرین اخبار مرتبط</h2></div>${b('pnews', 'grid g3')}</section><section><div class="sec-head"><h2>قیمت‌های دیگر</h2></div>${b('pothers', 'chips')}</section>`;
    }
  },

  news: {
    meta(D, cat, q) {
      if (cat && !CAT[cat]) return null;
      const name = cat ? CAT[cat][0] : '';
      return { title: q ? `جستجوی «${q}» در اخبار | ${SITE.name}` : cat ? `اخبار ${name} امروز — آخرین خبرهای ${name} | ${SITE.name}` : `آخرین اخبار اقتصادی، ارز دیجیتال، طلا و دلار امروز | ${SITE.name}`, desc: cat ? fit(`تازه‌ترین اخبار ${name} امروز ${jshort()} از معتبرترین رسانه‌های اقتصادی ایران`, `؛ تیترهای مهم ${name}، تحلیل‌ها و گزارش‌های بازار`, ' با به‌روزرسانی خودکار هر چند دقیقه', '.') : `تازه‌ترین تیترهای اخبار ارز دیجیتال، طلا و سکه، دلار، بورس و اقتصاد ایران امروز ${jshort()} از رسانه‌های معتبر؛ به‌روزرسانی خودکار هر چند دقیقه.`, path: cat ? `/news/${cat}` : '/news', noindex: !!q, crumbs: [['خانه', '/'], ['اخبار', '/news'], ...(cat ? [[`اخبار ${name}`, `/news/${cat}`]] : [])] };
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
    meta(D, pair) {
      if (!pair) return { title: `مبدل ارز دیجیتال به تومان و دلار (بیت‌کوین، تتر) | ${SITE.name}`, desc: 'تبدیل آنلاین بیت‌کوین، اتریوم، تتر و ۱۰۰ ارز دیجیتال دیگر به تومان، دلار یا به یکدیگر با قیمت لحظه‌ای؛ محاسبهٔ تومانی بر اساس نرخ روز تتر در بازار ایران.', path: '/converter', crumbs: [['خانه', '/'], ['مبدل', '/converter']] };
      const cv = CONV[pair]; if (!cv) return null;
      const r = convRate(D, cv);
      return { title: `تبدیل ${cv.n} به تومان — مبدل ${cv.sym} به تومان امروز | ${SITE.name}`, desc: fit(`${r ? `هر ${cv.n} امروز ${jshort()} حدود ${fa(r, r < 10 ? 2 : 0)} تومان است؛ ` : ''}مبدل آنلاین ${cv.n} (${cv.sym}) به تومان با قیمت لحظه‌ای`, '، جدول تبدیل مقادیر رایج', ` و لینک به نمودار و اخبار ${cv.n}`, ' و به‌روزرسانی هر دقیقه', '.'), path: `/converter/${pair}`, crumbs: [['خانه', '/'], ['مبدل', '/converter'], [`تبدیل ${cv.n} به تومان`, `/converter/${pair}`]] };
    },
    sec(D, st, pair) {
      const cv = CONV[pair]; if (!cv) return {};
      const r = convRate(D, cv);
      return { ctable: r ? table(`<tr><th>${esc(cv.n)} (${cv.sym})</th><th>معادل تومان</th></tr>`, cv.amounts.map((a) => `<tr><td class="ltr">${fa(a, 4)} ${cv.sym}</td><td><b class="ltr">${fa(a * r, a * r < 10 ? 2 : 0)}</b> <small class="muted">تومان</small></td></tr>`).join('')) : empty() };
    },
    tpl: (b, D, pair) => {
      const cv = CONV[pair];
      const opts = [['IRT', 'تومان ایران'], ['USD', 'دلار آمریکا (USD)'], ['EUR', 'یورو (EUR)'], ['AED', 'درهم امارات (AED)'], ['GBP', 'پوند انگلیس (GBP)'], ['TRY', 'لیر ترکیه (TRY)'], ...(D.prices?.crypto || []).map((c) => [c.id, `${c.fa} (${c.symbol})`])].map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
      const others = Object.entries(CONV).filter(([p]) => p !== pair).map(([p, o]) => `<a class="chip-link" href="/converter/${p}">تبدیل ${esc(o.n)} به تومان</a>`).join('');
      return `<h1 class="page-title center">${cv ? `تبدیل ${esc(cv.n)} به تومان` : 'مبدل ارز دیجیتال'}</h1><p class="page-sub center">${cv ? `مبدل لحظه‌ای ${esc(cv.n)} (${cv.sym}) به تومان` : 'تبدیل ارزهای دیجیتال به تومان، دلار یا به یکدیگر با قیمت لحظه‌ای'}</p>
      <div class="card conv"><label for="amt">مقدار</label><input class="input" id="amt" value="1" inputmode="decimal" style="width:100%">
      <label for="from">از</label><select class="input" id="from" style="width:100%"${cv ? ` data-def="${cv.from}"` : ''}>${opts}</select><div class="swap"><button class="icon-btn" id="swap" title="جابجایی" type="button">⇅</button></div>
      <label for="to">به</label><select class="input" id="to" style="width:100%">${opts}</select><div class="res" id="res">—</div><p class="disclaimer center" id="rateNote"></p></div>
      ${introHtml(cv ? cv.intro : INTRO.converter)}${cv ? `<section><div class="sec-head"><h2>جدول تبدیل ${esc(cv.n)} به تومان</h2></div>${b('ctable')}</section>` : ''}
      <section><div class="sec-head"><h2>${cv ? 'تبدیل‌ها و صفحه‌های مرتبط' : 'تبدیل‌های پرجستجو'}</h2></div><div class="chips">${others}${cv ? `<a class="chip-link" href="/converter">مبدل همهٔ ارزها</a><a class="chip-link" href="${cv.page}">قیمت ${esc(cv.n)} امروز</a>` : ''}<a class="chip-link" href="/price/dollar">قیمت دلار</a><a class="chip-link" href="/price/tether-toman">قیمت تتر</a><a class="chip-link" href="/crypto">قیمت ارزهای دیجیتال</a><a class="chip-link" href="/report">گزارش روزانهٔ بازار</a></div></section>`;
    }
  },

  about: {
    meta: () => ({ title: `درباره ما | ${SITE.name}`, desc: `دربارهٔ ${SITE.name} (ابزارهوش)، مرجع لحظه‌ای قیمت دلار، طلا، سکه و ارزهای دیجیتال و اخبار اقتصادی؛ منابع داده، روش به‌روزرسانی قیمت‌ها و نحوهٔ استفاده از سایت.`, path: '/about', mod: '2026-12-31', crumbs: [['خانه', '/'], ['درباره ما', '/about']] }),
    sec: () => ({}),
    tpl: () => `<article class="card pad prose about-page" style="max-width:820px;margin:20px auto">
      <h1 class="page-title">درباره ${SITE.name}</h1>
      <p><b>${SITE.name}</b> (روی دامنهٔ <code>${SITE.domain}</code> — ابزارهوش) یک مرجع فارسی و ابزار هوشمند برای رصد لحظه‌ای قیمت ارزهای دیجیتال، طلا، سکه، دلار و سایر ارزهای بازار آزاد به همراه ابزارهای محاسبهٔ کاربردی و اخبار منتخب اقتصادی است.</p>
      <h2>منابع داده و زمان به‌روزرسانی</h2>
      <ul>
        <li><b>طلا، سکه و ارزهای آزاد:</b> هر دقیقه از پایگاه TGJU (بازار آزاد تهران) خوانده می‌شوند و تغییر روزانه، کمترین و بیشترین نرخ روز را نمایش می‌دهند.</li>
        <li><b>ارزهای دیجیتال (۱۰۰ ارز برتر):</b> هر دقیقه از API عمومی CoinGecko و در صورت اختلال دسترسی از صرافی نوبیتکس به‌عنوان پشتیبان به‌روز می‌شوند.</li>
        <li><b>شاخص ترس و طمع کریپتو:</b> هر ۱۵ دقیقه از Alternative.me دریافت می‌شود.</li>
        <li><b>اخبار منتخب اقتصادی:</b> از رسانه‌های معتبر اقتصادی ایران جمع‌آوری و با فیلتر موضوعی و حذف موارد تکراری منتشر می‌شوند. حق نشر هر خبر متعلق به منبع اصلی است و با کلیک روی تیتر، مستقیم به سایت منبع هدایت می‌شوید.</li>
      </ul>
      <h2>روش محاسبهٔ قیمت‌ها و ابزارها</h2>
      <ul>
        <li><b>قیمت تومانی ارز دیجیتال:</b> قیمت دلاری جهانی هر رمزارز ضرب در نرخ لحظه‌ای تتر (USDT) در بازار ایران.</li>
        <li><b>ارزش ذاتی و حباب سکه:</b> بر پایهٔ وزن طلای خالص هر سکه (تمام: ۷٫۳۲ گرم، نیم: ۳٫۶۶ گرم، ربع: ۱٫۸۳ گرم، گرمی: ۰٫۹۱ گرم) و قیمت لحظه‌ای طلای ۱۸ عیار یا اونس جهانی.</li>
        <li><b>قیمت نهایی خرید طلا:</b> جمع قیمت خام طلا، اجرت ساخت، سود فروشنده و مالیات بر ارزش افزودهٔ اجرت و سود.</li>
      </ul>
      <h2>ابزارهای رایگان و آموزش‌ها</h2>
      <div class="chips" style="margin:10px 0 18px">
        <a class="chip-link" href="/calculator/coin-bubble">محاسبه‌گر آنلاین حباب سکه</a>
        <a class="chip-link" href="/calculator/gold-price">ماشین‌حساب خرید طلا</a>
        <a class="chip-link" href="/converter">مبدل ارز دیجیتال به تومان</a>
        <a class="chip-link" href="/report">گزارش روزانهٔ بازار</a>
        <a class="chip-link" href="/learn">مقاله‌های آموزشی</a>
      </div>
      <h2>سیاست محتوا و سلب مسئولیت مالی</h2>
      <p>هدف ${SITE.name} ارائهٔ دادهٔ شفاف، سریع و ابزار محاسبهٔ دقیق برای کمک به تصمیم‌گیری آگاهانه است. قیمت‌های سایت نرخ‌های مرجع بازار هستند و قیمت نهایی در صرافی یا طلافروشی ممکن است به‌دلیل کارمزد، اجرت ساخت، سود و مالیات متفاوت باشد.</p>
      <p class="disclaimer">مطالب، ابزارها و قیمت‌های این سایت صرفاً جنبهٔ اطلاع‌رسانی و آموزشی دارند و هیچ‌گونه توصیهٔ خرید، فروش یا سرمایه‌گذاری محسوب نمی‌شوند. پیش از انجام هر معامله، نرخ نهایی را از فروشنده یا صرافی معتبر استعلام کنید.</p>
    </article>`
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
  const pageMod = m.mod || m.article?.date || D.prices?.updated || new Date().toISOString();
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE.url + '/#website', name: SITE.name, alternateName: SITE.alt, url: SITE.url + '/', inLanguage: 'fa-IR', publisher: { '@id': SITE.url + '/#org' }, potentialAction: { '@type': 'SearchAction', target: SITE.url + '/news?q={search_term_string}', 'query-input': 'required name=search_term_string' } },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': SITE.url + '/#org', name: SITE.name, alternateName: SITE.alt, url: SITE.url + '/', description: `${SITE.name} — مرجع لحظه‌ای قیمت طلا، سکه، دلار، ارزهای دیجیتال و ابزارهای محاسبهٔ مالی`, logo: { '@type': 'ImageObject', url: SITE.url + '/logo.png', width: 512, height: 512 }, image: SITE.url + '/og.jpg', publishingPrinciples: SITE.url + '/about' },
    url && { '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, description: m.desc, url, inLanguage: 'fa-IR', dateModified: pageMod, isPartOf: { '@id': SITE.url + '/#website' } },
    m.crumbs && { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: m.crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + p })) },
    m.faq?.length && { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: m.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ].filter(Boolean);
  const img = SITE.url + '/og.jpg';
  const path = m.path || '';
  const active = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  const popular = [['/price/dollar', 'قیمت دلار'], ['/price/gold-18k', 'قیمت طلا'], ['/price/emami-coin', 'قیمت سکه'], ['/price/tether-toman', 'قیمت تتر'], ['/coin/bitcoin', 'قیمت بیت‌کوین'], ['/coin/ethereum', 'قیمت اتریوم'], ['/price/euro', 'قیمت یورو'], ['/price/gold-ounce', 'قیمت انس طلا']];
  const toolLinks = [['/calculator', 'همهٔ محاسبه‌گرها'], ['/calculator/coin-bubble', 'محاسبه‌گر حباب سکه'], ['/calculator/gold-price', 'ماشین‌حساب خرید طلا'], ['/converter', 'مبدل ارز دیجیتال'], ['/converter/usdt-to-toman', 'تبدیل تتر به تومان'], ['/converter/eth-to-toman', 'تبدیل اتریوم به تومان'], ['/converter/eur-to-toman', 'تبدیل یورو به تومان']];
  return `<!doctype html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
${m.kw ? `<meta name="keywords" content="${esc(m.kw)}">\n` : ''}${m.noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'}
${url ? `<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="fa" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">` : ''}
<meta property="og:type" content="${m.type === 'article' ? 'article' : 'website'}"><meta property="og:site_name" content="${SITE.name}"><meta property="og:locale" content="fa_IR">
<meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.desc)}">${url ? `<meta property="og:url" content="${url}">` : ''}
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${SITE.name} — ${SITE.tagline}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(m.title)}"><meta name="twitter:description" content="${esc(m.desc)}"><meta name="twitter:image" content="${img}"><meta name="theme-color" content="#0a0e16">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="stylesheet" href="/assets/style.css?v=4">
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
<footer class="site"><div class="wrap"><div class="fgrid fgrid4">
  <div><div class="logo">${LOGO}<span>${SITE.name}<small>${SITE.tagline}</small></span></div>
  <p class="disclaimer">${SITE.name} قیمت ارزهای دیجیتال، طلا، سکه و ارز را هر دقیقه و اخبار منتخب اقتصادی را با فیلتر موضوعی به‌صورت خودکار جمع‌آوری می‌کند. اخبار متعلق به منبع اصلی‌شان هستند. مطالب این سایت توصیهٔ مالی یا سرمایه‌گذاری نیست.</p></div>
  <div><h4>قیمت‌های پربازدید</h4><ul>${popular.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
  <div><h4>ابزارها و مبدل‌ها</h4><ul>${toolLinks.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
  <div><h4>اخبار و آموزش</h4><ul>${Object.entries(CAT).map(([k, [t]]) => `<li><a href="/news/${k}">اخبار ${t}</a></li>`).join('')}<li><a href="/report">گزارش روزانهٔ بازار</a></li><li><a href="/learn">آموزش بازار</a></li><li><a href="/about">درباره ما</a></li></ul></div>
</div><div class="copy"><span>© ${SITE.name} — ${SITE.domain}</span><span>منابع داده: CoinGecko، نوبیتکس، TGJU و رسانه‌های اقتصادی</span></div></div></footer>
<script type="application/json" id="route">${JSON.stringify(route).replace(/</g, '\\u' + '003c')}</script>
<script type="module" src="/assets/app.mjs?v=5"></script>
</body>
</html>`;
}

// نوار ابزارهای هوشمند (صفحه اصلی و بازار)
export function toolsStrip() {
  return `<section class="tools-strip" aria-label="ابزارهای محاسباتی هوشمند">
    <a class="card tool-card" href="/calculator/coin-bubble"><span class="tool-ico">🧮</span><div><b>محاسبه‌گر آنلاین حباب سکه</b><span>ارزش ذاتی و درصد حباب سکه امامی، نیم، ربع و گرمی</span></div><span class="tool-arr">←</span></a>
    <a class="card tool-card" href="/calculator/gold-price"><span class="tool-ico">⚖️</span><div><b>ماشین‌حساب خرید طلا</b><span>قیمت خام + اجرت ساخت + سود فروشنده + مالیات</span></div><span class="tool-arr">←</span></a>
    <a class="card tool-card" href="/converter"><span class="tool-ico">⇄</span><div><b>مبدل لحظه‌ای ارز و کریپتو</b><span>تبدیل تتر، بیت‌کوین، اتریوم، دلار و یورو به تومان</span></div><span class="tool-arr">←</span></a>
  </section>`;
}

// بخش گزارش‌ها و آموزش در صفحهٔ اصلی (فقط سمت سرور)
function homeExtra(D) {
  const reps = Object.keys(D.reports || {}).sort().reverse().slice(0, 6);
  const arts = (D.articles || []).slice(0, 6);
  if (!reps.length && !arts.length) return '';
  return `<section class="grid g2">
    <div class="card pad"><div class="sec-head"><h2>گزارش روزانهٔ بازار</h2><a class="more" href="/report">آرشیو ←</a></div><ul class="linklist">${reps.map((k) => `<li><a href="/report/${k}">گزارش بازار ${jdate(D.reports[k].at)}</a></li>`).join('') || '<li class="muted">به‌زودی</li>'}</ul></div>
    <div class="card pad"><div class="sec-head"><h2>آموزش بازار</h2><a class="more" href="/learn">همه ←</a></div><ul class="linklist">${arts.map((a) => `<li><a href="/learn/${a.slug}">${esc(a.title)}</a></li>`).join('')}</ul></div></section>`;
}
export { pct, cls, toman, val, unitName, dir, rateOf, jshort, jtime, newsCard, newsRow, empty, table, statBox, priceCard, marketRows, marketHead, cryptoRows, cryptoHead, coinIcon };
