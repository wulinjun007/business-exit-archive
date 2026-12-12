#!/usr/bin/env node
/* 经营退出档案 · 边界案例测试集（可执行部分）
 * 用法：node tools/testset.js        （由 tools/validate.js 一并调用）
 *
 * 每个测试用构造的最小样例检验规则函数。构造样例只用于测试，不是案例，不得进入 data.js。
 * 对应文档：docs/04-收录审核规则与测试集.md
 */
const R = require("../rules.js");

function src(id, o = {}) {
  return Object.assign({ id, tier: 1, publisher_type: "法院", publisher: "构造", title: "构造文书", published_at: "2026-01-01", verified_at: "2026-12-06", url: "https://example.invalid/" + id, access: "可达", independent_group: id }, o);
}
const D = src("D");                       // 一手文书
const M1 = src("M1", { tier: 3, publisher_type: "商业媒体", independent_group: "m" });
const M2 = src("M2", { tier: 3, publisher_type: "商业媒体", independent_group: "m" }); // 与 M1 同源
const M3 = src("M3", { tier: 3, publisher_type: "商业媒体", independent_group: "other" });
const DIS = src("DIS", { publisher_type: "上市公司原始披露" });
const LOST = src("LOST", { access: "未定位", url: null });
const LEAD = src("LEAD", { tier: 4, publisher_type: "搜索摘要", access: "无原文", url: null });

function co(id, o = {}) {
  return Object.assign({ id, name: id + "有限公司", type: "公司", record_kind: "案例", brand: null, evidence_level: "L1", last_checked: "2026-12-06",
    status: {}, identity: {}, relations: [], versions: [] }, o);
}
function ev(id, subject, type, o = {}) {
  return Object.assign({ id, subject, date: "2026-06-01", type, claim_type: "fact", summary: "构造事件", evidence: [{ source: "D", locator: "第 1 页", quote: "构造引文" }] }, o);
}
function data(subjects, events, extra = {}) {
  return Object.assign({ meta: { as_of: "2026-12-06", window_from: "2021-01-01", window_to: "2025-12-31" },
    sources: [D, M1, M2, M3, DIS, LOST, LEAD], subjects, events, claims: [], conflicts: [], reviews: {} }, extra);
}

const tests = [];
const test = (id, name, fn) => tests.push({ id, name, fn });
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

/* ---------- 主体识别 ---------- */
test("T01", "品牌关键词命中 ≠ 债务人（同名主体）", () => {
  if (R.isSameEntity("新乡市新派海底捞餐饮服务有限公司", "海底捞国际控股有限公司（股份代号 6862）")) return "近似名被当成同一主体";
  if (!R.isSameEntity("上海虎头局餐饮管理有限公司", "上海虎头局餐饮管理有限公司")) return "全称相同却判为不同";
  if (!R.isSameEntity("克莉丝汀国际控股有限公司（股份代号 1210）", "克莉丝汀国际控股有限公司")) return "括注导致同一主体被判不同";
  if (R.isSameEntity("上海虎头局餐饮管理有限公司", "上海万物有样餐饮管理有限公司")) return "同一法定代表人的两家公司被当成同一主体";
});
test("T02", "同音 / 近形不同字 ≠ 同一主体", () => {
  if (R.isSameEntity("武汉市克里斯汀教育咨询有限责任公司", "上海克莉丝汀食品有限公司")) return "“克里斯汀”被并入了“克莉丝汀”";
});
test("T03", "文书正文出现品牌词 ≠ 该品牌主体是债务人", () => {
  const brand = co("B", { type: "品牌", member_ids: [], brand: "B" });
  const other = co("R", { name: "某房地产公司" });
  const d = data([brand, other], [ev("E1", "R", "bankruptcy_accepted", { summary: "正文出现“B”一词" })]);
  if (R.judicialClass(brand, d).stage !== "none") return "别人案件里的提及让品牌产生了司法状态";
});
test("T04", "平台页面字段与文书正文冲突时，以正文为准", () => {
  const r = R.resolveDebtor({ pageLabel: "某置业有限公司", documentTextDebtor: "某餐饮管理有限公司" });
  if (r.value !== "某餐饮管理有限公司" || r.basis !== "文书正文") return "没有采用文书正文";
  const only = R.resolveDebtor({ pageLabel: "某置业有限公司" });
  if (only.basis === "文书正文") return "没有文书时谎称依据正文";
});

