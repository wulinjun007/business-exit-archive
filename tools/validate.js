#!/usr/bin/env node
/* 经营退出档案 · 数据校验 + 自动化测试集
 * 用法：node tools/validate.js            （全部通过时退出码 0，并输出汇总）
 *
 * 校验的是 data.js 是否守住发布规则；测试集（tools/testset.js）校验的是规则函数本身。
 * 任何一条不通过，数据都不得发布。
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const data = require("../data.js");
const R = require("../rules.js");

const results = [];
function check(name, fn) {
  try {
    const msgs = fn() || [];
    results.push({ name, ok: msgs.length === 0, msgs });
  } catch (e) {
    results.push({ name, ok: false, msgs: ["校验代码异常：" + e.message] });
  }
}
const srcMap = R.byId(data.sources);
const searchIds = new Set(data.searches.map((q) => q.id));
const subjMap = R.byId(data.subjects);
const eventMap = R.byId(data.events);
const claimMap = R.byId(data.claims);
const isSourceRef = (id) => srcMap[id] || searchIds.has(id);
const asOf = R.pad(data.meta.as_of);

/* ---------------- A. 结构与引用 ---------------- */
check("A1 编号唯一", () => {
  const errs = [];
  for (const key of ["searches", "sources", "subjects", "events", "claims", "conflicts", "gaps", "causings", "lessons", "pathway"]) {
    if (!Array.isArray(data[key])) continue;
    const ids = data[key].map((x) => x.id || x.step);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dup.length) errs.push(`${key} 存在重复编号：${[...new Set(dup)].join(", ")}`);
  }
  return errs;
});

check("A2 所有引用都能解析", () => {
  const errs = [];
  const need = (id, what) => { if (!isSourceRef(id)) errs.push(`未知来源 ${id}（${what}）`); };
  for (const s of data.subjects) {
    if (s.brand && !subjMap[s.brand]) errs.push(`${s.id} 的 brand ${s.brand} 不存在`);
    for (const m of s.member_ids || []) if (!subjMap[m]) errs.push(`${s.id} 的成员 ${m} 不存在`);
    for (const c of s.control_ids || []) if (!subjMap[c]) errs.push(`${s.id} 的对照 ${c} 不存在`);
    for (const r of s.relations || []) {
      if (!subjMap[r.to]) errs.push(`${s.id} 的关系指向不存在的主体 ${r.to}`);
      r.evidence.forEach((id) => need(id, `${s.id} relations`));
    }
    if (s.type === "品牌" && !(s.member_ids || []).length) errs.push(`${s.id} 是品牌但没有成员`);
  }
  for (const e of data.events) {
    if (!subjMap[e.subject]) errs.push(`事件 ${e.id} 的主体不存在`);
    if (!e.evidence.length) errs.push(`事件 ${e.id} 没有证据`);
    e.evidence.forEach((x) => need(x.source, `事件 ${e.id}`));
  }
  for (const c of data.claims) {
    if (!subjMap[c.subject]) errs.push(`判断 ${c.id} 的主体不存在`);
    c.supports.forEach((id) => need(id, `判断 ${c.id}`));
    c.contradicts.forEach((id) => { if (!claimMap[id] && !eventMap[id] && !isSourceRef(id)) errs.push(`判断 ${c.id} 的反对材料 ${id} 不存在`); });
    (c.events || []).forEach((id) => { if (!eventMap[id]) errs.push(`判断 ${c.id} 引用的事件 ${id} 不存在`); });
  }
  for (const c of data.conflicts) {
    c.subjects.forEach((id) => { if (!subjMap[id]) errs.push(`冲突 ${c.id} 的主体 ${id} 不存在`); });
    c.evidence.forEach((id) => need(id, `冲突 ${c.id}`));
  }
  for (const [sid, rv] of Object.entries(data.reviews)) {
    if (!subjMap[sid]) errs.push(`复盘挂在不存在的主体的 ${sid}`);
    for (const key of ["model_and_assumptions", "early_signals", "choices_then", "financial_changes"]) {
      rv[key].forEach((row) => row.evidence.forEach((id) => need(id, `复盘 ${sid}.${key}`)));
    }
    (rv.core_subjects || []).forEach((id) => { if (!subjMap[id]) errs.push(`复盘 ${sid} 的核心主体 ${id} 不存在`); });
    for (const item of rv.checklist) {
      if (!item.condition || !item.action || !item.why) errs.push(`复盘 ${sid} 的检查项 ${item.id} 缺条件、动作或依据说明`);
      item.basis.forEach((id) => { if (!eventMap[id] && !claimMap[id] && !isSourceRef(id)) errs.push(`检查项 ${item.id} 的依据 ${id} 不存在`); });
    }
  }
  return errs;
});

/* ---------------- B. 事实必须有可核对的证据 ---------------- */
const CASE_PAGE_TYPES = ["法院"];
const isCasePageOnly = (src) => /公开案件/.test(src.title || "");
check("B1 “事实”类事件至少有一条可核对（等级≤2 且原文可达）的证据", () =>
  data.events.filter((e) => e.claim_type === "fact")
    .filter((e) => !e.evidence.some((x) => R.isConfirmatory(srcMap[x.source])))
    .map((e) => `事件 ${e.id} 被标为事实，但没有可核对证据`));

check("B2 事实事件必须带原文摘录，或明确定位到案件页字段", () =>
  data.events.filter((e) => e.claim_type === "fact")
    .filter((e) => !e.evidence.some((x) => (x.quote && x.quote.trim()) || (x.locator && /页|栏|正文|段/.test(x.locator))))
    .map((e) => `事件 ${e.id} 没有原文摘录或定位`));

check("B3 司法类事件必须记录法院、案号、适用规则、法域", () =>
  data.events.filter((e) => R.JUDICIAL_TYPES.includes(e.type))
    .filter((e) => !e.legal || !e.legal.court || !e.legal.case_no || !e.legal.rule || !e.legal.jurisdiction)
    .map((e) => `事件 ${e.id} 缺少司法要素`));

