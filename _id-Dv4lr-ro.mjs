import { a as prompts } from "./_ssr/catalog-Drfp2Mbs.mjs";
import { S as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as Route$1 } from "./_ssr/router-D_VYKpoa.mjs";
import { n as SiteFrame } from "./_ssr/site-chrome-BvUwL_lO.mjs";
import { n as toman, t as faNum } from "./_ssr/fa-BwmhFnkw.mjs";
import { t as Checkout } from "./_ssr/checkout-CD691z7r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-Dv4lr-ro.js
var import_jsx_runtime = require_jsx_runtime();
function PackPage() {
	const pack = Route$1.useLoaderData();
	const samples = prompts.filter((item) => item.packId === pack.id).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, {
		hideNav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-[1100px] px-4 py-6 pb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-gold",
					children: [faNum(pack.count), " پرامپت"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-[1.7rem] font-black",
					children: pack.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: pack.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-3xl font-black text-gold",
					children: toman(pack.price)
				}),
				pack.compareAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-faint line-through",
					children: faNum(pack.compareAt.toLocaleString("en-US"))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2",
					children: samples.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/prompts/$id",
						params: { id: item.id },
						className: "block rounded-2xl border border-line p-3",
						children: item.title
					}) }, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkout, {
					product: pack.title,
					base: pack.price
				})
			]
		})
	});
}
//#endregion
export { PackPage as component };
