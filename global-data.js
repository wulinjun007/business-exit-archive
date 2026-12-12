/* 全球参照数据（生成/整理自逐条实测；字段见 docs/03-data-dictionary.md）
   每条：id, category, name_zh, name_original, publisher, jurisdiction, url, final_url, http_status,
   verified_at, status, access, what, cannot, relevance, quote, license, stars, last_pushed, archived */
(function (root) {
  const meta = {
    verified_at: "2026-12-13",
    note: "仅列实际打开过页面并读到内容的条目；打不开或需要登录的照实标注。不凭记忆补数字。",
  };
  const items = [];
  if (typeof module === "object" && module.exports) module.exports = { meta, items };
  else root.EXIT_GLOBAL = { meta, items };
})(typeof window !== "undefined" ? window : globalThis);
