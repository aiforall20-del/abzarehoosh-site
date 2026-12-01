globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { existsSync, promises, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"187-I+1bIEKZu0MJNvWBpUgZpjVHj/k\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 391,
		"path": "../public/favicon.svg"
	},
	"/hero.jpg": {
		"type": "image/jpeg",
		"etag": "\"5c80d-8+CfM4U23Yjbg73UitsKntHW338\"",
		"mtime": "2026-11-30T16:58:50.212Z",
		"size": 378893,
		"path": "../public/hero.jpg"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"8e35-AqwGCdgY+t9xL3QflzGXiQNUG7k\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 36405,
		"path": "../public/og.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"82-e4XALwNOdK1OQJozWsIas4dASW8\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 130,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"1e1-L49JlZ85W5votD3KysuzlMSMME8\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 481,
		"path": "../public/sitemap.xml"
	},
	"/prompts/minimal-marble-product.jpg": {
		"type": "image/jpeg",
		"etag": "\"54928-2oVO8JPFb3QPacT35vifFHda19s\"",
		"mtime": "2026-11-30T16:58:50.220Z",
		"size": 346408,
		"path": "../public/prompts/minimal-marble-product.jpg"
	},
	"/assets/_id-BHsXLkNP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e4-T82P5QyQylOcWWACsBkwZyMQHng\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2276,
		"path": "../public/assets/_id-BHsXLkNP.js"
	},
	"/assets/_id-CL2jsWRi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"484-SsxXSV2creuyODysDHzetDXL/FY\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1156,
		"path": "../public/assets/_id-CL2jsWRi.js"
	},
	"/prompts/autumn-street-portrait.jpg": {
		"type": "image/jpeg",
		"etag": "\"b0849-At/hktNIYfWvZZO92mWpygicHKo\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 723017,
		"path": "../public/prompts/autumn-street-portrait.jpg"
	},
	"/prompts/autumn-walk.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe683-ar8MBXq7DEjJQmsn9nyZsOYX3uc\"",
		"mtime": "2026-11-30T16:58:50.224Z",
		"size": 1042051,
		"path": "../public/prompts/autumn-walk.jpg"
	},
	"/prompts/luxury-unboxing-reel.jpg": {
		"type": "image/jpeg",
		"etag": "\"8eb30-k8bUrsQxM8l21ruQVrsElMswXWQ\"",
		"mtime": "2026-11-30T16:58:50.216Z",
		"size": 584496,
		"path": "../public/prompts/luxury-unboxing-reel.jpg"
	},
	"/prompts/coffee-splash.jpg": {
		"type": "image/jpeg",
		"etag": "\"a4e3b-lvxB2rXvttBEY2ODRtd0vnd+2Gg\"",
		"mtime": "2026-11-30T16:58:50.212Z",
		"size": 675387,
		"path": "../public/prompts/coffee-splash.jpg"
	},
	"/prompts/cozy-coffee-autumn.jpg": {
		"type": "image/jpeg",
		"etag": "\"ab36e-WJxfvLWmjKSQGA5teErGQkaUYRs\"",
		"mtime": "2026-11-30T16:58:50.216Z",
		"size": 701294,
		"path": "../public/prompts/cozy-coffee-autumn.jpg"
	},
	"/prompts/neon-tehran.jpg": {
		"type": "image/jpeg",
		"etag": "\"a6d6c-p6AI65X1M8GKdPGKUAVkjUwoqFA\"",
		"mtime": "2026-11-30T16:58:50.224Z",
		"size": 683372,
		"path": "../public/prompts/neon-tehran.jpg"
	},
	"/prompts/color-studio.jpg": {
		"type": "image/jpeg",
		"etag": "\"88d3f-Bftm/RqlNRpMQe5qtWVLluICBAg\"",
		"mtime": "2026-11-30T16:58:50.212Z",
		"size": 560447,
		"path": "../public/prompts/color-studio.jpg"
	},
	"/prompts/paper-city.jpg": {
		"type": "image/jpeg",
		"etag": "\"9abf3-J8V6SudGZauTbNBbbsj4Xgx2Ssw\"",
		"mtime": "2026-11-30T16:58:50.228Z",
		"size": 633843,
		"path": "../public/prompts/paper-city.jpg"
	},
	"/prompts/viral-reel-script.jpg": {
		"type": "image/jpeg",
		"etag": "\"61d31-vYmhq8rBZYzNQsuu8MRgNJs8T8E\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 400689,
		"path": "../public/prompts/viral-reel-script.jpg"
	},
	"/prompts/trend-hook.jpg": {
		"type": "image/jpeg",
		"etag": "\"5a4c7-3HFiR32hWYxF4SDy075VSMYLPVE\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 369863,
		"path": "../public/prompts/trend-hook.jpg"
	},
	"/prompts/rain-glass.jpg": {
		"type": "image/jpeg",
		"etag": "\"a0c14-lGyZfGxkNnu8W4pprb2hljnKin4\"",
		"mtime": "2026-11-30T16:58:50.228Z",
		"size": 658452,
		"path": "../public/prompts/rain-glass.jpg"
	},
	"/prompts/trend-caption.jpg": {
		"type": "image/jpeg",
		"etag": "\"9d274-hdqXg7PPvhnEtg1RcQD/WjK+lnI\"",
		"mtime": "2026-11-30T16:58:50.232Z",
		"size": 643700,
		"path": "../public/prompts/trend-caption.jpg"
	},
	"/prompts/tiny-kitchen.jpg": {
		"type": "image/jpeg",
		"etag": "\"84199-bRgU1VdJWqlm5qCQomaIY+UKlyE\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 541081,
		"path": "../public/prompts/tiny-kitchen.jpg"
	},
	"/prompts/silk-reel.jpg": {
		"type": "image/jpeg",
		"etag": "\"9c1f2-m5Ib24ZNIIfc3D2pH2BVXVxrgy4\"",
		"mtime": "2026-11-30T16:58:50.228Z",
		"size": 639474,
		"path": "../public/prompts/silk-reel.jpg"
	},
	"/prompts/yalda-table.jpg": {
		"type": "image/jpeg",
		"etag": "\"c9637-XeQWXzMKgjn3ThYvplI5xmu78wE\"",
		"mtime": "2026-11-30T16:58:50.240Z",
		"size": 824887,
		"path": "../public/prompts/yalda-table.jpg"
	},
	"/prompts/pas-sales-caption.jpg": {
		"type": "image/jpeg",
		"etag": "\"b14ae-whmdpNg+uwEnOp3hHO930Vyawuo\"",
		"mtime": "2026-11-30T16:58:50.228Z",
		"size": 726190,
		"path": "../public/prompts/pas-sales-caption.jpg"
	},
	"/prompts/street-food.jpg": {
		"type": "image/jpeg",
		"etag": "\"9ae20-6sytWoyYYrumBZ+tgJ+355HzKHQ\"",
		"mtime": "2026-11-30T16:58:50.232Z",
		"size": 634400,
		"path": "../public/prompts/street-food.jpg"
	},
	"/assets/_slug-BKWDbBpH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf4-gEQRBdtBxwK7tKFBXPRdLCuBle4\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 3060,
		"path": "../public/assets/_slug-BKWDbBpH.js"
	},
	"/assets/_slug-DRN978xP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21c-l5JUU8H1U2nxGBDgwS9SV9f/h9k\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 540,
		"path": "../public/assets/_slug-DRN978xP.js"
	},
	"/assets/about-5aM47dGm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d7-wKJXbrwVNCE+5YzhDIruXnDdmbw\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 727,
		"path": "../public/assets/about-5aM47dGm.js"
	},
	"/assets/ads-CmH6pUzh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"503-NnyE29+t9tvfDZOfTqVqCCHrha4\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1283,
		"path": "../public/assets/ads-CmH6pUzh.js"
	},
	"/assets/checkout-BmcX2Obl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"215f-INvHKkeClM5aBJwjx8PVHouSINk\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 8543,
		"path": "../public/assets/checkout-BmcX2Obl.js"
	},
	"/assets/contact-DziphfE8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b5-XSLoSzfAVwlMxGkUvdauQa0vOMI\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1205,
		"path": "../public/assets/contact-DziphfE8.js"
	},
	"/assets/courses-CL_8Mepb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f5-dU4IjuGJstRYftQvLkGyaL/X50g\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 4341,
		"path": "../public/assets/courses-CL_8Mepb.js"
	},
	"/assets/courses_.learn-8qiyRcrZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"815-K9c5diUgjiNrWFZtTyW+OwDcbFc\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2069,
		"path": "../public/assets/courses_.learn-8qiyRcrZ.js"
	},
	"/assets/crypto-B37ap_3s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56e-X1oyLfDUsUeVC7Bru4B33Je07EQ\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1390,
		"path": "../public/assets/crypto-B37ap_3s.js"
	},
	"/assets/createLucideIcon-B7-TG2A3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d699-KELMI3q+A+81kEtpdL2ugT+oMw8\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 54937,
		"path": "../public/assets/createLucideIcon-B7-TG2A3.js"
	},
	"/assets/dollar-DKkzw7UE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c5-nTOUGLbvLSGkKYxhfWnvdQ4iN2I\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1477,
		"path": "../public/assets/dollar-DKkzw7UE.js"
	},
	"/assets/fa-Dot4HLiP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-wmR+mYQBAJ8iU+teaqY5in6WmuA\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 173,
		"path": "../public/assets/fa-Dot4HLiP.js"
	},
	"/assets/gold-0b8qN6AF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"558-E/+NOwAfixb+Pcvj5UE8qSHbU4M\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 1368,
		"path": "../public/assets/gold-0b8qN6AF.js"
	},
	"/assets/index-CEL1Y5Le.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66baa-lZiSx3mqEnb/kkSNPeD7pD42Bqc\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 420778,
		"path": "../public/assets/index-CEL1Y5Le.js"
	},
	"/assets/lalezar-arabic-400-normal-BT7j_n2X.woff": {
		"type": "font/woff",
		"etag": "\"9a34-3nzhtgV58VDppVK0VYeQ/3X+/pU\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 39476,
		"path": "../public/assets/lalezar-arabic-400-normal-BT7j_n2X.woff"
	},
	"/assets/lalezar-arabic-400-normal-D6_F3AeY.woff2": {
		"type": "font/woff2",
		"etag": "\"cba0-wRW7Quw0l54saiHJ7JNk3pH83VE\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 52128,
		"path": "../public/assets/lalezar-arabic-400-normal-D6_F3AeY.woff2"
	},
	"/assets/lalezar-latin-400-normal-Bm4W26Zi.woff": {
		"type": "font/woff",
		"etag": "\"3414-imoBRuD6j/m26yYwGkrDj9YP9X0\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 13332,
		"path": "../public/assets/lalezar-latin-400-normal-Bm4W26Zi.woff"
	},
	"/assets/lalezar-latin-400-normal-CsH8Qv7g.woff2": {
		"type": "font/woff2",
		"etag": "\"40bc-MIDorv5Gl0QgbYHKq6S4RgbTtDk\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16572,
		"path": "../public/assets/lalezar-latin-400-normal-CsH8Qv7g.woff2"
	},
	"/assets/lalezar-latin-ext-400-normal-Boaamuqr.woff2": {
		"type": "font/woff2",
		"etag": "\"346c-0XA9NLF83jRVhcgMgKYXGy9DW5Y\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 13420,
		"path": "../public/assets/lalezar-latin-ext-400-normal-Boaamuqr.woff2"
	},
	"/assets/lalezar-latin-ext-400-normal-Dq4DC2QX.woff": {
		"type": "font/woff",
		"etag": "\"2b88-Ch+IIq/rgW9+C5jhOSwsLTDfUL0\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 11144,
		"path": "../public/assets/lalezar-latin-ext-400-normal-Dq4DC2QX.woff"
	},
	"/assets/lalezar-vietnamese-400-normal-DXhD3tbU.woff": {
		"type": "font/woff",
		"etag": "\"158c-xq8V2OA2IF1gc1UxNaaEcr6c8Yw\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 5516,
		"path": "../public/assets/lalezar-vietnamese-400-normal-DXhD3tbU.woff"
	},
	"/assets/lalezar-vietnamese-400-normal-ScipispP.woff2": {
		"type": "font/woff2",
		"etag": "\"1c54-v1nHKByp0XDPIcINObZqPIcOfWk\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 7252,
		"path": "../public/assets/lalezar-vietnamese-400-normal-ScipispP.woff2"
	},
	"/assets/market-B5GTIT8y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e5-P37FpDFzrSIyNlbxhEHqcMP5mdo\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2021,
		"path": "../public/assets/market-B5GTIT8y.js"
	},
	"/assets/orders-opskW6zB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e5-oTmjXHcM1zDmwQJtukigPyexeU8\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 741,
		"path": "../public/assets/orders-opskW6zB.js"
	},
	"/assets/privacy-jII_GBNL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d6-sTB+zGdcBb7QdblpFKTa79k7NNI\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 726,
		"path": "../public/assets/privacy-jII_GBNL.js"
	},
	"/assets/prompts-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 38,
		"path": "../public/assets/prompts-DJ7LAi8J.js"
	},
	"/assets/receipts-CJQfrX4U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1111-MtrNaE29w03eW5eF1gI7AWZTJXE\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 4369,
		"path": "../public/assets/receipts-CJQfrX4U.js"
	},
	"/assets/refund-B6bi63oc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"325-Us6l9f9XTd0MOlpfA8dmBGTDfoI\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 805,
		"path": "../public/assets/refund-B6bi63oc.js"
	},
	"/assets/routes-DAwlZSTP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"958-XDbxgHIyNwCHhOaPpzS15QVnyg4\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2392,
		"path": "../public/assets/routes-DAwlZSTP.js"
	},
	"/assets/shop-DQn9H-d7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d7-kNcSSqfFwG6R2kIV7vwpJAf20w0\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 4567,
		"path": "../public/assets/shop-DQn9H-d7.js"
	},
	"/assets/site-chrome-h-z7WCK_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f6e-tRu6Z5bSUhtYywfJQoZyDVV5kco\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 12142,
		"path": "../public/assets/site-chrome-h-z7WCK_.js"
	},
	"/assets/styles-BNMW8oaB.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"b12f-9CiZY+iAKoi9hOAX0Ufb1XciC98\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 45359,
		"path": "../public/assets/styles-BNMW8oaB.css"
	},
	"/assets/tickets-BknZDv3k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e4-fI3ldRtGDi4o0zXZQIZWAeLnjiQ\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2020,
		"path": "../public/assets/tickets-BknZDv3k.js"
	},
	"/assets/track-BNgdy-tD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"88e-9DLwI6UZRxKXUQ4mQSOd6KWo8bU\"",
		"mtime": "2026-11-30T16:58:49.356Z",
		"size": 2190,
		"path": "../public/assets/track-BNgdy-tD.js"
	},
	"/assets/vazirmatn-arabic-400-normal-C4W5XURk.woff": {
		"type": "font/woff",
		"etag": "\"6aa8-j2Tarvs4r4pNmHUfbO4tw8N+sE0\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 27304,
		"path": "../public/assets/vazirmatn-arabic-400-normal-C4W5XURk.woff"
	},
	"/assets/vazirmatn-arabic-400-normal-DMZFCm7K.woff2": {
		"type": "font/woff2",
		"etag": "\"5260-dwPyiBtwp8oSHsHihboxM/3GnpQ\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 21088,
		"path": "../public/assets/vazirmatn-arabic-400-normal-DMZFCm7K.woff2"
	},
	"/assets/vazirmatn-arabic-500-normal-C_lbnnKa.woff2": {
		"type": "font/woff2",
		"etag": "\"5520-VV2XRzAV8FnS9PyheCvoFnfTQVw\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 21792,
		"path": "../public/assets/vazirmatn-arabic-500-normal-C_lbnnKa.woff2"
	},
	"/assets/vazirmatn-arabic-500-normal-Dqq3-xo3.woff": {
		"type": "font/woff",
		"etag": "\"6d6c-B80k4kkNwFZPu1+yxp2k6LiQ0Oc\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 28012,
		"path": "../public/assets/vazirmatn-arabic-500-normal-Dqq3-xo3.woff"
	},
	"/assets/vazirmatn-arabic-700-normal-B5nPuCFv.woff": {
		"type": "font/woff",
		"etag": "\"6cf0-WMLEhue/Rn1r3Gqg5Z8u/wqLUV0\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 27888,
		"path": "../public/assets/vazirmatn-arabic-700-normal-B5nPuCFv.woff"
	},
	"/assets/vazirmatn-arabic-700-normal-Dge_DOjm.woff2": {
		"type": "font/woff2",
		"etag": "\"54e0-Xdn3XJ0p83u/1ib4DhO4ofpbJtM\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 21728,
		"path": "../public/assets/vazirmatn-arabic-700-normal-Dge_DOjm.woff2"
	},
	"/assets/vazirmatn-arabic-800-normal-BH12s3-y.woff": {
		"type": "font/woff",
		"etag": "\"6d58-VF0g9C9LxgjQHHhrZUHwFWcF0jY\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 27992,
		"path": "../public/assets/vazirmatn-arabic-800-normal-BH12s3-y.woff"
	},
	"/assets/vazirmatn-arabic-800-normal-Bwnt96zj.woff2": {
		"type": "font/woff2",
		"etag": "\"5538-c2DSmU7Do0S3+JiSdYwfM8HkFDY\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 21816,
		"path": "../public/assets/vazirmatn-arabic-800-normal-Bwnt96zj.woff2"
	},
	"/assets/vazirmatn-arabic-900-normal-BVDx3pOU.woff2": {
		"type": "font/woff2",
		"etag": "\"5308-YRKusk78gfovpcjNQT4PIlwwAtc\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 21256,
		"path": "../public/assets/vazirmatn-arabic-900-normal-BVDx3pOU.woff2"
	},
	"/assets/vazirmatn-arabic-900-normal-DxDkRnCr.woff": {
		"type": "font/woff",
		"etag": "\"6ae0-ZIYxsP0g6S5ZjGk8+08T3i9x0yc\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 27360,
		"path": "../public/assets/vazirmatn-arabic-900-normal-DxDkRnCr.woff"
	},
	"/assets/vazirmatn-latin-400-normal-BT_DHTc7.woff2": {
		"type": "font/woff2",
		"etag": "\"3ec4-diQosiyuwWgTcsPocEtwxA2TH4g\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16068,
		"path": "../public/assets/vazirmatn-latin-400-normal-BT_DHTc7.woff2"
	},
	"/assets/vazirmatn-latin-400-normal-GKyMcI03.woff": {
		"type": "font/woff",
		"etag": "\"5128-w4Dho2b4UT5GEIsh6i/4kXezS0U\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 20776,
		"path": "../public/assets/vazirmatn-latin-400-normal-GKyMcI03.woff"
	},
	"/assets/vazirmatn-latin-500-normal-6zZzgpg4.woff2": {
		"type": "font/woff2",
		"etag": "\"3fe4-hdoPViEYvlMORLIaAs2G9/6E5g8\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16356,
		"path": "../public/assets/vazirmatn-latin-500-normal-6zZzgpg4.woff2"
	},
	"/assets/vazirmatn-latin-500-normal-Bg_BALlD.woff": {
		"type": "font/woff",
		"etag": "\"51a8-GhETl3Jw/WnxvDGhDMRLsKH14Oo\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 20904,
		"path": "../public/assets/vazirmatn-latin-500-normal-Bg_BALlD.woff"
	},
	"/assets/vazirmatn-latin-700-normal-9BlbvDRV.woff2": {
		"type": "font/woff2",
		"etag": "\"4024-Krw1nrkunTVXbntRFFFzhtfBOz8\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16420,
		"path": "../public/assets/vazirmatn-latin-700-normal-9BlbvDRV.woff2"
	},
	"/assets/vazirmatn-latin-700-normal-DrB0PBU6.woff": {
		"type": "font/woff",
		"etag": "\"51c8-wAyUS5Pofw1AZtE5PS7YI5FgMxs\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 20936,
		"path": "../public/assets/vazirmatn-latin-700-normal-DrB0PBU6.woff"
	},
	"/assets/vazirmatn-latin-800-normal-e0EQwLmk.woff2": {
		"type": "font/woff2",
		"etag": "\"3fe8-Js7pwWUvEoAZ/zAZPGPor8Vn+2Q\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16360,
		"path": "../public/assets/vazirmatn-latin-800-normal-e0EQwLmk.woff2"
	},
	"/assets/vazirmatn-latin-800-normal-fM8Xz9cI.woff": {
		"type": "font/woff",
		"etag": "\"5194-b5ehN/Iz6gsgmC5pON+Mhip/VoA\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 20884,
		"path": "../public/assets/vazirmatn-latin-800-normal-fM8Xz9cI.woff"
	},
	"/assets/vazirmatn-latin-900-normal-BGmAvq1S.woff": {
		"type": "font/woff",
		"etag": "\"50e4-Ub7yt5YfiI9thlkA2+b3HGRfrCw\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 20708,
		"path": "../public/assets/vazirmatn-latin-900-normal-BGmAvq1S.woff"
	},
	"/assets/vazirmatn-latin-900-normal-DUUbkNfs.woff2": {
		"type": "font/woff2",
		"etag": "\"3f18-t23x+se04blXC6LY8bOlCwYJnPs\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 16152,
		"path": "../public/assets/vazirmatn-latin-900-normal-DUUbkNfs.woff2"
	},
	"/assets/vazirmatn-latin-ext-400-normal-BdGhO0lm.woff2": {
		"type": "font/woff2",
		"etag": "\"2800-ipXtUvYLiRBuMzgj3VSTGj2hvYo\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 10240,
		"path": "../public/assets/vazirmatn-latin-ext-400-normal-BdGhO0lm.woff2"
	},
	"/assets/vazirmatn-latin-ext-400-normal-DPxMaNjI.woff": {
		"type": "font/woff",
		"etag": "\"36b4-mnXKL8TzF01ebbrEvcfrbM2Cj7U\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 14004,
		"path": "../public/assets/vazirmatn-latin-ext-400-normal-DPxMaNjI.woff"
	},
	"/assets/vazirmatn-latin-ext-500-normal-4XgegWYb.woff": {
		"type": "font/woff",
		"etag": "\"36ec-edxlHVaTPTX916whNz3G/yyMv+c\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 14060,
		"path": "../public/assets/vazirmatn-latin-ext-500-normal-4XgegWYb.woff"
	},
	"/assets/vazirmatn-latin-ext-500-normal-CgxvvVrG.woff2": {
		"type": "font/woff2",
		"etag": "\"2890-dhAYFo2ubYdeAeSG+wANGZRnovs\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 10384,
		"path": "../public/assets/vazirmatn-latin-ext-500-normal-CgxvvVrG.woff2"
	},
	"/assets/vazirmatn-latin-ext-700-normal-BfoXmNMx.woff2": {
		"type": "font/woff2",
		"etag": "\"28c4-89FDwVFJVRhLDA8S0Ng7wx/B/I4\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 10436,
		"path": "../public/assets/vazirmatn-latin-ext-700-normal-BfoXmNMx.woff2"
	},
	"/assets/vazirmatn-latin-ext-700-normal-DMYLqBto.woff": {
		"type": "font/woff",
		"etag": "\"36dc-lwKv6xRaDBKWXItFlv0Fz5yim9g\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 14044,
		"path": "../public/assets/vazirmatn-latin-ext-700-normal-DMYLqBto.woff"
	},
	"/assets/vazirmatn-latin-ext-800-normal-BzH3Tiwu.woff2": {
		"type": "font/woff2",
		"etag": "\"28d0-W7xvE9iAOrYNwvqF9EhdLDVEnaw\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 10448,
		"path": "../public/assets/vazirmatn-latin-ext-800-normal-BzH3Tiwu.woff2"
	},
	"/assets/vazirmatn-latin-ext-800-normal-HbVXW2Kv.woff": {
		"type": "font/woff",
		"etag": "\"36e4-WGlNAqdTDZPthVBCQ2ycugIvrf0\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 14052,
		"path": "../public/assets/vazirmatn-latin-ext-800-normal-HbVXW2Kv.woff"
	},
	"/assets/vazirmatn-latin-ext-900-normal-5ssG3_7O.woff": {
		"type": "font/woff",
		"etag": "\"365c-hC3KuB1cyOcPxlu0mI8BPnpsAcA\"",
		"mtime": "2026-11-30T16:58:49.360Z",
		"size": 13916,
		"path": "../public/assets/vazirmatn-latin-ext-900-normal-5ssG3_7O.woff"
	},
	"/assets/vazirmatn-latin-ext-900-normal-DFoB6cWj.woff2": {
		"type": "font/woff2",
		"etag": "\"2894-KrnP0k0Q+sXhB/OCwJ7XXeeQU/4\"",
		"mtime": "2026-11-30T16:58:49.364Z",
		"size": 10388,
		"path": "../public/assets/vazirmatn-latin-ext-900-normal-DFoB6cWj.woff2"
	},
	"/__grok/icon-180.png": {
		"type": "image/png",
		"etag": "\"834-Xk8vfS0DTFn7ggtkfEduWTcNWGE\"",
		"mtime": "2026-11-30T16:58:50.208Z",
		"size": 2100,
		"path": "../public/__grok/icon-180.png"
	},
	"/__grok/install/styles.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1a3d-VUsWOMAheo1/P30EqU5qaIkyvIQ\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 6717,
		"path": "../public/__grok/install/styles.css"
	},
	"/__grok/install/assets/homescreen/glass-puzzle.svg": {
		"type": "image/svg+xml",
		"etag": "\"713-AP2wG8KChAGjse1Fn+f/+vDN+sQ\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 1811,
		"path": "../public/__grok/install/assets/homescreen/glass-puzzle.svg"
	},
	"/__grok/install/assets/homescreen/glass-share.svg": {
		"type": "image/svg+xml",
		"etag": "\"954-jb3ATcKjqgMOYrA/4w1v21j0Jvg\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 2388,
		"path": "../public/__grok/install/assets/homescreen/glass-share.svg"
	},
	"/__grok/install/assets/homescreen/logo-grok.svg": {
		"type": "image/svg+xml",
		"etag": "\"423-5mXO+yh9KW40jM3to5JlWPhxNK8\"",
		"mtime": "2026-11-30T16:58:50.236Z",
		"size": 1059,
		"path": "../public/__grok/install/assets/homescreen/logo-grok.svg"
	},
	"/__grok/install/assets/homescreen/ob-ipad.png": {
		"type": "image/png",
		"etag": "\"18dd3-wlRwrpmBImStuiu+4poVz7ANin4\"",
		"mtime": "2026-11-30T16:58:50.240Z",
		"size": 101843,
		"path": "../public/__grok/install/assets/homescreen/ob-ipad.png"
	},
	"/__grok/install/assets/homescreen/ob-phone.png": {
		"type": "image/png",
		"etag": "\"194bc-oZradWHIHO68q2glHU0Gk5ttpWA\"",
		"mtime": "2026-11-30T16:58:50.240Z",
		"size": 103612,
		"path": "../public/__grok/install/assets/homescreen/ob-phone.png"
	},
	"/__grok/install/assets/homescreen/plus.svg": {
		"type": "image/svg+xml",
		"etag": "\"961-sSBPunx/13vbMNAlPxb7UeO3l3A\"",
		"mtime": "2026-11-30T16:58:50.240Z",
		"size": 2401,
		"path": "../public/__grok/install/assets/homescreen/plus.svg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region scripts/install-page.html?raw
var install_page_default = "<!DOCTYPE html>\n<html lang=\"en\" class=\"device-desktop\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, viewport-fit=cover\"\n    />\n    <meta name=\"color-scheme\" content=\"dark\" />\n    <meta name=\"theme-color\" content=\"#000000\" />\n    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"{{APP_NAME}}\" />\n    <title>Add {{APP_NAME}} to your Home Screen</title>\n    <link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\" />\n    <link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\" />\n    <link rel=\"stylesheet\" href=\"/__grok/install/styles.css\" />\n    <script>\n      (function () {\n        var ua = navigator.userAgent || \"\";\n        var touch = navigator.maxTouchPoints || 0;\n        var isiPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);\n        var isiPhone = /iPhone|iPod/.test(ua);\n        var isIOS = isiPhone || isiPad;\n        var isAndroid = /Android/i.test(ua);\n        var isAndroidPhone = isAndroid && /Mobile/i.test(ua);\n        var isAndroidTablet = isAndroid && !/Mobile/i.test(ua);\n        var minSide = Math.min(screen.width || 0, screen.height || 0);\n        var maxSide = Math.max(screen.width || 0, screen.height || 0);\n\n        var type = \"desktop\";\n        if (isiPhone) type = \"phone\";\n        else if (isiPad || isAndroidTablet) type = \"tablet\";\n        else if (isAndroidPhone) type = \"phone\";\n        else if (touch > 0 && minSide > 0 && minSide <= 500) type = \"phone\";\n        else if (touch > 0 && minSide > 500 && maxSide <= 1400) type = \"tablet\";\n\n        var iosMajor = null;\n        var osToken = null;\n        var safariToken = null;\n        var iphoneOs = ua.match(/iPhone OS (\\d+)[._]/);\n        var ipadOs = ua.match(/CPU OS (\\d+)[._](\\d+) like Mac OS X/);\n        var safariVer = ua.match(/Version\\/(\\d+)[._]/);\n        if (iphoneOs) osToken = parseInt(iphoneOs[1], 10);\n        else if (ipadOs) osToken = parseInt(ipadOs[1], 10);\n        if (isIOS && safariVer) safariToken = parseInt(safariVer[1], 10);\n        if (osToken != null || safariToken != null) {\n          iosMajor = Math.max(osToken || 0, safariToken || 0);\n        }\n\n        var root = document.documentElement;\n        var classes = [\"device-\" + type];\n        if (iosMajor != null) {\n          root.dataset.ios = String(iosMajor);\n          classes.push(iosMajor >= 27 ? \"ios-27-plus\" : \"ios-below-27\");\n        }\n        root.className = classes.join(\" \");\n      })();\n    <\/script>\n  </head>\n  <body>\n    <div class=\"page\">\n      <header class=\"powered\" aria-label=\"Powered by Grok\">\n        <span class=\"powered-by\">Powered by</span>\n        <span class=\"powered-brand\">\n          <img\n            class=\"grok-logo\"\n            src=\"/__grok/install/assets/homescreen/logo-grok.svg\"\n            width=\"14\"\n            height=\"14\"\n            alt=\"\"\n          />\n          <span class=\"powered-grok\">Grok</span>\n        </span>\n      </header>\n\n      <main class=\"content\">\n        <div class=\"ob\" aria-hidden=\"true\">\n          <img\n            class=\"ob-img ob-phone\"\n            src=\"/__grok/install/assets/homescreen/ob-phone.png\"\n            width=\"338\"\n            height=\"294\"\n            alt=\"\"\n          />\n          <img\n            class=\"ob-img ob-ipad\"\n            src=\"/__grok/install/assets/homescreen/ob-ipad.png\"\n            width=\"634\"\n            height=\"294\"\n            alt=\"\"\n          />\n        </div>\n\n        <section class=\"copy\">\n          <h1>Add {{APP_NAME}} to your&nbsp;Home&nbsp;Screen</h1>\n\n          <div class=\"steps\">\n            <p class=\"step step-tap step-ios27\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-puzzle.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar, then</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar, then</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n            </p>\n\n            <p class=\"step step-tap step-ios-legacy\">\n              <span class=\"muted\">Tap</span>\n              <span class=\"glass glass--icon\" aria-hidden=\"true\">\n                <img src=\"/__grok/install/assets/homescreen/glass-share.svg\" width=\"24\" height=\"24\" alt=\"\" />\n              </span>\n              <span class=\"muted loc loc-phone\">in the bottom bar</span>\n              <span class=\"muted loc loc-ipad\">in the tool bar</span>\n            </p>\n\n            <p class=\"step step-select\">\n              <span class=\"muted\">Select</span>\n              <span class=\"add-label\">\n                <img\n                  class=\"plus-icon\"\n                  src=\"/__grok/install/assets/homescreen/plus.svg\"\n                  width=\"16\"\n                  height=\"16\"\n                  alt=\"\"\n                />\n                <span class=\"add-text\">Add to Home Screen</span>\n              </span>\n            </p>\n          </div>\n        </section>\n      </main>\n\n      <main class=\"content content-desktop\">\n        <section class=\"copy\">\n          <h1>Open this link on your iPhone&nbsp;or&nbsp;iPad</h1>\n          <p class=\"desktop-note\">\n            This page shows how to add {{APP_NAME}} to an iOS Home Screen.\n          </p>\n          <a class=\"desktop-open\" href=\"{{APP_URL}}\">Open {{APP_NAME}}</a>\n        </section>\n      </main>\n    </div>\n  </body>\n</html>\n";
//#endregion
//#region \0virtual:grok-og-identity
var grokOgIdentity = { "site": {
	"title": "جادوی پرامپت",
	"card": "custom",
	"color": "0F5C38",
	"image": "/og.jpg"
} };
//#endregion
//#region scripts/grok-pwa-shared.mjs
/**
* Single source of truth for platform head chrome (PWA, extensions.js, OG),
* shared by the Vite plugin and Nitro middleware. Plain ESM so `node --test`
* and the Nitro bundler can both consume it.
*/
var DEFAULT_APP_NAME = "Grok App";
var OG_SITE_REL_PATH = "src/lib/og/site.json";
var SHARE_META_KEYS = /* @__PURE__ */ new Set([
	"og:title",
	"og:description",
	"og:image",
	"og:image:width",
	"og:image:height",
	"og:type",
	"og:url",
	"og:site_name",
	"twitter:card",
	"twitter:title",
	"twitter:image",
	"twitter:description",
	"x:game:image",
	"x:game:image:width",
	"x:game:image:height"
]);
function escapeHtml(value) {
	return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
/** Inverse of escapeHtml. Decode &amp; last so a single pass undoes one encode. */
function unescapeHtml(value) {
	return String(value).replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", "\"").replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}
/** 6-digit hex for the og.grok.me placeholder, or "" if site.color is missing/invalid. */
function placeholderCardColor(site = {}) {
	const raw = String(site.color ?? "").trim();
	const hex = raw.startsWith("#") ? raw.slice(1) : raw;
	return /^[0-9a-fA-F]{6}$/.test(hex) ? hex : "";
}
/**
* "wild-race.grok.me" → "Wild Race". Only published app hosts encode the
* display name in the first label. Preview / guest hosts are image origins
* only — slugifying them produced internal names like "Hds Abc 3000 Xy".
*/
function appNameFromHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host.endsWith(".grok.me")) return DEFAULT_APP_NAME;
	const slug = host.split(".")[0] ?? "";
	if (!slug || slug === "www" || !/^[a-z0-9-]{1,63}$/.test(slug)) return DEFAULT_APP_NAME;
	return slug.split("-").filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ") || "Grok App";
}
/** True for Vercel system domains. Envoy rewrites origin Host to these; they SSO-protect `/og.jpg`. */
function isVercelSystemHost(host) {
	return host === "vercel.app" || host.endsWith(".vercel.app") || host === "vercel.com" || host.endsWith(".vercel.com");
}
/** Hostname suitable for absolute og:image URLs. Preview guests (X-Forwarded-Host) are allowed. */
function publicAppHost(hostHeader) {
	const host = String(hostHeader ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
	if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
	if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
	if (isVercelSystemHost(host)) return "";
	return host;
}
/**
* Published apps always use `VITE_PUBLIC_HOSTNAME` (the grok.me host the
* deployer injects). Live preview has no such env, so fall back to the
* request host / X-Forwarded-Host. Never prefer request Host on a published
* app — Envoy rewrites it to `*.vercel.app`.
*/
function resolvePublicHost(hostHeader) {
	return publicAppHost(process.env?.VITE_PUBLIC_HOSTNAME) || publicAppHost(hostHeader);
}
function isInstallQuery(url) {
	const query = String(url ?? "").split("?", 2)[1] ?? "";
	const params = new URLSearchParams(query);
	const install = params.get("install");
	const platform = (params.get("platform") ?? "").toLowerCase();
	return (install === "1" || install === "true") && platform === "ios";
}
/** Paths that can carry an app document (vs assets / API / internals). */
function isDocumentPath(pathname) {
	const path = String(pathname ?? "");
	return !path.startsWith("/__grok/") && !path.startsWith("/api/") && !path.startsWith("/@") && !path.startsWith("/node_modules") && !/\.[a-z0-9]+$/i.test(path);
}
function acceptsHtml(accept) {
	const value = String(accept ?? "");
	return value === "" || value.includes("text/html") || value.includes("*/*");
}
/** The same URL without the install-tutorial params (used as the app link). */
function stripInstallParams(url) {
	const [path = "/", query = ""] = String(url ?? "/").split("?", 2);
	const params = new URLSearchParams(query);
	params.delete("install");
	params.delete("platform");
	const rest = params.toString();
	return rest ? `${path}?${rest}` : path;
}
function renderInstallPageHtml(template, { host, url } = {}) {
	return String(template).replaceAll("{{APP_NAME}}", escapeHtml(appNameFromHost(host))).replaceAll("{{APP_URL}}", escapeHtml(stripInstallParams(url)));
}
function renderWebManifest(hostHeader) {
	const name = appNameFromHost(hostHeader);
	return JSON.stringify({
		name,
		short_name: name,
		id: "/",
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#000000",
		theme_color: "#000000",
		icons: [{
			src: "/__grok/icon-180.png",
			sizes: "180x180",
			type: "image/png"
		}]
	}, null, 2);
}
function grokPwaHeadTags(appName = DEFAULT_APP_NAME) {
	return [
		["manifest", "<link rel=\"manifest\" href=\"/__grok/manifest.webmanifest\">"],
		["apple-touch-icon", "<link rel=\"apple-touch-icon\" href=\"/__grok/icon-180.png\">"],
		["apple-mobile-web-app-title", `<meta name="apple-mobile-web-app-title" content="${escapeHtml(appName)}">`],
		["apple-mobile-web-app-status-bar-style", "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">"],
		["theme-color", "<meta name=\"theme-color\" content=\"#000000\">"]
	];
}
var GROK_EXTENSIONS_SCRIPT_SRC = "https://grok.com/grok-app-builder/extensions.js";
function readGrokProjectId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_PROJECT_ID : "";
	return String(fromProcess ?? "").trim();
}
function readGrokExtensionsEnabled() {
	const fromProcess = typeof process !== "undefined" ? process.env?.VITE_GROK_EXTENSIONS : "";
	return String(fromProcess ?? "").trim() !== "0";
}
function readXCreator() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR : "";
	return String(fromProcess ?? "").trim();
}
function readXCreatorId() {
	const fromProcess = typeof process !== "undefined" ? process.env?.X_CREATOR_ID : "";
	return String(fromProcess ?? "").trim();
}
function grokXCreatorHeadTags(creator = readXCreator(), creatorId = readXCreatorId()) {
	const name = String(creator ?? "").trim();
	const id = String(creatorId ?? "").trim();
	if (!name || !id) return [];
	return [`<meta property="x:creator" content="${escapeHtml(name)}">`, `<meta property="x:creator:id" content="${escapeHtml(id)}">`];
}
/** Platform "Created with Grok" banner — injected into every HTML document. */
function grokExtensionsHeadTags(projectId = readGrokProjectId()) {
	const id = escapeHtml(projectId);
	const tags = [];
	if (projectId) tags.push(`<meta name="grok-project-id" content="${id}">`);
	if (!readGrokExtensionsEnabled()) return tags;
	tags.push(`<script src="${GROK_EXTENSIONS_SCRIPT_SRC}"${projectId ? ` data-project-id="${id}"` : ""} defer><\/script>`);
	return tags;
}
function readOgSite(cwd = process.cwd()) {
	try {
		const raw = readFileSync(join(cwd, OG_SITE_REL_PATH), "utf8");
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
	} catch {
		return {};
	}
}
/** Public path of an on-disk share card, or "" if neither file exists. */
function ogCardPublicPath(cwd = process.cwd()) {
	if (existsSync(join(cwd, "public/og.jpg"))) return "/og.jpg";
	if (existsSync(join(cwd, "public/og.png"))) return "/og.png";
	return "";
}
function detectCustomOgCard(cwd = process.cwd(), site = {}) {
	if (ogCardPublicPath(cwd)) return true;
	return siteHasCustomCard(site) || Boolean(String(site.image ?? "").trim());
}
/** Snapshot for Vite/Nitro to bake into the server bundle (Vercel has no workspace FS). */
function snapshotOgIdentity(cwd = process.cwd()) {
	const site = { ...readOgSite(cwd) };
	const disk = ogCardPublicPath(cwd);
	if (disk) {
		site.card = "custom";
		site.image = disk;
	} else {
		if (siteHasCustomCard(site)) delete site.card;
		if (site.image) delete site.image;
	}
	if (existsSync(join(cwd, "public/x-banner.jpg"))) site.banner = site.banner || "/x-banner.jpg";
	return { site };
}
function ogServiceUrl() {
	return (String(process.env?.VITE_OG_SERVICE_URL ?? "").trim() || "https://og.grok.me").replace(/\/+$/, "");
}
function titleFromDocument(html) {
	const match = String(html ?? "").match(/<title\b[^>]*>([^<]*)<\/title>/i);
	return match ? unescapeHtml(match[1]).trim() : "";
}
function resolveOgTitle(site = {}, appName = DEFAULT_APP_NAME, host = "", documentTitle = "") {
	const fromSite = String(site.title ?? "").trim();
	if (fromSite) return fromSite;
	const fromDoc = String(documentTitle ?? "").trim();
	if (fromDoc) return fromDoc;
	const fromHost = appNameFromHost(host);
	if (fromHost && fromHost !== "Grok App") return fromHost;
	return String(appName ?? "").trim() || "Grok App";
}
function siteHasCustomCard(site = {}) {
	return String(site.card ?? "").toLowerCase() === "custom";
}
/**
* Preview: public/og.jpg|png on disk.
* Vercel: the bake (`card=custom` / `image`) because the function cannot stat public/.
* Otherwise empty — caller emits the og.grok.me placeholder.
*/
function resolveOgCardAsset(site = {}, cwd = process.cwd()) {
	return ogCardPublicPath(cwd) || (detectCustomOgCard(cwd, site) ? String(site.image ?? "").trim() || "/og.jpg" : "");
}
/** Stamp `card=custom` when public/og.jpg or public/og.png is on disk. */
function applyCustomCardFromFs(site, cwd) {
	const disk = ogCardPublicPath(cwd);
	if (!disk) return site;
	return {
		...site,
		card: "custom",
		image: disk
	};
}
function grokOgHeadTags({ host = "", appName = DEFAULT_APP_NAME, site = {}, documentTitle = "", cwd = process.cwd() } = {}) {
	const title = resolveOgTitle(site, appName, host, documentTitle);
	const publicHost = resolvePublicHost(host);
	const tags = [`<meta name="twitter:card" content="summary_large_image">`, `<meta property="og:title" content="${escapeHtml(title)}">`];
	const description = String(site.description ?? "").trim();
	if (description) tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
	if (String(site.type ?? "").toLowerCase() === "x:game") tags.push(`<meta property="og:type" content="x:game">`);
	if (publicHost) {
		const asset = resolveOgCardAsset(site, cwd);
		const custom = Boolean(asset);
		let image = custom ? `https://${publicHost}${asset.startsWith("/") ? asset : `/${asset}`}` : `${ogServiceUrl()}/v1/card.png?host=${encodeURIComponent(publicHost)}&title=${encodeURIComponent(title)}`;
		const color = !custom ? placeholderCardColor(site) : "";
		if (color) image += `&color=${encodeURIComponent(color)}`;
		tags.push(`<meta property="og:image" content="${escapeHtml(image)}">`);
		tags.push(`<meta property="og:image:width" content="1200">`);
		tags.push(`<meta property="og:image:height" content="630">`);
		const banner = String(site.banner ?? "").trim();
		if (banner) {
			const bannerUrl = `https://${publicHost}${banner.startsWith("/") ? banner : `/${banner}`}`;
			tags.push(`<meta property="x:game:image" content="${escapeHtml(bannerUrl)}">`);
			tags.push(`<meta property="x:game:image:width" content="1200">`);
			tags.push(`<meta property="x:game:image:height" content="264">`);
		}
	}
	return tags;
}
function stripGrokExtensionsScript(html) {
	return String(html).replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*\/grok-app-builder\/extensions\.js[^"']*["'][^>]*>\s*<\/script>/gi, "");
}
function stripShareMetaTags(html) {
	return String(html).replace(/<meta\b[^>]*>/gi, (tag) => {
		const attrs = [...tag.matchAll(/\b(?:property|name)\s*=\s*["']([^"']+)["']/gi)];
		for (const match of attrs) if (SHARE_META_KEYS.has(String(match[1]).toLowerCase())) return "";
		return tag;
	});
}
function insertAfterHeadOpen(html, snippet) {
	if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (open) => `${open}${snippet}`);
	if (/<html\b[^>]*>/i.test(html)) return html.replace(/<html\b[^>]*>/i, (open) => `${open}<head>${snippet}</head>`);
	return `<!doctype html><html><head>${snippet}</head>${html}`;
}
function insertBeforeHeadClose(html, snippet) {
	if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}</head>`);
	return insertAfterHeadOpen(html, snippet);
}
function normalizeHeadContext(ctx = {}) {
	const cwd = ctx.cwd ?? process.cwd();
	const site = applyCustomCardFromFs(ctx.site !== void 0 ? ctx.site : snapshotOgIdentity(cwd).site, cwd);
	return {
		appName: resolveOgTitle(site, ctx.appName ?? "Grok App", ctx.host ?? ""),
		projectId: ctx.projectId ?? readGrokProjectId(),
		creator: ctx.creator ?? readXCreator(),
		creatorId: ctx.creatorId ?? readXCreatorId(),
		host: ctx.host ?? "",
		cwd,
		site
	};
}
function injectGrokPwaHead(html, ctx = {}) {
	if (typeof html !== "string") return html;
	const { site, projectId, creator, creatorId, host, cwd } = normalizeHeadContext(ctx);
	const documentTitle = titleFromDocument(html);
	const appName = resolveOgTitle(site, ctx.appName ?? "Grok App", host, documentTitle);
	let next = stripShareMetaTags(html);
	if (!readGrokExtensionsEnabled()) next = stripGrokExtensionsScript(next);
	const missing = grokPwaHeadTags(appName).filter(([key]) => {
		if (key === "manifest") return !next.includes("href=\"/__grok/manifest.webmanifest\"");
		if (key === "apple-touch-icon") return !next.includes("href=\"/__grok/icon-180.png\"");
		return !next.includes(`name="${key}"`);
	}).map(([, tag]) => tag);
	next = insertAfterHeadOpen(next, grokOgHeadTags({
		host,
		appName,
		site,
		documentTitle,
		cwd
	}).join(""));
	if (readGrokExtensionsEnabled() && !next.includes("/grok-app-builder/extensions.js")) missing.push(...grokExtensionsHeadTags(projectId));
	else if (projectId && !next.includes("name=\"grok-project-id\"")) missing.push(`<meta name="grok-project-id" content="${escapeHtml(projectId)}">`);
	if (projectId && !next.includes("property=\"grok:app_id\"") && !next.includes("property='grok:app_id'")) missing.push(`<meta property="grok:app_id" content="${escapeHtml(projectId)}">`);
	const creatorTags = grokXCreatorHeadTags(creator, creatorId);
	if (creatorTags.length > 0) {
		if (!(next.includes("property=\"x:creator\" content=") || next.includes("property='x:creator' content="))) missing.push(creatorTags[0]);
		if (!next.includes("property=\"x:creator:id\"")) missing.push(creatorTags[1]);
	}
	if (missing.length === 0) return next;
	return insertBeforeHeadClose(next, missing.join(""));
}
function findHeadClose(buf) {
	return buf.toString("latin1").search(/<\/head>/i);
}
/**
* Streaming head injector: buffers only until `</head>` (ASCII marker; never
* appears inside a UTF-8 continuation byte), overwrites share-card metas,
* then passes later chunks through so streaming SSR keeps streaming.
*/
function createHeadInjector(ctx = {}) {
	const normalized = normalizeHeadContext(ctx);
	/** @type {Buffer[]} */
	let pending = [];
	let done = false;
	const apply = (html) => injectGrokPwaHead(html, {
		appName: normalized.appName,
		projectId: normalized.projectId,
		creator: normalized.creator,
		creatorId: normalized.creatorId,
		host: normalized.host,
		cwd: normalized.cwd,
		site: normalized.site
	});
	return {
		/** @param {Uint8Array | string} chunk @returns {Buffer[]} chunks ready to emit */
		push(chunk) {
			const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			if (done) return [buf];
			pending.push(buf);
			const joined = Buffer.concat(pending);
			const at = findHeadClose(joined);
			if (at === -1) return [];
			done = true;
			pending = [];
			const closeLen = joined.toString("latin1", at).match(/^<\/head>/i)[0].length;
			const head = apply(joined.subarray(0, at + closeLen).toString("utf8"));
			return [Buffer.concat([Buffer.from(head, "utf8"), joined.subarray(at + closeLen)])];
		},
		/** @returns {Buffer[]} whatever is still buffered (no `</head>` seen) */
		flush() {
			if (done || pending.length === 0) return [];
			const rest = Buffer.concat(pending);
			pending = [];
			done = true;
			return [Buffer.from(apply(rest.toString("utf8")), "utf8")];
		}
	};
}
//#endregion
//#region server/middleware/grok-pwa.ts
/**
* Deployed-app (Nitro) half of the platform PWA chrome. Auto-registered as
* global h3 middleware because vite.config.ts sets `serverDir: "./server"` —
* without that option Nitro v3 never scans this directory.
*
* - `?install=1&platform=ios` on a document path → the Home Screen tutorial,
*   bundled into the server build via `?raw` (the public/ directory is CDN
*   static output on Vercel and not readable from the function).
* - `/__grok/manifest.webmanifest` → per-app-named manifest (kept out of
*   public/ so this dynamic response is the only one).
* - Other HTML documents → stream-inject PWA + OG head tags at `</head>`.
*   OG identity is baked via `virtual:grok-og-identity` at `vite build`
*   (this function cannot read `src/lib/og/site.json` or `public/og.jpg`).
*   This must be a middleware transforming `next()`: h3 discards the `response`
*   runtime hook's return value, and `render:html` does not exist in Nitro v3.
*/
function requestHost(event) {
	return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}
function injectHeadStreaming(response, host) {
	const injector = createHeadInjector({
		host,
		site: grokOgIdentity.site
	});
	const transformed = response.body.pipeThrough(new TransformStream({
		transform(chunk, controller) {
			for (const out of injector.push(chunk)) controller.enqueue(out);
		},
		flush(controller) {
			for (const out of injector.flush()) controller.enqueue(out);
		}
	}));
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	return new Response(transformed, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function grokPwaMiddleware(event, next) {
	if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
	const path = event.url.pathname;
	const urlWithQuery = path + event.url.search;
	if (path === "/__grok/manifest.webmanifest" || path === "/__grok/manifest.json") return new Response(renderWebManifest(requestHost(event)), { headers: {
		"content-type": "application/manifest+json; charset=utf-8",
		"cache-control": "no-cache"
	} });
	if (isInstallQuery(urlWithQuery) && isDocumentPath(path) && acceptsHtml(event.req.headers.get("accept"))) {
		const html = renderInstallPageHtml(install_page_default, {
			host: requestHost(event),
			url: urlWithQuery
		});
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-cache"
		} });
	}
	if (!isDocumentPath(path)) return next();
	const result = await next();
	if (result instanceof Response && result.body && String(result.headers.get("content-type") ?? "").includes("text/html") && !result.headers.get("content-encoding")) return injectHeadStreaming(result, requestHost(event));
	return result;
}
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_IO091Z = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_IO091Z
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default), toEventHandler(grokPwaMiddleware)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
