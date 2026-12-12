#!/usr/bin/env node
/* 经营退出档案 · 断链检查
 * 用法：node tools/linkcheck.js
 *
 * 逐个访问数据里登记的每个链接（来源页、文书 PDF、来源目录站点），低频串行（间隔 1.2 秒）。
 * 用系统 curl 发请求：部分政府站点与 Node 自带 TLS 栈不兼容，curl 可以正常访问。
 * 只取响应头与前 2 KB，不保存文件。瞬时错误（5xx、超时）隔 5 秒重试一次。
 * 结果写入 evidence/linkcheck.json。
 *
 * 三种结果：
 *   可达            2xx / 3xx
 *   不可达          4xx（除下述）或两次都失败 —— 需要人工处理并在页面上标注
 *   已知受限        来源目录里标记了 link_expect = "blocked" 的站点：对脚本访问设限是已知条件，不当作死链
 */
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const data = require("../data.js");

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const targets = [];
for (const s of data.sources) for (const u of [s.url, s.pdf_url]) if (u) targets.push({ url: u, ref: s.id, expect: null });
for (const c of data.catalog) if (c.url) targets.push({ url: c.url, ref: c.id, expect: c.link_expect || null });

function curl(url) {
  return new Promise((resolve) => {
    execFile("curl", ["-s", "-k", "-L", "--max-time", "20", "-A", UA, "-e", "https://pccz.court.gov.cn/", "-r", "0-2047",
      "-o", "/dev/null", "-w", "%{http_code}\t%{content_type}\t%{size_download}\t%{url_effective}", url],
      { maxBuffer: 1024 * 1024 }, (err, stdout) => {
        if (err && !stdout) return resolve({ ok: false, status: 0, error: err.code === 28 ? "超时" : err.message.slice(0, 80) });
        const [status, type, size, finalUrl] = String(stdout).split("\t");
        resolve({ ok: Number(status) >= 200 && Number(status) < 400, status: Number(status), type: (type || "").split(";")[0], firstChunkBytes: Number(size), finalUrl });
      });
  });
}

(async () => {
  const results = [];
  for (const t of targets) {
    let r = await curl(t.url);
    const transient = !r.ok && (r.status >= 500 || r.status === 0);
    if (transient) { await new Promise((res) => setTimeout(res, 5000)); const r2 = await curl(t.url); r2.retried = true; r = r2.ok ? r2 : { ...r2, firstTry: r }; }
    const verdict = r.ok ? "可达" : t.expect === "blocked" ? "已知受限" : "不可达";
    results.push({ ref: t.ref, url: t.url, verdict, ...r });
    console.log(`${verdict.padEnd(4, "　")}  ${String(r.status).padEnd(4)} ${t.ref.padEnd(7)} ${(r.type || "").padEnd(24)} ${t.url.slice(0, 96)}${r.error ? "  " + r.error : ""}${r.retried ? "  （已重试）" : ""}`);
    await new Promise((res) => setTimeout(res, 1200));
  }
  const count = (v) => results.filter((x) => x.verdict === v).length;
  const report = { as_of: data.meta.as_of, checked_at: new Date().toISOString(), total: results.length,
    ok: count("可达"), blocked: count("已知受限"), failed: count("不可达"),
    note: "“已知受限”表示该站点对脚本访问设限是已记录的访问条件（需真人与验证码），不等于死链；“不可达”需要人工处理。",
    results };
  fs.mkdirSync(path.join(__dirname, "..", "evidence"), { recursive: true });
  fs.writeFileSync(path.join(__dirname, "..", "evidence", "linkcheck.json"), JSON.stringify(report, null, 1) + "\n");
  console.log(`\n链接检查：共 ${results.length} 个，可达 ${report.ok}，已知受限 ${report.blocked}，不可达 ${report.failed}；报告写入 evidence/linkcheck.json`);
  process.exit(report.failed ? 1 : 0);
})();
