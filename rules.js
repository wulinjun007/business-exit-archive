/* 经营退出档案 · 规则模块
 * 纯函数，无副作用。网站与校验工具共用，保证“文档里写的规则”和“页面上显示的状态”来自同一处。
 * 核心原则：状态只从可核对的一手材料推导；推导不出来的，显示“未知 / 未核验”，不补默认值。
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.EXIT_RULES = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  const MAX_TIER = 2; // 一手（1）与官方通报 / 官方媒体（2）可用于确认事实；商业媒体（3）、搜索摘要（4）不行
  const DOC_PUBLISHER_TYPES = ["法院", "管理人", "上市公司原始披露", "法院官方媒体", "政府网站转载党报"];
  const JUDICIAL_TYPES = ["bankruptcy_filed", "bankruptcy_accepted", "declared_bankrupt", "procedure_closed", "personal_bankruptcy", "restructuring"];
  const CORE_TYPES = ["bankruptcy_filed", "bankruptcy_accepted", "declared_bankrupt", "procedure_closed", "stores_closed", "suspended", "personal_bankruptcy", "restructuring"];

  const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));

  function pad(date) {
    if (!date) return null;
    const parts = String(date).split("-").map((p) => p.padStart(2, "0"));
    while (parts.length < 3) parts.push(parts.length === 1 ? "01" : "01");
    return parts.slice(0, 3).join("-");
  }

  function inWindow(date, from, to) {
    const d = pad(date);
    return !!d && d >= from && d <= to;
  }

  /* 主体是否就是案件的债务人 / 被申请人：要求全称完全一致。包含、近似、同音都不算。 */
  function isSameEntity(casePartyName, subjectName) {
    if (!casePartyName || !subjectName) return false;
    const norm = (s) => String(s).replace(/[（(][^）)]*[）)]/g, "").replace(/[\s·•,，。]/g, "");
    return norm(casePartyName) === norm(subjectName);
  }

  /* 平台页面的“债务人”栏与文书正文不一致时，以文书正文为准 */
  function resolveDebtor({ pageLabel, documentTextDebtor }) {
    if (documentTextDebtor) return { value: documentTextDebtor, basis: "文书正文" };
    if (pageLabel) return { value: pageLabel, basis: "平台页面字段（未见文书正文）" };
    return { value: null, basis: "无" };
  }

  /* 已链接到某主体的全部来源（事件、判断、状态、登记事项、关系） */
  function linkedSourceIds(subjectId, data) {
    const ids = new Set();
    const add = (arr) => (arr || []).forEach((x) => ids.add(x));
    const subj = data.subjects.find((s) => s.id === subjectId);
    if (!subj) return ids;
    for (const ev of data.events) if (ev.subject === subjectId) add(ev.evidence.map((e) => e.source));
    for (const c of data.claims) if (c.subject === subjectId) add(c.supports);
    if (subj.status) for (const axis of Object.values(subj.status)) add(axis.evidence);
    if (subj.identity) for (const f of Object.values(subj.identity)) add(f.evidence);
    for (const r of subj.relations || []) add(r.evidence);
    const review = data.reviews[subjectId];
    if (review) {
      for (const key of ["model_and_assumptions", "early_signals", "choices_then", "financial_changes", "data_to_check"]) {
        for (const row of review[key] || []) add(row.evidence);
      }
      for (const item of review.checklist || []) add(item.basis);
    }
    return ids;
  }

  function sourceOf(id, data) {
    return data.sources.find((s) => s.id === id) || null;
  }

  /* 可用于确认事实的来源：等级 ≤ 2，且原文本次确实取到（“可达”） */
  function isConfirmatory(source) {
    return !!source && source.tier <= MAX_TIER && source.access === "可达";
  }

  function isDocument(source) {
    return !!source && DOC_PUBLISHER_TYPES.includes(source.publisher_type);
  }

  function linkedEvents(subjectId, data, memberIds) {
    const scope = new Set(memberIds && memberIds.length ? [subjectId, ...memberIds] : [subjectId]);
    return data.events.filter((e) => scope.has(e.subject));
  }

  /* 证据等级：由已链接的来源计算，而不是人工评定 */
  function computeEvidenceLevel(subject, data) {
    const memberIds = subject.type === "品牌" ? subject.member_ids || [] : [];
    const ids = linkedSourceIds(subject.id, data);
    for (const m of memberIds) for (const x of linkedSourceIds(m, data)) ids.add(x);
    const srcs = [...ids].map((id) => sourceOf(id, data)).filter(isConfirmatory);
    if (srcs.length === 0) return "L0";
    const events = linkedEvents(subject.id, data, memberIds).filter((ev) =>
      ev.evidence.some((e) => isConfirmatory(sourceOf(e.source, data))));
    const hasDoc = srcs.some(isDocument);
    if (srcs.length < 2 || !hasDoc || events.length < 2) return "L1";
    const review = data.reviews[subject.id] ||
      (subject.brand && data.reviews[subject.brand] && (data.reviews[subject.brand].core_subjects || []).includes(subject.id)
        ? data.reviews[subject.brand] : null);
    if (!review) return "L2";
    const ownDisclosures = new Set(
      data.events.filter((e) => e.subject === subject.id)
        .flatMap((e) => e.evidence.map((x) => x.source))
        .map((id) => sourceOf(id, data))
        .filter((s) => s && s.tier === 1 && s.publisher_type === "上市公司原始披露" && s.access === "可达")
        .map((s) => s.id));
    return review.grade === "L4" && ownDisclosures.size >= 3 ? "L4" : "L3";
  }

  /* 司法状态：只看“事实”类事件，且必须有可核对的文书 */
  function judicialClass(subject, data) {
    const memberIds = subject.type === "品牌" ? subject.member_ids || [] : [];
    const confirmed = linkedEvents(subject.id, data, memberIds).filter(
      (ev) => ev.claim_type === "fact" && ev.evidence.some((e) => isConfirmatory(sourceOf(e.source, data))));
    const events = confirmed.filter((ev) => JUDICIAL_TYPES.includes(ev.type));
    const has = (t) => events.some((ev) => ev.type === t);
    const declared = has("declared_bankrupt");
    const closed = has("procedure_closed");
    const accepted = has("bankruptcy_accepted");
    const filed = has("bankruptcy_filed");
    const personal = has("personal_bankruptcy") || has("restructuring");
    const stage = declared ? "declared" : closed ? "closed" : accepted ? "accepted" : filed ? "filed" : personal ? "personal" : "none";
    const latestEvidenceDate = confirmed.map((ev) => pad(ev.date)).filter(Boolean).sort().pop() || null;
    return { stage, declared, closed, accepted, filed, personal, events, latestEvidenceDate };
  }

  const JUDICIAL_LABELS = {
    declared: "已宣告破产",
    closed: "破产程序已终结",
    accepted: "破产清算进行中",
    filed: "破产申请审查中",
    personal: "个人破产程序",
    none: "未见破产程序记录",
  };

  /* 展示用的司法状态标签。
   * - 品牌不是法律主体：只给出“各法人状态各异”，绝不给品牌一个合并的状态。
   * - 只受理、且之后长期没有新文书时，写“后续进展未取得”，不写“进行中”。 */
  function judicialLabel(subject, data) {
    if (subject.type === "品牌") {
      const n = (subject.member_ids || []).length;
      return { text: n + " 个法人 · 状态各异", tone: "mixed", stage: "brand", hint: "品牌没有法律状态。每个法人的状态须分别查看。" };
    }
    const jc = judicialClass(subject, data);
    if (jc.stage === "none") {
      return { text: JUDICIAL_LABELS.none, tone: "unknown", stage: "none", hint: "本站检索范围内没有可核对的破产文书；不等于没有发生。" };
    }
    const asOf = pad(data.meta.as_of);
    const latest = jc.latestEvidenceDate;
    const stale = !!latest && (Date.parse(asOf) - Date.parse(latest)) > 365 * 86400000;
    const texts = [];
    if (jc.declared) texts.push("已宣告破产");
    if (jc.closed) texts.push("程序已终结");
    if (!jc.declared && !jc.closed && jc.accepted) texts.push(stale ? "已受理破产清算（后续进展未取得）" : "已受理破产清算");
    if (!jc.declared && !jc.closed && !jc.accepted && jc.filed) texts.push(stale ? "破产申请已立案（后续进展未取得）" : "破产申请审查中");
    if (!texts.length) texts.push(JUDICIAL_LABELS.personal);
    const tone = jc.declared || jc.closed ? "bad" : "warn";
    return { text: texts.join(" · "), tone, stage: jc.stage, latest, stale, declared: jc.declared, closed: jc.closed };
  }

  /* 同一独立来源组的两篇报道不构成交叉验证 */
  function independence(sourceA, sourceB) {
    if (!sourceA || !sourceB) return false;
    if (sourceA.id === sourceB.id) return false;
    if (sourceA.independent_group && sourceA.independent_group === sourceB.independent_group) return false;
    return true;
  }

  function independentCount(sources) {
    return new Set(sources.map((s) => s.independent_group || s.id)).size;
  }

  /* 自然人信息扫描：命中任何一项即不得发布 */
  const REDACTION_PATTERNS = [
    { key: "mobile", re: /(?<!\d)1[3-9]\d{9}(?!\d)/g, msg: "疑似手机号" },
    { key: "id18", re: /(?<![0-9A-Z])\d{17}[0-9Xx](?![0-9A-Z])/g, msg: "疑似 18 位证件号" },
    { key: "dob", re: /(19|20)\d{2}年\d{1,2}月\d{1,2}日(?:出\s*生|生)(?=[，,。；;、\s（）)]|$)/g, msg: "疑似出生日期" },
    { key: "residence", re: /住(?:上海|江苏|浙江|北京|广东|山东|陕西|安徽|河南|湖北|湖南|四川|福建|河北|江西)/g, msg: "疑似住址" },
    { key: "email", re: /[\w.+-]+@[\w-]+\.[\w.-]+/g, msg: "疑似邮箱" },
    { key: "idwords", re: /身份证号|公民身份号码/g, msg: "证件号码字样" },
    { key: "longdigits", re: /(?<![\dA-Za-z])\d{11,}(?![\dA-Za-z])/g, msg: "疑似证件、账户或电话号码（11 位以上数字串）" },
  ];

  function scanRedaction(text) {
    const hits = [];
    for (const p of REDACTION_PATTERNS) {
      const re = new RegExp(p.re.source, p.re.flags);
      let m;
      while ((m = re.exec(text))) hits.push({ key: p.key, msg: p.msg, at: m.index });
    }
    return hits;
  }

  /* 登记状态与破产是两个独立维度：任何登记状态都不能推出“破产” */
  const REGISTRATION_VALUES = ["存续", "在业", "吊销", "吊销未注销", "注销", "迁出", "未核验", "未识别", "不适用"];
  function registrationImpliesBankruptcy() { return false; }

  /* 没有匹配分母就不出比率 */
  function canComputeRate(numerator, denominator, { sameScope, samePeriod } = {}) {
    return Number.isFinite(numerator) && Number.isFinite(denominator) && denominator > 0 && !!sameScope && !!samePeriod;
  }

  function fmtMoney(yuan) {
    if (!Number.isFinite(yuan)) return "—";
    return yuan.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* ---------- 倒闭统计：只从案件页字段与文书标题推导的编码 ----------
   * 这些编码回答的是“程序走到了哪一步”，不是“经营为什么失败”。标题里没有的字，一律归入“未能识别”。 */
  const PROVINCE_CODES = { 京: "北京", 津: "天津", 沪: "上海", 渝: "重庆", 冀: "河北", 豫: "河南", 云: "云南", 辽: "辽宁", 黑: "黑龙江", 湘: "湖南", 皖: "安徽", 鲁: "山东", 新: "新疆", 苏: "江苏", 浙: "浙江", 赣: "江西", 鄂: "湖北", 桂: "广西", 甘: "甘肃", 晋: "山西", 蒙: "内蒙古", 陕: "陕西", 吉: "吉林", 闽: "福建", 贵: "贵州", 黔: "贵州", 粤: "广东", 青: "青海", 藏: "西藏", 川: "四川", 宁: "宁夏", 琼: "海南" };

  function provinceOf(caseNo) {
    const m = /[（(]\d{4}[）)]\s*([\u4e00-\u9fa5])/.exec(caseNo || "");
    return m ? PROVINCE_CODES[m[1]] || "未识别" : "未识别";
  }

  function yearOf(caseNo) {
    const m = /[（(](\d{4})[）)]/.exec(caseNo || "");
    return m ? m[1] : null;
  }

  /* 债务人名称的登记形态。不是公司的名称（个体工商户、自然人）不在样本表里展示名称。 */
  function entityTypeOf(name) {
    const n = String(name || "");
    if (!n) return { key: "blank", label: "未载明", show: false };
    if (/\.\.\.|…/.test(n) || /[,，]/.test(n)) return { key: "multi", label: "多债务人或字段被截断", show: true };
    if (/股份有限公司$/.test(n)) return { key: "joint_stock", label: "股份有限公司", show: true };
    if (/有限公司$/.test(n)) return { key: "limited", label: "有限公司", show: true };
    if (/公司$/.test(n)) return { key: "other_company", label: "其他公司", show: true };
    return { key: "non_company", label: "非公司主体（个体工商户等）", show: false };
  }

  /* 案件页字段：只看“申请人 / 被申请人”两个字段，不读文书。
   * 显示文字一律带“案件页字段”：这个字段与文书正文对不上（子样本里正文写明申请人的案件，申请人多为债权人，
   * 字段却全部填写债务人本人），所以它只说明“页面怎么填”，不说明“谁申请”。实际申请人见 casePetitioner。 */
  function applicantTypeOf(applicants, respondent) {
    if (!applicants || applicants.empty) return { key: "not_listed", label: "案件页未列出申请人" };
    const r = String(respondent || "").replace(/\s+/g, "");
    const orgs = applicants.org_names || [];
    if (orgs.some((o) => r.includes(o))) return { key: "self", label: "案件页字段：申请人填写债务人本人" };
    if (applicants.natural_persons > 0 && orgs.length) return { key: "mixed", label: "案件页字段：自然人与机构" };
    if (applicants.natural_persons > 0) return { key: "person", label: "案件页字段：自然人" };
    if (orgs.length) return { key: "org", label: "案件页字段：机构" };
    return { key: "unknown", label: "申请人字段未能识别" };
  }

  const TITLE_FLAGS = [
    ["rejected", /驳回.{0,10}(?:破产|清算|重整)|驳回破产/],
    ["closed", /终结|终止/],
    ["settlement", /和解/],
    ["settlement_approved", /认可和解协议|和解协议.{0,8}(?:认可|生效)/],
    ["reorganisation", /重整/],
    ["plan_approved", /批准重整计划|重整计划.{0,10}(?:获批|获.{0,6}批准|批准)/],
    ["declared", /宣告|宣破/],
    ["accepted", /受理/],
    ["distribution", /分配/],
    ["auction", /拍卖|变卖/],
    ["employee_claims", /职工债权|劳动债权/],
    ["claims", /债权申报|申报债权|债权表|债权确认|无异议债权|债权人会议|一债会|二债会|债会|指定管理人/],
    ["takeover", /接管/],
    ["lost_seal", /遗失|作废|丢失/],
    ["capital_call", /出资|追缴/],
    ["labor", /解除劳动|劳动关系/],
  ];
  const flagRe = (key) => TITLE_FLAGS.find((x) => x[0] === key)[1];
  /* 读过正文的子样本：关键词规则的命中项与显示名称 */
  const BODY_FLAG_LABELS = {
    basis_unable_to_pay: "不能清偿到期债务", basis_balance_sheet: "资产不足以清偿全部债务", basis_clearly_lacking: "明显缺乏清偿能力", transfer_from_enforcement: "执行移送破产审查",
    declared_bankrupt: "宣告破产", no_property_to_distribute: "无财产可供分配", insufficient_for_expenses: "财产不足以清偿破产费用", no_books: "未移交财务资料 / 无法清算",
    distribution_plan: "分配方案 / 已分配", stopped_operating: "已停止经营", wage_arrears: "拖欠工资", no_employees: "无员工或职工债权为零", nobody_sought_reorganisation: "无人申请重整",
  };
  const PETITIONER_LABELS = { self: "债务人（被执行人）提出", creditor_or_other: "申请人不是债务人", transfer_from_enforcement: "执行案件移送破产审查", unknown: "正文未出现“申请人”", not_read: "未读受理阶段文书" };
  /* 文书正文写明的申请人。句式识别在采集脚本里做（“根据 ××× 的申请”“受理 ××× 对 ××× 的破产清算申请”等），
   * 这里放显示文字和汇总规则。自然人姓名与个体工商户名称不入库，只存类别。 */
  const DOC_PETITIONER_LABELS = {
    creditor_person: "债权人 · 自然人", creditor_sole_proprietor: "债权人 · 个体工商户", creditor_org: "债权人 · 企业或机构", creditor_government: "债权人 · 行政机关",
    debtor_side: "债务人一方（清算组或管理人）", debtor: "债务人自己署名提出", other: "写明了但未能归类", unknown_masked: "写明了但申请人已隐去",
    not_stated: "正文没有写明申请人", forced_liquidation_only: "只写了强制清算的申请人", conflicting: "同一案件的文书说法不一致", not_read: "未读到正文",
  };
  const DOC_PETITIONER_ORDER = ["creditor_person", "creditor_org", "creditor_government", "creditor_sole_proprietor", "debtor_side", "debtor", "other", "unknown_masked", "conflicting"];
  /* 一个案件取一个结论：受理阶段文书优先，其次宣告 / 终结阶段文书；只写强制清算的不算；
   * 写明的类别不止一种记为 conflicting；没有写明记为 not_stated。没有写明的不能算作任何一类申请人。 */
  function casePetitioner(docs) {
    const read = (docs || []).filter((d) => d && d.has_text);
    const pick = (stage) => read.filter((d) => d.stage === stage).map((d) => d.petitioner).filter((k) => k && k !== "not_stated" && k !== "forced_liquidation_only");
    const keys = [...new Set([...pick("accept"), ...pick("close")])];
    const key = !read.length ? "not_read" : !keys.length ? "not_stated" : keys.length === 1 ? keys[0] : "conflicting";
    return { key, label: DOC_PETITIONER_LABELS[key] || key, creditor: /^creditor_/.test(key) };
  }
  function titleFlags(title) {
    return Object.fromEntries(TITLE_FLAGS.map(([k, re]) => [k, re.test(title || "")]));
  }

  /* 程序节点的显示文字。只识别标题写明的字样；“未见”只表示标题里没有，不表示没有发生。 */
  const STAGE_LABELS = {
    reorganisation_closed: "重整程序，已见终结文书", plan_approved: "重整计划获批准", settlement_closed: "和解程序，已见终结文书", settlement_approved: "和解协议获法院认可",
    reorganisation: "进入重整程序（含合并重整），未见结果文书", settlement: "转入和解程序，未见结果文书", rejected: "破产申请被驳回",
    closed_declared: "已宣告破产，程序已终结", closed: "程序已终结（未见宣告文书）", declared: "已宣告破产，未见终结文书",
    accepted: "已受理，未见宣告或终结文书", accepted_implied: "见债权申报、指定管理人或债权人会议文书，未见宣告或终结", other: "有文书，标题无法识别程序节点", no_docs: "案件页未列出文书",
  };
  const STAGE_ORDER = ["reorganisation_closed", "plan_approved", "settlement_closed", "settlement_approved", "reorganisation", "settlement", "rejected", "declared", "closed_declared", "closed", "accepted", "accepted_implied", "other", "no_docs"];

  /* 一个案件的程序节点：由它名下全部文书标题判断，依次看驳回 → 和解 → 重整 → 终结 → 宣告 → 受理 → 债权申报等。 */
  function caseStage(titles) {
    const list = titles || [];
    const has = (key) => list.some((t) => flagRe(key).test(t || ""));
    let key = "other";
    if (!list.length) key = "no_docs";
    else if (has("rejected")) key = "rejected";
    else if (has("settlement")) key = has("settlement_approved") ? "settlement_approved" : has("closed") ? "settlement_closed" : "settlement";
    else if (has("reorganisation")) key = has("closed") ? "reorganisation_closed" : has("plan_approved") ? "plan_approved" : "reorganisation";
    else if (has("closed")) key = has("declared") ? "closed_declared" : "closed";
    else if (has("declared")) key = "declared";
    else if (has("accepted")) key = "accepted";
    else if (has("claims") || has("takeover")) key = "accepted_implied";
    return { key, label: STAGE_LABELS[key], order: STAGE_ORDER.indexOf(key) };
  }

  function monthsBetween(from, to) {
    const a = pad(from), b = pad(to);
    if (!a || !b) return null;
    const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
    const raw = (y2 - y1) * 12 + (m2 - m1) + (d2 - d1) / 30;
    return raw < 0 ? null : Math.round(raw * 10) / 10;
  }

  /* 占比只在该表自己声明的基数上计算；基数不明的表不出占比 */
  function share(n, base) {
    if (!Number.isFinite(n) || !Number.isFinite(base) || base <= 0) return null;
    return Math.round((n / base) * 1000) / 10;
  }

  /* 平台公开的文书标题里偶尔带自然人姓名（“某人与某公司……”）。入库前替换；公司之间的“与”不动。 */
  function scrubPublicTitle(title) {
    return String(title || "")
      .replace(/(^|[^\u4e00-\u9fa5]|[号案])([\u4e00-\u9fa5]{2,4})(?=与[\u4e00-\u9fa5]{2,16}?(?:公司|厂|店|中心|集团|商行))/g, "$1〔自然人〕")
      .replace(/(申请人|法定代表人|经营者)[：:]?[\u4e00-\u9fa5]{2,4}(?=[\s，,。；;、（(]|$)/g, "$1〔已隐去〕");
  }

  return {
    MAX_TIER, DOC_PUBLISHER_TYPES, JUDICIAL_TYPES, CORE_TYPES, JUDICIAL_LABELS, REGISTRATION_VALUES,
    pad, inWindow, isSameEntity, resolveDebtor, linkedSourceIds, sourceOf, isConfirmatory, isDocument,
    linkedEvents, computeEvidenceLevel, judicialClass, judicialLabel, independence, independentCount,
    scanRedaction, registrationImpliesBankruptcy, canComputeRate, fmtMoney, byId,
    PROVINCE_CODES, provinceOf, yearOf, entityTypeOf, applicantTypeOf, TITLE_FLAGS, flagRe, titleFlags, BODY_FLAG_LABELS, PETITIONER_LABELS, DOC_PETITIONER_LABELS, DOC_PETITIONER_ORDER, casePetitioner, STAGE_LABELS, STAGE_ORDER, caseStage, monthsBetween, share, scrubPublicTitle,
  };
});