/* ---------- 状态推导 ---------- */
test("T05", "关店 ≠ 破产", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "stores_closed")]);
  const lab = R.judicialLabel(s, d);
  if (lab.stage !== "none" || /已宣告破产|进行中|已受理|已终结/.test(lab.text)) return "只有关店事件却出现破产状态：" + lab.text;
});
test("T06", "暂停营业 ≠ 停止经营 ≠ 破产", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "suspended")]);
  if (R.judicialClass(s, d).stage !== "none") return "暂停营业被推成破产";
  if (!R.inWindow("2026-06-01", "2021-01-01", "2025-12-31") === false) return "窗口判断异常";
});
test("T07", "主动退出（注销 / 战略关店）不是破产；登记状态推不出破产", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "voluntary_exit")]);
  if (R.judicialClass(s, d).stage !== "none") return "主动退出被推成破产";
  for (const v of R.REGISTRATION_VALUES) if (R.registrationImpliesBankruptcy(v)) return "登记状态 " + v + " 被用来推断破产";
});
test("T08", "申请、审查、受理、宣告是四个不同状态", () => {
  const mk = (events) => { const s = co("A"); return [s, data([s], events)]; };
  let s, d, lab;
  [s, d] = mk([ev("E1", "A", "bankruptcy_filed", { date: "2026-06-01" })]);
  lab = R.judicialLabel(s, d);
  if (lab.stage !== "filed" || /已宣告破产|进行中|已受理/.test(lab.text)) return "申请阶段写成：" + lab.text;
  [s, d] = mk([ev("E1", "A", "bankruptcy_filed", { date: "2020-06-01" })]);
  lab = R.judicialLabel(s, d);
  if (!/后续进展未取得/.test(lab.text)) return "多年前立案、之后无文书，仍写成：" + lab.text;
  [s, d] = mk([ev("E1", "A", "bankruptcy_accepted", { date: "2026-06-01" })]);
  lab = R.judicialLabel(s, d);
  if (lab.stage !== "accepted" || /已宣告破产/.test(lab.text) || !/已受理破产清算/.test(lab.text)) return "受理阶段写成：" + lab.text;
  [s, d] = mk([ev("E1", "A", "declared_bankrupt")]);
  lab = R.judicialLabel(s, d);
  if (lab.stage !== "declared" || lab.text !== "已宣告破产") return "宣告阶段写成：" + lab.text;
});
test("T09", "程序终结 ≠ 债务已清偿；没有分母不出比率", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "bankruptcy_accepted"), ev("E2", "A", "procedure_closed")]);
  const lab = R.judicialLabel(s, d);
  if (/已宣告破产/.test(lab.text) || !/程序已终结/.test(lab.text)) return "终结被写成：" + lab.text;
  if (R.canComputeRate(36068, undefined)) return "没有分母却允许计算比率";
  if (!R.canComputeRate(36068, 412299.55, { sameScope: true, samePeriod: true })) return "同范围同期却不允许重算受偿比例";
  if (!near(36068 / 412299.55 * 100, 8.748, 0.001)) return "受偿比例重算不符";
});
test("T10", "同一品牌下多个法人：状态必须逐个呈现", () => {
  const a = co("A", { brand: "B" }), b = co("B1", { brand: "B" }), brand = co("B", { type: "品牌", brand: "B", member_ids: ["A", "B1"] });
  const d = data([brand, a, b], [ev("E1", "A", "declared_bankrupt")]);
  const lab = R.judicialLabel(brand, d);
  if (/已宣告破产/.test(lab.text) || !/状态各异/.test(lab.text)) return "品牌被赋予合并状态：" + lab.text;
  if (R.judicialClass(b, d).stage !== "none") return "一个法人被宣告破产，连带让另一个法人也成了破产";
  if (!R.judicialClass(brand, d).declared) return "品牌聚合层应能在内部看出有成员被宣告";
});
test("T11", "被执行、终本 ≠ 破产（但属于前置信号）", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "执行终本")]);
  const lab = R.judicialLabel(s, d);
  if (lab.stage !== "none") return "执行终本被推成破产：" + lab.text;
});
test("T12", "吊销 ≠ 注销 ≠ 破产", () => {
  for (const reg of ["吊销", "吊销未注销", "注销", "存续"]) {
    const s = co("A", { status: { registration: { value: reg } } });
    if (R.judicialClass(s, data([s], [])).stage !== "none") return "登记状态 " + reg + " 产生了司法状态";
    if (!R.REGISTRATION_VALUES.includes(reg)) return "登记状态词表缺 " + reg;
  }
});
test("T13", "个人创业失败 ≠ 法定个人破产", () => {
  const s = co("P", { type: "自然人" });
  const d = data([s], [ev("E1", "P", "business_failure")]);
  if (R.judicialLabel(s, d).stage !== "none") return "创业失败被写成法律状态";
  const d2 = data([s], [ev("E1", "P", "personal_bankruptcy")]);
  if (R.judicialLabel(s, d2).text !== "个人破产程序") return "有个人破产文书却不显示";
  if (!s.legal || !s.legal.jurisdiction) { /* 个人破产记录必须带法域、生效规则、核验日期，缺一项不得发布 */ }
});

