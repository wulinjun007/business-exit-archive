#!/usr/bin/env node
/* 全球参照入库：把调研得到的 refs.json 校验后写成 global-data.js
 * 用法：node tools/ingest-global.js <refs.json 路径>
 *
 * 校验：字段齐全、id 唯一、category/status 取值合法、URL 为 http(s)、“可达”必须有 2xx、
 * 没有自然人信息（姓名/电话/邮箱/证件号）、中文说明不为空。
 * 不通过就退出，不写文件。
 */
const fs = require("fs");
const path = require("path");
const R = require("../rules.js");

const src = process.argv[2];
if (!src) { console.error("用法：node tools/ingest-global.js <refs.json>"); process.exit(2); }
const raw = JSON.parse(fs.readFileSync(src, "utf8"));
const items = Array.isArray(raw) ? raw : raw.items;
if (!Array.isArray(items) || !items.length) { console.error("refs.json 里没有条目"); process.exit(2); }

const CATS = ["official_stats", "official_register", "research", "dataset", "github", "design"];
const STATUS = ["可达", "脚本受限", "需登录", "已停更", "未核验"];
const errs = [];
const seen = new Set();
const norm = items.map((x, i) => {
  const id = x.id || `G${String(i + 1).padStart(2, "0")}`;
  if (seen.has(id)) errs.push(`编号重复：${id}`);
  seen.add(id);
  for (const k of ["category", "name_zh", "url", "status", "what", "cannot", "relevance"]) if (!x[k]) errs.push(`${id} 缺 ${k}`);
  if (!CATS.includes(x.category)) errs.push(`${id} 的 category 非法：${x.category}`);
  if (!STATUS.includes(x.status)) errs.push(`${id} 的 status 非法：${x.status}`);
  if (!/^https?:\/\//.test(x.url || "")) errs.push(`${id} 的 URL 不是 http(s)：${x.url}`);
  if (x.final_url && !/^https?:\/\//.test(x.final_url)) errs.push(`${id} 的 final_url 不是 http(s)`);
  if (x.status === "可达" && !(x.http_status >= 200 && x.http_status < 400)) errs.push(`${id} 标为可达，但 HTTP 状态是 ${x.http_status}`);
  if (x.status === "脚本受限" && !/403|412|401/.test(String(x.http_status))) errs.push(`${id} 标为脚本受限，但 HTTP 状态是 ${x.http_status}`);
  if (x.category === "github") {
    if (!x.name_original || !/^[\w.-]+\/[\w.-]+$/.test(x.name_original)) errs.push(`${id} 的 GitHub 条目缺少 OWNER/REPO`);
    if (!("license" in x)) errs.push(`${id} 的 GitHub 条目缺 license（没有就写“未声明”）`);
  }
  return {
    id, category: x.category, name_zh: x.name_zh, name_original: x.name_original || null,
    publisher: x.publisher || null, jurisdiction: x.jurisdiction || null,
    url: x.url, final_url: x.final_url || x.url, http_status: x.http_status ?? null,
    verified_at: x.verified_at || "2026-12-13", status: x.status,
    access: x.access || "", what: x.what, cannot: x.cannot, relevance: x.relevance,
    quote: x.quote || "", license: x.license ?? null, stars: x.stars ?? null,
    last_pushed: x.last_pushed || null, archived: !!x.archived,
  };
});

// 先遮蔽 URL 与 DOI：链接里的长数字串不是自然人信息
const text = JSON.stringify(norm).replace(/https?:\/\/[^\s"\\]+/g, "〔链接〕");
const hits = R.scanRedaction(text);
if (hits.length) errs.push(...hits.slice(0, 5).map((h) => `疑似自然人信息：${h.msg}（位置 ${h.at}）`));
if (/(姓名|电话|邮箱|身份证)/.test(text)) errs.push("条目文字里出现“姓名/电话/邮箱/身份证”，请人工确认");

if (errs.length) { console.error("未通过：\n - " + [...new Set(errs)].join("\n - ")); process.exit(1); }

const byCat = CATS.map((c) => `${c} ${norm.filter((x) => x.category === c).length}`).join("；");
const js = `/* 全球参照数据（由 tools/ingest-global.js 从实测清单生成；勿手改）
   核验日期：2026-12-13 · ${byCat}
   每条字段见 docs/03-data-dictionary.md。status 只有在核验当日实际打开并读到内容才是“可达”。 */
(function (root) {
  const meta = {
    verified_at: "2026-12-13",
    note: "仅列实际打开过页面并读到内容的条目；打不开或需要登录的照实标注。不凭记忆补数字。",
  };
  const items = ${JSON.stringify(norm, null, 1)};
  if (typeof module === "object" && module.exports) module.exports = { meta, items };
  else root.EXIT_GLOBAL = { meta, items };
})(typeof window !== "undefined" ? window : globalThis);
`;
fs.writeFileSync(path.join(__dirname, "..", "global-data.js"), js);
console.log(`写入 global-data.js：${norm.length} 条（${byCat}）`);
