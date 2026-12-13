# 可视化生成

`build_film.py` 从 `evidence/stats-summary.json` 生成倒闭统计的短片：

```bash
python3 tools/visuals/build_film.py
```

依赖 Pillow 与 ffmpeg。输出到 `assets/film/`：`stats-film.mp4`（1440×810、30fps、20 秒、无音轨）、
`stats-film-poster.jpg`、`stats-film.zh.vtt`。中间帧在 `assets/film/frames/`，不入库。

数字全部从 `stats-summary.json` 读取，脚本里不写死；画面逐帧标注基数与来源。
改动数据后重跑 `node tools/build-stats.js`，再重跑本脚本，短片与页面才会一致。