check("B4 “未确认”类事件不得依赖可核对的一手材料（否则应升级为事实）", () =>
  data.events.filter((e) => e.claim_type === "unconfirmed")
    .filter((e) => e.evidence.some((x) => R.isConfirmatory(srcMap[x.source])))
    .map((e) => `事件 ${e.id}`));

check("B5 判断的证据等级与类型相符", () => {
  const errs = [];
  for (const c of data.claims) {
    const conf = c.supports.filter((id) => srcMap[id] && R.isConfirmatory(srcMap[id]));
    if (c.type === "fact" && !conf.length) errs.push(`判断 ${c.id} 标为事实，但没有可核对的支持材料`);
    if (c.type === "self" && !c.supports.length) errs.push(`判断 ${c.id} 标为当事人自述，但没有来源`);
    if (c.type === "inference" && (!c.scope || !/样本|不外推/.test(c.scope))) errs.push(`判断 ${c.id} 是研究推断，但没有写明样本范围`);
    if (c.type === "unconfirmed" && conf.length) errs.push(`判断 ${c.id} 标为未确认，却有可核对的一手支持材料`);
    if (!c.scope) errs.push(`判断 ${c.id} 没有写明证明范围`);
    c.supports.forEach((id) => { if (searchIds.has(id) && c.type !== "fact" && c.type !== "inference") errs.push(`判断 ${c.id} 用检索记录充当${c.type}类证据`); });
  }
  return errs;
});

check("B6 案件页只能证明案件页载明的事项", () =>
  data.events.filter((e) => e.evidence.every((x) => isCasePageOnly(srcMap[x.source])))
    .filter((e) => e.claim_type !== "fact" || /宣告|终结|债权|财产/.test(e.summary))
    .map((e) => `事件 ${e.id} 只引用了案件页，不能支撑超出案件页字段的结论`));

/* ---------------- C. 状态一致性 ---------------- */
check("C1 司法状态文字与文书推导结果一致", () => {
  const errs = [];
  for (const s of data.subjects) {
    const v = (s.status.judicial.value || "");
    const jc = R.judicialClass(s, data);
    const lab = R.judicialLabel(s, data);
    if (s.type === "品牌") {
      if (!/状态各异/.test(v)) errs.push(`${s.id} 是品牌，不能有合并的司法状态：“${v}”`);
      continue;
    }
    if (s.record_kind === "待核线索") continue;
    if (jc.declared && !/已宣告破产/.test(v)) errs.push(`${s.id} 文书显示已宣告破产，但状态文字为“${v}”`);
    if (!jc.declared && /已宣告破产/.test(v)) errs.push(`${s.id} 没有宣告破产的文书，状态文字却写“${v}”`);
    if (/已终结/.test(v) && !jc.closed) errs.push(`${s.id} 状态写“已终结”，但没有终结文书`);
    if (/进行中/.test(v) && (jc.declared || jc.closed || lab.stale)) errs.push(`${s.id} 写“进行中”，但文书已终结、已宣告或已超过一年无新文书`);
    if (jc.stage === "none" && !/未核验|未见|无结果|不适用/.test(v)) errs.push(`${s.id} 没有可核对的破产文书，状态文字应为“未核验 / 未见”：“${v}”`);
    const ev = s.status.judicial.evidence || [];
    if (jc.stage !== "none" && !ev.length) errs.push(`${s.id} 的司法状态没有列出来源`);
  }
  return errs;
});

check("C2 登记状态与破产是两个维度", () => {
  const errs = [];
  for (const s of data.subjects) {
    const reg = s.status.registration;
    if (!R.REGISTRATION_VALUES.includes(reg.value)) errs.push(`${s.id} 登记状态取值“${reg.value}”不在词表内`);
    if (reg.value === "未核验" && !(reg.note || "").trim()) errs.push(`${s.id} 登记状态未核验，但没有说明原因`);
    if (reg.value === "未核验" && s.type !== "品牌" && s.type !== "待核线索" && !/公示系统|逐户|境外/.test(reg.note || "")) errs.push(`${s.id} 未核验说明应指向核验渠道`);
  }
  return errs;
});

check("C3 自然人记录必须有脱敏说明与法域、生效规则、核验日期", () =>
  data.subjects.filter((s) => s.natural_person)
    .filter((s) => !s.privacy || !s.legal || !s.legal.jurisdiction || !s.legal.rule || !s.legal.verified_at)
    .map((s) => s.id));

check("C4 同名风险主体必须带提示", () =>
  data.subjects.filter((s) => s.homonym_risk && !(s.homonym_note || "").trim()).map((s) => s.id));

/* ---------------- D. 证据等级 ---------------- */
check("D1 证据等级等于按来源计算的结果", () =>
  data.subjects.filter((s) => R.computeEvidenceLevel(s, data) !== s.evidence_level)
    .map((s) => `${s.id} 声明 ${s.evidence_level}，计算为 ${R.computeEvidenceLevel(s, data)}`));

check("D2 没有一手材料的只能是待核线索，待核线索不得标为案例", () => {
  const errs = [];
  for (const s of data.subjects) {
    const l = R.computeEvidenceLevel(s, data);
    if (l === "L0" && s.record_kind !== "待核线索") errs.push(`${s.id} 没有一手材料，却是“${s.record_kind}”`);
    if (s.record_kind === "待核线索" && l !== "L0") errs.push(`${s.id} 已有一手材料，不应再停留在待核线索`);
    if (l === "L0" && (data.events.some((e) => e.subject === s.id && e.claim_type === "fact"))) errs.push(`${s.id} 是待核线索，却有事实类事件`);
  }
  return errs;
});

check("D3 复盘只挂在达到 L3 的主体上，检查项必须带适用条件", () =>
  Object.entries(data.reviews).filter(([id, rv]) => {
    const s = subjMap[id];
    return s.evidence_level !== "L3" && s.evidence_level !== "L4" || !rv.checklist.length || !rv.sufficiency || !rv.ex_ante || !rv.ex_post;
  }).map(([id]) => id));

