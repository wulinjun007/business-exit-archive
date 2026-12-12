#!/usr/bin/env node
/* 经营退出档案 · 证据台账导出
 * 用法：node tools/export-ledger.js
 * 从 data.js 导出 CSV 到 evidence/，供编辑用表格软件复核、批注。
 * CSV 是派生物：修改请改 data.js，再重新导出。
 */
const fs = require("fs");
const path = require("path");
const data = require("../data.js");

const cell = (v) => {
  if (v == null) return "";
  const s = Array.isArray(v) ? v.join("；") : typeof v === "object" ? JSON.stringify(v) : String(v);
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const write = (name, header, rows) => {
  const body = [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  fs.writeFileSync(path.join(__dirname, "..", "evidence", name), "\ufeff" + body + "\r\n");
  console.log(`${name}  ${rows.length} 行`);
};

fs.mkdirSync(path.join(__dirname, "..", "evidence"), { recursive: true });
const out = path.join(__dirname, "..", "evidence");

write("sources.csv",
  ["编号", "标题", "发布者", "发布者类别", "来源层级", "文书日期", "公开日期", "核验日期", "原文状态", "独立来源组", "链接", "PDF", "备注"],
  data.sources.map((s) => [s.id, s.title, s.publisher, s.publisher_type, s.tier, s.doc_date, s.published_at, s.verified_at, s.access, s.independent_group, s.url, s.pdf_url, s.note]));

write("subjects.csv",
  ["编号", "名称", "类型", "记录种类", "行业", "地域", "经营模式", "证据等级", "所属品牌", "最近核查", "一句话状态", "经营状态", "登记状态", "司法程序", "案号", "经济结果"],
  data.subjects.map((s) => [s.id, s.name, s.type, s.record_kind, s.industry, s.region, s.business_model, s.evidence_level, s.brand, s.last_checked, s.summary,
    s.status.operating.value, s.status.registration.value, s.status.judicial.value, s.status.judicial.case_no, s.status.economic.value]));

write("events.csv",
  ["编号", "主体", "日期", "排序日期", "时间精度", "事件类型", "判断类型", "摘要", "法院", "案号", "适用规则", "法域", "来源", "定位", "原文摘录", "已脱敏"],
  data.events.map((e) => [e.id, e.subject, e.date, e.sort_date, e.precision, e.type, e.claim_type, e.summary, e.legal && e.legal.court, e.legal && e.legal.case_no, e.legal && e.legal.rule, e.legal && e.legal.jurisdiction,
    ...((e.evidence[0] || {}).source ? [e.evidence[0].source, e.evidence[0].locator, e.evidence[0].quote, e.evidence[0].redacted ? "是" : ""] : ["", "", "", ""])]));

write("claims.csv",
  ["编号", "主体", "判断类型", "判断内容", "支持材料", "反对材料", "证明范围", "未知项", "重算"],
  data.claims.map((c) => [c.id, c.subject, c.type, c.text, c.supports, c.contradicts, c.scope, c.unknowns, (c.derived || []).map((d) => `${d.label}：${d.calc} = ${d.result}`)]));

write("causings.csv",
  ["编号", "主体", "原因", "所属组", "判断类型", "编码内容", "依据", "证明范围", "未知项"],
  (data.causings || []).map((c) => {
    const groups = ((data.cause_taxonomy || {}).groups || []);
    let gname = "", cname = "";
    for (const g of groups) for (const x of g.causes) if (x.id === c.cause) { gname = g.name; cname = `${x.id} ${x.name}`; }
    return [c.id, c.subject, c.cause ? cname : "（未归类）", gname, c.type, c.text, c.evidence, c.scope, c.unknowns];
  }));

write("lessons.csv",
  ["编号", "标题", "副题", "依据强度", "适用范围", "不能说明什么", "检查项数"],
  (data.lessons || []).map((l) => [l.id, l.title, l.kicker, l.strength, l.conditions, l.cannot, (l.checklist || []).length]));

write("global.csv",
  ["编号", "类别", "名称", "原名", "发布者", "法域", "状态", "HTTP", "核验日期", "链接", "许可证", "星标", "最近推送", "对本站的用处"],
  ((require("../global-data.js").items) || []).map((x) => [x.id, x.category, x.name_zh, x.name_original, x.publisher, x.jurisdiction, x.status, x.http_status, x.verified_at, x.final_url || x.url, x.license, x.stars, x.last_pushed, x.relevance]));

const readme = `# 证据台账（派生物）

这些 CSV 由 \`node tools/export-ledger.js\` 从 \`data.js\` 导出，请勿直接修改。
核查基准日：${data.meta.as_of}

| 文件 | 内容 | 行数 |
|---|---|---|
| sources.csv | 每个来源的发布者、层级、日期、原文状态、链接 | ${data.sources.length} |
| subjects.csv | 每个主体的四类状态、证据等级、一句话状态 | ${data.subjects.length} |
| events.csv | 每个事件及其首条证据的定位与原文摘录 | ${data.events.length} |
| claims.csv | 每条判断的类型、支持与反对材料、证明范围、未知项、重算 | ${data.claims.length} |
| causings.csv | 每条原因编码的类别、判断类型、依据与未知项 | ${(data.causings || []).length} |
| lessons.csv | 每条经验模式的依据强度、适用条件、边界与检查项数 | ${(data.lessons || []).length} |
| global.csv | 全球参照条目及其核验状态、许可证与链接 | ${((require("../global-data.js").items) || []).length} |

- linkcheck.json：\`node tools/linkcheck.js\` 的结果，记录每个链接在基准日是否可达。
- 摘录中的人名已按脱敏规则替换（events.csv“已脱敏”列为“是”），其余文字未改。
- 原文里的出生日期、住址、证件号、电话、邮箱从未进入台账。
`;
fs.writeFileSync(path.join(out, "README.md"), readme);
console.log("README.md");