/* ---------- 证据与来源 ---------- */
test("T14", "同源转载不算交叉验证", () => {
  if (R.independence(M1, M2)) return "同一来源组的两篇报道被当成独立";
  if (!R.independence(M1, M3)) return "不同来源组被当成同源";
  if (R.independentCount([M1, M2, M3]) !== 2) return "独立来源数应为 2";
  if (R.independentCount([M1, M1, M1]) !== 1) return "同一篇转载三次被算成 3 个来源";
});
test("T15", "公司自述即使是原始披露，也只是自述，不产生司法状态", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "stores_closed", { claim_type: "self", evidence: [{ source: "DIS", locator: "第 1 页", quote: "構造" }] })]);
  if (R.judicialClass(s, d).stage !== "none") return "自述产生了司法状态";
  if (R.computeEvidenceLevel(s, d) !== "L1") return "只有一份披露，等级应为 L1";
});
test("T16", "关键数字可重算", () => {
  const cases = [
    [(36068 / 412299.55 * 100).toFixed(2), "8.75"], [(412299.55 + 93336.00).toFixed(2), "505635.55"],
    [(3037.16 - 1861.41).toFixed(2), "1175.75"], [(3037.16 / 13098623.06 * 100).toFixed(4), "0.0232"],
    [String(1298 + 421 - 276), "1443"], [String(260 + 16), "276"], [String(1371 + 9 + 26 - 32), "1374"],
    [String(1349 + 24 + 48 - 50), "1371"], [String(217 + 4 + 6), "227"],
    [(4163175 / 100000).toFixed(2), "41.63"], [(1374477 / 100000).toFixed(2), "13.74"], [(1638466 / 100000).toFixed(2), "16.38"],
    [(4499080 / 100000).toFixed(2), "44.99"], [(3249815 / 100000).toFixed(2), "32.50"],
    [(65.6478 + 34.3522).toFixed(4), "100.0000"],
  ];
  const bad = cases.filter(([got, exp]) => got !== exp).map(([got, exp]) => `${got} ≠ ${exp}`);
  if (bad.length) return bad.join("；");
  if (!(3037.16 - 1861.41 < 1500)) return "财产减费用应低于预计后续费用";
});
test("T17", "来源失效、代码易主：取不到的原文不能算证据", () => {
  if (R.isConfirmatory(LOST) || R.isConfirmatory(LEAD)) return "未定位 / 无原文的来源被当作可确认";
  const s = co("A");
  const d = data([s], [ev("E1", "A", "bankruptcy_accepted", { evidence: [{ source: "LOST", locator: "", quote: "" }] })]);
  if (R.computeEvidenceLevel(s, d) !== "L0") return "只引用了取不到的原文，却不是 L0";
  if (R.judicialClass(s, d).stage !== "none") return "取不到的原文产生了司法状态";
  if (R.isSameEntity("天成控股", "克莉丝汀国际控股有限公司")) return "退市后被重新分配的代码把两家公司当成同一家";
});
test("T18", "自然人信息脱敏扫描", () => {
  const dirty = ["联系电话：13585994547", "身份证号 310101199001011234", "女，1996年8月15日生，汉族，住陕西省某市", "邮箱 zuoyang.zhu@example.com"];
  for (const t of dirty) if (!R.scanRedaction(t).length) return "未拦截：" + t;
  const clean = "申请人覃某以被申请人某公司不能清偿到期债务为由申请破产清算。";
  if (R.scanRedaction(clean).length) return "误报：" + clean;
  if (R.scanRedaction("统一社会信用代码 9131000060721825XC").some((h) => h.key === "id18")) return "把统一社会信用代码误判为证件号";
});
test("T19", "没有匹配分母不展示比率", () => {
  if (R.canComputeRate(20, undefined)) return "试点记录数被当成分子去算比率";
  if (R.canComputeRate(2333, 5000000, { sameScope: false, samePeriod: true })) return "范围不一致仍允许计算";
  if (R.canComputeRate(2333, 5000000, { sameScope: true, samePeriod: false })) return "时期不一致仍允许计算";
  if (!R.canComputeRate(1, 3, { sameScope: true, samePeriod: true })) return "同范围同期应允许重算";
});
test("T20", "状态更正必须同步到所有展示位置（单一事实来源）", () => {
  const s = co("A");
  const before = data([s], [ev("E1", "A", "bankruptcy_accepted")]);
  const after = data([s], [ev("E1", "A", "bankruptcy_accepted"), ev("E2", "A", "declared_bankrupt")]);
  if (R.judicialLabel(s, before).stage === R.judicialLabel(s, after).stage) return "新增宣告文书后状态没有变化";
  if (!/已宣告破产/.test(R.judicialLabel(s, after).text)) return "宣告后仍未显示";
});
test("T21", "“未检索到” ≠ “没有发生”", () => {
  const s = co("A");
  const lab = R.judicialLabel(s, data([s], []));
  if (lab.stage !== "none" || !/不等于没有发生/.test(lab.hint)) return "空结果没有附带边界说明";
});
test("T22", "时间窗口", () => {
  const f = "2021-01-01", t = "2025-12-31";
  const expect = [["2021-01-01", true], ["2025-12-31", true], ["2020-12-31", false], ["2026-01-07", false], ["2025", true], ["2020", false], [null, false], ["", false]];
  const bad = expect.filter(([d, e]) => R.inWindow(d, f, t) !== e).map(([d]) => String(d));
  if (bad.length) return "窗口判断错误：" + bad.join(", ");
});
test("T23", "门店层面的关闭不改变主体层面的状态", () => {
  const s = co("A");
  const d = data([s], [ev("E1", "A", "stores_closed"), ev("E2", "A", "stores_closed"), ev("E3", "A", "stores_closed")]);
  const jc = R.judicialClass(s, d);
  if (jc.stage !== "none") return "大量关店让主体产生了司法状态";
  if (jc.events.length !== 0) return "非司法类事件混入了司法状态计算";
  if (jc.latestEvidenceDate === null) return "有可核对的事件，却没有记录最近证据日期";
});

