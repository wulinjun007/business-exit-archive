#!/usr/bin/env node
/* 经营退出档案 · 倒闭统计生成
 * 用法：node tools/build-stats.js
 *
 * 输入：evidence/sample/ 下入库的三个文件（cases / docs / bodies）。
 * 输出：stats.js（页面渲染用）与 evidence/stats-summary.json（给文档引用）。
 *
 * 编码全部由 rules.js 里的纯函数完成，这里只做合并、分组与计数：
 *   - 一行 = 一个案件（按案号去重）；
 *   - 每张表都写明基数（base）、口径（source / scope / period / method），没有基数不出占比；
 *   - “文书标题显示的程序节点”只识别标题里写明的字样，读不出就归入“未能识别”；
 *   - 读过正文的子样本单独成表，不与全样本混算；
 *   - “谁申请”以文书正文为准（petitioner_* 两张表）。案件页的“申请人”字段单独成表并标明不可用：
 *     子样本里正文写明申请人的案件，申请人多为债权人，字段却全部填写债务人本人。
 * 本脚本不做任何人工复核；复核状态见 meta.review_status。 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const R = require("../rules.js");

const DIR = process.argv[2] || path.join(__dirname, "..", "evidence", "sample");
const load = (f) => { const p = path.join(DIR, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null; };
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(path.join(DIR, f))).digest("hex").slice(0, 16);
const raw = load("cases.json"), docsRaw = load("docs.json"), bodiesRaw = load("bodies.json");
if (!raw) { console.error("缺少 evidence/sample/cases.json，先运行 node tools/ingest-sample.js <采集目录>"); process.exit(2); }

/* ---------- 一行一个案件 ---------- */
const byNo = new Map();
for (const c of raw) if (c.case_no && !byNo.has(c.case_no)) byNo.set(c.case_no, c);
const duplicateRows = raw.length - byNo.size;
const docByNo = new Map((docsRaw || []).map((d) => [d.case_no, d]));
const bodyByNo = new Map((bodiesRaw || []).map((b) => [b.case_no, b]));

const PLANNED = Array.from({ length: 24 }, (_, i) => 1 + i * 10); // 234 页里每 10 页取 1 页
const fetchedPages = [...new Set(raw.map((c) => c.list_page).filter(Boolean))].sort((a, b) => a - b);
const failedPages = PLANNED.filter((p) => !fetchedPages.includes(p));

const courtLevel = (court) => /高级/.test(court || "") ? "高级法院" : /中级/.test(court || "") ? "中级法院" : court ? "基层法院" : "未载明";
const P = "https://pccz.court.gov.cn/pcajxxw/";

/* ---------- 读过正文的案件：文书正文写明的申请人（与案件页字段对照） ---------- */
const readBodies = (bodiesRaw || []).filter((b) => (b.docs_read || []).some((d) => d.has_text));
const petitionerOf = new Map(readBodies.map((b) => [b.case_no, R.casePetitioner(b.docs_read)]));
const namedBodies = readBodies.filter((b) => petitionerOf.get(b.case_no).key !== "not_stated");
const notDebtor = namedBodies.filter((b) => !["debtor"].includes(petitionerOf.get(b.case_no).key));
const fieldSaysDebtor = notDebtor.filter((b) => { const c = byNo.get(b.case_no); return c && R.applicantTypeOf(c.applicants, c.respondent).key === "self"; });
const statedDocs = (bodiesRaw || []).flatMap((b) => b.docs_read || []).filter((d) => d.has_text && d.petitioner && !["not_stated", "forced_liquidation_only"].includes(d.petitioner));
const PET_METHOD = "在写明受理事实的句子里找申请人（“根据 ××× 的申请”“受理 ××× 对 ××× 的破产清算申请”等六种句式），按名称形态归类；自然人姓名与个体工商户名称不保存，只存类别。" +
  `每个案件取一个结论：受理阶段文书优先，其次宣告 / 终结阶段文书；句式命中的 ${statedDocs.length} 份文书已逐条人工核对。`;

