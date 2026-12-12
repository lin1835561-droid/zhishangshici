window.addEventListener('error', function(e){
  var el = document.getElementById('err');
  if(!el) return;
  el.style.display = 'block';
  el.textContent = 'JS ERROR: ' + (e.message || e) + ' @' + (e.lineno || '?');
});

(function(){
'use strict';
const T = THREE;
const QS = new URLSearchParams(location.search);
const STILL = QS.has('still');
/* 调试：把运行期错误直接画在页面上（只在 ?dbg=1 时挂，别让用户看见红条） */
if(QS.has('dbg')) window.addEventListener('error', ev=>{
  const d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;top:0;z-index:999999;background:#a00;color:#fff;font:13px monospace;padding:10px;max-width:100%;white-space:pre-wrap';
  d.textContent='ERR: '+ev.message+'\n@'+ev.lineno+':'+ev.colno;
  document.body.appendChild(d);
});
// 调试用：把动画时钟往前拨 N 毫秒，便于对比两帧验证"到底动没动"
const SEEK = parseFloat(QS.get('seek')||'0')||0;
// 调试用：锁死镜头，只看画面里各层自己动没动
const NOCAM = QS.has('nocam');
/* 调试静音：?mute，或 ?speed≠1（快放截图时不该出声）。
   ★ 必须定义在**主引擎这一层**。它原来只写在 XM 那个 IIFE 里面，
   而 speakOne() 在主引擎作用域 —— 一点 ▶ 就
   `ReferenceError: MUTE is not defined`，整条朗读链路直接断掉。
   因为所有截图都走 ?tour / ?p 直达、从不点播放，这个错一直没暴露。 */
const MUTE = QS.has('mute') || (+(QS.get('speed')||1))!==1;
/* 调试用：把动画时钟钉死在这一毫秒（?t=1200）。
   截图随页面加载时间漂移，只有钉死时钟才能逐像素比较"两帧是不是同一秒"。 */
const T_FIX = QS.has('t') ? parseFloat(QS.get('t'))||0 : null;
/* 调试用：人影涂成品红（?figdbg）。
   量"人到底几个像素高"不能靠肉眼估截图 —— 它是个暗色剪影，压在深色石阶上，
   目测误差比它本身还大。涂成品红之后数像素，才知道该把 WALK_H 调到多少。 */
const FIGDBG = QS.has('figdbg');
/* 调试用：固定随机种子。纸纹全靠 Math.random 生成，两次加载的斑点位置不同，
   截图就没法逐像素比较"到底动没动"。加 ?det=1 之后两次加载完全一致。 */
if(QS.has('det')){
  let _s=20261119;
  Math.random=function(){ _s=(_s*1664525+1013904223)>>>0; return _s/4294967296; };
}

/* =========================================================
   0. 基础工具
   ========================================================= */
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeOut=t=>1-Math.pow(1-t,3);
let _seed=20261119;
function rnd(a,b){ if(a===undefined) return Math.random(); if(b===undefined) return a*Math.random(); return a+Math.random()*(b-a); }
function nrnd(a,b){ return a+(b-a)*Math.random(); }

/* =========================================================
   1. 纹理工厂
   ========================================================= */
const MAXTEX=1024;
function newCanvas(w,h){ const c=document.createElement('canvas'); c.width=Math.round(w); c.height=Math.round(h); return c; }
function canvasTex(c, srgb=true){
  const t=new T.CanvasTexture(c);
  t.anisotropy=8;
  if(srgb) t.colorSpace=T.SRGBColorSpace;
  t.needsUpdate=true;
  return t;
}
/* 纸片底边的"接页"处理。
   真实立体书里，背板是**插进书页**的：底边不压暗、又是一条刀切的直线时，
   三片纸的底会在书页上拼成一根笔直的横杠 —— 一眼是"一块板立在纸上"。
   这里做两件事：底边 5% 内压暗（纸插进缝里那点阴影），
   再抹掉 1~4px 做成不齐的剪口（真纸没有数学直线）。 */
function seamBottom(x, cw, ch){
  /* 压暗只作用在已有像素上（source-atop），不会凭空多出一块黑 */
  x.save();
  x.globalCompositeOperation='source-atop';
  const g=x.createLinearGradient(0,ch*0.945,0,ch);
  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(0.55,'rgba(0,0,0,0.070)');
  g.addColorStop(1,'rgba(0,0,0,0.215)');
  x.fillStyle=g; x.fillRect(0,ch*0.94,cw,ch*0.06+1);
  x.restore();
  /* 剪口：起伏必须是"低频慢波 + 毛刺"。每列独立随机会出来一把梳子（踩过）。 */
  const h1=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
  const N=Math.max(2, Math.round(ch*0.006));
  x.save();
  x.globalCompositeOperation='destination-out';
  for(let i=0;i<cw;i++){
    const slow=0.5+0.5*Math.sin(i*0.035+1.7);
    const d=1+N*(0.30*slow+0.70*h1(i*0.37));
    x.fillRect(i, ch-d, 1, d+1);
  }
  x.restore();
}

function raggedSides(x, cw, ch, sides){
  /* 生图切片按几何裁过的地方会留下**一条笔直的竖边**（右崖右侧：模型自作主张
     在海面那边画了一片天，只好裁掉；左侧是原图的边缘，也是一刀切）。
     直线边在纸雕里读成"一块板的断面"，不是"纸的撕口"。
     只动最外 3.5% 的列，用低频慢波 + 毛刺 —— 逐列纯随机会出来一把梳子。
     sides：字符串，含 'L' 就撕左缘、含 'R' 就撕右缘。 */
  const h1=(i)=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
  const amp=Math.max(2, cw*0.035);
  x.save();
  x.globalCompositeOperation='destination-out';
  for(let j=0;j<ch;j++){
    const slow=0.5+0.5*Math.sin(j*0.011+2.1);
    const dR=amp*(0.30*slow+0.70*h1(j*0.53));
    const dL=amp*(0.30*slow+0.70*h1(j*0.61+7.3));
    if(sides.indexOf('R')>=0) x.fillRect(cw-dR, j, dR+1, 1);
    if(sides.indexOf('L')>=0) x.fillRect(0, j, dL+1, 1);
  }
  x.restore();
}

/* 图片贴图：先用小 canvas 占位，图片到了再画进去。
   这样建层流程不用改成异步，动画/热点全都不受影响。 */
function texFromImage(src, asw, ash, flat, res, seam, ragged){
  // 尺寸一开始就定死（按层的宽高比）。中途改 canvas 尺寸，
  // CanvasTexture 不会重新上传，贴图就是空的——踩过一次。
  // res：贴图长边。默认 640（手画感够用）；生图切片给 1000，纸纹别糊。
  const cw=res||640;
  const ch=Math.max(64, Math.round(cw*ash/asw));
  const c=newCanvas(cw,ch);
  const x=c.getContext('2d');
  const tex=canvasTex(c);
  const im=new Image();
  im.onload=()=>{
    x.clearRect(0,0,cw,ch);
    x.drawImage(im,0,0,cw,ch);
    if(flat){
      /* 瀑布"做平"。
         这张 AI 图上有上百条细丝，密到任何叠加层都被淹没 ——
         之前水丝、水舌全看不见，根子在这里。
         纸雕的瀑布本来就该是**一整片平纸**，只留淡淡的竖向压纹。
         把颜色往白推，对比压到四成，动效才有地方显出来。 */
      const img=x.getImageData(0,0,cw,ch), d=img.data;
      for(let i=0;i<d.length;i+=4){
        if(d[i+3]<8) continue;
        d[i]  =Math.min(255, 250-(250-d[i]  )*0.74);
        d[i+1]=Math.min(255, 251-(251-d[i+1])*0.74);
        d[i+2]=Math.min(255, 252-(252-d[i+2])*0.74);
      }
      x.putImageData(img,0,0);
    }
    if(seam) seamBottom(x,cw,ch);
    if(ragged) raggedSides(x,cw,ch,ragged);
    tex.needsUpdate=true;
  };
  im.onerror=()=>{ console.warn('贴图加载失败', src); };
  im.src=src;
  return tex;
}

/* 纸片投影贴图：把一张切片压成"模糊的纯黑剪影"。
   立体书里每层纸都会在下层纸上落一道软影 —— 那道影才是"这里有层纸"的证据。
   真投影开不得：九片间距只有 40mm，影子会互相叠成一团黑（试过，全黑）。
   所以把这道影自己烤出来：先模糊该层的 alpha 轮廓，再用 source-in 刷成纯黑，
   留下的就是轮廓形状的黑影，贴在本层后面错开一点点即可。 */
function shadowTexFrom(src, asw, ash, blurPx){
  const cw=300;                                   // 影子是糊的，300 够，也省显存
  const ch=Math.max(24, Math.round(cw*ash/asw));
  const c=newCanvas(cw,ch);
  const x=c.getContext('2d');
  const tex=canvasTex(c,false);                   // 纯黑不需要 sRGB 转换
  const im=new Image();
  im.onload=()=>{
    x.clearRect(0,0,cw,ch);
    const b=blurPx||Math.max(2.5, cw*0.010);
    try{ x.filter='blur('+b.toFixed(1)+'px)'; }catch(e){}
    x.drawImage(im,0,0,cw,ch);
    try{ x.filter='none'; }catch(e){}
    x.globalCompositeOperation='source-in';       // 只保留 alpha，颜色一律刷黑
    x.fillStyle='#000';
    x.fillRect(0,0,cw,ch);
    x.globalCompositeOperation='source-over';
    tex.needsUpdate=true;
  };
  im.onerror=()=>{};
  im.src=src;
  return tex;
}

/* 拼底卡：把同一张图的几条横带按原图坐标叠回一整张。
   为什么要拼：天空/远山/水面在生图里是**一整张纸**。把它们切开、
   各自立在 z 上，那两条裁切线就变成了纸边 —— 屏幕上是一条笔直的接缝，
   真人剪纸没有这种边。拼回一张，接缝就消失了。 */
function texComposite(parts, W, seam){
  /* 画布按原图比例建：宽 W，高 = 1080 行 × (W/1536)。
     一开始写成固定 1080 高、坐标却按原图像素算，两张卡片的比例就对不上，
     水被压扁、底下还空出一截（截图里那条"断开的横带"就是这么来的）。 */
  const s=W/1536;
  const H=Math.round(1080*s);
  const c=newCanvas(W, H);
  const x=c.getContext('2d');
  const tex=canvasTex(c);
  let left=parts.length;
  parts.forEach(p=>{
    const im=new Image();
    im.onload=()=>{
      /* 每条带按它自己的长宽比画，底边对齐原图的 y —— 不能拉伸，
         拉伸 4% 就会让月亮、山脊在两张纸上错开。 */
      const h=W*im.height/im.width;
      const bottom=H-(1024-p.bottom)*s;
      x.drawImage(im, 0, bottom-h, W, h);
      /* 底边处理必须等**全部**横带都画完再做：三条带是异步加载的，
         每来一条就抹一次边，底边会被越抹越深。 */
      if(seam && --left===0) seamBottom(x,W,H);
      tex.needsUpdate=true;
    };
    im.src=p.src;
  });
  return tex;
}

function vgrad(x,y0,y1,c0,c1){
  const g=x.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,c0); g.addColorStop(1,c1); return g;
}
function rgrad(x,cx,cy,r,c0,c1){
  const g=x.createRadialGradient(cx,cy,0,cx,cy,r);
  g.addColorStop(0,c0); g.addColorStop(1,c1); return g;
}
function vgradH(x,x0,x1,c0,c1){
  const g=x.createLinearGradient(x0,0,x1,0);
  g.addColorStop(0,c0); g.addColorStop(1,c1); return g;
}

/* ——— 宣纸/卡纸底纹 ——— */
function paperBase(x,W,H,base,tint){
  x.fillStyle=base; x.fillRect(0,0,W,H);
  // 大块深浅不匀
  for(let i=0;i<26;i++){
    const cx=rnd(0,W), cy=rnd(0,H), r=rnd(W*0.1,W*0.42);
    x.fillStyle=tint;
    x.globalAlpha=nrnd(0.012,0.05);
    x.beginPath(); x.arc(cx,cy,r,0,6.2832); x.fill();
  }
  x.globalAlpha=1;
  // 帘纹（纸浆的细横纹）
  x.strokeStyle='rgba(120,100,70,.05)';
  for(let y=0;y<H;y+=rnd(2.2,4.4)){
    x.lineWidth=rnd(0.6,1.5);
    x.beginPath(); x.moveTo(0,y); x.lineTo(W,y+nrnd(-1,1)); x.stroke();
  }
  // 纤维
  for(let i=0;i<Math.round(W*H/900);i++){
    const px=rnd(0,W), py=rnd(0,H), len=rnd(3,16), a=rnd(0,6.2832);
    x.strokeStyle=Math.random()<.5?'rgba(255,255,255,.22)':'rgba(140,118,86,.13)';
    x.lineWidth=nrnd(0.5,1.2);
    x.beginPath(); x.moveTo(px,py);
    x.lineTo(px+Math.cos(a)*len, py+Math.sin(a)*len); x.stroke();
  }
  // 细颗粒
  for(let i=0;i<W*H/1600;i++){
    x.fillStyle=Math.random()<.5?'rgba(255,255,255,.3)':'rgba(120,100,72,.12)';
    x.fillRect(rnd(0,W),rnd(0,H),1,1);
  }
}

/* ——— 桌面：胡桃木 ——— */
function makeWood(){
  const W=1024,H=1024, c=newCanvas(W,H), x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,W*0.2,H);
  g.addColorStop(0,'#7d5740'); g.addColorStop(.45,'#6d4a34'); g.addColorStop(1,'#573523');
  x.fillStyle=g; x.fillRect(0,0,W,H);

  // 长条纹
  for(let i=0;i<210;i++){
    const y=rnd(-20,H+20), amp=rnd(4,26), th=nrnd(1,7), a=nrnd(0.03,0.12);
    const dark=Math.random()<.62;
    x.strokeStyle=dark?`rgba(38,18,8,${a})`:`rgba(148,104,70,${a*0.7})`;
    x.lineWidth=th;
    x.beginPath();
    x.moveTo(-10,y);
    x.bezierCurveTo(W*0.3,y+amp, W*0.62,y-amp, W+10,y+rnd(-8,8));
    x.stroke();
  }
  /* 几道宽的深色带：原来 9 道、alpha .16、宽到 34px，在斜看的桌面上
     放大成一杠一杠的横条，比书还抢眼。减到 5 道、压到 .09，让它退到后面去。 */
  for(let i=0;i<5;i++){
    const y=rnd(0,H);
    x.strokeStyle='rgba(32,14,6,.09)'; x.lineWidth=rnd(8,20);
    x.beginPath(); x.moveTo(-10,y);
    x.bezierCurveTo(W*.35,y+rnd(6,20), W*.7,y-rnd(6,20), W+10,y); x.stroke();
  }
  // 木节
  for(let i=0;i<4;i++){
    const cx=rnd(80,W-80), cy=rnd(80,H-80), r=rnd(16,34);
    for(let k=0;k<7;k++){
      x.strokeStyle=`rgba(38,18,8,${nrnd(.05,.13)})`; x.lineWidth=nrnd(1,3);
      x.beginPath(); x.ellipse(cx,cy,r*(0.35+k*0.16),r*(0.12+k*0.07),nrnd(-.2,.2),0,6.2832); x.stroke();
    }
  }
  // 清漆反光
  const sh=x.createLinearGradient(0,0,W,H);
  sh.addColorStop(0,'rgba(255,220,180,.05)');
  sh.addColorStop(.5,'rgba(255,220,180,0)');
  sh.addColorStop(1,'rgba(255,220,180,.035)');
  x.fillStyle=sh; x.fillRect(0,0,W,H);

  const t=canvasTex(c);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.repeat.set(2.6,1.8);
  return t;
}

/* ——— 书的页口（一叠纸的侧面） ——— */
function makePageEdge(){
  const W=8,H=512, c=newCanvas(W,H), x=c.getContext('2d');
  x.fillStyle='#efe4c9'; x.fillRect(0,0,W,H);
  for(let y=0;y<H;y+=rnd(1.6,3.2)){
    x.fillStyle=`rgba(${Math.round(rnd(150,185))},${Math.round(rnd(128,160))},${Math.round(rnd(96,124))},${nrnd(.14,.4)})`;
    x.fillRect(0,y,W,rnd(0.6,1.4));
  }
  return canvasTex(c);
}

/* ——— 封面布纹 ——— */
function makeCover(){
  const W=256,H=256, c=newCanvas(W,H), x=c.getContext('2d');
  x.fillStyle='#23443a'; x.fillRect(0,0,W,H);
  for(let i=0;i<W*H/6;i++){
    x.fillStyle=Math.random()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';
    x.fillRect(rnd(0,W),rnd(0,H),1.6,1.6);
  }
  for(let i=0;i<40;i++){
    x.strokeStyle='rgba(255,255,255,.03)'; x.lineWidth=1;
    x.beginPath(); x.moveTo(0,rnd(0,H)); x.lineTo(W,rnd(0,H)); x.stroke();
  }
  const t=canvasTex(c); t.wrapS=t.wrapT=T.RepeatWrapping; t.repeat.set(3,3); return t;
}

/* ——— 尺子刻度 ——— */
function makeRuler(){
  const W=512,H=64, c=newCanvas(W,H), x=c.getContext('2d');
  x.fillStyle='#e8d9a6'; x.fillRect(0,0,W,H);
  x.fillStyle='rgba(120,96,48,.16)';
  for(let i=0;i<200;i++) x.fillRect(rnd(0,W),rnd(0,H),rnd(4,26),1);
  x.strokeStyle='rgba(58,44,20,.62)';
  for(let i=0;i<=50;i++){
    const px=8+i*(W-16)/50, tall=i%5===0?16:9;
    x.lineWidth=i%5===0?1.5:1;
    x.beginPath(); x.moveTo(px,H-3); x.lineTo(px,H-3-tall); x.stroke();
  }
  return canvasTex(c);
}

/* =========================================================
   2. 剪纸绘制工具（白模切边是灵魂）
   ========================================================= */
function smoothClosed(x, pts, tension){
  const n=pts.length;
  x.beginPath();
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  let m=mid(pts[n-1],pts[0]);
  x.moveTo(m[0],m[1]);
  for(let i=0;i<n;i++){
    const p=pts[i], q=pts[(i+1)%n], mm=mid(p,q);
    x.quadraticCurveTo(p[0],p[1],mm[0],mm[1]);
  }
  x.closePath();
}
// 抖动的圆团（云/树冠/石头都用它）
function blobPts(cx,cy,rx,ry,n,jit){
  const pts=[];
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2;
    const k=1+(Math.random()*2-1)*jit;
    pts.push([cx+Math.cos(a)*rx*k, cy+Math.sin(a)*ry*k]);
  }
  return pts;
}
/* 白模切：先描一圈白（纸边留白），再填内色——白边自然露在外面 */
function dieCut(x, pathFn, o){
  // 纸厚：先在轮廓外侧铺出白边，再压一层刀口暗边，最后填色
  const rim = o.rim===undefined ? 8 : o.rim;
  x.save();
  if(rim>0){
    x.lineJoin='round'; x.lineCap='round';
    x.strokeStyle = o.rimColor || '#fffdf6';
    x.lineWidth = rim*2;
    pathFn(x); x.stroke();
  }
  x.restore();
  x.save();
  pathFn(x);
  x.fillStyle = o.fill || '#eee';
  x.fill();
  x.restore();
  // 刀口暗边：贴着轮廓内侧一条 1~2px 的深色，模拟纸的侧面
  if(o.edge!==false){
    x.save();
    x.lineJoin='round';
    pathFn(x);
    x.strokeStyle = o.edgeColor || 'rgba(96,74,50,.30)';
    x.lineWidth = Math.max(1.2, rim*0.30);
    x.stroke();
    x.restore();
  }
}
function clipTo(x, pathFn, fn){
  x.save(); pathFn(x); x.clip(); fn(x); x.restore();
}
function speckles(x,W,H,color,n,rmin,rmax,alpha){
  x.fillStyle=color;
  for(let i=0;i<n;i++){
    x.globalAlpha=nrnd(alpha*0.4,alpha);
    x.beginPath(); x.arc(rnd(0,W),rnd(0,H),rnd(rmin,rmax),0,6.2832); x.fill();
  }
  x.globalAlpha=1;
}
function streaksV(x,W,H,color,n,wmin,wmax,amin,amax){
  x.strokeStyle=color;
  for(let i=0;i<n;i++){
    const px=rnd(0,W);
    x.globalAlpha=nrnd(amin,amax);
    x.lineWidth=nrnd(wmin,wmax);
    x.beginPath();
    x.moveTo(px,-10);
    x.bezierCurveTo(px+nrnd(-8,8),H*0.35, px+nrnd(-12,12),H*0.7, px+nrnd(-16,16),H+10);
    x.stroke();
  }
  x.globalAlpha=1;
}

/* =========================================================
   3. 纸雕造型
   ========================================================= */
/* 生成后抠好的纸雕贴图（base64 内联，避免额外请求与跨域） */
/* 剪纸芦苇（生图 → 白底抠图 → 裁边）。按技能铁律：植物/动物这类
   "眼睛一看就能认出的形状"不许手写路径 —— 手画的芦苇是几根铁丝。 */

/* 瀑布：AI 出的纸雕水帘（绿幕抠底后按层比例重整）。
   换掉原来那套程序化水丝——线条再密也是"画出来的"，骗不过眼睛；
   真正的纸雕靠的是每一片纸的厚度和投影。 */

const PAL={
  /* 背景山：厚重的青绿，当"暗部"用，别跟前景抢亮度 */
  mint:'#63b394', teal:'#2b6f5c', tealD:'#1a4f41',
  /* 中景远山：亮青，比背景亮两档，才有前后 */
  farL:'#cdeee2', far:'#6cc4a6',
  /* 植被：饱和的黄绿（暖），跟背景的冷青绿分开 */
  green:'#a5d96c', greenD:'#4f9f3e', greenL:'#c8ea93',
  /* 水：冷青蓝 */
  aqua:'#a8dde8', aquaL:'#ddf3f6', foam:'#ffffff',
  pink:'#f0c8e4', pinkL:'#f8e0f2',
  /* 石：偏蓝灰 */
  rock:'#d2dee8', rockD:'#9db3c4',
  cream:'#f7f1e0', sun:'#f8eec6', sunR:'#f0cf7f',
  ink:'#3d4f46', red:'#b8352c'
};

/* ——— 背景背板：浅天 + 三道远山，做成"远景"而不是一块色板 ——— */
function drawDome(x,W,H){
  const path=xx=>{
    xx.beginPath();
    xx.moveTo(0,H);
    xx.lineTo(0,H*0.46);
    // 左肩 → 主峰 → 鞍部 → 次峰 → 右肩（左高右低，不是对称的拱门）
    xx.bezierCurveTo(W*0.04,H*0.30, W*0.12,H*0.17, W*0.24,H*0.145);
    xx.bezierCurveTo(W*0.33,H*0.128, W*0.385,H*0.185, W*0.44,H*0.215);
    xx.bezierCurveTo(W*0.50,H*0.248, W*0.565,H*0.205, W*0.635,H*0.232);
    xx.bezierCurveTo(W*0.72,H*0.265, W*0.80,H*0.315, W*0.885,H*0.355);
    xx.bezierCurveTo(W*0.94,H*0.382, W*0.97,H*0.405, W,H*0.43);
    xx.lineTo(W,H);
    xx.closePath();
  };
  dieCut(x,path,{rim:W*0.005,fill:'#f6e2c2'});

  clipTo(x,path,()=>{
    /* 1) 天：夕照。上偏金，中段转暮紫，贴山际泛青——这是全诗的时辰 */
    let sky=x.createLinearGradient(0,0,0,H*0.74);
    sky.addColorStop(0,   '#f9e2b0');
    sky.addColorStop(0.34,'#f3c893');
    sky.addColorStop(0.62,'#dda2ae');
    sky.addColorStop(0.84,'#b98fc0');
    sky.addColorStop(1,   '#8f9fc0');
    x.fillStyle=sky; x.fillRect(0,0,W,H);

    /* 2) 落日：低悬在左肩山脊后，是"日照"的太阳 */
    x.save();
    x.fillStyle=rgrad(x,W*0.255,H*0.315,W*0.115,'rgba(255,248,214,1)','rgba(255,226,160,0)');
    x.fillRect(0,0,W,H);
    x.fillStyle=rgrad(x,W*0.255,H*0.315,W*0.040,'#fffdf0','rgba(255,246,214,0)');
    x.fillRect(0,0,W,H);
    // 落日把周围的天染成暖橘
    x.fillStyle=rgrad(x,W*0.255,H*0.315,W*0.34,'rgba(255,196,120,.30)','rgba(255,196,120,0)');
    x.fillRect(0,0,W,H);
    x.restore();

    /* 2b) 天上疏星：为"银河落九天"埋一笔，入夜的感觉 */
    x.save();
    for(let i=0;i<26;i++){
      const px=rnd(W*0.05,W*0.95), py=rnd(H*0.02,H*0.30);
      const a=nrnd(.30,.85), r=nrnd(0.9,2.4);
      x.fillStyle='rgba(255,252,235,'+a.toFixed(2)+')';
      x.beginPath(); x.arc(px,py,r,0,6.2832); x.fill();
    }
    x.restore();

    /* 3) 三道远山：明度一层压一层，这是纵深感的全部来源 */
    const ridgeFill=(baseY,amp,seed,c0,c1)=>{
      x.beginPath(); x.moveTo(0,H);
      const n=8;
      const pt=k=>[W*(k/n), H*baseY - H*amp*(Math.sin(k*1.55+seed)*0.72+Math.sin(k*2.9+seed*1.7)*0.28)];
      x.lineTo(pt(0)[0], pt(0)[1]);
      for(let k=1;k<=n;k++){ const q=pt(k); x.lineTo(q[0],q[1]); }
      x.lineTo(W,H); x.closePath();
      x.fillStyle=vgrad(x,H*baseY,H,c0,c1);
      x.fill();
      return pt;
    };
    // 远：被夕阳照到的山肩，暖白
    let p1=ridgeFill(0.415,0.062,0.2,'#fff3dd','#e8c8ae');
    // 中：山体过渡，暖灰转青
    ridgeFill(0.505,0.055,2.1,'#d3b8b4','#9aa8b4');
    // 近：背光的深青绿（压住底，把白瀑布衬出来）
    ridgeFill(0.615,0.048,3.9,'#5e8a7e','#2f5d54');

    /* 4) 最远一道山的雪线亮边 */
    x.save();
    x.globalAlpha=.85; x.strokeStyle='#ffffff'; x.lineWidth=W*0.0045; x.lineCap='round';
    x.beginPath();
    for(let k=0;k<=8;k++){ const q=p1(k); k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]); }
    x.stroke();
    x.restore();

    /* 5) 云：白为主 + 一点粉（参考里就有粉云），压在山脊线上 */
    const cloud=(cx,cy,rw,color,alpha)=>{
      x.save(); x.globalAlpha=alpha; x.fillStyle=color;
      x.beginPath();
      for(let i=0;i<5;i++){
        const t=(i/4-0.5);
        x.moveTo(W*cx+t*rw+rw*0.17, H*cy);
        x.arc(W*cx+t*rw, H*cy+H*nrnd(-0.004,0.004), rw*nrnd(0.15,0.22), 0, 6.2832);
      }
      x.fill(); x.restore();
    };
    cloud(0.13,0.30,0.30,'#fff6e4',.95);
    cloud(0.40,0.135,0.34,'#fff2dd',.88);
    cloud(0.66,0.245,0.26,'#f3d2e4',.86);
    cloud(0.86,0.335,0.22,'#fff4e2',.90);
    cloud(0.30,0.415,0.28,'#e4c2dc',.62);

    /* 6) 纸面颗粒 */
    speckles(x,W,H,'#ffffff',300,1.1,3.2,.22);
    speckles(x,W,H,'#2c6f5c',160,1.3,3.6,.10);
  });
}

/* ——— 内层远山（更浅，制造纵深） ——— */
function drawFar(x,W,H){
  const path=xx=>{
    xx.beginPath();
    xx.moveTo(0,H);
    xx.lineTo(0,H*0.74);
    xx.quadraticCurveTo(W*0.08,H*0.44, W*0.18,H*0.40);
    xx.quadraticCurveTo(W*0.26,H*0.36, W*0.32,H*0.52);
    xx.quadraticCurveTo(W*0.40,H*0.70, W*0.48,H*0.50);
    xx.quadraticCurveTo(W*0.55,H*0.32, W*0.62,H*0.44);
    xx.quadraticCurveTo(W*0.70,H*0.60, W*0.78,H*0.38);
    xx.quadraticCurveTo(W*0.86,H*0.26, W*0.94,H*0.46);
    xx.quadraticCurveTo(W*0.98,H*0.56, W,H*0.52);
    xx.lineTo(W,H); xx.closePath();
  };
  dieCut(x,path,{rim:W*0.009,fill:vgrad(x,H*0.3,H,PAL.farL,PAL.far)});
  clipTo(x,path,()=>{
    x.globalAlpha=.62;
    x.fillStyle='#9ddcc4';
    for(let i=0;i<10;i++){
      smoothClosed(x, blobPts(W*nrnd(0.05,0.95),H*nrnd(0.62,0.98),W*nrnd(0.04,0.1),H*nrnd(0.05,0.12),8,.3));
      x.fill();
    }
    x.globalAlpha=1;
    speckles(x,W,H,'#ffffff',190,1,3,.35);
    x.fillStyle=vgrad(x,H*0.5,H,'rgba(46,130,108,0)','rgba(38,112,94,.40)');
    x.fillRect(0,0,W,H);
  });
}

/* 取一组形体的并集，只在外轮廓描一道白——这是"一张纸"和"一串球"的分界线 */
function smoothClosedAdd(x, pts){
  const n=pts.length;
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  let m=mid(pts[n-1],pts[0]);
  x.moveTo(m[0],m[1]);
  for(let i=0;i<n;i++){
    const p=pts[i], q=pts[(i+1)%n], mm=mid(p,q);
    x.quadraticCurveTo(p[0],p[1],mm[0],mm[1]);
  }
  x.closePath();
}
function unionPath(x, groups){
  x.beginPath();
  groups.forEach(pts=>smoothClosedAdd(x,pts));
}
function dieCutUnion(x, W, H, drawFills, o){
  const A=newCanvas(W,H), ax=A.getContext('2d');
  drawFills(ax);
  const B=newCanvas(W,H), bx=B.getContext('2d');
  bx.drawImage(A,0,0);
  bx.globalCompositeOperation='source-in';
  bx.fillStyle=o.rimColor||'#fffdf6';
  bx.fillRect(0,0,W,H);
  const r=Math.max(2, o.rim||8), N=22;
  for(let i=0;i<N;i++){
    const a=i/N*Math.PI*2;
    x.drawImage(B, Math.round(Math.cos(a)*r), Math.round(Math.sin(a)*r));
  }
  x.drawImage(A,0,0);
}

/* ——— 瀑布：全诗的主角。要"挂"得住、落得下、砸得响 ———
   三段结构：① 顶端发光接天（疑是银河落九天）
             ② 中段上窄下宽、竖向水丝（遥看瀑布挂前川 / 飞流直下三千尺）
             ③ 底端散开水花，砸进河面（把上下接住，不能断） */
