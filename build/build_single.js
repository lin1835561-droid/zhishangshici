/* =========================================================
   【按钮 2】一键生成单文件离线分享版 HTML（可按年级、按单首、或全集）
   用法：
     node build/build_single.js --all
     node build/build_single.js --grade=三年级上
     node build/build_single.js --grade=四年级上
     node build/build_single.js --poems=shanxing,wangtianmen
   输出：dist/share/纸上山河-<标签>.html（双击/粘贴路径即开，不联网）
   ========================================================= */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'dist', 'share');
fs.mkdirSync(OUT_DIR, { recursive: true });

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog.json'), 'utf8'));

// 解析参数
const args = process.argv.slice(2);
let selected = catalog.poems;
let label = '全集';

const gradeArg = args.find(a => a.startsWith('--grade='));
const poemsArg = args.find(a => a.startsWith('--poems='));
if (gradeArg) {
  const g = gradeArg.slice('--grade='.length).trim();
  const grade = g.replace(/册$/u, '');
  selected = catalog.poems.filter(p => p.grade === grade || p.grade.startsWith(grade) || String(p.gradeNum) === grade);
  label = g;
} else if (poemsArg) {
  const ids = poemsArg.slice('--poems='.length).split(',').map(s => s.trim()).filter(Boolean);
  selected = ids.map(id => catalog.poems.find(p => p.id === id)).filter(Boolean);
  label = selected.map(p => p.title).join('-');
}

if (!selected.length) {
  console.error('✗ 没有匹配到任何古诗，请检查 --grade 或 --poems 参数。');
  process.exit(1);
}

function toDataUrl(relPath) {
  const full = path.join(ROOT, relPath.replace(/^\.\//, ''));
  const ext = path.extname(full).toLowerCase();
  const mime = ext === '.webp' ? 'image/webp'
             : ext === '.png'  ? 'image/png'
             : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg'
             : ext === '.mp3'  ? 'audio/mpeg'
             : 'application/octet-stream';
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:${mime};base64,${b64}`;
}

// 1. 读取轻壳
const html = fs.readFileSync(path.join(ROOT, 'core', 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'core', 'style.css'), 'utf8');
const threeJs = fs.readFileSync(path.join(ROOT, 'core', 'vendor', 'three.min.js'), 'utf8');
let engineJs = fs.readFileSync(path.join(ROOT, 'core', 'engine.js'), 'utf8');
engineJs = engineJs.replace(/"(\.\/core\/assets\/[^"]+\.(?:webp|png|jpg|jpeg))"/g, (_, rel) => {
  return JSON.stringify(toDataUrl(rel));
});

// 2. 逐首内联，避免全集的 base64 字符串同时驻留内存。
function poemScript(poem) {
  const source = fs.readFileSync(path.join(ROOT, 'poems', poem.id, 'poem.js'), 'utf8');
  const inline = source.replace(/"(\.\/poems\/[^"]+\.(?:webp|png|jpg|jpeg|mp3))"/g, (_, rel) => {
    return JSON.stringify(toDataUrl(rel));
  });
  return '<script>\n/* === poem: ' + poem.id + ' === */\n' + inline + '\n</script>\n';
}

const filteredCatalog = { ...catalog, poems: selected };
const shell = html.replace(
  '<link rel="stylesheet" href="./core/style.css">',
  () => '<style>\n' + css + '\n</style>'
);
const scripts = /<script src="\.\/core\/vendor\/three\.min\.js"><\/script>\s*<script src="\.\/core\/engine\.js"><\/script>/;
const scriptSlot = scripts.exec(shell);
if (!scriptSlot) throw new Error('离线版入口缺少脚本插槽');

const outPath = path.join(OUT_DIR, '纸上山河-' + label + '.html');
const temporaryPath = outPath + '.' + process.pid + '.tmp';
const prelude = '<script>\nwindow.__ZSSR_CATALOG__ = ' + JSON.stringify(filteredCatalog) +
  ';\nwindow.__ZSSR_MODS__ = {};\nwindow.__ZSSR_REGISTER__ = function(id, mod){ window.__ZSSR_MODS__[id] = mod; };\n</script>\n';

let bytes;
try {
  const file = fs.openSync(temporaryPath, 'wx');
  try {
    fs.writeFileSync(file, shell.slice(0, scriptSlot.index), 'utf8');
    fs.writeFileSync(file, prelude, 'utf8');
    fs.writeFileSync(file, '<script>\n' + threeJs + '\n</script>\n', 'utf8');
    for (const poem of selected) fs.writeFileSync(file, poemScript(poem), 'utf8');
    fs.writeFileSync(file, '<script>\n' + engineJs + '\n</script>', 'utf8');
    fs.writeFileSync(file, shell.slice(scriptSlot.index + scriptSlot[0].length), 'utf8');
    bytes = fs.fstatSync(file).size;
  } finally {
    fs.closeSync(file);
  }
  fs.renameSync(temporaryPath, outPath);
} finally {
  fs.rmSync(temporaryPath, { force: true });
}
console.log(`✓ 单文件离线分享版已生成：${outPath}`);
console.log(`  包含 ${selected.length} 首：${selected.map(p => p.title).join('、')}`);
console.log(`  文件大小：${(bytes / 1024 / 1024).toFixed(2)} MB`);
