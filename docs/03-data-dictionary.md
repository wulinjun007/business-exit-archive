# 03 · 数据字典（主体 / 事件 / 判断 / 证据 / 版本，以及原因、路径、经验、统计）

> 版本 v0.2.1-pilot · 所有数据在 `data.js`、`stats.js`、`global-data.js` 三个 UMD 文件里

## 0. 四个总原则

1. **状态分开维护**：经营状态、登记状态、司法程序、经济结果四个轴各自取值、各自带来源；不互相推导。
2. **判断分四类**：事实（`fact`）、当事人自述（`self`）、研究推断（`inference`）、未确认（`unconfirmed`）。每条判断必须带类型。
3. **证据可定位**：每个事实指向 `source`（可带页码 / 段落 / 引文），或明确指向案件页字段。
4. **单一事实来源**：状态文字由规则推导，统计数字只存在于 `stats.js`，页面脚本不得写死。

## 1. 主体 `subjects[]`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 主体编号，如 `E-HTJ-01`、`B-HUTOUJU`、`E-XB-01` |
| `name` / `short` | string | 全称 / 简称；非公司债务人（个体工商户、自然人）不展示名称 |
| `type` | enum | 公司 / 品牌 / 个体工商户 / 自然人 / 项目 |
| `record_kind` | enum | 案例 / 对照案例 / 线索 |
| `industry` `region` `business_model` | enum | 取自 `taxonomies` |
| `event_types` | string[] | 该主体发生过的事件类型 |
| `evidence_level` | L0–L4 | **计算值**，由已链接来源推导，不手工填写 |
| `brand` / `member_ids` / `control_ids` | ref | 品牌与法人、对照案例的关系 |
| `status` | object | 四个轴：`operating` `registration` `judicial` `economic`，每个轴为 `{value, note?, as_of?, type?, evidence?}` |
| `versions[]` | object[] | `{no, at, by, reviewed_by, changed[], reason}` |

**禁止**：由 `registration`（注销/吊销）、`economic`（欠款/被执行）、`judicial`（被申请）单独推出“经营失败”或“已宣告破产”。`rules.js: registrationImpliesBankruptcy` 在校验中拦截。

## 2. 事件 `events[]`

| 字段 | 说明 |
| --- | --- |
| `id` `subject` `date` `precision` | 编号、主体、日期、精度（日 / 月 / 年） |
| `type` | 事件类型（关店、欠薪、执行终本、受理、宣告、终结、停业、上市披露等） |
| `claim_type` | fact / self / inference / unconfirmed |
| `summary` | 一句话事实描述 |
| `evidence[]` | `{source, quote?, locator?, page?}`；事实类必须有引文或可定位字段 |
| `legal` | 司法类事件必填：`{court, case_no, rule, jurisdiction}` |

## 3. 判断 `claims[]`

| 字段 | 说明 |
| --- | --- |
| `id` `subject` `type` | 编号、主体、判断类型 |
| `text` | 判断本身（一句话，可核查） |
| `supports[]` / `contradicts[]` | 支持 / 反对材料（来源、事件或其它判断） |
| `events[]` | 关联事件 |
| `derived[]` | 可重算的数字：`{label, calc, result}`，校验时逐条复算 |
| `scope` | 这条判断证明了什么、证明到什么程度 |
| `unknowns[]` | 明确的未知项 |

## 4. 证据 `sources[]`

| 字段 | 说明 |
| --- | --- |
| `id` `tier` | 编号；1 = 一手，2 = 官方媒体/转载，3 = 摘要/未定位 |
| `publisher_type` `publisher` | 发布者类型与名称 |
| `title` `doc_date` `published_at` | 标题、文书日期、公开日期（两者不同，分别记录） |
| `verified_at` | 本次核验日期 |
| `url` `pdf_url` | 原文地址；PDF 保留 `?fn=` 参数 |
| `access` | 可达 / 需登录 / 失效 |
| `independent_group` | 独立来源组；同组只算一个独立来源 |
| `note` | 原文形态（扫描件/文本层）、脱敏说明、冲突提示 |

## 5. 冲突 `conflicts[]` 与复盘 `reviews{}`

- `conflicts[]`：`{id, subjects[], topic, a, b, evidence[], handling}`。材料互相矛盾时原样并列，不替任何一方背书；已知案例：案件页债务人栏与文书正文不符（C01）。
- `reviews{subjectId}`：`grade, sufficiency, model_and_assumptions[], early_signals[], choices_then[], financial_changes[], supporting[], contradicting[], alternative_explanations[], ex_post, ex_ante, outcome_followup, applicability, data_to_check[], would_change[], checklist[]`。
  - `ex_post`（事后能解释什么）与 `ex_ante`（当时能知道什么）**必须分开写**。
  - 每个数组项都带 `evidence[]`，没有材料的写“未知”，不补默认原因。

