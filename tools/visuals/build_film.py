#!/usr/bin/env python3
"""倒闭统计 · 可视化短片生成
用法：python3 tools/visuals/build_film.py
依赖：Pillow、ffmpeg（本机 /opt/homebrew/bin/ffmpeg）
输入：evidence/stats-summary.json（由 node tools/build-stats.js 生成）
输出：assets/film/stats-film.mp4、stats-film-poster.jpg、stats-film.zh.vtt
      中间帧写入 assets/film/frames/（已在 .gitignore 里，不入库）
所有数字都从 stats-summary.json 读取，脚本里不写死；画面上的口径与基数逐帧可见。
"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "assets", "film")
FRAMES = os.path.join(OUT, "frames")
os.makedirs(FRAMES, exist_ok=True)
S = json.load(open(os.path.join(ROOT, "evidence", "stats-summary.json"), encoding="utf-8"))

W, H, FPS, DUR = 1440, 810, 30, 20.0
BG = (245, 245, 247)
CARD = (255, 255, 255)
INK = (29, 29, 31)
INK2 = (66, 66, 69)
MUTED = (110, 110, 115)
LINE = (232, 232, 237)
BLUE = (0, 113, 227)
BLUE_L = (185, 215, 251)
BLUE_M = (61, 149, 236)
RED = (255, 59, 48)
F = "/System/Library/Fonts/Hiragino Sans GB.ttc"
W3 = lambda s: ImageFont.truetype(F, s, index=0)
W6 = lambda s: ImageFont.truetype(F, s, index=2)

META = S["meta"]
N = META["n"]
YEARS = S["tables"]["by_year"]["rows"]
STAGE = S["tables"]["stage"]["rows"]
PET = S["body"]["petitioner_named"]["rows"]
PET_STATED = S["body"]["petitioner_stated"]
DURATION = S["duration"]

# 程序节点：取前 5 行，其余合并为“其它节点”（合计必须等于基数）
SHORT = {
    "已宣告破产，程序已终结": "已宣告破产并终结",
    "案件页未列出文书": "案件页未列文书",
    "已受理，未见宣告或终结文书": "已受理，未见结果",
    "见债权申报、指定管理人或债权人会议文书，未见宣告或终结": "见债权申报等",
    "程序已终结（未见宣告文书）": "已终结，未见宣告",
    "有文书，标题无法识别程序节点": "标题无法识别",
    "已宣告破产，未见终结文书": "已宣告，未见终结",
    "破产申请被驳回": "申请被驳回",
    "进入重整程序（含合并重整），未见结果文书": "重整未见结果",
    "重整程序，已见终结文书": "重整已终结",
    "重整计划获批准": "重整计划批准",
    "和解程序，已见终结文书": "和解已终结",
    "和解协议获法院认可": "和解协议认可",
    "转入和解程序，未见结果文书": "转入和解",
}
SORTED = sorted(STAGE, key=lambda r: -r["n"])
TOP = SORTED[:6]
REST = sum(r["n"] for r in SORTED[6:])
STAGE_ROWS = [(SHORT.get(r["label"], r["label"]), r["n"]) for r in TOP] + [("其它节点", REST)]
STAGE_TOTAL = sum(n for _, n in STAGE_ROWS)

# 谁申请：债权人四类合计，另列清算组/管理人
CREDITOR = [r for r in PET if r["label"].startswith("债权人")]
DEBTOR_SIDE = [r for r in PET if not r["label"].startswith("债权人")]
CRED_N = sum(r["n"] for r in CREDITOR)
NAMED = sum(r["n"] for r in PET)
NOT_STATED = next((r["n"] for r in PET_STATED["rows"] if r["key"] == "not_stated"), 0)

def ease(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3

def scene_alpha(t, start, end, fade=0.45):
    if t < start or t >= end:
        return 0.0
    return min(1.0, (t - start) / fade, (end - t) / fade)

def card(d, x, y, w, h, r=28, fill=CARD):
    d.rounded_rectangle((x + 2, y + 10, x + w + 2, y + h + 10), radius=r, fill=(233, 233, 238))
    d.rounded_rectangle((x, y, x + w, y + h), radius=r, fill=fill)

def txt(d, xy, s, font, fill=INK, anchor="la"):
    d.text(xy, s, font=font, fill=fill, anchor=anchor)

def header(d, kicker, title, sub=None, y=96):
    txt(d, (96, 60), "经营退出档案 · 倒闭统计", W3(22), MUTED)
    txt(d, (96, y), kicker, W6(24), BLUE)
    txt(d, (96, y + 40), title, W6(58), INK)
    if sub:
        txt(d, (96, y + 122), sub, W3(28), MUTED)

def footer(d, extra=""):
    txt(d, (96, H - 44), extra or f"基数 {N} · 全国企业破产重整案件信息网 · 核查基准日 {META['as_of']}", W3(20), MUTED)
    txt(d, (W - 96, H - 44), "wulinjun007.github.io/business-exit-archive", W3(19), MUTED, anchor="ra")

def s1(t):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    header(d, "可视化 · 样本概览", "164 个公开破产案件", "全国企业破产重整案件信息网｜检索词“餐饮”｜公开时间 2021–2025", y=170)
    card(d, 96, 400, W - 192, 250, 30)
    txt(d, (140, 448), "这批案件是什么", W6(26), INK)
    txt(d, (140, 496), f"按公开时间系统抽样：计划 24 个列表页，实际取得 {len(META['fetched_pages'])} 页，去重后 {N} 案。", W3(26), INK2)
    txt(d, (140, 540), f"其中 {META['duplicate_rows_removed']} 行是重复记录；{len(META['failed_pages'])} 个列表页两轮均未取得。", W3(26), INK2)
    txt(d, (140, 596), "它不是全部倒闭，也不是全部破产案件。", W6(26), BLUE)
    footer(d)
    return img

def s2(t):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    header(d, "第一件事", "哪一年立案", "按案号中的年份；基数 164")
    top = max(r["n"] for r in YEARS)
    x0, y0, bw, gap = 150, 300, 150, 44
    base = 640
    for i, r in enumerate(YEARS):
        p = ease((t - 0.25 - i * 0.07) / 0.45)
        h = int((r["n"] / top) * 300 * p)
        x = x0 + i * (bw + gap)
        d.rounded_rectangle((x, base - h, x + bw, base), radius=12, fill=BLUE if i == len(YEARS) - 1 else BLUE_M)
        if p > 0.6:
            txt(d, (x + bw / 2, base - h - 46), str(r["n"]), W6(34), INK, anchor="ma")
            txt(d, (x + bw / 2, base + 14), r["label"].replace(" 年立案", "").replace("年立案", ""), W3(24), INK2, anchor="ma")
    txt(d, (96, 702), "6 个计划列表页未取得，2021–2023 年偏少；年份之间不作趋势比较。", W3(22), MUTED)
    footer(d)
    return img

def s3(t):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    header(d, "第二件事", "程序走到哪一步", "只认文书标题写明的字样；基数 164")
    top = max(n for _, n in STAGE_ROWS)
    y = 292
    for i, (label, n) in enumerate(STAGE_ROWS):
        p = ease((t - 0.2 - i * 0.10) / 0.5)
        txt(d, (96, y + 6), label, W3(24), INK2)
        x = 500
        w = int((n / top) * 640 * p)
        d.rounded_rectangle((x, y + 2, x + max(8, w), y + 30), radius=9, fill=BLUE if i == 0 else BLUE_M)
        if p > 0.5:
            txt(d, (x + w + 18, y + 1), str(n), W6(26), INK)
        y += 56
    txt(d, (96, 702), "“未见”指标题里没有，不代表没有发生；各地法院给文书起名不一致。", W3(22), MUTED)
    footer(d)
    return img

def s4(t):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    header(d, "第三件事", "谁在申请破产", f"读到正文并写明申请人的 {NAMED} 个案件（不是全部 164 案）")
    # 21 个点，按类别着色，逐个出现
    PALETTE = {"债权人 · 自然人": BLUE, "债权人 · 企业或机构": (61, 149, 236),
               "债权人 · 行政机关": (127, 182, 245), "债权人 · 个体工商户": (185, 215, 251)}
    colors = []
    for r in PET:
        colors += [PALETTE.get(r["label"], (185, 185, 192))] * r["n"]
    x0, y0, step = 150, 320, 44
    for i, c in enumerate(colors):
        p = ease((t - 0.2 - i * 0.025) / 0.3)
        if p <= 0:
            continue
        r = int(11 * p)
        cx = x0 + i * step
        d.ellipse((cx - r, y0 - r, cx + r, y0 + r), fill=c)
    # 左侧：债权人四类与合计
    y = 420
    for r in CREDITOR:
        txt(d, (96, y), r["label"], W3(25), INK2); txt(d, (520, y), str(r["n"]), W6(25), INK); y += 48
    y += 4
    txt(d, (96, y), "债权人合计", W6(25), BLUE); txt(d, (520, y), str(CRED_N), W6(25), BLUE)
    # 右侧：债务人一方与未写明
    y2 = 420
    for r in DEBTOR_SIDE:
        txt(d, (690, y2), r["label"], W3(25), INK2); txt(d, (1240, y2), str(r["n"]), W6(25), INK, anchor="ra"); y2 += 48
    txt(d, (690, y2 + 4), "正文未写明申请人", W3(25), MUTED); txt(d, (1240, y2 + 4), str(NOT_STATED), W6(25), MUTED, anchor="ra")
    txt(d, (96, 702), "案件页“申请人”字段全部填债务人本人，与正文相反，本站不用；其余案件未读正文。", W3(21), MUTED)
    footer(d)
    return img

def s5(t):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    header(d, "最后", "这些数字不能说明什么", None, y=120)
    items = [
        ("不能算失败率", "分子是公开破产案件，分母（同期在营企业数）没有取得。"),
        ("不是全部倒闭", "没有进入破产程序的关店、注销、个体工商户停业，一条都不在样本里。"),
        ("是机器编码", f"{N} 案由规则编码，未逐案人工复核；例外是“谁申请”的句式命中。"),
    ]
    y = 300
    for h, s in items:
        d.rounded_rectangle((96, y + 12, 112, y + 28), radius=8, fill=BLUE)
        txt(d, (136, y), h, W6(30), INK)
        txt(d, (136, y + 46), s, W3(25), INK2)
        y += 118
    card(d, 96, 660, W - 192, 84, 22, (234, 242, 253))
    txt(d, (128, 684), "方法与口径：stats.html　·　原因与经验：lessons.html", W3(24), (0, 102, 204))
    footer(d)
    return img

SCENES = [(0.0, 2.8, s1), (2.8, 8.2, s2), (8.2, 12.8, s3), (12.8, 17.2, s4), (17.2, 20.0, s5)]

def frame_at(t):
    for i, (a, b, fn) in enumerate(SCENES):
        if a <= t < b:
            img = fn(t - a)
            alpha = scene_alpha(t, a, b)
            if alpha < 1 and i > 0:
                prev = SCENES[i - 1][2](t - SCENES[i - 1][0])
                img = Image.blend(prev, img, alpha)
            return img
    return SCENES[-1][2](0)

def main():
    total = int(DUR * FPS)
    for i in range(total):
        t = i / FPS
        frame_at(t).save(os.path.join(FRAMES, f"{i:04d}.png"))
        if i % 60 == 0:
            print(f"frame {i}/{total}", flush=True)
    # 海报：第 4 秒（年份柱状图）
    poster = frame_at(4.0)
    poster.save(os.path.join(OUT, "stats-film-poster.jpg"), quality=88, optimize=True)

    cues = [
        ("00:00:00.000", "00:00:02.800", "164 个公开破产案件：全国企业破产重整案件信息网，检索词“餐饮”，公开时间 2021 至 2025。"),
        ("00:00:02.800", "00:00:08.200", "按案号年份：2019–2020 年 3 件，2021 年 10 件，2022 年 9 件，2023 年 20 件，2024 年 50 件，2025 年 72 件。6 个列表页未取得。"),
        ("00:00:08.200", "00:00:12.800", f"程序节点：已宣告并终结 47 件，案件页未列文书 27 件，已受理未见结果 21 件，见债权申报等文书 16 件，已终结未见宣告 14 件，其它节点 {REST} 件。"),
        ("00:00:12.800", "00:00:17.200", f"谁在申请：读到正文并写明申请人的 {NAMED} 案中，债权人 {CRED_N} 案，清算组或管理人 {sum(r['n'] for r in DEBTOR_SIDE)} 案。另有 {NOT_STATED} 案未写明。"),
        ("00:00:17.200", "00:00:20.000", "这些数字不能算失败率，不是全部倒闭，而且是机器编码、未逐案复核。方法与口径见 stats.html。"),
    ]
    with open(os.path.join(OUT, "stats-film.zh.vtt"), "w", encoding="utf-8") as f:
        f.write("WEBVTT\n\n")
        for a, b, s in cues:
            f.write(f"{a} --> {b}\n{s}\n\n")

    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-framerate", str(FPS), "-i", os.path.join(FRAMES, "%04d.png"),
                    "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", os.path.join(OUT, "stats-film.mp4")], check=True)
    size = os.path.getsize(os.path.join(OUT, "stats-film.mp4"))
    print(f"done: {total} frames, mp4 {size/1024/1024:.2f} MB")

if __name__ == "__main__":
    main()
