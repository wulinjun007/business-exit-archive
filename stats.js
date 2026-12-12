/* 经营退出档案 · 倒闭统计（生成文件，请勿手改）
 * 由 node tools/build-stats.js 从 evidence/sample/ 生成。编码规则在 rules.js。
 */
(function (root) {
  const stats = {
 "meta": {
  "generated_at": "2026-12-12T23:42:28.170Z",
  "as_of": "2026-12-06",
  "source_site": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
  "query": "检索词“餐饮”；类型：破产案件 · 公开案件；公开时间 2021-01-01 至 2025-12-31；检索命中 2,333 行（234 页，每页 10 行）",
  "population_rows": 2333,
  "population_pages": 234,
  "planned_pages": [
   1,
   11,
   21,
   31,
   41,
   51,
   61,
   71,
   81,
   91,
   101,
   111,
   121,
   131,
   141,
   151,
   161,
   171,
   181,
   191,
   201,
   211,
   221,
   231
  ],
  "fetched_pages": [
   1,
   11,
   21,
   31,
   41,
   51,
   61,
   71,
   81,
   91,
   101,
   111,
   121,
   131,
   151,
   181,
   211,
   231
  ],
  "failed_pages": [
   141,
   161,
   171,
   191,
   201,
   221
  ],
  "duplicate_rows_removed": 16,
  "n": 164,
  "review_status": "机器编码，未经人工逐条复核；规则见 rules.js（caseStage / applicantTypeOf / casePetitioner / provinceOf）。例外：“谁申请”一项的句式命中经过逐条人工核对，见正文子样本。",
  "inputs": {
   "cases.json": "5761492784e8fd9a",
   "docs.json": "742f3ed69e2babbf",
   "bodies.json": "1ee6a20347de5097"
  },
  "what_this_is_not": "这里统计的是“在该平台公开的、名称或文本命中‘餐饮’的破产案件”，不是全部餐饮倒闭，也不是全部破产案件。没有进入破产程序的关店完全不在内；平台公开范围与命名习惯也会随时间和地区变化。",
  "limits": [
   "不能算失败率。分子是“公开的破产案件”，分母（同期有多少餐饮企业在经营）在本站没有取得，两者范围也对不上。",
   "不是全部倒闭。没有进入破产程序的关店、注销、个体工商户停业，这里一条都没有；它们可能是数量最大的一类。",
   "年份之间不能直接比。6 个计划页没有取得，2022–2023 年立案的案件在样本里偏少；平台上公开多少，也受各地法院公开习惯影响。",
   "“谁申请”以文书正文为准，但只有 33 个案件读到了正文：21 个写明了申请人，其余没有写明；另外 131 个案件没有读正文。案件页的“申请人”字段与正文不一致，不能用。",
   "“走到哪一步”靠文书标题识别。标题没写的（例如受理和终结写在同一份文书里）会归入“未见”，各地法院给文书起名也不统一。",
   "都是机器编码。规则写在 rules.js 里，可以重跑；但没有人逐案复核过这 164 条记录。发现错误可以通过“提交与纠错”指出。"
  ]
 },
 "tables": {
  "by_year": {
   "id": "by_year",
   "question": "这些案件是哪一年立案的？",
   "base": 164,
   "rows": [
    {
     "key": "2019–2020 年立案",
     "label": "2019–2020 年立案",
     "n": 3,
     "pct": 1.8
    },
    {
     "key": "2021 年立案",
     "label": "2021 年立案",
     "n": 10,
     "pct": 6.1
    },
    {
     "key": "2022 年立案",
     "label": "2022 年立案",
     "n": 9,
     "pct": 5.5
    },
    {
     "key": "2023 年立案",
     "label": "2023 年立案",
     "n": 20,
     "pct": 12.2
    },
    {
     "key": "2024 年立案",
     "label": "2024 年立案",
     "n": 50,
     "pct": 30.5
    },
    {
     "key": "2025 年立案",
     "label": "2025 年立案",
     "n": 72,
     "pct": 43.9
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "按案号中的年份，2021–2025",
   "method": "从案号“（YYYY）”取年份。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "这是立案年份，不是停业年份，也不是经营开始恶化的年份。6 个计划页未能取得，2021–2023 年的覆盖偏少，不要把年际差异读成趋势。"
  },
  "applicant": {
   "id": "applicant",
   "question": "案件页的“申请人”字段写的是谁？（字段，不是核实结果）",
   "base": 164,
   "rows": [
    {
     "key": "self",
     "label": "案件页字段：申请人填写债务人本人",
     "n": 164,
     "pct": 100
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "采集日 2026-12-06 案件页显示的申请人字段",
   "method": "案件页“申请人”与“被申请人”两个字段比较：完全相同记为“申请人填写债务人本人”；含自然人记为自然人。这张表读出的是页面怎么填，不是谁实际提出。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "这个字段不能当作“谁申请了破产”。读过正文的 33 个案件里，21 个案件的文书正文写明了申请人，其中 21 个的申请人不是债务人自己署名，而这 21 个案件的案件页字段全部填写债务人本人。申请人以文书正文为准，见“读过正文的子样本”。"
  },
  "stage": {
   "id": "stage",
   "question": "程序走到了哪一步？",
   "base": 164,
   "rows": [
    {
     "key": "reorganisation_closed",
     "label": "重整程序，已见终结文书",
     "n": 1,
     "pct": 0.6
    },
    {
     "key": "plan_approved",
     "label": "重整计划获批准",
     "n": 1,
     "pct": 0.6
    },
    {
     "key": "settlement_closed",
     "label": "和解程序，已见终结文书",
     "n": 1,
     "pct": 0.6
    },
    {
     "key": "settlement_approved",
     "label": "和解协议获法院认可",
     "n": 1,
     "pct": 0.6
    },
    {
     "key": "reorganisation",
     "label": "进入重整程序（含合并重整），未见结果文书",
     "n": 7,
     "pct": 4.3
    },
    {
     "key": "settlement",
     "label": "转入和解程序，未见结果文书",
     "n": 1,
     "pct": 0.6
    },
    {
     "key": "rejected",
     "label": "破产申请被驳回",
     "n": 3,
     "pct": 1.8
    },
    {
     "key": "declared",
     "label": "已宣告破产，未见终结文书",
     "n": 12,
     "pct": 7.3
    },
    {
     "key": "closed_declared",
     "label": "已宣告破产，程序已终结",
     "n": 47,
     "pct": 28.7
    },
    {
     "key": "closed",
     "label": "程序已终结（未见宣告文书）",
     "n": 14,
     "pct": 8.5
    },
    {
     "key": "accepted",
     "label": "已受理，未见宣告或终结文书",
     "n": 21,
     "pct": 12.8
    },
    {
     "key": "accepted_implied",
     "label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
     "n": 16,
     "pct": 9.8
    },
    {
     "key": "other",
     "label": "有文书，标题无法识别程序节点",
     "n": 12,
     "pct": 7.3
    },
    {
     "key": "no_docs",
     "label": "案件页未列出文书",
     "n": 27,
     "pct": 16.5
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "截至采集日 2026-12-06 案件页列出的全部文书",
   "method": "取每个案件名下所有文书标题，依次判断：驳回 → 和解 → 重整 → 终结 → 宣告 → 受理 → 债权申报 / 指定管理人 / 债权人会议；只识别标题写明的字样。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "“未见”指文书标题里没有，不代表没有发生。各地法院给文书起名不一致，这一表的误差方向不确定。"
  },
  "province": {
   "id": "province",
   "question": "案件分布在哪些地区？",
   "base": 164,
   "rows": [
    {
     "key": "江苏",
     "label": "江苏",
     "n": 41,
     "pct": 25
    },
    {
     "key": "上海",
     "label": "上海",
     "n": 29,
     "pct": 17.7
    },
    {
     "key": "浙江",
     "label": "浙江",
     "n": 22,
     "pct": 13.4
    },
    {
     "key": "重庆",
     "label": "重庆",
     "n": 10,
     "pct": 6.1
    },
    {
     "key": "广东",
     "label": "广东",
     "n": 9,
     "pct": 5.5
    },
    {
     "key": "安徽",
     "label": "安徽",
     "n": 8,
     "pct": 4.9
    },
    {
     "key": "北京",
     "label": "北京",
     "n": 7,
     "pct": 4.3
    },
    {
     "key": "河南",
     "label": "河南",
     "n": 6,
     "pct": 3.7
    },
    {
     "key": "山东",
     "label": "山东",
     "n": 6,
     "pct": 3.7
    },
    {
     "key": "贵州",
     "label": "贵州",
     "n": 5,
     "pct": 3
    },
    {
     "key": "广西",
     "label": "广西",
     "n": 5,
     "pct": 3
    },
    {
     "key": "湖南",
     "label": "湖南",
     "n": 4,
     "pct": 2.4
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "2021–2025",
   "method": "从案号中的省份简称取省级地区（如“沪”=上海）；只列前 12 位。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "反映的是各地法院在该平台公开案件的数量，混合了立案数量与公开程度两个因素，不是各地餐饮倒闭数量。"
  },
  "entity": {
   "id": "entity",
   "question": "债务人是什么登记形态？",
   "base": 164,
   "rows": [
    {
     "key": "有限公司",
     "label": "有限公司",
     "n": 157,
     "pct": 95.7
    },
    {
     "key": "股份有限公司",
     "label": "股份有限公司",
     "n": 2,
     "pct": 1.2
    },
    {
     "key": "其他公司",
     "label": "其他公司",
     "n": 4,
     "pct": 2.4
    },
    {
     "key": "多债务人或字段被截断",
     "label": "多债务人或字段被截断",
     "n": 1,
     "pct": 0.6
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "2021–2025",
   "method": "按债务人名称的结尾判断登记形态。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "名称结尾不是登记类型的核对结果（登记状态本站未核验）。样本里没有个体工商户：它们大多走不到破产程序，或不在该平台公开。"
  },
  "court_level": {
   "id": "court_level",
   "question": "由哪一级法院办理？",
   "base": 164,
   "rows": [
    {
     "key": "基层法院",
     "label": "基层法院",
     "n": 104,
     "pct": 63.4
    },
    {
     "key": "中级法院",
     "label": "中级法院",
     "n": 60,
     "pct": 36.6
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "2021–2025",
   "method": "按案件页“办理法院”名称是否含“中级 / 高级”判断。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "上海等地的破产案件集中由中级法院的破产法庭办理，其它地区多在基层法院。这一差异来自管辖安排。"
  },
  "docs_count": {
   "id": "docs_count",
   "question": "每个案件公开了多少份文书？",
   "base": 164,
   "rows": [
    {
     "key": "0 份",
     "label": "0 份",
     "n": 27,
     "pct": 16.5
    },
    {
     "key": "1–2 份",
     "label": "1–2 份",
     "n": 46,
     "pct": 28
    },
    {
     "key": "3–5 份",
     "label": "3–5 份",
     "n": 48,
     "pct": 29.3
    },
    {
     "key": "6 份及以上",
     "label": "6 份及以上",
     "n": 43,
     "pct": 26.2
    }
   ],
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "样本全部案件",
   "period": "截至采集日 2026-12-06",
   "method": "案件页文书列表的条数（同一文书只计一次）。按案号去重后逐案编码；占比 = 该类案件数 ÷ 本表基数。样本是计划的 24 个列表页中实际取得的页，未做加权，不代表全部命中记录。",
   "note": "文书少的案件，能核对的程序节点也少。"
  }
 },
 "flags": [
  {
   "key": "employee_claims",
   "label": "职工债权公示",
   "n": 40,
   "base": 164,
   "pct": 24.4
  },
  {
   "key": "claims",
   "label": "债权申报 / 债权表",
   "n": 96,
   "base": 164,
   "pct": 58.5
  },
  {
   "key": "takeover",
   "label": "接管",
   "n": 11,
   "base": 164,
   "pct": 6.7
  },
  {
   "key": "distribution",
   "label": "财产分配",
   "n": 17,
   "base": 164,
   "pct": 10.4
  },
  {
   "key": "auction",
   "label": "拍卖 / 变卖",
   "n": 5,
   "base": 164,
   "pct": 3
  },
  {
   "key": "capital_call",
   "label": "股东出资追缴",
   "n": 3,
   "base": 164,
   "pct": 1.8
  },
  {
   "key": "lost_seal",
   "label": "证照印章遗失 / 作废声明",
   "n": 25,
   "base": 164,
   "pct": 15.2
  },
  {
   "key": "labor",
   "label": "解除劳动关系",
   "n": 2,
   "base": 164,
   "pct": 1.2
  }
 ],
 "duration": {
  "id": "duration",
  "question": "从案件页公开（或第一份文书）到终结文书，隔了多久？",
  "base": 64,
  "rows": [
   {
    "key": "1–3 个月",
    "label": "1–3 个月",
    "n": 15,
    "pct": 23.4
   },
   {
    "key": "3–6 个月",
    "label": "3–6 个月",
    "n": 24,
    "pct": 37.5
   },
   {
    "key": "6–12 个月",
    "label": "6–12 个月",
    "n": 16,
    "pct": 25
   },
   {
    "key": "12 个月以上",
    "label": "12 个月以上",
    "n": 9,
    "pct": 14.1
   }
  ],
  "median": 5.1,
  "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
  "scope": "样本中文书标题含“终结 / 终止”（重整案件除外）且有日期的案件",
  "period": "起止日期均取文书列表里的公开日期",
  "method": "月数 =（终结文书日期 − 案件页公开日期与首份文书日期中较早者）÷ 30，取一位小数后分档。",
  "note": "这是程序时长，不是经营时长。案件页公开日晚于立案日，实际程序更长。"
 },
 "cases": [
  {
   "no": "（2025）浙0225破60号",
   "year": "2025",
   "published": "2025-12-31",
   "respondent": "象山石浦鼎兴餐饮有限公司",
   "entity": "limited",
   "court": "象山县人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_government",
    "label": "债权人 · 行政机关",
    "creditor": true
   },
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 1,
   "docs": 1,
   "first_doc": "2026-05-21",
   "last_doc": "2026-05-21",
   "close_doc_date": "2026-05-21",
   "months_to_close": 4.7,
   "flags": {
    "closed": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=fa53375dc5e949ce96f969ac4322cc03",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4d0b742eeaff4bcc9aee7a92e95ec631",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4d0b742eeaff4bcc9aee7a92e95ec631"
   },
   "list_error": null
  },
  {
   "no": "（2025）湘0103破46号",
   "year": "2025",
   "published": "2025-12-31",
   "respondent": "长沙爱姆歪餐饮管理有限公司",
   "entity": "limited",
   "court": "长沙市天心区人民法院",
   "level": "基层法院",
   "province": "湖南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 1,
   "docs": 10,
   "first_doc": "2026-05-09",
   "last_doc": "2026-11-03",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true,
    "takeover": true,
    "lost_seal": true,
    "capital_call": true,
    "labor": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=6d90809232c24965bd114a63e48a0e8d",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6D00ACC21201485C1838ABDE359CDC4F",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）湘0103破42号",
   "year": "2025",
   "published": "2025-12-31",
   "respondent": "湖南软糖餐饮文化管理有限公司",
   "entity": "limited",
   "court": "长沙市天心区人民法院",
   "level": "基层法院",
   "province": "湖南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "settlement",
   "stage_label": "转入和解程序，未见结果文书",
   "list_page": 1,
   "docs": 3,
   "first_doc": "2026-09-22",
   "last_doc": "2026-12-02",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "settlement": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=e9c90680dca04c92995426240d0cc51b",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=19535212868661248",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0583破402号",
   "year": "2025",
   "published": "2025-12-30",
   "respondent": "昆山翰辰轩餐饮管理有限公司",
   "entity": "limited",
   "court": "昆山市人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 1,
   "docs": 5,
   "first_doc": "2026-01-12",
   "last_doc": "2026-11-06",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=d634fedce7ff4e31b6441d9f0e27f662",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=b7620664901549b693a0c8201bb2e9a1",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）京01破534号",
   "year": "2025",
   "published": "2025-12-30",
   "respondent": "北京青年阳光餐饮有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 1,
   "docs": 4,
   "first_doc": "2026-05-29",
   "last_doc": "2026-06-22",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "auction": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=95cb14286537466483d581a4a1f37b2e",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=762c5daf5e6f46048309eaa446207cb6",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0304破123号",
   "year": "2025",
   "published": "2025-12-29",
   "respondent": "温州燕紫餐饮管理有限公司",
   "entity": "limited",
   "court": "温州市瓯海区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 1,
   "docs": 2,
   "first_doc": "2026-01-20",
   "last_doc": "2026-06-11",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=86d9aa2250664a639f1974ece1a56c66",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=16602362597974016",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）赣0731破10号",
   "year": "2025",
   "published": "2025-12-29",
   "respondent": "赣州雩香百味餐饮服务有限公司",
   "entity": "limited",
   "court": "于都县人民法院",
   "level": "基层法院",
   "province": "江西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 1,
   "docs": 6,
   "first_doc": "2026-01-16",
   "last_doc": "2026-06-10",
   "close_doc_date": "2026-06-10",
   "months_to_close": 5.4,
   "flags": {
    "closed": true,
    "declared": true,
    "employee_claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=998463bfdef3408ab0dcf044b55a14fc",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=f5bc0910ccc14fe3b1ef39fcccff0ede",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=dbc38a00afcc4f55886db34a269467b5"
   },
   "list_error": null
  },
  {
   "no": "（2025）粤0606破123号",
   "year": "2025",
   "published": "2025-12-29",
   "respondent": "广东顺德汇厨餐饮管理有限公司",
   "entity": "limited",
   "court": "佛山市顺德区人民法院",
   "level": "基层法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 1,
   "docs": 2,
   "first_doc": "2026-01-09",
   "last_doc": "2026-01-09",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=e5ccd18b192b4b8681ad799bb890ba08",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=f9200e5e3aa2404699bef1b5ceffc830",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0302破47号",
   "year": "2025",
   "published": "2025-12-29",
   "respondent": "徐州达坤餐饮管理有限公司",
   "entity": "limited",
   "court": "徐州市鼓楼区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 1,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=16142d1ebecf492bbe1b16e3bb1949e3",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0402破56号",
   "year": "2025",
   "published": "2025-12-29",
   "respondent": "嘉兴麒珑餐饮管理有限公司",
   "entity": "limited",
   "court": "嘉兴市南湖区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 1,
   "docs": 2,
   "first_doc": "2026-01-09",
   "last_doc": "2026-07-23",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=16f1766e00ab472c8d132a2e526332bc",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=df3df498f782466fa504f67c07c61fe4",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）京01破494号",
   "year": "2025",
   "published": "2025-11-04",
   "respondent": "禾侪餐饮管理(北京)有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 11,
   "docs": 2,
   "first_doc": "2026-11-10",
   "last_doc": "2026-11-27",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=69add6d50c9d490289b40025fc29234b",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=f128912973184825a7e61ec8097a66cd",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）粤19破158号",
   "year": "2025",
   "published": "2025-11-04",
   "respondent": "东莞市兰亭序古风餐饮服务有限公司",
   "entity": "limited",
   "court": "广东省东莞市中级人民法院",
   "level": "中级法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "rejected",
   "stage_label": "破产申请被驳回",
   "list_page": 11,
   "docs": 5,
   "first_doc": "2025-11-11",
   "last_doc": "2026-01-19",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "rejected": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=A3A79A833083B8D41371033D240D07BC",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=32A7E4E1CCB657C13300A459429C5899",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破1079号",
   "year": "2025",
   "published": "2025-11-03",
   "respondent": "上海丰肴餐饮企业管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 11,
   "docs": 2,
   "first_doc": "2026-03-12",
   "last_doc": "2026-04-02",
   "close_doc_date": "2026-04-02",
   "months_to_close": 5,
   "flags": {
    "closed": true,
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2e875f3353cc4c26a374f72c96098745",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=ee7f39ca505f4316bb022ba160d1cecf",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=3008252445ae493eaa57bd3d71955676"
   },
   "list_error": null
  },
  {
   "no": "（2025）豫0183破9号",
   "year": "2025",
   "published": "2025-11-03",
   "respondent": "河南省香乐居餐饮服务有限公司",
   "entity": "limited",
   "court": "新密市人民法院",
   "level": "基层法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_org",
    "label": "债权人 · 企业或机构",
    "creditor": true
   },
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 11,
   "docs": 20,
   "first_doc": "2025-11-04",
   "last_doc": "2026-11-03",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "distribution": true,
    "auction": true,
    "employee_claims": true,
    "claims": true,
    "takeover": true,
    "labor": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=a2ebbeb7e2924cce862b17c1f43a92f8",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=2f9512df8b524041a0cb06e1c5975182",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0702破72号",
   "year": "2025",
   "published": "2025-11-03",
   "respondent": "探寻（金华）餐饮管理有限公司",
   "entity": "limited",
   "court": "金华市婺城区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 11,
   "docs": 1,
   "first_doc": "2026-02-27",
   "last_doc": "2026-02-27",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1b92366de375437db98bc5a69dde64b1",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=16197690580508672",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0110破108号",
   "year": "2025",
   "published": "2025-11-03",
   "respondent": "杭州川牛婆餐饮服务有限公司",
   "entity": "limited",
   "court": "杭州市余杭区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 11,
   "docs": 3,
   "first_doc": "2025-11-05",
   "last_doc": "2026-05-29",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "employee_claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2748d04075ee41b28938832df5a90e0f",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=15904659154767872",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）粤0606破94号",
   "year": "2025",
   "published": "2025-10-31",
   "respondent": "佛山市游德里餐饮服务有限公司",
   "entity": "limited",
   "court": "佛山市顺德区人民法院",
   "level": "基层法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 11,
   "docs": 4,
   "first_doc": "2025-11-03",
   "last_doc": "2026-03-20",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=B1F0EEDC066B71C41CB474238B4B3BAC",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=168579887F080B5C5A8095FE36C0EE7C",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏1291破31号",
   "year": "2025",
   "published": "2025-10-31",
   "respondent": "泰州市同城餐饮有限公司",
   "entity": "limited",
   "court": "泰州医药高新技术产业开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 11,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=229f6bab63b74630a0c5e2e688b29465",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）新01破203号",
   "year": "2025",
   "published": "2025-10-30",
   "respondent": "新疆巴鑫餐饮管理有限公司",
   "entity": "limited",
   "court": "新疆维吾尔自治区乌鲁木齐市中级人民法院",
   "level": "中级法院",
   "province": "新疆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_sole_proprietor",
    "label": "债权人 · 个体工商户",
    "creditor": true
   },
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 11,
   "docs": 9,
   "first_doc": "2025-11-03",
   "last_doc": "2025-12-19",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4ec74c9adeb84b5888c3e2347242bc9c",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=826d47737dfb4c9d9f89a5e37e69268d",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0191破32号",
   "year": "2025",
   "published": "2025-09-15",
   "respondent": "南京亚悦餐饮管理有限公司",
   "entity": "limited",
   "court": "江宁经济技术开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 21,
   "docs": 2,
   "first_doc": "2025-11-14",
   "last_doc": "2025-11-14",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=344C13D832B1C1443D7EF03B6C3C4230",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=BF2CC366594D248B88C0ECEC87C5FDF9",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）豫0311破20号",
   "year": "2025",
   "published": "2025-09-12",
   "respondent": "洛阳云上牧场餐饮管理有限公司",
   "entity": "limited",
   "court": "洛阳市洛龙区人民法院",
   "level": "基层法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 21,
   "docs": 12,
   "first_doc": "2025-10-05",
   "last_doc": "2025-12-22",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=eb56a9491c7f4c2ea732801c2bb5b0f6",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0e8977d346c545e1acd6fbee0869e9a8",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）京01破440号",
   "year": "2025",
   "published": "2025-09-09",
   "respondent": "北京珈坤餐饮有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 21,
   "docs": 5,
   "first_doc": "2025-09-11",
   "last_doc": "2026-05-27",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8DAAF463BBEF80069B9343996091191C",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C6FE9A17B7963E801C9895509E7A3245",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0102破54号",
   "year": "2025",
   "published": "2025-09-09",
   "respondent": "南京寸草心餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市玄武区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "debtor_side",
    "label": "债务人一方（清算组或管理人）",
    "creditor": false
   },
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 21,
   "docs": 4,
   "first_doc": "2025-09-10",
   "last_doc": "2025-12-18",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9A32E7DDEDF7420157B712C667EA35D7",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=87415CBC7938769A5002DBD711303F5A",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0205破20号",
   "year": "2025",
   "published": "2025-09-08",
   "respondent": "宁波绪喜寿餐饮管理有限公司",
   "entity": "limited",
   "court": "宁波市江北区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 21,
   "docs": 3,
   "first_doc": "2025-10-13",
   "last_doc": "2026-11-24",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=59edf0ad22a74ee88ab7e8a2dffe0021",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=58b28b83b2394846b4d9986edbf2ffb1",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）皖07破3号",
   "year": "2025",
   "published": "2025-09-08",
   "respondent": "铜陵强盛餐饮管理有限公司",
   "entity": "limited",
   "court": "安徽省铜陵市中级人民法院",
   "level": "中级法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 21,
   "docs": 1,
   "first_doc": "2025-09-10",
   "last_doc": "2025-09-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=186D083931C8B764861B13B8D03354D1",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C624E94A0F5BB776581E4988CFA84C7E",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）湘0103破14号",
   "year": "2025",
   "published": "2025-09-08",
   "respondent": "湖南德弘祥餐饮集团有限公司",
   "entity": "limited",
   "court": "长沙市天心区人民法院",
   "level": "基层法院",
   "province": "湖南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 21,
   "docs": 2,
   "first_doc": "2026-03-09",
   "last_doc": "2026-11-08",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=293651420c6744328bd23c830e8a1130",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=17242350199369728",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）粤0803破2号",
   "year": "2025",
   "published": "2025-09-05",
   "respondent": "湛江市八宝芸餐饮有限公司",
   "entity": "limited",
   "court": "湛江市霞山区人民法院",
   "level": "基层法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 21,
   "docs": 2,
   "first_doc": "2025-09-18",
   "last_doc": "2025-11-28",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C821847147D52676617BD86B510FBD66",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E7C2A1C4DA39960BAB92420E691DFC82",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）粤1971破120号",
   "year": "2025",
   "published": "2025-09-05",
   "respondent": "东莞市魔幻娱乐餐饮有限公司",
   "entity": "limited",
   "court": "东莞市第一人民法院",
   "level": "基层法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "settlement_closed",
   "stage_label": "和解程序，已见终结文书",
   "list_page": 21,
   "docs": 14,
   "first_doc": "2025-09-19",
   "last_doc": "2026-03-12",
   "close_doc_date": "2026-03-06",
   "months_to_close": 6,
   "flags": {
    "closed": true,
    "settlement": true,
    "accepted": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=DEB4F4543774934FDDAD2BC554BF7074",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=E784F15C11B48B9DF7B166115F0BA198",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=b5468bf3e34a4a8ea14556eb2ada8bda"
   },
   "list_error": null
  },
  {
   "no": "（2025）黔0303破4号",
   "year": "2025",
   "published": "2025-09-05",
   "respondent": "遵义致味餐饮管理有限公司",
   "entity": "limited",
   "court": "遵义市汇川区人民法院",
   "level": "基层法院",
   "province": "贵州",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 21,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=55464e010feb4233bb1c00e76945f2e8",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "(2020)渝05破120号",
   "year": "2020",
   "published": "2025-08-04",
   "respondent": "重庆孝恩餐饮文化有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 31,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=34089112531247722025111431145046",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破727号",
   "year": "2025",
   "published": "2025-08-04",
   "respondent": "上海梵花似菁餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 31,
   "docs": 1,
   "first_doc": "2025-08-05",
   "last_doc": "2025-08-05",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=65290A3F686A44A7AF4EE701AAE524D0",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=450CC9C40D98818FE0BDEB05B91AEE3A",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "(2019)渝0103破6号",
   "year": "2019",
   "published": "2025-08-04",
   "respondent": "重庆贝克街餐饮管理有限公司",
   "entity": "limited",
   "court": "重庆市渝中区人民法院",
   "level": "基层法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 31,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=66652511403742499523961447137907",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破713号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "上海悦恩餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 31,
   "docs": 1,
   "first_doc": "2026-05-22",
   "last_doc": "2026-05-22",
   "close_doc_date": "2026-05-22",
   "months_to_close": 9.7,
   "flags": {
    "closed": true,
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8c0a501320e74231a779fc0cf0da752f",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8420bce4a82d4fe4bea04d4b969c8845",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8420bce4a82d4fe4bea04d4b969c8845"
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0205破92号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "无锡今日牧场零叁餐饮管理有限公司",
   "entity": "limited",
   "court": "无锡市锡山区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 31,
   "docs": 3,
   "first_doc": "2025-08-20",
   "last_doc": "2025-12-11",
   "close_doc_date": "2025-12-11",
   "months_to_close": 4.3,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=17076F2531AAA9A51894A6AF707955BC",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FD841E4A6DF159162652457FD3D3B150",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4053A83C432287EC21544AB2617DF908"
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0105破32号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "杭州溪聚餐饮管理有限公司",
   "entity": "limited",
   "court": "杭州市拱墅区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 31,
   "docs": 3,
   "first_doc": "2025-08-15",
   "last_doc": "2026-03-18",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=0935d16d9ebb4ce1800ca64eaea48c51",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=14974085828308992",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0781破26号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "浙江金华市醉岚溪餐饮管理有限公司",
   "entity": "limited",
   "court": "兰溪市人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 31,
   "docs": 2,
   "first_doc": "2025-08-22",
   "last_doc": "2026-07-08",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=e97fa9399f814b94bd070ffccae9fe97",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=14850738178355200",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破722号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "八溢栈（上海）餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 31,
   "docs": 4,
   "first_doc": "2026-04-02",
   "last_doc": "2026-09-22",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=7445f9d6c6d747478770e61ee4ba156b",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=3f266cf2d4cd47578b5b6c19d726f4ae",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0782破103号",
   "year": "2025",
   "published": "2025-08-01",
   "respondent": "义乌海缘餐饮管理有限公司",
   "entity": "limited",
   "court": "义乌市人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 31,
   "docs": 3,
   "first_doc": "2025-08-01",
   "last_doc": "2026-05-18",
   "close_doc_date": "2026-05-18",
   "months_to_close": 9.6,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=f4de2c220fe74e7d811dd718206ef9ee",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=fcdabd27a6974496a3cb89f0e25d836e",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=ef39bfe4fa6d49fc807cd0f589bdbc7d"
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破48号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "山东现食主义餐饮管理有限公司",
   "entity": "limited",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-01",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3F5196DED8C38F3EC22F0947494D7803",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=BA5CD8C7452065C8E1C6F95916AABE7A",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破69号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "北京蓝伯餐饮管理股份有限公司",
   "entity": "joint_stock",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-01",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C13838E7F3E0AC11A86F40F123A459AD",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=FDD674730A908EF033969AFFAAF7B803",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破77号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "拉萨蓝海钟鼎楼餐饮有限公司",
   "entity": "limited",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-01",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=129FB255B375DD6B578DE0387DCE3349",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=8BBCCB9608E187717BACB49AFA52F6A4",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破70号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "北京蓝颐餐饮管理有限公司",
   "entity": "limited",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-01",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8E50C9C48E2CB65F43EA39C9C9B8589B",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=E44C1E2230011F5FBD67BB13F43B5D10",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破43号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "东营味美思餐饮有限公司",
   "entity": "limited",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-02",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=CA6669C46A191B72ECC5188AEAC76106",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=DE996DC8FEF328D0D138C6FE17B0FC9C",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鲁0502破76号",
   "year": "2025",
   "published": "2025-06-27",
   "respondent": "大连蓝海钟鼎楼餐饮有限公司",
   "entity": "limited",
   "court": "东营市东营区人民法院",
   "level": "基层法院",
   "province": "山东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 41,
   "docs": 6,
   "first_doc": "2025-07-01",
   "last_doc": "2026-11-10",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=A86ACA4AE40D050E221CACEE482D94E8",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=140B9C6155A8119EBDAF5F632CD45BF0",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破436号",
   "year": "2025",
   "published": "2025-06-26",
   "respondent": "上海汤泉餐饮有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 41,
   "docs": 2,
   "first_doc": "2025-06-26",
   "last_doc": "2025-07-22",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=18ED0635FFCE4AEC70D8AA0141CCCEFB",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=7365E6C2E5273B24D6D086C5A5DBD44E",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）赣0323破2号",
   "year": "2025",
   "published": "2025-06-26",
   "respondent": "萍乡仙凤三宝水乐园旅游管理有限公司, 萍乡市凤栖餐饮管理有限...",
   "entity": "multi",
   "court": "芦溪县人民法院",
   "level": "基层法院",
   "province": "江西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "plan_approved",
   "stage_label": "重整计划获批准",
   "list_page": 41,
   "docs": 1,
   "first_doc": "2025-10-29",
   "last_doc": "2025-10-29",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "plan_approved": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=F61E85094D279919CD7C629A2DC04B4E",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=CC7D8F5AD198CCA8EEB781F4FEF10627",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破353号",
   "year": "2025",
   "published": "2025-06-26",
   "respondent": "上海卓凯餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 41,
   "docs": 1,
   "first_doc": "2025-06-26",
   "last_doc": "2025-06-26",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=7864B38D81EC050411DE24C5FB661F30",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4B618376D961D60AAACFC4240A20C8A7",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙01破95号",
   "year": "2025",
   "published": "2025-06-26",
   "respondent": "杭州赛玟七餐饮管理有限公司",
   "entity": "limited",
   "court": "浙江省杭州市中级人民法院",
   "level": "中级法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 41,
   "docs": 2,
   "first_doc": "2025-07-04",
   "last_doc": "2025-10-15",
   "close_doc_date": "2025-10-15",
   "months_to_close": 3.6,
   "flags": {
    "closed": true,
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9f2931f6d15a439c940760d0e006dce6",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=14488673227370496",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=15654615977664512"
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破460号",
   "year": "2025",
   "published": "2025-05-20",
   "respondent": "上海明育餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 51,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=60ad214a021d46bb867b857661e3166b",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0105破14号",
   "year": "2025",
   "published": "2025-05-20",
   "respondent": "南京瑞宝恒餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市建邺区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 51,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=192E7E64E47B16A2F1D01DCB97D6DC48",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪0115破74号",
   "year": "2025",
   "published": "2025-05-19",
   "respondent": "上海伊秀餐饮管理股份有限公司",
   "entity": "joint_stock",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 51,
   "docs": 1,
   "first_doc": "2025-06-05",
   "last_doc": "2025-06-05",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8F0592DA88F7B4B09A451A5945735A07",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=591C5CBFA96929E5FDAE35A0F5ACC496",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0507破38号",
   "year": "2025",
   "published": "2025-05-19",
   "respondent": "苏州江南印象餐饮管理有限公司",
   "entity": "limited",
   "court": "苏州市相城区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 51,
   "docs": 17,
   "first_doc": "2025-07-04",
   "last_doc": "2026-02-25",
   "close_doc_date": "2025-08-20",
   "months_to_close": 3,
   "flags": {
    "closed": true,
    "declared": true,
    "distribution": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=B34C76CEAB3FA2442BB59672BE147672",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=7772B6B2B09BE889723017E9E9EAB3F0",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=F4F195F611ED74EBAF36098445B41B1F"
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0826破9号",
   "year": "2025",
   "published": "2025-05-19",
   "respondent": "淮安鹊桥汇餐饮管理有限公司",
   "entity": "limited",
   "court": "涟水县人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 51,
   "docs": 5,
   "first_doc": "2025-05-20",
   "last_doc": "2025-08-05",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=EF67DA666FDD077C075285F4079801CD",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=B1EABB9A3F0376D5F6F6990F8C35454E",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0115破15号",
   "year": "2025",
   "published": "2025-05-19",
   "respondent": "南京独白餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市江宁区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 51,
   "docs": 1,
   "first_doc": "2025-05-29",
   "last_doc": "2025-05-29",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=A32B0EA4D7A3BE74F8BB278A79D32B28",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C729DC5008A34650D159CB876249B651",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破452号",
   "year": "2025",
   "published": "2025-05-19",
   "respondent": "上海锦帅餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 51,
   "docs": 2,
   "first_doc": "2025-05-28",
   "last_doc": "2025-06-12",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1930F76FB8A799B35CD931BB13D50CB5",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=05BF6FFCD0382FA8DBD47E994BF34EE7",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2020）桂11破8号",
   "year": "2020",
   "published": "2025-05-16",
   "respondent": "广西贺州市祥源餐饮管理有限公司",
   "entity": "limited",
   "court": "广西壮族自治区贺州市中级人民法院",
   "level": "中级法院",
   "province": "广西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 51,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=49D3BC7F7D8EAEE963F167EEB1F87AD6",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）渝05破126号",
   "year": "2025",
   "published": "2025-04-07",
   "respondent": "重庆新膳源餐饮管理有限责任公司",
   "entity": "other_company",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 61,
   "docs": 5,
   "first_doc": "2025-04-10",
   "last_doc": "2025-06-30",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "auction": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=27C5EA8D406A80F664903C7896724164",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=60D941A65346C385FE27205CF6DD40C3",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0722破14号",
   "year": "2025",
   "published": "2025-04-07",
   "respondent": "东海县七园餐饮文化管理有限公司",
   "entity": "limited",
   "court": "东海县人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 61,
   "docs": 6,
   "first_doc": "2025-04-23",
   "last_doc": "2025-05-28",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=6BF19AC1718D1872ABC955D7A14305A8",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=9AAF7EC8A35F03EE76503D5E549CF47F",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "(2025)渝05破126号",
   "year": "2025",
   "published": "2025-04-07",
   "respondent": "重庆新膳源餐饮管理有限责任公司",
   "entity": "other_company",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 61,
   "docs": 4,
   "first_doc": "2026-08-04",
   "last_doc": "2026-08-10",
   "close_doc_date": "2026-08-10",
   "months_to_close": 16.1,
   "flags": {
    "closed": true,
    "declared": true,
    "distribution": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=14961032584448181646582313916900",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=dd160580668f4cc2b6bb6c48f9a82bb0",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=aab7bc57a27f46b4bea6f9e09a7fb16e"
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0502破21号",
   "year": "2025",
   "published": "2025-04-03",
   "respondent": "湖州虎口餐饮有限公司",
   "entity": "limited",
   "court": "湖州市吴兴区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 61,
   "docs": 1,
   "first_doc": "2025-05-29",
   "last_doc": "2025-05-29",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=981736774dda4e969aca8fabc308a755",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=14079623825321984",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）京01破175号",
   "year": "2025",
   "published": "2025-04-03",
   "respondent": "北京华餐餐饮管理有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_org",
    "label": "债权人 · 企业或机构",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 61,
   "docs": 6,
   "first_doc": "2025-04-14",
   "last_doc": "2026-05-27",
   "close_doc_date": "2026-05-27",
   "months_to_close": 13.8,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=E9FF1A4872086CBB2744D4EAA709FBC8",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=AFF8D70CB6C17D29AB82C1F742AE4DF3",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=655c07fd92374a54974108978071afbd"
   },
   "list_error": null
  },
  {
   "no": "（2025）京01破179号",
   "year": "2025",
   "published": "2025-04-03",
   "respondent": "北京福味聚轩餐饮管理有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 61,
   "docs": 5,
   "first_doc": "2025-04-14",
   "last_doc": "2026-01-15",
   "close_doc_date": "2026-01-15",
   "months_to_close": 9.4,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=A941BEC82B6655D744F8A6F8987E4C9F",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=1079F2750564442962548E92F77B006F",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=163c4d37a5de41088bba969ed550d10f"
   },
   "list_error": null
  },
  {
   "no": "（2025）川0105破3号",
   "year": "2025",
   "published": "2025-04-02",
   "respondent": "成都市兰锦餐饮管理有限公司",
   "entity": "limited",
   "court": "成都市青羊区人民法院",
   "level": "基层法院",
   "province": "四川",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 61,
   "docs": 4,
   "first_doc": "2025-04-29",
   "last_doc": "2025-05-13",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8ad5bba07acd45c79e6df915e7a54783",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=5cf131b8fdfa416e9d1455b789663df0",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0102破2号",
   "year": "2025",
   "published": "2025-04-02",
   "respondent": "南京食艺七巧餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市玄武区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 61,
   "docs": 2,
   "first_doc": "2025-04-08",
   "last_doc": "2025-05-08",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=BEE87D845783261755CF0CC500A98E1A",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=3BF756C6DEBBA3C9D3D4183B0604A84D",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）浙0483破10号",
   "year": "2025",
   "published": "2025-04-02",
   "respondent": "嘉兴甜园蜜语餐饮管理有限公司",
   "entity": "limited",
   "court": "桐乡市人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 61,
   "docs": 1,
   "first_doc": "2025-04-22",
   "last_doc": "2025-04-22",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=49c63928de2d4793a708da966bb8c6db",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=13671119849254912",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）皖01破68号",
   "year": "2025",
   "published": "2025-04-02",
   "respondent": "安徽红半天餐饮管理有限公司",
   "entity": "limited",
   "court": "安徽省合肥市中级人民法院",
   "level": "中级法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 61,
   "docs": 3,
   "first_doc": "2025-04-03",
   "last_doc": "2025-06-24",
   "close_doc_date": "2025-06-24",
   "months_to_close": 2.7,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9A90846879EB8D2C2C9F26316F0455BD",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=713959D8F1EAD2F27EBCFD38D96EE200",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=A2EA48621367C4F7D1D77360D5F94B46"
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0591破36号",
   "year": "2025",
   "published": "2025-02-12",
   "respondent": "刘家大院（苏州）餐饮管理有限公司",
   "entity": "limited",
   "court": "苏州工业园区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 71,
   "docs": 17,
   "first_doc": "2025-02-26",
   "last_doc": "2025-09-11",
   "close_doc_date": "2025-09-10",
   "months_to_close": 6.9,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9A1E129F64B1A21195C08C7593DEC6E3",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B650CCED294CC49A5F8E580A2E6DA9AF",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=EFFC651400D284299E76210D692954FD"
   },
   "list_error": null
  },
  {
   "no": "（2025）沪0115破16号",
   "year": "2025",
   "published": "2025-02-11",
   "respondent": "上海靖东餐饮有限公司",
   "entity": "limited",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 71,
   "docs": 4,
   "first_doc": "2025-02-11",
   "last_doc": "2025-05-09",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=968241BCECC9803182A735DC50BF8F36",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=5A856110C3DF714CA814F905DD44BC9E",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）鄂1224破9号",
   "year": "2025",
   "published": "2025-02-11",
   "respondent": "湖北盘古鲜生餐饮有限公司",
   "entity": "limited",
   "court": "通山县人民法院",
   "level": "基层法院",
   "province": "湖北",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 71,
   "docs": 4,
   "first_doc": "2025-02-18",
   "last_doc": "2025-03-26",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2532E6B88F0A33258E4C57E1CEAC7609",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1CD60E3126290906D2A78BD656B1C5BE",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）沪0115破14号",
   "year": "2025",
   "published": "2025-02-10",
   "respondent": "上海久佳餐饮有限公司",
   "entity": "limited",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 71,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=d3eb8ea52b2447d6bfd97f9d735aff91",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）苏0991破3号",
   "year": "2025",
   "published": "2025-02-08",
   "respondent": "盐城市水韵阁餐饮有限公司",
   "entity": "limited",
   "court": "盐城经济技术开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 71,
   "docs": 6,
   "first_doc": "2025-02-11",
   "last_doc": "2025-05-09",
   "close_doc_date": "2025-05-08",
   "months_to_close": 3,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=0E31B7D6BEA9C8F42E6C38BFDDEE1E46",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=65C75AB6E22AD3FF46D7DD75410DCA84",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=AFD19BD7880C9488DC77A95D06F56A6F"
   },
   "list_error": null
  },
  {
   "no": "（2025）皖0802破8号",
   "year": "2025",
   "published": "2025-02-08",
   "respondent": "安庆昼尽餐饮管理有限公司",
   "entity": "limited",
   "court": "安庆市迎江区人民法院",
   "level": "基层法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 71,
   "docs": 3,
   "first_doc": "2025-02-21",
   "last_doc": "2025-04-17",
   "close_doc_date": "2025-04-17",
   "months_to_close": 2.3,
   "flags": {
    "closed": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=238CBB291BDBDD6C4BE3433E28AD1075",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0426A3FFCFF3BD2C61600B65655D627D",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=2735A32D2B402158CBC071A337E6DA1A"
   },
   "list_error": null
  },
  {
   "no": "（2025）沪03破89号",
   "year": "2025",
   "published": "2025-02-05",
   "respondent": "上海宏途餐饮有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 71,
   "docs": 2,
   "first_doc": "2025-02-17",
   "last_doc": "2025-08-26",
   "close_doc_date": "2025-08-26",
   "months_to_close": 6.7,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=0401A5C3A45253E8206A9E9530EB989E",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=A27AC83865CCC4771279FF9D16367750",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=BEA551302B464DAF82314027E6CE05CB"
   },
   "list_error": null
  },
  {
   "no": "（2025）粤01破50号",
   "year": "2025",
   "published": "2025-01-02",
   "respondent": "广州法麦餐饮管理有限公司",
   "entity": "limited",
   "court": "广东省广州市中级人民法院",
   "level": "中级法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 81,
   "docs": 3,
   "first_doc": "2025-02-25",
   "last_doc": "2025-03-26",
   "close_doc_date": "2025-03-26",
   "months_to_close": 2.8,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=E4A32FFFD99A4908C5D1E0018B081968",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=5B03AF6E48E48934995CC47DDEBC5C5E",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=80A850910C4585BC47C8968B5FC36DEB"
   },
   "list_error": null
  },
  {
   "no": "（2024）浙0212破106号",
   "year": "2024",
   "published": "2024-12-31",
   "respondent": "宁波九森港餐饮管理有限公司",
   "entity": "limited",
   "court": "宁波市鄞州区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 81,
   "docs": 1,
   "first_doc": "2025-10-28",
   "last_doc": "2025-10-28",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9354b4eafbd84ec8813a61aef1f7253b",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4cc0cae1e1ad44f0944dfe9509d66572",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）豫1622破6号",
   "year": "2024",
   "published": "2024-12-28",
   "respondent": "河南省鸿升餐饮有限公司",
   "entity": "limited",
   "court": "西华县人民法院",
   "level": "基层法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 81,
   "docs": 6,
   "first_doc": "2024-11-11",
   "last_doc": "2024-12-26",
   "close_doc_date": "2024-12-26",
   "months_to_close": 1.5,
   "flags": {
    "closed": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8C1E44FF314F463FAA08D502F45F1802",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=FA463673FEF866D6350A55907775391F",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=216AAC90DAB57619CBB1F70EFE54D27E"
   },
   "list_error": null
  },
  {
   "no": "（2024）渝05破369号",
   "year": "2024",
   "published": "2024-12-24",
   "respondent": "重庆蔡玟慧餐饮管理有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 81,
   "docs": 3,
   "first_doc": "2024-12-25",
   "last_doc": "2025-08-18",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=0CEFE66AA651A88B1AE53D57FDC155D5",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=9BFAC220E3C87C6139F6653CB348E084",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "(2024)渝05破369号",
   "year": "2024",
   "published": "2024-12-24",
   "respondent": "重庆蔡玟慧餐饮管理有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 81,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=34946766103742481349876333462813",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）渝05破368号",
   "year": "2024",
   "published": "2024-12-24",
   "respondent": "重庆千悦餐饮服务有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "debtor_side",
    "label": "债务人一方（清算组或管理人）",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 81,
   "docs": 6,
   "first_doc": "2024-12-31",
   "last_doc": "2026-02-11",
   "close_doc_date": "2025-04-22",
   "months_to_close": 3.9,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4296A370D4A2F6057D22052B32049155",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=339A71514CD204C81BF2A88303B68D6B",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4F4452F2AD93AFB4304C72AF5CCABC81"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破1128号",
   "year": "2024",
   "published": "2024-12-23",
   "respondent": "上海川跃餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 81,
   "docs": 1,
   "first_doc": "2024-12-23",
   "last_doc": "2024-12-23",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3761940713FF2E860E3E0D698811C2AF",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=DAC7A95FA9C10BE6101399FEF56E55DA",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2025）粤03破22号",
   "year": "2025",
   "published": "2024-12-23",
   "respondent": "深圳市美歌匣子餐饮管理有限公司",
   "entity": "limited",
   "court": "广东省深圳市中级人民法院",
   "level": "中级法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 81,
   "docs": 4,
   "first_doc": "2025-01-16",
   "last_doc": "2025-07-01",
   "close_doc_date": "2025-07-01",
   "months_to_close": 6.3,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=B514CD06484BF80CEC16FBD4D7E14E36",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=a46052cbf64c46f88100f6994a073a75",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=b25a410f5d9f440784dc1aeb0a4f0d6b"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破1094号",
   "year": "2024",
   "published": "2024-12-20",
   "respondent": "上海裕百乘餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 81,
   "docs": 2,
   "first_doc": "2024-12-20",
   "last_doc": "2025-03-07",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=DD519E0521F0A6A4C518E78C2A4EE884",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=93CFA59120031D370B851680F6EA48B0",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）浙01破106号",
   "year": "2023",
   "published": "2024-12-19",
   "respondent": "杭州渊古餐饮管理有限公司",
   "entity": "limited",
   "court": "浙江省杭州市中级人民法院",
   "level": "中级法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 81,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=130120231112000107",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破994号",
   "year": "2024",
   "published": "2024-11-05",
   "respondent": "上海攀木藤餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 91,
   "docs": 7,
   "first_doc": "2024-11-12",
   "last_doc": "2025-06-20",
   "close_doc_date": "2025-05-09",
   "months_to_close": 6.1,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=5B86FF02A802417C748F90A4781AD65E",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=823B0CC243D522A73A8170715A033159",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3042DD5BB8207EDABCCEE853208C670C"
   },
   "list_error": null
  },
  {
   "no": "（2024）浙0483破11号",
   "year": "2024",
   "published": "2024-11-05",
   "respondent": "桐乡市菲林餐饮管理有限公司",
   "entity": "limited",
   "court": "桐乡市人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 91,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=134620241112000011",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）陕01破66号",
   "year": "2024",
   "published": "2024-11-05",
   "respondent": "西安桥底辣蟹餐饮有限公司",
   "entity": "limited",
   "court": "陕西省西安市中级人民法院",
   "level": "中级法院",
   "province": "陕西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 91,
   "docs": 4,
   "first_doc": "2024-11-07",
   "last_doc": "2025-03-18",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true,
    "distribution": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8D076688CCA0BD3697B4989A1C4401C2",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4B0CDF9960C1777F0C393C11C63C5A1A",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）黔2301破20号",
   "year": "2024",
   "published": "2024-11-05",
   "respondent": "贵州臻好餐饮管理有限公司",
   "entity": "limited",
   "court": "兴义市人民法院",
   "level": "基层法院",
   "province": "贵州",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 91,
   "docs": 4,
   "first_doc": "2025-03-14",
   "last_doc": "2025-04-24",
   "close_doc_date": "2025-04-24",
   "months_to_close": 5.6,
   "flags": {
    "closed": true,
    "declared": true,
    "employee_claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=329320241112000109",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=2e15e513f52e4751b68c5feb38f16b9e",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=06133B0A82695D8B2BAA324EA530A65D"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪0115破184号",
   "year": "2024",
   "published": "2024-11-05",
   "respondent": "上海湘湘香餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 91,
   "docs": 2,
   "first_doc": "2024-11-18",
   "last_doc": "2025-06-30",
   "close_doc_date": "2025-06-30",
   "months_to_close": 7.8,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1CACB6C42583C5025D582EBB229FC806",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B445C34F2B961E1DED160A747CA5F8DE",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=7B2C9642D1C416C591A33861D40C77BD"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破984号",
   "year": "2024",
   "published": "2024-11-04",
   "respondent": "大八海餐饮（上海）有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 91,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=b074664a143344738b161b594ed8fd8b",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破948号",
   "year": "2024",
   "published": "2024-11-04",
   "respondent": "上海璟苑餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 91,
   "docs": 5,
   "first_doc": "2024-11-11",
   "last_doc": "2025-01-24",
   "close_doc_date": "2025-01-23",
   "months_to_close": 2.6,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C25229FBBC9247CE57F8AA742D350090",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=D66E54F97EB8B6BF5626F460ED624E34",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=55FBB7CB3D652CD342298F52DCBA1F07"
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0213破117号",
   "year": "2024",
   "published": "2024-11-04",
   "respondent": "无锡市北塘怡乡春竹餐饮有限公司",
   "entity": "limited",
   "court": "无锡市梁溪区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 91,
   "docs": 2,
   "first_doc": "2024-11-11",
   "last_doc": "2025-01-06",
   "close_doc_date": "2025-01-06",
   "months_to_close": 2.1,
   "flags": {
    "closed": true,
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=089E4A58C9683BC11AF5ACF147E52759",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=177030323525CD059FE3ADA2AEF8699A",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=505AC82F55752B662A4CD66172CAB8A0"
   },
   "list_error": null
  },
  {
   "no": "（2024）桂05破10号",
   "year": "2024",
   "published": "2024-09-19",
   "respondent": "广西大金鲨渔港餐饮管理有限公司",
   "entity": "limited",
   "court": "广西壮族自治区北海市中级人民法院",
   "level": "中级法院",
   "province": "广西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 101,
   "docs": 14,
   "first_doc": "2024-09-27",
   "last_doc": "2026-06-28",
   "close_doc_date": "2026-04-24",
   "months_to_close": 19.2,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true,
    "takeover": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=48A1057C519CCF1D3FE8EB7AE7A584D0",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1E838F37CD3761B68449B2DC5941505E",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8e44e5d6b3084e5bae0d686b88a82299"
   },
   "list_error": null
  },
  {
   "no": "（2024）桂05破8号",
   "year": "2024",
   "published": "2024-09-19",
   "respondent": "北海九福东盟自贸城餐饮管理有限公司",
   "entity": "limited",
   "court": "广西壮族自治区北海市中级人民法院",
   "level": "中级法院",
   "province": "广西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 101,
   "docs": 2,
   "first_doc": "2024-10-12",
   "last_doc": "2025-09-30",
   "close_doc_date": "2025-09-30",
   "months_to_close": 12.4,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=916DDB37EB52DBC04A099A504460F6D6",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=47C69AC1FD65EBBD244A605B62ABFEF9",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=042cd0253bcd49508b8bbd76d08bbc22"
   },
   "list_error": null
  },
  {
   "no": "（2024）桂05破7号",
   "year": "2024",
   "published": "2024-09-19",
   "respondent": "北海市守恩餐饮管理有限公司",
   "entity": "limited",
   "court": "广西壮族自治区北海市中级人民法院",
   "level": "中级法院",
   "province": "广西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 101,
   "docs": 3,
   "first_doc": "2024-09-29",
   "last_doc": "2026-02-28",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C5852C0241AE398FBE460B58E8F0F1B0",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E9C757601B09FEBF0D266D6008512C6F",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）桂0321破1号",
   "year": "2024",
   "published": "2024-09-18",
   "respondent": "桂林金怡轩餐饮管理有限公司",
   "entity": "limited",
   "court": "阳朔县人民法院",
   "level": "基层法院",
   "province": "广西",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 101,
   "docs": 6,
   "first_doc": "2024-09-19",
   "last_doc": "2026-03-09",
   "close_doc_date": "2026-03-09",
   "months_to_close": 17.7,
   "flags": {
    "closed": true,
    "declared": true,
    "employee_claims": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=98C20268801EABBC2429B929F1BBDDD0",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=00B8D66126D6F8EA54C3EFC40F08155C",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=58d36e64b95a4de9b344f3878899b672"
   },
   "list_error": null
  },
  {
   "no": "（2024）鄂0106破21号",
   "year": "2024",
   "published": "2024-09-18",
   "respondent": "武汉弗瑞登餐饮管理有限公司",
   "entity": "limited",
   "court": "武汉市武昌区人民法院",
   "level": "基层法院",
   "province": "湖北",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 101,
   "docs": 6,
   "first_doc": "2024-12-11",
   "last_doc": "2025-08-01",
   "close_doc_date": "2025-03-22",
   "months_to_close": 6.1,
   "flags": {
    "closed": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C50EE5F4E82D0764F132B46FF6494114",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=F912E55178E35548420FE3AE0C9B6C2D",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=E42A6CB4B9A852EEA7F98C406ECF52E2"
   },
   "list_error": null
  },
  {
   "no": "（2024）湘0408破3号",
   "year": "2024",
   "published": "2024-09-14",
   "respondent": "衡阳不夜城餐饮管理有限公司",
   "entity": "limited",
   "court": "衡阳市蒸湘区人民法院",
   "level": "基层法院",
   "province": "湖南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 101,
   "docs": 3,
   "first_doc": "2024-11-07",
   "last_doc": "2024-11-25",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4C718115F2EA9071AFB9D1A28944370F",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0CAD1A33EB338C2CA0B36875C54875EE",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）黔04破17号",
   "year": "2024",
   "published": "2024-09-13",
   "respondent": "安顺市怡合园餐饮文化有限公司",
   "entity": "limited",
   "court": "贵州省安顺市中级人民法院",
   "level": "中级法院",
   "province": "贵州",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 101,
   "docs": 5,
   "first_doc": "2024-09-24",
   "last_doc": "2025-02-21",
   "close_doc_date": "2025-02-21",
   "months_to_close": 5.3,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=331020241112000245",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1150ace1da7643da811a3902b106512d",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=69803211E5231B36AC9C32CD4E03B49F"
   },
   "list_error": null
  },
  {
   "no": "（2024）黔0111破11号",
   "year": "2024",
   "published": "2024-09-13",
   "respondent": "贵州江河餐饮管理有限公司",
   "entity": "limited",
   "court": "贵阳市花溪区人民法院",
   "level": "基层法院",
   "province": "贵州",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 101,
   "docs": 9,
   "first_doc": "2024-09-23",
   "last_doc": "2025-01-07",
   "close_doc_date": "2025-01-07",
   "months_to_close": 3.8,
   "flags": {
    "closed": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=325420241112000130",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=d786d3593e594a7fa4c47d45c440834f",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=ae54073d08e24679928e09d31b9858c1"
   },
   "list_error": null
  },
  {
   "no": "（2024）豫01破21号",
   "year": "2024",
   "published": "2024-09-12",
   "respondent": "茶香九炖餐饮管理有限公司",
   "entity": "limited",
   "court": "河南省郑州市中级人民法院",
   "level": "中级法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 101,
   "docs": 2,
   "first_doc": "2024-09-24",
   "last_doc": "2024-09-24",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=BBB0884963D11F9033D7F43115855643",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FAB5B4C582F1AC1E630E43BDFD6C8238",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0105破47号",
   "year": "2024",
   "published": "2024-09-12",
   "respondent": "南京盈华纵横餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市建邺区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 101,
   "docs": 2,
   "first_doc": "2024-09-12",
   "last_doc": "2024-12-26",
   "close_doc_date": "2024-12-26",
   "months_to_close": 3.5,
   "flags": {
    "closed": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=E4C6543EBFFF9645AC7025CE9F394AA5",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=67F82DF714DD9FFA1FF87C3547543D12",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=6109C46C7C03FC88CF4EA0C72468C999"
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0991破25号",
   "year": "2024",
   "published": "2024-07-30",
   "respondent": "盐城聚鑫祥餐饮管理有限公司",
   "entity": "limited",
   "court": "盐城经济技术开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "debtor_side",
    "label": "债务人一方（清算组或管理人）",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 111,
   "docs": 5,
   "first_doc": "2024-08-06",
   "last_doc": "2024-12-28",
   "close_doc_date": "2024-11-11",
   "months_to_close": 3.4,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=6F0C61903A6EC04034A945ED4B192036",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6DA90A299C2A77F80455DCF9DFD6F875",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B1BF92BE8E3778522D393B7CF7AFE1B1"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破682号",
   "year": "2024",
   "published": "2024-07-30",
   "respondent": "上海包馔餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 111,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1cb7f1249cd44bf3b26d2fb2966f0c53",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）京0106破3号",
   "year": "2024",
   "published": "2024-07-29",
   "respondent": "异口良食（北京）餐饮管理有限公司",
   "entity": "limited",
   "court": "北京市丰台区人民法院",
   "level": "基层法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 111,
   "docs": 4,
   "first_doc": "2024-08-12",
   "last_doc": "2024-12-30",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=7A0AF44435EF4FE54ABE31E327972A84",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=47946F06089352A8E2B4B050D3B5A8AF",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）鄂1223破4号",
   "year": "2024",
   "published": "2024-07-26",
   "respondent": "湖北宏灿餐饮投资管理有限公司",
   "entity": "limited",
   "court": "崇阳县人民法院",
   "level": "基层法院",
   "province": "湖北",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 111,
   "docs": 2,
   "first_doc": "2025-06-06",
   "last_doc": "2025-06-06",
   "close_doc_date": "2025-06-06",
   "months_to_close": 10.3,
   "flags": {
    "closed": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C14A692BA36CED25E167EFA253094EDB",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B710FC75AC67DFCDF0566F4552520E72",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B710FC75AC67DFCDF0566F4552520E72"
   },
   "list_error": null
  },
  {
   "no": "（2024）豫1603破7号",
   "year": "2024",
   "published": "2024-07-26",
   "respondent": "河南省斯贝斯餐饮管理有限公司",
   "entity": "limited",
   "court": "周口市淮阳区人民法院",
   "level": "基层法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 111,
   "docs": 7,
   "first_doc": "2024-08-14",
   "last_doc": "2024-10-18",
   "close_doc_date": "2024-09-30",
   "months_to_close": 2.1,
   "flags": {
    "closed": true,
    "accepted": true,
    "distribution": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8146E7C95741A2E8C2B786614384E784",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=58771855C551390E3D8080CC230450E3",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=4B41680BC08E59EDE8CD3EA26B3AFE0B"
   },
   "list_error": null
  },
  {
   "no": "（2024）黔01破23号",
   "year": "2024",
   "published": "2024-07-26",
   "respondent": "贵州省良品餐饮娱乐投资管理有限公司",
   "entity": "limited",
   "court": "贵州省贵阳市中级人民法院",
   "level": "中级法院",
   "province": "贵州",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_org",
    "label": "债权人 · 企业或机构",
    "creditor": true
   },
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 111,
   "docs": 5,
   "first_doc": "2024-08-06",
   "last_doc": "2025-01-14",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "distribution": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=325120241112000638",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=299c368de2c447ca8b8a4d312f71bd7c",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0404破54号",
   "year": "2024",
   "published": "2024-07-26",
   "respondent": "常州市御食事餐饮管理有限公司",
   "entity": "limited",
   "court": "常州市钟楼区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 111,
   "docs": 12,
   "first_doc": "2024-08-09",
   "last_doc": "2024-10-14",
   "close_doc_date": "2024-10-10",
   "months_to_close": 2.5,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3A6E947D0C1842F28F300C35671B50ED",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=5D9007C59707519795443E17B4D6FCA0",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FFBD46223F3C31F2C7B00B563975BB22"
   },
   "list_error": null
  },
  {
   "no": "（2024）皖8601破167号",
   "year": "2024",
   "published": "2024-07-25",
   "respondent": "安徽徽老板餐饮管理有限公司",
   "entity": "limited",
   "court": "合肥铁路运输法院",
   "level": "基层法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 111,
   "docs": 2,
   "first_doc": "2024-08-20",
   "last_doc": "2024-09-30",
   "close_doc_date": "2024-09-30",
   "months_to_close": 2.2,
   "flags": {
    "closed": true,
    "declared": true,
    "takeover": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=F98248B70A15521CF3BE6F9AFEDF60BB",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=5DBAF50BDD378EC252576CEE6C10F07B",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FA45428AB34A683DD1EE6EA969422E7C"
   },
   "list_error": null
  },
  {
   "no": "（2024）皖0706破30号",
   "year": "2024",
   "published": "2024-07-24",
   "respondent": "铜陵雅园餐饮服务有限责任公司",
   "entity": "other_company",
   "court": "铜陵市义安区人民法院",
   "level": "基层法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation",
   "stage_label": "进入重整程序（含合并重整），未见结果文书",
   "list_page": 111,
   "docs": 11,
   "first_doc": "2024-07-25",
   "last_doc": "2026-11-25",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "reorganisation": true,
    "declared": true,
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=CF05B211AB97291C06D7D06E0FB81BFD",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6EC6BBF035B3E53C56D1F39FC73631D6",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0923破19号",
   "year": "2024",
   "published": "2024-07-24",
   "respondent": "江苏汉坊滋味餐饮管理有限公司",
   "entity": "limited",
   "court": "阜宁县人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_government",
    "label": "债权人 · 行政机关",
    "creditor": true
   },
   "stage": "rejected",
   "stage_label": "破产申请被驳回",
   "list_page": 111,
   "docs": 5,
   "first_doc": "2024-08-06",
   "last_doc": "2024-10-31",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "rejected": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C5DCEB4C34C26BDBBF72219E4076DCBC",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=9FD0012BBF822C03B90228887F74FCAA",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）浙0109破47号",
   "year": "2024",
   "published": "2024-06-20",
   "respondent": "尚层餐饮科技（杭州）有限公司",
   "entity": "limited",
   "court": "杭州市萧山区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 121,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=130820241112000048",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破529号",
   "year": "2024",
   "published": "2024-06-20",
   "respondent": "上海七什食餐饮管理服务有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 121,
   "docs": 3,
   "first_doc": "2024-06-20",
   "last_doc": "2025-01-10",
   "close_doc_date": "2025-01-10",
   "months_to_close": 6.7,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=517F2C4A3FD2A3C622B90EC31133F4ED",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6EE1602661685824142F74B98485F5EC",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=F863424BAC8229ADB3058BF8C1A403EB"
   },
   "list_error": null
  },
  {
   "no": "（2024）冀0705破1号",
   "year": "2024",
   "published": "2024-06-20",
   "respondent": "张家口味本珍餐饮管理有限公司",
   "entity": "limited",
   "court": "张家口市宣化区人民法院",
   "level": "基层法院",
   "province": "河北",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 121,
   "docs": 2,
   "first_doc": "2024-06-27",
   "last_doc": "2024-08-30",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "distribution": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2AB09D0F17B95F584C3D80B50E7B3DAE",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=7B49E902A519735D0AE9D17844300654",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）渝05破162号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "重庆锦禧餐饮管理有限责任公司",
   "entity": "other_company",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 121,
   "docs": 6,
   "first_doc": "2024-06-21",
   "last_doc": "2024-09-29",
   "close_doc_date": "2024-09-29",
   "months_to_close": 3.3,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=57A9B6CB651B8A4246A4B96F68111807",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=F66A5CA35AB40581FE51D3BD3592DDCF",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C9A369A29F72091CA7205258E258A017"
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0211破18号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "无锡天膳餐饮管理有限公司",
   "entity": "limited",
   "court": "无锡市滨湖区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 121,
   "docs": 3,
   "first_doc": "2024-08-01",
   "last_doc": "2025-01-03",
   "close_doc_date": "2025-01-03",
   "months_to_close": 6.5,
   "flags": {
    "closed": true,
    "declared": true,
    "employee_claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=8282DD1AD6BF5B6F64029A9DBD0ABA56",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=34633CF3CED841D8B465D8409D977715",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=A5720887EBA9A8D36128FD6A7B5C2492"
   },
   "list_error": null
  },
  {
   "no": "（2024）浙0502破29号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "浙江每天果餐饮管理有限公司",
   "entity": "limited",
   "court": "湖州市吴兴区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 121,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=134820241112000031",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）苏0106破51号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "南京欣弘升餐饮娱乐有限公司",
   "entity": "limited",
   "court": "南京市鼓楼区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 121,
   "docs": 4,
   "first_doc": "2024-07-03",
   "last_doc": "2024-09-09",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=6B9F89362BB2A5B249DCEB8F6E2F0809",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4F36FFA7F602D40A27BE82883CF004D2",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）浙0502破31号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "湖州醇湖餐饮有限公司",
   "entity": "limited",
   "court": "湖州市吴兴区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 121,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=134820241112000035",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）闽0102破39号",
   "year": "2024",
   "published": "2024-06-19",
   "respondent": "福州西客小楼餐饮管理有限公司",
   "entity": "limited",
   "court": "福州市鼓楼区人民法院",
   "level": "基层法院",
   "province": "福建",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 121,
   "docs": 3,
   "first_doc": "2024-06-19",
   "last_doc": "2024-07-12",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=59A5CA89B15CA5ED861097523E49C6F8",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=D10CA098D38CD996E28BB0D0C63EF39D",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）皖01破9号",
   "year": "2024",
   "published": "2024-04-29",
   "respondent": "合肥徽港三锅餐饮管理有限公司",
   "entity": "limited",
   "court": "安徽省合肥市中级人民法院",
   "level": "中级法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 131,
   "docs": 5,
   "first_doc": "2024-05-08",
   "last_doc": "2024-09-02",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=41112AA845F2F83F36884C6D93903AB2",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=ADD8FC17E56492BEC278B6A337820730",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破393号",
   "year": "2024",
   "published": "2024-04-29",
   "respondent": "宏葡（上海）餐饮有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 131,
   "docs": 6,
   "first_doc": "2024-04-30",
   "last_doc": "2024-10-14",
   "close_doc_date": "2024-10-14",
   "months_to_close": 5.5,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=AA74BC03EE76923AC0CD8928D491A64B",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8CE3FA119FC17CC1F985DE5B45E09AE2",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=B17931586EE783512E3A5145CB7BCCEC"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破383号",
   "year": "2024",
   "published": "2024-04-28",
   "respondent": "上海雅弥餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 131,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=c93d6262bae745d595169e6dc9f6066f",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破382号",
   "year": "2024",
   "published": "2024-04-28",
   "respondent": "上海粟栋餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 131,
   "docs": 2,
   "first_doc": "2024-05-10",
   "last_doc": "2024-09-12",
   "close_doc_date": "2024-09-12",
   "months_to_close": 4.5,
   "flags": {
    "closed": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=DB98FB264A7B956C971C5F58394E23D1",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0C393F8E92D4A7F5E09CECD3C2F36787",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=241ACC4F70DB70C0C80D242C51DB19F7"
   },
   "list_error": null
  },
  {
   "no": "（2024）沪03破386号",
   "year": "2024",
   "published": "2024-04-28",
   "respondent": "上海徐佳餐饮有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 131,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=42107ec07edb405fbdadfcfc0fae3731",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2024）粤01破118号",
   "year": "2024",
   "published": "2024-04-25",
   "respondent": "广州陈记御牛餐饮管理有限公司",
   "entity": "limited",
   "court": "广东省广州市中级人民法院",
   "level": "中级法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "declared",
   "stage_label": "已宣告破产，未见终结文书",
   "list_page": 131,
   "docs": 6,
   "first_doc": "2024-04-26",
   "last_doc": "2024-06-24",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "declared": true,
    "accepted": true,
    "auction": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C8DA265C9AAFCE1C418E9FAEF92FA9AA",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B04F0D81EF84C5E77C47AE8F912CAE7E",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）苏1111破45号",
   "year": "2023",
   "published": "2023-11-06",
   "respondent": "镇江忆品阁餐饮管理有限公司",
   "entity": "limited",
   "court": "镇江市润州区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 151,
   "docs": 2,
   "first_doc": "2023-11-06",
   "last_doc": "2024-02-29",
   "close_doc_date": "2024-02-29",
   "months_to_close": 3.8,
   "flags": {
    "closed": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=B5CEDAA2A3D8CD75A895679DF60453BD",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1C7FF8B04EBF7E44AE9FFF3578793927",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E6574FB3F9AB820F4B8DBA3F22016702"
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0105破53号",
   "year": "2023",
   "published": "2023-11-06",
   "respondent": "南京民益餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市建邺区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 151,
   "docs": 4,
   "first_doc": "2023-11-06",
   "last_doc": "2024-02-05",
   "close_doc_date": "2024-02-05",
   "months_to_close": 3,
   "flags": {
    "closed": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=90D7E95FF76DF7176A0C56E8DE36E0CE",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B81728E6E3DC0D2950B2660A79E3C455",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=01B82292E016FBC1C9F916B38D60FFEB"
   },
   "list_error": null
  },
  {
   "no": "（2023）浙0783破68号",
   "year": "2023",
   "published": "2023-11-03",
   "respondent": "东阳熙品轩餐饮管理有限公司",
   "entity": "limited",
   "court": "东阳市人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 151,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=136320231112000067",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）皖0403破27号",
   "year": "2023",
   "published": "2023-11-03",
   "respondent": "淮南市盈鑫餐饮管理有限公司",
   "entity": "limited",
   "court": "淮南市田家庵区人民法院",
   "level": "基层法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 151,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=81BC5D6DBE53A5468159B1B31097D577",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）闽02破258号",
   "year": "2023",
   "published": "2023-11-03",
   "respondent": "厦门鑫宸光餐饮管理有限公司",
   "entity": "limited",
   "court": "福建省厦门市中级人民法院",
   "level": "中级法院",
   "province": "福建",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 151,
   "docs": 3,
   "first_doc": "2023-11-07",
   "last_doc": "2023-12-12",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=D87EC7157F445EFC665784D814994BC2",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=45FDA002B1BAE722D2C1BDD4C41E1B32",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）浙0113破36号",
   "year": "2023",
   "published": "2023-11-02",
   "respondent": "杭州晨苑餐饮管理有限公司",
   "entity": "limited",
   "court": "杭州市临平区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 151,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=505420231112000037",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）闽02破223号",
   "year": "2023",
   "published": "2023-11-02",
   "respondent": "潮玩食代（厦门）餐饮管理有限公司",
   "entity": "limited",
   "court": "福建省厦门市中级人民法院",
   "level": "中级法院",
   "province": "福建",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 151,
   "docs": 2,
   "first_doc": "2023-11-09",
   "last_doc": "2023-12-12",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=B1C39905876268F1EB2C2B611B5F95AE",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=733FC711D4F591532ED76D10F3115BB4",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）渝05破283号",
   "year": "2023",
   "published": "2023-11-02",
   "respondent": "重庆美溢佳餐饮有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted_implied",
   "stage_label": "见债权申报、指定管理人或债权人会议文书，未见宣告或终结",
   "list_page": 151,
   "docs": 2,
   "first_doc": "2023-11-09",
   "last_doc": "2023-11-09",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3E640AE3E37545F827658FCD22D22BEE",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0170BB6B45D05B12741F661B882B6D7B",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0213破90号",
   "year": "2023",
   "published": "2023-11-02",
   "respondent": "无锡市金钻朝庭餐饮管理有限公司",
   "entity": "limited",
   "court": "无锡市梁溪区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 151,
   "docs": 1,
   "first_doc": "2023-12-20",
   "last_doc": "2023-12-20",
   "close_doc_date": "2023-12-20",
   "months_to_close": 1.6,
   "flags": {
    "closed": true,
    "declared": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=DCD768807EC99DA0BFDEC1308C1651B2",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C56C44587FE3D64C99EF329E180E7C8F",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C56C44587FE3D64C99EF329E180E7C8F"
   },
   "list_error": null
  },
  {
   "no": "（2023）渝05破286号",
   "year": "2023",
   "published": "2023-11-02",
   "respondent": "重庆和佳顺餐饮管理有限公司",
   "entity": "limited",
   "court": "重庆市第五中级人民法院",
   "level": "中级法院",
   "province": "重庆",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "reorganisation_closed",
   "stage_label": "重整程序，已见终结文书",
   "list_page": 151,
   "docs": 7,
   "first_doc": "2023-11-15",
   "last_doc": "2024-03-27",
   "close_doc_date": "2024-03-27",
   "months_to_close": 4.8,
   "flags": {
    "closed": true,
    "reorganisation": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1437F82031DE8542F78E033392F2AA68",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=653D48125DCC26FA2540C0F601198867",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=27ACE3E779B03680233FF4F8E3627589"
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0682破29号",
   "year": "2023",
   "published": "2023-05-06",
   "respondent": "南通大厨行餐饮有限公司",
   "entity": "limited",
   "court": "如皋市人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 181,
   "docs": 4,
   "first_doc": "2023-05-26",
   "last_doc": "2025-07-25",
   "close_doc_date": "2025-07-25",
   "months_to_close": 26.6,
   "flags": {
    "closed": true,
    "accepted": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=0716644ED1ABAD3C3060CF0DECDAE1CA",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=09EAE5C4F42F591FD44FD29E0C71C90B",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FA85DFFE8DBCA5E8692CA44784051F89"
   },
   "list_error": null
  },
  {
   "no": "（2023）浙0105破16号",
   "year": "2023",
   "published": "2023-05-06",
   "respondent": "杭州新贯线餐饮管理有限公司",
   "entity": "limited",
   "court": "杭州市拱墅区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 181,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=130520231112000016",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0191破11号",
   "year": "2023",
   "published": "2023-05-05",
   "respondent": "南京茶源轩餐饮管理有限公司",
   "entity": "limited",
   "court": "江宁经济技术开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 181,
   "docs": 2,
   "first_doc": "2023-05-27",
   "last_doc": "2024-12-27",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=156286D59E0D134E9BAD9A33BE03B28A",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4A9ACC2FA9BE243656A452A67EA39FAF",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）沪03破246号",
   "year": "2023",
   "published": "2023-05-04",
   "respondent": "上海海沛餐饮管理有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 181,
   "docs": 11,
   "first_doc": "2023-06-06",
   "last_doc": "2025-04-11",
   "close_doc_date": "2024-12-16",
   "months_to_close": 19.4,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "auction": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=88E1E7300E56B35D4E2E67184004F938",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=87C51F0F23D02B7201C41DF2F8F32182",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=BBC36BFA8DF54A3C8D60AAB26695C259"
   },
   "list_error": null
  },
  {
   "no": "（2023）苏1002破13号",
   "year": "2023",
   "published": "2023-05-04",
   "respondent": "扬州贝创作餐饮有限公司",
   "entity": "limited",
   "court": "扬州市广陵区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 181,
   "docs": 3,
   "first_doc": "2023-08-14",
   "last_doc": "2023-09-27",
   "close_doc_date": "2023-09-27",
   "months_to_close": 4.8,
   "flags": {
    "closed": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C76DCD04D76C93EED44011D5334C45A7",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=45AC863840D9B7F3ED8D8F31FB499FA1",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=E2493ABF0566916B39D29997947448A4"
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0191破18号",
   "year": "2023",
   "published": "2023-04-28",
   "respondent": "南京约瑟餐饮管理有限公司",
   "entity": "limited",
   "court": "江宁经济技术开发区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 181,
   "docs": 13,
   "first_doc": "2023-06-16",
   "last_doc": "2023-10-13",
   "close_doc_date": "2023-10-13",
   "months_to_close": 5.5,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "distribution": true,
    "claims": true,
    "lost_seal": true,
    "capital_call": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=7CF34DF12B58DDF1C809AA438924C718",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=404D9DBD763DC4705DF0D4AF80A11C14",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=BDCECCECBE876D0B4AD589DABDE15D15"
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0104破46号",
   "year": "2023",
   "published": "2023-04-28",
   "respondent": "南京金荷印象餐饮管理有限公司",
   "entity": "limited",
   "court": "南京市秦淮区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "other",
   "stage_label": "有文书，标题无法识别程序节点",
   "list_page": 181,
   "docs": 3,
   "first_doc": "2023-06-01",
   "last_doc": "2026-07-07",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "employee_claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=1DD184F46C78E16E64EECF67FD12CB39",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6C9024CD7B236A84A33E688AFF3D05ED",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2023）苏0583破137号",
   "year": "2023",
   "published": "2023-04-26",
   "respondent": "昆山海沛餐饮管理有限公司",
   "entity": "limited",
   "court": "昆山市人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 181,
   "docs": 11,
   "first_doc": "2023-05-06",
   "last_doc": "2023-08-01",
   "close_doc_date": "2023-08-01",
   "months_to_close": 3.2,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=FC1AEB3EBEF8C9E1C92437A06E7A4DAA",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=93B6BE61D6C930572695D9817390B11A",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=622DDB6741A1A4791DA9B4B8F1A33D4E"
   },
   "list_error": null
  },
  {
   "no": "（2023）沪0115破36号",
   "year": "2023",
   "published": "2023-04-25",
   "respondent": "上海港町餐饮企业管理有限公司",
   "entity": "limited",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 181,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=854e4b63d7e345ee8f26e4122eddb333",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2022）沪0115破39号",
   "year": "2022",
   "published": "2022-06-16",
   "respondent": "辉申餐饮管理（上海）有限公司",
   "entity": "limited",
   "court": "上海市浦东新区人民法院",
   "level": "基层法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 211,
   "docs": 8,
   "first_doc": "2022-06-17",
   "last_doc": "2024-05-09",
   "close_doc_date": "2024-05-09",
   "months_to_close": 22.8,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=BD1EA53BF2721E39BB0400479790B37F",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=2031A586B4B6A07BB5B1974EB020D9C7",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=01385B18489AD93F962B19E476629B82"
   },
   "list_error": null
  },
  {
   "no": "（2022）苏1202破21号",
   "year": "2022",
   "published": "2022-06-15",
   "respondent": "泰州市涌金餐饮管理有限公司",
   "entity": "limited",
   "court": "泰州市海陵区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 211,
   "docs": 2,
   "first_doc": "2022-06-20",
   "last_doc": "2022-07-26",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=C4064779B6C8D2C7E091C33E8A4099C5",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=57B7F30390ED412EC47AFA6501DBB2A0",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2022）苏1023破54号",
   "year": "2022",
   "published": "2022-06-14",
   "respondent": "宝应县希尔顿餐饮有限公司",
   "entity": "limited",
   "court": "宝应县人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "rejected",
   "stage_label": "破产申请被驳回",
   "list_page": 211,
   "docs": 2,
   "first_doc": "2022-06-23",
   "last_doc": "2022-06-23",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "rejected": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=F1D07D739898C67225D5A178EE84A12A",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=FC9806B4AC1B12AD9C6A48A4BA6700D6",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2022）沪03破154号",
   "year": "2022",
   "published": "2022-06-14",
   "respondent": "上海开鑫人家餐饮有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 211,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=E838401CFEB50C29E055F8163EF38D2A",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2022）粤03破277号",
   "year": "2022",
   "published": "2022-06-14",
   "respondent": "深圳市速来食线下体验餐饮管理有限公司",
   "entity": "limited",
   "court": "广东省深圳市中级人民法院",
   "level": "中级法院",
   "province": "广东",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 211,
   "docs": 6,
   "first_doc": "2022-06-17",
   "last_doc": "2024-09-25",
   "close_doc_date": "2022-11-11",
   "months_to_close": 4.9,
   "flags": {
    "closed": true,
    "declared": true,
    "employee_claims": true,
    "claims": true,
    "takeover": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=42C8886B80B045EE3E2C650D0A9C30A7",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6D5B5A8C380601E5B66C0369C078F3CF",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=99A3EA08E650AC8B11EB9E7A237C9ABD"
   },
   "list_error": null
  },
  {
   "no": "（2022）苏1283破13号",
   "year": "2022",
   "published": "2022-06-13",
   "respondent": "泰兴市绿色餐饮服务有限公司",
   "entity": "limited",
   "court": "泰兴市人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 211,
   "docs": 4,
   "first_doc": "2022-09-02",
   "last_doc": "2022-09-02",
   "close_doc_date": "2022-09-02",
   "months_to_close": 2.6,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=98790255562AC50FB4716077745AB855",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=A7D53AA29A7468893A93F7DD7011428D",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=07E3B95001F500A5115E80FA2416FF48"
   },
   "list_error": null
  },
  {
   "no": "（2022）苏0211破18号",
   "year": "2022",
   "published": "2022-06-13",
   "respondent": "蜜娅蜜餐饮管理(无锡)有限公司",
   "entity": "limited",
   "court": "无锡市滨湖区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 211,
   "docs": 3,
   "first_doc": "2022-07-29",
   "last_doc": "2022-12-28",
   "close_doc_date": "2022-12-28",
   "months_to_close": 6.5,
   "flags": {
    "closed": true,
    "declared": true,
    "claims": true,
    "takeover": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4710B053130967D9473C090784CC56B5",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=16EE19098DB3575E2DA636E0636DEECE",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=5279825B8DC342EC94B1263CB16BB9F1"
   },
   "list_error": null
  },
  {
   "no": "（2022）浙0212破14号",
   "year": "2022",
   "published": "2022-06-13",
   "respondent": "浙江米象餐饮管理有限公司",
   "entity": "limited",
   "court": "宁波市鄞州区人民法院",
   "level": "基层法院",
   "province": "浙江",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 211,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=132620221112000014",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2022）苏0116破11号",
   "year": "2022",
   "published": "2022-06-13",
   "respondent": "南京早来点餐饮服务有限公司",
   "entity": "limited",
   "court": "南京市六合区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 211,
   "docs": 9,
   "first_doc": "2022-06-13",
   "last_doc": "2022-11-16",
   "close_doc_date": "2022-11-16",
   "months_to_close": 5.1,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "distribution": true,
    "claims": true,
    "lost_seal": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=F144C92F500C3808405BC39CD919D0A3",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=EDB139ED389F8BEE654958F2D36B33A1",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B67FED4D29BD0DAF998D7B4DD1C977C9"
   },
   "list_error": null
  },
  {
   "no": "（2021）豫01破61号",
   "year": "2021",
   "published": "2021-05-28",
   "respondent": "河南麦乐餐饮管理有限公司",
   "entity": "limited",
   "court": "河南省郑州市中级人民法院",
   "level": "中级法院",
   "province": "河南",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "not_stated",
    "label": "正文没有写明申请人",
    "creditor": false
   },
   "stage": "settlement_approved",
   "stage_label": "和解协议获法院认可",
   "list_page": 231,
   "docs": 6,
   "first_doc": "2021-07-08",
   "last_doc": "2021-12-16",
   "close_doc_date": "2021-12-16",
   "months_to_close": 6.6,
   "flags": {
    "closed": true,
    "settlement": true,
    "settlement_approved": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=45FCB8FA86F1AC1EF5F27916E9278378",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1C5ABF0A8D1C9350CE87015F009DE66C",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=85B597954833E8AE063102126D7D2543"
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0583破57号",
   "year": "2021",
   "published": "2021-05-27",
   "respondent": "苏州中城百乐金宴餐饮管理有限公司",
   "entity": "limited",
   "court": "昆山市人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 231,
   "docs": 9,
   "first_doc": "2021-06-10",
   "last_doc": "2022-01-25",
   "close_doc_date": "2021-08-13",
   "months_to_close": 2.5,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "distribution": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=025E077D17DDA74A8200BEC3D1058808",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=814C85B747241879D1CA858ED813FE06",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E23EBC46B755CD71D8350C8E0E6938AE"
   },
   "list_error": null
  },
  {
   "no": "（2021）皖8601破27号",
   "year": "2021",
   "published": "2021-05-25",
   "respondent": "合肥光束餐饮管理有限公司",
   "entity": "limited",
   "court": "合肥铁路运输法院",
   "level": "基层法院",
   "province": "安徽",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed",
   "stage_label": "程序已终结（未见宣告文书）",
   "list_page": 231,
   "docs": 2,
   "first_doc": "2021-06-25",
   "last_doc": "2022-05-27",
   "close_doc_date": "2022-05-27",
   "months_to_close": 12.1,
   "flags": {
    "closed": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3BF86815713D19CD721C75241161B276",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C8B2958B3AF83E5FA2C27C689B4628F7",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=D6B0040206F4A7EAD59E78D74794C8B6"
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0102破4号",
   "year": "2021",
   "published": "2021-05-17",
   "respondent": "南京浩朋餐饮有限公司",
   "entity": "limited",
   "court": "南京市玄武区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 231,
   "docs": 3,
   "first_doc": "2021-05-27",
   "last_doc": "2021-09-01",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "employee_claims": true,
    "capital_call": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4A6F6449A0632B703108205BA2CC8A9F",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=F7B3CA1A2E8C95DDCD503CD6098868CA",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0508破9号",
   "year": "2021",
   "published": "2021-05-12",
   "respondent": "苏州美味聚餐饮管理有限公司",
   "entity": "limited",
   "court": "苏州市姑苏区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_org",
    "label": "债权人 · 企业或机构",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 231,
   "docs": 11,
   "first_doc": "2021-05-14",
   "last_doc": "2021-10-27",
   "close_doc_date": "2021-10-20",
   "months_to_close": 5.3,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "distribution": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=3CBBA434AA690E4DDE1168F3FA9BB5AC",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3642BD92A9EE38DA99CDE96232A55B51",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=F4ED5D08E04760B52C80D0B7B903BBBA"
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0591破26号",
   "year": "2021",
   "published": "2021-05-11",
   "respondent": "苏州渡口岸餐饮管理有限公司",
   "entity": "limited",
   "court": "苏州工业园区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 231,
   "docs": 7,
   "first_doc": "2021-05-12",
   "last_doc": "2022-01-06",
   "close_doc_date": "2022-01-06",
   "months_to_close": 7.8,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2C8F76C0F6F6A9E2BF6E5EE0A3CCDA80",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=706A14A0E5DA85ECCDC327D094FB7A98",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=B05D65CC71248E2F27FD0E8D31AAADE6"
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0213破12号",
   "year": "2021",
   "published": "2021-05-07",
   "respondent": "无锡食敢当餐饮管理有限公司",
   "entity": "limited",
   "court": "无锡市梁溪区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 231,
   "docs": 6,
   "first_doc": "2021-07-07",
   "last_doc": "2021-11-23",
   "close_doc_date": "2021-11-23",
   "months_to_close": 6.5,
   "flags": {
    "closed": true,
    "declared": true,
    "distribution": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=9095A33ADD4403652354860C42C94E90",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8E5D9F4D89D55C9042899C7317D18F4B",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=D1D59739FE92A329B11C9F0BD194703A"
   },
   "list_error": null
  },
  {
   "no": "（2021）京01破67号",
   "year": "2021",
   "published": "2021-04-30",
   "respondent": "北京全食陈兴记餐饮管理有限公司",
   "entity": "limited",
   "court": "北京市第一中级人民法院",
   "level": "中级法院",
   "province": "北京",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "accepted",
   "stage_label": "已受理，未见宣告或终结文书",
   "list_page": 231,
   "docs": 2,
   "first_doc": "2021-05-06",
   "last_doc": "2021-05-06",
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {
    "accepted": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=4E11FF7D6BAC864770008E5DEC2D4E8C",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=DDA74D66C98A34912F72127B9DD23661",
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2021）沪03破136号",
   "year": "2021",
   "published": "2021-04-26",
   "respondent": "火侯餐饮管理（上海）有限公司",
   "entity": "limited",
   "court": "上海市第三中级人民法院",
   "level": "中级法院",
   "province": "上海",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": null,
   "stage": "no_docs",
   "stage_label": "案件页未列出文书",
   "list_page": 231,
   "docs": 0,
   "first_doc": null,
   "last_doc": null,
   "close_doc_date": null,
   "months_to_close": null,
   "flags": {},
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=E838401CF26A0C29E055F8163EF38D2A",
    "first": null,
    "close": null
   },
   "list_error": null
  },
  {
   "no": "（2021）苏0402破4号",
   "year": "2021",
   "published": "2021-04-20",
   "respondent": "常州市新福海餐饮服务有限公司",
   "entity": "limited",
   "court": "常州市天宁区人民法院",
   "level": "基层法院",
   "province": "江苏",
   "applicant": "self",
   "applicant_label": "案件页字段：申请人填写债务人本人",
   "petitioner": {
    "key": "creditor_person",
    "label": "债权人 · 自然人",
    "creditor": true
   },
   "stage": "closed_declared",
   "stage_label": "已宣告破产，程序已终结",
   "list_page": 231,
   "docs": 10,
   "first_doc": "2021-06-05",
   "last_doc": "2021-09-22",
   "close_doc_date": "2021-09-22",
   "months_to_close": 5.1,
   "flags": {
    "closed": true,
    "declared": true,
    "accepted": true,
    "employee_claims": true,
    "claims": true
   },
   "urls": {
    "case": "https://pccz.court.gov.cn/pcajxxw/gkaj/gkajxq?id=2D2F012CC957CAF3E53A190D11C25607",
    "first": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FEDFCF8917B2826E6CBFA55E2CB945F7",
    "close": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=97659E75E1B9978CB50A2E260F1BB64A"
   },
   "list_error": null
  }
 ],
 "body": {
  "selected_cases": 35,
  "docs_selected": 54,
  "docs_with_text": 49,
  "docs_without_text_layer": 0,
  "docs_unavailable": 5,
  "coverage": {
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "全样本中按固定间隔抽取的案件，每个案件按标题选 1 份受理阶段、1 份宣告 / 终结阶段文书",
   "period": "采集日 2026-12-06",
   "method": "下载 PDF 后读取文字层，按关键词规则编码；没有文字层的扫描件记为未读，不靠猜。编码未经人工逐条复核。",
   "note": "子样本量小，只用来说明“文书里通常写什么”，不用来估计比例。"
  },
  "acceptance": {
   "question": "受理阶段的文书里写了什么？（可多选）",
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "子样本中有文字层的受理阶段文书",
   "period": "采集日 2026-12-06",
   "method": "下载 PDF 读取文字层，按关键词规则判断是否出现下列表述；只统计“出现”，不判断表述所处的上下文。",
   "note": "同一份文书可以命中多项，所以占比之和大于 100%。",
   "base": 23,
   "rows": [
    {
     "key": "basis_unable_to_pay",
     "label": "载明“不能清偿到期债务”",
     "n": 1,
     "pct": 4.3
    },
    {
     "key": "basis_balance_sheet",
     "label": "载明“资产不足以清偿全部债务”",
     "n": 1,
     "pct": 4.3
    },
    {
     "key": "basis_clearly_lacking",
     "label": "载明“明显缺乏清偿能力”",
     "n": 1,
     "pct": 4.3
    },
    {
     "key": "transfer_from_enforcement",
     "label": "载明执行案件移送破产审查",
     "n": 1,
     "pct": 4.3
    },
    {
     "key": "stopped_operating",
     "label": "载明已停止经营 / 停业",
     "n": 0,
     "pct": 0
    },
    {
     "key": "wage_arrears",
     "label": "载明拖欠工资或劳动报酬",
     "n": 0,
     "pct": 0
    },
    {
     "key": "no_employees",
     "label": "载明无员工或职工已全部离职",
     "n": 0,
     "pct": 0
    }
   ]
  },
  "petitioner_stated": {
   "id": "petitioner_stated",
   "question": "文书正文有没有写明申请人？",
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "子样本中至少有一份文书读到正文的案件（受理阶段或宣告 / 终结阶段文书）",
   "period": "采集日 2026-12-06",
   "method": "在写明受理事实的句子里找申请人（“根据 ××× 的申请”“受理 ××× 对 ××× 的破产清算申请”等六种句式），按名称形态归类；自然人姓名与个体工商户名称不保存，只存类别。每个案件取一个结论：受理阶段文书优先，其次宣告 / 终结阶段文书；句式命中的 26 份文书已逐条人工核对。",
   "note": "没有写明申请人的案件不能算作任何一类；读不到正文的案件不在这张表里。",
   "base": 33,
   "rows": [
    {
     "key": "named",
     "label": "正文写明了申请人",
     "n": 21,
     "pct": 63.6
    },
    {
     "key": "not_stated",
     "label": "正文没有写明申请人",
     "n": 12,
     "pct": 36.4
    }
   ]
  },
  "petitioner_named": {
   "id": "petitioner_named",
   "question": "正文写明的申请人是谁？",
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "上一表中“正文写明了申请人”的案件",
   "period": "采集日 2026-12-06",
   "method": "在写明受理事实的句子里找申请人（“根据 ××× 的申请”“受理 ××× 对 ××× 的破产清算申请”等六种句式），按名称形态归类；自然人姓名与个体工商户名称不保存，只存类别。每个案件取一个结论：受理阶段文书优先，其次宣告 / 终结阶段文书；句式命中的 26 份文书已逐条人工核对。",
   "note": "案件页的“申请人”字段在这些案件里全部填写债务人本人，与正文不一致。自然人申请人从公告里看不出是员工、房东还是其他债权人；子样本量小，不用来估计全部案件的比例。",
   "base": 21,
   "rows": [
    {
     "key": "creditor_person",
     "label": "债权人 · 自然人",
     "n": 11,
     "pct": 52.4
    },
    {
     "key": "creditor_org",
     "label": "债权人 · 企业或机构",
     "n": 4,
     "pct": 19
    },
    {
     "key": "creditor_government",
     "label": "债权人 · 行政机关",
     "n": 2,
     "pct": 9.5
    },
    {
     "key": "creditor_sole_proprietor",
     "label": "债权人 · 个体工商户",
     "n": 1,
     "pct": 4.8
    },
    {
     "key": "debtor_side",
     "label": "债务人一方（清算组或管理人）",
     "n": 3,
     "pct": 14.3
    }
   ]
  },
  "closing": {
   "question": "宣告 / 终结阶段的文书里写了什么？（可多选）",
   "source": "全国企业破产重整案件信息网（pccz.court.gov.cn）公开案件页及其名下文书列表",
   "scope": "子样本中有文字层的宣告或终结阶段文书",
   "period": "采集日 2026-12-06",
   "method": "同上，按关键词规则判断是否出现下列表述。",
   "note": "同一份文书可以命中多项。这一组数字只说明“文书里通常怎么写”，不用来估计全部案件的比例。",
   "base": 26,
   "rows": [
    {
     "key": "declared_bankrupt",
     "label": "载明宣告破产",
     "n": 14,
     "pct": 53.8
    },
    {
     "key": "no_property_to_distribute",
     "label": "载明无财产可供分配",
     "n": 6,
     "pct": 23.1
    },
    {
     "key": "insufficient_for_expenses",
     "label": "载明财产不足以清偿破产费用",
     "n": 6,
     "pct": 23.1
    },
    {
     "key": "no_books",
     "label": "载明未移交财务资料或无法清算",
     "n": 3,
     "pct": 11.5
    },
    {
     "key": "distribution_plan",
     "label": "载明分配方案或已分配",
     "n": 5,
     "pct": 19.2
    },
    {
     "key": "nobody_sought_reorganisation",
     "label": "载明无人申请重整",
     "n": 4,
     "pct": 15.4
    },
    {
     "key": "stopped_operating",
     "label": "载明已停止经营 / 停业",
     "n": 1,
     "pct": 3.8
    },
    {
     "key": "wage_arrears",
     "label": "载明拖欠工资或劳动报酬",
     "n": 0,
     "pct": 0
    },
    {
     "key": "no_employees",
     "label": "载明无员工或职工已全部离职",
     "n": 1,
     "pct": 3.8
    }
   ]
  },
  "amounts": [
   {
    "no": "（2025）浙0402破56号",
    "title": "（2025）浙0402破56号（2025）浙0402破56号公告之一宣告破产",
    "stage": "close",
    "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=389fc0fef50d488ba0fb6bf2f810f41b",
    "confirmed_claims_total": null,
    "employee_claims": "11810",
    "property_taken_over": null
   },
   {
    "no": "（2025）豫0183破9号",
    "title": "（2025）豫0183破9号（2025）豫0183破9号香乐居宣告破产-民事裁定",
    "stage": "close",
    "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=fe3e0d13822c4189a9ae470de9b4e132",
    "confirmed_claims_total": "6465548.75",
    "employee_claims": "380703.77",
    "property_taken_over": null
   },
   {
    "no": "（2023）苏0583破137号",
    "title": "（2023）苏0583破137号终结破产程序-民事裁定书",
    "stage": "close",
    "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=622DDB6741A1A4791DA9B4B8F1A33D4E",
    "confirmed_claims_total": null,
    "employee_claims": "93407.88",
    "property_taken_over": null
   }
  ],
  "records": [
   {
    "no": "（2025）浙0225破60号",
    "respondent": "象山石浦鼎兴餐饮有限公司",
    "docs": [
     {
      "title": "（2025）浙0225破60号（2025）浙0225破60号2025破60-公告之一（终结破产程序）",
      "kind": "案件公告",
      "date": "2026-05-21",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4d0b742eeaff4bcc9aee7a92e95ec631",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202605/fa53375dc5e949ce96f969ac4322cc03/4d0b742eeaff4bcc9aee7a92e95ec631/4d0b742eeaff4bcc9aee7a92e95ec631.pdf?fn=（2025）浙0225破60号2025破60-公告之一（终结破产程序）.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 292,
      "petitioner": "creditor_government",
      "petitioner_label": "债权人 · 行政机关",
      "flags": {
       "declared_bankrupt": true,
       "no_property_to_distribute": true,
       "insufficient_for_expenses": true
      },
      "snippets": {
       "petitioner": [
        "浙江省象山县人民法院公告（2025）浙0225破60号之一2025年12月2日，本院根据债权人象山县市场监督管理局的申请，裁定受理象山石浦鼎兴餐饮有限公司破产清算一案，并于同日指定浙江浙耀律师事务所为该公司管理人。"
       ],
       "no_property": [
        "有限公司破产清算一案，并于同日指定浙江浙耀律师事务所为该公司管理人。查明，象山石浦鼎兴餐饮有限公司无财产可供执行且名下亦无财产可供分配。本院认为，象山石浦鼎兴餐饮有限公司的财产不足以清偿破产费用，管理人提请宣告破产并终结破产程序的申请，符合法律规定，本院",
        "公司管理人。查明，象山石浦鼎兴餐饮有限公司无财产可供执行且名下亦无财产可供分配。本院认为，象山石浦鼎兴餐饮有限公司的财产不足以清偿破产费用，管理人提请宣告破产并终结破产程序的申请，符合法律规定，本院予以准许。依照《中华人民共和国企业破产法》第四十三条第四款、"
       ],
       "declared": [
        "供执行且名下亦无财产可供分配。本院认为，象山石浦鼎兴餐饮有限公司的财产不足以清偿破产费用，管理人提请宣告破产并终结破产程序的申请，符合法律规定，本院予以准许。依照《中华人民共和国企业破产法》第四十三条第四款、第一百零七"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）京01破534号",
    "respondent": "北京青年阳光餐饮有限公司",
    "docs": [
     {
      "title": "（2025）京01破534号（2025）京01破534号宣破公告 青年阳光",
      "kind": "案件公告",
      "date": "2026-05-29",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=762c5daf5e6f46048309eaa446207cb6",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202605/95cb14286537466483d581a4a1f37b2e/762c5daf5e6f46048309eaa446207cb6/762c5daf5e6f46048309eaa446207cb6.pdf?fn=（2025）京01破534号宣破公告+青年阳光.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 421,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true,
       "nobody_sought_reorganisation": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [
        "可以确认青年阳光公司已经不能清偿到期债务且资产不足以清偿全部债务，并且无人提出重整、和解申请，已具备宣告破产的法定条件。依照《中华人民共和国企业破产法》第二条第一款、第一百零七条之规定，本院于2026年5月26日裁定宣告青年阳光公司破产。特此公告二"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）浙0402破56号",
    "respondent": "嘉兴麒珑餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）浙0402破56号（2025）浙0402破56号公告之一宣告破产",
      "kind": "案件公告",
      "date": "2026-07-23",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=389fc0fef50d488ba0fb6bf2f810f41b",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202607/16f1766e00ab472c8d132a2e526332bc/389fc0fef50d488ba0fb6bf2f810f41b/389fc0fef50d488ba0fb6bf2f810f41b.pdf?fn=（2025）浙0402破56号公告之一宣告破产.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 387,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true,
       "nobody_sought_reorganisation": true
      },
      "snippets": {
       "petitioner": [
        "浙江省嘉兴市南湖区人民法院公告（2025）浙0402破56号之一2025年12月29日，本院根据〔一名自然人，姓名已隐去〕的申请裁定受理嘉兴麒珑餐饮管理有限公司破产清算一案。"
       ],
       "no_property": [],
       "declared": [
        "餐饮管理有限公司不能清偿到期债务，并且资产不足以清偿全部债务，符合《中华人民共和国企业破产法》规定的宣告破产条件。依照《中华人民共和国企业破产法》第二条第一款、第一百零七条之规定，本院于2026年7月21日宣告嘉兴麒珑餐饮管理有限公司破产。特"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）浙0402破56号（2025）浙0402破56号25破二56 公告 受理破产申请",
      "kind": "案件公告",
      "date": "2026-01-09",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=df3df498f782466fa504f67c07c61fe4",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202601/16f1766e00ab472c8d132a2e526332bc/df3df498f782466fa504f67c07c61fe4/df3df498f782466fa504f67c07c61fe4.pdf?fn=（2025）浙0402破56号25破二56+公告+受理破产申请.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 627,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "浙江省嘉兴市南湖区人民法院公告（2025）浙0402破56号本院根据〔一名自然人，姓名已隐去〕的申请，于2025年12月29日作出（2025）浙0402破申64号民事裁定书，裁定受理嘉兴麒珑餐饮管理有限公司破产清算一案，并指定浙江南湖律师事务所为管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）豫0183破9号",
    "respondent": "河南省香乐居餐饮服务有限公司",
    "docs": [
     {
      "title": "（2025）豫0183破9号（2025）豫0183破9号香乐居宣告破产-民事裁定",
      "kind": "裁判文书",
      "date": "2026-06-16",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=fe3e0d13822c4189a9ae470de9b4e132",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202606/a2ebbeb7e2924cce862b17c1f43a92f8/fe3e0d13822c4189a9ae470de9b4e132/fe3e0d13822c4189a9ae470de9b4e132.pdf?fn=（2025）豫0183破9号香乐居宣告破产-民事裁定.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 1137,
      "petitioner": "creditor_org",
      "petitioner_label": "债权人 · 企业或机构",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true
      },
      "snippets": {
       "petitioner": [
        "2025年10月16日，郑州市中级人民法院作出（2025）豫01破申298号民事裁定书，裁定受理河南盈科实业有限公司对香乐居公司的破产清算申请，并于同日作出（2025）豫01破申298号之一民事裁定书，裁定该案由本院审理。"
       ],
       "no_property": [],
       "declared": [
        "》第二条规定的破产条件。依照《中华人民共和国企业破产法》第二条、第一百-2-零七条之规定，裁定如下：宣告河南省香乐居餐饮服务有限公司破产。本裁定自即日起生效。审判长邹银华审判员王玉萍审判员李贝贝二〇二六年五月十三日书记员冯倩倩-3-"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）豫0183破9号债权申报通知及附件",
      "kind": "其他公告",
      "date": "2025-11-14",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=16006783377162240",
      "pdf_url": null,
      "has_text": false,
      "source_text": null,
      "error": "page fetched",
      "chars": null,
      "petitioner": null,
      "petitioner_label": null,
      "flags": {},
      "snippets": null
     }
    ]
   },
   {
    "no": "（2025）新01破203号",
    "respondent": "新疆巴鑫餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）新01破203号新疆巴鑫餐饮管理有限公司破产清算一案申报债权公告",
      "kind": "其他公告",
      "date": "2025-11-07",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=af1f7cb80a444def98e0b6f860bbc318",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 606,
      "petitioner": "creditor_sole_proprietor",
      "petitioner_label": "债权人 · 个体工商户",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享申报债权公告新疆巴鑫餐饮管理有限公司各债权人:乌鲁木齐市中级人民法院根据〔一家个体工商户，名称已隐去〕的申请，于2025年9月19日作出(2025)新01破申243号民事裁定书，依法裁定受理对新疆巴鑫餐饮管理有限公司(以下简称巴鑫餐饮公司或债务人)的破产清算申请。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）苏0102破54号",
    "respondent": "南京寸草心餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）苏0102破54号受理破产清算申请-公告",
      "kind": "案件公告",
      "date": "2025-09-10",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=87415CBC7938769A5002DBD711303F5A",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-09-10/受理破产清算申请-公告1757468855149.pdf?fn=受理破产清算申请-公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 795,
      "petitioner": "debtor_side",
      "petitioner_label": "债务人一方（清算组或管理人）",
      "flags": {},
      "snippets": {
       "petitioner": [
        "江苏省南京市玄武区人民法院公告（2025）苏0102破54号2025年9月9日，本院根据南京寸草心餐饮管理有限公司清算组的申请，裁定受理南京寸草心餐饮管理有限公司（以下简称寸草心公司）破产清算一案。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）粤0803破2号",
    "respondent": "湛江市八宝芸餐饮有限公司",
    "docs": [
     {
      "title": "（2025）粤0803破2号宣告债务人破产-民事裁定书",
      "kind": "裁判文书",
      "date": "2025-11-28",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=070D2368C4F7224516E5CEB1DA5830FF",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-11-28/宣告债务人破产-民事裁定书1764293658002.pdf?fn=宣告债务人破产-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 758,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "declared_bankrupt": true,
       "no_property_to_distribute": true,
       "no_books": true,
       "stopped_operating": true,
       "no_employees": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [
        "产总额为0元，无可变现的财产；负债总额为111925元。本院认为，根据管理人核查的情况，湛江市八宝芸餐饮有限公司管理人已无财产可供分配，根据《中华人民共和国企业破产法》第一百二十条第一款“破产人无财产可供分配的，管理人应当请求人民法院裁定终结破产程序”的",
        "人核查的情况，湛江市八宝芸餐饮有限公司管理人已无财产可供分配，根据《中华人民共和国企业破产法》第一百二十条第一款“破产人无财产可供分配的，管理人应当请求人民法院裁定终结破产程序”的规定，管理人请求宣告破产并终结破产程序于法有据。依照《中华人民共和国企业破"
       ],
       "declared": [
        "调查，该公司内部运作机制停滞，现已停业多年，职工已全部离职，没有任何财产、账册等资料，故请求本院裁定宣告该公司破产并终结破产程序。本院查明，根据管理人核查的情况，截至管理人作出破产清算报告之日，该公司资产总额为0元，无可变现"
       ],
       "transfer": [],
       "stopped": [
        "书（2025）粤0803破2号申请人〔已隐去〕。2025年11月19日，湛江市八宝芸餐饮有限公司管理人向本院提出申请，称经调查，该公司内部运作机制停滞，现已停业多年，职工已全部离职，没有任何财产、账册等资料，故请求本院裁定宣告该公司破产并终结破产程序。本院查明，根据管理人核查的情况，截至管理人作出破产清算报告",
        "0803破2号申请人〔已隐去〕。2025年11月19日，湛江市八宝芸餐饮有限公司管理人向本院提出申请，称经调查，该公司内部运作机制停滞，现已停业多年，职工已全部离职，没有任何财产、账册等资料，故请求本院裁定宣告该公司破产并终结破产程序。本院查明，根据管理人核查的情况，截至管理人作出破产清算报告之日，该公"
       ],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）粤0803破2号受理破产清算申请-公告",
      "kind": "案件公告",
      "date": "2025-09-18",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E7C2A1C4DA39960BAB92420E691DFC82",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-09-18/受理破产清算申请-公告1758179081507.pdf?fn=受理破产清算申请-公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 665,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [
        "广东省湛江市霞山区人民法院公告（2025）粤0803破2号本院根据〔一名自然人，姓名已隐去〕的申请于2025年9月5日裁定受理湛江市八宝芸餐饮有限公司破产清算一案，并于2025年9月8日选定广东中安信会计师事务所为湛江市八宝芸餐饮有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）苏0205破92号",
    "respondent": "无锡今日牧场零叁餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）苏0205破92号宣告并终结公告",
      "kind": "案件公告",
      "date": "2025-12-11",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=4053A83C432287EC21544AB2617DF908",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 221,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "declared_bankrupt": true,
       "insufficient_for_expenses": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [
        "餐饮管理有限公司破产清算一案，并指定无锡市昊天经济信息咨询有限公司担任管理人。因无锡今日牧场零参餐饮管理有限公司破产财产不足以清偿破产费用，经管理人申请，依据《中华人民共和国企业破产法》第一百二十条之规定，本院于2025年11月25日裁定宣告无锡今日牧场零叁"
       ],
       "declared": [
        "，经管理人申请，依据《中华人民共和国企业破产法》第一百二十条之规定，本院于2025年11月25日裁定宣告无锡今日牧场零叁餐饮管理有限公司破产，并终结破产程序。特此公告二〇二五年十一月二十五日"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）苏0205破92号申报债权公告",
      "kind": "案件公告",
      "date": "2025-08-20",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=FD841E4A6DF159162652457FD3D3B150",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 430,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享江苏省无锡市锡山区人民法院公告（2025）苏0205破92号本院根据〔一名自然人，姓名已隐去〕的申请，于2025年7月31日裁定受理无锡今日牧场零叁餐饮管理有限公司（以下简称今日牧场公司）破产清算一案，并依法指定无锡市昊天经济信息咨询有限公司为今日牧场公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）浙0782破103号",
    "respondent": "义乌海缘餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）浙0782破103号（2025）浙0782破103号破产公告 （宣告破产）",
      "kind": null,
      "date": "2025-10-17",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=9f34a5ba548f47b6a0b48dda3527a649",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202510/f4de2c220fe74e7d811dd718206ef9ee/9f34a5ba548f47b6a0b48dda3527a649/9f34a5ba548f47b6a0b48dda3527a649.pdf?fn=（2025）浙0782破103号破产公告+（宣告破产）.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 189,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_clearly_lacking": true,
       "declared_bankrupt": true
      },
      "snippets": {
       "petitioner": [
        "浙江省义乌市人民法院公告（2025）浙0782破103号之一2025年7月28日，本院根据〔一名自然人，姓名已隐去〕的申请裁定受理义乌海缘餐饮管理有限公司破产清算一案。"
       ],
       "no_property": [],
       "declared": [
        "显缺乏清偿能力。依据《中华人民共和国企业破产法》第一百零七条之规定，本院于2025年10月15日裁定宣告义乌海缘餐饮管理有限公司破产。特此公告二〇二五年十月十五日"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）浙0782破103号（2025）浙0782破103号债权申报公告（海缘）",
      "kind": "案件公告",
      "date": "2025-08-01",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=fcdabd27a6974496a3cb89f0e25d836e",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202508/f4de2c220fe74e7d811dd718206ef9ee/fcdabd27a6974496a3cb89f0e25d836e/fcdabd27a6974496a3cb89f0e25d836e.pdf?fn=（2025）浙0782破103号债权申报公告（海缘）.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 946,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "9595浙江省义乌市人民法院公告（2025）浙0782破103号本院根据〔一名自然人，姓名已隐去〕的申请，于2025年7月28日裁定受理义乌海缘餐饮管理有限公司破产清算一案，并指定浙江明达会计师事务所有限公司为义乌海缘餐饮管理有限公司的管理人，现将有关事项公告如下：一、债务人须知义乌海缘餐饮管理有限公司的法定代表人〔已隐去〕、股东〔已隐去〕、高管及财务负责人〔已隐去〕者本院提交以下材料，未在期限内提交相关材料的，将依法追究相应的法律责任：1.述职报告并提交财产状况说明；"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）鲁0502破70号",
    "respondent": "北京蓝颐餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）鲁0502破70号合并重整裁定书",
      "kind": "裁判文书",
      "date": "2025-08-01",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=612E43292CB122141CDA459C7F25D9AC",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-08-01/合并重整裁定书1754040176343.pdf?fn=合并重整裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 20501,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "basis_clearly_lacking": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）赣0323破2号",
    "respondent": "萍乡仙凤三宝水乐园旅游管理有限公司, 萍乡市凤栖餐饮管理有限...",
    "docs": [
     {
      "title": "（2025）赣0323破2号批准重整计划公告（破1破2号之一）",
      "kind": "裁判文书",
      "date": "2025-10-29",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=CC7D8F5AD198CCA8EEB781F4FEF10627",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20251029/ff80808199ef81e6019a2f8e1d1e1d75_1761734434078.pdf?fn=批准重整计划公告（破1破2号之一）.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 168,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）苏0507破38号",
    "respondent": "苏州江南印象餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）苏0507破38号昆山市艾特玖玖青少年托管有限公司终结裁定",
      "kind": "案件公告",
      "date": "2025-08-20",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=F4F195F611ED74EBAF36098445B41B1F",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 150,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2025）苏0507破38号苏州江南印象餐饮管理有限公司破产清算案裁定书、决定书、公告、通知书、债权申报材料",
      "kind": "案件公告",
      "date": "2025-07-10",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6E76D2B20658B90C452299C4526382D5",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 831,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享江苏省苏州市相城区人民法院公告（2025）苏0507破38号，本院于2025年5月19日裁定受理了申请人〔一名自然人，姓名已隐去〕申请被申请人苏州江南印象餐饮管理有限公司破产清算一案，并依法指定江苏凡创律师事务所担任债务人苏州江南印象餐饮管理有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）渝05破126号",
    "respondent": "重庆新膳源餐饮管理有限责任公司",
    "docs": [
     {
      "title": "（2025）渝05破126号债权申报及一债会公告",
      "kind": "案件公告",
      "date": "2025-04-10",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=60D941A65346C385FE27205CF6DD40C3",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-04-07/债权申报及一债会公告1744008454224.pdf?fn=债权申报及一债会公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 729,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [
        "重庆市第五中级人民法院公告（2025）渝05破126号2025年3月24日，本院作出（2025）渝05破申102号民事裁定书，受理〔一名自然人，姓名已隐去〕对被申请人重庆新膳源餐饮管理有限责任公司的破产清算申请。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）京01破175号",
    "respondent": "北京华餐餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）京01破175号（2025）京01破175号2025-175-华餐-宣破+终结裁定",
      "kind": "裁判文书",
      "date": "2026-05-27",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3de3efc5aeb5443190fc8ff6da05c39c",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/pcajxxw/202605/E9FF1A4872086CBB2744D4EAA709FBC8/3de3efc5aeb5443190fc8ff6da05c39c/3de3efc5aeb5443190fc8ff6da05c39c.pdf?fn=（2025）京01破175号2025-175-华餐-宣破+终结裁定.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 950,
      "petitioner": "creditor_org",
      "petitioner_label": "债权人 · 企业或机构",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true,
       "no_property_to_distribute": true,
       "insufficient_for_expenses": true,
       "no_books": true,
       "nobody_sought_reorganisation": true
      },
      "snippets": {
       "petitioner": [
        "本院于2025年3月27日裁定受理北京利源华厨房设备有限公司申请华餐餐饮管理有限公司（以下简称华餐公司）破产清算一案，并指定北京市环球律师事务所担任华餐公司管理人。"
       ],
       "no_property": [
        "任何财务资料或财产线索，管理人无法对华餐公司依法进行清算。经过管理人调查，华餐公司现有财-1-产无法支付破产费用，该公司无财产可供分配。管理人征询债权人意见，债权人对华餐公司宣告破产并终结破产清算程序未提出异议，且无人申请重整或和解，故管理人依据《中华人",
        "规定，请求本院依法宣告华餐公司破产并终结破产程序。本院认为：《中华人民共和国企业破产法》第四十三条第四款规定，债务人财产不足以清偿破产费用的，管理人应当提请人民法院终结破产程序。人民法院应当自收到请求之日起十五日内裁定终结破产程序，并予以公告。第一百二十条第"
       ],
       "declared": [
        "华餐公司现有财-1-产无法支付破产费用，该公司无财产可供分配。管理人征询债权人意见，债权人对华餐公司宣告破产并终结破产清算程序未提出异议，且无人申请重整或和解，故管理人依据《中华人民共和国企业破产法》第四十三条第四款、"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": [
        "司的管理人员、法定代表人〔已隐去〕，未接管到华餐公司的公章、证照、账册等资料，无法掌握华餐公司的财产状况。因华餐公司及其相关人员未向管理人移交任何财务资料或财产线索，管理人无法对华餐公司依法进行清算。经过管理人调查，华餐公司现有财-1-产无法支付破产费用，该公司无财产可供分配。管理人"
       ]
      }
     },
     {
      "title": "（2025）京01破175号受理公告",
      "kind": "裁判文书",
      "date": "2025-04-14",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=AFF8D70CB6C17D29AB82C1F742AE4DF3",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20250414/ff808081953adeee0196330255c42fe6_1744612513220.pdf?fn=受理公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 789,
      "petitioner": "creditor_org",
      "petitioner_label": "债权人 · 企业或机构",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [
        "北京市第一中级人民法院公告（2025）京01破175号本院于2025年3月27日作出裁定，受理北京利源华厨房设备有限公司申请北京华餐餐饮管理有限公司破产清算一案，并于2025年4月8日指定北京市环球律师事务所为北京华餐餐饮管理有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）浙0483破10号",
    "respondent": "嘉兴甜园蜜语餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）浙0483破10号桐乡市人民法院：（2025）浙0483破10号——嘉兴甜园蜜语餐饮管理有限公司公告（债权申报通知等）",
      "kind": "案件公告",
      "date": "2025-04-22",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=13671119849254912",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 1178,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享浙江省桐乡市人民法院公告(2025)浙0483破10号本院根据〔一名自然人，姓名已隐去〕的申请,于2025年3月24日裁定受理嘉兴甜园蜜语餐饮管理有限公司破产清算一案，并指定由浙江圣文律师事务所担任管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2025）鄂1224破9号",
    "respondent": "湖北盘古鲜生餐饮有限公司",
    "docs": [
     {
      "title": "（2025）鄂1224破9号湖北盘古鲜生餐饮有限公司宣告破产裁定书",
      "kind": "案件公告",
      "date": "2025-03-26",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=0CCA8E2AF97BB0D56357C94970E7BEA5",
      "pdf_url": null,
      "has_text": false,
      "source_text": null,
      "error": "page fetched",
      "chars": null,
      "petitioner": null,
      "petitioner_label": null,
      "flags": {},
      "snippets": null
     }
    ]
   },
   {
    "no": "（2025）粤01破50号",
    "respondent": "广州法麦餐饮管理有限公司",
    "docs": [
     {
      "title": "（2025）粤01破50号广州法麦餐饮管理有限公司宣破公告",
      "kind": "案件公告",
      "date": "2025-03-19",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=06935E4FC349EB89B64711D6DCE94197",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 388,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [
        "总局广州市白云区税务局石井税务所等3户债权人合计〔号码已隐去〕.22元的债权。根据管理人提交的《关于宣告广州法麦餐饮管理有限公司破产的申请》，因管理人未接管到法麦公司的财务账册等资料，无法进行审计。经清产核资，法麦公司的主要财产为银"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）渝05破368号",
    "respondent": "重庆千悦餐饮服务有限公司",
    "docs": [
     {
      "title": "（2024）渝05破368号宣告债务人破产-民事裁定书",
      "kind": "裁判文书",
      "date": "2025-04-22",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=5694A39B08DCDAD4AA5465F8E38B055A",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-04-22/宣告债务人破产-民事裁定书1745305452051.pdf?fn=宣告债务人破产-民事裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2024）渝05破368号受理破产清算申请及申报债权公告",
      "kind": "案件公告",
      "date": "2024-12-31",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=339A71514CD204C81BF2A88303B68D6B",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2024/2024-12-31/受理破产清算申请及申报债权公告1735620395999.pdf?fn=受理破产清算申请及申报债权公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 775,
      "petitioner": "debtor_side",
      "petitioner_label": "债务人一方（清算组或管理人）",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [
        "重庆市第五中级人民法院公告(2024)渝05破368号2024年12月24日，本院作出(2024)渝05破申820号裁定，裁定受理重庆千悦餐饮服务有限公司清算组对重庆千悦餐饮服务有限公司的破产清算申请。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）沪03破994号",
    "respondent": "上海攀木藤餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）沪03破994号终结破产程序-民事裁定书",
      "kind": "裁判文书",
      "date": "2025-05-09",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3042DD5BB8207EDABCCEE853208C670C",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20250509/ff808081965ba5f60196b2860f5e49e8_1746751852382.pdf?fn=终结破产程序-民事裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2024）沪03破994号上海攀木藤餐饮管理有限公司破产清算案-债权申报通知",
      "kind": "案件公告",
      "date": "2024-11-15",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E5FB5833D14920F243DFB1FA9BDD48EF",
      "pdf_url": null,
      "has_text": false,
      "source_text": null,
      "error": "page fetched",
      "chars": null,
      "petitioner": null,
      "petitioner_label": null,
      "flags": {},
      "snippets": null
     }
    ]
   },
   {
    "no": "（2024）沪03破948号",
    "respondent": "上海璟苑餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）沪03破948号终结裁定书",
      "kind": "裁判文书",
      "date": "2025-01-24",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=5D9D687D8072F2554AD995BAB8B23BF4",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20250124/ff8080819414e7ca01949650407510b8_1737688629365.pdf?fn=终结裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2024）沪03破948号受理裁定书",
      "kind": "裁判文书",
      "date": "2025-01-03",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=AAD656E82CB7218A930266835AB6478E",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20250103/ff8080819414e7ca01942b46b4f240c6_1735892841714.pdf?fn=受理裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）桂05破7号",
    "respondent": "北海市守恩餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）桂05破7号申报债权公告",
      "kind": "案件公告",
      "date": "2024-09-29",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=E9C757601B09FEBF0D266D6008512C6F",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2024/2024-09-29/申报债权公告1727595595312.pdf?fn=申报债权公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 740,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "广西壮族自治区北海市中级人民法院公告（2024）桂05破7号本院根据〔一名自然人，姓名已隐去〕的申请，于2024年9月19日裁定受理北海市守恩餐饮管理开发有限公司破产清算一案。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）黔04破17号",
    "respondent": "安顺市怡合园餐饮文化有限公司",
    "docs": [
     {
      "title": "（2024）黔04破17号不足清偿破产费用时宣告债务人破产并终结破产程序用-公告",
      "kind": "案件公告",
      "date": "2025-02-21",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=69803211E5231B36AC9C32CD4E03B49F",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-02-21/不足清偿破产费用时宣告债务人破产并终结破产程序用-公告1740123309442.pdf?fn=不足清偿破产费用时宣告债务人破产并终结破产程序用-公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 483,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "declared_bankrupt": true,
       "insufficient_for_expenses": true,
       "distribution_plan": true,
       "nobody_sought_reorganisation": true
      },
      "snippets": {
       "petitioner": [
        "贵州省安顺市中级人民法院公告(2024)黔04破17号之一2024年9月12日，本院根据〔一名自然人，姓名已隐去〕的申请，裁定受理安顺市怡合园餐饮文化有限公司破产清算一案。"
       ],
       "no_property": [
        "亦无债权人、股东受领。安顺市怡合园餐饮文化有限公司经本院裁定无异议的债权为〔号码已隐去〕.37元，已明显资不抵债，且财产不足以清偿破产费用，更无财产可供本案债权人进行分配。同时，安顺市怡合园餐饮文化有限公司第一次债权人会议上无人提出重整或和解申请。依照《中华"
       ],
       "declared": [
        "和解申请。依照《中华人民共和国企业破产法》第二条、第四十三条之规定，本院于2024年12月25日裁定宣告安顺市怡合园餐饮文化有限公司破产并终结安顺市怡合园餐饮文化有限公司破产程序。特此公告[院印]二〇二四年十二月二十五日"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2024）黔04破17号受理破产清算申请-公告",
      "kind": "案件公告",
      "date": null,
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=BBAD6915EA8492DF7812C6FF77DFB3C4",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2025/2025-02-21/受理破产清算申请-公告1740123310235.pdf?fn=受理破产清算申请-公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 788,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "贵州省安顺市中级人民法院公告（2024）黔04破17号本院于2024年9月12日裁定受理〔一名自然人，姓名已隐去〕对安顺市怡合园餐饮文化有限公司提出的破产清算申请，同时指定贵州辅正律师事务所为安顺市怡合园餐饮文化有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）苏0991破25号",
    "respondent": "盐城聚鑫祥餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）苏0991破25号终结破产程序-民事裁定书",
      "kind": "裁判文书",
      "date": "2024-12-28",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=C385CE525C4D1B9528697099E8958583",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20241228/ff8080819400310b01940c02d89f25f7_1735368300703.pdf?fn=终结破产程序-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 725,
      "petitioner": "debtor_side",
      "petitioner_label": "债务人一方（清算组或管理人）",
      "flags": {
       "declared_bankrupt": true,
       "no_property_to_distribute": true,
       "insufficient_for_expenses": true,
       "no_books": true
      },
      "snippets": {
       "petitioner": [
        "盐城经济技术开发区人民法院民事裁定书（2024）苏0991破25号2024年7月29日，本院根据盐城聚鑫祥餐饮管理有限公司管理人的申请，裁定受理盐城聚鑫祥餐饮管理有限公司破产清算申请一案，并于同日指定江苏国磊律师事务所担任盐城聚鑫祥餐饮管理有限公司管理人。"
       ],
       "no_property": [
        "所担任盐城聚鑫祥餐饮管理有限公司管理人。本院查明：经盐城聚鑫祥餐饮管理有限公司管理人调查，盐城聚鑫祥餐饮管理有限公司名下无财产可供分配。2024年9月12日，盐城聚鑫祥餐饮管理有限公司管理人以债务人财产不足以清偿破产费用为由，申请本院裁定盐城聚鑫祥餐饮管",
        "人调查，盐城聚鑫祥餐饮管理有限公司名下无财产可供分配。2024年9月12日，盐城聚鑫祥餐饮管理有限公司管理人以债务人财产不足以清偿破产费用为由，申请本院裁定盐城聚鑫祥餐饮管理有限公司宣告破产并终结破产程序。本院认为，根据管理人的调查，债务人盐城聚鑫祥餐饮管理"
       ],
       "declared": [
        "鑫祥餐饮管理有限公司管理人以债务人财产不足以清偿破产费用为由，申请本院裁定盐城聚鑫祥餐饮管理有限公司宣告破产并终结破产程序。本院认为，根据管理人的调查，债务人盐城聚鑫祥餐饮管理有限公司的财产不足以清偿破产费用，故管理人"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": [
        "宣告债务人破产并终结破产程序的请求符合法律规定，本院予以准许。本案破产清算过程中，盐城聚鑫祥餐饮管理有限公司的清算义务人未向管理人提供账册，导致管理人无法对盐城聚鑫祥餐饮管理有限公司进行完整清算，根据《最高人民法院关于债权人对人员下落不明或者财产状况不清的债"
       ]
      }
     },
     {
      "title": "（2024）苏0991破25号申报债权及一债会公告",
      "kind": "案件公告",
      "date": "2024-08-06",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=6DA90A299C2A77F80455DCF9DFD6F875",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2024/2024-08-06/申报债权及一债会公告1722933148044.pdf?fn=申报债权及一债会公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 993,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "declared_bankrupt": true,
       "no_books": true,
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [
        "公司清算组。清算组在清理公司资产、编制资产负债表和财产清单后，发现公司财产不足清偿债务，故向本院申请宣告盐城聚鑫祥餐饮管理有限公司破产。为便于开展工作，经本院采用指定方式，依照《最高人民法院关于审理企业破产案件指定管理人的规定》第十五"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": [
        "企业会计凭证、会计账簿、财产状况说明、债务清册、债权清册、有关财务会计报告及公司印章、执照、财产，若因未提供上述材料导致无法清算的，其股东或实际控制人应对盐城聚鑫祥餐饮管理有限公司的债务承担相应的责任。特此公告。盐城经济技术开发区人民法院二〇二四年"
       ]
      }
     }
    ]
   },
   {
    "no": "（2024）黔01破23号",
    "respondent": "贵州省良品餐饮娱乐投资管理有限公司",
    "docs": [
     {
      "title": "（2024）黔01破23号贵州省良品餐饮娱乐投资管理有限公司管理人 债权申报公告",
      "kind": "其他公告",
      "date": "2024-08-06",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=299c368de2c447ca8b8a4d312f71bd7c",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 4022,
      "petitioner": "creditor_org",
      "petitioner_label": "债权人 · 企业或机构",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享贵州省良品餐饮娱乐投资管理有限公司管理人​债权申报公告2024年7月26日，贵州省贵阳市中级人民法院根据中国音像著作权集体管理协会的申请，作出（2024）黔01破申46号《民事裁定书》，裁定受理贵州省良品餐饮娱乐投资管理有限公司破产清算一案。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）苏0923破19号",
    "respondent": "江苏汉坊滋味餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）苏0923破19号江苏汉坊滋味餐饮管理有限公司债权申报及召开债权人会议公告",
      "kind": "债权人会议公告",
      "date": "2024-08-06",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=8382A9A1B47E8837FD3060EE27F9E233",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 728,
      "petitioner": "creditor_government",
      "petitioner_label": "债权人 · 行政机关",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享江苏省阜宁县人民法院公告（2024）苏0923破19号本院根据阜宁县人力资源和社会保障局的申请于2024年7月31日裁定受理对江苏汉坊滋味餐饮管理有限公司的破产清算申请，并于2024年8月6日指定江苏一正律师事务所担任江苏汉坊滋味餐饮管理有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）苏0211破18号",
    "respondent": "无锡天膳餐饮管理有限公司",
    "docs": [
     {
      "title": "（2024）苏0211破18号无锡天膳餐饮管理有限公司宣告破产并终结破产清算程序公告",
      "kind": "案件公告",
      "date": "2025-01-03",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=A5720887EBA9A8D36128FD6A7B5C2492",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 707,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "declared_bankrupt": true,
       "insufficient_for_expenses": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [
        "2月23日，无锡天膳餐饮管理有限公司(以下简称天膳公司)管理人向无锡市滨湖区人民法院提请确认无异议债权,且因天膳公司财产不足以清偿破产费用，请求宣告天公司破产并终结该公司的破产清算程序。经法院查明:经天膳公司管理人核查，已申报的债权总金额为46931.69元",
        ".69元，审查认定的债权总额为46931.69元。目前管理人未接收到天膳公司任何破产财产，法院认为:天膳公司现有破产财产不足以清偿破产费用，符合宣告破产的条件。根据《中华人民共和国企业破产法》第四十三条的规定，债务人财产不足以清偿破产费用的，管理人应当提请人"
       ],
       "declared": [
        "称天膳公司)管理人向无锡市滨湖区人民法院提请确认无异议债权,且因天膳公司财产不足以清偿破产费用，请求宣告天公司破产并终结该公司的破产清算程序。经法院查明:经天膳公司管理人核查，已申报的债权总金额为46931.69元，审查认定的债权总"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2024）沪03破393号",
    "respondent": "宏葡（上海）餐饮有限公司",
    "docs": [
     {
      "title": "（2024）沪03破393号宣破并终结破产程序裁定书",
      "kind": "裁判文书",
      "date": "2024-10-14",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=B17931586EE783512E3A5145CB7BCCEC",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20241014/ff808081928882350192899c99c6043e_1728885594566.pdf?fn=宣破并终结破产程序裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2024）沪03破393号受理裁定书",
      "kind": "裁判文书",
      "date": "2024-10-14",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=2FDBF806E4739817876025F0DF345DA7",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20241014/ff808081928882350192899be034043b_1728885547060.pdf?fn=受理裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2023）苏0105破53号",
    "respondent": "南京民益餐饮管理有限公司",
    "docs": [
     {
      "title": "（2023）苏0105破53号裁定书-终结程序",
      "kind": "裁判文书",
      "date": "2024-02-05",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=01B82292E016FBC1C9F916B38D60FFEB",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2024-02-05/files/1fc2db82799241d794a9dc7c1a71a479?fn=裁定书-终结程序.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 382,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2023）苏0213破90号",
    "respondent": "无锡市金钻朝庭餐饮管理有限公司",
    "docs": [
     {
      "title": "（2023）苏0213破90号金钻朝庭公司-宣破、终结裁定书、公告、确认债权裁定书",
      "kind": "案件公告",
      "date": "2023-12-20",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=C56C44587FE3D64C99EF329E180E7C8F",
      "pdf_url": null,
      "has_text": false,
      "source_text": null,
      "error": "page fetched",
      "chars": null,
      "petitioner": null,
      "petitioner_label": null,
      "flags": {},
      "snippets": null
     }
    ]
   },
   {
    "no": "（2023）沪03破246号",
    "respondent": "上海海沛餐饮管理有限公司",
    "docs": [
     {
      "title": "（2023）沪03破246号终结裁定书",
      "kind": "裁判文书",
      "date": "2024-12-18",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=24B4E44114BCC9D49E23BEF9E81818C6",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20241218/ff80808193b43dd70193d7525cb229db_1734484319410.pdf?fn=终结裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2023）沪03破246号受理裁定书",
      "kind": "裁判文书",
      "date": "2024-12-25",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=B700251F9AFFEAAA23966A2315229C26",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads//writ_entity/6/20241225/ff80808193e1cd3c0193fcd2a4022749_1735113483266.pdf?fn=受理裁定书.pdf",
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 156,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2023）苏0583破137号",
    "respondent": "昆山海沛餐饮管理有限公司",
    "docs": [
     {
      "title": "（2023）苏0583破137号终结破产程序-民事裁定书",
      "kind": "裁判文书",
      "date": "2023-08-01",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=622DDB6741A1A4791DA9B4B8F1A33D4E",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2023-08-01/files/197b96e5cece4d50ac2063443620b375?fn=终结破产程序-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 811,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "no_property_to_distribute": true,
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [
        "理有限公司账户名下的余额将用于垫付破产衍生诉讼所需的诉讼费且该余额并不能足以涵盖该笔诉讼费用，昆山海沛餐饮管理有限公司暂无财产可供分配。本院认为，根据现有证据材料，经管理人依法清算，昆山海沛餐饮管理有限公司暂无财产可供分配，符合破产法规定的终结破产程序的",
        "费用，昆山海沛餐饮管理有限公司暂无财产可供分配。本院认为，根据现有证据材料，经管理人依法清算，昆山海沛餐饮管理有限公司暂无财产可供分配，符合破产法规定的终结破产程序的法定条件，应予以终结破产程序。待后续衍生诉讼裁决生效后且如有可执行到款项时,管理人再予以"
       ],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2023）苏0583破137号债权申报-通知书",
      "kind": "裁判文书",
      "date": "2023-05-06",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=93B6BE61D6C930572695D9817390B11A",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2023-05-06/files/11959edc98a940a39c224c6a991f6c90?fn=债权申报-通知书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 395,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2022）粤03破277号",
    "respondent": "深圳市速来食线下体验餐饮管理有限公司",
    "docs": [
     {
      "title": "（2022）粤03破277号宣告破产并终结破产程序公告",
      "kind": "案件公告",
      "date": "2022-11-11",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=99A3EA08E650AC8B11EB9E7A237C9ABD",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 314,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "declared_bankrupt": true,
       "no_property_to_distribute": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [
        "公司不能清偿到期债务且资产不足以清偿全部债务，符合法定破产条件，依法应当宣告其破产。深圳市速来食线下体验餐饮管理有限公司无财产可供分配，依照《中华人民共和国企业破产法》第二条第一款、第一百零七条、第一百二十条第一款、第三款之规定，本院于2022年11月1"
       ],
       "declared": [
        "市速来食线下体验餐饮管理有限公司不能清偿到期债务且资产不足以清偿全部债务，符合法定破产条件，依法应当宣告其破产。深圳市速来食线下体验餐饮管理有限公司无财产可供分配，依照《中华人民共和国企业破产法》第二条第一款、"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2022）粤03破277号深 圳市速来食线下体验餐饮管理有限公司债权申报公告",
      "kind": "案件公告",
      "date": "2022-06-17",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=424B62C9EACBFE3404BEEE884122AC34",
      "pdf_url": null,
      "has_text": true,
      "source_text": "page",
      "error": null,
      "chars": 474,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {},
      "snippets": {
       "petitioner": [
        "分享广东省深圳市中级人民法院公告（2022）粤03破277号本院根据〔一名自然人，姓名已隐去〕的申请，于2022年06月10日裁定受理深圳市速来食线下体验餐饮管理有限公司破产清算一案，并指定上海市锦天城（深圳）律师事务所为深圳市速来食线下体验餐饮管理有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2021）豫01破61号",
    "respondent": "河南麦乐餐饮管理有限公司",
    "docs": [
     {
      "title": "（2021）豫01破61号认可和解协议并终止和解程序-公告",
      "kind": "案件公告",
      "date": "2021-12-16",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=85B597954833E8AE063102126D7D2543",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2021-12-16/files/6a3df51d63f7437e92216f88ac84c9ee?fn=认可和解协议并终止和解程序-公告.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 175,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {},
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2021）豫01破61号河南麦乐餐饮管理有限公司破产清算案债权申报及第一次债权人会议通知书",
      "kind": "案件公告",
      "date": "2021-07-08",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcgg/ggxq?id=1C5ABF0A8D1C9350CE87015F009DE66C",
      "pdf_url": null,
      "has_text": false,
      "source_text": null,
      "error": "page fetched",
      "chars": null,
      "petitioner": null,
      "petitioner_label": null,
      "flags": {},
      "snippets": null
     }
    ]
   },
   {
    "no": "（2021）苏0508破9号",
    "respondent": "苏州美味聚餐饮管理有限公司",
    "docs": [
     {
      "title": "（2021）苏0508破9号终结破产程序-民事裁定书",
      "kind": "裁判文书",
      "date": "2021-10-20",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=F4ED5D08E04760B52C80D0B7B903BBBA",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2021-10-20/files/50b679bb91f74962b52e38d4ff5ef059?fn=终结破产程序-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 630,
      "petitioner": "not_stated",
      "petitioner_label": "正文没有写明申请人",
      "flags": {
       "distribution_plan": true
      },
      "snippets": {
       "petitioner": [],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2021）苏0508破9号受理破产清算申请后通知已知债权人-通知书",
      "kind": "裁判文书",
      "date": "2021-05-14",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3642BD92A9EE38DA99CDE96232A55B51",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2021-05-14/files/829089908d66456d8ec315819c3a9095?fn=受理破产清算申请后通知已知债权人-通知书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 669,
      "petitioner": "creditor_org",
      "petitioner_label": "债权人 · 企业或机构",
      "flags": {},
      "snippets": {
       "petitioner": [
        "苏州市姑苏区人民法院通知书（2021）苏0508破9号苏州美味聚餐饮管理有限公司全体债权人:本院根据苏州营财投资集团有限公司的申请于2021年5月12日裁定受理苏州美味聚餐饮管理有限公司破产清算一案，并于同日依法指定江苏辰海律师事务所担任苏州美味聚餐饮管理有限公司管理人。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   },
   {
    "no": "（2021）苏0402破4号",
    "respondent": "常州市新福海餐饮服务有限公司",
    "docs": [
     {
      "title": "（2021）苏0402破4号宣告债务人破产-民事裁定书",
      "kind": "裁判文书",
      "date": "2021-09-03",
      "stage": "close",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=3E9DAEF35B35F84E88F3D5884DE42B73",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2021-09-03/files/b638783c41b1455098757cd22eb5d882?fn=宣告债务人破产-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 425,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "declared_bankrupt": true
      },
      "snippets": {
       "petitioner": [
        "江苏省常州市天宁区人民法院民事裁定书（2021）苏0402破4号之一2021年4月20日，本院裁定受理〔一名自然人，姓名已隐去〕对常州市新福海餐饮服务有限公司的破产清算申请。"
       ],
       "no_property": [],
       "declared": [
        "。根据核查的债务人资产情况和债权人申报债权情况，常州市新福海餐饮服务有限公司已严重资不抵债，符合应当宣告破产的条件。依照《中华人民共和国企业破产法》第一百零七条之规定，裁定如下：宣告常州市新福海餐饮服务有限公司破产。本裁定自即日起生效。审审审判"
       ],
       "transfer": [],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     },
     {
      "title": "（2021）苏0402破4号受理债权人的破产清算申请-民事裁定书",
      "kind": "裁判文书",
      "date": "2021-06-05",
      "stage": "accept",
      "url": "https://pccz.court.gov.cn/pcajxxw/pcws/wsxq?id=2E39E1A7B28A5B8690B3AD29A02BCCC5",
      "pdf_url": "https://pccz.court.gov.cn/filedownloads/2021-06-05/files/7115321e93ab4de393deb52302716181?fn=受理债权人的破产清算申请-民事裁定书.pdf",
      "has_text": true,
      "source_text": "pdf",
      "error": null,
      "chars": 1376,
      "petitioner": "creditor_person",
      "petitioner_label": "债权人 · 自然人",
      "flags": {
       "basis_unable_to_pay": true,
       "basis_balance_sheet": true,
       "basis_clearly_lacking": true,
       "transfer_from_enforcement": true
      },
      "snippets": {
       "petitioner": [
        "据此，依照《中华人民共和国企业破产法》第二条第一款、第三条、第七条第二款、第八条、第十条第一款，《最高人民法院关于适用〈中华人民共和国企业破产法〉若干问题的2规定（一）》第一条、第二条、第四条，《最高人民法院关于适用<中华人民共和国民事诉讼法>的解释》第五百一十三条、第五百一十四条之规定，裁定如下：受理〔一名自然人，姓名已隐去〕对常州市新福海餐饮服务有限公司的破产清算申请。"
       ],
       "no_property": [],
       "declared": [],
       "transfer": [
        "意，于2021年3月29日决定将常州市新福海餐饮服务有限公司（以下简称新福海公司）作为被执行人的案件移送破产审查。本院对新福海公司作为被执行人的执行案件移送破产审查一案予以立案，并依法组成合议庭进行审查。新福海公"
       ],
       "stopped": [],
       "accept_date": [],
       "no_books": []
      }
     }
    ]
   }
  ]
 }
};
  if (typeof module === "object" && module.exports) module.exports = stats; else root.EXIT_ARCHIVE_STATS = stats;
})(typeof window !== "undefined" ? window : globalThis);
