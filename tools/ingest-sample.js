#!/usr/bin/env node
/* 经营退出档案 · 抽样原始记录入库
 * 用法：node tools/ingest-sample.js <采集目录>
 *
 * 把采集脚本写在临时目录的三个文件（cases.json / docs.json / bodies.json）复制到 evidence/sample/。
 * 复制时去掉自然人信息，规则：
 *   - 文书标题里“某人与某公司……”的自然人姓名替换为〔自然人〕；“申请人：姓名”替换为〔已隐去〕（规则在 rules.js 的 scrubPublicTitle）；
 *   - 债务人不是公司（个体工商户、自然人）的，名称不入库；
 *   - 申请人机构名只保留带组织后缀的，其余丢弃并计数；
 *   - 入库前整份文件过一遍脱敏扫描（链接里的文件编号先换成占位符），命中即中止。
 * 本站只统计公司债务人。改这里不会改 site/，统计结果由 build-stats.js 重新生成。 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const R = require("../rules.js");

const src = process.argv[2];
if (!src) { console.error("用法：node tools/ingest-sample.js <采集目录>"); process.exit(2); }
const dst = path.join(__dirname, "..", "evidence", "sample");
fs.mkdirSync(dst, { recursive: true });

const ORG_SUFFIX = /(公司|厂|店|中心|银行|合作社|局|委员会|协会|事务所|集团|商行|经营部|工作室|医院|学校|研究院|信用社|商行|商社|公社|管理处|办事处)$/;
const changed = { title_person: 0, applicant_name: 0, respondent_masked: 0, org_name_dropped: 0 };
const scrubTitle = (t) => {
  const out = R.scrubPublicTitle(t);
  if (out === String(t || "")) return out;
  changed.title_person += (out.match(/〔自然人〕/g) || []).length;
  changed.applicant_name += (out.match(/〔已隐去〕/g) || []).length;
  return out;
};
const scrubApplicants = (a, respondent) => {
  if (!a) return a;
  const keep = (a.org_names || []).filter((o) => {
    if (o === respondent || ORG_SUFFIX.test(o) || /\.\.\.|…$/.test(o)) return true;
    changed.org_name_dropped++; return false;
  });
  return { ...a, organisations: keep.length, org_names: keep };
};
const scrubRespondent = (n) => {
  if (!n) return n;
  if (R.entityTypeOf(n).show) return n;
  changed.respondent_masked++; return "〔非公司主体，名称不展示〕";
};

function scrubCase(c) {
  return { ...c, respondent: scrubRespondent(c.respondent), applicants: scrubApplicants(c.applicants, c.respondent),
    manager: c.manager ? scrubTitle(c.manager) : c.manager };
}
const load = (f) => { const p = path.join(src, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null; };

const cases = load("cases.json");
const docs = load("docs.json");
const bodies = load("bodies.json");
if (!cases) { console.error("缺少 cases.json"); process.exit(2); }

const out = {};
out["cases.json"] = cases.map(scrubCase);
if (docs) out["docs.json"] = docs.map((d) => ({ ...scrubCase(d), docs: (d.docs || []).map((x) => ({ ...x, title: scrubTitle(x.title) })) }));
if (bodies) out["bodies.json"] = bodies.map((b) => ({ ...b, respondent: scrubRespondent(b.respondent), applicants: scrubApplicants(b.applicants, b.respondent),
  selected: (b.selected || []).map(scrubTitle),
  docs_read: (b.docs_read || []).map((x) => ({ ...x, title: scrubTitle(x.title), snippets: x.snippets ? Object.fromEntries(Object.entries(x.snippets).map(([k, v]) => [k, (v || []).map(scrubTitle)])) : x.snippets })) }));

const manifest = { ingested_at: new Date().toISOString(), as_of: "2026-12-06", source_dir_note: "采集脚本输出位于临时目录，不属于仓库；入库的是脱敏后的副本。", files: {}, changed };
for (const [name, data] of Object.entries(out)) {
  const text = JSON.stringify(data, null, 1) + "\n";
  // 平台案件编号是 18 位纯数字（如 130120231112000107），会被证件号规则误报；扫描前先把链接与 case_id 里的编号替换掉。
  const hits = R.scanRedaction(text.replace(/https?:\/\/[^\s"\\]+/g, "〔链接〕").replace(/id=[0-9A-Za-z]+/g, "id=〔平台编号〕").replace(/("case_id": ")[^"]+/g, "$1〔平台编号〕"));
  if (hits.length) {
    console.error(`脱敏扫描命中，已中止：${name} ${hits.slice(0, 5).map((h) => h.msg + "@" + h.at).join("；")}`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(dst, name), text);
  manifest.files[name] = { bytes: Buffer.byteLength(text), sha256: crypto.createHash("sha256").update(text).digest("hex"), records: data.length };
}
fs.writeFileSync(path.join(dst, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log("入库完成：", Object.entries(manifest.files).map(([k, v]) => `${k} ${v.records} 条`).join("，"));
console.log("脱敏改动：", JSON.stringify(changed));