const cases = [...byNo.values()].map((c) => {
  const d = docByNo.get(c.case_no);
  const list = ((d && d.docs) || []).map((x) => ({ ...x, date: R.pad(x.date) })).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const titles = list.map((x) => x.title);
  const stage = R.caseStage(titles);
  const closeDoc = list.find((x) => R.flagRe("closed").test(x.title) && !R.flagRe("reorganisation").test(x.title)) || null;
  const firstDoc = list.find((x) => x.date) || null;
  const lastDoc = [...list].reverse().find((x) => x.date) || null;
  const start = [R.pad(c.published), firstDoc && firstDoc.date].filter(Boolean).sort()[0] || null;
  const flags = titles.map(R.titleFlags).reduce((acc, f) => { for (const k of Object.keys(f)) acc[k] = acc[k] || f[k]; return acc; }, {});
  return {
    no: c.case_no, year: R.yearOf(c.case_no), published: R.pad(c.published), respondent: c.respondent,
    entity: R.entityTypeOf(c.respondent).key, court: c.court, level: courtLevel(c.court), province: R.provinceOf(c.case_no),
    applicant: R.applicantTypeOf(c.applicants, c.respondent).key, applicant_label: R.applicantTypeOf(c.applicants, c.respondent).label,
    petitioner: petitionerOf.get(c.case_no) || null,
    stage: stage.key, stage_label: stage.label, list_page: c.list_page,
    docs: list.length, first_doc: firstDoc ? firstDoc.date : null, last_doc: lastDoc ? lastDoc.date : null,
    close_doc_date: closeDoc ? closeDoc.date : null, months_to_close: closeDoc ? R.monthsBetween(start, closeDoc.date) : null,
    flags: Object.fromEntries(Object.entries(flags).filter(([, v]) => v).map(([k]) => [k, true])),
    urls: { case: c.url, first: firstDoc ? P + firstDoc.path.trim() : null, close: closeDoc ? P + closeDoc.path.trim() : null },
    list_error: (d && d.error) || null,
  };
});

/* ---------- 计数表 ---------- */
/* 分组计数。keyOf 取分组键；order 指定显示顺序；labelOf 把键换成显示文字（默认同键）。每行带 key，供“为什么倒闭”页引用。 */
const count = (rows, keyOf, order, labelOf = (k) => k) => {
  const m = new Map();
  for (const r of rows) { const k = keyOf(r); m.set(k, (m.get(k) || 0) + 1); }
  const keys = order ? order.filter((k) => m.has(k)).concat([...m.keys()].filter((k) => !order.includes(k)).sort()) : [...m.keys()].sort((a, b) => m.get(b) - m.get(a));
  return keys.map((k) => ({ key: k, label: labelOf(k), n: m.get(k) }));
};
const withPct = (rows, base) => rows.map((r) => ({ ...r, pct: R.share(r.n, base) }));
const table = (id, question, base, rows, basis) => ({ id, question, base, rows: withPct(rows, base), ...basis });
const SITE = "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表";
const QUERY = "检索词“餐饮”；类型：破产案件 · 公开案件；公开时间 2021-01-01 至 2025-12-31；检索命中 2,333 行（234 页，每页 10 行）";
const HOW = "按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。";

const n = cases.length;
const YEAR_LABELS = { 2019: "2019–2020 年立案", 2020: "2019–2020 年立案", 2021: "2021 年立案", 2022: "2022 年立案", 2023: "2023 年立案", 2024: "2024 年立案", 2025: "2025 年立案", null: "年份未能识别" };
const APPLICANT_LABELS = Object.fromEntries(cases.map((c) => [c.applicant, c.applicant_label]));