function drawFall(x,W,H){
  // 轮廓：出水口窄（0.40~0.60），落到底部略散（0.24~0.76）
  /* 边缘要"被水冲出来"的不规则：每一节的偏移都不一样，
     但首尾锚死，否则整体会歪。 */
  const N=16;
  const left=[], right=[];
  for(let i=0;i<=N;i++){
    const t=i/N;
    const jag = (i===0||i===N) ? 0 : rnd(-0.020,0.020);
    left.push([ 0.400 + (0.230-0.400)*t + jag, t]);
    right.push([0.600 + (0.770-0.600)*t - jag*0.8, t]);
  }
  /* 顶部不是一条平线：做成山口被岩石咬开的缺口，
     水从缝里涌出来，才不像"插了一块白板" */
  const crown=[
    [0.401,0.000],[0.428,0.016],[0.452,0.003],[0.474,0.024],
    [0.498,0.001],[0.520,0.021],[0.546,0.005],[0.572,0.018],[0.599,0.000]
  ];
  const outline = crown.concat(left.slice(1)).concat(right.slice().reverse());
  const path=xx=>{
    xx.beginPath();
    outline.forEach((p,k)=> k? xx.lineTo(W*p[0],H*p[1]) : xx.moveTo(W*p[0],H*p[1]));
    xx.closePath();
  };

  dieCut(x,path,{rim:W*0.020,fill:'#ffffff'});

  clipTo(x,path,()=>{
    // 底子：通体亮白，越往下越冷（水的颜色）
    x.fillStyle=vgrad(x,0,H,'#ffffff','#cfecf4');
    x.fillRect(0,0,W,H);

    // 中段：一层薄薄的青，水才有"体"
    x.fillStyle=vgrad(x,H*0.30,H*0.96,'rgba(198,232,240,0)','rgba(150,206,220,.72)');
    x.fillRect(0,0,W,H);

    /* 横向的浓淡带：真瀑布不是一块均匀的白，
       水层有厚有薄，隔着看就是一条条横的明暗。 */
    for(let i=0;i<26;i++){
      const y0=H*nrnd(-0.05,1.0), hh=H*nrnd(0.012,0.055);
      const dark = i%2===0;
      x.fillStyle = dark ? 'rgba(150,202,216,'+rnd(0.05,0.16).toFixed(2)+')'
                         : 'rgba(255,255,255,'+rnd(0.12,0.34).toFixed(2)+')';
      x.fillRect(0,y0,W,hh);
    }

    // 竖向水丝：密、细、长短不一——这一层决定它是"水"还是"白布"
    for(let i=0;i<420;i++){
      const sx=rnd(W*0.20,W*0.80);
      const y0=rnd(-H*0.06,H*0.88);
      const len=rnd(H*0.10,H*0.50);
      const dark = i%4===0;
      x.strokeStyle = dark ? 'rgba(112,176,196,'+rnd(0.16,0.44).toFixed(2)+')'
                           : 'rgba(255,255,255,'+rnd(0.40,0.92).toFixed(2)+')';
      x.lineWidth=rnd(0.9,3.4);
      x.beginPath();
      x.moveTo(sx,y0);
      x.bezierCurveTo(sx+rnd(-5,5), y0+len*0.38, sx+rnd(-6,6), y0+len*0.74, sx+rnd(-4,4), y0+len);
      x.stroke();
    }

    // 两侧压暗：水帘有厚度，边缘不该和中间一样亮
    x.fillStyle=vgradH(x,W*0.18,W*0.40,'rgba(120,178,196,.42)','rgba(120,178,196,0)');
    x.fillRect(0,0,W*0.44,H);
    x.fillStyle=vgradH(x,W*0.60,W*0.82,'rgba(120,178,196,0)','rgba(120,178,196,.42)');
    x.fillRect(W*0.56,0,W*0.44,H);

    // 顶端：融进天光。这是"疑是银河落九天"的全部依据——看不到源头
    x.fillStyle=vgrad(x,0,H*0.20,'rgba(255,255,255,1)','rgba(255,255,255,0)');
    x.fillRect(0,0,W,H);
    x.fillStyle=rgrad(x,W*0.5,H*0.02,W*0.34,'rgba(255,252,238,.52)','rgba(255,252,238,0)');
    x.fillRect(0,0,W,H);

    // 水口：一道横的亮带，把"出水口"交代清楚
    x.fillStyle='rgba(255,255,255,.95)';
    x.fillRect(W*0.36,H*0.005,W*0.28,H*0.012);

    speckles(x,W,H,'#ffffff',110,1.0,2.6,.34);
  });

  /* 底部：砸进河面。水花必须是横向铺开的，才能把瀑布和河连成一体 */
  const splash=xx=>{
    xx.beginPath();
    xx.moveTo(W*0.06,H*1.02);
    xx.quadraticCurveTo(W*0.10,H*0.925, W*0.24,H*0.945);
    xx.quadraticCurveTo(W*0.34,H*0.900, W*0.44,H*0.935);
    xx.quadraticCurveTo(W*0.52,H*0.888, W*0.60,H*0.935);
    xx.quadraticCurveTo(W*0.70,H*0.902, W*0.78,H*0.945);
    xx.quadraticCurveTo(W*0.92,H*0.928, W*0.96,H*1.02);
    xx.closePath();
  };
  dieCut(x,splash,{rim:W*0.014,fill:vgrad(x,H*0.88,H*1.02,'#ffffff','#dff2f7')});
  clipTo(x,splash,()=>{
    // 水花里的细碎气泡
    for(let i=0;i<80;i++){
      const px=rnd(W*0.08,W*0.94), py=rnd(H*0.90,H*1.01);
      x.strokeStyle='rgba(158,204,218,'+rnd(0.20,0.50).toFixed(2)+')';
      x.lineWidth=W*nrnd(0.003,0.008);
      x.beginPath(); x.arc(px,py,W*nrnd(0.006,0.022),0,6.2832); x.stroke();
    }
    // 横向的浪线
    x.strokeStyle='rgba(255,255,255,.9)'; x.lineWidth=W*0.008;
    for(let i=0;i<4;i++){
      const yy=H*(0.955+i*0.016);
      x.beginPath();
      x.moveTo(W*0.12,yy);
      x.quadraticCurveTo(W*0.5,yy-H*0.010, W*0.90,yy);
      x.stroke();
    }
  });

  /* 水汽：砸起来的一团白雾，柔边，向上散开 */
  for(let i=0;i<14;i++){
    const px=W*nrnd(0.18,0.84), py=H*nrnd(0.90,0.98);
    const r=W*nrnd(0.07,0.15);
    const g=x.createRadialGradient(px,py,0,px,py,r);
    g.addColorStop(0,'rgba(255,255,255,.62)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=g; x.beginPath(); x.arc(px,py,r,0,6.2832); x.fill();
  }
}

/* ——— 山口：左右各一块岩石夹住水口 ———
   一块横的"帽子"盖在瀑布上会像戴了顶绿帽；分成两块夹石，
   中间留缝，水才是被岩壁挤出来的。 */
function drawCrest(x,W,H){
  const makeRock=(side)=>{
    const m = side<0 ? 0 : 1;
    // 右峰压低一档、峰位偏外，两座山才不像一对兔耳
    const dy  = side<0 ? 0.00 : 0.13;
    const dx  = side<0 ? 0.00 : 0.03;
    const pts=[
      [0.00+m*0.60+dx,1.00], [0.01+m*0.60+dx,0.66+dy], [0.05+m*0.58+dx,0.40+dy],
      [0.13+m*0.55+dx,0.16+dy], [0.21+m*0.53+dx,0.02+dy], [0.29+m*0.52+dx,0.20+dy],
      [0.36+m*0.51+dx,0.52+dy], [0.40+m*0.50+dx,0.78+dy], [0.39+m*0.50+dx,1.00]
    ];
    const path=xx=>{
      xx.beginPath();
      pts.forEach((p,k)=> k? xx.lineTo(W*p[0],H*p[1]) : xx.moveTo(W*p[0],H*p[1]));
      xx.closePath();
    };
    dieCut(x,path,{rim:W*0.008,fill:vgrad(x,0,H,'#5f8b7b','#2b5047')});
    clipTo(x,path,()=>{
      // 岩层斜纹
      x.strokeStyle='rgba(22,54,46,.32)'; x.lineWidth=W*0.006;
      for(let k=0;k<6;k++){
        const ox=W*(0.02+m*0.52+k*0.07);
        x.beginPath(); x.moveTo(ox,H); x.lineTo(ox+W*0.06,H*0.14); x.stroke();
      }
      // 上棱受光
      x.fillStyle='rgba(255,226,180,.42)';
      x.beginPath();
      x.moveTo(W*(0.02+m*0.58),H*0.52); x.lineTo(W*(0.10+m*0.56),H*0.24);
      x.lineTo(W*(0.22+m*0.54),H*0.10); x.lineTo(W*(0.30+m*0.53),H*0.16);
      x.lineTo(W*(0.20+m*0.55),H*0.40); x.lineTo(W*(0.10+m*0.57),H*0.74);
      x.closePath(); x.fill();
      speckles(x,W,H,'#e8fff4',80,1.1,2.6,.20);
    });
  };
  makeRock(-1);
  makeRock( 1);

  /* 这里原来有 9 团"石缝渗白"的柔光斑。瀑布换成 AI 纸雕之后，
     水口自带高光和纸层投影，这团光就成了多余的一坨；更要命的是
     纸雕层会把 alpha 二值化，柔光的中间被切成硬边白块，
     远看像贴了块膏药。删掉。 */
}

/* ——— 紫烟：横着飘的一带雾，不是竖烟囱 ———
   "生紫烟"是夕照把山间水汽照成了紫红色，所以它是横着缠在山腰的，
   中间厚、两头薄，被树半遮。柔边（走 texFrom 的 soft 分支）。 */
function drawHaze(x,W,H){
  const band=(cy, thick, alpha, hue, seed)=>{
    for(let i=0;i<30;i++){
      const t=i/29;
      const px=W*(0.04+t*0.92);
      const k=Math.sin(t*Math.PI);              // 中间厚、两头薄
      const rr=W*(0.045+k*0.085);
      const ry=rr*(0.42+k*0.30)+H*thick*k*0.30;
      const py=H*(cy + Math.sin(t*4.4+seed)*0.035*(0.4+k));
      const a=alpha*k*(0.7+0.3*Math.sin(t*13+seed));
      const g=x.createRadialGradient(px,py,0,px,py,rr);
      g.addColorStop(0,   'rgba('+hue+','+(a).toFixed(3)+')');
      g.addColorStop(0.5, 'rgba('+hue+','+(a*0.62).toFixed(3)+')');
      g.addColorStop(1,   'rgba('+hue+',0)');
      x.save();
      x.translate(px,py); x.scale(1, ry/rr);
      x.fillStyle=g;
      x.beginPath(); x.arc(0,0,rr,0,6.2832); x.fill();
      x.restore();
    }
  };
  // 三层：下浓上淡，像雾往上散
  band(0.62, 1.0, 0.62, '142,96,178', 0.6);
  band(0.50, 0.9, 0.52, '156,108,190', 2.3);
  band(0.38, 0.8, 0.38, '176,130,204', 4.1);
  // 被夕阳照到的一段：偏暖紫，靠左上（太阳在那侧）
  band(0.44, 0.7, 0.34, '224,180,224', 5.7);

  // 贴山脊的一缕散雾，把烟"拴"在山上，不至于飘成失焦的光斑
  for(let i=0;i<16;i++){
    const px=W*(0.08+i*0.056), py=H*nrnd(0.66,0.80);
    const rr=W*nrnd(0.05,0.10);
    const g=x.createRadialGradient(px,py,0,px,py,rr);
    g.addColorStop(0,'rgba(150,102,184,.26)');
    g.addColorStop(1,'rgba(150,102,184,0)');
    x.fillStyle=g; x.beginPath(); x.arc(px,py,rr,0,6.2832); x.fill();
  }
}

/* ——— 松树：分叉枝干 + 不规则叶团（不是扁椭圆，是有齿的云团） ——— */
function drawPine(x,W,H){
  /* ── 枝干：斜向分叉，露在叶团之间 ── */
  const wood=[];
  const limb=(pts,w0,w1)=>{
    wood.push(xx=>{
      xx.beginPath();
      const n=pts.length;
      for(let k=0;k<n;k++){
        const t=k/(n-1), off=w0*(1-t)+w1*t;
        k? xx.lineTo(pts[k][0]-off*0.5, pts[k][1]) : xx.moveTo(pts[k][0]-off*0.5, pts[k][1]);
      }
      for(let k=n-1;k>=0;k--){
        const t=k/(n-1), off=w0*(1-t)+w1*t;
        xx.lineTo(pts[k][0]+off*0.5, pts[k][1]);
      }
      xx.closePath();
    });
  };
  limb([[W*0.500,H],[W*0.494,H*0.80],[W*0.486,H*0.58],[W*0.498,H*0.36]], W*0.056, W*0.018);
  limb([[W*0.490,H*0.615],[W*0.400,H*0.560],[W*0.300,H*0.512],[W*0.205,H*0.492]], W*0.032, W*0.011);
  limb([[W*0.494,H*0.545],[W*0.575,H*0.492],[W*0.660,H*0.448],[W*0.752,H*0.418]], W*0.032, W*0.011);
  limb([[W*0.496,H*0.445],[W*0.430,H*0.392],[W*0.362,H*0.345],[W*0.300,H*0.312]], W*0.022, W*0.009);
  limb([[W*0.498,H*0.400],[W*0.562,H*0.350],[W*0.626,H*0.308],[W*0.690,H*0.278]], W*0.022, W*0.009);
  limb([[W*0.496,H*0.365],[W*0.504,H*0.300],[W*0.516,H*0.238],[W*0.524,H*0.190]], W*0.015, W*0.007);

  wood.forEach(fn=>{
    dieCut(x,fn,{rim:W*0.007,fill:'#8f5a3c'});
    clipTo(x,fn,()=>{
      x.fillStyle='rgba(255,222,186,.34)';
      x.fillRect(W*0.44,0,W*0.028,H);
      x.strokeStyle='rgba(78,42,22,.40)'; x.lineWidth=W*0.005;
      for(let k=0;k<8;k++){
        const yy=H*nrnd(0.18,1.0);
        x.beginPath(); x.moveTo(W*0.44,yy); x.lineTo(W*0.56,yy+nrnd(-3,3)); x.stroke();
      }
    });
  });

  /* ── 叶团：一簇由 5~7 个大小不一的圆并成，纵向也错落 ──
     要点：圆的大小差要够大、圆心不排在同一水平线上，
     轮廓才会出现"瓣与齿"，而不是一个扁盘子。 */
  function tuft(cx, cy, halfW, halfH, seed){
    const lobes = 5 + (seed%3);
    const out=[];
    for(let i=0;i<lobes;i++){
      const t = lobes===1 ? 0 : (i/(lobes-1))*2-1;
      const spread = 1 - Math.abs(t)*0.35;
      const px = cx + t*halfW*nrnd(0.80,1.0);
      // 外侧的圆心往下垂一点，整团才有"横伸下垂"的松枝感
      const py = cy + Math.abs(t)*halfH*nrnd(0.35,1.05) + H*nrnd(-0.010,0.014);
      const r  = halfW*spread*nrnd(0.24,0.42);
      const ry = r*nrnd(0.80,1.25);
      out.push({pts:blobPts(px,py,r,ry,10,.16), y:py});
    }
    return out;
  }

  // 位置与大小：左重右轻，高矮错落（打破对称）
  const spec=[
    {cx:0.500, cy:0.800, hw:0.330, hh:0.060, s:2},   // 底团：最宽
    {cx:0.196, cy:0.620, hw:0.196, hh:0.054, s:3},   // 左中
    {cx:0.766, cy:0.530, hw:0.178, hh:0.050, s:2},   // 右中（比左中高）
    {cx:0.296, cy:0.430, hw:0.152, hh:0.046, s:4},   // 左上
    {cx:0.700, cy:0.332, hw:0.138, hh:0.042, s:2},   // 右上
    {cx:0.520, cy:0.242, hw:0.150, hh:0.044, s:3},   // 顶
    {cx:0.088, cy:0.712, hw:0.108, hh:0.038, s:2},   // 左最外
    {cx:0.900, cy:0.650, hw:0.096, hh:0.032, s:3}    // 右最外
  ];

  const groups=[];
  spec.forEach(s=>{
    tuft(W*s.cx, H*s.cy, W*s.hw, H*s.hh, s.s).forEach(g=>{
      groups.push({pts:g.pts, cy:s.cy, y:g.y/H});
    });
  });

  // 整簇当一张纸：只在外轮廓描一道白
  dieCutUnion(x, W, H, ctx=>{
    ctx.fillStyle='#2f7237';
    groups.forEach(g=>{ smoothClosed(ctx,g.pts); ctx.fill(); });
  }, {rim:W*0.010});

  // 上色：越靠上越亮，越靠下越深（一个团内部也按纵向渐变）
  groups.forEach(g=>{
    const t=Math.min(1,Math.max(0,(0.92-g.y)/0.62));
    x.save();
    x.fillStyle = t>0.70 ? '#4d9a44' : t>0.45 ? '#3a8340' : t>0.22 ? '#2c6d3a' : '#225a31';
    smoothClosed(x,g.pts); x.fill();
    x.restore();
  });

  clipTo(x, xx=>unionPath(xx, groups.map(g=>g.pts)), ()=>{
    // 每团下沿一道厚暗边 → 叶团之间才有叠压
    x.globalAlpha=.36; x.fillStyle='#1f5c18';
    groups.forEach(g=>{
      x.save(); x.translate(0, H*0.010);
      smoothClosed(x,g.pts); x.fill(); x.restore();
    });
    x.globalAlpha=1;

    // 针叶：密、短、斜向，参考里就是这种"刷"出来的质感
    x.lineCap='round';
    for(let i=0;i<520;i++){
      const px=rnd(W*0.03,W*0.97), py=rnd(H*0.14,H*0.86);
      const a=nrnd(-1.1,0.7);
      const len=W*nrnd(0.008,0.020);
      x.strokeStyle = i%3===0? 'rgba(12,48,20,.34)' : 'rgba(132,190,116,.40)';
      x.lineWidth=W*nrnd(0.0020,0.0045);
      x.beginPath(); x.moveTo(px,py); x.lineTo(px+Math.cos(a)*len, py+Math.sin(a)*len); x.stroke();
    }

    // 夕阳把树顶一层染暖（这一笔让树"站在光里"而不是纯剪影）
    x.save();
    x.globalAlpha=.30;
    x.fillStyle=vgrad(x,0,H*0.42,'rgba(255,196,120,.95)','rgba(255,196,120,0)');
    x.fillRect(0,0,W,H);
    x.restore();

    // 纸屑白点（参考的叶面就有）
    speckles(x,W,H,'#fff6df',170,1.1,3.0,.34);
    speckles(x,W,H,'#cfe8b4',110,1.3,2.8,.28);
  });
}

/* ——— 石头：直边多面体，别用圆角面包 ——— */
function drawRocks(x,W,H){
  const spec=[
    {x:0.18,w:0.34,h:0.62},
    {x:0.50,w:0.20,h:0.92},
    {x:0.80,w:0.30,h:0.54}
  ];
  spec.forEach((s,i)=>{
    const cx=W*s.x, w=W*s.w, h=H*s.h, by=H*0.995;
    const pts=[
      [cx-w*0.50, by],
      [cx-w*0.40, by-h*0.58],
      [cx-w*0.16, by-h*0.86],
      [cx+w*0.08, by-h*1.00],
      [cx+w*0.34, by-h*0.72],
      [cx+w*0.50, by-h*0.26],
      [cx+w*0.44, by]
    ];
    const path=xx=>{ xx.beginPath(); pts.forEach((p,k)=> k?xx.lineTo(p[0],p[1]):xx.moveTo(p[0],p[1])); xx.closePath(); };
    dieCut(x, path, {rim:W*0.006, fill:vgrad(x,by-h,by,'#cfd3d0','#9aa8b0')});
    clipTo(x, path, ()=>{
      // 斜纹（岩层）
      x.strokeStyle='rgba(140,156,168,.42)'; x.lineWidth=W*0.004;
      for(let k=0;k<4;k++){
        const ox=cx-w*0.55+k*w*0.26;
        x.beginPath(); x.moveTo(ox,by); x.lineTo(ox+w*0.40,by-h*0.95); x.stroke();
      }
      // 受光面
      x.fillStyle='rgba(255,255,255,.52)';
      x.beginPath();
      x.moveTo(cx-w*0.16,by-h*0.86); x.lineTo(cx+w*0.08,by-h*1.00);
      x.lineTo(cx+w*0.30,by-h*0.74); x.lineTo(cx+w*0.06,by-h*0.60);
      x.closePath(); x.fill();
      // 背光面
      x.fillStyle='rgba(96,118,134,.26)';
      x.beginPath();
      x.moveTo(cx+w*0.34,by-h*0.72); x.lineTo(cx+w*0.50,by-h*0.26);
      x.lineTo(cx+w*0.44,by); x.lineTo(cx+w*0.16,by);
      x.closePath(); x.fill();
    });
  });
}

/* ——— 云带：整条当一张纸切 ——— */
function drawCloud(x,W,H,pink){
  const groups=[];
  const n=7;
  for(let i=0;i<n;i++){
    const t=i/(n-1);
    groups.push(blobPts(W*(0.07+t*0.86), H*nrnd(0.30,0.42),
      W*nrnd(0.06,0.10), H*nrnd(0.33,0.46), 9, .22));
  }
  dieCutUnion(x, W, H, ctx=>{
    ctx.fillStyle = pink? '#f0d8ee' : '#fdfefb';
    groups.forEach(p=>{ smoothClosed(ctx,p); ctx.fill(); });
  }, {rim:W*0.006});
  clipTo(x, xx=>unionPath(xx, groups), ()=>{
    x.fillStyle= pink? vgrad(x,0,H,'rgba(255,255,255,.55)','rgba(226,182,224,.75)')
                     : vgrad(x,0,H,'rgba(255,255,255,.9)','rgba(224,233,224,.8)');
    x.fillRect(0,0,W,H);
    x.globalAlpha=.5;
    x.strokeStyle= pink? 'rgba(200,150,196,.6)':'rgba(186,202,192,.7)';
    x.lineWidth=W*0.005;
    for(let i=0;i<n;i++){
      const t=i/(n-1);
      x.beginPath();
      x.moveTo(W*(0.06+t*0.88), H*0.74);
      x.quadraticCurveTo(W*(0.10+t*0.88), H*0.80, W*(0.16+t*0.88), H*0.58);
      x.stroke();
    }
    x.globalAlpha=1;
    speckles(x,W,H,'#ffffff',36,1.2,3,.35);
  });
}
/* ——— 落水潭：瀑布砸下来的那一汪 ———
   底板大图里的水潭太宽、中间又被岸线断开，水帘落点其实落在沙洲上——
   远看就是"瀑布落在岸上"，这是硬伤。
   所以单独立一片"水"压在落点下面：水花才有得可砸，也把上下接住。
   注意它必须排在瀑布**前面**（z 更正），才能盖住水花的下沿。 */
function drawTarn(x,W,H){
  // 轮廓用极坐标撒点再平滑闭合：真纸是手撕的，不会是一个标准椭圆
  const n=11, pts=[];
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2, r=1+rnd(-0.085,0.085);
    pts.push([0.50+Math.cos(a)*0.462*r, 0.50+Math.sin(a)*0.432*r]);
  }
  const path=xx=>{
    xx.beginPath();
    const m0=[(pts[n-1][0]+pts[0][0])/2,(pts[n-1][1]+pts[0][1])/2];
    xx.moveTo(W*m0[0],H*m0[1]);
    for(let i=0;i<n;i++){
      const p=pts[i], q=pts[(i+1)%n];
      xx.quadraticCurveTo(W*p[0],H*p[1], W*(p[0]+q[0])/2, H*(p[1]+q[1])/2);
    }
    xx.closePath();
  };
  // 白边要粗：它不是"地上画的颜色"，是**另铺的一张纸**，得看得见纸边和投影
  dieCut(x,path,{rim:W*0.011,fill:vgrad(x,H*0.05,H,'#c9efe9','#83cbc6'),
                 edgeColor:'rgba(96,74,50,.16)'});
  clipTo(x,path,()=>{
    // 潭心几乎不压暗——压狠了就成了"坑"，跟周围的水接不上
    x.fillStyle=rgrad(x,W*0.50,H*0.46,W*0.40,'rgba(110,182,184,.16)','rgba(110,182,184,0)');
    x.fillRect(0,0,W,H);
    // 涟漪：横向压扁的椭圆弧，看着才像躺平的水面
    for(let i=0;i<18;i++){
      const cy=H*nrnd(0.10,0.94), rx=W*nrnd(0.05,0.24), ry=rx*nrnd(0.12,0.24);
      x.globalAlpha=nrnd(.16,.42);
      x.strokeStyle='#ffffff'; x.lineWidth=nrnd(1.0,2.4);
      x.beginPath(); x.ellipse(W*nrnd(0.12,0.88),cy,rx,ry,0,Math.PI*0.06,Math.PI*0.94); x.stroke();
    }
    x.globalAlpha=1;
    // 落点正中：一圈白沫，把水帘的落点"焊"在潭面上
    x.fillStyle=rgrad(x,W*0.50,H*0.26,W*0.30,'rgba(255,255,255,.90)','rgba(255,255,255,0)');
    x.fillRect(0,0,W,H);
    speckles(x,W,H,'#ffffff',46,1.0,2.6,.42);
  });
}

/* ——— 前景草岸 ———
   它是立在书页前沿的一道挡片（纸雕书里"前景"就是靠这个立的）。
   以前上边界起伏只有 0.46~0.66，被压成一条绿胶带；
   把起伏拉到 0.16~0.62，它才有坡、有远近。 */
function drawShore(x,W,H){
  const path=xx=>{
    xx.beginPath();
    xx.moveTo(0,H*1.06);
    xx.lineTo(0,H*0.44);
    xx.quadraticCurveTo(W*0.07,H*0.26, W*0.16,H*0.44);
    xx.quadraticCurveTo(W*0.25,H*0.62, W*0.35,H*0.34);
    xx.quadraticCurveTo(W*0.45,H*0.12, W*0.56,H*0.38);
    xx.quadraticCurveTo(W*0.66,H*0.62, W*0.76,H*0.32);
    xx.quadraticCurveTo(W*0.86,H*0.14, W*0.94,H*0.46);
    xx.quadraticCurveTo(W*0.975,H*0.56, W,H*0.42);
    xx.lineTo(W,H*1.06); xx.closePath();
  };
  dieCut(x,path,{rim:W*0.005,fill:vgrad(x,H*0.10,H,'#c3dd83','#6c8c3f')});
  clipTo(x,path,()=>{
    // 草滩下沿的土黄，把纸"压"在地上
    x.fillStyle=vgrad(x,H*0.62,H,'rgba(160,140,88,0)','rgba(150,128,78,.48)');
    x.fillRect(0,0,W,H);
    // 坡顶受光：山脊那一条亮起来，才有立体
    x.fillStyle=vgrad(x,H*0.10,H*0.52,'rgba(226,246,164,.42)','rgba(226,246,164,0)');
    x.fillRect(0,0,W,H);
    speckles(x,W,H,'#d8f5a8',80,1.2,3,.42);
    speckles(x,W,H,'#2f7a20',52,1.4,3.4,.22);
    x.strokeStyle='rgba(52,118,36,.50)'; x.lineWidth=1.8;
    for(let i=0;i<64;i++){
      const px=rnd(0,W), py=rnd(H*0.28,H);
      x.beginPath(); x.moveTo(px,py);
      x.quadraticCurveTo(px+rnd(-4,4),py-7, px+rnd(-8,8),py-15); x.stroke();
    }
  });
}

/* ——— 太阳 ——— */
function drawSun(x,W,H){
  const cx=W*0.5, cy=H*0.44, r=Math.min(W,H)*0.34;
  dieCut(x, xx=>{ xx.beginPath(); xx.arc(cx,cy,r,0,6.2832); }, {rim:W*0.009,fill:PAL.sun});
  clipTo(x, xx=>{ xx.beginPath(); xx.arc(cx,cy,r,0,6.2832); }, ()=>{
    x.fillStyle=rgrad(x,cx-r*0.3,cy-r*0.3,r*1.6,'#fffdf0','#f3ddaa');
    x.fillRect(0,0,W,H);
    x.strokeStyle=PAL.sunR; x.lineWidth=W*0.008;
    x.beginPath(); x.arc(cx,cy,r*0.72,0,6.2832); x.stroke();
    x.strokeStyle='rgba(232,196,120,.55)'; x.lineWidth=W*0.005;
    for(let i=0;i<16;i++){
      const a=i/16*6.2832;
      x.beginPath();
      x.moveTo(cx+Math.cos(a)*r*0.78, cy+Math.sin(a)*r*0.78);
      x.lineTo(cx+Math.cos(a)*r*0.96, cy+Math.sin(a)*r*0.96);
      x.stroke();
    }
  });
}

/* ——— 李白小人 ——— */
function drawFigure(x,W,H){
  const body=xx=>{
    xx.beginPath();
    xx.moveTo(W*0.30,H*0.99);
    xx.quadraticCurveTo(W*0.24,H*0.72, W*0.34,H*0.52);
    xx.lineTo(W*0.46,H*0.40);
    xx.lineTo(W*0.62,H*0.40);
    xx.quadraticCurveTo(W*0.70,H*0.52, W*0.74,H*0.74);
    xx.quadraticCurveTo(W*0.78,H*0.92, W*0.72,H*0.99);
    xx.closePath();
  };
  dieCut(x,body,{rim:W*0.012,fill:vgrad(x,H*0.4,H*0.99,'#ffffff','#e8edf2')});
  clipTo(x,body,()=>{
    // 衣褶
    x.strokeStyle='rgba(150,168,182,.55)'; x.lineWidth=W*0.012;
    for(let i=0;i<4;i++){
      const px=W*(0.38+i*0.08);
      x.beginPath(); x.moveTo(px,H*0.52); x.quadraticCurveTo(px+W*0.02,H*0.75, px-W*0.02,H*0.99); x.stroke();
    }
    // 腰带
    x.fillStyle='#b9cbd8'; x.fillRect(W*0.32,H*0.60,W*0.40,H*0.035);
    // 一侧受光
    x.fillStyle='rgba(120,150,168,.14)'; x.fillRect(W*0.62,H*0.4,W*0.2,H*0.6);
  });
  // 头
  dieCut(x, xx=>{ xx.beginPath(); xx.arc(W*0.53,H*0.29,Math.min(W,H)*0.115,0,6.2832); },
    {rim:W*0.02,fill:'#fbe8cf'});
  // 发髻
  dieCut(x, xx=>{
    xx.beginPath();
    xx.arc(W*0.53,H*0.21,Math.min(W,H)*0.115,Math.PI*1.02,Math.PI*1.98);
    xx.closePath();
  }, {rim:W*0.014,fill:'#2f3230'});
  dieCut(x, xx=>{ xx.beginPath(); xx.ellipse(W*0.53,H*0.11,W*0.055,H*0.045,0,0,6.2832); },
    {rim:W*0.012,fill:'#2f3230'});
  // 袖
  dieCut(x, xx=>{
    xx.beginPath();
    xx.moveTo(W*0.42,H*0.50);
    xx.quadraticCurveTo(W*0.26,H*0.56, W*0.22,H*0.66);
    xx.quadraticCurveTo(W*0.34,H*0.68, W*0.44,H*0.60);
    xx.closePath();
  }, {rim:W*0.008,fill:'#fdfefe'});
}

