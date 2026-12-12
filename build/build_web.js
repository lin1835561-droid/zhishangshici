/* =========================================================
   【按钮 1】输出托管服务器静态版（支持按需加载 + 增量上传清单）
   用法：node build/build_web.js
   输出：dist/web/（整目录可传静态服务器；每次运行会打印新增/变更文件清单）
   ========================================================= */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist', 'web');
const MANIFEST_PATH = path.join(OUT, '.deploy-manifest.json');

function sha1(buf) {
  return crypto.createHash('sha1').update(buf).digest('hex').slice(0, 12);
}

function copyTree(src, dst, relBase, filesMap) {
  if (!fs.existsSync(src)) return;
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      copyTree(path.join(src, name), path.join(dst, name), path.posix.join(relBase, name), filesMap);
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const buf = fs.readFileSync(src);
    fs.writeFileSync(dst, buf);
    filesMap[relBase] = { hash: sha1(buf), bytes: buf.length };
  }
}

const prev = fs.existsSync(MANIFEST_PATH) ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) : {};
const cur = {};

fs.mkdirSync(OUT, { recursive: true });

// 1. 入口壳 index.html 放根目录
copyTree(path.join(ROOT, 'core', 'index.html'), path.join(OUT, 'index.html'), 'index.html', cur);
// 2. 公共引擎与样式
copyTree(path.join(ROOT, 'core', 'style.css'), path.join(OUT, 'core', 'style.css'), 'core/style.css', cur);
copyTree(path.join(ROOT, 'core', 'engine.js'), path.join(OUT, 'core', 'engine.js'), 'core/engine.js', cur);
copyTree(path.join(ROOT, 'core', 'vendor'), path.join(OUT, 'core', 'vendor'), 'core/vendor', cur);
copyTree(path.join(ROOT, 'core', 'assets'), path.join(OUT, 'core', 'assets'), 'core/assets', cur);
// 3. 1~6 年级总目录
copyTree(path.join(ROOT, 'catalog.json'), path.join(OUT, 'catalog.json'), 'catalog.json', cur);
// 4. 所有独立诗文件夹
copyTree(path.join(ROOT, 'poems'), path.join(OUT, 'poems'), 'poems', cur);

// 统计增量变化
const changed = [];
let totalBytes = 0;
let deltaBytes = 0;
for (const [rel, info] of Object.entries(cur)) {
  totalBytes += info.bytes;
  if (!prev[rel] || prev[rel].hash !== info.hash) {
    changed.push({ rel, bytes: info.bytes, isNew: !prev[rel] });
    deltaBytes += info.bytes;
  }
}

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(cur, null, 2) + '\n', 'utf8');

console.log(`\n✓ 服务器静态版已生成：${OUT}`);
console.log(`  总文件数：${Object.keys(cur).length} 个，总大小：${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
const coreBytes = (cur['index.html']?.bytes || 0) + (cur['core/style.css']?.bytes || 0)
  + (cur['core/engine.js']?.bytes || 0) + (cur['catalog.json']?.bytes || 0);
console.log(`  微信首屏轻壳（不含 three.min.js）：${(coreBytes / 1024).toFixed(1)} KB`);

if (changed.length === 0) {
  console.log('  本次无变更文件，无需上传。');
} else {
  console.log(`\n  本次增量上传清单（共 ${changed.length} 个文件，${(deltaBytes / 1024).toFixed(1)} KB）：`);
  changed.slice(0, 25).forEach(c => {
    console.log(`    ${c.isNew ? '[新增]' : '[更新]'} ${c.rel} (${(c.bytes / 1024).toFixed(1)} KB)`);
  });
  if (changed.length > 25) console.log(`    ... 其余 ${changed.length - 25} 个文件`);
}