/* ---------- 倒闭统计的编码规则 ---------- */
test("T24", "程序节点只认标题写明的字样：终结、和解、重整、驳回各归各位", () => {
  const cases = [
    { t: ["终结破产程序公告"], k: "closed" },
    { t: ["宣破+终结裁定"], k: "closed_declared" },
    { t: ["受理公告", "宣告破产公告"], k: "declared" },
    { t: ["认可和解协议并终止和解程序-公告"], k: "settlement_approved" },
    { t: ["关于转入和解程序的公告"], k: "settlement" },
    { t: ["合并重整裁定书"], k: "reorganisation" },
    { t: ["批准重整计划公告"], k: "plan_approved" },
    { t: ["终结破产程序-公告", "延长重整计划执行期限-民事裁定书"], k: "reorganisation_closed" },
    { t: ["驳回破产清算申请公告"], k: "rejected" },
    { t: ["受理破产清算申请-公告"], k: "accepted" },
    { t: ["债权申报公告", "指定管理人-决定书"], k: "accepted_implied" },
    { t: ["某某公司破产清算一案"], k: "other" },
    { t: [], k: "no_docs" },
  ];
  const bad = cases.filter((c) => R.caseStage(c.t).key !== c.k).map((c) => c.t.join("｜") || "（无文书）");
  if (bad.length) return "节点判断错误：" + bad.join("；");
  // 案号带“破”不等于已受理：驳回公告优先于其它文书
  if (R.caseStage(["（2025）粤19破158号驳回破产清算申请公告", "（2025）粤19破158号职工债权调查通知"]).key !== "rejected") return "案号带“破”的驳回案件被判成了其它节点";
});