/* ---------------- E. 时间窗口与日期 ---------------- */
check("E1 每个案例在事件窗口内至少有一个核心事件", () =>
  data.subjects.filter((s) => s.record_kind !== "待核线索")
    .filter((s) => !R.linkedEvents(s.id, data, s.member_ids).some((e) => R.CORE_TYPES.includes(e.type) && R.inWindow(e.date, data.meta.window_from, data.meta.window_to)))
    .map((s) => s.id));

check("E2 所有日期不晚于核查基准日；核验与最近核查日期等于基准日", () => {
  const errs = [];
  for (const s of data.sources) {
    for (const k of ["doc_date", "published_at", "verified_at"]) if (s[k] && R.pad(s[k]) > asOf) errs.push(`来源 ${s.id} 的 ${k} 晚于基准日`);
    if (s.verified_at !== data.meta.as_of) errs.push(`来源 ${s.id} 的核验日期不是基准日`);
  }
  for (const s of data.subjects) if (s.last_checked !== data.meta.as_of) errs.push(`${s.id} 最近核查日期不是基准日`);
  for (const e of data.events) if (R.pad(e.date) > asOf) errs.push(`事件 ${e.id} 的日期晚于基准日`);
  return errs;
});

check("E3 原文可达的来源必须有链接；没有发布日期的必须写明原因", () =>
  data.sources.filter((s) => (s.access === "可达" && !s.url) || (!s.published_at && s.access === "可达" && !/未在页面中确认/.test(s.note || "")))
    .map((s) => s.id));