/* =========================================================
   4. 页面地面（画在整幅跨页上）
   ========================================================= */
function drawGround(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  paperBase(x,W,H,'#f6efdc','rgba(196,176,138,1)');

  // 水潭
  const pond=xx=>{
    xx.beginPath();
    xx.moveTo(W*0.06,H*0.50);
    xx.bezierCurveTo(W*0.05,H*0.28, W*0.22,H*0.20, W*0.40,H*0.21);
    xx.bezierCurveTo(W*0.55,H*0.22, W*0.62,H*0.30, W*0.68,H*0.28);
    xx.bezierCurveTo(W*0.80,H*0.25, W*0.92,H*0.30, W*0.94,H*0.50);
    xx.bezierCurveTo(W*0.96,H*0.72, W*0.80,H*0.86, W*0.60,H*0.86);
    xx.bezierCurveTo(W*0.40,H*0.86, W*0.16,H*0.82, W*0.09,H*0.68);
    xx.closePath();
  };
  x.save();
  pond(x);
  x.fillStyle=vgrad(x,H*0.2,H*0.86,'#c3e8e1','#8bccc4');
  x.fill();
  x.clip();
  // 波纹
  x.strokeStyle='rgba(255,255,255,.62)';
  for(let i=0;i<26;i++){
    const cy=H*nrnd(0.24,0.84), rx=W*nrnd(0.05,0.30), ry=rx*nrnd(0.10,0.20);
    x.lineWidth=nrnd(1,3);
    x.globalAlpha=nrnd(.16,.5);
    x.beginPath(); x.ellipse(W*nrnd(0.15,0.85),cy,rx,ry,0,Math.PI*0.05,Math.PI*0.95); x.stroke();
  }
  // 横向水线
  x.globalAlpha=1; x.strokeStyle='rgba(120,196,196,.42)';
  for(let i=0;i<34;i++){
    const py=H*nrnd(0.24,0.86), px=W*nrnd(0.05,0.9), len=W*nrnd(0.02,0.07);
    x.lineWidth=nrnd(1,2.6);
    x.beginPath(); x.moveTo(px,py);
    x.quadraticCurveTo(px+len*0.5,py-3, px+len,py); x.stroke();
  }
  // 瀑布落点的水花
  const fx=W*0.50, fy=H*0.60;
  x.fillStyle=rgrad(x,fx,fy,W*0.20,'rgba(255,255,255,.85)','rgba(255,255,255,0)');
  x.fillRect(0,0,W,H);
  for(let i=0;i<10;i++){
    x.fillStyle='rgba(255,255,255,.8)';
    x.globalAlpha=nrnd(.3,.8);
    x.beginPath();
    x.ellipse(fx+rnd(-W*0.13,W*0.13), fy+rnd(-H*0.06,H*0.06), W*nrnd(0.008,0.028), H*nrnd(0.006,0.016),0,0,6.2832);
    x.fill();
  }
  x.globalAlpha=1;
  x.restore();

  // 岸边草地
  const grass=xx=>{
    xx.beginPath();
    xx.moveTo(0,0); xx.lineTo(W,0); xx.lineTo(W,H); xx.lineTo(0,H);
    xx.closePath();
    // 用 even-odd 挖掉水潭 → 直接反向画四条草带
  };
  x.save();
  x.globalAlpha=1;
  // 前草带
  const fg=x.createLinearGradient(0,H*0.74,0,H);
  fg.addColorStop(0,'rgba(126,196,86,0)'); fg.addColorStop(.5,'rgba(126,196,86,.55)'); fg.addColorStop(1,'rgba(90,163,60,.92)');
  x.fillStyle=fg;
  x.beginPath();
  x.moveTo(0,H); x.lineTo(0,H*0.90);
  x.quadraticCurveTo(W*0.12,H*0.78, W*0.30,H*0.90);
  x.quadraticCurveTo(W*0.50,H*1.0, W*0.70,H*0.90);
  x.quadraticCurveTo(W*0.88,H*0.80, W,H*0.88);
  x.lineTo(W,H); x.closePath(); x.fill();
  // 两翼草带
  x.fillStyle='rgba(126,196,86,.5)';
  x.beginPath(); x.moveTo(0,0); x.lineTo(W*0.10,0);
  x.quadraticCurveTo(W*0.03,H*0.4, W*0.09,H*0.72); x.lineTo(0,H*0.8); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(W,0); x.lineTo(W*0.90,0);
  x.quadraticCurveTo(W*0.96,H*0.35, W*0.92,H*0.68); x.lineTo(W,H*0.78); x.closePath(); x.fill();
  x.restore();

  // 书沟（中缝阴影）
  const gut=x.createLinearGradient(W*0.44,0,W*0.56,0);
  gut.addColorStop(0,'rgba(120,96,64,0)');
  gut.addColorStop(.5,'rgba(96,74,46,.30)');
  gut.addColorStop(1,'rgba(120,96,64,0)');
  x.fillStyle=gut; x.fillRect(W*0.44,0,W*0.12,H);

  // 页面四边压深（纸边）
  const eg=x.createLinearGradient(0,0,0,H);
  eg.addColorStop(0,'rgba(110,88,56,.16)');
  eg.addColorStop(.25,'rgba(110,88,56,0)');
  eg.addColorStop(.85,'rgba(110,88,56,0)');
  eg.addColorStop(1,'rgba(110,88,56,.13)');
  x.fillStyle=eg; x.fillRect(0,0,W,H);

  return c;
}

/* ——— 书页底面（白帝城）：一条横贯的江，两侧浅滩 ———
   这是"俯视的书页"，不是画里的江面层。
   所以只要交代"这页纸的底子是水"，颜色必须淡，不能抢上面那层江。 */


/* =========================================================
   4.9 诗册：一本诗集，多首诗共用一个引擎
   =========================================================
   一本诗集而不是一堆单页：桌面、书页、灯光、纸感、镜头、开合动画
   全部只做一次；每首诗只贡献「书里插的那几片纸」和它自己的机位。

   加一首新诗 = 在 POEMS 里加一条 + 写一个 build 函数。
   不新建 HTML，不复制工程。 */
const POEMS = [];
const POEM_MODS = window.__ZSSR_MODS__ || (window.__ZSSR_MODS__ = {});
const pendingPoemLoads=new Map();
window.__ZSSR_REGISTER__=(id,mod)=>{ POEM_MODS[id]=mod; };
function loadPoemModule(id){
  if(POEM_MODS[id]) return Promise.resolve(POEM_MODS[id]);
  if(!pendingPoemLoads.has(id)){
    const load=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='./poems/'+id+'/poem.js';
      const fail=()=>{
        script.remove();
        reject(new Error('加载失败: '+id));
      };
      script.onload=()=>POEM_MODS[id]?resolve(POEM_MODS[id]):fail();
      script.onerror=fail;
      document.head.appendChild(script);
    });
    pendingPoemLoads.set(id,load.finally(()=>pendingPoemLoads.delete(id)));
  }
  return pendingPoemLoads.get(id);
}
/* 当前翻到哪一首 */
let POEM = null;

/* =========================================================
   5. 视口右侧的诗句卡
   ========================================================= */
const poemCanvas=document.getElementById('poem-card');
const poemCardSpace=document.getElementById('poem-card-space');
let poemHi=-1;

function drawPoemCard(){
  if(!POEM?.lines?.length || !poemCardSpace.clientHeight) return;
  const lines=POEM.lines.map(line=>Array.from(line));
  const author=Array.from(POEM.author||'');
  const seal=Array.from(POEM.seal||author[0]||'').slice(0,2);
  const longest=Math.max(1,...lines.map(line=>line.length));
  const colGap=1.30, rowGap=1.16;
  const widthInGlyphs=lines.length*colGap+1.75;
  const heightInGlyphs=Math.max(longest*rowGap+2.15, author.length*.70+3.55);
  const boxW=poemCardSpace.clientWidth, boxH=poemCardSpace.clientHeight;
  const portrait=innerWidth<innerHeight;
  const compact=boxH<390;
  const manyLines=lines.length>4;
  const wantedSize=compact?(manyLines?21:24):(manyLines?26:32);
  // Allocate more width for extra columns before letting the viewport constrain the type.
  const widthLimit=boxW*(portrait?.55:manyLines?.42:.31);
  const fitSize=Math.min(widthLimit/widthInGlyphs, boxH/heightInGlyphs);
  const minSize=18;
  const spaceForMinimum=Math.min(boxW/widthInGlyphs, boxH/heightInGlyphs);
  const fontSize=Math.min(wantedSize, Math.max(fitSize, Math.min(minSize, spaceForMinimum)));
  const w=Math.ceil(widthInGlyphs*fontSize), h=Math.ceil(heightInGlyphs*fontSize);
  const resolution=Math.max(2,Math.min(devicePixelRatio||1,3));
  const width=Math.ceil(w*resolution), height=Math.ceil(h*resolution);
  if(poemCanvas.width!==width || poemCanvas.height!==height){
    poemCanvas.width=width;
    poemCanvas.height=height;
    Object.assign(poemCanvas.style,{width:w+'px',height:h+'px'});
  }
  const x=poemCanvas.getContext('2d');
  x.setTransform(width/w,0,0,height/h,0,0);
  const paper=x.createLinearGradient(0,0,w,h);
  paper.addColorStop(0,'#fbf4e3');
  paper.addColorStop(1,'#eee0c3');
  x.fillStyle=paper;
  x.fillRect(0,0,w,h);
  x.lineWidth=1;
  x.strokeStyle='#9b79526b';
  x.strokeRect(4.5,4.5,w-9,h-9);
  x.strokeStyle='#9b795235';
  x.strokeRect(7.5,7.5,w-15,h-15);

  const kai='"KaiTi","STKaiti","Kaiti SC","Songti SC","SimSun",serif';
  const topY=1.25*fontSize;
  x.textAlign='center';
  x.textBaseline='middle';
  lines.forEach((line,i)=>{
    const cx=w-(1.08+i*colGap)*fontSize;
    if(i===poemHi){
      x.fillStyle='#efd57f';
      x.beginPath();
      x.roundRect(cx-.56*fontSize,topY-.6*fontSize,1.12*fontSize,line.length*rowGap*fontSize,3);
      x.fill();
    }
    x.fillStyle=i===poemHi?'#242216':'#353126';
    x.font='400 '+fontSize+'px '+kai;
    line.forEach((char,j)=>x.fillText(char,cx,topY+j*rowGap*fontSize));
  });

  const signatureX=.93*fontSize;
  x.fillStyle='#69573d';
  x.font='400 '+Math.max(10,fontSize*.55)+'px '+kai;
  author.forEach((char,i)=>x.fillText(char,signatureX,topY+i*.70*fontSize));
  if(seal.length){
    const sealSize=.73*fontSize, sealY=h-1.40*fontSize;
    x.fillStyle=PAL.red;
    x.beginPath();
    x.roundRect(signatureX-sealSize/2,sealY,sealSize,sealSize,1.5);
    x.fill();
    x.fillStyle='#fff4dc';
    x.font='700 '+fontSize*(seal.length===1?.48:.32)+'px '+kai;
    seal.forEach((char,i)=>x.fillText(char,signatureX,sealY+sealSize*(seal.length===1?.54:.29+.45*i)));
  }
  if(POEM.notes){
    x.fillStyle='#54452f';
    x.font='400 '+Math.max(10,fontSize*.48)+'px '+kai;
    x.fillText(POEM.notes,w*.56,h-.52*fontSize,w-fontSize*2.1);
  }
}
function setPoemHi(i){
  if(i===poemHi) return;
  poemHi=i;
  drawPoemCard();
}
function repaintPoemCard(){
  poemHi=-1;
  poemCanvas.setAttribute('aria-label',[POEM.title,POEM.author,...POEM.lines].join('，'));
  poemCanvas.style.filter='';
  drawPoemCard();
}
function shadePoemCard(amount){
  poemCanvas.style.filter='brightness('+ (1-.18*amount) +')';
}

/* =========================================================
   6. 场景
   ========================================================= */
const host=document.getElementById('scene');
const scene=new T.Scene();
scene.background=new T.Color(0x2a170e);
scene.fog=new T.Fog(0x2a170e, 9, 18);

const camera=new T.PerspectiveCamera(30,1,0.05,60);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
renderer.shadowMap.enabled=!QS.has('noshadow');
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.outputColorSpace=T.SRGBColorSpace;
/* ACES 是电影感的：它会压暗高光、去饱和，插画用它就发灰。
   这里改线性直出，彩度和亮度才守得住。 */
renderer.toneMapping=T.LinearToneMapping;
renderer.toneMappingExposure=1.18;
host.appendChild(renderer.domElement);

/* ——— 光 ———
   灯是**可以换的**，不是场景的固定配置。
   《望庐山瀑布》是斜阳（暖、低、影子长）；《早发白帝城》是清晨（冷、清、影子偏蓝）。
   同一盏暖灯打两首诗，白帝城的"朝"字就废了——它看起来只是同一个傍晚的另一个角度。
   每首诗在注册表里带一份 light，切诗时平滑过渡（不闪）。 */
const hemi=new T.HemisphereLight(0xfff0dc, 0x8a6242, 1.05);
scene.add(hemi);
const key=new T.DirectionalLight(0xfff6e2, 1.85);
key.position.set(-2.9, 4.6, 2.6);
key.castShadow=true;
key.shadow.mapSize.set(2048,2048);
key.shadow.camera.near=0.5; key.shadow.camera.far=16;
key.shadow.camera.left=-3.4; key.shadow.camera.right=3.4;
key.shadow.camera.top=3.2;  key.shadow.camera.bottom=-2.6;
key.shadow.bias=-0.0006; key.shadow.normalBias=0.032; key.shadow.radius=4.5;
scene.add(key);
const fill=new T.DirectionalLight(0xdce8ff, 0.62);
fill.position.set(3.2, 2.4, 1.6); scene.add(fill);
const rim=new T.DirectionalLight(0xffe9c4, 0.5);
rim.position.set(0.4, 2.0, -3.0); scene.add(rim);

/* 当前灯值 / 目标灯值。切诗只改"目标"，tick 里每帧靠近一点点——
   直接赋值会让整本书在一帧里从傍晚跳到清晨，像坏掉的渐变。 */
const LIGHT_NOW={
  key:new T.Color(0xfff6e2), keyI:1.85,
  hemiSky:new T.Color(0xfff0dc), hemiGnd:new T.Color(0x8a6242), hemiI:1.05,
  fill:new T.Color(0xdce8ff), fillI:0.62,
  rim:new T.Color(0xffe9c4), rimI:0.50
};
const LIGHT_TO={
  key:new T.Color(0xfff6e2), keyI:1.85, keyPos:new T.Vector3(-2.9,4.6,2.6),
  hemiSky:new T.Color(0xfff0dc), hemiGnd:new T.Color(0x8a6242), hemiI:1.05,
  fill:new T.Color(0xdce8ff), fillI:0.62,
  rim:new T.Color(0xffe9c4), rimI:0.50
};
function setLightTarget(cfg){
  if(!cfg) return;
  ['key','hemiSky','hemiGnd','fill','rim'].forEach(k=>{
    if(cfg[k]!==undefined) LIGHT_TO[k].setHex(cfg[k]);
  });
  if(cfg.keyPos) LIGHT_TO.keyPos.set(cfg.keyPos[0],cfg.keyPos[1],cfg.keyPos[2]);
  ['keyI','hemiI','fillI','rimI'].forEach(k=>{
    if(cfg[k]!==undefined) LIGHT_TO[k]=cfg[k];
  });
}

/* ——— 桌面 ——— */
const woodTex=makeWood();
const desk=new T.Mesh(
  new T.PlaneGeometry(22,14),
  new T.MeshStandardMaterial({map:woodTex, roughness:0.66, metalness:0.03, color:0xffffff})
);
desk.rotation.x=-Math.PI/2;
desk.receiveShadow=true;
scene.add(desk);

/* ——— 书 ——— */
const W_PAGE=1.30, D_PAGE=1.82, T_BLOCK=0.105;
const book=new T.Group(); book.position.y=T_BLOCK+0.026; scene.add(book);
const paperMat=new T.MeshStandardMaterial({color:0xe8dcc0, roughness:0.93, metalness:0});
const coverTex=makeCover();
const coverMat=new T.MeshStandardMaterial({map:coverTex, roughness:0.78, metalness:0.02, color:0xffffff});
const edgeMat=new T.MeshStandardMaterial({color:0xf0e6cd, roughness:0.92, metalness:0});

// 页块（左右各一）
[-1,1].forEach(sig=>{
  const g=new T.Group();
  const blk=new T.Mesh(new T.BoxGeometry(W_PAGE*0.99, T_BLOCK, D_PAGE*0.99),
    [paperMat,paperMat,paperMat,paperMat,paperMat,paperMat]);
  /* 页块顶面要压到"中缝下凹"的最低点以下。
     中缝 gutter 最深处 -0.013，页块顶面原来正好在 0 ——
     于是页块的米黄纸色从中缝穿出来，在浅色水面上看着像凭空多了一块沙洲
     （在庐山的深色水潭上几乎看不出来，换到白帝城才暴露）。
     下移 0.016 让纸面永远盖住页块，边缘那点悬空正好读成纸的厚度。 */
  blk.position.set(sig*W_PAGE/2, -T_BLOCK/2-0.016, 0);
  blk.castShadow=true; blk.receiveShadow=true;
  g.add(blk);
  // 封面板
  const cv=new T.Mesh(new T.BoxGeometry(W_PAGE+0.05, 0.016, D_PAGE+0.075), coverMat);
  cv.position.set(sig*W_PAGE/2, -T_BLOCK-0.009, 0);
  cv.castShadow=true; cv.receiveShadow=true;
  g.add(cv);
  book.add(g);
});
// 书脊
/* ★ 书脊顶面必须压到**中缝最深处以下**。
   书页的中缝是一个 -0.010 的下凹（再叠加纸面本身在 y=0.001），
   中缝最低点是 -0.009；书脊原来顶面在 -0.004，比它高 5 毫米 ——
   于是书封面（深绿）从缝里顶出来，在书页正中贯一道**竖直暗条**，
   正面机位（望天门山第一幕）看过去就是"一根柱子插在江里"。
   压到 -0.014，缝里就只剩纸。 */
const spine=new T.Mesh(new T.BoxGeometry(0.05, T_BLOCK+0.02, D_PAGE+0.075), coverMat);
spine.position.set(0, -(T_BLOCK+0.02)/2-0.014, 0);
spine.castShadow=true; spine.receiveShadow=true;
book.add(spine);

// 跨页纸面（带中缝下凹）
const groundCanvas=drawGround(1300,900);
const groundTex=canvasTex(groundCanvas);
groundTex.anisotropy=8;
/* 书页底面也要跟着诗走：庐山底下是水潭与草岸，白帝城底下是江。
   同一张草地底图配江景，会串味成"湖上草坡"。 */
const GROUND_TEX={ lushan:groundTex };
/* 题西林壁的书页底面：雾天山脚的野地。
   不能沿用庐山那片草地水塘 —— 那是一片湖，孩子会以为山下有湖。
   这首诗的山脚只有土坡、草、和雾。 */


/* ——— 雪梅的书页底：整页就是一片雪地 ———
   不能给纯白：书页一纯白，就和立起来的那几片雪纸糊成一片，
   读者看不出哪儿是"书"、哪儿是"画"。所以压成略暖的冷灰白，
   再补上纸的帘纹 —— 它是纸，只是画的是雪。 */

/* ——— 望天门山的书页底面：**这一页就是江** ———
   ★ 原来这首没写自己的底面，`groundFor()` 一路落到默认的 drawGround（庐山那个水潭）：
     书页远段是一条米色的纸岸，两崖的脚正好踩在那条纸岸上 ——
     于是崖底在书页上切出一条**笔直的横线**，读成"一块板立在纸上"。
     留着的那圈圆水潭也是庐山的，跟"楚江"没关系。
   这首诗的山脚是**泡在江里**的，所以书页本身就得是水：
     远端直接接住立着的那张江面板的底边（#8fb0ae，同一档色，接缝消失），
     往读者这边再浅一点、暖一点，横纹一路排到页边。
   画布纵向 = 世界 z：y=0 是页的最远端（z=-0.91），y=H 是最靠读者（z=+0.91）。 */


function groundFor(id){
  if(!GROUND_TEX[id]){
    const mod = POEM_MODS[id];
    const gfn = (mod && mod.makeGround) ? mod.makeGround(makeEnv()) : null;
    const cv = gfn ? gfn(1300,900) : drawGround(1300,900);
    const tt=canvasTex(cv); tt.anisotropy=8; GROUND_TEX[id]=tt;
  }
  return GROUND_TEX[id];
}
const groundMesh=(function(){
  const geo=new T.PlaneGeometry(W_PAGE*2*0.995, D_PAGE*0.995, 44, 34);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const px=pos.getX(i), py=pos.getY(i);
    const gutter=-0.010*Math.exp(-(px*px)/0.055);
    const lift=0.016*Math.pow(Math.abs(px)/W_PAGE,2.4);
    const wob=Math.sin(py*3.1+px*1.7)*0.0025;
    pos.setZ(i, gutter+lift+wob);
  }
  geo.computeVertexNormals();
  const m=new T.Mesh(geo, new T.MeshStandardMaterial({map:groundTex, roughness:0.95, metalness:0, color:0xffffff}));
  m.rotation.x=-Math.PI/2;
  m.position.y=0.001;
  m.receiveShadow=true;
  book.add(m);
  return m;
})();