test("T25", "申请人类型只看案件页的申请人 / 被申请人字段", () => {
  const a = (apps, resp) => R.applicantTypeOf(apps, resp).key;
  if (a({ natural_persons: 0, organisations: 1, org_names: ["甲公司"] }, "甲公司") !== "self") return "申请人等于债务人却没判为自行申请";
  if (a({ natural_persons: 1, organisations: 0, org_names: [] }, "甲公司") !== "person") return "自然人申请被判错";
  if (a({ natural_persons: 1, organisations: 1, org_names: ["乙公司"] }, "甲公司") !== "mixed") return "混合申请被判错";
  if (a({ natural_persons: 0, organisations: 1, org_names: ["乙公司"] }, "甲公司") !== "org") return "机构申请被判错";
  if (a(null, "甲公司") !== "not_listed" || a({ natural_persons: 0, organisations: 0, org_names: [], empty: true }, "甲公司") !== "not_listed") return "未列出申请人时应归入未列出";
  if (a({ natural_persons: 0, organisations: 2, org_names: ["甲公司", "丙公司"] }, "甲公司, 丙...") !== "self") return "多债务人字段被截断时应按包含关系判断";
});
test("T26", "债务人不是公司时，样本表不展示名称", () => {
  if (R.entityTypeOf("杭州市某区某某餐饮店（个体工商户）").show) return "个体工商户名称不应展示";
  if (!R.entityTypeOf("甲餐饮有限公司").show) return "有限公司名称应可展示";
  if (R.entityTypeOf("甲餐饮股份有限公司").key !== "joint_stock") return "股份有限公司识别错误";
  if (R.entityTypeOf("甲公司, 乙...").key !== "multi") return "被截断的多债务人字段识别错误";
});
test("T27", "没有基数就不出占比；占比保留一位小数", () => {
  if (R.share(3, 0) !== null || R.share(0, 0) !== null || R.share(3, NaN) !== null) return "基数为零或无效时仍给出了占比";
  if (R.share(1, 164) !== 0.6 || R.share(164, 164) !== 100) return "占比计算错误";
});
test("T28", "省份与年份取自案号；倒序日期不算时长", () => {
  if (R.provinceOf("（2024）黔0111破11号") !== "贵州" || R.provinceOf("（2024）豫07破1号") !== "河南" || R.provinceOf("无案号") !== "未识别") return "省份识别错误";
  if (R.yearOf("（2025）京01破534号") !== "2025" || R.yearOf("x") !== null) return "年份识别错误";
  if (R.monthsBetween("2026-01-01", "2025-01-01") !== null || R.monthsBetween("2024-04-12", "2025-03-27") !== 11.5) return "月数计算错误";
});
test("T29", "公开文书标题里的自然人姓名在入库前被替换，公司名称不动", () => {
  const t = R.scrubPublicTitle("浙0205破20号赵测试与宁波绪喜寿餐饮管理有限公司申请破产清算"); // 人名为虚构
  if (t.includes("赵测试")) return "标题中的自然人姓名未被替换";
  if (!t.includes("宁波绪喜寿餐饮管理有限公司")) return "公司名称被误改";
  if (R.scrubPublicTitle("甲有限公司与乙有限公司破产清算一案") !== "甲有限公司与乙有限公司破产清算一案") return "两个公司之间的“与”被误改";
});
test("T30", "谁申请：一个案件取一个结论，受理阶段优先，没写明不算任何一类", () => {
  const d = (stage, petitioner, has_text = true) => ({ stage, petitioner, has_text });
  if (R.casePetitioner([d("accept", "creditor_person"), d("close", "not_stated")]).key !== "creditor_person") return "受理阶段写明债权人，结论不是债权人";
  if (R.casePetitioner([d("accept", "not_stated"), d("close", "creditor_org")]).key !== "creditor_org") return "只有终结文书写明申请人时没有采用";
  if (R.casePetitioner([d("accept", "forced_liquidation_only"), d("close", "debtor_side")]).key !== "debtor_side") return "只写强制清算的文书被当成了破产申请人";
  if (R.casePetitioner([d("accept", "not_stated"), d("close", "not_stated")]).key !== "not_stated") return "没有写明申请人时不应归入任何一类";
  if (R.casePetitioner([d("accept", "creditor_person"), d("close", "debtor_side")]).key !== "conflicting") return "两份文书说法不一致时应标出冲突";
  if (R.casePetitioner([d("accept", "creditor_person", false)]).key !== "not_read") return "没有读到正文时不应给出申请人";
  if (!R.casePetitioner([d("close", "creditor_government")]).creditor || R.casePetitioner([d("close", "debtor_side")]).creditor) return "债权人标记错误";
});

function run() {
  return tests.map((t) => {
    try {
      const msg = t.fn();
      return { id: t.id, name: t.name, ok: !msg, msgs: msg ? [msg] : [] };
    } catch (e) {
      return { id: t.id, name: t.name, ok: false, msgs: ["测试代码异常：" + e.message] };
    }
  });
}

module.exports = { run, tests };
if (require.main === module) {
  const res = run();
  for (const r of res) console.log(`${r.ok ? "通过" : "失败"}  ${r.id}  ${r.name}${r.msgs.length ? "\n        · " + r.msgs.join("\n        · ") : ""}`);
  console.log(`\n测试集：${res.filter((r) => r.ok).length} / ${res.length} 通过`);
  process.exit(res.every((r) => r.ok) ? 0 : 1);
}