const tables = {
  by_year: table("by_year", "这些案件是哪一年立案的？", n,
    count(cases, (r) => YEAR_LABELS[r.year] || "年份未能识别", [...new Set(Object.values(YEAR_LABELS))]),
    { source: SITE, scope: "样本全部案件", period: "按案号中的年份，2021–2025", method: "从案号“（YYYY）”取年份。" + HOW,
      note: "这是立案年份，不是停业年份，也不是经营开始恶化的年份。6 个计划页未能取得，2021–2023 年的覆盖偏少，不要把年际差异读成趋势。" }),
  applicant: table("applicant", "案件页的“申请人”字段写的是谁？（字段，不是核实结果）", n,
    count(cases, (r) => r.applicant, ["self", "person", "org", "mixed", "unknown", "not_listed"], (k) => (APPLICANT_LABELS[k] || k)),
    { source: SITE, scope: "样本全部案件", period: "采集日 2026-12-06 案件页显示的申请人字段", method: "案件页“申请人”与“被申请人”两个字段比较：完全相同记为“申请人填写债务人本人”；含自然人记为自然人。这张表读出的是页面怎么填，不是谁实际提出。" + HOW,
      note: `这个字段不能当作“谁申请了破产”。读过正文的 ${readBodies.length} 个案件里，${namedBodies.length} 个案件的文书正文写明了申请人，其中 ${notDebtor.length} 个的申请人不是债务人自己署名，而这 ${fieldSaysDebtor.length} 个案件的案件页字段全部填写债务人本人。申请人以文书正文为准，见“读过正文的子样本”。` }),
  stage: table("stage", "程序走到了哪一步？", n,
    count(cases, (r) => r.stage, R.STAGE_ORDER, (k) => R.STAGE_LABELS[k] || k),
    { source: SITE, scope: "样本全部案件", period: "截至采集日 2026-12-06 案件页列出的全部文书", method: "取每个案件名下所有文书标题，依次判断：驳回 → 和解 → 重整 → 终结 → 宣告 → 受理 → 债权申报 / 指定管理人 / 债权人会议；只识别标题写明的字样。" + HOW,
      note: "“未见”指文书标题里没有，不代表没有发生。各地法院给文书起名不一致，这一表的误差方向不确定。" }),
  province: table("province", "案件分布在哪些地区？", n,
    count(cases, (r) => r.province).slice(0, 12),
    { source: SITE, scope: "样本全部案件", period: "2021–2025", method: "从案号中的省份简称取省级地区（如“沪”=上海）；只列前 12 位。" + HOW,
      note: "反映的是各地法院在该平台公开案件的数量，混合了立案数量与公开程度两个因素，不是各地餐饮倒闭数量。" }),
  entity: table("entity", "债务人是什么登记形态？", n,
    count(cases, (r) => R.entityTypeOf(byNo.get(r.no).respondent).label, ["有限公司", "股份有限公司", "其他公司", "多债务人或字段被截断", "非公司主体（个体工商户等）", "未载明"]),
    { source: SITE, scope: "样本全部案件", period: "2021–2025", method: "按债务人名称的结尾判断登记形态。" + HOW,
      note: "名称结尾不是登记类型的核对结果（登记状态本站未核验）。样本里没有个体工商户：它们大多走不到破产程序，或不在该平台公开。" }),
  court_level: table("court_level", "由哪一级法院办理？", n,
    count(cases, (r) => r.level, ["基层法院", "中级法院", "高级法院", "未载明"]),
    { source: SITE, scope: "样本全部案件", period: "2021–2025", method: "按案件页“办理法院”名称是否含“中级 / 高级”判断。" + HOW, note: "上海等地的破产案件集中由中级法院的破产法庭办理，其它地区多在基层法院。这一差异来自管辖安排。" }),
  docs_count: table("docs_count", "每个案件公开了多少份文书？", n,
    count(cases, (r) => (r.list_error ? "文书列表未能取得" : r.docs === 0 ? "0 份" : r.docs <= 2 ? "1–2 份" : r.docs <= 5 ? "3–5 份" : "6 份及以上"), ["0 份", "1–2 份", "3–5 份", "6 份及以上", "文书列表未能取得"]),
    { source: SITE, scope: "样本全部案件", period: "截至采集日 2026-12-06", method: "案件页文书列表的条数（同一文书只计一次）。" + HOW, note: "文书少的案件，能核对的程序节点也少。" }),
};