## 6. 原因编码（“为什么倒闭”页）

### 6.1 分类 `cause_taxonomy`

| 组 | 编号 | 含义 |
| --- | --- | --- |
| 市场环境 | M1 需求下行 / M2 竞争加剧 / M3 疫情管控 | 外部条件 |
| 企业自身 | F1 扩张超模型 / F2 成本刚性与关店损失 / F3 定位与价格带失配 / F4 现金流枯竭 / F5 管理与治理 / F6 获客与渠道不成立 | 内部条件 |
| 进入程序的触发方式 | T1 欠薪触发 / T2 货款触发 / T3 执行移送 / T4 自行申请 / T5 信披失效 | 从经营失败到法律程序的路径 |

### 6.2 编码 `causings[]`

`{id, subject, cause, type, text, evidence[], scope, unknowns[]}`

- `cause: null` 只允许出现在 `unconfirmed`（只有线索、无法归类）。
- 事实类编码必须指向可核对的一手材料；自述类必须指向载明自述的判断/事件；推断类必须写样本范围。
- 每个已发布主体都必须在矩阵里出现；没有材料就留空，空格表示“本站没有材料”，不是“没有这个原因”。

### 6.3 路径 `pathway[]`

6 步：单店收入下降 → 现金流出缺口 → 仲裁/判决 → 执行终本 → 进入破产程序 → 受理/接管/债权申报 → 宣告/终结。
每步含 `what`（事实描述）、`seen_in`（在哪看到）、`then_knew`（当时能不能知道）、`basis[]`（依据）。

### 6.4 经验 `lessons[]`

`{id, title, kicker, strength, evidence[], reading, cannot, conditions[], data_to_check[], would_change[], counter[], checklist[]}`

- `evidence[]` 可以是 `{type:"stat", stat:{table, key | median | sum, body?}}`：**数字在渲染时从 `stats.js` 取**，页面脚本不写死。
- `counter[]` 必须有：反例与边界，防止把模式读成规律。
- `checklist[]`：`{id, who, condition, action, basis[], why}`，每条只在条件成立时适用。

## 7. 统计 `stats.js`（生成文件）

`meta`：`as_of, source_site, query, population_rows(2333), population_pages(234), planned_pages, fetched_pages, failed_pages, duplicate_rows_removed, n(164), review_status, inputs{sha}, what_this_is_not, limits[]`

`tables`（每张都含 `id, question, base, rows[{key,label,n,pct}], source, scope, period, method, note`）：

| 表 | 问题 | 基数 |
| --- | --- | --- |
| `by_year` | 哪一年立案 | 164 |
| `applicant` | **案件页字段**写的是谁（不是核实结果） | 164 |
| `stage` | 程序走到哪一步 | 164 |
| `province` / `entity` / `court_level` / `docs_count` | 地区 / 登记形态 / 法院层级 / 文书数 | 164 |
| `flags` | 文书标题关键字（一案可多项） | 164 |
| `duration` | 公开到终结的月数（中位 5.1，基数 64） | 64 |

`body`（读过正文的子样本）：

| 表 | 问题 | 基数 |
| --- | --- | --- |
| `petitioner_stated` | 正文有没有写明申请人 | 33 |
| `petitioner_named` | 写明的是谁（自然人/机构/行政机关/个体工商户/清算组） | 21 |
| `acceptance` | 受理文书里写了什么 | 23 |
| `closing` | 宣告/终结文书里写了什么 | 26 |

`cases[]`：164 行逐案明细（案号、年份、公开日、债务人、法院、层级、省份、程序节点、文书数、首末文书日期、终结月数、标题关键字、链接、`petitioner` 按正文的结论）。
`records[]`：35 个案件的逐份文书摘录（脱敏后）。

**规则**：没有基数不出占比；占比 = n ÷ 该表基数，保留一位小数；各表行之和必须等于基数（校验 L1 复算）。

## 8. 全球参照 `global-data.js`

`meta{verified_at, note}` + `items[]`：

`{id, category, name_zh, name_original, publisher, jurisdiction, url, final_url, http_status, verified_at, status, access, what, cannot, relevance, quote, license, stars, last_pushed, archived}`

- `category`：`official_stats | official_register | research | dataset | github | design`
- `status`：`可达 | 需登录 | 已停更 | 未核验`；只有实际打开并读到内容才是“可达”。
- GitHub 条目额外记录 `license`（SPDX）、`stars`、`last_pushed`、`archived`（核验当日快照）。

## 9. 版本与更正

- 每条记录 `versions[]`；整份数据 `site_versions[]`（当前 v0.1 → v0.2 → v0.2.1）。
- 更正必须写：改了什么、为什么改、复核状态。v0.2.1 的更正见 README 与方法页。
- 更正一处状态，品牌页、检索列表、统计、比较页同步变化（同一数据源渲染）。
