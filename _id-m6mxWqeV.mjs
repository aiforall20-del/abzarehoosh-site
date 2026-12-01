import { o as __toESM } from "./_runtime.mjs";
import { a as prompts, n as packById } from "./_ssr/catalog-Drfp2Mbs.mjs";
import { S as require_jsx_runtime, Z as require_react, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { o as Route$3 } from "./_ssr/router-D_VYKpoa.mjs";
import { n as SiteFrame } from "./_ssr/site-chrome-BvUwL_lO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-m6mxWqeV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PromptPage() {
	const item = Route$3.useLoaderData();
	const pack = packById(item.packId);
	const related = prompts.filter((prompt) => prompt.category === item.category && prompt.id !== item.id).slice(0, 4);
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-[1100px] px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-ok",
				children: item.category
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-[1.7rem] font-black",
				children: item.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: `/prompts/${item.id}.jpg`,
				alt: "",
				className: "mt-3 h-52 w-full rounded-[20px] object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				dir: "ltr",
				className: "mt-4 overflow-x-auto rounded-2xl bg-bg p-3 text-left font-mono text-sm",
				children: item.text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: async () => {
					await navigator.clipboard.writeText(item.text);
					setCopied(true);
				},
				className: "mt-3 min-h-11 rounded-full bg-accent px-4 font-bold text-on-accent",
				children: copied ? "کپی شد" : "کپی پرامپت"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 font-extrabold",
				children: "با کدام ابزار؟"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				item.tool,
				". ",
				item.fromIran ? "از ایران معمولاً باز می‌شود، ولی اگر صفحه نیامد همان روز ابزار را عوض کن." : "ممکن است با محدودیت باز شود."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-extrabold",
				children: "توضیح"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: item.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-extrabold",
				children: "اگر نتیجه خوب نشد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: item.fix
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 font-extrabold",
				children: "پرامپت مشابه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 grid gap-2",
				children: related.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/prompts/$id",
					params: { id: prompt.id },
					className: "flex min-h-12 items-center rounded-2xl border border-line px-3 font-bold",
					children: prompt.title
				}) }, prompt.id))
			}),
			pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/shop/$id",
				params: { id: pack.id },
				className: "mt-4 block rounded-[20px] border border-gold/40 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-gold",
					children: "پک مرتبط"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block font-extrabold",
					children: pack.title
				})]
			}) : null
		]
	}) });
}
//#endregion
export { PromptPage as component };