/* 标题里出现过的关键字（一案可命中多项，故不出占比，只出件数） */
const flagLabels = { employee_claims: "职工债权公示", claims: "债权申报 / 债权表", takeover: "接管", distribution: "财产分配", auction: "拍卖 / 变卖", capital_call: "股东出资追缴", lost_seal: "证照印章遗失 / 作废声明", labor: "解除劳动关系" };
const flags = Object.entries(flagLabels).map(([k, label]) => ({ key: k, label, n: cases.filter((c) => c.flags[k]).length, base: n, pct: R.share(cases.filter((c) => c.flags[k]).length, n) }));

/* 受理（或案件页公开）到终结文书的时间 */
const closed = cases.filter((c) => c.close_doc_date && c.months_to_close != null);
const bucket = (m) => m <= 1 ? "1 个月以内" : m <= 3 ? "1–3 个月" : m <= 6 ? "3–6 个月" : m <= 12 ? "6–12 个月" : "12 个月以上";
const duration = { id: "duration", question: "从案件页公开（或第一份文书）到终结文书，隔了多久？", base: closed.length,
  rows: withPct(count(closed, (c) => bucket(c.months_to_close), ["1 个月以内", "1–3 个月", "3–6 个月", "6–12 个月", "12 个月以上"]), closed.length),
  median: closed.length ? closed.map((c) => c.months_to_close).sort((a, b) => a - b)[Math.floor((closed.length - 1) / 2)] : null,
  source: SITE, scope: "样本中文书标题含“终结 / 终止”（重整案件除外）且有日期的案件", period: "起止日期均取文书列表里的公开日期",
  method: "月数 =（终结文书日期 − 案件页公开日期与首份文书日期中较早者）÷ 30，取一位小数后分档。", note: "这是程序时长，不是经营时长。案件页公开日晚于立案日，实际程序更长。" };