check("E4 链接格式规范", () =>
  data.sources.filter((s) => (s.url && !/^https?:\/\/[\w.-]+\/\S*$/.test(s.url)) || (s.pdf_url && !/^https?:\/\//.test(s.pdf_url)))
    .map((s) => s.id));

check("E5 每个主体都有版本记录", () =>
  data.subjects.filter((s) => !(s.versions || []).length || !(s.versions || []).every((v) => v.reason && v.changed.length && v.by && v.at))
    .map((s) => s.id));

/* ---------------- F. 脱敏 ---------------- */
const dataText = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
check("F1 不含手机号、证件号、出生日期、住址、邮箱", () => {
  // 链接里的长数字是披露易与法院平台的文件编号，不是个人信息：扫描前先把整条链接换成占位符
  const hits = R.scanRedaction(dataText.replace(/https?:\/\/[^\s"')]+/g, "〔链接〕"));
  return hits.slice(0, 5).map((h) => `${h.msg}（字符位置 ${h.at}）`) .concat(hits.length > 5 ? [`共 ${hits.length} 处`] : []);
});

check("F2 不含法院文书、管理人公告中的自然人姓名（哈希比对）", () => {
  const list = JSON.parse(fs.readFileSync(path.join(__dirname, "redaction-blocklist.json"), "utf8"));
  const set = new Set(list.hashes);
  const found = new Set();
  const runs = dataText.match(/[\u4e00-\u9fff]+/g) || [];
  for (const run of runs) {
    for (let n = 2; n <= 3; n++) {
      for (let i = 0; i + n <= run.length; i++) {
        const h = crypto.createHash("sha256").update(list.salt + run.slice(i, i + n)).digest("hex").slice(0, 20);
        if (set.has(h)) found.add(run.slice(i, i + n));
      }
    }
  }
  return [...found].map((x) => `出现被屏蔽的姓名（长度 ${x.length}）`);
});

check("F3 姓名只以公开职务出现（法定代表人、创始人、主席），其余当事人一律“姓+某”", () => {
  const allow = new Set(["胡亭", "徐纯彬"]);
  const errs = [];
  // “创始人X”“法定代表人：X”“主席：X”后面紧跟的两个人名用字；X 后面不能再接两个以上汉字，避免把“创始人否认”“主席与上海”误当成人名
  const pats = [/创始人(?![的否个公])([\u4e00-\u9fff]{2})(?![\u4e00-\u9fff]{2})/g,
               /法定代表人[：:为]\s*([\u4e00-\u9fff]{2,3})(?=[，,。（(\s])/g,
               /主席[：:]\s*([\u4e00-\u9fff]{2,3})/g];
  for (const re of pats) {
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(dataText))) if (!allow.has(m[1])) errs.push(`出现未登记在公开职务白名单中的姓名（职务上下文）`);
  }
  return errs;
});

/* ---------------- G. 来源与独立性 ---------------- */
check("G1 同一来源组的报道不被当作交叉验证", () => {
  const errs = [];
  const groups = ["tianyancha-hutouju"];
  for (const g of groups) {
    const members = data.sources.filter((s) => s.independent_group === g);
    if (members.length >= 2 && R.independence(members[0], members[1])) errs.push(`${g} 组内报道被判定为相互独立`);
    if (members.length >= 2 && R.independentCount(members) !== 1) errs.push(`${g} 的独立来源数应为 1`);
  }
  for (const c of data.claims) {
    const text = (c.text || "") + (c.scope || "");
    if (/(构成|属于|经)[^。；，]{0,8}交叉验证/.test(text) && !/不构成|并非|不能/.test(text)) {
      const srcs = c.supports.map((id) => srcMap[id]).filter(Boolean);
      if (R.independentCount(srcs) < 2) errs.push(`判断 ${c.id} 声称交叉验证，但独立来源不足 2 个`);
    }
  }
  return errs;
});

check("G2 检索记录的结论与数据一致", () => {
  const errs = [];
  const q3 = data.searches.find((q) => q.id === "Q3");
  const attached = data.events.filter((e) => e.subject === "E-HDL-01" && e.evidence.some((x) => x.source === "S23"));
  if (attached.length) errs.push("“海底捞”品牌的对照案例错误挂载了新乡市新派海底捞的案件页");
  if (!q3 || q3.total !== 8) errs.push("Q3 记录与实际不符");
  const nx = data.events.filter((e) => e.subject === "E-NX-01" && e.type !== "stores_closed");
  if (nx.length) errs.push("奈雪的茶被挂载了非关店类事件");
  return errs;
});

/* ---------------- H. 数字重算 ---------------- */
const getText = (where) => {
  if (eventMap[where]) return JSON.stringify(eventMap[where]);
  if (claimMap[where]) return JSON.stringify(claimMap[where]);
  if (subjMap[where]) return JSON.stringify(subjMap[where]);
  return "";
};
const RECOMPUTE = [
  { name: "深圳万物有样·第一顺位职工债权受偿比例", calc: 36068 / 412299.55 * 100, digits: 2, expect: "8.75", where: "Z03", text: "8.75%" },
  { name: "深圳万物有样·职工债权两顺位合计", calc: 412299.55 + 93336.00, digits: 2, expect: "505635.55", where: "Z03", text: "505,635.55" },
  { name: "上海虎头局·接管财产 − 已发生破产费用", calc: 3037.16 - 1861.41, digits: 2, expect: "1175.75", where: "C-HTJ-2", text: "1,175.75" },
  { name: "上海虎头局·接管财产占确认债权比例（%）", calc: 3037.16 / 13098623.06 * 100, digits: 4, expect: "0.0232", where: "C-HTJ-2", text: "0.0232%" },
  { name: "海底捞·2021 年末门店数", calc: 1298 + 421 - 276, digits: 0, expect: "1443", where: "C-HDL-1", text: "1,443" },
  { name: "海底捞·2021 年关闭门店构成", calc: 260 + 16, digits: 0, expect: "276", where: "C-HDL-1", text: "276" },
  { name: "海底捞·2022 年末门店数（重述口径）", calc: 1349 + 24 + 48 - 50, digits: 0, expect: "1371", where: "C-HDL-1", text: "1,371" },
  { name: "海底捞·2023 年末门店数", calc: 1371 + 9 + 26 - 32, digits: 0, expect: "1374", where: "C-HDL-1", text: "1,374" },
  { name: "深圳个人破产·受理案件构成合计", calc: 217 + 4 + 6, digits: 0, expect: "227", where: "PB05", text: "227 件" },
  { name: "海底捞·2021 年应占亏损（亿元）", calc: 4163175 / 100000, digits: 2, expect: "41.63", where: "H03", text: "41.63" },
  { name: "海底捞·2022 年应占溢利（含已终止经营，亿元）", calc: 1374477 / 100000, digits: 2, expect: "13.74", where: "C-HDL-3", text: "13.74" },
  { name: "海底捞·2022 年应占溢利（仅持续经营，亿元）", calc: 1638466 / 100000, digits: 2, expect: "16.38", where: "C-HDL-3", text: "16.38" },
  { name: "海底捞·2023 年应占利润（仅持续经营，亿元）", calc: 4499080 / 100000, digits: 2, expect: "44.99", where: "E-HDL-01", text: "44.99" },
  { name: "海底捞·2021 年应占亏损（持续经营重述，亿元）", calc: 3249815 / 100000, digits: 2, expect: "32.50", where: "C-HDL-3", text: "32.50" },
  { name: "奈雪的茶·预期经调整净亏损下限（亿元）", calc: 880 / 100, digits: 1, expect: "8.8", where: "E-NX-01", text: "8.8" },
  { name: "奈雪的茶·预期经调整净亏损上限（亿元）", calc: 970 / 100, digits: 1, expect: "9.7", where: "E-NX-01", text: "9.7" },
  { name: "奈雪的茶·预期收入区间（亿元）", calc: 4800 / 100, digits: 1, expect: "48.0", where: "N01", text: "48.0" },
  { name: "南京克莉丝汀·股东持股比例合计（%）", calc: 65.6478 + 34.3522, digits: 4, expect: "100.0000", where: "C-KLS-2", text: "65.6478%" },
  { name: "上海万物有样·欠薪仲裁到破产受理（月）", calc: R.monthsBetween("2023-04-17", "2024-03-07"), digits: 1, expect: "10.7", where: "C-WYY-1", text: "10.7 个月" },
  { name: "上海虎头局·受理到宣告并终结（月）", calc: R.monthsBetween("2024-04-12", "2025-03-27"), digits: 1, expect: "11.5", where: "C-HTJ-6", text: "11.5 个月" },
  { name: "呷哺呷哺·2024 年闭店及减值损失占净亏损（%）", calc: 2.6 / 3.98 * 100, digits: 1, expect: "65.3", where: "C-XB-2", text: "65.3%" },
  { name: "呷哺呷哺·2024 年收入降幅（按公告约数，%）", calc: (1 - 48 / 59.00) * 100, digits: 1, expect: "18.6", where: "C-XB-2", text: "18.6%" },
  { name: "呷哺呷哺·2025 年收入降幅（按公告约数，%）", calc: (1 - 38 / 48) * 100, digits: 1, expect: "20.8", where: "C-XB-2", text: "20.8%" },
  { name: "呷哺呷哺·2025 年上半年亏损降幅下限（按公告约数，%）", calc: (1 - 1.0 / 2.74) * 100, digits: 1, expect: "63.5", where: "C-XB-2", text: "63.5%" },
  { name: "呷哺呷哺·2025 年上半年亏损降幅上限（按公告约数，%）", calc: (1 - 0.8 / 2.74) * 100, digits: 1, expect: "70.8", where: "C-XB-2", text: "70.8%" },
  { name: "九毛九·2024 年上半年溢利降幅（%）", calc: (222.2 - 67.0) / 222.2 * 100, digits: 1, expect: "69.8", where: "C-JM-2", text: "69.8%" },
  { name: "九毛九·闭店损失及减值上限 ÷ 溢利下限（倍）", calc: 1.35 / 0.50, digits: 1, expect: "2.7", where: "C-JM-2", text: "2.7 倍" },
  { name: "九毛九·2024 年溢利降幅（按下限，%）", calc: (453.5 - 50.0) / 453.5 * 100, digits: 1, expect: "89.0", where: "C-JM-2", text: "89.0%" },
  { name: "九毛九·截至 2024-06-30 餐厅数合计", calc: 614 + 73 + 72 + 4 + 1 + 7, digits: 0, expect: "771", where: "C-JM-2", text: "771" },
  { name: "海伦司·2021 年酒馆数净增", calc: 782 - 351, digits: 0, expect: "431", where: "C-HLS-2", text: "431 间" },
  { name: "海伦司·2021 年酒馆数增幅（%）", calc: (782 / 351 - 1) * 100, digits: 1, expect: "122.8", where: "C-HLS-2", text: "122.8%" },
  { name: "海伦司·2022 年经调整净亏损下限（百万元）", calc: 1313.4 - 503.2 - 600.7, digits: 1, expect: "209.5", where: "C-HLS-2", text: "209.5" },
  { name: "海伦司·2022 年经调整净亏损上限（百万元）", calc: 1673.4 - 503.2 - 900.7, digits: 1, expect: "269.5", where: "C-HLS-2", text: "269.5" },
  { name: "海伦司·2022 年收入降幅（下限收入，%）", calc: (1 - 1549.3 / 1835.6) * 100, digits: 1, expect: "15.6", where: "C-HLS-2", text: "15.6%" },
  { name: "海伦司·2022 年收入降幅（上限收入，%）", calc: (1 - 1589.3 / 1835.6) * 100, digits: 1, expect: "13.4", where: "C-HLS-2", text: "13.4%" },
  { name: "海伦司·2021 年经调整净利润（净亏损取上限，百万元）", calc: -210 + 198 + 92 + 31, digits: 0, expect: "111", where: "C-HLS-2", text: "111 与 91" },
];
check("H1 关键数字可重算，且页面上出现的数字与重算结果一致", () =>
  RECOMPUTE.filter((r) => {
    const got = r.calc.toFixed(r.digits);
    return got !== r.expect || !getText(r.where).includes(r.text);
  }).map((r) => `${r.name}：重算得 ${r.calc.toFixed(r.digits)}，页面文字须含“${r.text}”`));

check("H2 引用的每个数字都带口径、时点或来源", () =>
  data.events.filter((e) => /\d/.test(e.summary) && e.claim_type === "fact" && !e.evidence.every((x) => x.locator && x.quote))
    .map((e) => `事件 ${e.id} 含数字，但有证据缺原文摘录或定位`));

/* ---------------- I. 单一事实来源 ---------------- */
check("I1 页面脚本不得硬编码状态文字（状态只能由规则模块推导）", () => {
  const file = path.join(__dirname, "..", "app.js");
  if (!fs.existsSync(file)) return ["app.js 尚不存在"];
  const code = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  return ["已宣告破产", "程序已终结", "破产清算进行中", "未见破产程序记录"].filter((t) => code.includes(`"${t}"`))
    .map((t) => `app.js 硬编码了状态文字“${t}”`);
});

check("I3 页面脚本引用的元素必须在某个页面里存在（否则整页空白）", () => {
  const code = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const html = fs.readdirSync(path.join(__dirname, "..")).filter((f) => f.endsWith(".html"))
    .map((f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8")).join("\n");
  const ids = new Set([...code.matchAll(/\$\("#([\w-]+)"\)|getElementById\("([\w-]+)"\)/g)].map((m) => m[1] || m[2]));
  // 脚本自己在模板里生成的元素（如筛选按钮）也算存在
  const inCode = (id) => new RegExp(`id="${id}"`).test(code);
  return [...ids].filter((id) => !inCode(id) && !new RegExp(`id="${id}"`).test(html)).map((id) => `app.js 引用了 #${id}，但没有页面包含它`);
});

check("I2 待核线索不出现在案例统计中", () =>
  data.subjects.filter((s) => s.record_kind === "待核线索" && s.evidence_level !== "L0").map((s) => s.id));

/* ---------------- K. 原因编码、倒闭路径与经验拆解 ---------------- */
const CAUSE_IDS = new Set(data.cause_taxonomy.groups.flatMap((g) => g.causes.map((c) => c.id)));
const causingMap = R.byId(data.causings || []);
const isRef = (id) => isSourceRef(id) || !!eventMap[id] || !!claimMap[id] || !!causingMap[id];
const isFactRef = (id) => R.isConfirmatory(srcMap[id]) // 直接引用一手或官方来源
  || (eventMap[id] && eventMap[id].claim_type === "fact" && eventMap[id].evidence.some((x) => R.isConfirmatory(srcMap[x.source])))
  || (claimMap[id] && claimMap[id].type === "fact" && claimMap[id].supports.some((x) => R.isConfirmatory(srcMap[x])));
const statsPath = path.join(__dirname, "..", "stats.js");
const sampleDir = path.join(__dirname, "..", "evidence", "sample");

check("K1 原因编码：分类存在、引用可解析、判断类型与证据相符", () => {
  const errs = [];
  for (const c of data.causings) {
    if (c.cause === null) { // 明确记录“没有材料”：只能标未确认
      if (c.type !== "unconfirmed") errs.push(`编码 ${c.id} 没有原因分类，却标成了${c.type}`);
    } else if (!CAUSE_IDS.has(c.cause)) errs.push(`编码 ${c.id} 的原因分类 ${c.cause} 不存在`);
    if (!subjMap[c.subject]) errs.push(`编码 ${c.id} 的主体不存在`);
    if (!c.text || !c.scope) errs.push(`编码 ${c.id} 缺文字或证明范围`);
    if (!c.evidence.length) errs.push(`编码 ${c.id} 没有依据`);
    c.evidence.forEach((id) => { if (!isRef(id)) errs.push(`编码 ${c.id} 的依据 ${id} 不存在`); });
    const facts = c.evidence.filter(isFactRef);
    if (!["fact", "self", "inference", "unconfirmed"].includes(c.type)) errs.push(`编码 ${c.id} 的判断类型无效`);
    if (c.type === "fact" && !facts.length) errs.push(`编码 ${c.id} 标为事实，但没有可核对的一手依据`);
    if (c.type === "inference" && !/样本|不外推/.test(c.scope)) errs.push(`编码 ${c.id} 是研究推断，但没有写明样本范围`);
    if (c.type === "unconfirmed" && facts.length && c.cause !== null) errs.push(`编码 ${c.id} 标为未确认，却有可核对的一手依据`);
    if (c.type === "self" && !c.evidence.some((id) => claimMap[id] || eventMap[id])) errs.push(`编码 ${c.id} 标为当事人自述，却没有指向载明自述的判断或事件`);
  }
  // 每个已发布的法人主体都要在原因矩阵里有位置：要么有编码，要么明确记录“没有材料”
  for (const s of data.subjects) {
    if (s.record_kind === "待核线索" || s.type === "品牌") continue;
    if (!data.causings.some((c) => c.subject === s.id)) errs.push(`${s.id} 在原因矩阵里没有任何编码`);
  }
  return errs;
});

check("K2 倒闭路径：步骤连续，每步写明依据、哪里看到、当时能否知道", () => {
  const errs = [];
  (data.pathway || []).forEach((p, i) => {
    if (p.step !== i + 1) errs.push(`路径第 ${i + 1} 步的序号是 ${p.step}`);
    for (const k of ["title", "what", "seen_in", "then_knew"]) if (!p[k]) errs.push(`路径第 ${p.step} 步缺 ${k}`);
    if (!p.basis.length) errs.push(`路径第 ${p.step} 步没有依据`);
    p.basis.forEach((id) => { if (!isRef(id)) errs.push(`路径第 ${p.step} 步的依据 ${id} 不存在`); });
  });
  if (!(data.pathway_notes || []).length) errs.push("路径没有写明间隔的来源与局限");
  return errs;
});

check("K3 经验拆解：每条都有依据、读法、边界、适用条件、待查数据、反例、会改变判断的证据与带条件的检查项", () => {
  const errs = [];
  const X = fs.existsSync(statsPath) ? require(statsPath) : null;
  const findStat = (ref) => {
    if (!X) return null;
    const t = ref.body ? X.body && X.body[ref.table] : X.tables[ref.table] || X[ref.table];
    if (!t) return null;
    if (ref.median) return t;
    if (ref.sum) return ref.sum.every((k) => (t.rows || []).some((r) => r.key === k)) ? t : null; // 几行相加：每一行都要存在
    return (Array.isArray(t) ? t : t.rows || []).find((r) => r.key === ref.key) || null;
  };
  if (!/样本|不外推/.test(data.lessons_scope || "")) errs.push("经验拆解没有写明样本范围");
  for (const l of data.lessons || []) {
    for (const k of ["title", "kicker", "strength", "reading", "cannot"]) if (!l[k]) errs.push(`经验 ${l.id} 缺 ${k}`);
    if (!l.evidence.length) errs.push(`经验 ${l.id} 没有依据`);
    const items = [...l.evidence.map((x) => ["依据", x]), ...(l.counter || []).map((x) => ["反例", x])];
    for (const [kind, ev] of items) {
      if (ev.type === "stat") { // 统计引用：只校验它在 stats.js 里能找到，数字不在本文件里重复
        if (!ev.stat) errs.push(`经验 ${l.id} 的一条${kind}标为统计引用，却没有指定统计表`);
        else if (!findStat(ev.stat)) errs.push(`经验 ${l.id} 引用的统计 ${JSON.stringify(ev.stat)} 不存在`);
        continue;
      }
      if (!data.taxonomies.claim_types[ev.type]) errs.push(`经验 ${l.id} 的${kind}类型无效`);
      if (!ev.text) errs.push(`经验 ${l.id} 有${kind}缺文字`);
      (ev.refs || []).forEach((id) => { if (!isRef(id)) errs.push(`经验 ${l.id} 的${kind}引用 ${id} 不存在`); });
      if (ev.type === "fact" && !(ev.refs || []).some(isFactRef)) errs.push(`经验 ${l.id} 的一条${kind}标为事实，但没有可核对的一手材料`);
      if (ev.type === "unconfirmed" && (ev.refs || []).some(isFactRef)) errs.push(`经验 ${l.id} 的一条${kind}标为未确认，却有可核对的一手材料`);
      if (!(ev.refs || []).length) errs.push(`经验 ${l.id} 的一条${kind}没有引用`);
    }
    for (const k of ["conditions", "would_change"]) if (!(l[k] || []).length) errs.push(`经验 ${l.id} 缺 ${k}`);
    (l.data_to_check || []).forEach((x) => { if (!x.what || !x.where) errs.push(`经验 ${l.id} 的待查数据缺项目或渠道`); });
    if (!(l.checklist || []).length) errs.push(`经验 ${l.id} 没有行动检查项`);
    for (const x of l.checklist || []) {
      if (!x.who || !x.condition || !x.action || !x.why) errs.push(`经验 ${l.id} 的检查项 ${x.id} 缺对象、条件、动作或依据说明`);
      (x.basis || []).forEach((id) => { if (!isRef(id)) errs.push(`检查项 ${x.id} 的依据 ${id} 不存在`); });
    }
  }
  if (!(data.cannot_conclude || []).length) errs.push("没有列出证据不支持的说法");
  return errs;
});

/* ---------------- L. 倒闭统计 ---------------- */
const sha16 = (f) => crypto.createHash("sha256").update(fs.readFileSync(path.join(sampleDir, f))).digest("hex").slice(0, 16);
check("L1 统计结果与入库样本一致：基数、各行之和、占比、口径齐全", () => {
  if (!fs.existsSync(statsPath) || !fs.existsSync(path.join(sampleDir, "cases.json"))) return ["缺少 stats.js 或 evidence/sample/cases.json；运行 node tools/ingest-sample.js 与 node tools/build-stats.js"];
  const X = require(statsPath);
  const errs = [];
  for (const [f, h] of Object.entries(X.meta.inputs)) if (sha16(f) !== h) errs.push(`${f} 在入库后已变化，统计需要重新生成`);
  const raw = JSON.parse(fs.readFileSync(path.join(sampleDir, "cases.json"), "utf8"));
  const unique = new Set(raw.map((c) => c.case_no).filter(Boolean)).size;
  if (X.cases.length !== unique || X.meta.n !== unique) errs.push(`样本案件数（${X.meta.n}）与入库的去重案件数（${unique}）不一致`);
  if (X.cases.length !== X.tables.applicant.base) errs.push("申请人表的基数不等于样本数");
  if (X.meta.fetched_pages.length + X.meta.failed_pages.length !== X.meta.planned_pages.length) errs.push("计划页 ≠ 取得页 + 未取得页");
  const all = [...Object.values(X.tables), X.flags.length ? { base: X.flags[0].base, rows: X.flags, source: "x", scope: "x", period: "x", method: "x" } : null, X.duration, ...(X.body ? [X.body.acceptance, X.body.petitioner_stated, X.body.petitioner_named, X.body.closing] : [])].filter(Boolean);
  for (const t of all) {
    for (const k of ["source", "scope", "period", "method"]) if (!t[k]) errs.push(`统计表 ${t.id || t.question} 缺口径字段 ${k}`);
    if (!(t.rows || []).length) errs.push(`统计表 ${t.id || t.question} 没有数据行`);
    for (const r of t.rows || []) {
      const want = R.share(r.n, t.base);
      if (r.pct !== want) errs.push(`统计表 ${t.id || t.question} 的“${r.label}”占比 ${r.pct}% 与重算 ${want}% 不一致`);
      if (r.n > t.base) errs.push(`统计表 ${t.id || t.question} 的“${r.label}”大于基数`);
    }
  }
  for (const id of ["by_year", "applicant", "stage", "entity", "court_level", "docs_count"]) {
    const t = X.tables[id];
    if (t.base !== X.meta.n) errs.push(`${id} 的基数应为样本数`);
    if (t.rows.reduce((a, r) => a + r.n, 0) !== t.base) errs.push(`${id} 各行之和（${t.rows.reduce((a, r) => a + r.n, 0)}）不等于基数 ${t.base}`);
  }
  if (X.tables.province.rows.reduce((a, r) => a + r.n, 0) > X.meta.n) errs.push("地区表只列前若干位，行之和不应超过样本数");
  // “谁申请”两张表按案件重算：读到正文的案件、其中写明申请人的案件、申请人类别
  if (X.body && fs.existsSync(path.join(sampleDir, "bodies.json"))) {
    const bodies = JSON.parse(fs.readFileSync(path.join(sampleDir, "bodies.json"), "utf8"));
    const read = bodies.filter((b) => (b.docs_read || []).some((d) => d.has_text));
    const of = new Map(read.map((b) => [b.case_no, R.casePetitioner(b.docs_read)]));
    const named = read.filter((b) => of.get(b.case_no).key !== "not_stated");
    const got = (t, k) => (t.rows.find((r) => r.key === k) || { n: 0 }).n;
    if (X.body.petitioner_stated.base !== read.length || X.body.petitioner_named.base !== named.length) errs.push(`申请人表的基数（${X.body.petitioner_stated.base} / ${X.body.petitioner_named.base}）与入库正文重算（${read.length} / ${named.length}）不一致`);
    if (got(X.body.petitioner_stated, "named") !== named.length) errs.push("“正文写明了申请人”的案件数与重算不一致");
    for (const k of ["creditor_person", "creditor_org", "creditor_government", "creditor_sole_proprietor", "debtor_side", "debtor", "other", "unknown_masked", "conflicting"]) {
      const want = named.filter((b) => of.get(b.case_no).key === k).length;
      if (got(X.body.petitioner_named, k) !== want) errs.push(`申请人类别“${k}”：统计 ${got(X.body.petitioner_named, k)}，重算 ${want}`);
    }
    if (named.some((b) => of.get(b.case_no).key === "conflicting")) errs.push("有案件的文书对申请人的说法不一致，需要人工处理");
    // 案件页字段写着债务人本人、正文却写明别人申请的，必须在字段表的注里说明
    if (named.length && !/不能当作/.test(X.tables.applicant.note)) errs.push("案件页字段表没有说明该字段不能当作“谁申请”");
  }
  if (X.duration.median != null && X.duration.median > 60) errs.push("程序时长中位数异常");
  return errs;
});

check("L2 统计文件不含自然人信息，样本债务人全部是公司", () => {
  if (!fs.existsSync(statsPath)) return ["缺少 stats.js"];
  const text = fs.readFileSync(statsPath, "utf8").replace(/https?:\/\/[^\s"\\]+/g, "〔链接〕").replace(/id=[0-9A-Za-z]+/g, "id=〔平台编号〕").replace(/("case_id": ")[^"]+/g, "$1〔平台编号〕");
  const hits = R.scanRedaction(text);
  const errs = hits.slice(0, 3).map((h) => `${h.msg}（字符位置 ${h.at}）`);
  const X = require(statsPath);
  for (const c of X.cases) if (!R.entityTypeOf(c.respondent).show) errs.push(`样本里有非公司债务人被展示了名称：${c.no}`);
  // 文书摘录里“根据 ××× 的申请”一句：申请人若是自然人或个体工商户，必须已替换成占位符
  // 只查文书摘录本身（口径说明里会引用这些句式作为例子）；法院已用 ××× 遮蔽的也算已替换
  const snippets = JSON.stringify((X.body && X.body.records) || []);
  const bare = [...snippets.matchAll(/根据([^，。；〔〕]{2,40}?)的申请/g)].filter((m) => !/公司|局|协会|银行|委员会|中心|集团|事务所|市场|清算组|管理人|〔|×/.test(m[1]));
  if (bare.length) errs.push(`统计文件的摘录里有 ${bare.length} 处“根据 ××× 的申请”没有替换申请人`);
  if (/受理(?!破产|清算|重整|和解)[\u4e00-\u9fa5·]{2,4}申请/.test(snippets) || /受理[\u4e00-\u9fa5·]{2,4}对(?!债务人)/.test(snippets)) errs.push("统计文件的摘录里有“受理 ××× 申请 / 对”句式的申请人没有替换");
  return errs;
});

check("L3 页面脚本不硬编码样本数字（数字只能来自 stats.js）", () => {
  if (!fs.existsSync(statsPath)) return ["缺少 stats.js"];
  const X = require(statsPath);
  const code = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  // 只看字符串字面量里的数字：样式数值、下标等不算
  const literals = (code.match(/"[^"\n]*"|'[^'\n]*'|`[^`]*`/g) || []).join("\n").replace(/\$\{[^}]*\}/g, "");
  // 只查带计数单位的写法（“N 案 / 页 / 行 / 份 / 个案件”）；样式数值不算
  const nums = [X.meta.n, X.meta.population_rows, X.meta.fetched_pages.length, X.meta.planned_pages.length,
    ...(X.body ? [X.body.petitioner_stated.base, X.body.petitioner_named.base, ...X.body.petitioner_named.rows.map((r) => r.n), ...X.body.petitioner_stated.rows.map((r) => r.n)] : [])];
  return nums.filter((n) => n >= 2).filter((n) => new RegExp(`(^|[^\\d.])${n}\\s*(案|个案件|页|行|份|起)`).test(literals)).map((n) => `app.js 的文字里出现了样本数字 ${n}`);
});

check("L4 全球参照：字段齐全、状态一致、可达即有 2xx、无自然人信息", () => {
  const file = path.join(__dirname, "..", "global-data.js");
  if (!fs.existsSync(file)) return ["缺少 global-data.js"];
  const G = require(file);
  const errs = [];
  if (!(G.items || []).length) errs.push("全球参照还没有条目（先运行 tools/ingest-global.js）");
  const cats = ["official_stats", "official_register", "research", "dataset", "github", "design"];
  const ids = new Set();
  for (const x of G.items || []) {
    if (ids.has(x.id)) errs.push(`编号重复：${x.id}`);
    ids.add(x.id);
    for (const k of ["category", "name_zh", "url", "status", "what", "cannot", "relevance"]) if (!x[k]) errs.push(`${x.id} 缺 ${k}`);
    if (!cats.includes(x.category)) errs.push(`${x.id} 的类别非法：${x.category}`);
    if (!/^https?:\/\//.test(x.url || "")) errs.push(`${x.id} 的链接不是 http(s)`);
    if (x.status === "可达" && !(x.http_status >= 200 && x.http_status < 400)) errs.push(`${x.id} 标为可达但 HTTP 是 ${x.http_status}`);
    if (x.status === "脚本受限" && !/403|412|401/.test(String(x.http_status))) errs.push(`${x.id} 标为脚本受限但 HTTP 是 ${x.http_status}`);
    if (x.category === "github" && !/^[\w.-]+\/[\w.-]+$/.test(x.name_original || "")) errs.push(`${x.id} 的 GitHub 条目缺 OWNER/REPO`);
  }
  if ((G.items || []).length && !cats.every((c) => G.items.some((x) => x.category === c))) errs.push("有类别没有任何条目（页面会出现空组）");
  const text = JSON.stringify(G.items || []).replace(/https?:\/\/[^\s"\\]+/g, "〔链接〕");
  errs.push(...R.scanRedaction(text).slice(0, 3).map((h) => `疑似自然人信息：${h.msg}`));
  const html = fs.readFileSync(path.join(__dirname, "..", "global.html"), "utf8");
  if (!/src="global-data.js"/.test(html)) errs.push("global.html 没有加载 global-data.js");
  return errs;
});

check("M1 插图与短片：文件存在、页面引用、体积可控", () => {
  const errs = [];
  const must = [
    ["assets/hero-archive.svg", "index.html"],
    ["assets/denominator.svg", "global.html"],
    ["assets/film/stats-film.mp4", "stats.html"],
    ["assets/film/stats-film-poster.jpg", "stats.html"],
    ["assets/film/stats-film.zh.vtt", "stats.html"],
  ];
  for (const [f, page] of must) {
    const p = path.join(__dirname, "..", f);
    if (!fs.existsSync(p)) { errs.push(`缺少 ${f}`); continue; }
    const size = fs.statSync(p).size;
    if (size < 200) errs.push(`${f} 过小（${size} 字节），可能是空文件`);
    const html = fs.readFileSync(path.join(__dirname, "..", page), "utf8");
    if (!html.includes(f)) errs.push(`${page} 没有引用 ${f}`);
  }
  const mp4 = path.join(__dirname, "..", "assets/film/stats-film.mp4");
  if (fs.existsSync(mp4) && fs.statSync(mp4).size > 8 * 1024 * 1024) errs.push("短片超过 8 MB，影响移动端加载");
  return errs;
});

/* ---------------- J. 规则函数测试集 ---------------- */
for (const t of require("./testset.js").run()) results.push({ name: `测试集 ${t.id}  ${t.name}`, ok: t.ok, msgs: t.msgs });

/* ---------------- 汇总 ---------------- */
const failed = results.filter((r) => !r.ok);
const summary = { as_of: data.meta.as_of, generated_at: new Date().toISOString(), total: results.length, passed: results.length - failed.length, failed: failed.length,
  counts: { sources: data.sources.length, subjects: data.subjects.length, events: data.events.length, claims: data.claims.length, conflicts: data.conflicts.length, recompute: RECOMPUTE.length },
  failures: failed.map((r) => ({ name: r.name, msgs: r.msgs })) };
fs.writeFileSync(path.join(__dirname, "..", "validation-report.js"),
  "/* 由 tools/validate.js 自动生成，请勿手改。 */\nwindow.EXIT_VALIDATION = " + JSON.stringify(summary, null, 1) + ";\n");
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ as_of: data.meta.as_of, at: new Date().toISOString(), passed: results.length - failed.length, failed: failed.length, results }, null, 1));
} else {
  const w = Math.max(...results.map((r) => r.name.length));
  for (const r of results) {
    console.log(`${r.ok ? "通过" : "失败"}  ${r.name.padEnd(w, "　")}`);
    for (const m of r.msgs) console.log(`        · ${m}`);
  }
  console.log(`\n数据：${data.sources.length} 个来源，${data.subjects.length} 个主体/线索，${data.events.length} 个事件，${data.claims.length} 条判断，${data.conflicts.length} 处冲突，${RECOMPUTE.length} 项重算`);
  console.log(`校验：${results.length - failed.length} 项通过，${failed.length} 项失败（基准日 ${data.meta.as_of}）；报告已写入 validation-report.js`);
}
process.exit(failed.length ? 1 : 0);
