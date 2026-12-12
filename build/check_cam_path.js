/* 机位自检：读各诗模块里所有 noFit 分幕机位，检查"镜头是不是一路推近"。
 *
 * 为什么要有这个脚本：
 *   改机位时，人是**一幕一幕**看的 —— 每一幕截一张图，都能说
 *   "这一帧构图对"。可观众看到的是**相邻两幕的差**：
 *   第 4 幕比第 3 幕远 0.18 米，构图各自都对，连起来就是
 *   "镜头推到一半又退回去了"。这个错肉眼在单帧里永远查不出来。
 *
 * 检查三条（针对同一首诗的一组幕）：
 *   ① 方向一致：dist 必须一路减（推近）或一路增（拉远），不许掉头；
 *   ② 步长够：相邻两幕至少差 4%，否则观众感觉"镜头没动"；
 *   ③ 有总位移：首末至少差 12%，否则整首诗等于一个固定机位。
 *
 * 用法：node build/check_cam_path.js [poem.js 或单文件 HTML]
 * 退出码 0 = 全过，1 = 有问题。
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const files = process.argv.length > 2 ? process.argv.slice(2) :
  JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8')).poems
    .map(poem => path.join(root, 'poems', poem.id, 'poem.js'));

/* 每幕的 pose 里带 noFit，就是"人为定距"的幕 —— 这类机位最容易各调各的、
   调成一个不单调的序列。fit 出来的机位（不带 noFit）由 fitCamera 兜底，
   方向天然一致，不在这里管。 */
/* ⚠️ 两列的先后：dist:[A,B] 里 A 是**竖屏**、B 是**横屏**
   （overviewPose 写的是 pp.dist[portrait?0:1]，竖屏取第 0 个）。
   这个脚本以前把 A 当横屏、还只检一列 —— 两列数值几乎相等时看不出毛病，
   竖屏那列一旦单独调过（望天门山 3.6 → 6.0），检的就是另一套数了。
   现在两列都检，各自报告。 */
const COLS = [
  { key: 'land', name: '横屏', idx: 1 },
  { key: 'port', name: '竖屏', idx: 0 },
];

let bad = 0;
files.forEach(file => {
  const label = path.relative(root, file);
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const hits = [];
  lines.forEach((ln, i) => {
    if (!/noFit\s*:\s*true/.test(ln)) return;
    /* dist 可能和 noFit 同一行，也可能在前一行 */
    const ctx = lines.slice(Math.max(0, i - 2), i + 1).join(' ');
    const m = [...ctx.matchAll(/dist\s*:\s*\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]/g)].at(-1);
    if (m) hits.push({ line: i + 1, d: [+m[1], +m[2]] });
  });

  /* 按行号分组：同一首诗的几幕挨在一起，隔得远的算另一首 */
  const groups = [];
  for (const h of hits) {
    const g = groups[groups.length - 1];
    if (!g || h.line - g[g.length - 1].line > 150) groups.push([h]);
    else g.push(h);
  }

  groups.forEach((g, gi) => {
    if (g.length < 2) return;
    const base = label + ' · 第 ' + (gi + 1) + ' 组（行 ' + g[0].line + '–' + g[g.length - 1].line + '）';
    COLS.forEach((col) => {
      const seq = g.map((x) => x.d[col.idx]);
      const label = base + ' ' + col.name;
      checkSeq(seq, label);
    });
  });
});

console.log(bad ? '\n有 ' + bad + ' 组机位序列不通过。' : '\n全部通过。');
process.exit(bad ? 1 : 0);

function checkSeq(seq, label) {
  const dir = Math.sign(seq[seq.length - 1] - seq[0]);
  const errs = [];

  if (dir === 0) errs.push('首末机位一样远：' + seq.join(' → '));

  for (let i = 1; i < seq.length; i++) {
    const d = seq[i] - seq[i - 1];
    if (Math.sign(d) !== dir && d !== 0) {
      errs.push('第 ' + i + '→' + (i + 1) + ' 幕掉头了：' + seq[i - 1] + ' → ' + seq[i] +
        (d > 0 ? '（镜头往后退了 ' + d.toFixed(2) + ' 米）' : '（镜头往前冲了 ' + (-d).toFixed(2) + ' 米）'));
    } else if (Math.abs(d) / seq[i - 1] < 0.04) {
      errs.push('第 ' + i + '→' + (i + 1) + ' 幕几乎没动：' + seq[i - 1] + ' → ' + seq[i] +
        '（' + (Math.abs(d) / seq[i - 1] * 100).toFixed(1) + '%，低于 4%）');
    }
  }
  const span = Math.abs(seq[seq.length - 1] - seq[0]) / Math.max(seq[0], seq[seq.length - 1]);
  if (errs.length === 0 && span < 0.12) errs.push('整组总位移只有 ' + (span * 100).toFixed(1) + '%（低于 12%），等于没动');

  if (errs.length) {
    bad++;
    console.log('✗ ' + label + '  ' + seq.join(' → '));
    errs.forEach((e) => console.log('    · ' + e));
  } else {
    console.log('✓ ' + label + '  ' + seq.join(' → ') + '  （总位移 ' + (span * 100).toFixed(0) + '%）');
  }
}

console.log(bad ? '\n有 ' + bad + ' 组机位序列不通过。' : '\n全部通过。');
process.exit(bad ? 1 : 0);