/* ---------- 读过正文的子样本 ---------- */
let body = null;
if (bodiesRaw) {
  const sel = bodiesRaw;
  const docs = sel.flatMap((b) => (b.docs_read || []).map((x) => ({ ...x, no: b.case_no })));
  const text = docs.filter((x) => x.has_text);
  const acc = text.filter((x) => x.stage === "accept"), clo = text.filter((x) => x.stage === "close");
  const tally = (rows, keys) => keys.map(([k, label]) => ({ key: k, label, n: rows.filter((x) => x[k]).length, pct: R.share(rows.filter((x) => x[k]).length, rows.length) }));
  body = {
    selected_cases: sel.length, docs_selected: docs.length, docs_with_text: text.length,
    docs_without_text_layer: docs.filter((x) => x.error === "no text layer").length,
    docs_unavailable: docs.filter((x) => x.error && x.error !== "no text layer").length,
    coverage: { source: SITE, scope: "全样本中按固定间隔抽取的案件，每个案件按标题选 1 份受理阶段、1 份宣告 / 终结阶段文书", period: "采集日 2026-12-06",
      method: "下载 PDF 后读取文字层，按关键词规则编码；没有文字层的扫描件记为未读，不靠猜。编码未经人工逐条复核。", note: "子样本量小，只用来说明“文书里通常写什么”，不用来估计比例。" },
    acceptance: { question: "受理阶段的文书里写了什么？（可多选）", source: SITE, scope: "子样本中有文字层的受理阶段文书", period: "采集日 2026-12-06",
      method: "下载 PDF 读取文字层，按关键词规则判断是否出现下列表述；只统计“出现”，不判断表述所处的上下文。", note: "同一份文书可以命中多项，所以占比之和大于 100%。", base: acc.length, rows: [
      ...tally(acc, [["basis_unable_to_pay", "载明“不能清偿到期债务”"], ["basis_balance_sheet", "载明“资产不足以清偿全部债务”"], ["basis_clearly_lacking", "载明“明显缺乏清偿能力”"], ["transfer_from_enforcement", "载明执行案件移送破产审查"], ["stopped_operating", "载明已停止经营 / 停业"], ["wage_arrears", "载明拖欠工资或劳动报酬"], ["no_employees", "载明无员工或职工已全部离职"]]),
    ] },
    petitioner_stated: { id: "petitioner_stated", question: "文书正文有没有写明申请人？", source: SITE, scope: "子样本中至少有一份文书读到正文的案件（受理阶段或宣告 / 终结阶段文书）", period: "采集日 2026-12-06",
      method: PET_METHOD, note: "没有写明申请人的案件不能算作任何一类；读不到正文的案件不在这张表里。", base: readBodies.length,
      rows: withPct(count(readBodies, (b) => (namedBodies.includes(b) ? "named" : "not_stated"), ["named", "not_stated"], (k) => (k === "named" ? "正文写明了申请人" : "正文没有写明申请人")), readBodies.length) },
    petitioner_named: { id: "petitioner_named", question: "正文写明的申请人是谁？", source: SITE, scope: "上一表中“正文写明了申请人”的案件", period: "采集日 2026-12-06",
      method: PET_METHOD, note: `案件页的“申请人”字段在这些案件里${fieldSaysDebtor.length === notDebtor.length ? "全部" : "多数"}填写债务人本人，与正文不一致。自然人申请人从公告里看不出是员工、房东还是其他债权人；子样本量小，不用来估计全部案件的比例。`, base: namedBodies.length,
      rows: withPct(count(namedBodies, (b) => petitionerOf.get(b.case_no).key, R.DOC_PETITIONER_ORDER, (k) => R.DOC_PETITIONER_LABELS[k] || k), namedBodies.length) },
    closing: { question: "宣告 / 终结阶段的文书里写了什么？（可多选）", source: SITE, scope: "子样本中有文字层的宣告或终结阶段文书", period: "采集日 2026-12-06",
      method: "同上，按关键词规则判断是否出现下列表述。", note: "同一份文书可以命中多项。这一组数字只说明“文书里通常怎么写”，不用来估计全部案件的比例。", base: clo.length, rows: tally(clo, [["declared_bankrupt", "载明宣告破产"], ["no_property_to_distribute", "载明无财产可供分配"], ["insufficient_for_expenses", "载明财产不足以清偿破产费用"], ["no_books", "载明未移交财务资料或无法清算"], ["distribution_plan", "载明分配方案或已分配"], ["nobody_sought_reorganisation", "载明无人申请重整"], ["stopped_operating", "载明已停止经营 / 停业"], ["wage_arrears", "载明拖欠工资或劳动报酬"], ["no_employees", "载明无员工或职工已全部离职"]]) },
    amounts: text.filter((x) => x.confirmed_claims_total || x.employee_claims || x.property_taken_over).map((x) => ({ no: x.no, title: x.title, stage: x.stage, url: x.url, confirmed_claims_total: x.confirmed_claims_total, employee_claims: x.employee_claims, property_taken_over: x.property_taken_over })),
    records: sel.map((b) => ({ no: b.case_no, respondent: b.respondent, docs: (b.docs_read || []).map((x) => ({ title: x.title, kind: x.kind, date: x.date, stage: x.stage, url: x.url, pdf_url: x.pdf_url, has_text: x.has_text, source_text: x.source_text || null, error: x.error || null, chars: x.chars || null,
      petitioner: x.petitioner || null, petitioner_label: R.DOC_PETITIONER_LABELS[x.petitioner] || null, flags: Object.fromEntries(["basis_unable_to_pay", "basis_balance_sheet", "basis_clearly_lacking", "transfer_from_enforcement", "declared_bankrupt", "no_property_to_distribute", "insufficient_for_expenses", "no_books", "distribution_plan", "stopped_operating", "wage_arrears", "no_employees", "nobody_sought_reorganisation"].filter((k) => x[k]).map((k) => [k, true])),
      snippets: x.snippets || null })) })),
  };
}