// 丝带书签
(function(){
  const pts=[
    new T.Vector3(0,-T_BLOCK*0.2,0.86),
    new T.Vector3(0.01,-0.09,0.95),
    new T.Vector3(0.03,-0.26,1.02),
    new T.Vector3(0.02,-0.46,1.02),
    new T.Vector3(-0.03,-0.62,0.94)
  ];
  const curve=new T.CatmullRomCurve3(pts);
  const seg=40, wdt=0.052;
  const posArr=[], idx=[], uv=[];
  const up=new T.Vector3(0,0,1);
  for(let i=0;i<=seg;i++){
    const t=i/seg;
    const p=curve.getPoint(t), tan=curve.getTangent(t).normalize();
    const side=new T.Vector3().crossVectors(tan, up).normalize().multiplyScalar(wdt/2);
    posArr.push(p.x-side.x,p.y-side.y,p.z-side.z);
    posArr.push(p.x+side.x,p.y+side.y,p.z+side.z);
    uv.push(0,t, 1,t);
    if(i<seg){
      const a=i*2;
      idx.push(a,a+1,a+2, a+1,a+3,a+2);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(posArr,3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const rib=new T.Mesh(geo, new T.MeshStandardMaterial({color:PAL.red, roughness:0.85, metalness:0, side:T.DoubleSide}));
  rib.castShadow=true;
  book.add(rib);
})();

/* =========================================================
   7. 纸雕层
   ========================================================= */
function texFrom(drawFn, w, h, soft, resMax){
  /* resMax：程序画的层默认封顶 1024（省显存）。铺满半幅的"天"要 1600，
     不然放大会糊成一片色块 —— 纸纹和渐变的过渡全没了。 */
  const cw=Math.max(520, Math.min(resMax||MAXTEX, Math.round(w*720)));
  const ch=Math.round(cw*h/w);
  const c=newCanvas(cw,ch);
  const x=c.getContext('2d');
  x.clearRect(0,0,cw,ch);
  drawFn(x,cw,ch);
  if(!soft){
    // 硬边：纸是切的，不是渐隐的
    const img=x.getImageData(0,0,cw,ch), d=img.data;
    for(let i=3;i<d.length;i+=4) d[i]= d[i]>108? 255:0;
    x.putImageData(img,0,0);
  }
  return canvasTex(c);
}

/* ——— 峡壁的"面料" ———
   轮廓必须由代码来（外侧贴边、内侧斜下的一道楔形，AI 画不准），
   但纸雕石壁的层叠、裂缝、撕口这种**质感**，程序画永远像刷漆。
   所以分工：形状归代码，肌理归 AI。
   drawCliffB 是同步的，图片没到就只能用底纹兜底——所以先加载。 */
const IMG_CLIFF=new Image();
let cliffReady=false;
IMG_CLIFF.onload=()=>{ cliffReady=true; };
IMG_CLIFF.src="./core/assets/tex_cliff.webp";

/* ——— 热点圆点 ———
   两首诗共用同一颗"扣子"：一枚奶油色圆片、一圈铜边、一点金芯。
   它必须长得一样——孩子认的是这颗扣子代表"这里能点"，
   每首诗换一个样式，就等于每次都要重新学一遍。 */
const dotTex=(function(){
  const S=128, c=newCanvas(S,S), x=c.getContext('2d');
  x.clearRect(0,0,S,S);
  const g=x.createRadialGradient(S/2,S/2,S*0.16,S/2,S/2,S*0.46);
  g.addColorStop(0,'rgba(255,244,206,0.55)');
  g.addColorStop(0.65,'rgba(240,204,116,0.18)');
  g.addColorStop(1,'rgba(240,204,116,0)');
  x.fillStyle=g; x.fillRect(0,0,S,S);
  x.beginPath(); x.arc(S/2,S/2,S*0.30,0,6.2832);
  x.fillStyle='rgba(255,252,240,.92)'; x.fill();
  x.lineWidth=S*0.042; x.strokeStyle='rgba(212,168,72,.88)'; x.stroke();
  x.beginPath(); x.arc(S/2,S/2,S*0.14,0,6.2832);
  x.fillStyle='#e8ba4c'; x.fill();
  const t=canvasTex(c); return t;
})();

/* =========================================================
   7. 第一首诗 · 望庐山瀑布
   —— 每首诗就是一个 build 函数：往 root 里插纸片，返回自己的
      动效更新函数。引擎（书、灯、镜头、开合、UI）在外面共用。
   ========================================================= */
   /* ← buildLushan 结束 */

/* =========================================================
   7.2 第二首诗 · 早发白帝城（类型 T2 江行型）
   =========================================================
   画法要点（照 05-poem-types.md 的 T2 配方）：
   · 观者在船上，所以"移动"靠视差给出来：近快远慢；
   · 白帝城必须静止 —— 城静才显得船在走；
   · 「千里/一日」不画里程，画速度；「猿声」不画猴，画崖上草木不停在摆；
   · 全部程序绘制，不用 AI 图：崖壁、城楼、小船都是几何剪影。
   ========================================================= */


/* =========================================================
   7.5 第三首诗 · 题西林壁（T10 观山型 / 视角型）
   ---------------------------------------------------------
   这首诗不画山，画"看的方式"。
   「横看成岭侧成峰」不是把山画两遍，是同一座山在两个位置上
   长出两个形状 —— 这是立体书唯一干得过平面画的地方：
   纸片不动，眼睛绕着它转。
   所以四幕的主角是**机位**，山只是被摆上台的同一叠纸。

   判型：不是纪行（没有位移动词，诗人没走远，他一直站在原地）。
   四句是四个"看的位置" → 四幕 = 四个机位，不是四个地方。
   ========================================================= */
const IMG_KAOSHAN=new Image();
let kaoshanReady=false;
IMG_KAOSHAN.onload=()=>{ kaoshanReady=true; };
IMG_KAOSHAN.src="./core/assets/tex_kaoshan.webp";



/* =========================================================
   7.4 第四首诗 · 雪梅（卢梅坡）
   —— T11 对照争胜型。

   ★ 这一版换了引擎。
   前几版是用 three.js 一层层纸片搭的（buildXuemei，仍在 git 历史里）。
   现在这一版直接搬的是
   「纸上山河-雪梅重做版.html」的 CSS 3D 实现：DOM + inline SVG +
   浏览器原生 3D 变换 + Web Animations API。

   为什么不转 three.js：这版真正动的地方**不在层与层之间，在每张纸片内部**。
   雪长高是 .sc 的 scaleY，花开是 .fl 的 scale，天平摇是 #xmBeam 的 rotate，
   放笔是 #xmArm 的 rotate，鸟点头是 #xmHeadB 的 rotate。
   整张 SVG 转成纹理贴到 PlaneGeometry 上，纸板能推近拉远，但画里的人不会动。
   要保住这些动作，得把每张纸撕成几十块分别贴 —— 那是重做，不是搬。

   还有一个三个 js 版没有的东西：
       await say('梅雪争春未肯降。', () => growSnow(0,.7))
   say(text, cue) 在**语音开口的那一瞬间**触发画面动作。
   画面跟着说话的节拍走，不靠定时器猜。这才是"画面跟上诗的节奏"。

   与主引擎的关系：
   它在 POEMS[3] 上挂 engine:'css3d'。主引擎照常把《雪梅》当一个"空场景"
   （root 里什么都没有），所有 three.js 逻辑跑空转，画面由 #xmStage 覆盖。
   进诗 / 出诗由 gotoPoem() 路由到 XM.enter() / XM.leave()。
   ========================================================= */


/* ---------------------------------------------------------
   XM：雪梅的 CSS3D 舞台
   --------------------------------------------------------- */
const XM=(()=>{
  "use strict";
  const QS2=new URLSearchParams(location.search);
  const SPEED=+(QS2.get('speed')||1);
  /* MUTE 用外层那一份：这里不要再 const 一次。
     同名 const 会在 IIFE 内遮蔽外层，两个本该相等的值就各走各的，
     将来改一处忘另一处，又是一次"只在一个模式下才复现"的 bug。 */

  const stageEl=document.getElementById('xmStage');
  const world=document.getElementById('xmWorld');
  const dimEl=document.getElementById('xmDim');
  const capPoem=document.getElementById('xmPoem');
  const capPlain=document.getElementById('xmPlain');
  let FIT=1, RUN=null, camId=0;

  /* ---- 纸纹（运行时生成，不依赖外部图片） ---- */
  const PAPER=(()=>{ const c=document.createElement('canvas'); c.width=c.height=160;
    const g=c.getContext('2d'); const d=g.createImageData(160,160);
    for(let i=0;i<d.data.length;i+=4){ const v=200+Math.random()*55;
      d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=26; }
    g.putImageData(d,0,0); return 'url('+c.toDataURL()+')'; })();

  function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0;
    let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t;
    return ((t^t>>>14)>>>0)/4294967296; }; }

  /* ---- 3D 搭建：立起来的纸片 / 平铺的纸面 ----
     res：先按 res 倍尺寸画再缩回去。3D 图层按自身像素栅格化，
     镜头推到 5~6 倍特写时依然清晰。 */
  /* y：纸片底边抬到多高（向上为正，默认 0 = 站在书页上）。
     天空、月亮这类"悬在半空"的层要用它，否则底边只能落在地面。
     ★ top 用 -h*res-y，不是 -(h+y)*res：元素先按 res 倍画再 scale(1/res) 缩回去，
       而缩放围绕底边 —— 底边位置等于世界坐标，所以抬升量 y 只减一次，不乘 res。 */
  function xStand(parent,{x=0,y=0,z=0,w,h,svg,rise=true,res=2}){
    const el=document.createElement('div'); el.className='xmStand';
    Object.assign(el.style,{width:w*res+'px',height:h*res+'px',
      left:(-w*res/2)+'px',top:(-h*res-y)+'px',transformOrigin:'50% 100%',
      transform:`translate3d(${x}px,0,${z}px) scale(${1/res})`});
    const f=document.createElement('div');
    f.className='xmFold'+(rise?'':' on');
    /* 深度档：影子大小跟着 z 走，不用每首诗手写 */
    f.classList.add('d-'+(z<-290?'far':(z<-240?'mid':'near')));
    f.innerHTML=svg; el.appendChild(f); parent.appendChild(el); return f;
  }
  function xFlat(parent,{x=0,y=0,z=0,w,d,css='',html='',down=false}){
    const el=document.createElement('div'); el.className='xmFlat';
    el.style.cssText=css;
    Object.assign(el.style,{width:w+'px',height:d+'px',left:(-w/2)+'px',top:(-d/2)+'px',
      transform:`translate3d(${x}px,${-y}px,${z}px) rotateX(${down?-90:90}deg)`});
    el.innerHTML=html; parent.appendChild(el); return el;
  }

  /* ---- 动画 / 计时：全部登记，切换时一键停干净 ---- */
  class Cancel extends Error{}
  function xanim(el,frames,o={}){
    if(!el) return null;
    const a=el.animate(frames,{duration:(o.d||600)/SPEED,delay:(o.delay||0)/SPEED,
      easing:o.e||'ease-in-out',fill:'forwards',iterations:o.it||1,direction:o.dir||'normal'});
    if(RUN) RUN.anims.push(a); return a;
  }
  function xsleep(ms){ const run=RUN;
    return new Promise((res,rej)=>{ const t=setTimeout(()=>RUN===run?res():rej(new Cancel()),ms/SPEED);
      run.timers.push(t); }); }
  function xlater(ms,fn){ const run=RUN;
    const t=setTimeout(()=>{ if(RUN===run) fn(); },ms/SPEED); run.timers.push(t); }

  /* ---- 镜头 ---- */
  const cam={x:0,y:0,z:150,pitch:60,yaw:0,dist:1500,zoom:1};
  function applyCam(){
    const m=FIT*cam.zoom, P=m*cam.dist;
    stageEl.style.perspective=P+'px';
    world.style.transform=`scale3d(${m},${m},${m}) rotateX(${-cam.pitch}deg) rotateY(${cam.yaw}deg) translate3d(${-cam.x}px,${cam.y}px,${-cam.z}px)`;
  }
  function camSet(p){ Object.assign(cam,p); applyCam(); }
  function camTo(to,ms){
    const run=RUN, id=++camId, from={...cam}, t0=performance.now(), dur=ms/SPEED;
    return new Promise(res=>{ const step=now=>{
      if(RUN!==run||id!==camId) return res();
      const k=Math.min(1,(now-t0)/dur), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      for(const key in to){ cam[key]= key==='zoom'
        ? from.zoom*Math.pow(to.zoom/from.zoom,e)
        : from[key]+(to[key]-from[key])*e; }
      applyCam(); k<1?requestAnimationFrame(step):res(); };
      requestAnimationFrame(step); });
  }
  function dimTo(v,ms=900){ xanim(dimEl,[{opacity:getComputedStyle(dimEl).opacity},{opacity:v}],{d:ms}); }

  /* ---- 字幕 ---- */
  function setPoem(t,full){ capPoem.className='poem'+(full?' full':''); capPoem.innerHTML=t; }
  function setPlain(t){ if(capPlain) capPlain.textContent=t; }

  /* ---- 旁白 ----
     ★ 语音解锁（2026-11-23）
     浏览器的规矩：页面在**被用户碰过之前**，speechSynthesis 调 speak() 不出声，
     onstart 不触发，onerror 也不一定来。原来的处理是弹一条居中的大字
     「轻点屏幕，打开声音」，而且只有点在那条提示自己身上才消失 —— 用户：
     "这个应该是迁移过来没有弄掉的功能"。整条提示已删除。

     现在的做法：页面任何地方第一次被按下或按键，就地解锁 ——
     清队列 → 空串预热 → 把当前这句补说出来，不弹任何提示。
     没有语音引擎的环境（或 ?mute=1）照旧静默走时间轴。 */
  let voiceEnabled=false, resumeCue=null;
  function say(text,cue,gap=280){
    const run=RUN;
    if(!run) return Promise.reject(new Cancel());
    return new Promise((resolve,reject)=>{
      const n=VOICE_NORM(text).length;
      const p=(text.match(/[，。！？：；—]/g)||[]).length;
      const est=Math.max(1000,n*255+p*200);
      let fired=false,finished=false;
      const fire=()=>{ if(fired||RUN!==run) return; fired=true; cue?.(); };
      const done=()=>{
        if(finished||RUN!==run) return;
        finished=true;
        resumeCue=null;
        run.timers.push(setTimeout(()=>RUN===run?resolve():reject(new Cancel()),gap/SPEED));
      };
      const playVoice=()=>speakAudio(text,fire,(ok,blocked)=>{
        if(RUN!==run) return;
        if(ok){ done(); return; }
        if(blocked){
          voiceEnabled=false;
          waitingForGesture=!MUTE;
          setPlayUI(false);
        }
        silent();
      });
      const silent=()=>{
        fire();
        const timer=setTimeout(done,est/SPEED);
        run.timers.push(timer);
        resumeCue=()=>{
          clearTimeout(timer);
          if(!playVoice()) silent();
        };
      };
      if(!MUTE&&voiceEnabled&&playVoice()) return;
      silent();
    });
  }

  /* ---- 书（通用外壳） ---- */
  function buildBook(poem){
    world.innerHTML='';
    const cloth='#22324a';
    xFlat(world,{z:150,y:-3,w:458,d:312,css:`background:${cloth};border-radius:4px;box-shadow:0 0 0 2px #1a2638`});
    xFlat(world,{z:150,w:440,d:300,css:`background:${PAPER},${poem.nearPage};border-radius:2px`});
    const edge=document.createElement('div'); edge.className='xmStand';
    Object.assign(edge.style,{width:'440px',height:'5px',left:'-220px',top:'-5px',
      transform:'translate3d(0,0,300px)',
      background:'repeating-linear-gradient(#efe6d2 0 1px,#cbbd9f 1px 2px)'});
    world.appendChild(edge);
    const far=document.createElement('div'); far.className='xmFar';
    far.style.position='absolute';
    far.style.transform='translate3d(0,-3px,0) rotateX(-180deg)'; world.appendChild(far);
    xFlat(far,{z:-160,y:-3,w:440,d:320,css:`background:${PAPER},${poem.farPage};border-radius:2px`});
    /* 封面（合着的书壳）。原来是「纸上山河」四个大字 + 「立体古诗 · 雪梅」。
       问题是：每次切到雪梅，这行书名都会顶满整个镜头，而前三首老引擎里
       根本没有这一页 —— 一致性差，而且书名是产品名，不是这首诗的内容。
       改成素布壳：只留压凹的双线框和正中一枚压印小方。
       翻开这个动作保留（它是纸雕书的语法），书名不再重复出现。 */
    xFlat(far,{z:-164,y:-6,w:458,d:328,down:true,
      css:`background:${cloth};background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.035) 0 1px,rgba(0,0,0,0) 1px 3px);border-radius:4px;display:flex;align-items:center;justify-content:center`,
      html:`<div style="width:404px;height:274px;border:1px solid rgba(201,163,94,.38);border-radius:2px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 7px ${cloth},inset 0 0 0 8px rgba(201,163,94,.2)">
        <div style="width:78px;height:78px;border:1px solid rgba(201,163,94,.3);border-radius:2px;box-shadow:inset 1px 1px 4px rgba(0,0,0,.5),inset -1px -1px 2px rgba(255,255,255,.05)"></div></div>`});
    xFlat(world,{z:0,y:-0.5,w:440,d:36,
      css:'background:linear-gradient(to bottom,rgba(60,40,20,0),rgba(60,40,20,.28) 50%,rgba(60,40,20,0))'});
    return {far};
  }
  async function openBook(book,folds){
    camSet({x:0,y:0,z:150,pitch:62,yaw:0,dist:1600,zoom:.78});
    await xsleep(380);
    xanim(book.far,[{transform:'translate3d(0,-3px,0) rotateX(-180deg)'},
                    {transform:'translate3d(0,-3px,0) rotateX(0deg)'}],
          {d:1300,e:'cubic-bezier(.5,0,.3,1)'});
    camTo({z:-10,y:40,pitch:42,zoom:.82},1900);
    await xsleep(1400);
    folds.forEach((f,i)=>xanim(f,[{transform:'rotateX(88deg)',opacity:0},
      {transform:'rotateX(86deg)',opacity:1,offset:.1},
      {transform:'rotateX(-7deg)',opacity:1,offset:.72},
      {transform:'rotateX(0deg)',opacity:1}],{d:1000,delay:i*260,e:'ease-out'}));
    await xsleep(folds.length*260+420);
  }

  /* ======================= 诗：雪梅 ======================= */
  const BL=`<g id="xmBl"><g fill="#e2576d" stroke="#a92e45" stroke-width=".7"><circle cx="0" cy="-5" r="5"/><circle cx="4.8" cy="-1.5" r="5"/><circle cx="2.9" cy="4.1" r="5"/><circle cx="-2.9" cy="4.1" r="5"/><circle cx="-4.8" cy="-1.5" r="5"/></g><circle r="2.8" fill="#f7b3bf"/><g fill="#f4c542"><circle cx="0" cy="-2.6" r=".9"/><circle cx="2.4" cy="-.6" r=".9"/><circle cx="1.4" cy="2.2" r=".9"/><circle cx="-1.6" cy="2.1" r=".9"/><circle cx="-2.4" cy="-.8" r=".9"/></g></g>`;
  const BRANCH=[["M252,322 C248,288 262,258 250,228 C240,204 228,190 236,166",22],["M238,170 C214,160 190,153 160,152",12],["M160,152 C130,151 100,146 62,132",8],["M62,132 C50,126 40,124 26,118",4],
  ["M240,176 C258,140 272,110 300,80",10],["M300,80 C318,62 332,48 352,30",6],["M300,80 C290,62 292,50 284,36",4],["M236,168 C228,130 212,100 182,72",9],["M182,72 C168,58 162,42 150,24",5],
  ["M182,72 C196,60 208,54 224,46",4],["M252,226 C274,214 296,212 318,196",6],["M300,206 C308,190 320,182 336,176",3.5],["M120,149 C118,130 126,118 121,100",3.5],["M196,155 C202,170 210,178 220,190",3.5]];
  const FLOWERS=[[106,152,1.2,0],[90,141,.85,1],[58,124,.8,0],[142,159,.8,1],[198,163,.9,0],[34,113,.7,1],[208,104,.9,0],[176,62,.8,1],[160,40,.85,0],[226,44,.75,1],
  [266,128,.95,0],[288,94,.85,1],[318,60,.9,0],[344,34,.7,1],[289,48,.75,0],[300,212,.85,1],[330,180,.8,0],[268,216,.7,1],[121,108,.75,0],[127,126,.8,1],[213,184,.8,0],[246,198,.75,1]];
  const SNOW=[
   ["M126,144 C126,134 136,127 146,129 C150,121 166,120 172,128 C180,130 184,140 182,151 C170,151 150,148 126,144Z",1],
   ["M64,131 C64,125 72,121 78,124 C84,120 93,123 94,131 C94,135 93,137 92,137 C82,136 72,134 64,131Z",0],
   ["M222,166 C222,158 232,152 240,156 C246,153 253,160 251,168 C242,169 230,168 222,166Z",0],
   ["M186,84 C186,77 194,73 200,78 C205,77 210,82 208,90 C202,88 194,86 186,84Z",0],
   ["M276,106 C278,98 288,96 292,100 C297,98 302,104 298,110 C292,108 284,106 276,106Z",0],
   ["M292,206 C294,198 304,195 310,199 C315,198 320,203 316,208 C308,207 300,206 292,206Z",0],
   ["M28,116 C29,111 36,109 40,113 C44,112 47,117 44,121 C38,120 32,118 28,116Z",0],
   ["M152,30 C152,25 158,22 162,26 C166,25 169,29 167,34 C162,33 157,32 152,30Z",0]];
  const tree=()=>{
    let s=`<svg viewBox="0 0 380 320"><defs>${BL}<filter id="xmGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
    s+=`<path d="M196,322 C206,302 232,296 252,298 C274,296 300,304 312,322Z" fill="#f7fafd"/><path d="M206,322 C226,312 270,310 306,322Z" fill="#c9d9e8"/>`;
    s+=`<g stroke-linecap="round" fill="none">`+BRANCH.map(([d,w])=>`<path d="${d}" stroke="#35241c" stroke-width="${w}"/>`).join('')+BRANCH.map(([d,w])=>`<path d="${d}" stroke="#5e4232" stroke-width="${Math.max(1,w*.28)}" transform="translate(-.8,-1.4)"/>`).join('')+`</g>`;
    s+=`<g id="xmSnow">`+SNOW.map(([d,main],i)=>`<g class="sc${main?' main':''}" style="transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0)">${main?`<path class="glow" d="${d}" fill="#fff" stroke="#fff" stroke-width="8" filter="url(#xmGlow)" opacity="0"/>`:''}<path d="${d}" fill="#eef4fa"/><path d="${d}" fill="#c3d5e7" transform="translate(0,2.2)" opacity=".9"/><path d="${d}" fill="#f2f7fc"/><path class="shine" d="${d}" fill="#ffffff" opacity="0"/></g>`).join('')+`</g>`;
    s+=FLOWERS.map(([x,y,k,b],i)=>`<g transform="translate(${x},${y}) scale(${k*1.51})"><g class="fl b${b}${i===0?' focal':''}" style="transform-box:fill-box;transform-origin:center;transform:scale(.44)"><use href="#xmBl"/></g></g>`).join('');
    s+=`<g id="xmStars">`+[[132,122,1],[180,124,.8],[160,116,1.2],[186,146,.7],[124,140,.6]].map(([x,y,k])=>`<g transform="translate(${x},${y}) scale(${k})"><path class="star" d="M0,-9 L1.8,-1.8 L9,0 L1.8,1.8 L0,9 L-1.8,1.8 L-9,0 L-1.8,-1.8Z" fill="#fff" style="transform-box:fill-box;transform-origin:center;transform:scale(0)"/></g>`).join('')+`</g>`;
    s+=`<g id="xmBirdPos" style="transform:translate(440px,30px)"><g id="xmBird" opacity="0" style="transform:scale(1.25)"><g id="xmBody" style="transform-origin:0 0">
     <path d="M10,-11 L25,-5 L23,-1.5 L8,-6Z" fill="#5a3a26"/>
     <ellipse cx="2" cy="-11" rx="13" ry="9.5" fill="#9a6a45"/>
     <path d="M-10,-9 C-8,-2 4,0 11,-4 C6,-8 -4,-10 -10,-9Z" fill="#ebdfca"/>
     <path id="xmWing" d="M-2,-17 C6,-19 15,-14 17,-8 C10,-6 2,-8 -2,-12Z" fill="#6b442b" style="transform-origin:-1px -15px"/>
     <path d="M3,-15 C8,-15 12,-12 14,-9 M1,-13 C6,-13 10,-10 11,-8" stroke="#c9a77f" stroke-width="1" fill="none"/>
     <path d="M-2,-3 L-3,0.5 M3,-3 L4,0.5" stroke="#3e281c" stroke-width="1.5" stroke-linecap="round"/>
     <g id="xmHeadB" style="transform-origin:-6px -16px">
      <circle cx="-9" cy="-19" r="7.5" fill="#9a6a45"/>
      <path d="M-16.5,-21 C-14,-28 -4,-28.5 -1.5,-21 C-6,-23.5 -12,-23.5 -16.5,-21Z" fill="#7a3f22"/>
      <ellipse cx="-9.5" cy="-16" rx="5" ry="3.2" fill="#f3ebdb"/><circle cx="-7.5" cy="-15.6" r="1.3" fill="#2a1d16"/>
      <path d="M-14,-13 C-12,-11 -9,-11 -7,-13 L-9,-9.5 C-11,-9 -13,-10 -14,-13Z" fill="#2a1d16"/>
      <g id="xmEyeO"><circle cx="-12.3" cy="-20" r="1.6" fill="#111"/><circle cx="-12.8" cy="-20.5" r=".5" fill="#fff"/></g>
      <path id="xmEyeH" d="M-14.4,-19.6 Q-12.3,-22.2 -10.2,-19.6" stroke="#111" stroke-width="1.3" fill="none" opacity="0"/>
      <path d="M-16,-19.5 L-22,-17.8 L-16,-16.4Z" fill="#3a2a1e"/>
     </g></g>
     <g id="xmBits" opacity="0" fill="#fff" stroke="#b7cbe0" stroke-width=".4"><circle cx="-22" cy="-20" r="1.6"/><circle cx="-26" cy="-14" r="1.2"/><circle cx="-20" cy="-26" r="1.3"/><circle cx="-28" cy="-22" r="1"/></g>
    </g></g>`;
    return s+`</svg>`;
  };
  const back=`<svg viewBox="0 0 440 280"><defs><linearGradient id="xmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8bbd"/><stop offset=".55" stop-color="#9cbfdd"/><stop offset="1" stop-color="#d4e5f1"/></linearGradient></defs>
  <path d="M0,8 C60,0 120,10 180,4 C250,-2 320,8 440,2 V280 H0Z" fill="url(#xmSky)"/>
  <circle cx="338" cy="74" r="40" fill="#fff" opacity=".16"/><circle cx="338" cy="74" r="23" fill="#fffbea" opacity=".9"/>
  <path d="M0,200 L40,170 L70,182 L110,140 L150,175 L185,150 L230,190 L270,150 L300,128 L345,170 L380,152 L440,185 V280 H0Z" fill="#7f9cba"/>
  <g fill="#f5f9fc"><path d="M110,140 L95,154 L104,151 L110,159 L117,150 L125,156Z"/><path d="M300,128 L284,143 L293,140 L300,149 L307,139 L316,144Z"/><path d="M185,150 L174,160 L182,158 L187,164 L192,158 L196,161Z"/><path d="M270,150 L260,159 L268,157 L272,163 L277,157Z"/><path d="M380,152 L370,160 L378,158 L382,164 L388,159Z"/></g>
  <path d="M0,232 C60,212 110,222 160,214 C220,204 270,226 330,212 C380,202 410,214 440,210 V280 H0Z" fill="#f2f7fb"/>
  <path d="M0,252 C70,240 130,250 200,242 C270,236 340,250 440,240 V280 H0Z" fill="#d2e1ee"/></svg>`;
  const pine=(x,b,h)=>{const w=h*.42;return `<path d="M${x},${b-h} L${x-w*.55},${b-h*.45} L${x-w*.3},${b-h*.47} L${x-w},${b} L${x+w},${b} L${x+w*.3},${b-h*.47} L${x+w*.55},${b-h*.45}Z" fill="#2c4054"/><path d="M${x},${b-h} L${x-w*.32},${b-h*.7} L${x},${b-h*.76} L${x+w*.32},${b-h*.7}Z" fill="#f4f8fb"/><path d="M${x-w*.6},${b-h*.3} L${x},${b-h*.36} L${x+w*.6},${b-h*.3} L${x+w*.3},${b-h*.4} L${x-w*.3},${b-h*.4}Z" fill="#f4f8fb"/>`;};
  const hills=`<svg viewBox="0 0 440 120">${pine(28,92,62)}${pine(58,96,40)}${pine(372,90,70)}${pine(400,96,46)}${pine(422,98,34)}${pine(96,100,30)}
  <path d="M0,120 V84 C50,70 100,86 150,80 C200,74 240,90 300,84 C350,78 400,86 440,80 V120Z" fill="#f6f9fc"/><path d="M0,120 V104 C80,96 160,108 240,100 C320,94 380,106 440,100 V120Z" fill="#cfdeec"/></svg>`;
  const drift=`<svg viewBox="0 0 440 46"><path d="M0,46 V24 C40,14 80,22 120,16 C170,8 210,20 250,14 C300,6 350,18 390,12 C410,10 430,16 440,14 V46Z" fill="#fbfdff"/><path d="M0,46 V36 C60,30 120,38 200,32 C280,26 360,36 440,30 V46Z" fill="#cfdeec"/></svg>`;
  const flakes=(seed)=>{const r=rng(seed);let s='<svg viewBox="0 0 440 300"><g class="fkg" opacity="0">';for(let i=0;i<34;i++){s+=`<circle class="fk" cx="${(r()*440).toFixed(1)}" cy="0" r="${(1+r()*2.3).toFixed(1)}" fill="#fff" opacity="${(.65+r()*.35).toFixed(2)}"/>`;}return s+'</g></svg>';};
  const corner=`<path d="M0,0 h34 v6 h-28 v28 h-6Z M12,12 h14 v4 h-10 v10 h-4Z"/>`;
  const wall=`<svg viewBox="0 0 440 340"><defs><linearGradient id="xmWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b88a5c"/><stop offset="1" stop-color="#9a6e47"/></linearGradient></defs>
  <path fill="url(#xmWallG)" fill-rule="evenodd" d="M0,0H440V340H0Z M70,50H370V250H70Z"/>
  <rect x="0" y="268" width="440" height="72" fill="#7a5233"/><path d="M40,282h146v44h-146z M254,282h146v44h-146z" fill="none" stroke="#5c3b23" stroke-width="3"/>
  <rect x="0" y="0" width="24" height="340" fill="#563624"/><rect x="416" y="0" width="24" height="340" fill="#563624"/><rect x="0" y="0" width="440" height="20" fill="#4a2e1e"/>
  <path fill="#48291a" fill-rule="evenodd" d="M58,38H382V262H58Z M70,50H370V250H70Z"/>
  <g fill="#48291a"><g transform="translate(70,50)">${corner}</g><g transform="translate(370,50) scale(-1,1)">${corner}</g><g transform="translate(70,250) scale(1,-1)">${corner}</g><g transform="translate(370,250) scale(-1,-1)">${corner}</g></g>
  <path d="M46,250H394L402,262H38Z" fill="#6e452a"/><rect x="38" y="262" width="364" height="8" fill="#45291a"/></svg>`;

  /* ★ 诗人（第三版）。
     前两版的问题（用户：画的更像人一些）：
       头是一整块黑梯形帽 + 黑椭圆，像戴了个黑盒子；
       身体是一片等宽蓝灰梯形，肩只有 22px 宽（比头 30px 还窄），没有肩也没有腰；
       右手横伸到桌上像"扶着桌子"；左臂完全看不见。

     这一版的三个做法：
       ① 肩宽给到 66（头宽 30 的 2.2 倍），腰收到 58，下摆散到 86 —— 肩→肘→腰→摆
          四个转折，人才站得住。原来的 22→108 是个漏斗。
       ② 头不再是"两个黑块叠在一起"：后脑一个圆 + 软巾一道弧 + 发髻一个团，
          右侧加一道受光边。轮廓是软的，不是硬直边。
       ③ 左袖垂到手腕下面接一只手（指节三道短线），右臂保持不变（它是动画驱动的）。 */
  const poet=`<svg viewBox="0 0 260 340">
  <ellipse cx="118" cy="337" rx="44" ry="5" fill="#000" opacity=".26"/><ellipse cx="200" cy="337" rx="58" ry="4" fill="#000" opacity=".22"/>
  <path d="M156,262 h8 v72 c0,3 -4,4 -8,4z M244,262 h-8 v72 c0,3 4,4 8,4z" fill="#4a2b1a"/><rect x="162" y="318" width="76" height="4" fill="#4a2b1a"/>
  <path d="M150,262 H250 V274 H150Z" fill="#5c3621"/><path d="M154,251 H246 L252,262 H148Z" fill="#8a5a37"/><path d="M148,262 H252" stroke="#a87146" stroke-width="1.2"/>
  <path d="M188,253 H232 L235,260 H185Z" fill="#f8f2e3"/>
  <g id="xmMarks" fill="#1c1a1a">${[0,1,2,3,4,5,6].map(i=>`<rect class="mk" x="${226-i*5.6}" y="254.3" width="1.3" height="4.6" opacity="0"/>`).join('')}</g>
  <ellipse cx="167" cy="256.5" rx="9" ry="3.2" fill="#2b2a2e"/><ellipse cx="167" cy="256" rx="5" ry="1.7" fill="#0f0f13"/>
  <path d="M237,256 L240,250 L243,253 L246,247 L249,253 L251,256Z" fill="#3a3a40"/>
  <!-- 桌上的备用笔：贴图人物手里的笔没法隐藏，两支笔同框会穿帮，所以它不参与显隐。 -->
  <g id="xmBrushRest" opacity="0"><path d="M228,250.2 L254,248.4" stroke="#5a3b22" stroke-width="2.3" stroke-linecap="round"/><path d="M222,251 L228,249.6 L228.4,251.4Z" fill="#111"/></g>

  <!-- ============================================================
       诗人（第十五版）· 剪纸：方巾 + 长袍 + 两条大袖 + 两只鞋

       用户看到第十四版只回了一句：「看下你的诗人 我都笑了」
       —— 那一版是一个"冰箱 / 洗手间标志"。

       为什么像图标而不像人？一条硬规律（这一次才想明白）：

         **人形剪影里最强的"这是人"信号是手臂和脚，不是脸。**
         洗手间标志、人行道标志全靠这两样。把手臂删掉，剩下的
         "梯形身体 + 方块脑袋"就是一块墓碑、一台冰箱。

       前十四版一直在帽子、脸、比例上打转，中间只给过一只"袖口"，
       还被桌沿挡住，读成了挂在桌边的袋子。这一版补三样：

         ① 两条大袖：肩 → 胯，向外鼓、口部张开，左右对称，
            独立成片压在袍上（自己的米白纸边）
         ② 两只手：从袖口下露一小块，深一档
         ③ 腰收 12、下摆再放 24 —— 没有腰，衣服就是一根柱子

       袍摆上那四个镂空圆孔删掉了：一排四个等大的圆点，
       读成"四粒扣子"，那是现代外套的语汇，不是汉服。

       全部硬边纯色、无渐变，每个部件都有米白纸边（#efe6d0 1.1~1.3）。
       ============================================================ -->

  <!-- ============================================================
       诗人（第十六版）· 生图剪纸贴图

       用户一句「你让审图模型按你要求生图一个诗人不就好了吗」——
       对。前十五版是手写 SVG 路径，每一版都在跟"人脸怎么画"死磕。
       这一版交给图像模型：它一次就给出幞头（带软脚）、侧脸、宽袖、
       握笔的手、布鞋，全部齐了，还有纸片的分层描边。
       我这边只做三件事：绿幕抠图 → 抹水印 → 按比例嵌进 viewBox。

       原图 266x760（侧身朝右），这里按高 218.5 放到 y 121.5~340，
       脚底与手绘版一致，桌子/纸/砚台都还在这个 SVG 里不动。

       动画：位图的头不要转（见 03-pitfalls「位图的头不要转」）——
       脚本里已不再驱动 #xmHead；人物的动作落在手（#xmBrushHand）和道具上。
       ============================================================ -->
  <!-- 头：切成独立一片，只是为了它能和身图贴合（下缘 138 与身图上缘 128 重叠 10px）。
       头不要再转：一片硬纸绕脖子摆，观感就是人偶的头在硬摆（用户否过一版）。 -->
  <g id="xmHead" style="transform-origin:107.4px 159.7px">
   <image x="81.8" y="121.5" width="76.47" height="39.67" preserveAspectRatio="none" href="data:image/png;base64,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"/>
  </g>
  <!-- 身：画在头之后，盖住头下缘。 -->
  <g id="xmBodyArt">
   <image x="81.8" y="158.30" width="76.47" height="181.70" preserveAspectRatio="none" href="data:image/png;base64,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"/>
  </g>
  <!-- 笔的部件：位图上拆不出来，留空壳保证 arm() 不报错 -->
  <g id="xmArm"></g>
  <g id="xmBrushHand"></g>

  <g id="xmBubble" style="transform-box:fill-box;transform-origin:30% 100%;transform:scale(0)">
   <g transform="translate(44,146) scale(0.42) translate(-44,-140)">
   <circle cx="150" cy="130" r="6" fill="#eef3f8" stroke="#a9b8c8"/><circle cx="140" cy="144" r="11" fill="#eef3f8" stroke="#a9b8c8"/>
   <path d="M44,104 C26,104 22,80 40,74 C30,56 48,38 66,46 C70,26 98,20 110,34 C120,16 152,16 160,32 C176,20 204,28 202,48 C224,50 230,76 214,86 C228,100 214,122 194,116 C188,132 160,136 150,124 C138,138 108,136 100,124 C86,134 58,130 60,116 C48,120 38,112 44,104Z" fill="#e7eef5" stroke="#a9b8c8" stroke-width="1.5"/>
   <g transform="translate(0,-4)">
    <path d="M130,122 L132.5,60 L135.5,60 L138,122Z" fill="#7b5a3a"/><path d="M114,126 C120,118 148,118 154,126Z" fill="#5d4129"/>
    <g id="xmBeam" style="transform-origin:134px 60px">
     <rect x="74" y="57" width="120" height="6" rx="3" fill="#6b4a2e"/><circle cx="134" cy="60" r="3.5" fill="#c9a764"/>
     <g id="xmPanL" style="transform-origin:78px 60px"><path d="M78,60 L63,90 M78,60 L93,90" stroke="#6b4a2e" stroke-width="1.2"/><path d="M59,90 Q78,102 97,90Z" fill="#8a6a48"/><use href="#xmBl2" transform="translate(78,84) scale(1.15)"/>
      <g class="tag" opacity="0"><rect x="66" y="98" width="24" height="22" rx="4" fill="#fbf3dd" stroke="#b5452f"/><text x="78" y="115" text-anchor="middle" font-size="16" fill="#b5452f" font-family="KaiTi,STKaiti,serif">香</text></g></g>
     <g id="xmPanR" style="transform-origin:190px 60px"><path d="M190,60 L175,90 M190,60 L205,90" stroke="#6b4a2e" stroke-width="1.2"/><path d="M171,90 Q190,102 209,90Z" fill="#8a6a48"/><path d="M178,91 C180,81 188,77 194,80 C199,77 205,83 203,91Z" fill="#fff" stroke="#8eaac4"/>
      <g class="tag" opacity="0"><rect x="178" y="98" width="24" height="22" rx="4" fill="#fbf3dd" stroke="#3f6e9a"/><text x="190" y="115" text-anchor="middle" font-size="16" fill="#3f6e9a" font-family="KaiTi,STKaiti,serif">白</text></g></g>
    </g>
   </g>
   </g>
  </g>  <defs>${BL.replace('id="xmBl"','id="xmBl2"')}</defs>
  </svg>`;

  const brazier=`<svg viewBox="0 0 70 56"><circle cx="35" cy="22" r="24" fill="#ff9a4a" opacity=".22"/><ellipse cx="35" cy="54" rx="26" ry="3" fill="#000" opacity=".3"/>
  <path d="M14,40 L10,54 M56,40 L60,54 M35,44 L35,55" stroke="#4a3220" stroke-width="3" stroke-linecap="round"/>
  <path d="M8,24 H62 C60,38 50,44 35,44 C20,44 10,38 8,24Z" fill="#6e4c2c"/><rect x="6" y="21" width="58" height="5" rx="2" fill="#8a6338"/>
  <g id="xmCoal"><circle cx="24" cy="21" r="5" fill="#ff7a2e"/><circle cx="35" cy="19" r="6" fill="#ffae4a"/><circle cx="46" cy="21" r="5" fill="#ff8a36"/><circle cx="30" cy="22" r="3" fill="#ffd27a"/></g></svg>`;

  const W={x:0,y:150,z:-10,pitch:15,yaw:0,dist:1500,zoom:1};
  const CAMS={
    wide:W,
    win:{x:0,y:178,z:-150,pitch:9,yaw:0,dist:1500,zoom:2.4},
    poet:{x:-98,y:72,z:165,pitch:10,yaw:0,dist:1300,zoom:1.95},
    snow:{x:-40,y:172,z:-150,pitch:15,yaw:0,dist:1500,zoom:5.2},
    bird:{x:-16,y:168,z:-150,pitch:15,yaw:0,dist:1500,zoom:4.4},
    end:{x:0,y:156,z:-10,pitch:16,yaw:-4,dist:1500,zoom:1.02},
    write:{x:-58,y:158,z:130,pitch:13,yaw:0,dist:1400,zoom:1.55}
  };

  const XUE={
    id:'xuemei', title:'雪梅', author:'〔宋〕卢梅坡',
    actNames:['争','阁笔','判白','判香','评出来了'],
    lines:['梅雪争春未肯降','骚人阁笔费评章','梅须逊雪三分白','雪却输梅一段香'],
    acts:4,
    farPage:'linear-gradient(#e6eef6,#f1f5f9)',
    nearPage:'linear-gradient(to bottom,#e9f0f6 0,#e9f0f6 13%,#b48a62 13.4%,#9c7350 100%)',
    build(root){
      const L={};
      L.back=xStand(root,{z:-305,w:440,h:280,svg:back,res:3});
      L.hills=xStand(root,{z:-255,w:440,h:120,svg:hills});
      L.fk1=xStand(root,{z:-205,w:440,h:300,svg:flakes(7),rise:false});
      L.tree=xStand(root,{x:-10,z:-150,w:386,h:306,svg:tree(),res:5});
      L.drift=xStand(root,{z:-95,w:440,h:46,svg:drift});
      L.fk2=xStand(root,{z:-50,w:440,h:300,svg:flakes(19),rise:false});
      xFlat(root,{z:58,y:.5,w:440,d:36,css:'background:linear-gradient(to bottom,rgba(40,22,10,.45),rgba(40,22,10,0))'});
      L.wall=xStand(root,{z:40,w:440,h:340,svg:wall});
      L.poet=xStand(root,{x:-116,z:165,w:196,h:256,svg:poet,res:3});
      L.braz=xStand(root,{x:150,z:245,w:70,h:56,svg:brazier});
      return L;
    },
    rise(L){ return [L.back,L.hills,L.tree,L.drift,L.wall,L.poet,L.braz]; },

    /* ★ 只念四句原句。每一幕 = 一句诗 + 三段静场演出。
       beat(cue,ms)：立刻触发动作，然后等它做完 —— 这就是"画面跟上诗的节奏"。
       原来这里每一段都是 say('雪说：我先来…') 用台词撑时间，现在台词没了，
       节拍还在，所以画面不会因为没声音就停下来。 */
    async play(H,L){
      const $=s=>world.querySelector(s), $$=s=>[...world.querySelectorAll(s)];
      const {sleep,later,anim,camTo,dimTo,setPoem,setAct}=H;
      const say=H.say;
      const beat=(cue,ms)=>{ cue&&cue(); return sleep(ms); };

      const snowfall=(on)=>{ $$('.fkg').forEach(g=>anim(g,[{opacity:on?0:1},{opacity:on?1:0}],{d:1200}));
        if(on) $$('.fk').forEach((c,i)=>{ const r=rng(i+3), d=4200+r()*3000;
          anim(c,[{transform:'translate(0px,-10px)'},{transform:`translate(${(r()*30-15).toFixed(0)}px,310px)`}],
            {d,it:Infinity,e:'linear',delay:-r()*d}); }); };
      const growSnow=(k0,k1,stagger=110)=>$$('.sc').forEach((g,i)=>anim(g,
        [{transform:`scaleY(${k0})`},{transform:`scaleY(${k1*1.06})`,offset:.8},{transform:`scaleY(${k1})`}],
        {d:680,delay:i*stagger*.75,e:'ease-out'}));
      const bloom=(b)=>$$('.fl.b'+b).forEach((f,i)=>anim(f,
        [{transform:'scale(.32)'},{transform:'scale(1.18)',offset:.7},{transform:'scale(1)'}],
        {d:520,delay:i*110,e:'ease-out'}));
      const flash=(big)=>{ const m=$('.sc.main');
        anim(m.querySelector('.shine'),[{opacity:0},{opacity:1,offset:.25},{opacity:big?.85:.3}],{d:900});
        anim(m.querySelector('.glow'),[{opacity:0},{opacity:big?.78:.5,offset:.25},{opacity:big?.42:.12}],{d:900});
        $$('#xmStars .star').forEach((s,i)=>anim(s,
          [{transform:'scale(0) rotate(0deg)'},{transform:'scale(1.2) rotate(45deg)',offset:.4},{transform:'scale(0) rotate(90deg)'}],
          {d:900,delay:i*110}));
        $$('.sc:not(.main) .shine').forEach(p=>anim(p,[{opacity:0},{opacity:.8,offset:.3},{opacity:.2}],{d:1100})); };
      const swing=(amp,ms)=>{ const k=[0,-1,.85,-.65,.45,-.25,0].map(v=>v*amp);
        anim($('#xmBeam'),k.map(v=>({transform:`rotate(${v}deg)`})),{d:ms});
        ['#xmPanL','#xmPanR'].forEach(s=>anim($(s),k.map(v=>({transform:`rotate(${-v}deg)`})),{d:ms})); };
      const arm=(a0,a1,ms,e)=>{ anim($('#xmArm'),[{transform:`rotate(${a0}deg)`},{transform:`rotate(${a1}deg)`}],{d:ms,e});
        anim($('#xmBrushHand'),[{transform:`rotate(${-a0}deg)`},{transform:`rotate(${-a1}deg)`}],{d:ms,e}); };
      let bp=[440,30];
      const birdTo=(x,y,ms,arc=0,e='ease-in-out')=>{ const [x0,y0]=bp; bp=[x,y];
        anim($('#xmBirdPos'),[{transform:`translate(${x0}px,${y0}px)`},
          {transform:`translate(${(x0+x)/2}px,${(y0+y)/2-arc}px)`},
          {transform:`translate(${x}px,${y}px)`}],{d:ms,e}); };
      const bodyTo=(r0,r1,ms,s0=1,s1=1)=>anim($('#xmBody'),[{transform:`rotate(${r0}deg) scale(${s0})`},{transform:`rotate(${r1}deg) scale(${s1})`}],{d:ms});
      const headK=(frames,ms)=>anim($('#xmHeadB'),frames.map(v=>({transform:`rotate(${v}deg)`})),{d:ms});

      /* ================= 开场 ================= */
      setPoem('');
      await camTo(CAMS.wide,1900);
      setPoem('雪　梅');
      await say('雪梅。宋代，卢梅坡。');
      await sleep(200);

      /* ================= 第一幕：梅雪争春未肯降 ================= */
      setAct(1); setPoem('梅雪争春未肯降');
      camTo(CAMS.win,5000);
      await say('梅雪争春未肯降。梅花开着，雪还在下，谁也不肯让谁。',()=>{ snowfall(true); });
      await beat(()=>growSnow(0,.7), 1300);
      await beat(()=>bloom(0), 1150);
      await beat(()=>{ growSnow(.7,1,50); later(450,()=>bloom(1)); }, 1800);
      snowfall(false);
      await sleep(280);

      /* ================= 第二幕：骚人阁笔费评章 ================= */
      setAct(2); setPoem('骚人阁笔费评章');
      camTo(CAMS.poet,2000);
      await say('骚人阁笔费评章。诗人把笔停下来了：一个白得干净，一个香得好闻，他判不出来。',()=>{
        anim($('#xmArm'),[{transform:'rotate(0deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(0deg)'}],{d:1400,it:2});
        anim($('#xmBrushHand'),[{transform:'rotate(8deg)'},{transform:'rotate(4deg)'},{transform:'rotate(8deg)'}],{d:1400,it:2});
      });
      /* 天平先出来：他想评，左右称一称 */
      await beat(()=>{ anim($('#xmBubble'),[{transform:'scale(0)'},{transform:'scale(1.08)',offset:.7},{transform:'scale(1)'}],{d:700,e:'ease-out'});
        later(450,()=>swing(12,1900)); }, 1450);
      /* 这里原来是"左看看右看看"：整颗头绕脖子 #xmHead 左右各转 9°。
         位图的头是一整片硬纸，转起来就是一个人偶头在摆 —— 用户：头不需要再动了。
         现在头全程不动，改成只有手在犹豫（笔尖抖几下）+ 天平继续晃。 */
      await beat(()=>{ anim($('#xmBrushHand'),[{transform:'rotate(0deg)'},
          {transform:'rotate(-5deg)',offset:.3},{transform:'rotate(3deg)',offset:.55},
          {transform:'rotate(-2deg)',offset:.8},{transform:'rotate(0deg)'}],{d:1900});
        swing(14,2000); }, 1800);
      /* 阁笔：手松开 → 笔落下 */
      await beat(()=>{ arm(-5,-11,600);
        later(650,()=>{ $('#xmBrushHand').style.visibility='hidden';
          /* 手里那支笔下不来（贴图拆不出笔），所以笔架不再冒出第二支 —— 见 xmBrushRest 注释 */
          arm(-11,0,800,'ease-in-out'); }); }, 1350);
      await sleep(320);

      /* ================= 第三幕：梅须逊雪三分白 ================= */
      setAct(3); setPoem('梅须逊雪三分白');
      anim($('#xmBubble'),[{transform:'scale(1)'},{transform:'scale(0)'}],{d:400});
      camTo(CAMS.snow,2000);
      await say('梅须逊雪三分白。比白，梅花差雪三分——不多，但这三分梅认输。',()=>{ dimTo(.85,800); flash(false); });
      await beat(()=>flash(true), 1500);
      await beat(()=>{ flash(true); later(900,()=>flash(true)); }, 1650);
      await sleep(200);

      /* ================= 第四幕：雪却输梅一段香 ================= */
      setAct(4); setPoem('雪却输梅一段香');
      dimTo(.6,1200); camTo(CAMS.bird,2200);
      /* ★ 第一次飞向的位置：从 (158,123) 改到 (182,139)。
         原来那个点在雪块（x126~184, y120~151）里偏左，左边 31px 就是一朵花
         (127,126)、下面 36px 还有一朵 (142,159)，鸟被花围住 ——
         看起来一直在闻花，不是闻雪。
         新位置在雪块右段：最近的花在 (198,163)，离 42px，
         嘴尖落 (160,121)，正好压在雪面上缘。 */
      await say('雪却输梅一段香。比香，雪要全输：雪再白，也没有味道。',()=>{
        $('#xmBird').setAttribute('opacity','1');
        birdTo(200,150,2200,40,'ease-out');
        anim($('#xmWing'),[{transform:'rotate(0deg)'},{transform:'rotate(-38deg)'},{transform:'rotate(0deg)'}],{d:180,it:11});
      });
      await sleep(150);
      /* 闻雪：什么也没有 */
      await beat(()=>{ bodyTo(0,-22,500); headK([0,-25,-30,-25,-30],1000); }, 1400);
      /* 抬头愣一下 */
      await beat(()=>{ bodyTo(-22,0,400); headK([-30,0,14,-14,14,-14,0],1150);
        anim($('#xmBits'),[{opacity:0,transform:'translate(0,0)'},{opacity:1,transform:'translate(-3px,-2px)',offset:.3},{opacity:0,transform:'translate(-9px,4px)'}],{d:900}); }, 1200);
      /* 飞到花前：闻到了 */
      await beat(()=>{ birdTo(122,153,700,14);
        later(600,()=>{ bodyTo(0,-28,500); headK([0,-58,-52,-60,-52,-60],1600);
          later(1100,()=>{ $('#xmEyeO').style.opacity=0; $('#xmEyeH').setAttribute('opacity','1');
            bodyTo(-28,-24,500,1,1.1); }); }); }, 2000);
      await beat(()=>{ anim($('#xmBody'),[{transform:'rotate(-24deg) scale(1.1)'},{transform:'rotate(-18deg) scale(1.13)'},{transform:'rotate(-24deg) scale(1.1)'}],{d:800,it:2}); }, 950);
      await sleep(240);

      /* ================= 收尾：他提笔了 ================= */
      setAct(5); setPoem('');
      dimTo(0,1200); camTo(CAMS.write,2200);
      await beat(()=>{ anim($('#xmBubble'),[{transform:'scale(0)'},{transform:'scale(1.08)',offset:.7},{transform:'scale(1)'}],{d:700});
        $$('#xmBubble .tag').forEach((t,i)=>anim(t,[{opacity:0},{opacity:1}],{d:500,delay:600+i*500}));
        swing(10,2000); later(700,()=>flash(true)); }, 2100);
      /* 提笔、写字 */
      await beat(()=>{ arm(0,-11,1000);
        later(1000,()=>{
          $('#xmBrushHand').style.visibility='visible'; arm(-11,0,500);
          later(450,()=>{ anim($('#xmArm'),[{transform:'rotate(0deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(0deg)'}],{d:700,it:4});
            $$('.mk').forEach((m,i)=>anim(m,[{opacity:0},{opacity:1}],{d:170,delay:i*260})); }); }); }, 3300);
      camTo(CAMS.end,800);
      await sleep(1600);
      const readCameras=[CAMS.win,CAMS.poet,CAMS.snow,CAMS.bird];
      for(let i=0;i<POEM.lines.length;i++){
        setAct(i+1);
        setPoem(POEM.lines[i]);
        camTo(readCameras[i],900);
        await say(POEM.lines[i],null,380);
      }
      setPoemHi(-1);
      setPoem('');
      camTo(CAMS.end,900);
    }
  };

  /* ======================= 诗：暮江吟 =======================
     构图方向来自第 0.9 步：三张参考稿里选的"横卷式"（低太阳在左、
     一道橙色光带贴着水面斜铺出去、水面被一条斜线分成两半）。

     用户定的两条铁律：
       ① 红只用一种红 —— 参考稿里模型把红区又叠了一层暗红，读起来成了三种颜色，
          「半江瑟瑟半江红」的两种色对比被冲淡。红区内的层次只用**同色系波纹线**。
       ② 露珠和月牙必须在画面里 —— 这是"露似真珠月似弓"两个比喻的落点。

     世界坐标约定（跟雪梅一致）：画面下缘 y=0，画面宽 440，z 越负越远。
     本诗把"地平线"定在 y=-170：天空占 y∈[-460,-170]，水面占 y∈[-170,0]。
     所有层都是竖立的纸板（立体书的语法），纵深靠层间 z 拉开。 */

  const mjSky=`<svg viewBox="0 0 440 290" preserveAspectRatio="none">
    <defs><linearGradient id="mjSkyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b4653"/><stop offset=".34" stop-color="#5b6870"/>
      <stop offset=".62" stop-color="#8b887d"/><stop offset=".84" stop-color="#b79170"/>
      <stop offset="1" stop-color="#d2a077"/></linearGradient></defs>
    <rect width="440" height="290" fill="url(#mjSkyG)"/>
    <path d="M0,96 C88,88 168,100 258,92 C328,86 388,96 440,90 V104 C388,110 328,100 258,106 C168,114 88,102 0,110 Z" fill="#ffffff" opacity=".06"/>
    <path d="M0,168 C80,162 150,172 230,166 C310,160 380,170 440,164 V176 C380,182 310,172 230,178 C150,184 80,174 0,180 Z" fill="#ffe2bf" opacity=".12"/>
    <rect id="mjSkyDark" width="440" height="290" fill="#1b2831" opacity="0"/>
  </svg>`;

  const mjSun=`<svg viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="25" fill="#f0a95f" opacity=".2"/>
    <circle cx="32" cy="32" r="18" fill="#f4b06a"/>
    <circle cx="32" cy="32" r="18" fill="none" stroke="#dd8742" stroke-width="1.4"/>
    <circle cx="32" cy="32" r="11" fill="#fbd39b" opacity=".7"/>
  </svg>`;

  /* 月牙用"两个圆 + evenodd"挖出来 —— <mask> 在 CSS3D 变换的 SVG 里不生效（老坑）。 */
  const mjMoon=`<svg viewBox="0 0 48 48">
    <path fill-rule="evenodd" fill="#f2e8cd" d="M9,24 a15,15 0 1,0 30,0 a15,15 0 1,0 -30,0
      M18,22 a13,13 0 1,0 26,0 a13,13 0 1,0 -26,0"/>
  </svg>`;

  const mjBank=`<svg viewBox="0 0 440 26">
    <path d="M0,26 V15 C48,9 96,14 148,11 C208,7 268,13 326,9 C376,6 414,11 440,8 V26 Z" fill="#36423d"/>
    <path d="M0,15 C48,9 96,14 148,11 C208,7 268,13 326,9 C376,6 414,11 440,8" fill="none" stroke="#2a332f" stroke-width="1.5"/>
  </svg>`;

  /* 水面：绿一整片 + 红一整块（一种红）。
     分界从 (150,0) 斜到 (300,170)：梯形面积 = (150+300)/2×170，占全幅 51% —— 正好"半江"。 */
  const mjWater=`<svg viewBox="0 0 440 170">
    <defs>
      <linearGradient id="mjWg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a6b61"/><stop offset="1" stop-color="#2c4842"/></linearGradient>
      <linearGradient id="mjWr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c46b45"/><stop offset="1" stop-color="#95452e"/></linearGradient>
    </defs>
    <rect width="440" height="170" fill="url(#mjWg)"/>
    <path id="mjRed" d="M0,0 L112,0 L302,170 L0,170 Z" fill="url(#mjWr)" opacity="0"/>
    <g id="mjWv" fill="none" stroke="#1e3531" stroke-width="1.5" opacity=".55">
      <path d="M150,18 C190,14 226,22 266,17 C306,12 360,20 440,15"/>
      <path d="M168,42 C206,38 240,46 280,41 C322,36 372,44 440,39"/>
      <path d="M186,68 C224,64 258,72 298,67 C340,62 390,70 440,65"/>
      <path d="M204,96 C242,92 276,100 316,95 C358,90 408,98 440,93"/>
      <path d="M222,126 C260,122 294,130 334,125 C376,120 420,128 440,123"/>
      <path d="M240,154 C278,150 312,158 352,153 C394,148 424,156 440,151"/>
    </g>
    <g id="mjWv2" fill="none" stroke="#e0a077" stroke-width="1.5" opacity=".3">
      <path d="M0,20 C40,16 80,24 118,19 C136,17 146,20 152,24"/>
      <path d="M0,48 C38,44 78,52 116,47 C140,44 158,50 172,56"/>
      <path d="M0,78 C36,74 76,82 114,77 C146,73 172,82 196,92"/>
      <path d="M0,110 C34,106 74,114 112,109 C152,104 186,116 218,128"/>
      <path d="M0,142 C32,138 72,146 110,141 C158,135 198,150 240,164"/>
    </g>
    <path id="mjEdge" d="M112,0 L302,170" stroke="#e9b98d" stroke-width="1.6" opacity="0"/>
  </svg>`;

  /* 光带：独立一片纸。scaleX 从太阳那一端（68,18）展开 = 「铺」这个字。
     不能用 clip-path —— 整个 .xmFold 立起来时会被一起裁掉，光带就"提前铺好了"。 */
  const mjBand=`<svg viewBox="0 0 440 170">
    <defs><linearGradient id="mjBandGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7bb72" stop-opacity=".95"/>
      <stop offset=".5" stop-color="#e9833c" stop-opacity=".82"/>
      <stop offset="1" stop-color="#c25d2a" stop-opacity=".5"/></linearGradient></defs>
    <g id="mjBandG" style="transform-origin:70px 14px">
      <path d="M50,9 L120,9 L378,170 L262,170 Z" fill="#f7b473" opacity=".12"/>
      <path d="M64,11 L104,11 L340,170 L278,170 Z" fill="#f2a763" opacity=".2"/>
      <path d="M72,12 C78,11 84,13 92,11 L318,168 C312,170 302,170 292,169 Z" fill="url(#mjBandGrad)"/>
      <path d="M77,12 L88,12 L312,169 L300,169 Z" fill="#ffc286" opacity=".26"/>
    </g>
  </svg>`;

  const mjShore=`<svg viewBox="0 0 440 120">
    <path d="M0,52 C26,66 52,88 84,120 L0,120 Z" fill="#2b3733"/>
    <path d="M0,52 C26,66 52,88 84,120" fill="none" stroke="#212b28" stroke-width="1.6"/>
    <ellipse cx="24" cy="96" rx="9" ry="4" fill="#3a4641" opacity=".9"/>
    <ellipse cx="48" cy="112" rx="7" ry="3.4" fill="#39443f" opacity=".85"/>
  </svg>`;

  /* 芦苇 + 露珠同一片纸：露珠要精确挂在叶尖上，分两层一定对不齐。 */
  const mjReed=`<svg viewBox="0 0 200 250">
    <g fill="none" stroke="#1a2420" stroke-linecap="round">
      <path d="M104,250 C100,206 106,164 96,126" stroke-width="4.4"/>
      <path d="M126,250 C128,212 122,180 132,148" stroke-width="3.4"/>
      <path d="M84,250 C80,220 86,196 74,170" stroke-width="2.6"/>
    </g>
    <path d="M98,130 C118,122 142,118 168,124 C140,130 116,136 98,140 Z" fill="#18221e"/>
    <path d="M110,146 C130,142 154,144 176,154 C150,154 128,154 110,152 Z" fill="#1b2622"/>
    <path d="M132,152 C152,146 174,146 192,156 C168,156 148,158 132,158 Z" fill="#16201c"/>
    <path d="M74,172 C92,168 112,170 130,180 C106,178 88,178 74,178 Z" fill="#19241f"/>
    <path d="M96,126 C104,112 118,104 138,104 C120,112 108,120 96,132 Z" fill="#141d19"/>
    <g fill="#4e4030">
      <ellipse cx="92" cy="112" rx="4.6" ry="13" transform="rotate(-8 92 112)"/>
      <ellipse cx="129" cy="140" rx="3.8" ry="10" transform="rotate(6 129 140)"/>
    </g>
    <circle id="mjDewGlow" cx="139" cy="117" r="15" fill="#fff8e2" opacity="0"/>
    <g id="mjDew" style="transform-origin:139px 117px">
      <circle cx="139" cy="117" r="7.2" fill="#e9f3ef" opacity=".92"/>
      <circle cx="139" cy="117" r="7.2" fill="none" stroke="#a9c6bc" stroke-width="1.1"/>
      <circle cx="136.8" cy="114.4" r="2.2" fill="#ffffff"/>
      <circle cx="141.4" cy="120" r="1.2" fill="#ffffff" opacity=".6"/>
    </g>
  </svg>`;

  const MCAMS={
    wide:  {x:0,   y:240, z:-268, pitch:15, yaw:0, dist:1500, zoom:0.95},
    sun:   {x:0,   y:196, z:-320, pitch:12, yaw:0, dist:1500, zoom:1.75},
    split: {x:6,   y:96,  z:-330, pitch:26, yaw:0, dist:1500, zoom:1.9},
    night: {x:-8,  y:232, z:-278, pitch:16, yaw:0, dist:1500, zoom:1.12},
    dew:   {x:-101,y:133, z:-166, pitch:9,  yaw:0, dist:1400, zoom:4.6},
    moonup:{x:20,  y:300, z:-320, pitch:12, yaw:0, dist:1500, zoom:1.5},
    end:   {x:0,   y:240, z:-268, pitch:15, yaw:0, dist:1500, zoom:0.94}
  };

  const MJ={
    id:'mujiang', title:'暮江吟', author:'〔唐〕白居易',
    actNames:['铺','一半红','入夜','珠与月'],
    farPage:'linear-gradient(#dde6e8,#ecf0f0)',
    nearPage:'linear-gradient(to bottom,#e2e9eb 0,#e2e9eb 13%,#a88c6b 13.4%,#8d7254 100%)',
    build(root){
      const L={};
      L.sky  =xStand(root,{z:-380,y:170,w:440,h:290,svg:mjSky,res:3});
      L.moon =xStand(root,{z:-374,y:326,x:128,w:48,h:48,svg:mjMoon,res:4});
      L.sun  =xStand(root,{z:-368,y:152,x:-150,w:64,h:64,svg:mjSun,res:3});
      L.bank =xStand(root,{z:-360,y:170,w:440,h:26,svg:mjBank,res:3});
      L.water=xStand(root,{z:-340,y:0,w:440,h:170,svg:mjWater,res:3});
      L.band =xStand(root,{z:-332,y:0,w:440,h:170,svg:mjBand,res:3});
      L.shore=xStand(root,{z:-210,y:0,w:440,h:120,svg:mjShore,res:3});
      L.reed =xStand(root,{z:-160,y:0,x:-156,w:200,h:250,svg:mjReed,res:3});
      /* 月亮不进 rise 列表：它的 fold 保持折叠（CSS 默认不可见），
         第四幕才让它自己从书页上立起来 —— 这才是"升"的纸雕语法 */
      /* 光带初始宽度为零：幕一才"铺"出去 */
      const bg=L.band.querySelector('#mjBandG');
      if(bg) bg.style.transform='scaleX(0)';
      return L;
    },
    rise(L){ return [L.sky,L.bank,L.water,L.band,L.sun,L.shore,L.reed]; },

    async play(H,L){
      const $=s=>world.querySelector(s);
      const {sleep,later,anim,camTo,dimTo,setPoem,setAct}=H;
      const say=H.say;
      const beat=(cue,ms)=>{ cue&&cue(); return sleep(ms); };
      const bandG=L.band.querySelector('#mjBandG');

      /* ================= 开场 ================= */
      setPoem('');
      await camTo(MCAMS.wide,1800);
      setPoem('暮江吟');
      await say('暮江吟。唐代，白居易。');
      await sleep(180);

      /* ========= 幕一 · 一道残阳铺水中 ========= */
      setAct(1); setPoem('一道残阳铺水中');
      camTo(MCAMS.sun,2400);
      await say('一道残阳铺水中。',()=>{
        /* 太阳往下沉：残阳之所以"残"，是靠下沉演出来的，不是靠颜色 */
        anim(L.sun,[{transform:'translateY(-8px)'},{transform:'translateY(3px)'}],{d:3600,e:'ease-in'});
      });
      /* 「铺」是这一句唯一的动词：光不是照下来，是从太阳脚下贴着水面摊开 */
      await beat(()=>{
        anim(bandG,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{d:1300,e:'ease-out'});
        anim($('#mjRed'),[{opacity:0},{opacity:1}],{d:1100,delay:300,e:'ease-out'});
        anim($('#mjEdge'),[{opacity:0},{opacity:.34}],{d:1200,delay:700});
      },1700);
      await beat(()=>{ anim($('#mjWv2'),[{opacity:.3},{opacity:.46},{opacity:.3}],{d:2200}); },1400);

      /* ========= 幕二 · 半江瑟瑟半江红 ========= */
      setAct(2); setPoem('半江瑟瑟半江红');
      camTo(MCAMS.split,2400);
      await say('半江瑟瑟半江红。',()=>{
        anim($('#mjWv'),[{transform:'translateX(0px)'},{transform:'translateX(-30px)'}],{d:6000,it:Infinity,e:'linear'});
        anim($('#mjWv2'),[{transform:'translateX(0px)'},{transform:'translateX(18px)'}],{d:7000,it:Infinity,e:'linear'});
      });
      /* 分界那条光边亮一下：让"一半一半"是肉眼看见的，不靠观众自己量 */
      await beat(()=>{ anim($('#mjEdge'),[{opacity:.34},{opacity:.68},{opacity:.34}],{d:2000}); },1800);

      /* ========= 幕三 · 可怜九月初三夜 ========= */
      setAct(3); setPoem('可怜九月初三夜');
      camTo(MCAMS.night,2800);
      await say('可怜九月初三夜。',()=>{
        dimTo(.36,2800);
        anim($('#mjSkyDark'),[{opacity:0},{opacity:.62}],{d:3000});
        anim(L.sun,[{opacity:1},{opacity:0}],{d:2200,delay:600});
        /* 太阳没了光就没了：光带是"残阳"照出来的，不是自己会亮的 */
        anim(L.band,[{opacity:1},{opacity:.12}],{d:2600,delay:500});
        /* 红区不能半透明留着：赭红透过深绿会混成土黄，读成沙地。
           夜来了光就没了，红只剩一线余温 */
        anim($('#mjRed'),[{opacity:1},{opacity:.16}],{d:2600});
      });
      await beat(()=>{ anim($('#mjSkyDark'),[{opacity:.62},{opacity:.7},{opacity:.62}],{d:2400}); },1500);

      /* ========= 幕四 · 露似真珠月似弓 ========= */
      setAct(4); setPoem('露似真珠月似弓');
      camTo(MCAMS.dew,2600);
      await say('露似真珠。',()=>{
        anim($('#mjDew'),[{transform:'scale(1)'},{transform:'scale(1.28)'},{transform:'scale(1)'}],{d:1100});
        anim($('#mjDewGlow'),[{opacity:0},{opacity:.9},{opacity:.3}],{d:1200});
      });
      /* 再闪一次：一次闪烁读成"反光"，两次才读成"这是一颗珠子" */
      await beat(()=>{ anim($('#mjDewGlow'),[{opacity:.3},{opacity:.72},{opacity:.22}],{d:1500}); },1400);
      camTo(MCAMS.end,2800);
      await say('月似弓。',()=>{
        /* xStand 返回的就是那片纸（.xmFold）本身，不要再往下找 .xmFold */
        anim(L.moon,[{transform:'rotateX(88deg)',opacity:0},
                 {transform:'rotateX(86deg)',opacity:1,offset:.15},
                 {transform:'rotateX(-5deg)',opacity:1,offset:.8},
                 {transform:'rotateX(0deg)',opacity:1}],{d:1700,e:'ease-out'});
      });
      await beat(()=>{ anim(L.moon,[{filter:'brightness(1)'},{filter:'brightness(1.35)'},{filter:'brightness(1)'}],{d:1600}); },1200);

      /* 收尾就停在这个全景：露珠在左下、月牙在右上，一次看全两个比喻 */
      await sleep(1600);
    }
  };

  /* ---- 生命周期 ---- */
  function stop(){
    if(RUN){ RUN.anims.forEach(a=>{try{a.cancel();}catch(e){}}); RUN.timers.forEach(clearTimeout); }
    RUN=null; camId++; resumeCue=null; voiceEnabled=false;
    stopAudio();
    setPlayUI(false);
  }
  function layout(){
    if(!stageEl.offsetWidth) return;
    const w=stageEl.clientWidth, h=stageEl.clientHeight;
    /* 横屏原来 avail 只给 0.70：1200x900 下 FIT=1.34，书页 590 宽，
       只占画面一半，下面空出 240px。给到 0.78，书才立得满。 */
    const portrait=h>w*1.05, cy=portrait?38:44;
    const avail=h*(portrait?.64:.78);
    FIT=Math.min(w*.95/440, avail/470);
    world.style.top=cy+'%';
    stageEl.style.perspectiveOrigin=`50% ${cy}%`;
    dimEl.style.setProperty('--cy',cy+'%');
    applyCam();
  }
  async function play(withVoice){
    stop();
    const run=RUN={anims:[],timers:[]};
    done=false;
    voiceEnabled=withVoice&&!MUTE;
    setPlayUI(voiceEnabled);
    setPoemHi(-1);
    const rep=document.getElementById('xmReplay'); if(rep) rep.style.display='none';
    dimEl.getAnimations().forEach(a=>a.cancel()); dimEl.style.opacity=0;
    setPoem(''); setPlain('');
    layout();
    /* ★ 多首诗共用一个舞台：按当前诗的 id 取它的场景（没有注册就退回雪梅）。
       SCENES 里每一项只要给三样东西：build(root) / rise(L) / play(H,L)。 */
    const S=SCENES[POEM.id]||SCENES.xuemei;
    const book=buildBook(S);
    const L=S.build(world);
    const H={say,sleep:xsleep,later:xlater,anim:xanim,camTo,dimTo,setPoem,setPlain,
             setAct:n=>{
               setPoemHi(n<=POEM.lines.length?n-1:-1);
               document.querySelectorAll('#acts .actdot').forEach((x,i)=>x.classList.toggle('on',i===n-1));
               const t=document.getElementById('acttxt');
               if(t) t.textContent=((S.actNames||[])[n-1])||'';
             }};
    try{
      await openBook(book,S.rise(L));
      if(RUN!==run) return;
      await S.play(H,L);
      if(RUN!==run) return;
      if(rep) rep.style.display='block';
      done=true; voiceEnabled=false; waitingForGesture=false;
      setPlayUI(false);   /* 这一遍走完了：▶ 再按应该是"从头再来"，不是"解锁声音" */
    }catch(e){ if(!(e instanceof Cancel)) console.error(e); }
  }

  const SCENES={}; SCENES.xuemei=XUE; SCENES.mujiang=MJ;

  let on=false, done=false;
  return {
    enter(withVoice){
      on=true; done=false; stageEl.classList.add('on');
      document.body.classList.add('xm-on');
      /* 接管底部幕点条：五个点，名字用这一版的五段 */
      const acts=document.getElementById('acts'), bar=document.getElementById('actbar');
      const SN=SCENES[POEM.id]||SCENES.xuemei;
      const names=SN.actNames||[];
      if(acts&&bar){
        acts.innerHTML='';
        names.forEach(n=>{
          const d=document.createElement('span'); d.className='actdot'; d.title=n; acts.appendChild(d);
        });
        bar.classList.add('on');
      }
      /* 上一首的幕名会留在这里（实测切回雪梅后还写着"横看成岭"），必须先清掉 */
      const at=document.getElementById('acttxt'); if(at) at.textContent='';
      layout();
      play(withVoice);
    },
    leave(){
      on=false; stop();
      stageEl.classList.remove('on');
      document.body.classList.remove('xm-on');
      world.innerHTML='';
    },
    restart(){ if(on){ waitingForGesture=false; play(true); } },
    pause(){ if(on) stop(); },
    speakNow(){
      if(!on) return;
      if(voiceEnabled){ stop(); return; }
      if(done||!RUN){ play(true); return; }
      voiceEnabled=!MUTE;
      setPlayUI(voiceEnabled);
      if(voiceEnabled) resumeCue?.();
    },
    isOn(){ return on; },
    layout,
    _stage:stageEl
  };
})();

  /* ★ 「↻ 再看一遍」原来根本没有绑定 onclick —— 代码里只有 display 的显示/隐藏，
     所以播完点它一点反应都没有（用户：点再看一遍没反应）。
     顺手把冒泡截住：这一下只是重播，不该穿透到舞台上的其它手势。 */
  (function(){
    const rep=document.getElementById('xmReplay');
    if(rep) rep.onclick=e=>{ e.stopPropagation(); XM.restart(); };
  })();


  /* =========================================================
   8. 桌上的文具与台灯
   ========================================================= */
const matTeal=new T.MeshStandardMaterial({color:0x3f8f7c, roughness:0.36, metalness:0.08});
const matBrass=new T.MeshStandardMaterial({color:0xd7b26a, roughness:0.30, metalness:0.72});
const matDark=new T.MeshStandardMaterial({color:0x24514a, roughness:0.5, metalness:0.05});

function addLamp(){
  const g=new T.Group();
  g.position.set(-2.28, 0, 0.62);
  g.rotation.y=0.30;

  // 底座
  const base=new T.Mesh(new T.CylinderGeometry(0.19,0.22,0.035,44), matTeal);
  base.position.y=0.018; base.castShadow=true; base.receiveShadow=true; g.add(base);
  const brim=new T.Mesh(new T.TorusGeometry(0.215,0.011,10,48), matBrass);
  brim.rotation.x=Math.PI/2; brim.position.y=0.006; g.add(brim);
  const knob=new T.Mesh(new T.SphereGeometry(0.016,14,10), matBrass);
  knob.position.set(0.12,0.042,0.09); g.add(knob);

  // 鹅颈
  const neckPts=[
    new T.Vector3(0,0.04,0),
    new T.Vector3(-0.02,0.30,0.02),
    new T.Vector3(-0.04,0.62,0.04),
    new T.Vector3(0.06,0.88,0.10),
    new T.Vector3(0.26,1.02,0.18),
    new T.Vector3(0.46,0.98,0.22)
  ];
  const neck=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(neckPts), 60, 0.016, 10, false), matTeal);
  neck.castShadow=true; g.add(neck);

  // 灯罩（车削）
  const shadeG=new T.Group();
  shadeG.position.set(0.50,0.93,0.20);
  shadeG.rotation.z=-0.26; shadeG.rotation.x=0.12;
  const shade=new T.Mesh(new T.SphereGeometry(0.245,44,26,0,6.2832,0,Math.PI*0.54), matTeal);
  shade.scale.set(1,0.80,1);
  /* 罩子不投影：它是一个**碗形**，投在浅色书页上的硬影是一弯月牙 ——
     庐山的深色水潭上完全看不出来，白帝城一片浅水就暴露成"水里有个月亮"。
     真实台灯罩向上开口、被自己的光照着，本来也不该有这块硬影。
     底座和灯颈的影子留着，灯才不会像飘在桌上。 */
  shade.castShadow=false; shade.receiveShadow=true;
  shadeG.add(shade);
  // 罩口红铜圈
  const mouth=new T.Mesh(new T.TorusGeometry(0.238,0.0085,10,52), matBrass);
  mouth.rotation.x=Math.PI/2;
  mouth.position.y=-0.004;
  shadeG.add(mouth);
  // 顶部铜帽
  const cap=new T.Mesh(new T.SphereGeometry(0.028,16,12,0,6.2832,0,Math.PI/2), matBrass);
  cap.position.y=0.196; shadeG.add(cap);
  // 灯泡
  const bulb=new T.Mesh(new T.SphereGeometry(0.055,18,14,0,6.2832,0,Math.PI*0.62),
    new T.MeshStandardMaterial({color:0xfff4dd, emissive:0xffdca8, emissiveIntensity:1.5, roughness:0.35}));
  bulb.rotation.x=Math.PI; bulb.position.y=-0.012; shadeG.add(bulb);
  const lampLight=new T.PointLight(0xffd3a0, 1.1, 3.6, 2);
  lampLight.position.set(0,-0.12,0); shadeG.add(lampLight);
  g.add(shadeG);

  // 电线
  const cordPts=[
    new T.Vector3(-0.16,0.012,0.02),
    new T.Vector3(-0.42,0.008,0.06),
    new T.Vector3(-0.72,0.006,-0.10),
    new T.Vector3(-1.05,0.005,0.20),
    new T.Vector3(-1.42,0.005,0.05)
  ];
  const cord=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cordPts),50,0.009,8,false),
    new T.MeshStandardMaterial({color:0x2b2118, roughness:0.85}));
  cord.castShadow=true; g.add(cord);

  scene.add(g);
}
addLamp();

function addStationery(){
  // 笔筒
  const cup=new T.Group();
  cup.position.set(-1.60,0,0.86);
  const body=new T.Mesh(new T.CylinderGeometry(0.072,0.062,0.135,30,1,true),
    new T.MeshStandardMaterial({color:0xd08a5c, roughness:0.62, side:T.DoubleSide}));
  body.position.y=0.0675; body.castShadow=true; body.receiveShadow=true; cup.add(body);
  const bottom=new T.Mesh(new T.CircleGeometry(0.062,26),
    new T.MeshStandardMaterial({color:0xbe7a4e, roughness:0.7}));
  bottom.rotation.x=-Math.PI/2; bottom.position.y=0.003; cup.add(bottom);
  // 铅笔三支
  const cols=[0xf2c744,0x7fb8c9,0xd9634f];
  cols.forEach((c,i)=>{
    const a=i*1.9;
    const pen=new T.Group();
    const shaft=new T.Mesh(new T.CylinderGeometry(0.0075,0.0075,0.24,8),
      new T.MeshStandardMaterial({color:c, roughness:0.55}));
    shaft.position.y=0.12; shaft.castShadow=true;
    const tip=new T.Mesh(new T.ConeGeometry(0.0078,0.022,8),
      new T.MeshStandardMaterial({color:0x8a7458, roughness:0.8}));
    tip.position.y=0.25;
    pen.add(shaft); pen.add(tip);
    pen.rotation.z=Math.sin(a)*0.13;
    pen.rotation.x=Math.cos(a)*0.11;
    pen.position.set(Math.cos(a)*0.028,0.01,Math.sin(a)*0.028);
    cup.add(pen);
  });
  scene.add(cup);

  // 橡皮
  const er=new T.Mesh(new T.BoxGeometry(0.10,0.038,0.062),
    new T.MeshStandardMaterial({color:0xf2ece0, roughness:0.75}));
  er.position.set(-1.98,0.019,1.28); er.rotation.y=0.34;
  er.castShadow=true; er.receiveShadow=true; scene.add(er);
  const sleeve=new T.Mesh(new T.BoxGeometry(0.048,0.040,0.064),
    new T.MeshStandardMaterial({color:0xa9c6d6, roughness:0.7}));
  sleeve.position.copy(er.position); sleeve.rotation.copy(er.rotation);
  sleeve.translateX(-0.02); sleeve.castShadow=true; scene.add(sleeve);

  // 尺子
  const ruler=new T.Mesh(new T.BoxGeometry(0.62,0.010,0.078),
    new T.MeshStandardMaterial({map:makeRuler(), roughness:0.58, metalness:0.02}));
  ruler.position.set(-1.86,0.006,1.62); ruler.rotation.y=-0.52;
  ruler.castShadow=true; ruler.receiveShadow=true; scene.add(ruler);

  // 铅笔（躺着的）
  const pen=new T.Group();
  const shaft=new T.Mesh(new T.CylinderGeometry(0.0105,0.0105,0.58,6),
    new T.MeshStandardMaterial({color:0xefc03c, roughness:0.5}));
  shaft.rotation.z=Math.PI/2; shaft.castShadow=true;
  const tip=new T.Mesh(new T.ConeGeometry(0.011,0.06,6),
    new T.MeshStandardMaterial({color:0xe4cda6, roughness:0.7}));
  tip.rotation.z=-Math.PI/2; tip.position.x=0.32;
  const lead=new T.Mesh(new T.ConeGeometry(0.004,0.018,6),
    new T.MeshStandardMaterial({color:0x3a3a3a, roughness:0.5}));
  lead.rotation.z=-Math.PI/2; lead.position.x=0.345;
  pen.add(shaft); pen.add(tip); pen.add(lead);
  pen.position.set(-2.38,0.011,1.72); pen.rotation.y=0.44;
  scene.add(pen);
}
addStationery();

/* =========================================================
   9. 相机取景
   ========================================================= */
let baseDist=4, camPitch=0.42, camYaw=0;
const baseTarget=new T.Vector3(0,0.46,0.02);
const dragYaw={v:0,t:0}, dragPitch={v:0,t:0};
let zoom=1, zoomT=1;
let camAnim=null;                 // {from:{pos,tgt}, to:{pos,tgt}, t0, dur}
/* 念完了、镜头交还给孩子。
   ★ 为什么需要这个标志：scenePose() 让 fitCamera() 复位时默认落到"当前这一幕"，
   这是为了朗读中途改窗口不弹回整本书。但念完之后这种默认就成了 bug ——
   已经退到整本书了，一动窗口又被拉回最后一句的特写（"霜叶铺满整张脸"）。
   所以念完置真，scenePose() 直接让位，诗的全景说了算；
   一开始朗读 / 手动点某一句，就要置回假。 */
let freeWide=false;

function bookCorners(){
  const out=[];
  [-1.34,1.34].forEach(x=> [0,1.52].forEach(y=> [-0.95,0.95].forEach(z=>
    out.push(new T.Vector3(x,y,z)))));
  return out;
}
const CORNERS=bookCorners();
function poseFor(target, pitch, yaw, dist){
  const p=new T.Vector3(
    target.x + Math.sin(yaw)*dist*Math.cos(pitch),
    target.y + Math.sin(pitch)*dist,
    target.z + Math.cos(yaw)*dist*Math.cos(pitch)
  );
  return p;
}
function applyPose(pos, target){
  camera.position.copy(pos);
  camera.lookAt(target);
}
/* 当前这一幕自己的机位。fitCamera 复位时该用它，不该用"诗的全景" ——
   否则朗读时改一下窗口大小，镜头就从第一幕弹回整本书（"退出来了"）。
   没有分幕的诗（庐山）返回 null，退回 POEM.pose。 */
function scenePose(){
  /* 念完退到整本书之后，诗的全景才是"默认机位"。
     不挡住这一句，resize / 退出讲解 / 关卡片 都会把镜头拽回最后一幕特写。 */
  if(freeWide) return null;
  try{
    if(active && active.scenes && active.sceneIndex){
      const i=active.sceneIndex();
      if(i>=0 && active.scenes[i] && active.scenes[i].pose) return active.scenes[i].pose;
    }
  }catch(e){}
  return null;
}

function overviewPose(ppOverride){
  if(!POEM) return null;
  const portrait=camera.aspect<0.95;
  /* 机位跟着诗走：庐山瀑布是仰视（pitch 大、看高处），
     早发白帝城是船上平视（pitch 小、看江面）。共用一套必翻车。

     ★ ppOverride：临时算一套机位，**不写回 POEM.pose**。
     换幕时 camToScene 要按"这一幕的 pose"摆相机，但诗的全景机位
     不能被这一幕顶掉。以前四处 camToScene 都是先 POEM.pose=sc.pose
     再 fitCamera()，结果：退出讲解 / 关热点卡 / 改窗口，全都拿
     最后一幕的特写当全景用 —— 镜头就"赖在近处不肯退"，
     看着像镜头自己退不回去。
     现在反过来：默认取**当前这一幕**（scenePose），诗的全景只在
     显式传 POEM.pose 时才用（进诗、点「看全景」）。 */
  const pp=ppOverride || scenePose() || (POEM&&POEM.pose) || {};
  const pitch = pp.pitch!==undefined ? (portrait? pp.pitch+0.02 : pp.pitch)
                                     : (portrait?0.44:0.42);
  const tg = pp.target || [0,0.46,0.02];
  /* 竖屏是个躲不开的矛盾：书是横的，屏幕是竖的。
     完整入画 → 书只剩三分之一高，上下全是空桌面；
     所以竖屏把视点往上抬一点、右移一点，把主体撑满。 */
  const target=new T.Vector3(portrait?tg[0]+0.04:tg[0],
                             portrait?tg[1]+0.10:tg[1], tg[2]);
  const lim=pp.lim? pp.lim[portrait?0:1] : (portrait?0.82:0.90);
  let dist=pp.dist? pp.dist[portrait?0:1] : (portrait?4.8:4.4);
  /* noFit：这一幕**不要求全书入框**。
     默认的行为是"一路拉远直到书四角都进画面"，对"身在此山中"是致命的 ——
     它会把你从山里拉回到桌子上。要的就是书页出框、只剩山。 */
  /* ★ 竖屏不跑 fit。手机的水平视野只有横屏的一半（aspect 0.46 时
     水平半角不到 9°），要求"整本书入框"就得退到 17 米外 ——
     书在画面里剩一条、上下全是黑桌面，念完复位就是一片黑（实测）。
     竖屏要的是"撑满"：用各诗自己给的竖屏距离（dist[0]），
     书两侧该裁就裁，想看两边靠拖动。 */
  const fitN = (pp.noFit || portrait) ? 0 : 90;
  for(let it=0; it<fitN; it++){
    applyPose(poseFor(target,pitch,camYaw||0,dist), target);
    camera.updateMatrixWorld(true); camera.updateProjectionMatrix();
    let out=0;
    for(const c of CORNERS){
      const v=c.clone().project(camera);
      /* ★ 竖屏只量"横向有没有出框"，不量上下。
         书是横的、手机是竖的：要求四个角全进画面，就只能退到 17 米外，
         画面里书剩一条、上下全是黑桌面 —— 念完之后一片黑，就是这么来的。
         竖屏该做的是"书宽撑满、上下该裁就裁"（注释里本来就写着要"撑满"，
         但 fit 循环一直在把书往回拉到全书入框，两句话互相打架）。 */
      const m = portrait? Math.abs(v.x) : Math.max(Math.abs(v.x),Math.abs(v.y));
      out=Math.max(out, m);
    }
    if(out<=lim) break;
    dist*=1.03;
  }
  return {pos:poseFor(target,pitch,camYaw||0,dist), target, dist, pitch};
}

function fitCamera(ppOverride){
  if(!POEM) return;
  const w=host.clientWidth||innerWidth, h=host.clientHeight||innerHeight;
  renderer.setSize(w,h,false);
  camera.aspect=w/h;
  camera.updateProjectionMatrix();
  const o=overviewPose(ppOverride);
  baseDist=o.dist; camPitch=o.pitch; baseTarget.copy(o.target);
  applyPose(o.pos,o.target);
  /* 有的场景按机位做了透视补偿（暮江吟那九片纸雕）：机位一复位就得重算，
     不然纸片之间立刻错开，接缝上会露出双线。 */
  if(active && active.layout) active.layout();
}

/* =========================================================
   10. UI / 交互
   ========================================================= */
const el={
  mode:document.getElementById('mode'),
  mFree:document.getElementById('m-free'),
  mTour:document.getElementById('m-tour'),
  titlebar:document.getElementById('titlebar'),
  title:document.getElementById('poem-title'),
  btnRead:document.getElementById('btn-read'),
  btnNextPoem:document.getElementById('btn-next-poem'),
  bottom:document.getElementById('bottom'),
  nav:document.getElementById('nav'),
  navList:document.getElementById('nav-list'),
  navPrev:document.getElementById('nav-prev'),
  navNext:document.getElementById('nav-next'),
  toc:document.getElementById('toc'),
  tocList:document.getElementById('toc-list'),
  tocmask:document.getElementById('tocmask'),
  panel:document.getElementById('panel'),
  pStep:document.getElementById('p-step'),
  pTitle:document.getElementById('p-title'),
  pSub:document.getElementById('p-sub'),
  pBody:document.getElementById('p-body'),
  pPrev:document.getElementById('p-prev'),
  pNext:document.getElementById('p-next'),
  pWide:document.getElementById('p-wide'),
  pStop:document.getElementById('p-stop'),
  pClose:document.getElementById('p-close'),
  toast:document.getElementById('toast'),
  loading:document.getElementById('loading')
};
let toastT=0;
function toast(msg){
  el.toast.textContent=msg; el.toast.classList.add('on');
  clearTimeout(toastT);
  toastT=setTimeout(()=>el.toast.classList.remove('on'),1800);
}

/* ——— 讲解 ———
   **讲解必须是"这一首"的。**
   原来 TOUR 是一个全局常量，翻到《早发白帝城》按"讲解"，
   讲的还是庐山的三站（山上的太阳、挂在山前的水、落水的水潭）——
   镜头飞到庐山坐标，文案说庐山的事，孩子听到的是另一首诗。
   所以按诗注册：TOURS[id]，切诗时把 TOUR 换成那一首的。
   act：这一步要换到第几幕（纪行型才有）。 */
const TOURS = {};
let TOUR=[];
let tourIdx=-1, tourOn=false;

/* 幕间镜头飞多久。
   播放时跟着这一句的长度走：一句 30 字要念七八秒，镜头却只用 1.35 秒
   飞完，剩下的五六秒一动不动 —— 看着就是"镜头动了一下，然后放弃了"。
   手动点句（没有语音在等）仍然用短飞，快一点才利落。 */
function sceneFlyDur(sc){
  if(pureRead) return 950;
  if(!playOn) return 1350;
  const n=((sc&&sc.say)||'').replace(/[，。！？：；、—…“”\s]/g,'').length;
  return Math.round(clamp(1200+n*70, 1500, 3600));
}
/* 音频结束后留一点时间让画面收住，长讲解略多停一会儿。 */
function scenePause(text){
  const n=(text||'').length;
  return Math.round(clamp(700+n*5, 800, 1000));
}

function flyTo(pose, dur){
  camAnim={
    from:{pos:camera.position.clone(), tgt:baseTarget.clone()},
    to:{pos:pose.pos.clone(), tgt:pose.target.clone()},
    t0:(T_FIX!==null?T_FIX:performance.now()+SEEK), dur:dur||900,
    /* ★ 落位参数。少了这一块，飞行一结束 camAnim 就变 null，
       下一帧相机立刻被 idle 公式按回 baseTarget/baseDist ——
       画面上就是"镜头往里推、推到一半又闪回去"。
       讲解模式看不出来，因为 tourOn 时 idle 分支根本不在跑；
       只有朗读（tourOn=false）才会暴露。《望庐山瀑布》四句都这样。
       注意：camToScene（白帝城/西林壁/山行）在起飞前已经用 fitCamera()
       把 baseTarget/baseDist 换成终点了，所以它们不需要 settle。 */
    settle: (pose.dist!==undefined)
      ? {dist:pose.dist, pitch:(pose.pitch===undefined?camPitch:pose.pitch),
         yaw:(pose.yaw===undefined?0:pose.yaw)}
      : null
  };
}
function tourCam(stop){
  /* 三个数都得兜底。少给一个 yaw，poseFor 里就是 Math.sin(undefined)=NaN，
     相机坐标全线 NaN —— 画面不是"偏了"，是**整个没了**（只剩背景色）。
     这种错不会报任何错，看控制台一无所获，只能靠"整屏黑"这个症状反推。 */
  const c=stop.cam||{};
  const pitch=(c.pitch===undefined?0.10:c.pitch);
  const yaw  =(c.yaw  ===undefined?0   :c.yaw);
  const portrait=camera.aspect<0.95;
  /* dist 可以给一个数，也可以给 [竖屏, 横屏]（跟 SCENES 同一套约定）。
     讲解必须跟得上竖屏：横屏那档 3.5 米搬到 430 宽的手机上，
     横向只剩 ±0.46 米的世界宽度，两座山全在画框外 —— 讲"中断"的卡片
     弹出来，屏幕上却是一道没有山的缝。竖屏的数是另一套，别互相抄。 */
  const dist = Array.isArray(c.dist) ? c.dist[portrait?0:1]
             : (c.dist===undefined?2.60:c.dist);
  const t=new T.Vector3(c.tgt[0], c.tgt[1], c.tgt[2]);
  /* 竖屏还要把"要讲的那处"顶到卡片上方：卡片从底部往上占了 45%~55%，
     视点若还落在画面正中，讲的正是被盖住的那块。
     往下挪视点 = 整幅画面在屏幕上**往上**走（画面往下走、看到更近的水面）。
     挪多少按距离算，不写死：0.085×dist 在屏幕上恒等于约 140px，
     换哪一幕、哪一档距离，抬升量都一样，不用一幕一幕再对。 */
  if(portrait) t.y -= dist*0.085;
  const pos=poseFor(t, pitch, yaw, dist);
  /* yaw 也要带回去：flyTo 结束后要把相机状态落在这套参数上，
     否则落地用的是上一套 yaw，画面会"到自己家门口又拐了个弯"。 */
  return {pos, target:t, dist, pitch, yaw};
}
function showPanel(opt){
  el.panel.classList.add('on');
  el.pStep.textContent=opt.step||'纸雕部件';
  el.pTitle.textContent=opt.title;
  el.pSub.textContent=opt.sub;
  el.pSub.style.display=opt.sub?'inline-block':'none';
  /* **…** 是重点标记。原来走 textContent，星号原样印在卡片上 ——
     一段话里五六个 **，孩子读着像乱码。这里转成 <b>，换行也转成 <br>。 */
  el.pBody.innerHTML=String(opt.body||'')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
    .replace(/\n/g,'<br>');
  el.pPrev.style.display=opt.tour?'':'none';
  el.pNext.style.display=opt.tour?'':'none';
  el.pPrev.disabled=opt.idx<=0;
  el.pNext.textContent = opt.idx>=TOUR.length-1? '完成 ✓':'下一个 →';
  el.pWide.style.display=opt.tour?'':'none';
  el.pStop.style.display=opt.tour?'':'none';
}
function hidePanel(){ el.panel.classList.remove('on'); }

function goStop(i){
  if(i<0||i>=TOUR.length) return;
  tourIdx=i;
  const s=TOUR[i];
  /* 纪行型：讲到第几站，纸片就换到第几幕。
     不换幕的话，讲"万重山"时画面还停在"彩云间"——
     嘴上说的和眼睛看的不是同一件事，比不讲还乱。 */
  if(s.act!==undefined && active && active.setScene) active.setScene(s.act);
  flyTo(tourCam(s), 950);
  showPanel({step:`讲解 ${i+1}/${TOUR.length}`, title:s.title, sub:s.sub, body:s.body, tour:true, idx:i});
  setPoemHi(s.line);
}
function startTour(){
  tourOn=true;
  /* 讲解接管镜头，自动放映必须让位。换诗后 6 秒内进讲解就是这种情况：
     startAuto 的下一步 setScene() 会把镜头从这一站拽去下一个幕。 */
  stopAuto();
  stopRead();
  el.mFree.classList.remove('on'); el.mTour.classList.add('on');
  hideSpotCard();
  goStop(0);
}
function stopTour(toWide){
  tourOn=false;
  tourIdx=-1;
  /* 讲解里点过部件（卡片开着）就必须一起清掉：
     tick 里自由模式的镜头有个 !curSpot 的门，漏清的话
     退出讲解后视角会一直冻住，拖也拖不动。 */
  curSpot=null;
  el.mFree.classList.add('on'); el.mTour.classList.remove('on');
  hidePanel();
  setPoemHi(-1);
  if(toWide!==false){
    /* 显式要"诗的全景"：用户点的是「看全景」，不是"回到刚才那一幕" */
    /* 起点先存：overviewPose 内部量框时会动相机，不存就退得"啪"一下。 */
    const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
    const o=overviewPose(POEM.pose);
    baseDist=o.dist; camPitch=o.pitch; baseTarget.copy(o.target);
    flyTo(o, 900);
    if(camAnim) camAnim.from=from;
    setTimeout(()=>{ camYaw=0; dragYaw.v=dragYaw.t=0; dragPitch.v=dragPitch.t=0; }, 900);
  }
}
el.mFree.onclick=()=>{ if(tourOn) stopTour(false); };
el.mTour.onclick=()=>{ if(!tourOn) startTour(); };
el.pNext.onclick=()=>{ if(tourIdx>=TOUR.length-1) stopTour(); else goStop(tourIdx+1); };
el.pPrev.onclick=()=>{ if(tourIdx>0) goStop(tourIdx-1); };
el.pWide.onclick=()=>{ stopTour(); };
el.pStop.onclick=()=>{ stopTour(); };
el.pClose.onclick=()=>{ if(tourOn) stopTour(); else hideSpotCard(); };

/* ——— 热点卡 ——— */
let curSpot=null;
function showSpotCard(key){
  /* 热点表是**每首诗自己的**（庐山在山顶、白帝城在崖顶）。
     以前这里读的是庐山那张表的局部变量，翻到第二首点点看就直接报错。 */
  const map = active && active.spotsMap ? active.spotsMap : null;
  const s = map ? map[key] : null;
  if(!s) return;
  curSpot=key;
  showPanel({step:s.tag, title:s.name, sub:'', body:s.desc, tour:false});
  setPoemHi(-1);
  /* 部件自己带机位就用它的。下面那套通用公式是按庐山的构图推的
     （pos 按 0.55/0.62 缩、pitch 0.30 俯看），套到满幅的暮江吟上
     会把下半幅书页带进画面 —— 卡片讲的是"这一处"，镜头就该贴在这一处。 */
  if(s.cam){
    const t=new T.Vector3(s.cam.tgt[0], s.cam.tgt[1], s.cam.tgt[2]);
    const p=s.cam.pitch||0.10, d=s.cam.dist||2.6;
    /* ★ 必须把机位**写进 baseTarget/camPitch/baseDist**，不能只 flyTo。
       自由模式下 tick 每帧都用这三个值重算相机，flyTo 只是插值到一个
       终点、结束后照样被覆盖 —— 表现出来就是"卡片弹出了，镜头却弹回全景"。
       写进来之后，每帧重算的结果本身就是这个特写，稳。
       hideSpotCard() 里再用 overviewPose() 把这三个值还回去。 */
    baseTarget.copy(t); camPitch=p; baseDist=d; zoom=1; zoomT=1;
    flyTo({pos:poseFor(t, p, s.cam.yaw||0, d), target:t}, 850);
    return;
  }
  const target=new T.Vector3(s.pos[0]*0.55, s.pos[1]*0.62+0.14, s.pos[2]*0.7+0.02);
  const pos=poseFor(target, 0.30, 0.0, 2.5);
  flyTo({pos, target}, 850);
}
function hideSpotCard(){
  const was=!!curSpot;
  curSpot=null; hidePanel();
  if(!tourOn){
    setPoemHi(-1);
    /* 关卡片要**飞回去**，不能原地一跳。
       镜头是停在部件上的（见 tick 里那个 !curSpot 条件），
       所以一关就得把机位还给全景，否则会从一个贴脸的位置瞬移、闪一下。 */
    if(was){
      /* 同 settleWide：overviewPose 测四角时会把相机摆到全景，
         不先存起点，关门那一下就是"啪"地跳远，不是退回去。 */
      const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
      const o=overviewPose();
      baseDist=o.dist; camPitch=o.pitch; baseTarget.copy(o.target);
      flyTo(o,700);
      if(camAnim) camAnim.from=from;
    }
  }
}

/* ——— 拖拽 / 缩放 / 点击 ——— */
let dragging=false, moved=0, lastX=0, lastY=0, downT=0;
const el3=renderer.domElement;
function pt(e){
  if(e.touches&&e.touches[0]) return {x:e.touches[0].clientX,y:e.touches[0].clientY};
  return {x:e.clientX,y:e.clientY};
}
el3.addEventListener('pointerdown', e=>{
  dragging=true; moved=0; downT=performance.now();
  const p=pt(e); lastX=p.x; lastY=p.y;
  el3.setPointerCapture&&el3.setPointerCapture(e.pointerId);
});
el3.addEventListener('pointermove', e=>{
  if(!dragging) return;
  const p=pt(e);
  const dx=p.x-lastX, dy=p.y-lastY;
  lastX=p.x; lastY=p.y;
  moved+=Math.abs(dx)+Math.abs(dy);
  if(tourOn) return;
  dragYaw.t=clamp(dragYaw.t - dx*0.0016, -0.30, 0.30);
  dragPitch.t=clamp(dragPitch.t + dy*0.0011, -0.12, 0.20);
});
el3.addEventListener('pointerup', e=>{
  if(!dragging) return;
  dragging=false;
  const dt=performance.now()-downT;
  if(moved<8 && dt<520){ handleClick(e); }
});
el3.addEventListener('pointercancel', ()=>{ dragging=false; });
el3.addEventListener('wheel', e=>{
  e.preventDefault();
  if(tourOn) return;
  zoomT=clamp(zoomT*(1+Math.sign(e.deltaY)*0.07), 0.72, 1.55);
},{passive:false});

const ray=new T.Raycaster();
const ndc=new T.Vector2();
function handleClick(e){
  const r=el3.getBoundingClientRect();
  const p=pt(e);
  ndc.x=((p.x-r.left)/r.width)*2-1;
  ndc.y=-((p.y-r.top)/r.height)*2+1;
  ray.setFromCamera(ndc,camera);
  const hit=ray.intersectObjects(active?active.spots:[],false);
  if(hit.length){
    const k=hit[0].object.userData.key;
    if(tourOn){ const i=TOUR.findIndex(t=>t.key===k); if(i>=0){ goStop(i); return; } }
    showSpotCard(k);
    return;
  }
  // 点空白收起
  if(!tourOn) hideSpotCard();
}

/* ——— 朗读 ——— */
/* ——— 朗读 / 播放 ———
   一次重修的三条原因，都是踩出来的：
   ① 原来整首塞进**一个** utterance，靠 onboundary 判断"念到第几句"。
      Windows 的中文语音经常不触发 boundary：有声音，诗句卡却一动不动。
   ② 语音列表是**异步加载**的（本机实测：刚打开是 0 个，voiceschanged 之后 22 个）。
      点得太早就选不到中文语音，某些环境直接抛错。
   ③ 出错时只弹一句"换个浏览器试试"，等于把用户扔在原地；
      而内嵌浏览器（预览面板）根本没有语音引擎，换浏览器也没用。
   现在：一句一个 utterance，念到哪句就点亮哪句，不依赖 boundary；
        念之前先 resume 唤醒引擎，列表空就等一拍；
        1.3 秒还不开口，就认定这台机器没有可用的中文语音，
        **静音继续逐句推进画面**，并说明一次 —— 而不是留一个死按钮。 */
let playOn=false, playIdx=-1, playTimer=null, pureRead=false, waitingForGesture=false;
let ttsBroken=false, ttsNoticed=false;
let autoOn=false, autoTimer=null;
let lineStart=[], fullText='';
/* 换诗后必须重排（诗句卡的落款/朗读下标都跟文本走） */
function rebuildSpeechText(){
  lineStart=[]; fullText='';
  if(!POEM || !POEM.lines) return;
  POEM.lines.forEach((ln,i)=>{ lineStart.push(fullText.length); fullText+=ln+'，'; });
}
rebuildSpeechText();

/* 语音列表可能还没加载完：等 voiceschanged，最多 700ms */
function voicesReady(cb){
  let vs=[];
  try{ vs=speechSynthesis.getVoices(); }catch(e){}
  if(vs.length) return cb(vs);
  let done=false;
  const fire=()=>{ if(done) return; done=true;
    speechSynthesis.removeEventListener('voiceschanged',fire); cb(speechSynthesis.getVoices()); };
  speechSynthesis.addEventListener('voiceschanged',fire);
  setTimeout(fire,700);
}

/* ——— 预生成的神经语音 ———
   由 build/tts_build.py 生成、打包时内联在这里（约 0.8MB base64）。
   离线播放：不联网、不依赖用户机器装了什么中文语音。
   为什么换掉 speechSynthesis：见 speakOne 上的注释。 */
let curAudio=null, audioRequest=0;
/* 标点归一化索引。
   同一句话在代码里有两种写法：三维引擎念 POEM.lines（不带句号），
   CSS3D 剧本念 say('…。')（带句号）。只按原文查表的话，
   一半查不到、静静退回机械音 —— 正好白忙。查的时候**先精确、
   再忽略标点**，精确优先，长句不会被短句顶掉。 */
/* 归一化只留汉字/字母/数字，其余全删。
   ★ 这条规则必须和 build/generate_tts.py 的 NORMALIZE 逐字一致 ——
   生成端和查询端用两套不同的归一化，就会出现"有的句子有声音、有的退回机械音"，
   而且永远查不出原因（两边各自看都对）。 */
const VOICE_NORM=t=>String(t).replace(/[^\u4e00-\u9fffA-Za-z0-9]/g,'');
let voiceBank={},voiceIndex={};
function usePoemVoices(voices){
  voiceBank=voices||{};
  voiceIndex={};
  for(const [text,value] of Object.entries(voiceBank)){
    const norm=VOICE_NORM(text);
    if(norm && !(norm in voiceIndex)) voiceIndex[norm]=value;
  }
  for(const url of _voiceURL.values()) URL.revokeObjectURL(url);
  _voiceURL.clear();
}
function stopAudio(){
  audioRequest++;
  const audio=curAudio;
  curAudio=null;
  if(audio) audio.pause();
}
/* 播一条预生成语音。返回 false = 这条没有音频，调用方自己兜底。
   onStart 在真正出声时触发（画面上的"cue"要等声音起来再动，
   否则字先亮、声音后到，像不同步的字幕）。 */
/* data: URI 在部分移动浏览器（尤其旧版 iOS Safari）对音频有长度限制，
   转成 Blob URL 最稳。同一个 b64 只解码一次，缓存在这里。 */
const _voiceURL=new Map();
function voiceSrc(key,value){
  const prefix='data:audio/mpeg;base64,';
  const isData=value.startsWith(prefix);
  if(!isData && /^(?:[./]|https?:|data:)/.test(value)) return value;
  const cached=_voiceURL.get(key);
  if(cached) return cached;
  const bytes=atob(isData?value.slice(prefix.length):value);
  const data=new Uint8Array(bytes.length);
  for(let i=0;i<data.length;i++) data[i]=bytes.charCodeAt(i);
  const url=URL.createObjectURL(new Blob([data],{type:'audio/mpeg'}));
  _voiceURL.set(key,url);
  return url;
}
function speakAudio(text, onStart, onEnd){
  const norm=VOICE_NORM(text);
  const key=text;
  const value=voiceBank[text] || voiceIndex[norm];
  if(!value) return false;

  stopAudio();
  const request=audioRequest;
  let retried=false;
  const attempt=()=>{
    let src;
    try{ src=voiceSrc(key,value); }
    catch(e){ onEnd?.(false); return; }
    const play=url=>{
      if(request!==audioRequest) return;
      const audio=new Audio(url);
      curAudio=audio;
      const live=()=>request===audioRequest&&curAudio===audio;
      const end=(ok,blocked=false)=>{
        if(!live()) return;
        curAudio=null;
        if(!ok) audio.pause();
        onEnd?.(ok,blocked);
      };
      const fail=error=>{
        if(!live()) return;
        if(error?.name==='NotAllowedError'){ end(false,true); return; }
        if(retried){ end(false); return; }
        retried=true;
        curAudio=null;
        audio.pause();
        const cached=_voiceURL.get(key);
        if(cached){ URL.revokeObjectURL(cached); _voiceURL.delete(key); }
        attempt();
      };
      audio.addEventListener('playing',()=>{ if(live()) onStart?.(); },{once:true});
      audio.addEventListener('ended',()=>end(true),{once:true});
      audio.addEventListener('error',fail,{once:true});
      audio.play().catch(fail);
    };
    play(src);
  };
  attempt();
  return true;
}

function speakOne(text, cb){
  if(MUTE){ cb(true); return; }
  if(!speakAudio(text,null,cb)) cb(false);
}

function noticeQuiet(){
  if(ttsNoticed) return;
  ttsNoticed=true;
  /* 音频播不出来只可能是浏览器拦了自动播放，或者这条还没生成音频 ——
     原来那句"这台设备没有可用的中文语音"已经不准确了。 */
  toast('这台设备放不出声音，已改为静音逐句');
}

/* 合幕以首句为锚，锚点之后的句子仍属于同一幕。 */
function sceneForLine(scenes,lineIdx){
  let sceneIdx=0, anchor=-1;
  for(let i=0;i<scenes.length;i++){
    const line=scenes[i].line??Math.min(i,POEM.lines.length-1);
    if(line<=lineIdx && line>anchor){
      sceneIdx=i;
      anchor=line;
    }
  }
  return sceneIdx;
}

/* 点亮第 i 句；这首诗若是"纪行型"，同时换到那一幕 */
function gotoLine(i){
  /* 手动点某一句 = 他又回到"看这一幕"，别再拿全景当默认 */
  freeWide=false;
  setPoemHi(i);
  const sc=active && active.scenes;
  if(sc?.length && active.setScene){
    const sceneIdx=sceneForLine(sc,i);
    // 合在一幕的下一句继续这一幕的动作，避免刚念完又从头重演。
    if(!pureRead || i===0 || sceneIdx!==sceneForLine(sc,i-1)) active.setScene(sceneIdx);
    syncActbar(sceneIdx);
    return;
  }
  syncActbar(i);
}

function setPlayUI(on){
  el.btnRead.classList.toggle('live', on);
  el.btnRead.textContent = on ? '❚❚' : '▶';
}

function stopAuto(){
  autoOn=false;
  if(autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
}

function autoAdvanceAllowed(){
  return !STILL&&!QS.has('act')&&!QS.has('noauto')&&!QS.has('tour')&&!tourOn;
}

function startAuto(){
  stopAuto();
  if(!autoAdvanceAllowed()) return;
  if(!(active && active.scenes)) return;
  autoOn=true;
  freeWide=false;
  /* 节拍单位是**幕**，不是句。
     一句里可以有两幕（「横看成岭侧成峰」就是），
     按句推进的话第二幕永远等不到自己的时间。 */
  let i=0;
  const step=()=>{
    if(!autoOn || playOn) return;
    /* 上面那道门只在"进来"时挡一次；定时器有可能是更早排好的，
       所以每一下都再看一眼：讲解已经接管，就别再往后排了。 */
    if(tourOn){ autoOn=false; return; }
    const scs=active.scenes;
    /* 自己放完一遍，同样退到整本书 —— 不然画面就钉在最后一句的特写上，
       孩子想回头看第一句还得先找幕条。 */
    if(i>=scs.length){ autoOn=false; settleWide(1200); return; }
    const sc=scs[i];
    setPoemHi(sc.line!==undefined?sc.line:i);
    active.setScene(i);
    syncActbar(i);
    const wait=Math.round((sc.dur||6)*1000);
    i++;
    autoTimer=setTimeout(step, wait);
  };
  step();
}

/* ——— 念完了，把镜头交还给孩子 ———
   纪行诗（白帝城 / 西林壁 / 山行）念到最后一句都停在特写上：
   霜叶铺满画面、山墙贴着镜头。孩子想自己看看别处，得先有余地 ——
   所以念完自动退到「整本书」，热点、拖拽、幕条就都重新可用了。
   三件事缺一件就"退不回去"（都是踩过的）：
   ① 先把 baseDist / camPitch / baseTarget 写回全景。
      tick 里 idle 分支每帧都按这三个值重算相机，只 flyTo 会被下一帧覆盖。
   ② 置 freeWide。否则改窗口大小时 scenePose() 又把镜头按回最后一幕。
   ③ 讲解模式不抢镜头；热点卡开着就交给 hideSpotCard（它自己会飞回去）。 */
function settleWide(dur){
  if(tourOn || !POEM) return;
  freeWide=true;
  if(curSpot){ hideSpotCard(); return; }   // 卡片开着：由它关，别让两条飞行动画打架
  /* ★ 起点必须**先存下来**。overviewPose() 为了量"书四角有没有出框"，
     会真的 applyPose() 把相机摆到全景去 —— 等它返回，相机已经在那儿了，
     这时才 flyTo 的话 from 就是终点，飞行等于零，画面是"啪"一下跳远。
     （看着像闪帧，实测 d 从 1.56 直接变 6.13，中间没有一帧。） */
  const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
  const o=overviewPose(POEM.pose);         // 显式要「诗的全景」，不是当前幕
  baseDist=o.dist; camPitch=o.pitch; baseTarget.copy(o.target);
  flyTo(o, dur||1100);
  if(camAnim) camAnim.from=from;           // 用存下来的起点，才有"退后"的过程
}

function stopRead(opt){
  /* opt.wide：自然念完才退全景。
     用户自己按停 / 换诗时画面留在原处 —— 是他按的，不该被弹走。 */
  const wide = !!(opt && opt.wide);
  const wasPure=pureRead;
  playOn=false; playIdx=-1; pureRead=false; waitingForGesture=false;
  clearTimeout(playTimer); playTimer=null;
  stopAudio();
  if(wasPure){
    if(active?.scenes?.length) syncActbar();
    else document.getElementById('acttxt').textContent='';
  }
  setPlayUI(false);
  setPoemHi(-1);
  if(wide) settleWide(); else freeWide=false;
}

function finishExplainedRead(scenes){
  const hasExplanation=scenes?.length
    ? scenes.some((sc,i)=>sc.say&&VOICE_NORM(sc.say)!==VOICE_NORM(POEM.lines[sc.line??i]))
    : POEM.narr?.some((nar,i)=>nar?.say&&VOICE_NORM(nar.say)!==VOICE_NORM(POEM.lines[i]));
  if(!hasExplanation || MUTE){ stopRead({wide:true}); return; }
  pureRead=true;
  freeWide=false;
  playIdx=0;
  playPureLine();
}

function fallBackToSilent(){
  stopRead();
  waitingForGesture=!MUTE;
  startAuto();
}

function playPureLine(){
  if(!playOn || !pureRead) return;
  if(playIdx>=POEM.lines.length){ stopRead({wide:true}); return; }
  gotoLine(playIdx);
  const nar=POEM.narr?.[playIdx];
  if(!active?.scenes?.length && nar?.cam && !tourOn) flyTo(tourCam({cam:nar.cam}), 900);
  const line=POEM.lines[playIdx];
  const caption=document.getElementById('acttxt');
  if(caption) caption.textContent=line;
  speakOne(line,(ok,blocked)=>{
    if(!playOn || !pureRead) return;
    if(blocked){ fallBackToSilent(); return; }
    if(!ok) noticeQuiet();
    playTimer=setTimeout(()=>{ playIdx++; playPureLine(); },380);
  });
}

function playFrom(){
  if(!playOn) return;
  const scs=active && active.scenes;
  /* 有分幕的诗：一个朗读单元 = 一幕。
     幕自己带 say（「横看成岭」/「侧成峰」分开念），
     没有 say 的就念这一句原文 —— 白帝城四幕四句，行为和以前一模一样。 */
  if(scs && scs.length){
    const k=playIdx;
    if(k>=scs.length){ finishExplainedRead(scs); return; }
    const sc=scs[k];
    const li=(sc.line!==undefined)? sc.line : Math.min(k, POEM.lines.length-1);
    setPoemHi(li);
    active.setScene(k);
    syncActbar(k);
    /* ★ 念「原句 + 一句大白话」，不只念原句。
       只念七个字，孩子听到的是一串音，不是意思。《雪梅》后两句在讲道理，
       "三分白""一段香"没有任何画面能替代 —— 必须有一句话把它说破。
       没有 ex 的诗（庐山 / 白帝城 / 西林壁）行为完全不变。 */
    /* 收尾幕没有台词（say:''）：静场按 dur 走完，不要退回上一句重念 */
    if(sc.say===''){
      playTimer=setTimeout(()=>{ playIdx++; playFrom(); }, Math.round((sc.dur||6)*1000));
      return;
    }
    speakOne(sc.say || POEM.lines[li], (ok,blocked)=>{
      if(!playOn) return;
      if(blocked){ fallBackToSilent(); return; }
      if(!ok) noticeQuiet();
      playTimer=setTimeout(()=>{ playIdx++; playFrom(); },
                           ok?scenePause(sc.say):Math.round((sc.dur||6)*1000));
    });
    return;
  }
  /* 单场景的诗（庐山瀑布）：纸片一直在动，不切幕，只一句句念。
     但"画面不动"是旧的说法 —— 没有幕可切，就切**机位**：
     POEM.narr[i] 把这一句的口播和镜头绑在一起，念到哪句镜头就去哪儿，
     讲的景和看的景才是同一处。没有 narr 的诗（万一以后加）行为退回原样，只是念。 */
  const i=playIdx;
  if(i>=POEM.lines.length){ finishExplainedRead(); return; }
  gotoLine(i);
  const nar = POEM.narr && POEM.narr[i];
  /* 讲解模式开着时不能动机位：那时镜头归讲解管，两边同时飞就是互相打架。 */
  if(nar && nar.cam && !tourOn) flyTo(tourCam({cam:nar.cam}), 1100);
  speakOne((nar&&nar.say) || POEM.lines[i], (ok,blocked)=>{
    if(!playOn) return;
    if(blocked){ fallBackToSilent(); return; }
    if(!ok) noticeQuiet();
    playTimer=setTimeout(()=>{ playIdx++; playFrom(); }, ok?scenePause(nar&&nar.say):4200);
  });
}

function readAloud(){
  if(!POEM || tourOn) return;
  waitingForGesture=false;
  if(XM.isOn()){ XM.speakNow(); return; }
  if(playOn){ stopRead(); return; }
  /* 不再检查 speechSynthesis —— 朗读只用预生成音频，
     设备有没有系统语音引擎与它无关（原来这道门会把能放音频的机器挡在外面）。 */
  stopAuto();
  /* 重新开念：镜头又该跟着每一幕走了（上一次念完退过全景） */
  freeWide=false;
  playOn=true; playIdx=0; playTimer=null;
  setPlayUI(true);
  playFrom();
}
el.btnRead.onclick=readAloud;
document.addEventListener('click',e=>{
  if(e.isTrusted&&waitingForGesture&&!tourOn&&document.body.classList.contains('in-book')
      &&e.target.closest('#scene, #xmStage')&&!e.target.closest('button')){
    readAloud();
  }
});

/* =========================================================
   9.5 诗册：目录 / 上一首 / 下一首
   =========================================================
   一整本诗集只用一个引擎。切诗时：
     · 关掉上一首的 root（不参与渲染），开这一首的；
     · 机位、诗句卡、朗读文本、热点全部换成这一首的；
     · 重播"翻开"，让它像真的从书里立起来。
   build 只做一次，之后来回切都是秒开（不重建、不重新生贴图）。 */
let tocOpen=false;

/* ——— 诗句进度：只有多幕的诗才出现 ———
   四个点 = 四句 = 四幕。点一下就跳到那一句/那一幕。
   这不只是导航：它把"这首诗是一段路"这件事摆在明面上。 */
function buildActbar(){
  const bar=document.getElementById('actbar');
  const dots=document.getElementById('acts');
  if(!bar||!dots) return;
  dots.innerHTML='';
  const sc=active && active.scenes;
  if(!sc){ bar.classList.remove('on'); return; }
  /* 幕变了就同步 UI（换幕可能来自自动推进、朗读，也可能来自点句） */
  active.onSceneChange = syncActbar;
  sc.forEach((s,i)=>{
    const d=document.createElement('span');
    d.className='actdot';
    d.title=s.name||('第'+(i+1)+'句');
    d.onclick=()=>{
      stopAuto();
      if(playOn){
        clearTimeout(playTimer);
        stopAudio();
        pureRead=false; freeWide=false; playIdx=i;
        playFrom();
      }
      else {
        // A scene button identifies a scene even when consecutive scenes share a line.
        freeWide=false;
        setPoemHi(s.line??Math.min(i,POEM.lines.length-1));
        active.setScene(i);
        syncActbar(i);
      }
    };
    dots.appendChild(d);
  });
  bar.classList.add('on');
  syncActbar(0);
}
function syncActbar(i){
  const bar=document.getElementById('actbar');
  const txt=document.getElementById('acttxt');
  const sc=active && active.scenes;
  if(!sc){ if(bar) bar.classList.remove('on'); return; }
  const cur=(active.sceneIndex?active.sceneIndex():-1);
  const k=(i===undefined||i<0)? (cur<0?0:cur) : i;
  document.querySelectorAll('#acts .actdot').forEach((d,j)=>d.classList.toggle('on', j===k));
  if(txt) txt.textContent=(sc[k]&&sc[k].name)||'';
}

function buildNav(){
  el.navList.innerHTML='';
  el.tocList.innerHTML='';
  POEMS.forEach((p,i)=>{
    const b=document.createElement('span');
    b.className='pill';
    b.textContent=p.title;
    b.dataset.i=i;
    b.onclick=e=>gotoPoem(i,e.isTrusted);
    el.navList.appendChild(b);

    const it=document.createElement('div');
    it.className='toc-item';
    it.dataset.i=i;
    const no=('0'+(i+1)).slice(-2);
    it.innerHTML='<span class="no">'+no+'</span><b>'+p.title+'</b>'
                +'<i>'+p.author+' · '+(p.lines?p.lines[0]:(p.firstLine||''))+'</i>';
    it.onclick=e=>{ gotoPoem(i,e.isTrusted); closeToc(); };
    el.tocList.appendChild(it);
  });
}

function centerCurrentPoem(list, options){
  list.querySelector('[aria-current="true"]')?.scrollIntoView(options);
}

function syncNav(){
  const cur=POEMS.indexOf(POEM);
  for(const list of [el.navList,el.tocList]){
    [...list.children].forEach((item,i)=>{
      item.classList.toggle('on',i===cur);
      if(i===cur) item.setAttribute('aria-current','true');
      else item.removeAttribute('aria-current');
    });
  }
  if(el.nav.offsetWidth) centerCurrentPoem(el.navList,{block:'nearest',inline:'center'});
  if(tocOpen) centerCurrentPoem(el.tocList,{block:'center'});
  el.title.innerHTML=POEM.title+'<span class="caret">▼</span>';
  el.title.classList.toggle('open', tocOpen);
  el.title.title=POEM.title;
  el.btnNextPoem.hidden=POEMS.length<2;
  el.btnNextPoem.title=POEMS.length>1?'下一首《'+POEMS[(cur+1)%POEMS.length].title+'》':'';
}

function positionToc(){
  const list=el.tocList;
  if(!list.firstElementChild) return;
  list.style.paddingBlockStart=Math.max(8,(list.clientHeight-list.firstElementChild.offsetHeight)/2)+'px';
  list.style.paddingBlockEnd=Math.max(8,(list.clientHeight-list.lastElementChild.offsetHeight)/2)+'px';
  centerCurrentPoem(list,{block:'center'});
}
new ResizeObserver(()=>{ if(tocOpen) positionToc(); }).observe(el.tocList);

function openToc(){
  tocOpen=true;
  el.toc.classList.add('on');
  el.tocmask.classList.add('on');
  el.title.classList.add('open');
  requestAnimationFrame(()=>{
    if(tocOpen) positionToc();
  });
}
function closeToc(){
  tocOpen=false;
  el.toc.classList.remove('on');
  el.tocmask.classList.remove('on');
  el.title.classList.remove('open');
}

/* 翻到第 i 首（负数/越界都绕回来，可以一直按下一首） */
function gotoPoem(i,gesture,reopening){
  const n=POEMS.length;
  i=((i%n)+n)%n;
  const def=POEMS[i];
  if(!reopening&&def===POEM&&(active||XM.isOn())) return;

  /* ★ 第四首《雪梅》走另一套引擎（CSS 3D 纸雕）。
     它没有 three.js 场景：公共状态照常换（POEM / 目录 / 标题 / 诗卡 / 朗读文本），
     画布换成 #xmStage。active 置 null —— 主引擎里所有用到 active 的地方
     都写成 if(active && ...)，跑空是安全的。 */
  if(def.engine==='css3d'){
    if(active) active.root.visible=false;
    active=null;
    POEM=def;
    TOUR=[];
    if(tourOn) stopTour(true);
    hideSpotCard();
    stopRead(); stopAuto();
    repaintPoemCard();
    rebuildSpeechText();
    el.mTour.style.display='none';
    tourOn=false; el.mFree.classList.add('on'); el.mTour.classList.remove('on');
    if(camAnim) camAnim=null;
    syncNav();
    const auto=autoAdvanceAllowed()&&!MUTE;
    waitingForGesture=auto&&!gesture;
    XM.enter(auto&&gesture);
    return;
  }
  /* 这一首是 three.js 的：先把 CSS3D 舞台收干净，再走原来的路 */
  if(XM.isOn()) XM.leave();
  if(!def.build){ toast('这一页还没画好'); return; }
  if(!def._scene) def._scene=def.build();

  if(active) active.root.visible=false;
  def._scene.root.visible=true;
  active=def._scene;
  POEM=def;
  /* 讲解词跟着诗走 —— 这是"串台"的根：上一首的三站被带到了这一首 */
  TOUR=TOURS[def.id]||[];
  /* 天色跟着诗走：庐山是斜阳，白帝城是清晨 */
  setLightTarget(def.light);

  /* 交互复位：不重置的话，上一首绕出去的视角会带到这一首 */
  camYaw=0; dragYaw.v=0; dragYaw.t=0; dragPitch.v=0; dragPitch.t=0;
  zoom=1; zoomT=1;
  if(camAnim) camAnim=null;
  if(tourOn) stopTour(true);
  /* 这里**不能**用 hideSpotCard()：它会为了关卡片去飞镜头，
     而这一首的机位马上要被下面的 fitCamera() 重定，
     多出来的那一段飞行动画只会和它打架。只清状态。 */
  curSpot=null; hidePanel();
  stopRead();
  stopAuto();

  repaintPoemCard();
  rebuildSpeechText();
  // 书页底面跟着换（江景不能踩在庐山那片草地上）
  groundMesh.material.map=groundFor(def.id);
  groundMesh.material.needsUpdate=true;
  el.mTour.style.display = def.hasTour ? '' : 'none';
  if(!def.hasTour){ tourOn=false; el.mFree.classList.add('on'); el.mTour.classList.remove('on'); }
  /* 进诗先站到"整本书"的位置。这里必须**显式**给诗的全景 pose：
     此刻 active 刚换过来、curScene 还是上一轮留下的值，
     不指定的话会直接落到"上次看到的那一幕"上。 */
  fitCamera(POEM.pose);

  /* 这首诗如果是"纪行型"（有多幕），进诗先落到第一幕。
     fresh 会让它走"第一次"分支：只定门与机位，纸片留给翻开动画立起来。 */
  if(active.scenes && active.setScene) active.setScene(0, {fresh:true});
  buildActbar();

  /* 重播翻开：每首诗都是自己从书里立起来的 */
  popStart = STILL ? -1e9 : (T_FIX!==null ? -1e9 : performance.now());
  syncNav();
  const auto=autoAdvanceAllowed();
  waitingForGesture=auto&&!gesture&&!MUTE;
  if(auto) autoTimer=setTimeout(()=>{
    if(active!==def._scene||tourOn||playOn) return;
    if(gesture&&!MUTE) readAloud();
    else startAuto();
  },400);
}
function nextPoem(d,gesture){ return gotoPoem(POEMS.indexOf(POEM)+d,gesture); }

buildNav();

/* ——— 目录：点书名呼出，点遮罩/再点书名收起 ——— */
el.title.onclick=()=>{ tocOpen?closeToc():openToc(); };
el.tocmask.onclick=closeToc;
el.navPrev.onclick=e=>nextPoem(-1,e.isTrusted);
el.navNext.onclick=el.btnNextPoem.onclick=e=>nextPoem(1,e.isTrusted);

/* ——— 键盘 ——— */
window.addEventListener('keydown', e=>{
  if(e.key==='ArrowRight'){
    /* 讲解模式里 → 是"下一站"，自由模式里 → 是"下一首" */
    if(tourOn) el.pNext.onclick(); else nextPoem(1,e.isTrusted);
  }else if(e.key==='ArrowLeft'){
    if(tourOn) el.pPrev.onclick(); else nextPoem(-1,e.isTrusted);
  }else if(e.key==='Escape'){
    if(tocOpen) closeToc();
    else if(tourOn) stopTour(); else hideSpotCard();
  }else if(e.key===' '){
    e.preventDefault(); readAloud();
  }
});

/* =========================================================
   11. 动画循环
   ========================================================= */
let popStart=0;
const POP_DUR=1750;
/* 当前翻到的那首诗（{root, layers, update, spots, ...}）
   引擎里所有"跟内容有关"的循环都从这里取，绝不再直接摸某一首的变量。 */
let active=null;

let lastUL=-1;
function updateLayers(now){
  const t=now*0.001;
  /* 每帧的时间步长。收放纸片原来是"每帧乘一个固定系数"，
     帧率一低就变慢（手机 30fps 时换幕要两倍时间，看着像卡住）。
     乘上 dt×60 之后，秒数才真是秒数。 */
  const dtUL = lastUL<0 ? 1/60 : Math.min(0.06,(now-lastUL)/1000);
  lastUL=now;
  const popT=STILL? 1 : clamp((now-popStart)/POP_DUR,0,1);
  const layers = active ? active.layers : [];
  layers.forEach((L,i)=>{
    const d=L.def.delay;
    const span=0.72;
    const kg=clamp((popT-d)/span,0,1);

    /* 每层自己的「门」。1 = 立在书里，0 = 收回书里。
       一首诗只有一个场景时，门永远是 1（跟以前完全一样）；
       一首诗要换景时（纪行型），换幕就是把不该出现的纸片放倒、
       该出现的纸片立起来 —— 这就是纸雕书的换景语言，不是淡出淡入。

       立起用 0.10（慢，纸片自己撑起来），放倒用 0.17（快，被抽回去）。
       两者不对称是故意的：一样快会像整体在缩放。 */
    const gate=(L.gate===undefined?1:L.gate);
    const target=kg*gate;

    /* ——— 换幕：让纸片一层层立起来，不是"啪"地换一张背景 ———
       原来的问题是所有纸片同速起落（0.10 / 0.17），0.4 秒就换完了，
       眼睛只捕捉到"闪了一下"。而立体书换景的动作本身就带着意思：
       远山先立起来，江面再铺开，人和船最后落定——这是"一段路"的次序。
       所以按纵深错时：z 越靠后（越远）越早动，每层最多差 0.24 秒。
       立起慢（0.075）、倒下快一点（0.105），像真纸被抽回去。 */
    if(L.lastGate===undefined) L.lastGate=gate;
    if(gate!==L.lastGate){
      L.lastGate=gate;
      /* 起点与时刻都**不带 seek**：延时用 performance.now()，
         而主循环的 now 是 performance.now()+SEEK。
         这样把时钟往前推（seek），换幕动画就跟着往前走 ——
         跟相位用 t×速度 是同一个道理，否则动画只能靠"跑够多少帧"，
         截图和调试永远拍不到中间那一下（实测整页只跑了 10 帧）。 */
      L.pFrom = (L.p===undefined?gate:L.p);
      L.pT0 = performance.now() + clamp((-((L.def.z===undefined?0:L.def.z))+0.80)/1.5, 0, 1)*240;
      L.pDur = 950;
    }
    if(STILL || L.p===undefined){
      L.p=target;
    }else if(L.pT0!==undefined && now < L.pT0+L.pDur){
      L.p = L.pFrom + (gate-L.pFrom)*easeIO(clamp((now-L.pT0)/L.pDur,0,1));
    }else{
      /* 没有换幕任务时直接取 target（= kg × gate）。
         这里曾经写成 kg —— 漏了那道门，结果开场时**每一层都立起来**：
         第一幕的崖壁上莫名其妙冒出两只猿（它们本来只属于第三幕）。
         单文件截图查出来的，http 版侥幸没露。 */
      L.p = target;
    }
    const e=easeOut(L.p);
    // 稍带过冲
    const over=1+0.055*Math.sin(Math.PI*clamp(L.p*1.05,0,1));
    L.mesh.rotation.x=-(1-e)*(Math.PI/2)*over;
    /* oy：运行时叠加的基础偏移（船在四幕里要换位置、换远近）。
       dy 是层定义里的固定值，oy 是每帧算的，两者相加。 */
    const baseY = (L.def.dy===undefined ? -0.006 : L.def.dy) + (L.oy||0);
    L.holder.position.y = baseY + (1-e)*0.004;
    /* 完全收回的纸片不参与渲染 —— 省一次绘制，也免得躺平后
       从书页平面下面露出一道边 */
    L.holder.visible = L.p>0.004;

    /* 立稳之后的微动：风极轻地推了一下纸 */
    const sw=L.def.sway;
    if(sw && !STILL && e>=0.995){
      const ph=i*1.7;
      if(sw.ampX) L.mesh.rotation.x += sw.ampX*Math.sin(t*sw.sp+ph);
      if(sw.ampZ) L.mesh.rotation.z  = sw.ampZ*Math.sin(t*sw.sp*0.77+ph*1.3);
      if(sw.dx)   L.mesh.position.x  = sw.dx*Math.sin(t*sw.sp*0.50+ph);
      if(sw.lift) L.mesh.position.y  = sw.lift*Math.sin(t*sw.sp*0.62+ph);
    }
  });
}

function tick(){
  requestAnimationFrame(tick);
  const now = (T_FIX!==null) ? T_FIX : performance.now()+SEEK;

  updateLayers(now);
  if(typeof window.__fc!=='number') window.__fc=0; window.__fc++;
  if(QS.has('gateprobe')){
    let d=document.getElementById('gp');
    if(!d){ d=document.createElement('div'); d.id='gp';
      d.style.cssText='position:fixed;left:8px;bottom:170px;z-index:99999;font:13px monospace;color:#0f0;background:rgba(0,0,0,.88);padding:4px 8px';
      document.body.appendChild(d); }
    const cl=active&&active.layers.find(o=>o.def.key==='cliffL');
    const rg=active&&active.layers.find(o=>o.def.key==='rangesNear');
    d.textContent='fc='+window.__fc+' now='+Math.round(now)
      +(cl?(' | cliffL g='+cl.gate+' p='+(cl.p===undefined?'-':cl.p.toFixed(3))+' t0='+Math.round(cl.gT0||0)):' | no cliff')
      +(rg?(' | near g='+rg.gate+' p='+(rg.p===undefined?'-':rg.p.toFixed(3))):'')
      +' | scene='+(active&&active.sceneIndex?active.sceneIndex():'-');
  }
  if(active && active.update) active.update(now);
  if(QS.has('dbgflow')){
    let d=document.getElementById('dbgflow');
    if(!d){ d=document.createElement('div'); d.id='dbgflow';
      d.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;background:#000;color:#0f0;font:15px monospace;padding:8px';
      document.body.appendChild(d); }
    const f=active?active.layers.find(o=>o.def.key==='fall'):null;
    d.textContent='poem='+(active?active.id:'-')+' fallKids='+(f?f.mesh.children.length:'-');
  }

  // 相机
  if(camAnim){
    const k=clamp((now-camAnim.t0)/camAnim.dur,0,1);
    const e=easeIO(k);
    const pos=camAnim.from.pos.clone().lerp(camAnim.to.pos,e);
    const tgt=camAnim.from.tgt.clone().lerp(camAnim.to.tgt,e);
    applyPose(pos,tgt);
    if(k>=1){
      /* 把"飞到了"变成"住在这儿"：状态不回写，下一帧 idle 公式就会
         拿旧的全景参数把相机拉回去（庐山四句都栽在这）。 */
      if(camAnim.settle){
        baseTarget.copy(camAnim.to.tgt);
        baseDist=camAnim.settle.dist;
        camPitch=camAnim.settle.pitch;
        camYaw=camAnim.settle.yaw;
        /* 拖拽/滚轮的残量清掉，不然落地瞬间又被带偏一格 */
        zoom=1; zoomT=1;
        dragYaw.v=dragYaw.t; dragPitch.v=dragPitch.t;
      }
      camAnim=null;
    }
  }else if(!tourOn && !curSpot){
    /* curSpot：点了纸雕部件、卡片开着的时候，镜头必须**停在部件上**。
       否则每帧这套公式都会把相机按回 baseTarget —— 卡片还在，
       镜头却弹回全景，看着像"点了没反应"（踩过）。 */
    dragYaw.v=lerp(dragYaw.v,dragYaw.t,0.09);
    dragPitch.v=lerp(dragPitch.v,dragPitch.t,0.09);
    zoom=lerp(zoom,zoomT,0.09);
    /* 静置呼吸：镜头极慢地绕一点点、抬一点点、进退一点点。
       没有这一层，画面就是一张摆好的静物照；有了它，书才像被人捧在手里。 */
    const T=now*0.001;
    const idleOn = !STILL && !NOCAM;
    /* 竖屏本来就紧贴着两边，环绕幅度必须减半，否则书会被推出画外 */
    const iyA = camera.aspect<0.95 ? 0.0180 : 0.1000;
    const iy=idleOn?iyA*Math.sin(T*0.370):0;
    const ip=idleOn?0.0220*Math.sin(T*0.290+1.20):0;
    const id=idleOn?0.0200*Math.sin(T*0.230+0.60):0;
    const pitch=camPitch+dragPitch.v+ip;
    const yaw=(camYaw||0)+dragYaw.v+iy;
    const dist=baseDist*zoom*(1+id);
    applyPose(poseFor(baseTarget,pitch,yaw,dist), baseTarget);
  }

  /* 灯：每首诗一份天色，切诗时平滑过去。
     STILL 下必须**立刻到位**——截图要的是"这一首的灯"，
     不能拍到傍晚变清晨的中间那一帧。 */
  {
    const lk = STILL ? 1 : 0.05;
    LIGHT_NOW.key.lerp(LIGHT_TO.key, lk);
    LIGHT_NOW.hemiSky.lerp(LIGHT_TO.hemiSky, lk);
    LIGHT_NOW.hemiGnd.lerp(LIGHT_TO.hemiGnd, lk);
    LIGHT_NOW.fill.lerp(LIGHT_TO.fill, lk);
    LIGHT_NOW.rim.lerp(LIGHT_TO.rim, lk);
    LIGHT_NOW.keyI=lerp(LIGHT_NOW.keyI, LIGHT_TO.keyI, lk);
    LIGHT_NOW.hemiI=lerp(LIGHT_NOW.hemiI, LIGHT_TO.hemiI, lk);
    LIGHT_NOW.fillI=lerp(LIGHT_NOW.fillI, LIGHT_TO.fillI, lk);
    LIGHT_NOW.rimI=lerp(LIGHT_NOW.rimI, LIGHT_TO.rimI, lk);
    key.color.copy(LIGHT_NOW.key);
    key.position.lerp(LIGHT_TO.keyPos, lk);
    hemi.color.copy(LIGHT_NOW.hemiSky);
    hemi.groundColor.copy(LIGHT_NOW.hemiGnd);
    fill.color.copy(LIGHT_NOW.fill);
    rim.color.copy(LIGHT_NOW.rim);
    hemi.intensity=LIGHT_NOW.hemiI;
    fill.intensity=LIGHT_NOW.fillI;
    /* 光也不是死的：主光极轻微地明灭一下（±1.8%，周期十几秒），
       纸的投影跟着呼吸，整页才像被斜阳照着，而不是被灯箱打着。 */
    key.intensity = LIGHT_NOW.keyI*(STILL?1:(1+0.018*Math.sin(now*0.00045)));
    rim.intensity = LIGHT_NOW.rimI*(STILL?1:(1+0.030*Math.sin(now*0.00037+2.1)));
  }

  // 热点呼吸
  const pulse=STILL?1:(0.9+0.1*Math.sin(now/620));
  if(active) active.spots.forEach((s,i)=>{
    const baseSz=s.userData.sz||0.056;
    s.scale.setScalar(baseSz*pulse*(1+0.025*Math.sin(now/500+i)));
    s.material.opacity=0.86;
  });

  /* 水帘本体：绝不滚 UV（滚了就从下沿卷回来、断成一截一截）。
     只让它极轻微地"涨落"一点点——水是匀速落的，纸是会喘的。 */
  if(active) active.layers.forEach(L=>{
    if(L.def.key!=='fall') return;
    if(STILL){ L.mat.color.setScalar(1); L.mesh.scale.y=1; return; }
    L.mat.color.setScalar(1+0.010*Math.sin(now*0.0016));
    L.mesh.scale.y=1+0.0065*Math.sin(now*0.0016);
  });

  renderer.render(scene,camera);
}

/* =========================================================
   7.6 第五首诗 · 暮江吟（素材全部来自同一张纸雕生图）
   ---------------------------------------------------------
   上一版是手画 canvas，颜色对了但质感全无 —— 纸雕的质感是"一张真纸被剪开"
   的像素级细节：纤维、色阶、剪口落差、层间投影。手画造不出这个，只能生图。
   所以这一版一笔不画：把 1536x1024 的生图按"谁压着谁"切成九片，
   每片保留原图像素，靠层序遮挡拼回去。被盖住的地方一律不补 ——
   补出来的那块颜色永远不对，反而更假。

   切分原则：三块大面（天 / 水 / 坡）本来就是整块纸，给矩形；
   只有"压在别人上面"的那几片（远山、斜坡、光带、滩涂）才需要精确轮廓。
   ========================================================= */

/* 枫「林」的三棵：不是新画的，是从上面那棵枫树的图层里取树冠，
   缩小、镜像、提亮降饱和。退远的树没有近处的浓 —— 空气透视，
   也是纸雕换纸的做法。取同一棵的叶形，纸边和撕口才和原作同族。 */
/* 人影：生图模型出的纸剪影（侧身朝左、驻足），绿幕抠底后 169x435 / 15KB。
   为什么不是代码画的：有生命的形状手写路径永远只有"平均值"（见 03-pitfalls）。 */




/* =========================================================
   7.7 第六首诗 · 山行（切片法第二次：四层，全幅同尺寸）
   ---------------------------------------------------------
   跟《暮江吟》同一套做法（生图整幅 → 按层切开 → 层序叠回），
   但两首诗的**难点不一样**，所以切法也不一样：

   暮江吟难在"九块尺寸不一的板，接缝全是直尺裁的"，
   最后收敛成三片、大面积用横带拼回一整张卡。
   山行难在**红枫的轮廓**：二十多片叶子，逐片描多边形必错。
   所以这一片改用**颜色抠图** —— 它是全画唯一的饱和红，
   色相阈值能精确到叶尖，比任何手描轮廓都准（见 cut_shanxing.py）。

   四层都是整幅 2.54×1.693、同一个原点，于是：
     · 透视补偿只剩一个 k，层与层**不可能**错缝
     · base 覆盖全幅，前片错位时露出来的是同样的像素，不是白底
   代价是 base 把被遮住的像素也传了一份 —— webp 压透明区几乎不占地方
   （四层合计 0.34MB，比暮江吟九片还小）。
   ========================================================= */


/* ——— 山行的书页底面：碎石土坡，落了一层叶子 ——— */


/* ——— 暮江吟的书页底面：湿岸，不是草地 ——— */


/* =========================================================
   12. 启动
   ========================================================= */
/* 把每一首的 build 挂到注册表上（函数声明会提升，所以放这儿也认） */

/* =========================================================
   《望天门山》—— T2 江行型的「同景推进」子型
   ---------------------------------------------------------
   和《早发白帝城》的区别要写清楚，否则会照抄错：
   白帝城是"四地四幕"（彩云城 → 江心 → 猿峡 → 万重山），四份景各建一套；
   天门山是**同一段江、同一对山**，四幕只换机位与光，纸片一张都不新建。
   所以这里没有"换景"，只有"船在往前走"。

   地理（查过当涂县志与科普中国，不许编）：
   - 东梁山 81m 在江南岸，西梁山 65m 在江北岸，夹江对峙如门；
   - 山不高，但"临江巉岩壁立，陡如刀削" → 画陡壁，不画高山；
   - "两山色如横黛" → 主色青黛，不是绿；
   - 「至此回」不是打旋：长江东流被东梁山挡住，**折转北去**。
   ========================================================= */



const TEX_PUFF=(function(){
  const c=newCanvas(64,64), x=c.getContext('2d');
  const g=x.createRadialGradient(32,32,2,32,32,30);
  g.addColorStop(0,'rgba(255,253,246,.95)');
  g.addColorStop(.5,'rgba(246,248,244,.55)');
  g.addColorStop(1,'rgba(246,248,244,0)');
  x.fillStyle=g; x.fillRect(0,0,64,64);
  return canvasTex(c);
})();

// Detached sleeves are rigid paper pieces. Their authored rotation range
// keeps the shoulder overlap while preserving the sleeve, hand and tool shape.
function limitPaperSleeve(joint, minAngle, maxAngle){
  return ()=>{
    joint.rotation.z=clamp(joint.rotation.z,minAngle,maxAngle);
  };
}

// A short train of soft arcs, timed from the start of the verse.
function paperSoundWaves(parent, {ink, spread, flatten=1, period, bearing=0, water=false}){
  const canvas=newCanvas(192,192),ctx=canvas.getContext('2d');
  ctx.translate(96,96);
  const arc=water?Math.PI:1.04;
  for(const [width,alpha] of [[16,.18],[8,.31],[3.8,.96]]){
    ctx.beginPath();
    ctx.arc(0,0,79,bearing-arc,bearing+arc);
    ctx.lineWidth=width;
    ctx.lineCap='round';
    ctx.globalAlpha=alpha;
    ctx.strokeStyle=ink;
    ctx.stroke();
  }
  const map=canvasTex(canvas);
  const rings=Array.from({length:3},()=>{
    const ring=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
      map,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false
    }));
    ring.name='verse-sound-wave';
    ring.renderOrder=5;
    ring.visible=false;
    parent.add(ring);
    return ring;
  });
  return (time,x,y,z,active)=>{
    rings.forEach((ring,i)=>{
      const local=time-i*.20;
      const age=(local%period)/(water?1.45:1.57);
      const strength=local>=0&&age<1?Math.sin(Math.PI*age)*(1-.16*i):0;
      ring.visible=active&&strength>.01;
      if(!ring.visible)return;
      const size=.055+spread*age;
      ring.position.set(x,y,z+i*.0002);
      ring.scale.set(size,size*flatten,1);
      ring.material.opacity=strength;
    });
  };
}

// Alternate two complete die cuts with one shared ground or seat anchor.
function wholePaperPose(rest, action){
  const states=[rest,action].map((mesh,order)=>{
    const material=mesh.material;
    material.alphaTest=.24;
    mesh.renderOrder=2+order;
    return {mesh,material};
  });
  return progress=>{
    // Keep the dissolve short so two different hand silhouettes do not linger.
    const amount=clamp((progress-.23)/.54,0,1);
    const mixing=amount>.001&&amount<.999;
    states.forEach(({mesh,material},i)=>{
      const weight=i?amount:1-amount;
      mesh.visible=weight>.001;
      material.opacity=mixing?weight:1;
      material.depthWrite=!mixing;
      if(material.transparent!==mixing){
        material.transparent=mixing;
        material.needsUpdate=true;
      }
    });
  };
}

function makeEnv(){
  return {
    paperSoundWaves,wholePaperPose,
    T, book, camera, scene, baseTarget,
    fitCamera, applyPose, sceneFlyDur,
    setCamAnim(v){ camAnim=v; },
    getCamAnim(){ return camAnim; },
    getPoem(){ return POEM; },
    getActive(){ return active; },
    newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
    dotTex, rnd, nrnd, lerp, clamp, easeOut, shadePoemCard, limitPaperSleeve,
    STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, QS, W_PAGE, D_PAGE,
    IMG_CLIFF, get cliffReady(){ return cliffReady; },
    IMG_KAOSHAN, get kaoshanReady(){ return kaoshanReady; },
    drawDome, drawFar, drawCloud, drawTarn, drawCrest, drawHaze, drawShore,
    blobPts, dieCut, paperBase, setLightTarget, smoothClosed, vgrad, rgrad, texComposite
  };
}

/* 异步确保某首诗已加载并注册进 POEMS/TOURS/VOICE_BANK，再调用原来的 gotoPoem(idx) */
let openRequest=0;
async function ensureAndGoto(idx,gesture=false){
  idx = ((idx % POEMS.length) + POEMS.length) % POEMS.length;
  const entry = POEMS[idx];
  if(!entry) return;
  const reopening=!document.body.classList.contains('in-book');
  if(entry===POEM&&!reopening){
    if(gesture&&waitingForGesture) readAloud();
    return;
  }
  const request=++openRequest;
  stopAuto();
  if(XM.isOn()) XM.pause();
  stopRead();
  if(!entry.build){
    if(el.loading){ el.loading.style.display=''; el.loading.removeAttribute('data-open'); }
    const st = document.getElementById('book-status');
    if(st) st.textContent = '正在翻开《' + entry.title + '》…';
    let mod;
    try{
      mod=await loadPoemModule(entry.id);
    }catch(error){
      if(request===openRequest){
        el.loading.style.display='none';
        toast('这首诗没打开，再试一次');
      }
      return;
    }
    Object.assign(entry, mod.meta);
    entry.build = ()=>mod.build(makeEnv());
    TOURS[entry.id] = mod.tour || [];
  }
  if(request!==openRequest) return;
  const shelf = document.getElementById('shelf');
  if(shelf) shelf.classList.add('hidden');
  document.body.classList.add('in-book');
  usePoemVoices(POEM_MODS[entry.id]?.voices);
  _origGotoPoem(idx,gesture,reopening);
  if(el.loading){
    el.loading.setAttribute('data-open','');
    el.mode.classList.add('on');
    el.titlebar.classList.add('on');
    el.bottom.classList.add('on');
    setTimeout(()=>{ if(request===openRequest) el.loading.style.display='none'; },500);
  }
}

/* 1~6 年级书架渲染 */
let _curGrade = 0;
function renderShelf(catalog){
  const tabsEl = document.getElementById('grade-tabs');
  const gridEl = document.getElementById('shelf-grid');
  if(!tabsEl || !gridEl) return;
  const grades = [{num:0, name:'全部年级'}].concat(catalog.grades || []);
  tabsEl.innerHTML = '';
  grades.forEach(g=>{
    const b = document.createElement('button');
    b.className = 'grade-tab' + (_curGrade===g.num ? ' on' : '');
    const cnt = g.num===0 ? POEMS.length : POEMS.filter(p=>p.gradeNum===g.num).length;
    b.textContent = g.name + (cnt ? ' ('+cnt+')' : '');
    b.onclick = ()=>{ _curGrade=g.num; renderShelf(catalog); };
    tabsEl.appendChild(b);
  });
  gridEl.innerHTML = '';
  const list = _curGrade===0 ? POEMS : POEMS.filter(p=>p.gradeNum===_curGrade);
  if(!list.length){
    gridEl.innerHTML = '<div class="shelf-empty">这一年级的立体古诗正在制作中，敬请期待…</div>';
    return;
  }
  list.forEach(p=>{
    const idx = POEMS.indexOf(p);
    const card = document.createElement('div');
    card.className = 'poem-card';
    card.innerHTML = '<span class="badge">'+(p.grade||'')+'</span>'
      + '<span class="seal">'+(p.seal||'诗')+'</span>'
      + '<h2>'+p.title+'</h2>'
      + '<div class="author">'+p.author+'</div>'
      + '<div class="line">'+(p.firstLine||'')+'</div>';
    card.onclick=e=>ensureAndGoto(idx,e.isTrusted);
    gridEl.appendChild(card);
  });
}

function showShelf(){
  openRequest++;
  stopAuto();
  stopRead();
  if(XM.isOn()) XM.leave();
  if(el.loading) el.loading.style.display='none';
  const shelf = document.getElementById('shelf');
  if(shelf) shelf.classList.remove('hidden');
  document.body.classList.remove('in-book');
}

/* 拦截原来的 gotoPoem，统一走按需加载 ensureAndGoto */
const _origGotoPoem = gotoPoem;
gotoPoem = ensureAndGoto;

async function boot(){
  /* 绑定书架按钮与横屏提示关闭 */
  const btnShelf = document.getElementById('btn-shelf');
  if(btnShelf) btnShelf.onclick = showShelf;
  const btnRot = document.getElementById('btn-dismiss-rot');
  if(btnRot) btnRot.onclick = ()=>document.body.classList.add('dismiss-rot');

  /* 读取总目录（单文件分享版走内联 __ZSSR_CATALOG__，服务器版 fetch ./catalog.json） */
  let catalog = window.__ZSSR_CATALOG__;
  if(!catalog){
    const r = await fetch('./catalog.json');
    catalog = await r.json();
  }
  catalog.poems.forEach(p=>POEMS.push(Object.assign({}, p)));

  buildNav();
  renderShelf(catalog);
  tick();

  /* URL 带 ?p=（支持诗 id 如 ?p=wangtianmen 或序号 ?p=7）则直达该诗；否则停在 1~6 年级书架 */
  if(QS.has('p')){
    const pv = QS.get('p');
    let pi = POEMS.findIndex(x=>x.id===pv);
    if(pi < 0) pi = clamp((parseInt(pv,10)||1)-1, 0, POEMS.length-1);
    await ensureAndGoto(pi);
  }else if(POEMS.length === 1){
    /* 单首分享版直接翻开那一首 */
    await ensureAndGoto(0);
  }else{
    if(el.loading) el.loading.style.display='none';
  }
}
window.addEventListener('resize', ()=>{
  fitCamera();
  drawPoemCard();
});
boot();

/* ——— 调试/预览参数 ——— */
(function(){
    /* ?act=3 直接落到第 N 幕（纪行型验收用：每一幕要能单独拍、单独量） */
  if(QS.has('act')){
    /* 上限不能写死。原来 clamp 到 3，是给"四幕"的诗用的；
       题西林壁改成五幕之后，?act=5 被悄悄夹回第 4 幕 ——
       截图看着像"第五幕没做出来"，其实是根本没切过去。 */
    setTimeout(()=>{
      if(active && active.setScene){
        const n=(active.scenes&&active.scenes.length)||1;
        const ai=clamp((parseInt(QS.get('act'),10)||1)-1,0,n-1);
        popStart=-99999;
        active.setScene(ai,{instant:true, force:true});
        if(active.onSceneChange) active.onSceneChange(ai);
      }
    }, 1600);
  }
  /* ?smoothact=M&actat=毫秒：到点后**平滑**换到第 M 幕。
     验收换景动画只能用这个 —— ?act=N 是 instant 跳过去，看不到过程。 */
  if(QS.has('smoothact')){
    const at=parseInt(QS.get('actat'),10)||8000;
    setTimeout(()=>{
      if(!(active&&active.setScene)) return;
      const n=(active.scenes&&active.scenes.length)||1;
      const mi=clamp((parseInt(QS.get('smoothact'),10)||2)-1,0,n-1);
      active.setScene(mi);
    }, at);
  }
  if(QS.has('tour')){
    /* 站号要延到 setTimeout 里再算：?p= 换诗在 1.2 秒，
       若在这里立刻算，TOUR 还是上一首的，站号会被上一首的长度截断
       （庐山只有 3 站，问第 4 站会被 clamp 成第 3 站）。 */
    const want=(parseInt(QS.get('tour'),10)||1)-1;
    /* 延到 1.5 秒：loading 收场时会 fitCamera() 重置机位，
       早于它飞过去会被打回全景，截图就骗人。 */
    setTimeout(()=>{ popStart=-99999; tourOn=true; el.mFree.classList.remove('on'); el.mTour.classList.add('on');
      const i=clamp(want,0,TOUR.length-1);
      tourIdx=i; const s=TOUR[i];
      if(s.act!==undefined && active && active.setScene){
        active.setScene(s.act,{instant:true});
        if(active.onSceneChange) active.onSceneChange(s.act);
      }
      flyTo(tourCam(s),1);
      showPanel({step:`讲解 ${i+1}/${TOUR.length}`, title:s.title, sub:s.sub, body:s.body, tour:true, idx:i});
      setPoemHi(s.line); }, 1500);
  }
  if(QS.has('spot')){
    setTimeout(()=>{ popStart=-99999; showSpotCard(QS.get('spot')); }, 300);
  }
  if(QS.has('panel')){
    setTimeout(()=>{ popStart=-99999; showSpotCard('fall'); }, 300);
  }
  if(QS.has('dumptex')){
    setTimeout(()=>{
      const box=document.createElement('div');
      box.style.cssText='position:fixed;inset:0;z-index:200;background:#888;overflow:auto;padding:8px;font:11px monospace';
      const only=QS.get('dumptex');
      (active?active.layers:[]).forEach((L,i)=>{
        if(only!=='1' && L.def.key!==only) return;
        const img=L.tex.image;
        const wrap=document.createElement('div');
        wrap.style.cssText='margin-bottom:6px;background:#fff;color:#000';
        wrap.textContent=i+' '+L.def.key+' '+img.width+'x'+img.height;
        const c2=document.createElement('canvas'); c2.width=img.width; c2.height=img.height;
        const cx=c2.getContext('2d');
        cx.fillStyle='#f0f'; cx.fillRect(0,0,c2.width,c2.height);
        cx.drawImage(img,0,0);
        c2.style.width='600px'; c2.style.display='block';
        wrap.appendChild(c2);
        box.appendChild(wrap);
      });
      document.body.appendChild(box);
    },500);
  }
  if(QS.has('hide')){
    const set=QS.get('hide').split(',');
    setTimeout(()=>{ if(active) active.layers.forEach(L=>{
      if(set.indexOf(L.def.key)>=0) L.mesh.visible=false;
    }); },1500);
  }
  if(QS.has('groundtest')){
    setTimeout(()=>{
      const c=newCanvas(128,128), x=c.getContext('2d');
      x.fillStyle='#e01010'; x.fillRect(0,0,128,64);   // canvas 上半 = 红
      x.fillStyle='#10b010'; x.fillRect(0,64,128,64);  // canvas 下半 = 绿
      x.fillStyle='#1010ee'; x.fillRect(0,0,16,128);   // 左边竖条 = 蓝
      const t=canvasTex(c);
      groundMesh.material.map=t;
      groundMesh.material.needsUpdate=true;
    },1500);
  }
  if(QS.has('hidepapers')){
    setTimeout(()=>{ if(active) active.layers.forEach(L=>{ L.mesh.visible=false; }); }, 1500);
  }
  if(QS.has('dumpground')){
    setTimeout(()=>{
      const box=document.createElement('div');
      box.style.cssText='position:fixed;inset:0;z-index:200;background:#666;overflow:auto;padding:6px';
      const t=groundFor(POEM.id);
      const im=new Image();
      im.src=t.image.toDataURL();
      im.style.width='1180px'; im.style.display='block';
      box.appendChild(im);
      document.body.appendChild(box);
    },1400);
  }
  if(QS.has('flat')){
    setTimeout(()=>{
      const hues=[0xff5555,0xff9922,0xffdd22,0x66dd44,0x33cccc,0x4477ff,0x9955ff,0xff55cc,0xdddddd,0x888888,0x333333];
      (active?active.layers:[]).forEach((L,i)=>{ L.mat.map=null; L.mat.color.setHex(hues[i%hues.length]); L.mat.needsUpdate=true; });
      const elx=document.getElementById('err'); elx.style.display='block';
      elx.textContent='flat: '+(active?active.layers:[]).map((L,i)=>i+':'+L.def.key+'='+hues[i%hues.length].toString(16)).join('  ');
    },400);
  }
  /* 界面静态化：UI 直接亮，不等 0.8~1.0s 的淡入。
     headless 的虚拟时间不推进 CSS transition —— 不加这一步，截出来的图会
     既没有顶栏底栏、又被半透明的 loading 遮罩压暗，看着像"场景出错了"。
     只动 CSS，不动动画时钟（要冻结动效请用 ?still）。 */
  function freezeUI(){
    [el.mode, el.titlebar, el.bottom].forEach(n=>{
      if(n){ n.style.transition='none'; n.classList.add('on'); }
    });
    // 药丸自身的颜色过渡也要关：出图时它常常卡在半途，模式按钮会显示成错的底色
    document.querySelectorAll('.pill').forEach(n=>{ n.style.transition='none'; });
    if(el.panel) el.panel.style.transition='none';
    const ld=document.getElementById('loading');
    if(ld){ ld.style.display='none'; }
  }
  if(QS.has('still')) freezeUI();
  /* ?shot=1 只静态化界面、保留动效 —— 动效审计必须用它，
     因为 ?still 会把所有内容动效一起冻掉，测出来的差值是 0。 */
  if(QS.has('shot')) freezeUI();
  if(QS.has('dbg')){
    setTimeout(()=>{
      const elx=document.getElementById('err'); elx.style.display='block';
      elx.textContent='win '+innerWidth+'x'+innerHeight
        +' || '+(active?active.layers:[]).map(L=>L.def.key
          +'[g'+L.gate+' p'+L.p.toFixed(2)+' vis'+(L.holder.visible?1:0)
          +' m'+(L.mesh.visible?1:0)+' x'+L.holder.position.x.toFixed(2)
          +' y'+L.holder.position.y.toFixed(2)+' z'+L.holder.position.z.toFixed(2)
          +' '+L.mat.type.slice(0,12)+' op'+(L.mat.opacity===undefined?'-':L.mat.opacity.toFixed(2))+']').join('  ');
    }, 3600);
  }
  /* ?probe=1：把相机与场景挂到 window，给 tools/probe_spots.py 用。
     为什么要露这个口子：热点圆的坐标是手填的世界坐标，"看起来在那"和
     "真的点得着"是两件事 —— sprite 开了 depthTest，被自己那一层挡住就点不着，
     而截图里它还是画出来的。只能拿相机矩阵正着算一遍屏幕坐标。 */
  if(QS.has('probe')) window.__P={camera, scene, book, POEMS, get active(){return active;},
    /* setView：直接改**输入**（baseDist/camPitch），不是改 camera.position。
       渲染循环每帧都用 poseFor(baseTarget,camPitch+drag, yaw, baseDist*zoom)
       重摆相机 —— 从外面 camera.position.set() 摆好，下一帧就被覆盖，
       截图看着"没变"，很容易误判成"这个距离太远/太近"（已经误判过一次）。
       tools/try_dist.py 靠它试距离。 */
    setView(d, pitch){ baseDist=d; if(pitch!==undefined) camPitch=pitch; },
    get view(){ return {baseDist, camPitch, camYaw, baseTarget:{x:baseTarget.x,y:baseTarget.y,z:baseTarget.z}}; }
  };
})();

})();