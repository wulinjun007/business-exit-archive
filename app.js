/* 经营退出档案 · 页面逻辑
 * 纯静态、无构建步骤。所有页面从 data.js 渲染；状态文字只从 rules.js 推导，不在此处硬编码。 */
(function () {
  "use strict";
  const D = window.EXIT_ARCHIVE_DATA;
  const R = window.EXIT_RULES;
  if (!D || !R) return;

  const S = R.byId(D.sources);
  const SUBJ = R.byId(D.subjects);
  const EV = R.byId(D.events);
  const CLAIM = R.byId(D.claims);
  const CT = D.taxonomies.claim_types;
  const LV = D.taxonomies.evidence_levels;
  const ET = D.taxonomies.event_types;

  /* ---------- 小工具 ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const params = new URLSearchParams(location.search);
  const hrefOf = (file, id) => `${file}?id=${encodeURIComponent(id)}`;
  const fmtDate = (d) => (d ? esc(d) : '<span class="muted">未载明</span>');

  function chip(type) {
    const t = CT[type] || CT.unconfirmed;
    return `<span class="chip chip--${type}" title="${esc(t.desc)}">${esc(t.label)}</span>`;
  }
  function meter(level) {
    const n = Number(level.slice(1));
    const bars = [0, 1, 2, 3, 4].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("");
    return `<span class="meter meter--${level}" title="${esc(LV[level].desc)}"><span class="meter__bars" aria-hidden="true">${bars}</span><span class="meter__label">${esc(level)}<small>${esc(LV[level].label)}</small></span></span>`;
  }
  function ext(url, label, cls) {
    if (!url) return `<span class="muted">${esc(label || "无链接")}</span>`;
    return `<a class="${cls || ""}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label || "打开原文")}<span aria-hidden="true">↗</span></a>`;
  }
  function subjectLink(id, text) {
    const s = SUBJ[id];
    if (!s) return esc(text || id);
    return `<a href="${hrefOf("case.html", id)}">${esc(text || s.name)}</a>`;
  }
  function evidenceChips(list) {
    if (!list || !list.length) return '<span class="muted small">无证据</span>';
    return `<div class="evline">${list.map((e) => evidenceChip(e)).join("")}</div>`;
  }
  function evidenceChip(e) {
    const src = S[e.source];
    if (!src) {
      const q = D.searches.find((x) => x.id === e.source);
      if (q) return `<details class="ev"><summary>${esc(q.id)} · 检索记录</summary><div class="quote"><div class="loc"><span>${esc(q.site)}　检索“${esc(q.query)}”</span><span>核验 ${esc(q.checked_at)}</span></div><q>${esc(q.finding)}</q></div></details>`;
      return `<span class="tag">${esc(e.source)}</span>`;
    }
    const tier = src.tier === 1 ? "一手" : src.tier === 2 ? "官方通报" : src.tier === 3 ? "二手报道" : "仅摘要";
    return `<details class="ev"><summary>${esc(src.id)} · ${esc(tier)} · 查看摘录</summary><div class="quote">
      <div class="loc"><span>${esc(src.id)}　${esc(src.title)}</span><span>${esc(src.publisher)}</span><span>${esc(tier)}${src.access !== "可达" ? "　·　" + esc(src.access) : ""}</span><span>核验 ${esc(src.verified_at)}</span></div>
      ${e.locator ? `<div class="loc"><span>定位：${esc(e.locator)}</span></div>` : ""}
      ${e.quote ? `<q>${esc(e.quote)}</q>` : '<span class="muted">未抄录原文，按定位字段查看。</span>'}
      ${e.redacted ? '<div class="red">〔原文中的人名已按脱敏规则替换，其余文字未改〕</div>' : ""}
      <div style="margin-top:8px">${ext(src.url, "打开原文页")} ${src.pdf_url ? ext(src.pdf_url, "文书 PDF") : ""} ${!src.url ? '<span class="muted small">' + esc(src.access) + "：没有可打开的链接</span>" : ""}</div>
    </div></details>`;
  }
  /* 只知道来源编号时，从相关事件里找回已抄录的原文与定位，让每个引用都能定位到原文 */
  function withQuote(sourceId, scopeIds) {
    for (const e of D.events) {
      if (!scopeIds.includes(e.subject)) continue;
      const hit = e.evidence.find((x) => x.source === sourceId && (x.quote || x.locator));
      if (hit) return hit;
    }
    return { source: sourceId };
  }
  function calcBlock(list) {
    if (!list || !list.length) return "";
    return `<div class="calc">${list.map((c) => `<div><span class="e">${esc(c.calc)}</span><span aria-hidden="true">＝</span><span class="r">${esc(c.result)}</span></div>`).join("")}
      <div class="muted small">${esc(list[0].label ? "重算：" + list.map((c) => c.label).join("；") : "")}</div></div>`;
  }

  /* 记录的状态分组：用于检索与“记录构成” */
  const BUCKETS = {
    declared: R.JUDICIAL_LABELS.declared,
    pending: "已受理 / 审查中 / 个人破产程序",
    closed: "程序已终结，未载明宣告",
    none: R.JUDICIAL_LABELS.none,
    brand: "品牌（多法人）",
    lead: "待核线索",
  };
  function bucket(s) {
    if (s.record_kind === "待核线索") return "lead";
    const lab = R.judicialLabel(s, D);
    if (lab.stage === "brand") return "brand";
    if (lab.stage === "declared") return "declared";
    if (lab.stage === "closed") return "closed";
    if (lab.stage === "none") return "none";
    return "pending";
  }
  function statusChip(s) {
    const lab = R.judicialLabel(s, D);
    if (s.record_kind === "待核线索") return '<span class="status status--unknown">未发布为案例</span>';
    return `<span class="status status--${esc(lab.tone)}" title="${esc(lab.hint || "")}">${esc(lab.text)}</span>`;
  }

  /* 某条记录（品牌含其成员法人）可核对的一手或官方来源数量 */
  function confirmatoryCount(s) {
    const ids = new Set(R.linkedSourceIds(s.id, D));
    for (const m of s.type === "品牌" ? s.member_ids || [] : []) for (const x of R.linkedSourceIds(m, D)) ids.add(x);
    return [...ids].map((id) => S[id]).filter(R.isConfirmatory).length;
  }
  /* 复盘：主体自己的，或作为核心主体挂在所属品牌下的 */
  function reviewOf(s) {
    const own = D.reviews[s.id];
    if (own) return own;
    const b = s.brand && D.reviews[s.brand];
    return b && (b.core_subjects || []).includes(s.id) ? b : null;
  }

  /* =====================================================================
   * 检索页
   * =================================================================== */
  function pageIndex() {
    const root = $("#filters");
    if (!root) return;
    const state = { q: "", industry: new Set(), region: new Set(), model: new Set(), event: new Set(), level: new Set(), status: new Set() };
    try {
      const h = new URLSearchParams(location.hash.replace(/^#/, ""));
      state.q = h.get("q") || "";
      for (const k of Object.keys(state)) if (k !== "q") (h.get(k) || "").split(",").filter(Boolean).forEach((v) => state[k].add(v));
    } catch (e) { /* 忽略损坏的地址 */ }

    const eventKeys = Object.keys(ET).filter((k) => k !== "lead" && k !== "statement");
    const GROUPS = [
      { key: "industry", label: "行业", options: D.taxonomies.industries, of: (s) => [s.industry] },
      { key: "region", label: "地域", options: D.taxonomies.regions, of: (s) => [s.region] },
      { key: "model", label: "经营模式", options: D.taxonomies.business_models, of: (s) => [s.business_model] },
      { key: "event", label: "事件类型", options: eventKeys, labelOf: (v) => ET[v], of: (s) => s.event_types },
      { key: "level", label: "证据完整程度", options: ["L0", "L1", "L2", "L3", "L4"], labelOf: (v) => `${v} ${LV[v].label}`, of: (s) => [s.evidence_level] },
      { key: "status", label: "当前状态（由文书推导）", options: Object.keys(BUCKETS), labelOf: (v) => BUCKETS[v], of: (s) => [bucket(s)] },
    ];

    function matches(s, skip) {
      if (state.q && !`${s.name} ${s.short} ${s.id}`.toLowerCase().includes(state.q.toLowerCase())) return false;
      for (const g of GROUPS) {
        if (g.key === skip || !state[g.key].size) continue;
        if (!g.of(s).some((v) => state[g.key].has(v))) return false;
      }
      return true;
    }
    const kindRank = { 案例: 0, 对照案例: 1, 待核线索: 2 };
    const all = () => D.subjects.slice().sort((a, b) =>
      (kindRank[a.record_kind] ?? 9) - (kindRank[b.record_kind] ?? 9)
      || b.evidence_level.localeCompare(a.evidence_level)
      || (a.type === "品牌" ? -1 : 1) - (b.type === "品牌" ? -1 : 1));

    function renderFilters() {
      const list = all();
      root.innerHTML = `
        <div class="filters__row">
          <label class="search"><span class="sr-only">按名称检索</span><span aria-hidden="true">⌕</span><input id="q" type="search" placeholder="按主体名称检索，例如：万物有样" value="${esc(state.q)}"></label>
          <button class="btn" id="reset" type="button">清除筛选</button>
          <button class="btn" id="share" type="button">复制检索链接</button>
        </div>
        ${GROUPS.map((g) => `
          <div class="fgroup" data-key="${g.key}">
            <div class="fgroup__head"><h3>${esc(g.label)}</h3>${g.key === "status" ? '<span class="why">不是人工标注：按已核对的文书自动推导</span>' : g.key === "level" ? `<span class="why">${esc(LV.note)}</span>` : ""}</div>
            <div class="pills">${g.options.map((v) => {
              if (!list.some((s) => g.of(s).includes(v))) return "";
              const n = list.filter((s) => matches(s, g.key) && g.of(s).includes(v)).length;
              return `<button type="button" class="pill" data-value="${esc(v)}" aria-pressed="${state[g.key].has(v)}">${esc(g.labelOf ? g.labelOf(v) : v)}<span class="n">${n}</span></button>`;
            }).join("")}</div>
          </div>`).join("")}`;
      $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim(); update(); });
      $("#reset").addEventListener("click", () => { for (const k of Object.keys(state)) state[k] = new Set(); state.q = ""; update(); });
      $("#share").addEventListener("click", async () => {
        const url = location.href;
        try { await navigator.clipboard.writeText(url); $("#share").textContent = "已复制"; } catch (e) { $("#share").textContent = "复制失败，请从地址栏复制"; }
        setTimeout(() => { $("#share").textContent = "复制检索链接"; }, 1800);
      });
      for (const g of GROUPS) $(`.fgroup[data-key="${g.key}"] .pills`).addEventListener("click", (e) => {
        const b = e.target.closest(".pill"); if (!b) return;
        const v = b.dataset.value;
        if (state[g.key].has(v)) state[g.key].delete(v); else state[g.key].add(v);
        update();
      });
    }

    function card(s) {
      const lead = s.record_kind === "待核线索";
      const srcs = confirmatoryCount(s);
      const review = reviewOf(s);
      return `<a class="card ${lead ? "is-lead" : ""}" href="${hrefOf("case.html", s.id)}">
        <div class="card__meta"><span class="tag">${esc(s.type)}</span>${s.record_kind === "对照案例" ? '<span class="tag">对照案例</span>' : ""}<span>${esc(s.industry)}</span><span>${esc(s.region)}</span><span>${esc(s.business_model)}</span></div>
        <h3>${esc(s.name)}</h3>
        <div>${statusChip(s)}</div>
        <div class="card__sum">${esc(s.summary)}</div>
        <div class="card__foot">${meter(s.evidence_level)}<span>${lead ? "一手材料 0 份" : `可核对来源 ${srcs} 份`}${review ? " · 有复盘" : ""}</span></div>
      </a>`;
    }

    function renderResults() {
      const list = all().filter((s) => matches(s));
      $("#count").innerHTML = `显示 <b>${list.length}</b> 条，共 ${D.subjects.length} 条记录`;
      const box = $("#cards");
      if (!list.length) {
        box.className = "empty";
        box.innerHTML = `<h3>没有符合条件的记录</h3>
          <p>这只说明本站目前没有收录，不表示这类情况没有发生。本站是按证据可得性逐条核对的小样本：没有进入破产程序、没有上市披露、也没有当事人授权材料的关闭，大多不会出现在这里。</p>
          <p class="small">可以放宽“证据完整程度”或“当前状态”，或者把你知道的情况作为线索提交。</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn" id="empty-reset" type="button">清除筛选</button><a class="btn btn--primary" href="submit.html">提交线索</a></div>`;
        $("#empty-reset").addEventListener("click", () => { for (const k of Object.keys(state)) state[k] = new Set(); state.q = ""; update(); });
        return;
      }
      box.className = "cards";
      box.innerHTML = list.map(card).join("");
    }

    function renderSide() {
      const counts = Object.fromEntries(Object.keys(BUCKETS).map((k) => [k, D.subjects.filter((s) => bucket(s) === k).length]));
      const max = Math.max(1, ...Object.values(counts));
      $("#composition").innerHTML = `<div class="bars">${Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `
        <div class="bars__row"><span>${esc(BUCKETS[k])}</span><b>${n}</b><span class="bars__track" aria-hidden="true"><i style="width:${Math.round((n / max) * 100)}%"></i></span></div>`).join("")}</div>
        <p class="small muted" style="margin:10px 0 0">这是站内记录的构成，由“哪些案件有公开文书”决定。<b>不能</b>用来计算行业或地区的失败概率：没有匹配的分母。</p>`;
      $("#side-gaps").innerHTML = `<ul style="margin:0;padding-left:18px">${D.gaps.slice(0, 3).map((g) => `<li style="margin-bottom:6px"><b>${esc(g.topic)}</b>：${esc(g.detail)}</li>`).join("")}</ul><p style="margin:10px 0 0"><a href="method.html#gaps">全部 ${D.gaps.length} 项缺口 →</a></p>`;
      const v = window.EXIT_VALIDATION;
      $("#side-qa").innerHTML = v
        ? `发布前校验：<b>${v.passed} / ${v.total}</b> 项通过${v.failed ? `，<span style="color:var(--bad)">${v.failed} 项未通过</span>` : ""}。<br><span class="muted">含 ${v.counts.recompute} 项数字重算与边界测试集；基准日 ${esc(v.as_of)}。<a href="method.html#qa">详情</a></span>`
        : "发布前校验报告未加载。";
    }

    function update() {
      const h = new URLSearchParams();
      if (state.q) h.set("q", state.q);
      for (const k of Object.keys(state)) if (k !== "q" && state[k].size) h.set(k, [...state[k]].join(","));
      history.replaceState(null, "", "#" + h.toString());
      renderFilters();
      renderResults();
    }
    renderSide();
    update();
  }

  /* =====================================================================
   * 案例页
   * =================================================================== */
  function pageCase() {
    const id = params.get("id");
    const s = SUBJ[id];
    const main = $("#case-main");
    if (!s) {
      const guess = D.subjects.filter((x) => id && x.name.includes(id));
      main.innerHTML = `<div class="empty"><h3>没有这条记录</h3><p>地址里的编号（${esc(id || "空")}）在本站数据中不存在。记录可能已合并或编号有误。</p>
        ${guess.length ? `<p>你是不是要找：</p><ul style="display:inline-block;text-align:left">${guess.map((g) => `<li>${subjectLink(g.id)}</li>`).join("")}</ul>` : ""}
        <p><a class="btn" href="index.html">回到检索</a></p></div>`;
      return;
    }
    document.title = `${s.short} · 经营退出档案`;
    const lead = s.record_kind === "待核线索";
    const isBrand = s.type === "品牌";
    const members = isBrand ? (s.member_ids || []).map((m) => SUBJ[m]) : [];
    const lab = R.judicialLabel(s, D);
    const review = reviewOf(s);
    const reviewInherited = review && review !== D.reviews[s.id];
    const scopeIds = isBrand ? [s.id, ...members.map((m) => m.id)] : [s.id];
    const events = D.events.filter((e) => scopeIds.includes(e.subject)).sort((a, b) => (R.pad(a.sort_date || a.date) || "").localeCompare(R.pad(b.sort_date || b.date) || ""));
    const claims = D.claims.filter((c) => c.subject === s.id);
    const srcIds = new Set(R.linkedSourceIds(s.id, D));
    for (const m of members) for (const x of R.linkedSourceIds(m.id, D)) srcIds.add(x);
    const sources = [...srcIds].map((x) => S[x]).filter(Boolean).sort((a, b) => (R.pad(b.published_at || b.doc_date) || "").localeCompare(R.pad(a.published_at || a.doc_date) || ""));
    const conflicts = D.conflicts.filter((c) => c.subjects.some((x) => scopeIds.includes(x)));
    const controls = (s.control_ids || (s.brand && SUBJ[s.brand].control_ids) || []).map((c) => SUBJ[c]).filter(Boolean);

    /* ---------- 头部 ---------- */
    $("#crumb").innerHTML = `<a href="index.html">检索</a> › ${s.brand && !isBrand ? subjectLink(s.brand) + " › " : ""}${esc(s.short)}`;
    $("#case-title").textContent = s.name;
    $("#case-sub").innerHTML = `<span class="tag">${esc(s.type)}</span>${s.record_kind === "对照案例" ? '<span class="tag">对照案例</span>' : ""}<span>${esc(s.industry)}</span><span>${esc(s.region)}</span><span>${esc(s.business_model)}</span><span>最近核查 ${esc(s.last_checked)}</span>`;
    $("#case-status").innerHTML = statusChip(s);
    $("#case-actions").innerHTML = `${lead ? "" : `<button class="btn" type="button" id="cmp-add">加入比较</button>`}<a class="btn btn--primary" href="submit.html?target=${encodeURIComponent(s.id)}">补充材料 / 提出异议 / 纠错</a>`;
    $("#case-summary").textContent = s.summary;

    /* ---------- 提示条 ---------- */
    const notices = [];
    if (lead) notices.push(`<div class="notice notice--lead"><h3>这只是待核线索，没有作为案例发布</h3>
      <p>本站没有取得它的任何法院文书、登记记录或公司原始披露。搜索摘要里的公司名称、金额、门店数都无法核对，所以下面不显示事件时间线和原因。</p>
      <p><b>成为案例的条件：</b>至少一份可核对的一手材料。<a href="submit.html?target=${encodeURIComponent(s.id)}&kind=lead">提交可核对的材料</a>（法院文书链接、公司公告，或经你授权的第一手经营记录）。</p></div>`);
    if (s.homonym_risk) notices.push(`<div class="notice notice--bad"><h3>同名风险提示</h3><p>${esc(s.homonym_note)}</p><p class="small">对应的检索记录：${D.searches.filter((q) => q.id === "Q3").map((q) => `<a href="method.html#searches">${esc(q.id)}</a>`).join("")}</p></div>`);
    if (s.natural_person) notices.push(`<div class="notice notice--info"><h3>自然人信息展示范围</h3><p>${esc(s.privacy)}</p><p class="small">适用法域与生效规则：<b>${esc(s.legal.jurisdiction)}</b> · ${esc(s.legal.rule)} · 核验 ${esc(s.legal.verified_at)}。${esc(s.legal.note)}</p></div>`);
    if (s.type === "公司" && !s.brand && s.record_kind === "对照案例") notices.push(`<div class="notice notice--info"><h3>这是对照案例</h3><p>它被收录，是为了给退出类记录提供一个“相近条件下仍在经营、收缩或恢复”的参照。对照只把记录并排放置，不构成因果比较。</p></div>`);
    if (isBrand) notices.push(`<div class="notice notice--info"><h3>品牌不是法律主体</h3><p>${esc(s.relations_note)}</p></div>`);
    $("#case-notices").innerHTML = notices.join("");

    /* ---------- 侧栏：四类状态 ---------- */
    const axis = (name, a) => `<div class="axis ${/未知|未核验|未识别|未见/.test(a.value) ? "axis--unknown" : ""}"><b>${name}</b><div class="v">${esc(a.value)}</div>${a.note ? `<div class="note">${esc(a.note)}</div>` : ""}${a.court ? `<div class="note mono">${esc(a.court)}　${esc(a.case_no)}</div>` : ""}${a.as_of ? `<div class="note">时点：${esc(a.as_of)}${a.rule ? "　·　" + esc(a.rule) : ""}</div>` : ""}${a.evidence ? evidenceChips(a.evidence.map((x) => withQuote(x, scopeIds))) : ""}</div>`;
    $("#axes").innerHTML = axis("经营状态", s.status.operating) + axis("登记状态", s.status.registration) + axis("司法程序", s.status.judicial) + axis("经济结果", s.status.economic);
    if (Object.keys(s.identity || {}).length) {
      $("#identity").innerHTML = `<h3>主体标识（据法院文书载明的登记事项）</h3><dl class="kv">${Object.entries(s.identity).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v.value)}${v.evidence && v.evidence.length ? evidenceChips(v.evidence.map((x) => withQuote(x, scopeIds))) : ""}</dd>`).join("")}</dl>`;
    } else $("#identity").remove();
    $("#aside-meter").innerHTML = `${meter(s.evidence_level)}<p class="small muted" style="margin-top:8px">${esc(LV[s.evidence_level].desc)}</p>`;

    /* ---------- 主体关系 ---------- */
    let relHtml = "";
    if (isBrand) {
      relHtml += `<div class="membersnode"><div class="root"><b>${esc(s.name)}</b><div class="small muted">品牌 · 非法律主体</div></div><div class="members">${members.map((m) => `
        <div class="member"><h4>${subjectLink(m.id)}</h4><div>${statusChip(m)}</div><div class="sm">${esc(m.summary)}</div><div class="sm">${meter(m.evidence_level)}</div></div>`).join("")}</div></div>`;
    }
    const relRows = (s.relations || []).map((r) => `<div class="rel-row"><div><span class="to">${subjectLink(r.to)}</span></div><div><div class="rt">${esc(r.type)}</div>${r.note ? `<div class="rn">${esc(r.note)}</div>` : ""}${evidenceChips(r.evidence.map((x) => withQuote(x, scopeIds)))}</div></div>`).join("");
    $("#relations").innerHTML = (relHtml || "") + (relRows ? `<div class="rel">${relRows}</div>` : "") + (!relHtml && !relRows ? '<p class="muted">没有取得可核对的关系材料。名称相近、法定代表人相同，都不足以认定股权或经营关系。</p>' : "");

    /* ---------- 时间线 ---------- */
    const tlBox = $("#timeline");
    if (lead) tlBox.innerHTML = '<p class="muted">证据不足，不显示时间线。</p>';
    else {
      const items = events.map((e) => {
        const who = isBrand ? `<span class="tag">${esc(SUBJ[e.subject].short)}</span>` : "";
        const legal = e.legal ? `<div class="legal">${esc(e.legal.court)}　<code>${esc(e.legal.case_no)}</code>${e.legal.rule ? `　·　${esc(e.legal.rule)}` : ""}${e.legal.jurisdiction ? `　·　法域：${esc(e.legal.jurisdiction)}` : ""}</div>` : "";
        const stat = e.stat ? `<div class="legal">统计口径：来源 ${esc(e.stat.source)}；范围 ${esc(e.stat.scope)}；期间 ${esc(e.stat.period)}；${esc(e.stat.denominator_note)}</div>` : "";
        return `<li class="tl-item" data-type="${esc(e.claim_type)}" data-id="${esc(e.id)}"><div class="tl-item__date">${esc(e.date)}</div><div class="tl-item__dot" aria-hidden="true"><i></i></div>
          <div class="tl-item__body"><div class="head">${chip(e.claim_type)}<span class="tag">${esc(ET[e.type] || e.type)}</span>${who}<span class="mono muted small">${esc(e.id)}</span></div>${e.precision && e.precision !== "日" ? `<div class="legal">时间精度：${esc(e.precision)}</div>` : ""}<div class="sum">${esc(e.summary)}</div>${legal}${stat}${evidenceChips(e.evidence)}${e.note ? `<div class="legal">注：${esc(e.note)}</div>` : ""}</div></li>`;
      }).join("");
      $("#tl-toggle").innerHTML = ["fact", "self", "inference", "unconfirmed"].map((t) => `<label><input type="checkbox" value="${t}" checked> ${chip(t)}<span class="muted small">${esc(CT[t].desc)}</span></label>`).join("");
      tlBox.innerHTML = `<ul class="tl">${items}</ul>`;
      $("#tl-toggle").addEventListener("change", (e) => {
        const on = $$("#tl-toggle input:checked").map((i) => i.value);
        $$("#timeline .tl-item").forEach((li) => { li.hidden = !on.includes(li.dataset.type); });
      });
    }

    /* ---------- 关键判断 ---------- */
    const cBox = $("#claims");
    cBox.innerHTML = claims.length ? claims.map((c) => `<article class="claim" id="${esc(c.id)}">
      <div class="claim__head">${chip(c.type)}<span class="id">${esc(c.id)}</span>${c.unknowns && c.unknowns.length ? `<span class="tag">未知项 ${c.unknowns.length}</span>` : ""}</div>
      <div class="text">${esc(c.text)}</div>
      ${c.derived ? calcBlock(c.derived) : ""}
      <dl>
        <dt>支持材料</dt><dd>${evidenceChips(c.supports.map((x) => withQuote(x, scopeIds)))}</dd>
        ${c.contradicts && c.contradicts.length ? `<dt>反对材料</dt><dd>${c.contradicts.map((x) => (S[x] ? evidenceChips([withQuote(x, scopeIds)]) : EV[x] ? evidenceChips((EV[x].evidence || []).filter((e) => e.quote)) : `<a href="#${esc(x)}">${esc(x)}</a>`)).join("　")}</dd>` : ""}
        <dt>证明范围</dt><dd>${esc(c.scope)}</dd>
        ${c.unknowns && c.unknowns.length ? `<dt>未知项</dt><dd>${c.unknowns.map((u) => esc(u)).join("；")}</dd>` : ""}
      </dl></article>`).join("") : '<p class="muted">这个主体暂无单独的关键判断。事实与自述见时间线；所属品牌的判断在品牌页。</p>';

    /* ---------- 原因编码：本主体（品牌含其成员法人）在原因矩阵里有材料的格子 ---------- */
    const causeBox = $("#causes");
    if (lead) causeBox.innerHTML = '<p class="muted">证据不足，不做原因编码。</p>';
    else {
      const mine = (D.causings || []).filter((c) => scopeIds.includes(c.subject));
      const groupOf = (causeId) => (CAUSE_GROUPS.find((g) => g.causes.some((x) => x.id === causeId)) || {}).id;
      const hasBusinessCause = mine.some((c) => c.cause && ["market", "firm"].includes(groupOf(c.cause)) && c.cause !== "F4" && c.cause !== "F5");
      causeBox.innerHTML = mine.length ? `<div class="deflist">${mine.map((c) => `<div class="def"><b>${c.cause ? `${esc(c.cause)}　${esc(CAUSES[c.cause].name)}` : "没有原因材料"}</b><span>${chip(c.type)} ${esc(c.text)}${isBrand ? `　<span class="tag">${esc(SUBJ[c.subject].short)}</span>` : ""}
          <div class="small muted" style="margin-top:4px">证明范围：${esc(c.scope)}${c.unknowns && c.unknowns.length ? `　未知项：${c.unknowns.map(esc).join("；")}` : ""}</div>${refChips(c.evidence)}</span></div>`).join("")}</div>
        <p class="small muted" style="margin-top:10px">${esc(D.cause_taxonomy.note)}<br>看全部主体的矩阵：<a href="lessons.html#matrix">为什么倒闭</a>。</p>
        ${hasBusinessCause || s.record_kind === "对照案例" ? "" : '<div class="notice notice--info" style="margin-top:12px"><p><b>这里有一格是空的：</b>对市场环境与企业自身两层原因，本站没有这个主体的可核对材料，所以不作判断。可核对的只有现金流信号与进入程序的触发方式。</p></div>'}`
        : '<p class="muted">本站没有这个主体的原因材料。这不表示没有原因，只表示没有可核对的依据。</p>';
    }

    /* ---------- 证据清单 ---------- */
    $("#sources").innerHTML = sources.length ? `<div class="table-wrap"><table class="table table--case"><thead><tr><th>编号</th><th>来源</th><th>类别</th><th>文书日期</th><th>公开日期</th><th>原文状态</th><th>独立来源组</th><th>核验</th></tr></thead><tbody>
      ${sources.map((x) => `<tr><td class="mono">${esc(x.id)}</td><td class="wrapcell">${ext(x.url, x.title)}<div class="small muted">${esc(x.publisher)}${x.note ? `　·　${esc(x.note)}` : ""}</div></td><td>${esc(x.publisher_type)}<div class="small muted">${x.tier === 1 ? "一手" : x.tier === 2 ? "官方通报 / 官方媒体" : x.tier === 3 ? "商业媒体 · 二手" : "仅摘要"}</div></td><td>${fmtDate(x.doc_date)}</td><td>${fmtDate(x.published_at)}</td><td>${esc(x.access)}</td><td class="mono">${esc(x.independent_group)}</td><td>${esc(x.verified_at)}</td></tr>`).join("")}
    </tbody></table></div><p class="small muted" style="margin-top:10px">“独立来源组”相同的条目来自同一出处或互相转引，不构成交叉验证。共 ${sources.length} 个来源，独立来源组 ${R.independentCount(sources)} 个。</p>` : '<p class="muted">没有可核对的来源。</p>';

    /* ---------- 冲突 ---------- */
    $("#conflicts").innerHTML = conflicts.length ? conflicts.map((c) => `<div class="conflict"><h3>${esc(c.title)}　<span class="tag">${esc(c.status)}</span></h3>
      <div class="ab"><div><b>材料甲</b>${esc(c.a)}</div><div><b>材料乙</b>${esc(c.b)}</div></div>
      <div class="hand"><b>处理：</b>${esc(c.handling)}</div>${evidenceChips(c.evidence.map((x) => withQuote(x, scopeIds)))}</div>`).join("") : '<p class="muted">已读材料之间没有发现冲突。</p>';

    /* ---------- 复盘 ---------- */
    const rv = $("#review");
    if (lead) { rv.innerHTML = '<p class="muted">证据不足，不做复盘。</p>'; }
    else if (!review) { rv.innerHTML = `<div class="notice"><p><b>这条记录有事件，但没有复盘。</b>原因是材料不足以复盘信号与选择（需要经营过程材料），或尚未来得及制作。本站不会在材料不足时补写原因分析。</p></div>`; }
    else {
      const rows = (arr, withWhen) => (arr || []).map((x) => `<li style="margin-bottom:8px">${withWhen && x.when ? `<b class="mono">${esc(x.when)}</b>　` : ""}${chip(x.type)} ${esc(x.text)}${x.observable_then ? `<span class="muted small">　当时是否可观察到：${esc(x.observable_then)}</span>` : ""}${x.needed ? `<span class="muted small">　检验所需：${esc(x.needed)}（${esc(x.status)}）</span>` : ""}${x.evidence && x.evidence.length ? evidenceChips(x.evidence.map((e) => ({ source: e }))) : ""}</li>`).join("");
      const li = (arr) => (arr || []).map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join("");
      rv.innerHTML = `
        <div class="notice notice--info"><p><b>材料充分性：</b>${esc(review.sufficiency)}</p>${reviewInherited ? `<p class="small">这部分复盘挂在所属品牌下，本主体是其中的核心主体。</p>` : ""}</div>
        <h3>经营模式与关键假设</h3><ul>${rows(review.model_and_assumptions)}</ul>
        <h3>最早可观察的信号</h3><ul>${rows(review.early_signals, true)}</ul>
        <h3>经营者当时的选择</h3><ul>${rows(review.choices_then)}</ul>
        <h3>财务变化</h3><ul>${rows(review.financial_changes)}</ul>
        <div class="cards2"><div class="mini"><h4>事后能够解释什么</h4><p style="margin:0">${esc(review.ex_post)}</p><h4 style="margin-top:10px">当时能够知道什么</h4><p style="margin:0">${esc(review.ex_ante)}</p></div>
        <div class="mini"><h4>支持证据</h4><ul style="margin:0;padding-left:18px">${li(review.supporting)}</ul><h4 style="margin-top:10px">反对证据</h4><ul style="margin:0;padding-left:18px">${li(review.contradicting)}</ul></div></div>
        <h3 style="margin-top:22px">替代解释（均无法判断）</h3><ul>${(review.alternative_explanations || []).map((x) => `<li style="margin-bottom:8px">${esc(x.text)}<span class="muted small">　检验所需：${esc(x.needed)}（${esc(x.status)}）</span></li>`).join("")}</ul>
        <h3>最终结果与后续变化</h3><ul>${li(review.outcome_followup)}</ul>
        <h3>适用条件</h3><ul>${li(review.applicability)}</ul>
        <h3>需要核查的数据</h3><ul>${(review.data_to_check || []).map((x) => `<li style="margin-bottom:6px"><b>${esc(x.what)}</b>　<span class="muted">渠道：</span>${esc(x.where)}</li>`).join("")}</ul>
        <h3>可能改变判断的证据</h3><ul>${li(review.would_change)}</ul>
        <h3>有条件的行动检查项</h3><p class="small muted" style="margin-bottom:10px">每一条只在所列条件成立时适用。它们来自这条记录，不是通用建议，也不构成法律意见。</p>
        ${review.checklist.map((x) => `<div class="ck"><div class="if"><b>如果</b>${esc(x.condition)}</div><div class="then"><b>那么</b>${esc(x.action)}</div><div class="why">依据：${x.basis.map((b) => (EV[b] ? `<a href="#${esc(b)}">${esc(b)}</a>` : S[b] ? `<span class="mono">${esc(b)}</span>` : `<a href="#${esc(b)}">${esc(b)}</a>`)).join("、")}　${esc(x.why)}</div></div>`).join("")}`;
    }

    /* ---------- 对照案例 ---------- */
    $("#controls").innerHTML = controls.length ? `<div class="cards2">${controls.map((c) => `<div class="mini"><h4>${subjectLink(c.id)}<span class="tag" style="margin-left:8px">对照</span></h4><div>${statusChip(c)}</div><div>${esc(c.summary)}</div></div>`).join("")}</div>
      <p style="margin-top:14px"><a class="btn" id="cmp-run" href="#">把本记录与 ${controls.length} 个对照案例并排比较</a></p>` : (s.record_kind === "对照案例" ? '<p class="muted">这条记录本身就是对照案例。可在检索页选择其它记录加入比较。</p>' : '<p class="muted">暂无对照案例。这是本站的缺口：对照需要人工寻找“相近条件下仍在经营”的记录。</p>');

    /* ---------- 缺口与版本 ---------- */
    $("#gaps").innerHTML = D.gaps.map((g) => `<div class="gap"><b>${esc(g.topic)}</b><span>${esc(g.detail)}</span></div>`).join("");
    $("#versions").innerHTML = `<div class="table-wrap"><table class="table vlog"><thead><tr><th>版本</th><th>时间</th><th>更正原因</th><th>变更字段</th><th>修改 / 复核</th></tr></thead><tbody>
      ${(s.versions || []).map((v) => `<tr><td class="mono">v${v.no}</td><td>${esc(v.at)}</td><td>${esc(v.reason)}</td><td>${v.changed.map((c) => esc(c)).join("<br>")}</td><td>${esc(v.by)}<div class="small muted">${esc(v.reviewed_by)}</div></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted" style="margin-top:10px">所有页面从同一份数据渲染：更正一处状态，品牌页、检索列表与统计随之更新，不需要逐页修改。</p>`;

    /* ---------- 交互 ---------- */
    const add = $("#cmp-add");
    if (add) add.addEventListener("click", () => {
      let list = [];
      try { list = JSON.parse(sessionStorage.getItem("exit-cmp") || "[]"); } catch (e) { list = []; }
      if (!list.includes(s.id)) list.push(s.id);
      sessionStorage.setItem("exit-cmp", JSON.stringify(list.slice(-4)));
      add.textContent = "已加入（最多 4 条）";
      setTimeout(() => { add.textContent = "加入比较"; }, 1600);
    });
    const run = $("#cmp-run");
    if (run) run.addEventListener("click", (e) => { e.preventDefault(); location.href = "compare.html?ids=" + [s.id, ...controls.map((c) => c.id)].map(encodeURIComponent).join(","); });
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    $$(".rail a").forEach((a) => a.addEventListener("click", () => { $$(".rail a").forEach((x) => x.classList.remove("is-active")); a.classList.add("is-active"); }));
  }

  /* =====================================================================
   * 比较页
   * =================================================================== */
  function pageCompare() {
    if (!$("#picker") || !$("#cmp-table")) return;
    let ids = (params.get("ids") || "").split(",").map(decodeURIComponent).filter((x) => SUBJ[x]);
    if (!ids.length) { try { ids = JSON.parse(sessionStorage.getItem("exit-cmp") || "[]").filter((x) => SUBJ[x]); } catch (e) { ids = []; } }
    if (!ids.length) ids = ["E-HTJ-01", "E-HDL-01", "E-NX-01"];
    const MAX = 4;
    const pool = D.subjects.filter((s) => s.record_kind !== "待核线索");

    const ROWS = [
      ["主体类型", (s) => `${s.type}${s.record_kind === "对照案例" ? " · 对照案例" : ""}`, true],
      ["行业", (s) => s.industry, true], ["地域", (s) => s.region, true], ["经营模式", (s) => s.business_model, true],
      ["事件类型", (s) => s.event_types.map((t) => ET[t] || t).join("、")],
      ["司法程序", (s) => R.judicialLabel(s, D).text, true],
      ["登记状态", (s) => s.status.registration.value, true], ["经营状态", (s) => s.status.operating.value],
      ["经济结果", (s) => s.status.economic.value],
      ["证据完整程度", (s) => `${s.evidence_level} ${LV[s.evidence_level].label}`],
      ["可核对来源数", (s) => `${confirmatoryCount(s)} 份`],
      ["进入程序的触发方式（编码）", (s) => { const l = (D.causings || []).filter((c) => c.subject === s.id && c.cause && CAUSE_GROUPS.find((g) => g.causes.some((x) => x.id === c.cause))?.id === "trigger"); return l.length ? l.map((c) => `${CAUSES[c.cause].name}（${CT[c.type].label}）`).join("；") : "没有材料"; }],
      ["最早可观察的信号", (s) => { const r = reviewOf(s); return r ? `${r.early_signals[0].when}：${r.early_signals[0].signal}` : "未做复盘"; }],
      ["记录摘要", (s) => s.summary],
      ["后续变化", (s) => { const r = reviewOf(s); return r ? r.outcome_followup.join("；") : `最近更正：${(s.versions || [])[0] ? s.versions[0].changed[0] : "无"}`; }],
    ];

    function render() {
      const list = ids.map((i) => SUBJ[i]);
      $("#picker").innerHTML = `<span class="muted small" style="align-self:center">选择 2–${MAX} 条：</span>${pool.map((s) => `<button type="button" class="pill" data-id="${esc(s.id)}" aria-pressed="${ids.includes(s.id)}" ${!ids.includes(s.id) && ids.length >= MAX ? "disabled" : ""}>${esc(s.short)}</button>`).join("")}`;
      $("#picker").addEventListener("click", (e) => {
        const b = e.target.closest(".pill"); if (!b || b.disabled) return;
        ids = ids.includes(b.dataset.id) ? ids.filter((x) => x !== b.dataset.id) : [...ids, b.dataset.id];
        if (!ids.length) ids = ["E-HTJ-01"];
        sessionStorage.setItem("exit-cmp", JSON.stringify(ids));
        history.replaceState(null, "", "?ids=" + ids.map(encodeURIComponent).join(","));
        $("#picker").replaceWith($("#picker").cloneNode(true));
        $("#cmp-table").replaceWith($("#cmp-table").cloneNode(true));
        $("#cmp-notes").replaceWith($("#cmp-notes").cloneNode(true));
        render();
      });
      const table = ROWS.map(([label, get, categorical]) => {
        const vals = list.map(get);
        const same = categorical && vals.every((v) => v === vals[0]);
        return `<tr class="${same ? "same" : ""}"><td>${esc(label)}</td>${vals.map((v) => `<td class="${same ? "same" : ""}">${esc(v)}</td>`).join("")}</tr>`;
      }).join("");
      $("#cmp-table").innerHTML = `<table><thead><tr><th>比较项</th>${list.map((s) => `<th><a href="${hrefOf("case.html", s.id)}">${esc(s.short)}</a><div style="font-weight:400;font-size:12.5px">${meter(s.evidence_level)}</div></th>`).join("")}</tr></thead><tbody>${table}</tbody></table>`;
      const sameRows = ROWS.filter(([l, get, cat]) => cat && list.map(get).every((v) => v === get(list[0]))).map(([l, get]) => `${l}：${get(list[0])}`);
      const diffOutcome = [...new Set(list.map((s) => R.judicialLabel(s, D).text))];
      $("#cmp-notes").innerHTML = `<div class="cards2"><div class="mini"><h4>共同条件</h4>${sameRows.length ? `<ul style="margin:0;padding-left:18px">${sameRows.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "<p>所选记录在行业、地域、经营模式上没有完全相同的项目。</p>"}</div>
        <div class="mini"><h4>不同的结果</h4><ul style="margin:0;padding-left:18px">${diffOutcome.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
        <div class="notice notice--info" style="margin-top:14px"><p><b>怎么读这张表：</b>它只是把记录并排放置。记录不是随机抽取的，进入表的往往是“有公开文书”的尾部案例和“有披露义务”的头部公司，不代表普通门店。共同条件不说明共同原因，结果不同也不说明某一因素起了作用。</p></div>`;
    }
    render();
  }

  /* =====================================================================
   * 提交页
   * =================================================================== */
  const TICKETS_KEY = "exit-archive-tickets-v1";
  const readTickets = () => { try { return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]"); } catch (e) { return []; } };
  const STATUS_LABEL = { "已受理，待审核": "warn", "待补充材料": "warn", "审核中": "warn", "已采纳": "ok", "未采纳（附理由）": "bad", "已公示处理结果": "ok" };
  function ticketHtml(t) {
    const target = SUBJ[t.target] ? subjectLink(t.target) : t.target;
    return `<div class="tk ${t.fictional ? "is-fictional" : ""}"><div class="head">${t.fictional ? '<span class="ribbon">虚构示例 · 仅演示流程</span>' : ""}<span class="id mono">${esc(t.id)}</span><span class="st st--${STATUS_LABEL[t.status] || ""}">${esc(t.status)}</span><span class="tag">${esc(t.kind)}</span><span class="muted small">针对：${target}</span><span class="muted small">${esc(t.created_at)}</span></div>
      <div>${esc(t.claim)}</div>${t.evidence ? `<div class="small muted">所附材料：${esc(t.evidence)}</div>` : ""}${t.resolution ? `<div class="small" style="margin-top:4px"><b>处理：</b>${esc(t.resolution)}${t.decided_at ? `　<span class="muted">${esc(t.decided_at)}</span>` : ""}</div>` : ""}</div>`;
  }
  function pageSubmit() {
    const form = $("#submit-form");
    if (!form) return;
    const sel = $("#f-target");
    sel.innerHTML = `<optgroup label="记录">${D.subjects.map((s) => `<option value="${esc(s.id)}" ${params.get("target") === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</optgroup><optgroup label="关键判断">${D.claims.map((c) => `<option value="${esc(c.id)}" ${params.get("target") === c.id ? "selected" : ""}>${esc(c.id)}　${esc(c.text.slice(0, 34))}…</option>`).join("")}</optgroup>`;
    const kind = params.get("kind");
    if (kind === "lead") $("input[name=kind][value=线索]").checked = true;

    const renderMine = () => { $("#mine").innerHTML = readTickets().length ? readTickets().slice().reverse().map(ticketHtml).join("") : '<p class="muted small">你还没有在本浏览器提交过。</p>'; };
    const renderDemo = () => { $("#demo").innerHTML = D.demoTickets.map(ticketHtml).join(""); };
    renderMine(); renderDemo();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const errs = [];
      if (!String(fd.get("claim") || "").trim()) errs.push("请写明你要补充、异议或纠正的内容。");
      if (fd.get("kind") !== "线索" && !String(fd.get("evidence") || "").trim()) errs.push("请提供可定位的材料：链接、文书编号或说明你持有的原始记录。");
      if (!fd.get("consent-redact")) errs.push("请确认同意按脱敏规则处理你提交的内容。");
      if (!fd.get("consent-truth")) errs.push("请确认所述内容真实，并理解处理只依据证据。");
      const box = $("#form-errors");
      if (errs.length) { box.innerHTML = `<div class="notice notice--bad"><ul style="margin:0;padding-left:18px">${errs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`; box.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      box.innerHTML = "";
      const id = "TK-" + Date.now().toString(36).toUpperCase();
      const t = { id, fictional: false, kind: fd.get("kind"), target: fd.get("target"), claim: String(fd.get("claim")).trim(), evidence: String(fd.get("evidence") || "").trim(),
        relation: fd.get("relation"), created_at: new Date().toISOString().slice(0, 10), status: "已受理，待审核", resolution: "" };
      const list = readTickets(); list.push(t); localStorage.setItem(TICKETS_KEY, JSON.stringify(list));
      form.reset(); renderMine();
      $("#done").innerHTML = `<div class="ticket" tabindex="-1"><div class="id">${esc(id)}</div><p style="margin:6px 0 4px"><b>已受理，待审核。</b>请保存这个编号，在本页“查询处理结果”查看进度。</p>
        <p class="small" style="margin:0">接下来：编辑按证据复核。需要补充时会显示“待补充材料”；采纳后更正记录并在版本记录中写明原因；不采纳会附理由。处理只依据证据，不受付费、合作或广告关系影响。</p></div>`;
      $("#done").scrollIntoView({ behavior: "smooth", block: "center" }); $("#done").focus();
    });
    $("#lookup").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#lookup-id").value.trim();
      const all = [...readTickets(), ...D.demoTickets];
      const t = all.find((x) => x.id.toLowerCase() === q.toLowerCase());
      $("#lookup-result").innerHTML = t ? ticketHtml(t) : `<div class="empty"><p><b>${esc(q)}</b> 没有找到。原型阶段的提交只保存在当前浏览器；换浏览器或清除数据后查不到。</p></div>`;
    });
  }

  /* =====================================================================
   * 方法页
   * =================================================================== */
  function pageMethod() {
    const cat = $("#catalog");
    if (cat) cat.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>来源</th><th>类别</th><th>本次实测</th><th>能取得什么</th><th>访问与复用条件</th><th>覆盖缺口</th></tr></thead><tbody>
      ${D.catalog.map((c) => `<tr><td><b>${esc(c.name)}</b><div class="small">${c.url ? ext(c.url, "站点") : ""}</div><div class="small muted mono">${esc(c.id)}</div></td><td>${esc(c.kind)}</td><td>${esc(c.tested)}</td><td>${esc(c.content)}</td><td>${esc(c.condition)}</td><td>${esc(c.gap)}</td></tr>`).join("")}</tbody></table></div>`;
    const qs = $("#searches-body") || $("#searches");
    if (qs) qs.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>编号</th><th>检索词</th><th>筛选</th><th>结果数</th><th>核对结论</th></tr></thead><tbody>
      ${D.searches.map((q) => `<tr><td class="mono">${esc(q.id)}</td><td>${esc(q.query)}</td><td>${esc(q.filters)}</td><td><b>${q.total}</b></td><td>${esc(q.finding)}<div class="small muted">${esc(q.site)} · ${esc(q.checked_at)}</div></td></tr>`).join("")}</tbody></table></div>
      <p class="small muted" style="margin-top:10px">结果数只说明“该平台以该关键词返回了多少条”，含大量假阳性，不是案件数，更不是失败数。</p>`;
    const v = window.EXIT_VALIDATION;
    const qa = $("#qa-body");
    if (qa && v) qa.innerHTML = `<div class="cards2"><div class="mini"><span class="muted small">校验项</span><div class="num">${v.passed}<span class="muted" style="font-size:16px"> / ${v.total}</span></div></div>
      <div class="mini"><span class="muted small">未通过</span><div class="num" style="color:${v.failed ? "var(--bad)" : "var(--ok)"}">${v.failed}</div></div>
      <div class="mini"><span class="muted small">数字重算</span><div class="num">${v.counts.recompute}</div></div><div class="mini"><span class="muted small">生成时间</span><div style="font-size:15px;font-weight:600;margin-top:6px">${esc(v.generated_at.slice(0, 16).replace("T", " "))} UTC</div></div></div>
      ${v.failures.length ? `<div class="notice notice--bad" style="margin-top:12px"><ul style="margin:0;padding-left:18px">${v.failures.map((f) => `<li>${esc(f.name)}：${esc(f.msgs.join("；"))}</li>`).join("")}</ul></div>` : '<p class="small muted" style="margin-top:10px">全部通过。运行 <code>node tools/validate.js</code> 可重新生成这份报告。</p>'}`;
    const gp = $("#gaps-list");
    if (gp) gp.innerHTML = D.gaps.map((g) => `<div class="gap"><b>${esc(g.topic)}</b><span>${esc(g.detail)}</span></div>`).join("");
    /* 统计：只展示带来源、范围、期间与计算方法的数字；站内样本自身不出任何比率 */
    const st = $("#stat-body");
    if (st) {
      const e = EV.PB05;
      st.innerHTML = `<div class="stat"><div class="num">2,273 → 819 → 227</div><div class="small muted">收到申请 → 立案审查 → 裁定受理（件）</div>
        <dl><dt>数字来源</dt><dd>${ext(S[e.stat.source].url, S[e.stat.source].title)}（${esc(S[e.stat.source].publisher)}，${esc(S[e.stat.source].published_at)}）</dd>
        <dt>范围</dt><dd>${esc(e.stat.scope)}</dd><dt>期间</dt><dd>${esc(e.stat.period)}</dd><dt>计算方法</dt><dd>${esc(e.stat.method)}；本站仅做加总核对：受理案件中重整 217 + 和解 4 + 清算 6 = 227。</dd>
        <dt>分母说明</dt><dd>${esc(e.stat.denominator_note)}</dd></dl></div>
        <div class="notice notice--info" style="margin-top:14px"><p><b>站内记录与平台抽样都不出比率。</b>${esc(D.meta.counts_note)}</p>
        <p class="small">可以重算的只有单个案件内部的数字，例如分配公告里的受偿比例（见各案例页的“重算”）。跨案件的“多少百分比的经营者在 N 年内倒闭”，本站没有匹配分母，不展示。</p></div>`;
    }
    /* 倒闭统计的口径：从 site/stats.js 读，页面不另写数字 */
    const X = window.EXIT_ARCHIVE_STATS;
    const sc = $("#statscope-body");
    if (sc) sc.innerHTML = !X ? '<p class="muted">统计文件未加载。</p>' : `<dl class="facts">
      <dt>统计对象</dt><dd>${esc(X.meta.what_this_is_not)}</dd>
      <dt>抽样方法</dt><dd>检索命中 ${X.meta.population_rows.toLocaleString("zh-CN")} 行，按公开时间由新到旧排列；每 10 页取 1 页（共计划 ${X.meta.planned_pages.length} 页），逐个打开案件页并取其名下全部文书标题。实际取得 ${X.meta.fetched_pages.length} 页，去重后 ${X.meta.n} 案。</dd>
      <dt>未取得</dt><dd>第 ${X.meta.failed_pages.join("、")} 页两轮尝试均返回服务器错误；这些页对应 2021–2023 年公开的记录，因此那几年的案件在样本里偏少。</dd>
      <dt>编码方式</dt><dd>${esc(X.meta.review_status)} 每张表的基数、来源、范围、时间与计算方法见 <a href="stats.html">倒闭统计</a>；规则函数的边界用例在发布前校验的测试集里。</dd>
      <dt>不做什么</dt><dd>不计算任何失败率；不对年份之间作趋势比较；不把地区分布读成倒闭分布。</dd></dl>`;
    const cc = $("#causecode-body");
    if (cc) cc.innerHTML = `<p>${esc((D.cause_taxonomy || {}).note || "")}</p><div class="deflist">${(CAUSE_GROUPS || []).map((g) => `<div class="def"><b>${esc(g.name)}</b><span>${g.causes.map((c) => `<b>${esc(c.id)}</b> ${esc(c.name)}：${esc(c.desc || "")}`).join("　")}</span></div>`).join("")}</div>
      <p class="small muted" style="margin-top:10px">编码规则：事实类编码必须指向可核对的一手材料；当事人自述必须指向载明自述的判断或事件；研究推断必须写明样本范围；每个已发布的主体都要在矩阵里出现，没有材料的明确记为“没有原因材料”。逐主体的编码见各案例页与 <a href="lessons.html#matrix">原因证据矩阵</a>。</p>`;
    const lv = $("#levels-list");
    if (lv) lv.innerHTML = `<div class="deflist">${Object.entries(LV).filter(([k]) => k !== "note").map(([k, v]) => `<div class="def"><b>${esc(k)}　${esc(v.label)}</b><span>${esc(v.desc)}</span></div>`).join("")}</div><p class="small muted" style="margin-top:10px">${esc(LV.note)}</p>`;
    const ct = $("#ctypes");
    if (ct) ct.innerHTML = `<div class="deflist">${Object.entries(CT).map(([k, v]) => `<div class="def"><b>${chip(k)}</b><span>${esc(v.desc)}</span></div>`).join("")}</div>`;
    const vs = $("#dataset-versions");
    if (vs) vs.innerHTML = ((D.site_versions || []).length ? `<h3>整份数据</h3><div class="table-wrap"><table class="table vlog"><thead><tr><th>版本</th><th>时间</th><th>变更</th><th>更正原因</th><th>复核</th></tr></thead><tbody>
      ${D.site_versions.map((x) => `<tr><td class="mono">v${esc(x.no)}</td><td>${esc(x.at)}</td><td>${x.changed.map((c) => esc(c)).join("<br>")}</td><td>${esc(x.reason)}</td><td>${esc(x.reviewed_by)}</td></tr>`).join("")}</tbody></table></div><h3 style="margin-top:18px">各条记录</h3>` : "") +
      `<div class="table-wrap"><table class="table vlog"><thead><tr><th>记录</th><th>版本</th><th>时间</th><th>变更</th><th>更正原因</th><th>复核</th></tr></thead><tbody>
      ${D.subjects.flatMap((s) => (s.versions || []).map((x) => `<tr><td>${subjectLink(s.id, s.short)}</td><td class="mono">v${x.no}</td><td>${esc(x.at)}</td><td>${x.changed.map((c) => esc(c)).join("<br>")}</td><td>${esc(x.reason)}</td><td>${esc(x.reviewed_by)}</td></tr>`)).join("")}</tbody></table></div>`;
  }

  /* =====================================================================
   * 倒闭统计页
   * =================================================================== */
  function pageStats() {
    const X = window.EXIT_ARCHIVE_STATS;
    if (!X || !$("#frame-body")) return;
    const M = X.meta, B = X.body;
    const fmtPct = (p) => (p == null ? "—" : p + "%");
    const basis = (t) => `<details class="basis"><summary>这个数字怎么来的：来源、范围、时间、计算方法</summary><dl>
        <dt>来源</dt><dd>${esc(t.source)}</dd><dt>范围</dt><dd>${esc(t.scope)}</dd><dt>时间</dt><dd>${esc(t.period)}</dd><dt>计算方法</dt><dd>${esc(t.method)}</dd><dt>基数</dt><dd>${t.base}</dd></dl>
      ${t.note ? `<p>${esc(t.note)}</p>` : ""}</details>`;
    function chart(t, limit) {
      const top = Math.max(1, ...t.rows.map((r) => r.n));
      const rows = limit ? t.rows.slice(0, limit) : t.rows;
      return `<article class="statchart"><h3>${esc(t.question)}</h3><div class="base">基数 ${t.base}${limit && t.rows.length > limit ? `；只列前 ${limit} 项` : ""}</div>
        <div class="hbars">${rows.map((r) => `<div class="hbar"><span class="lab">${esc(r.label)}</span><span class="track" aria-hidden="true"><i style="width:${Math.round((r.n / top) * 100)}%"></i></span><b>${r.n}</b><span class="pct">${fmtPct(r.pct)}</span></div>`).join("")}</div>${basis(t)}</article>`;
    }
    const minis = (pairs) => `<div class="stat4" style="margin-bottom:14px">${pairs.map(([n, l]) => `<div class="mini"><div class="num">${esc(n)}</div><div class="small muted">${esc(l)}</div></div>`).join("")}</div>`;

    /* 样本口径 */
    $("#stat-warning").innerHTML = `<p><b>先说清楚统计的是什么。</b>${esc(M.what_this_is_not)}</p><p class="small">${esc(M.review_status)}</p>`;
    $("#frame-body").innerHTML = minis([[M.population_rows.toLocaleString("zh-CN"), "平台检索命中的行数（含噪声与重复）"], [M.planned_pages.length, "计划抽取的列表页"], [M.fetched_pages.length, "实际取得的列表页"], [M.n, "去重后的样本案件"]]) +
      `<dl class="facts"><dt>来源</dt><dd>${esc(M.source_site)}</dd><dt>检索条件</dt><dd>${esc(M.query)}</dd>
      <dt>抽样方法</dt><dd>命中结果按公开时间由新到旧排列，每 10 页取 1 页（第 ${M.planned_pages.join("、")} 页），逐个打开案件页，并取案件名下全部文书标题。</dd>
      <dt>重复行</dt><dd>${M.duplicate_rows_removed} 行与已取案件重复（平台列表里同一案件会出现多次），按案号去重。</dd>
      <dt>未取得</dt><dd>第 ${M.failed_pages.join("、")} 页共 ${M.failed_pages.length} 页，两轮尝试均返回服务器错误。这些页对应 2021–2023 年公开的记录，因此那几年的案件在样本里偏少。</dd>
      <dt>采集 / 生成</dt><dd>采集日 ${esc(M.as_of)}；本页由 <code>node tools/build-stats.js</code> 生成于 ${esc(M.generated_at.slice(0, 16).replace("T", " "))} UTC。</dd></dl>`;

    /* 谁申请的：案件页字段与文书正文对不上，以正文为准 */
    const hub = CLAIM["C-HUB-9"];
    $("#who-body").innerHTML = (B && B.petitioner_stated
      ? `<div class="notice notice--conflict" id="who-correction"><p><b>更正：</b>本站最初只读了案件页的“申请人”字段，得出“几乎全是债务人自己申请”。逐份读文书正文后发现这个字段不能用：字段填的全是债务人自己，正文写明的申请人却以债权人为主。下面两张表以正文为准；基数是读到正文的案件，不是全部样本。</p></div>` +
        `<div class="statgrid2">${chart(B.petitioner_stated)}${chart(B.petitioner_named)}</div>` +
        `<details class="basis"><summary>对照：案件页的“申请人”字段是怎么填的（不能当作“谁申请”）</summary>${chart(X.tables.applicant)}</details>`
      : chart(X.tables.applicant)) +
      `<div class="notice notice--info"><p><b>和本站逐份精读的案件方向一致。</b>${hub ? `${chip(hub.type)} ${esc(hub.text)}（见${subjectLink("B-HUTOUJU", "虎头局品牌页")}的判断 ${esc(hub.id)}）` : ""}</p>
      <p class="small">两批来源现在指向同一个方向：能读到申请人的公开案件，多数是债权人走进法院的结果。本站精读的案件能看出债权人是被欠薪的员工还是供应商；平台公告多数只写“根据某人的申请”，看不出。</p></div>`;

    /* 走到哪一步 */
    $("#stage-body").innerHTML = chart(X.tables.stage) + chart(X.tables.docs_count);

    /* 隔了多久 */
    $("#duration-body").innerHTML = chart(X.duration) + `<p class="small muted" style="margin-top:-6px">中位数 ${X.duration.median} 个月（基数 ${X.duration.base}）。</p>`;

    /* 地区与形态 */
    const T = X.tables;
    $("#where-body").innerHTML = `<div class="statgrid2">${chart(T.province, 12)}${chart(T.entity)}</div><div style="height:16px"></div><div class="statgrid2">${chart(T.court_level)}${chart({
      question: "文书标题里出现过哪些关键字？（一案可命中多项）", base: X.flags[0].base, rows: X.flags.map((f) => ({ label: f.label, n: f.n, pct: f.pct })),
      source: T.stage.source, scope: T.stage.scope, period: T.stage.period,
      method: "在案件名下全部文书标题里查找关键字，命中即计数；一案可命中多项，各项占比之和大于 100%。",
      note: "出现“职工债权公示”说明有员工债权需要核对；出现“拍卖 / 变卖”说明债务人还有可处置的财产。" })}</div>`;

    /* 读过正文的子样本 */
    if (!B) $("#body-body").innerHTML = '<p class="muted">子样本尚未读取。</p>';
    else {
      const money = (v) => (v == null ? "—" : "￥" + Number(v).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      $("#body-body").innerHTML = minis([[B.selected_cases, "抽取的案件"], [B.docs_selected, "选中的文书"], [B.docs_with_text, "有文字层、已编码"], [B.docs_without_text_layer + B.docs_unavailable, "无文字层或未取得（未编码）"]]) +
        `<details class="basis" style="margin-top:0" open><summary>子样本怎么抽、怎么读</summary><dl><dt>来源</dt><dd>${esc(B.coverage.source)}</dd><dt>范围</dt><dd>${esc(B.coverage.scope)}</dd><dt>时间</dt><dd>${esc(B.coverage.period)}</dd><dt>计算方法</dt><dd>${esc(B.coverage.method)}</dd></dl><p>${esc(B.coverage.note)}</p></details>` +
        `<div style="height:16px">${chart(B.acceptance)}</div>` + chart(B.closing) +
        (B.amounts.length ? `<article class="statchart"><h3>文书里写明金额的</h3><div class="table-wrap"><table class="table"><thead><tr><th>案号</th><th>文书</th><th>确认债权合计（元）</th><th>职工债权（元）</th><th>接管到的财产（元）</th></tr></thead><tbody>
          ${B.amounts.map((a) => `<tr><td class="mono">${esc(a.no)}</td><td>${ext(a.url, a.title)}</td><td>${money(a.confirmed_claims_total)}</td><td>${money(a.employee_claims)}</td><td>${money(a.property_taken_over)}</td></tr>`).join("")}</tbody></table></div>
          <p class="small muted" style="margin:10px 0 0">金额由规则从正文里取“关键词之后的第一笔金额”，未经人工复核；“—”表示规则没有取到数字，不表示为零。</p></article>` : "") +
        `<article class="statchart"><h3>逐份读到的内容</h3><div class="base">摘录为文书文字层原文片段；人名、住址、电话、证件号已去除</div>
          ${B.records.map((r) => `<details class="rec"><summary><span class="mono">${esc(r.no)}</span>　${esc(r.respondent)}</summary>${r.docs.map((d) => `<div class="doc"><div>${ext(d.url, d.title)}　<span class="muted small">${esc(d.date || "")}</span></div>
            ${d.has_text ? `<div class="flags">${d.petitioner === "not_stated" ? '<span class="tag">申请人：正文没有写明</span>' : d.petitioner_label ? `<span class="tag tag--pet">申请人（正文）：${esc(d.petitioner_label)}</span>` : ""}${Object.keys(d.flags).map((k) => `<span class="tag">${esc(R.BODY_FLAG_LABELS[k] || k)}</span>`).join("")}</div>
              ${Object.values(d.snippets || {}).flat().filter(Boolean).map((x) => `<p class="snip">${esc(x)}</p>`).join("")}`
            : `<span class="muted small">未读：${esc(d.error || "没有文字层")}</span>`}</div>`).join("")}</details>`).join("")}</article>`;
    }

    /* 样本明细 */
    const st = { stage: "", q: "" };
    const toolbar = $("#sample-toolbar");
    toolbar.innerHTML = `<label>程序节点 <select id="samp-stage"><option value="">全部</option>${T.stage.rows.map((r) => `<option value="${esc(r.label)}">${esc(r.label)}（${r.n}）</option>`).join("")}</select></label>
      <label>检索 <input id="samp-q" type="search" placeholder="案号、债务人或法院"></label><span class="muted small" id="sample-count"></span>`;
    function renderSample() {
      const needle = st.q.trim().toLowerCase();
      const list = X.cases.filter((c) => (!st.stage || c.stage_label === st.stage) && (!needle || `${c.no} ${c.respondent} ${c.court}`.toLowerCase().includes(needle)));
      $("#sample-count").textContent = `显示 ${list.length} 案，共 ${X.cases.length} 案`;
      $("#sample-rows").innerHTML = list.map((c) => `<tr><td class="mono">${esc(c.no)}</td><td>${esc(c.respondent)}</td><td>${esc(c.court)}</td><td class="date">${esc(c.published)}</td><td>${esc(c.petitioner ? c.petitioner.label : "未读正文")}</td><td>${esc(c.stage_label)}</td><td class="num">${c.list_error ? "未取得" : c.docs}</td>
        <td><span class="linkrow">${c.urls.case ? ext(c.urls.case, "案件页") : ""}${c.urls.first ? ext(c.urls.first, "首份文书") : ""}${c.urls.close ? ext(c.urls.close, "终结文书") : ""}</span></td></tr>`).join("") ||
        `<tr><td colspan="8" class="muted">没有符合条件的案件。这只说明样本里没有，不表示这类情况没有发生。</td></tr>`;
    }
    $("#samp-stage").addEventListener("change", (e) => { st.stage = e.target.value; renderSample(); });
    $("#samp-q").addEventListener("input", (e) => { st.q = e.target.value; renderSample(); });
    renderSample();

    $("#limits-body").innerHTML = `<ul style="margin:0;padding-left:18px;font-size:15px;line-height:1.8">${M.limits.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join("")}</ul>
      <p class="small muted" style="margin-top:12px">要重算：把采集结果入库（<code>node tools/ingest-sample.js</code>），再运行 <code>node tools/build-stats.js</code>。编码规则在 <code>site/rules.js</code>，边界用例在 <code>tools/testset.js</code>。</p>`;
    $$(".rail a").forEach((a) => a.addEventListener("click", () => { $$(".rail a").forEach((x) => x.classList.remove("is-active")); a.classList.add("is-active"); }));
  }

  /* =====================================================================
   * 为什么倒闭：原因矩阵、路径、两组并排、经验
   * =================================================================== */
  const CS = R.byId(D.causings || []);
  const refChip = (id) => {
    if (EV[id]) return `<a class="tag" href="${hrefOf("case.html", EV[id].subject)}#${esc(id)}" title="事件">${esc(id)}</a>`;
    if (CLAIM[id]) return `<a class="tag" href="${hrefOf("case.html", CLAIM[id].subject)}#${esc(id)}" title="判断">${esc(id)}</a>`;
    if (CS[id]) return `<a class="tag" href="lessons.html#matrix" title="原因编码">${esc(id)}</a>`;
    if (S[id]) return evidenceChip({ source: id });
    return `<span class="tag" title="${D.searches.some((q) => q.id === id) ? "检索记录" : ""}">${esc(id)}</span>`;
  };
  const refChips = (ids) => ((ids || []).length ? `<span class="evline">${ids.map(refChip).join("")}</span>` : "");
  const CAUSE_GROUPS = (D.cause_taxonomy || { groups: [] }).groups;
  const CAUSES = Object.fromEntries(CAUSE_GROUPS.flatMap((g) => g.causes.map((c) => [c.id, { ...c, group: g.name }])));
  const codingsOf = (subjectId, filter) => (D.causings || []).filter((c) => c.subject === subjectId && c.cause && (!filter || filter(c)));
  /* 引用一张统计表的某一行：数字只在渲染时从 site/stats.js 取，页面脚本里不写死 */
  function statText(ref) {
    const X = window.EXIT_ARCHIVE_STATS;
    if (!X) return "统计未加载";
    const t = ref.body ? X.body && X.body[ref.table] : X.tables[ref.table] || X[ref.table];
    if (!t) return "统计表不存在";
    if (ref.median) return `${t.median} 个月（基数 ${t.base}）`;
    if (ref.sum) { // 几行相加（例如四类债权人合计）；数字仍然只来自 site/stats.js
      const rows = (Array.isArray(t) ? t : t.rows || []).filter((r) => ref.sum.includes(r.key));
      if (rows.length !== ref.sum.length) return "统计行不存在";
      const n = rows.reduce((a, r) => a + r.n, 0), pct = R.share(n, t.base);
      return `${n}（${pct == null ? "—" : pct + "%"}，基数 ${t.base}）`;
    }
    const row = (Array.isArray(t) ? t : t.rows || []).find((r) => r.key === ref.key);
    return row ? `${row.n}（${row.pct == null ? "—" : row.pct + "%"}，基数 ${Array.isArray(t) ? t[0].base : t.base}）` : "统计行不存在";
  }
  const evidenceItem = (x) => `<li>${x.type === "stat" ? '<span class="tag">统计</span>' : chip(x.type)}<span>${esc(x.text)}${x.stat ? `：<b>${esc(statText(x.stat))}</b>` : ""}</span>${x.refs && x.refs.length ? refChips(x.refs) : ""}${x.stat ? '<a class="small" href="stats.html">算法与口径</a>' : ""}</li>`;
  const list = (items) => `<ul>${(items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function pageLessons() {
    if (!$("#matrix-body")) return;
    $("#lessons-scope").innerHTML = `<p><b>这一页的整体性质是研究推断。</b>${esc(D.lessons_scope)}</p>
      <p class="small">读法：${chip("fact")} 来自法院文书或公告载明；${chip("self")} 是公司自己的解释；${chip("inference")} 是本站的综合；${chip("unconfirmed")} 不能当依据。每条经验都附了反例和“会改变判断的证据”。</p>`;

    /* ---------- 原因矩阵 ---------- */
    const cols = Object.values(CAUSES);
    const kindRank = { 案例: 0, 对照案例: 1 };
    const rows = D.subjects.filter((s) => s.record_kind !== "待核线索").sort((a, b) => (kindRank[a.record_kind] ?? 9) - (kindRank[b.record_kind] ?? 9));
    const by = {};
    for (const c of Object.values(CS)) { if (!c.cause) continue; by[c.subject] = by[c.subject] || {}; (by[c.subject][c.cause] = by[c.subject][c.cause] || []).push(c.id); }
    const detail = $("#matrix-detail");
    const showCodings = (subjectId, causeId) => {
      const s = SUBJ[subjectId];
      const list_ = (by[subjectId] && by[subjectId][causeId]) || [];
      detail.innerHTML = `<div><b>${subjectLink(subjectId)}</b>　→　<b>${esc(CAUSES[causeId].name)}</b>（${esc(CAUSES[causeId].group)}）<div class="small muted" style="margin:2px 0 8px">${esc(CAUSES[causeId].desc)}</div>
        ${list_.map((id) => { const c = CS[id]; return `<div style="margin-bottom:10px">${chip(c.type)} ${esc(c.text)}
          <dl class="facts" style="margin-top:6px"><dt>证明范围</dt><dd>${esc(c.scope)}</dd>${c.unknowns && c.unknowns.length ? `<dt>未知项</dt><dd>${c.unknowns.map(esc).join("；")}</dd>` : ""}<dt>依据</dt><dd>${refChips(c.evidence)}</dd></dl></div>`; }).join("")}</div>`;
    };
    const matrixTable = (gs) => `<div class="matrix"><table><thead>
        <tr><th>主体</th>${gs.map((g) => `<th colspan="${g.causes.length}">${esc(g.name)}</th>`).join("")}</tr>
        <tr><th></th>${gs.flatMap((g) => g.causes).map((c) => `<th title="${esc(c.name)}：${esc(c.desc)}">${esc(c.short || c.name)}<br><small class="mono">${esc(c.id)}</small></th>`).join("")}</tr></thead><tbody>
        ${rows.map((s) => `<tr><td>${subjectLink(s.id, s.short)}<div class="small muted">${s.record_kind === "对照案例" ? "对照案例" : esc(s.type)}</div>${(D.causings || []).some((c) => c.subject === s.id && !c.cause) ? '<div class="small muted">没有原因材料</div>' : ""}</td>
          ${gs.flatMap((g) => g.causes).map((c) => { const ids = (by[s.id] && by[s.id][c.id]) || []; return `<td>${ids.length ? ids.map((id) => `<span class="chip chip--${CS[id].type}" data-cs="${esc(id)}" tabindex="0" role="button" title="点开查看依据">${esc(CT[CS[id].type].label)}</span>`).join(" ") : '<span class="muted" title="本站没有材料">·</span>'}</td>`; }).join("")}</tr>`).join("")}
      </tbody></table></div>`;
    const bizGroups = CAUSE_GROUPS.filter((g) => g.id !== "trigger"), trigGroups = CAUSE_GROUPS.filter((g) => g.id === "trigger");
    $("#matrix-body").innerHTML = `<h3>经营为什么不下去：市场环境与企业自身</h3>${matrixTable(bizGroups)}
      <h3 style="margin-top:18px">怎么进入程序的：触发方式</h3>${matrixTable(trigGroups)}
      <p class="matrix-note">空白的格子是“本站没有材料”，不是“没有这个原因”。走到破产程序的公司，市场与企业自身两层几乎没有材料，能看到的只有现金流信号（F4）与进入程序的触发方式（T）。</p>
      <div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th>原因</th><th>有材料的主体数</th><th>事实</th><th>当事人自述</th><th>研究推断</th><th>未确认</th></tr></thead><tbody>
        ${cols.map((c) => { const items = Object.values(CS).filter((x) => x.cause === c.id); const subs = new Set(items.map((x) => x.subject)); const n = (t) => items.filter((x) => x.type === t).length;
          return `<tr><td>${esc(c.group)} · <b>${esc(c.name)}</b></td><td>${subs.size}</td>${["fact", "self", "inference", "unconfirmed"].map((t) => `<td>${n(t) || "—"}</td>`).join("")}</tr>`; }).join("")}
      </tbody></table></div><p class="small muted" style="margin-top:8px">计数单位是“编码条数”；同一主体在同一原因下通常只有一条。</p>`;
    const pick = (el) => { const c = CS[el.dataset.cs]; if (c) { showCodings(c.subject, c.cause); detail.scrollIntoView({ block: "nearest" }); } };
    $$("#matrix-body .chip[data-cs]").forEach((el) => { el.addEventListener("click", () => pick(el)); el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(el); } }); });

    /* ---------- 倒闭路径 ---------- */
    $("#path-body").innerHTML = `<div class="path">${D.pathway.map((p) => `<div><b>${p.step}. ${esc(p.title)}</b><span>${esc(p.what)}</span></div>`).join("")}</div>
      <div class="table-wrap"><table class="table"><thead><tr><th>步骤</th><th>在哪里看到</th><th>当时能不能知道</th><th>依据</th></tr></thead><tbody>
      ${D.pathway.map((p) => `<tr><td style="min-width:150px"><b>${p.step}. ${esc(p.title)}</b></td><td>${esc(p.seen_in)}</td><td>${esc(p.then_knew)}</td><td>${refChips(p.basis)}</td></tr>`).join("")}</tbody></table></div>`;
    $("#path-notes").innerHTML = D.pathway_notes.map((x) => `<li>${esc(x)}</li>`).join("");

    /* ---------- 两组并排 ---------- */
    const failed = rows.filter((s) => s.record_kind !== "对照案例" && s.type !== "品牌");
    const control = rows.filter((s) => s.record_kind === "对照案例");
    const causeList = (s, filter) => { const l = codingsOf(s.id, filter); return l.length ? l.map((c) => `${chip(c.type)} ${esc(CAUSES[c.cause].name)}`).join("　") : '<span class="muted">没有材料</span>'; };
    $("#contrast-body").innerHTML = `<h3>走到破产程序或个人破产程序的</h3>
      <div class="table-wrap"><table class="table table--contrast"><thead><tr><th>主体</th><th>程序状态</th><th>进入程序的触发方式</th><th>现金流与治理信号</th><th>经营原因（市场 / 企业自身）</th></tr></thead><tbody>
      ${failed.map((s) => `<tr><td>${subjectLink(s.id, s.short)}<div class="small muted">${meter(s.evidence_level).match(/L\d/)[0]}</div></td><td>${statusChip(s)}</td><td>${causeList(s, (c) => CAUSES[c.cause].group === "进入程序的触发方式")}</td><td>${causeList(s, (c) => ["F4", "F5", "T5"].includes(c.cause))}</td><td>${causeList(s, (c) => !["F4", "F5"].includes(c.cause) && CAUSES[c.cause].group !== "进入程序的触发方式")}</td></tr>`).join("")}
      ${rows.filter((s) => s.type === "品牌").map((s) => `<tr><td>${subjectLink(s.id, s.short)}<div class="small muted">品牌</div></td><td>${statusChip(s)}</td><td class="muted">见各法人</td><td class="muted">见各法人</td><td>${causeList(s, () => true)}</td></tr>`).join("")}
      </tbody></table></div>
      <h3 style="margin-top:22px">收缩后继续披露的上市公司 <span class="hint">对照案例，全部是公司自述</span></h3>
      <div class="table-wrap"><table class="table table--contrast"><thead><tr><th>主体</th><th>经营状态（据披露）</th><th>公司自述的原因</th><th>最近一期数字（初步评估或公告口径）</th></tr></thead><tbody>
      ${control.map((s) => `<tr><td>${subjectLink(s.id, s.short)}</td><td>${esc(s.status.operating.value)}</td><td>${causeList(s, () => true)}</td><td>${esc(s.status.economic.value)}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="notice notice--info" style="margin-top:14px"><p><b>怎么读这两张表：</b>它们只是并排放置。一组是有披露义务的头部公司，一组是有公开文书的尾部案件，都不是普通门店。两组都提到了相同的市场因素；差别在于一边留下了公司自述的原因与数字，另一边只留下欠薪、执行不能和“无财产可供分配”。</p></div>`;

    /* ---------- 经验 ---------- */
    $("#lesson-index").innerHTML = D.lessons.map((l) => `<li><a href="#${esc(l.id)}">${esc(l.title)}</a>　<span class="muted">${esc(l.kicker)}</span></li>`).join("");
    $("#lessons-body").innerHTML = D.lessons.map((l) => `<article class="lesson" id="${esc(l.id)}">
      <div class="kicker">${esc(l.id)}　${esc(l.kicker)}</div><h3>${esc(l.title)}</h3>
      <div class="strength"><span class="tag">依据强度</span>${esc(l.strength)}</div>
      <h4>证据</h4><ul class="evd">${l.evidence.map(evidenceItem).join("")}</ul>
      <div class="two"><div><h4>这些证据合起来能说明什么</h4>${esc(l.reading)}</div><div><h4>不能说明什么</h4>${esc(l.cannot)}</div></div>
      <h4>适用条件</h4>${list(l.conditions)}
      <h4>需要核查的数据</h4><ul>${l.data_to_check.map((x) => `<li><b>${esc(x.what)}</b>　<span class="muted">渠道：</span>${esc(x.where)}</li>`).join("")}</ul>
      <div class="two" style="margin-top:14px"><div><h4>反例与边界</h4><ul style="margin:0;padding-left:18px">${l.counter.map(evidenceItem).join("")}</ul></div><div><h4>会改变判断的证据</h4>${list(l.would_change)}</div></div>
      <h4>有条件的行动检查项</h4><p class="small muted" style="margin:0 0 8px">每一条只在所列条件成立时适用，来自本页列出的记录，不是通用建议，也不构成法律意见。</p>
      ${l.checklist.map((x) => `<div class="ck"><div class="if"><b>适用对象</b>${esc(x.who)}<div style="margin-top:6px"><b>如果</b>${esc(x.condition)}</div></div><div class="then"><b>那么</b>${esc(x.action)}</div><div class="why">依据：${(x.basis || []).map(refChip).join("")}　${esc(x.why)}</div></div>`).join("")}
    </article>`).join("");
    $("#cannot-body").innerHTML = `<ul style="margin:0;padding-left:18px;font-size:15px;line-height:1.8">${D.cannot_conclude.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join("")}</ul>`;
    $("#how-body").innerHTML = `<dl class="facts">
      <dt>三层原因</dt><dd>${CAUSE_GROUPS.map((g) => `<b>${esc(g.name)}</b>：${g.causes.map((c) => `${esc(c.name)}（${esc(c.id)}）`).join("、")}。<br>`).join("")}${esc(D.cause_taxonomy.note)}</dd>
      <dt>法院文书</dt><dd>只说明程序路径、现金流信号与结果，不说明经营为什么失败。本站逐份精读的记录见各案例页。</dd>
      <dt>平台样本</dt><dd>${esc((window.EXIT_ARCHIVE_STATS || { meta: {} }).meta.what_this_is_not || "统计未加载。")} 编码规则与逐案明细见 <a href="stats.html">倒闭统计</a>。</dd>
      <dt>公司自述</dt><dd>上市公司公告里公司自己写的原因与数字，逐条挂在各对照案例页，引文可回溯到公告页码。</dd>
      <dt>综合</dt><dd>本页的七个模式是跨记录的综合，按研究推断对待；每条都带反例与“会改变判断的证据”。想推翻其中任何一条，请通过 <a href="submit.html">提交与纠错</a> 给出可定位的材料。</dd>
    </dl>`;
    $$(".rail a").forEach((a) => a.addEventListener("click", () => { $$(".rail a").forEach((x) => x.classList.remove("is-active")); a.classList.add("is-active"); }));
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }


  /* =====================================================================
   * 全球参照页
   * ===================================================================== */
  function pageGlobal() {
    const G = window.EXIT_GLOBAL;
    if (!G || !$("#global-main")) return;
    const items = G.items || [];
    const pill = (x) => {
      const k = x.status === "可达" ? "ok" : x.status === "未核验" || x.status === "已停更" ? "old" : "warn";
      return `<span class="gstatus gstatus--${k}">${esc(x.status)}</span>`;
    };
    const card = (x) => `<article class="gcard" id="${esc(x.id)}">
      <div class="gcard__head"><h3>${esc(x.name_zh)}</h3>${pill(x)}</div>
      ${x.name_original ? `<div class="gcard__orig">${esc(x.name_original)}</div>` : ""}
      <div class="gmeta"><span>${esc(x.publisher || "")}</span><span>${esc(x.jurisdiction || "")}</span><span>核验 ${esc(x.verified_at || G.meta.verified_at)}${x.http_status ? ` · HTTP ${esc(String(x.http_status))}` : ""}</span></div>
      <p><b>提供什么</b>${esc(x.what)}</p>
      <p><b>回答不了什么</b>${esc(x.cannot)}</p>
      <p><b>对本站的用处</b>${esc(x.relevance)}</p>
      ${x.quote ? `<p class="gquote">“${esc(x.quote)}”</p>` : ""}
      <div class="gcard__foot"><a href="${esc(x.final_url || x.url)}" rel="noopener">打开原页面 ↗</a><span class="small muted">${esc(x.access || "")}</span></div>
    </article>`;
    const fill = (id, cat) => { const el = $(id); if (el) el.innerHTML = items.filter((x) => x.category === cat).map(card).join("") || '<p class="muted">这一组暂无经过核验的条目。</p>'; };
    fill("#g-official-body", "official_stats");
    fill("#g-registers-body", "official_register");
    fill("#g-reasons-body", "research");
    fill("#g-data-body", "dataset");
    fill("#g-design-body", "design");

    const gh = items.filter((x) => x.category === "github");
    $("#g-github-body").innerHTML = gh.length ? `<div class="table-wrap"><table class="table gtable"><thead><tr><th>项目</th><th>是什么</th><th>星标</th><th>许可证</th><th>最近推送</th><th>状态</th></tr></thead><tbody>
      ${gh.map((x) => `<tr><td>${ext(x.final_url || x.url, x.name_original || x.name_zh)}<div class="small muted">${esc(x.publisher || "")}</div></td><td><b>${esc(x.name_zh)}</b>：${esc(x.what)}<div class="small muted" style="margin-top:4px">回答不了：${esc(x.cannot)}</div></td><td class="num">${x.stars == null ? "—" : Number(x.stars).toLocaleString("zh-CN")}</td><td class="mono small">${esc(x.license || "未声明")}</td><td class="date">${esc(x.last_pushed || "—")}</td><td>${pill(x)}${x.archived ? '<div class="small muted">已归档</div>' : ""}</td></tr>`).join("")}</tbody></table></div>
      <p class="small muted" style="margin-top:10px">星标与推送时间取自 GitHub 接口，是核验当日的快照；许可证以仓库声明为准，复用前请自行核对。</p>` : `<p class="muted">这一组暂无经过核验的条目。</p>`;

    const okN = items.filter((x) => x.status === "可达").length;
    $("#g-limits-body").innerHTML = `<div class="stat4" style="margin-bottom:16px"><div class="mini"><div class="num">${items.length}</div><div class="small muted">收录条目（全部实测）</div></div><div class="mini"><div class="num">${okN}</div><div class="small muted">核验当日可打开并读到内容</div></div><div class="mini"><div class="num">${gh.length}</div><div class="small muted">GitHub 项目</div></div><div class="mini"><div class="num">${items.length - okN}</div><div class="small muted">需登录、已停更或未能核验</div></div></div>
      <dl class="facts">
        <dt>口径不同</dt><dd>美国劳工统计局统计的是“机构（establishment）是否存活到下一季度”；英国破产署统计的是进入破产或清算程序的企业数；本站统计的是“在法院平台公开的破产案件”。三者分子不同，分母也不同。</dd>
        <dt>法域不同</dt><dd>个人破产只在部分法域存在（中国大陆目前仅深圳经济特区有专门立法）。有限责任公司、个体工商户与个体经营者的责任结构不同，同一件事在不同法域的法律后果不同。</dd>
        <dt>时间错位</dt><dd>停业、注销、进入程序、公开文书是四个时间点。官方统计多按登记或程序日期，本站样本按公开日期，两者都可能晚于“实际经营不下去”的那一天。</dd>
        <dt>覆盖不同</dt><dd>官方统计通常有强制申报义务，覆盖率接近全量；本站样本由平台公开范围与检索词决定，只覆盖走到破产程序、名称或文本命中“餐饮”的案件。</dd>
        <dt>结论</dt><dd>这些资料能告诉你“别的法域怎么把倒闭变成可统计的东西”，不能用来推断中国餐饮的失败率，也不能拿来解释某一个案。要算本站样本的失败率，缺的是同期在营企业数这个分母——本页没有一条能补上它。</dd>
      </dl>`;
    $$("#global-rail a, #g-official-body a, #g-registers-body a, #g-data-body a, #g-design-body a").forEach((a) => a.addEventListener("click", () => { if (a.getAttribute("href") && a.getAttribute("href").startsWith("#")) { $$("#global-rail a").forEach((x) => x.classList.remove("is-active")); a.classList.add("is-active"); } }));
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  const page = document.body.dataset.page;
  ({ index: pageIndex, case: pageCase, compare: pageCompare, submit: pageSubmit, method: pageMethod, stats: pageStats, lessons: pageLessons, global: pageGlobal })[page]?.();
})();