const stats = {
  meta: {
    generated_at: new Date().toISOString(), as_of: "2026-12-06", source_site: SITE, query: QUERY,
    population_rows: 2333, population_pages: 234, planned_pages: PLANNED, fetched_pages: fetchedPages, failed_pages: failedPages,
    duplicate_rows_removed: duplicateRows, n,
    review_status: "机器编码，未经人工逐条复核；规则见 rules.js（caseStage / applicantTypeOf / casePetitioner / provinceOf）。例外：“谁申请”一项的句式命中经过逐条人工核对，见正文子样本。",
    inputs: Object.fromEntries(["cases.json", "docs.json", "bodies.json"].filter((f) => fs.existsSync(path.join(DIR, f))).map((f) => [f, sha(f)])),
    what_this_is_not: "这里统计的是“在该平台公开的、名称或文本命中‘餐饮’的破产案件”，不是全部餐饮倒闭，也不是全部破产案件。没有进入破产程序的关店完全不在内；平台公开范围与命名习惯也会随时间和地区变化。",
    limits: [
      "不能算失败率。分子是“公开的破产案件”，分母（同期有多少餐饮企业在经营）在本站没有取得，两者范围也对不上。",
      "不是全部倒闭。没有进入破产程序的关店、注销、个体工商户停业，这里一条都没有；它们可能是数量最大的一类。",
      "年份之间不能直接比。6 个计划页没有取得，2022–2023 年立案的案件在样本里偏少；平台上公开多少，也受各地法院公开习惯影响。",
      `“谁申请”以文书正文为准，但只有 ${readBodies.length} 个案件读到了正文：${namedBodies.length} 个写明了申请人，其余没有写明；另外 ${n - readBodies.length} 个案件没有读正文。案件页的“申请人”字段与正文不一致，不能用。`,
      "“走到哪一步”靠文书标题识别。标题没写的（例如受理和终结写在同一份文书里）会归入“未见”，各地法院给文书起名也不统一。",
      "都是机器编码。规则写在 rules.js 里，可以重跑；但没有人逐案复核过这 164 条记录。发现错误可以通过“提交与纠错”指出。",
    ],
  },
  tables, flags, duration, cases, body,
};
const js = "/* 经营退出档案 · 倒闭统计（生成文件，请勿手改）\n * 由 node tools/build-stats.js 从 evidence/sample/ 生成。编码规则在 rules.js。\n */\n" +
  "(function (root) {\n  const stats = " + JSON.stringify(stats, null, 1) + ";\n  if (typeof module === \"object\" && module.exports) module.exports = stats; else root.EXIT_ARCHIVE_STATS = stats;\n})(typeof window !== \"undefined\" ? window : globalThis);\n";
fs.writeFileSync(path.join(__dirname, "..", "stats.js"), js);
fs.writeFileSync(path.join(__dirname, "..", "evidence", "stats-summary.json"), JSON.stringify({ meta: stats.meta, tables: Object.fromEntries(Object.entries(tables).map(([k, t]) => [k, { base: t.base, rows: t.rows }])), flags, duration: { base: duration.base, rows: duration.rows, median: duration.median }, body: body && { selected_cases: body.selected_cases, docs_with_text: body.docs_with_text, docs_without_text_layer: body.docs_without_text_layer, docs_unavailable: body.docs_unavailable, acceptance: body.acceptance, petitioner_stated: body.petitioner_stated, petitioner_named: body.petitioner_named, closing: body.closing } }, null, 1) + "\n");
console.log(`样本 ${n} 案（计划页 ${PLANNED.length}，取得 ${fetchedPages.length}，未取得 ${failedPages.length}；重复行 ${duplicateRows}）`);
for (const [k, t] of Object.entries(tables)) console.log(`  ${k}（基数 ${t.base}）：` + t.rows.map((r) => `${r.label} ${r.n}${r.pct == null ? "" : "（" + r.pct + "%）"}`).join("；"));
console.log(`  时长（基数 ${duration.base}，中位 ${duration.median} 个月）：` + duration.rows.map((r) => `${r.label} ${r.n}`).join("；"));
if (body) console.log(`  正文子样本：案件 ${body.selected_cases}，文书 ${body.docs_selected}，有文字层 ${body.docs_with_text}，无文字层 ${body.docs_without_text_layer}，未取得 ${body.docs_unavailable}`);
if (body) for (const t of [body.petitioner_stated, body.petitioner_named]) console.log(`  ${t.id}（基数 ${t.base}）：` + t.rows.map((r) => `${r.label} ${r.n}（${r.pct}%）`).join("；"));
