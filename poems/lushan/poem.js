/* 纸上山河 · 独立诗模块：望庐山瀑布（二年级上 · 李白） */
(function(){
  const ASSETS = {
  "TEX_PINE": "./poems/lushan/assets/tex_pine.png",
  "TEX_FALL": "./poems/lushan/assets/tex_fall.webp"
};
  const VOICES = {
  "日照香炉生紫烟": "./poems/lushan/voice/v01.mp3",
  "遥看瀑布挂前川": "./poems/lushan/voice/v02.mp3",
  "飞流直下三千尺": "./poems/lushan/voice/v03.mp3",
  "疑是银河落九天": "./poems/lushan/voice/v04.mp3",
  "日照香炉生紫烟太阳照在山上山里的水汽被照亮看起来像升起一层紫色的烟": "./poems/lushan/voice/v05.mp3",
  "遥看瀑布挂前川水明明是流下来的可它从上到下没有一处弯像一匹白布挂在那儿": "./poems/lushan/voice/v06.mp3",
  "飞流直下三千尺三千尺是说它又高又长抬头一直往上都看不到头": "./poems/lushan/voice/v07.mp3",
  "疑是银河落九天水砸进潭里翻起一片白沫他看着看着觉得是天上的银河掉下来了": "./poems/lushan/voice/v08.mp3"
};

  const META = Object.assign({
    id:'lushan', title:'望庐山瀑布', author:'李白', seal:'白',
    lines:['日照香炉生紫烟','遥看瀑布挂前川','飞流直下三千尺','疑是银河落九天'],
    /* 朗读稿：原句 + 一句大白话。这一首**没有分幕**（纸片是连续在动的，
       拆幕反而把水流切断），所以"画面跟着句子走"只能靠机位 ——
       一句一项：say 是这一句的口播，cam 是这一句的镜头，两个绑在一个对象里，
       谁也不用记谁的下标。第 3 项是新补的：原来"飞流直下三千尺"**根本没有机位**，
       念到它时画面还停在瀑口，讲"三千尺"等于没讲。这一站退开、抬高，让整条水进框。 */
    narr:[
      {say:'日照香炉生紫烟。太阳照在山上，山里的水汽被照亮，看起来像升起一层紫色的烟。',
       cam:{tgt:[-0.50,0.90,-0.62], dist:2.75, pitch:0.16}},
      {say:'遥看瀑布挂前川。水明明是流下来的，可它从上到下没有一处弯，像一匹白布挂在那儿。',
       cam:{tgt:[ 0.00,0.74,-0.28], dist:2.55, pitch:0.16}},
      {say:'飞流直下三千尺。三千尺是说它又高又长，抬头一直往上，都看不到头。',
       cam:{tgt:[ 0.00,0.60,-0.30], dist:3.10, pitch:0.12}},
      {say:'疑是银河落九天。水砸进潭里，翻起一片白沫。他看着看着，觉得是天上的银河掉下来了。',
       cam:{tgt:[ 0.05,0.28, 0.12], dist:2.15, pitch:0.34}}
    ],
    /* pose：这首诗的机位。pitch 俯仰、target 看哪儿、lim 取景余量、dist 距离
       （lim/dist 按 [竖屏, 横屏] 给两套——书的宽高比和屏幕的宽高比是两回事） */
    pose:{ pitch:0.42, target:[0,0.46,0.02], lim:[0.82,0.90], dist:[4.8,4.4] },
    /* 斜阳：暖、低、从左上打，影子往右后拖 */
    light:{ key:0xfff6e2, keyI:1.85, keyPos:[-2.9,4.6,2.6],
            hemiSky:0xfff0dc, hemiGnd:0x8a6242, hemiI:1.05,
            fill:0xdce8ff, fillI:0.62, rim:0xffe9c4, rimI:0.50 },
    hasTour:true                 // 有讲解模式（热点 + 分镜讲解）
  }, {
    grade: "二年级上",
    gradeNum: 2
  });

  const TOUR = [
    {key:'sun',  line:0, title:'山上的太阳', sub:'日照香炉生紫烟',
     body:'先别急着看瀑布。看山上的光——太阳照下来，山间的雾气被烤得发亮，远远望去浮着一层紫色的烟。李白一开笔不写山，先写光。',
     /* 第一站要看到的是"日照"那两个字——落日压在左肩山脊后，
        贴在 dome 贴图 (0.255,0.315) 处，换成世界坐标就是 (-0.56, 0.87)。
        以前这站的目标点写成了瀑布上方，镜头怼在瀑口，太阳根本没入画。 */
     cam:{tgt:[-0.50,0.90,-0.62], dist:2.75, pitch:0.16, yaw:0.0}},
    {key:'fall', line:1, title:'挂在山前的水', sub:'遥看瀑布挂前川',
     body:'「挂」这个字是全诗的机关。水明明是流下来的，怎么会挂住？因为它从上到下没有一处弯，整整齐齐一道白，像有人把一匹白布挂在了半空。',
     cam:{tgt:[0.0,0.74,-0.28], dist:2.55, pitch:0.16, yaw:0.0}},
    {key:'fallfull', line:2, title:'「三千尺」是数出来的', sub:'飞流直下三千尺',
     body:'上一站看的是这道水**一整条没弯**；这一站要退开、抬头，看它到底有多长。\n\n「三千尺」当然不是用尺量的，是他站在底下往上数——水往上有多少，头就得抬多高。所以这一句写的不是高度，是**抬头的动作**：数到后来，脖子都酸了。',
     cam:{tgt:[0.00,0.60,-0.30], dist:3.10, pitch:0.12}},
    {key:'pond', line:3, title:'落水的水潭', sub:'疑是银河落九天',
     body:'顺着那道白水往上看——三千尺，是一路数不尽的直。落到山脚，砸进潭里，翻起白沫。李白看得入了神，觉得那不是人间的瀑布，是银河整个儿掉了下来。',
     cam:{tgt:[0.05,0.28,0.12], dist:2.15, pitch:0.34, yaw:0.0}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, QS, W_PAGE, D_PAGE,
      drawDome, drawFar, drawCloud, drawTarn, drawCrest, drawHaze, drawShore
    } = E;
  const TEX_PINE=ASSETS.TEX_PINE;
  const TEX_FALL=ASSETS.TEX_FALL;

function buildLushan(){
  const root=new T.Group();
  root.name='poem:lushan';
  book.add(root);

const LAYERS=[
  {key:'dome',   z:-0.72, w:2.30, h:1.28, dx: 0.00, delay:0.02, draw:drawDome},
  {key:'far',    z:-0.60, w:2.10, h:0.92, dx: 0.00, delay:0.07, draw:drawFar},
  /* sway = 静置时的微动：ampX 前后倾 / ampZ 左右摆 / dx 横漂 / lift 上下浮。
     纸雕立体书不会自己动，是"空气在动它"——幅度必须小到像呼吸，不能像扇风。 */
  {key:'cloudA', z:-0.47, w:1.76, h:0.28, dx: 0.02, delay:0.12, draw:(x,W,H)=>drawCloud(x,W,H,true),
   sway:{ampX:0.0052, ampZ:0.0032, sp:0.45, dx:0.110}},
  {key:'fall',   z:-0.16, w:0.80, h:0.98, dx: 0.10, dy:0.16, delay:0.17, img:TEX_FALL, unlit:true},
  {key:'tarn',   z:-0.13, w:0.84, h:0.195, dx: 0.06, dy:0.028, delay:0.18, draw:drawTarn},
  {key:'crest',  z:-0.10, w:1.00, h:0.38, dx: 0.10, dy:0.86, delay:0.19, draw:drawCrest},
  /* 紫烟放到瀑布**后面**：诗里紫烟是香炉峰的山岚，瀑布在川前。
     放在前面会把白水帘糊成一条紫纱。 */
  {key:'haze',   z:-0.19, w:2.02, h:0.80, dx: 0.00, dy:0.56, delay:0.20, draw:drawHaze, soft:true,
   sway:{ampX:0.0032, ampZ:0.0022, sp:0.50, dx:0.050, lift:0.050}},
  {key:'cloudB', z:-0.20, w:1.46, h:0.21, dx: 0.00, delay:0.22, draw:(x,W,H)=>drawCloud(x,W,H,false),
   sway:{ampX:0.0050, ampZ:0.0030, sp:0.48, dx:0.095}},
  {key:'pineL',  z: 0.08, w:0.80, h:1.01, dx:-0.60, delay:0.31, img:TEX_PINE,
   sway:{ampZ:0.0220, sp:0.95}},
  {key:'pineR',  z: 0.12, w:0.66, h:0.84, dx: 0.58, delay:0.35, img:TEX_PINE, flip:true,
   sway:{ampZ:0.0260, sp:0.88}},
  /* 前景草岸：原来 h=0.16 太薄，波浪被压成一条绿胶带贴在书页中间。
     加厚到 0.22 并往下压一点，让它变成"书口上翻起来的一道草坡"。 */
  {key:'shore',  z: 0.54, w:2.02, h:0.22, dx: 0.00, dy:-0.015, delay:0.47, draw:drawShore}
];

const layerObjs=[];
LAYERS.forEach(def=>{
  const t = def.img ? texFromImage(def.img, def.w, def.h, def.key==='fall') : texFrom(def.draw, def.w, def.h, def.soft);
  if(def.flow){ t.wrapS=t.wrapT=T.RepeatWrapping; }
  const mat = def.soft
    ? new T.MeshBasicMaterial({
        map:t, transparent:true, opacity:1, depthWrite:false,
        /* canvas 生成的贴图是**预乘 alpha** 的：颜色已经乘过一遍透明度。
           材质不声明 premultipliedAlpha，GPU 会再乘一遍（等于 alpha²），
           紫烟就会又灰又脏、几乎看不见。这条必须加上。 */
        premultipliedAlpha:true,
        side:T.DoubleSide, blending:T.NormalBlending
      })
    : (def.unlit
      ? new T.MeshBasicMaterial({
          // 瀑布走半透明通道：顶端要淡进天光里，硬切会留下一道水平刀痕
          map:t, transparent:true, alphaTest:0.05, side:T.DoubleSide,
          color:0xffffff, blending:T.NormalBlending
        })
      : new T.MeshStandardMaterial({
          map:t, transparent:true, alphaTest:0.5, roughness:0.93, metalness:0,
          side:T.DoubleSide, color:0xffffff
        }));
  const geo=new T.PlaneGeometry(def.w, def.h, def.curve?14:1, 1);
  if(def.curve){
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const px=pos.getX(i);
      pos.setZ(i, def.curve*(1-Math.pow(px/(def.w/2),2)));
    }
    geo.computeVertexNormals();
  }
  geo.translate(0,def.h/2,0);
  const mesh=new T.Mesh(geo,mat);
  mesh.castShadow=!def.soft; mesh.receiveShadow=!def.soft;
  if(def.soft){ mesh.renderOrder=3; }
  mesh.userData.key=def.key;
  if(def.flip){ mesh.scale.x=-1; }
  // 生成图的固有色偏冷绿；暮色里应该暖一档，否则像贴在画面上的剪贴画
  if(def.img && !def.unlit && !def.raw){ mat.color.setHex(0xffe6c8); }
  const holder=new T.Group();
  holder.position.set(def.dx, def.dy===undefined?-0.006:def.dy, def.z);
  holder.add(mesh);
  root.add(holder);
  layerObjs.push({def, holder, mesh, mat, tex:t});
});

/* =========================================================
   7.5 水流动效
   —— 纸雕的瀑布是**一张固定的纸**，但它不能一动不动：
      水是这首诗里唯一"在走"的东西。
      之前试过直接滚 AI 那张照片的 UV，结果整张图走出上沿、
      又从下沿卷回来，远看断成一截一截——因为那张图上下不连续。
      正确做法：另铺一层**程序生成的、上下左右都能接回自己的水纹纸**，
      再滚它的 UV。首尾本来就一致，滚多久都不会露出接缝。
   ========================================================= */
function makeFlowTex(seedShift){
  const cw=256, ch=512;
  const c=newCanvas(cw,ch), x=c.getContext('2d');
  x.clearRect(0,0,cw,ch);
  /* 一根根"水丝"。两件事决定了它到底看不看得见：
     ① 宽度。旧版 22 根细线挤在 100px 宽的水道上，每根不到 2px，
        糊成一层灰雾，滚起来跟没滚一样。现在 14 根、每根 3~7px。
     ② 明暗。**白丝画在白水帘上等于没画**（旧版最大的错）。
        所以亮丝之外还要有暗丝：水膜之间的缝就是压暗的那一条。
        亮暗交替，眼睛才认得出"水在往下走"。 */
  const cols=[];
  const NC=14;
  for(let i=0;i<NC;i++){
    const lit=(i%2===0);
    cols.push({
      /* 位置要**均匀铺开**再加抖动：纯随机会全挤到一半，
         另一半整片空白，滚起来就是"一条水在半边流"。 */
      x: (i+0.5)/NC*cw + nrnd(-cw/NC*0.30, cw/NC*0.30),
      w: lit? nrnd(9,19) : nrnd(7,14),
      /* f = 这根丝沿长度方向的明暗循环数，必须是整数（否则上下接不上）。
         旧版只有 1~2 个循环，一个循环长 100px，滚起来像整片灰雾在挪；
         加密到 2~4 个，约 30~60px 一个明暗，才看得出"水膜一层层往下推"。 */
      f: 2 + Math.floor(Math.random()*3),
      ph: Math.random()*6.2832,
      amp: lit? nrnd(0.80,1.0) : nrnd(0.55,0.85),
      lit
    });
  }
  const waveA = 6 + Math.random()*4;          // 丝要有起伏，不能像百叶窗

  const img=x.createImageData(cw,ch), d=img.data;
  for(let yy=0; yy<ch; yy++){
    const v=yy/ch;
    const shift = waveA*Math.sin(6.2832*v + seedShift);
    for(let xx=0; xx<cw; xx++){
      let bestL=0, bestD=0;
      const sx = xx + shift;
      for(let k=0;k<NC;k++){
        const C=cols[k];
        let dx=Math.abs(sx-C.x);
        dx = dx - cw*Math.floor(dx/cw);        // 绕回
        if(dx>cw*0.5) dx=cw-dx;
        const reach=C.w;
        if(dx>reach) continue;
        let fw=1-dx/reach; fw*=fw;             // 中间实、两边虚
        // 沿长度方向疏密变化，水丝才不像一根塑料条
        const pulse = 0.25 + 0.75*(0.5+0.5*Math.sin(6.2832*C.f*v + C.ph));
        const a = C.amp*fw*pulse;
        if(C.lit){ if(a>bestL) bestL=a; } else { if(a>bestD) bestD=a; }
      }
      /* 暗度决定一切：水帘本身已接近 240 的白，
         白丝再怎么加也提不上去，只有压暗才看得见。
         目标是把水面压到 195 上下 —— 跟周围差 45 个灰阶，眼睛才认。 */
      const aL=bestL*0.95, aD=bestD*0.82;
      const i4=(yy*cw+xx)*4;
      const den=aL+aD;
      if(den<0.005){ d[i4]=255; d[i4+1]=255; d[i4+2]=255; d[i4+3]=0; }
      else {
        /* 同一像素只归给更强的那一种：亮丝→近白，暗丝→冷灰蓝。
           两者按权重插值，交界处才不会有硬边。 */
        const w=aL/den;
        d[i4]  =Math.round(255*w+150*(1-w));
        d[i4+1]=Math.round(255*w+184*(1-w));
        d[i4+2]=Math.round(255*w+204*(1-w));
        d[i4+3]=Math.round(Math.min(1,den)*255);
      }
    }
  }
  x.putImageData(img,0,0);
  if(QS.has('dumpflow')){
    c.style.cssText='position:fixed;left:0;top:0;width:300px;height:900px;z-index:9999;background:#333';
    document.body.appendChild(c);
  }
  const t=canvasTex(c);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  return t;
}

/* 一层"水纱"的几何：上下两端用顶点透明度淡掉。
   不能把淡出画进贴图——贴图要滚，淡出跟着滚就成了忽明忽暗。
   淡出必须留在几何上（顶点 alpha），它不参与滚动。 */
function makeVeil(w,h,segs){
  const geo=new T.PlaneGeometry(w,h,1,segs);
  geo.translate(0,h/2,0);
  const pos=geo.attributes.position;
  const col=new Float32Array(pos.count*4);
  const sm=f=>{ f=f<0?0:(f>1?1:f); return f*f*(3-2*f); };
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i)/h;                       // 0=底 1=顶
    col[i*4]=1; col[i*4+1]=1; col[i*4+2]=1;
    col[i*4+3]=Math.min(sm(y/0.13), sm((1-y)/0.11));
  }
  geo.setAttribute('color', new T.BufferAttribute(col,4));
  return geo;
}

const TEX_PUFF=(function(){
  const s=128, c=newCanvas(s,s), x=c.getContext('2d');
  const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
  g.addColorStop(0.00,'rgba(255,255,255,.80)');
  g.addColorStop(0.50,'rgba(255,255,255,.34)');
  g.addColorStop(1.00,'rgba(255,255,255,0)');
  x.fillStyle=g; x.fillRect(0,0,s,s);
  return canvasTex(c);
})();

/* ——— 水面流光 ———
   横向铺开的高光细纹，左右无缝（同一批斑画三遍，跨边界自然接上）。
   水潭原本是一张贴纸，从头到尾一动不动；盖上这层慢慢横移的高光，
   水面立刻"活"了，而且不用改水潭本身的画。 */
function makeGlintTex(){
  const cw=512, ch=64;
  const c=newCanvas(cw,ch), x=c.getContext('2d');
  x.clearRect(0,0,cw,ch);
  const N=16, blobs=[];
  for(let i=0;i<N;i++){
    blobs.push({
      x:(i+0.5)/N*cw + rnd(-cw/N*0.30, cw/N*0.30),
      y:rnd(0,ch),
      w:nrnd(16,44), h:nrnd(2.4,6.5), a:nrnd(0.20,0.62),
      /* 三分之一压暗：水面本来就有暗的波谷。
         全画白高光，在浅青的水面上提不上去，对比出不来。 */
      dark:(i%3===0)
    });
  }
  [-cw,0,cw].forEach(off=>{
    blobs.forEach(b=>{
      const col=b.dark? '120,166,178' : '255,255,255';
      const g=x.createLinearGradient(b.x+off-b.w,0,b.x+off+b.w,0);
      g.addColorStop(0,`rgba(${col},0)`);
      g.addColorStop(0.5,`rgba(${col},${b.a.toFixed(3)})`);
      g.addColorStop(1,`rgba(${col},0)`);
      x.save(); x.translate(0,b.y); x.fillStyle=g;
      x.beginPath(); x.ellipse(b.x+off,0,b.w,b.h,0,0,6.2832); x.fill();
      x.restore();
    });
  });
  const t=canvasTex(c);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  return t;
}

/* 四边都用顶点 alpha 淡出的一块面。
   用来盖水面：贴图要横向平铺着滚，所以形状不能在贴图里，
   只能留在几何上——否则一滚，边缘就跟着跑了。 */
function makeSoftRect(w,h,sx,sy){
  const geo=new T.PlaneGeometry(w,h,sx,sy);
  const pos=geo.attributes.position;
  const col=new Float32Array(pos.count*4);
  const sm=f=>{ f=f<0?0:(f>1?1:f); return f*f*(3-2*f); };
  const fx=0.13, fy=0.30;
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i)/w+0.5, v=pos.getY(i)/h+0.5;
    col[i*4]=1; col[i*4+1]=1; col[i*4+2]=1;
    col[i*4+3]=Math.min(sm(u/fx), sm((1-u)/fx), sm(v/fy), sm((1-v)/fy));
  }
  geo.setAttribute('color', new T.BufferAttribute(col,4));
  return geo;
}

/* 涟漪环：一圈很窄的亮环，内外都透明。
   只在落点扩散时用，不做静态贴图 —— 平贴的圆环像"画上去的白弧"，
   会扩散的环才是水面在荡。 */
function makeRippleTex(){
  const s=256, c=newCanvas(s,s), x=c.getContext('2d');
  x.clearRect(0,0,s,s);
  /* 环要宽、要软。窄环像有人在水面画了个白圈，宽软的环才是水在荡。 */
  const g=x.createRadialGradient(s/2,s/2,s*0.10,s/2,s/2,s*0.50);
  g.addColorStop(0.00,'rgba(255,255,255,0)');
  g.addColorStop(0.34,'rgba(255,255,255,0.10)');
  g.addColorStop(0.62,'rgba(255,255,255,0.34)');
  g.addColorStop(0.80,'rgba(255,255,255,0.22)');
  g.addColorStop(1.00,'rgba(255,255,255,0)');
  x.fillStyle=g; x.fillRect(0,0,s,s);
  return canvasTex(c);
}

/* 一片"水舌"。
   试出来了：纯白的水舌画在白水帘上**真的看不见**（洋红测试能看见形状，
   换成白色就消失）。所以它必须有边 —— 一条白纸上压一道冷灰的侧边，
   边界一出来，眼睛才承认"这里有东西在动"。 */
function makeTongueTex(){
  const w=128, h=512;
  const c=newCanvas(w,h), x=c.getContext('2d');
  x.clearRect(0,0,w,h);
  /* 底色：一片纸。中间白、两侧 4~8px 的冷灰边（纸的厚度/背光） */
  const gb=x.createLinearGradient(0,0,w,0);
  gb.addColorStop(0.00,'rgba(255,255,255,0)');
  gb.addColorStop(0.07,'rgba(126,166,192,0.72)');
  gb.addColorStop(0.17,'rgba(178,208,226,0.62)');
  gb.addColorStop(0.32,'rgba(255,255,255,0.96)');
  gb.addColorStop(0.68,'rgba(255,255,255,0.96)');
  gb.addColorStop(0.83,'rgba(178,208,226,0.62)');
  gb.addColorStop(0.93,'rgba(126,166,192,0.72)');
  gb.addColorStop(1.00,'rgba(255,255,255,0)');
  x.fillStyle=gb; x.fillRect(0,0,w,h);
  /* 中间再压几股亮丝，让它不是一块死白的板 */
  for(let i=0;i<7;i++){
    const cx=w*nrnd(0.26,0.74);
    const bw=w*nrnd(0.02,0.07);
    const a=nrnd(0.35,0.75);
    const g=x.createLinearGradient(cx-bw,0,cx+bw,0);
    g.addColorStop(0,'rgba(255,255,255,0)');
    g.addColorStop(0.5,`rgba(255,255,255,${a.toFixed(3)})`);
    g.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=g; x.fillRect(cx-bw,0,bw*2,h);
  }
  /* 纵向：顶部淡进天光，底部收口 */
  x.globalCompositeOperation='destination-out';
  const gv=x.createLinearGradient(0,0,0,h);
  gv.addColorStop(0.00,'rgba(0,0,0,0.92)');
  gv.addColorStop(0.28,'rgba(0,0,0,0)');
  gv.addColorStop(0.86,'rgba(0,0,0,0)');
  gv.addColorStop(1.00,'rgba(0,0,0,1)');
  x.fillStyle=gv; x.fillRect(0,0,w,h);
  x.globalCompositeOperation='source-over';
  return canvasTex(c);
}

const FLOW=(function(){
  if(QS.has('flowoff')) return null;   // 调试：关掉水流，用来量它到底贡献了多少像素
  const fallObj=layerObjs.find(o=>o.def.key==='fall');
  if(!fallObj) return null;
  const grp=new T.Group();
  /* 水道范围是量出来的：贴图里 u 0.40~0.62 是水，
     换算到 fall 层本地坐标 x ≈ -0.078 ~ 0.092；
     y 上限 0.80 是"水口下方"——再高就进到贴图的淡出区，
     水纱会像一根白烟戳进天空里。 */
  const Y_TOP=0.800, Y_BOT=0.150, W=0.176, CX=0.007;
  const texA=makeFlowTex(0), texB=makeFlowTex(2.1);

  /* 一层水光。贴图里已经有亮丝和暗丝，不需要再叠第二层去凑对比——
     层数一多，白水帘上就叠出"蓝格子"，那是贴纸，不是纸雕。
     rep 必须是整数：贴图纵向周期是整数倍，平铺 3 次仍然严丝合缝。 */
  const veils=[
    {tex:texA, color:0xffffff, opacity:0.95, sp:0.48, z:0.014, rep:3}
  ];
  veils.forEach(v=>{
    v.tex.repeat.set(1, v.rep);
    const m=new T.MeshBasicMaterial({
      map:v.tex, transparent:true, depthWrite:false, side:T.DoubleSide,
      premultipliedAlpha:true,
      vertexColors:true, opacity:v.opacity, color:v.color, blending:T.NormalBlending
    });
    if(QS.has('veiltest')){ m.color.setHex(0xff00ff); m.opacity=1; }   // 调试：看水纱到底铺在哪
    if(QS.has('veilflat')){ m.color.setHex(0xff00ff); m.opacity=1; m.map=null; m.needsUpdate=true; }
    const mesh=new T.Mesh(makeVeil(W, Y_TOP-Y_BOT, 24), m);
    mesh.position.set(CX, Y_BOT, v.z);
    mesh.renderOrder=4;
    grp.add(mesh);
    v.mesh=mesh; v.m=m;
  });
  fallObj.mesh.add(grp);

  /* ——— 水舌 ———
     纹理平移有个死穴：整片细纹同时挪，人眼就当它是"静态花纹"，
     只有画面在抖，没有"水在走"。真正让人一眼看懂的，
     是几个**有明确上下边界的纸片在往下滑**。
     纸雕书本来就能抽动纸片，这几片白纸就是水膜。 */
  const tongues=[];
  const tongueTex=makeTongueTex();
  const tongueW=0.176;                       // 跟水纱同宽，不许飞出瀑布
  for(let i=0;i<6;i++){
    const m=new T.MeshBasicMaterial({
      map:tongueTex, transparent:true, depthWrite:false, side:T.DoubleSide,
      premultipliedAlpha:true, vertexColors:true, opacity:1.0, color:0xffffff
    });
    if(QS.has('tonguetest')){ m.color.setHex(0xff00ff); m.map=null; m.needsUpdate=true; }
    const w=nrnd(0.058,0.098), h=nrnd(0.32,0.46);
    const mesh=new T.Mesh(makeVeil(w,h,14), m);
    mesh.position.set(rnd(CX-tongueW*0.42, CX+tongueW*0.42), Y_BOT, 0.020);
    mesh.renderOrder=5;
    grp.add(mesh);
    /* 底端起点：水舌顶端刚好在水口，然后一路滑到水潭上方 */
    tongues.push({mesh, m, h, sp:nrnd(1.10,2.10), ph:i/6, base:nrnd(0.78,0.98),
                  yA: Y_TOP-h, yB: Y_BOT-h*0.45});
  }

  /* ——— 水帘表面的碎水沫 ———
     竖着的水丝往下滚，几乎没有"边缘位移"，眼睛就认不出它在动。
     真正一眼看出水在流的，是这些**有明确位移的小点**。
     但白点落在白水帘上等于没画（上一版最大的坑），
     所以这里 2/3 亮、1/3 冷灰：暗点顺着水往下走，比白点扎眼得多。 */
  const SPRAY_N = 200;
  const sprayPos = new Float32Array(SPRAY_N*3);
  const sprayCol = new Float32Array(SPRAY_N*3);
  const spray = [];
  for(let i=0;i<SPRAY_N;i++){
    const x = rnd(-0.078, 0.090);
    const y = rnd(0.20, 0.80);
    sprayPos[i*3]=x; sprayPos[i*3+1]=y; sprayPos[i*3+2]=0.028;
    const lit = (i%3!==0);
    sprayCol[i*3]  = lit? 1.00 : 0.60;
    sprayCol[i*3+1]= lit? 1.00 : 0.76;
    sprayCol[i*3+2]= lit? 1.00 : 0.86;
    /* 速度差拉大：一样快的一串点像雨刷，快慢混着才像水沫在被水带着走 */
    spray.push({x, y, v: nrnd(0.45, 1.70), ph: Math.random()});
  }
  const sg=new T.BufferGeometry();
  sg.setAttribute('position', new T.BufferAttribute(sprayPos,3));
  sg.setAttribute('color', new T.BufferAttribute(sprayCol,3));
  const sm=new T.PointsMaterial({
    size:0.016, map:TEX_PUFF, transparent:true, depthWrite:false,
    color:0xffffff, opacity:0.95, premultipliedAlpha:true,
    vertexColors:true, sizeAttenuation:true, blending:T.NormalBlending
  });
  const sprayObj=new T.Points(sg, sm);
  sprayObj.renderOrder=6;
  grp.add(sprayObj);

  /* ——— 落点被砸起来的水珠 ———
     往上抛个弧再落回去。这是"砸进水里"最直接的证据。
     上一版只飞到瀑布自身宽度之内（11~31px），全落在白水帘上，
     所以看不见；现在放开到能飞出瀑布、飞进两侧绿山（30~100px），
     白点落在深绿上，才是真的一眼就看见。 */
  const SPL_N=64;
  const splPos=new Float32Array(SPL_N*3);
  const splCol=new Float32Array(SPL_N*3);
  const spl=[];
  for(let i=0;i<SPL_N;i++){
    /* 一半纯白、一半冷灰。落点那一团本来就是白的，
       白珠砸白沫照样看不见；灰珠才有对比，才看得出"有东西在飞"。 */
    const lit=(i%2===0);
    splCol[i*3]  = lit? 1.00 : 0.66;
    splCol[i*3+1]= lit? 1.00 : 0.80;
    splCol[i*3+2]= lit? 1.00 : 0.88;
    spl.push({
      x0: rnd(-0.034, 0.038),
      dir: (Math.random()<0.5?-1:1),
      spread: nrnd(0.020, 0.130),
      hi: nrnd(0.055, 0.200),
      sp: nrnd(0.80, 1.45),
      ph: Math.random()
    });
    splPos[i*3]=0; splPos[i*3+1]=0; splPos[i*3+2]=0.04;
  }
  const splg=new T.BufferGeometry();
  splg.setAttribute('position', new T.BufferAttribute(splPos,3));
  splg.setAttribute('color', new T.BufferAttribute(splCol,3));
  const splm=new T.PointsMaterial({
    size:0.034, map:TEX_PUFF, transparent:true, depthWrite:false,
    color:0xffffff, opacity:0.97, premultipliedAlpha:true,
    vertexColors:true, sizeAttenuation:true
  });
  const splObj=new T.Points(splg, splm);
  splObj.renderOrder=7;
  grp.add(splObj);

  /* ——— 落点的水雾团 ———
     小水珠在白色落点上根本看不见，这是量出来的：加了一倍数量、
     放大一倍直径，变化像素还是只有 5%。原因很简单 —— 白点落在白上。
     换成**大团、会长大、会飞出去**的雾团，尺寸从 10px 涨到 60px，
     而且是整块形状在变，眼睛才真的看见"水在砸"。 */
  const splashes=[];
  for(let i=0;i<9;i++){
    const m=new T.MeshBasicMaterial({
      map:TEX_PUFF, transparent:true, depthWrite:false, premultipliedAlpha:true,
      opacity:0, side:T.DoubleSide, color:0xffffff
    });
    const mesh=new T.Mesh(new T.PlaneGeometry(1,1), m);
    mesh.renderOrder=7;
    grp.add(mesh);
    splashes.push({
      mesh, m, ph:i/9, sp:nrnd(0.55,1.10),
      dir:(Math.random()<0.5?-1:1), x0:rnd(-0.022,0.022),
      hi:nrnd(0.05,0.17), spr:nrnd(0.04,0.13), sz:nrnd(0.055,0.125)
    });
  }

  /* ——— 水面涟漪 ———
     三个同心圆环从落点荡开、散掉、再来。水面只要在"荡"，整页就是活的。 */
  /* 落点的水汽：三团慢慢胀缩的白雾，把落点和水面接起来 */
  /* 落点的水汽：几团慢慢胀缩的雾，把落点和水面接起来。
     颜色压成冷灰而不是纯白 —— 落点那一团本来就是白的，
     白色雾叠白色沫等于没有，压一点灰才看得出有东西在翻滚。 */
  const mist=[];
  for(let i=0;i<6;i++){
    const m=new T.MeshBasicMaterial({
      map:TEX_PUFF, transparent:true, depthWrite:false, premultipliedAlpha:true,
      opacity:0.50, side:T.DoubleSide, color:0x9fbccd
    });
    const sw0=nrnd(0.20,0.30), sh0=nrnd(0.07,0.11);
    const mesh=new T.Mesh(new T.PlaneGeometry(1,1), m);
    mesh.position.set(rnd(-0.10,0.08), nrnd(0.09,0.16), 0.03);
    mesh.scale.set(sw0, sh0, 1);
    mesh.renderOrder=5;
    grp.add(mesh);
    mist.push({mesh, m, sw0, sh0, ph: Math.random()*6.28, sp: nrnd(0.5,0.9), base: nrnd(0.30,0.46)});
  }

  /* ——— 水潭表面 ———
     整本书最静的就是这潭水：一张贴纸，从头到尾一动不动。
     瀑布在上面砸得再急，底下一片冰面，整幅画就"假"了。
     这里补两样：慢慢横移的水面高光 + 从落点荡开的涟漪环。 */
  const tarnObj=layerObjs.find(o=>o.def.key==='tarn');
  let glint=null;
  const ripples=[];
  if(tarnObj){
    const TW=0.84, TH=0.195;
    const gTex=makeGlintTex();
    gTex.repeat.set(2.5,1);
    const gMat=new T.MeshBasicMaterial({
      map:gTex, transparent:true, depthWrite:false, premultipliedAlpha:true,
      vertexColors:true, opacity:0.80, side:T.DoubleSide
    });
    const gMesh=new T.Mesh(makeSoftRect(TW,TH,8,2), gMat);
    gMesh.position.set(0,0,0.004);
    gMesh.renderOrder=5;
    tarnObj.mesh.add(gMesh);
    glint={tex:gTex, m:gMat};

    const rTex=makeRippleTex();
    for(let i=0;i<3;i++){
      const m=new T.MeshBasicMaterial({
        map:rTex, transparent:true, depthWrite:false, premultipliedAlpha:true,
        opacity:0, side:T.DoubleSide
      });
      const mesh=new T.Mesh(new T.PlaneGeometry(0.30,0.11), m);
      /* 落点在水潭本地坐标的偏左上方：瀑布中心 x=0.007，
         水潭层整体 dx=0.06，所以相对偏移 -0.053；贴图里落点白沫在上方 1/4 处。 */
      mesh.position.set(-0.053, 0.047, 0.006);
      mesh.renderOrder=6;
      tarnObj.mesh.add(mesh);
      ripples.push({mesh, m, ph:i/3});
    }
  }
  return {veils, mist, spray, sprayObj, spl, splObj, glint, ripples, tongues, splashes};
})();

function updateFlow(now){
  if(!FLOW) return;
  const t=now*0.001;
  if(QS.has('dbgflow')){
    let d=document.getElementById('dbgflow');
    if(!d){ d=document.createElement('div'); d.id='dbgflow';
      d.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;background:#000;color:#0f0;font:14px monospace;padding:6px';
      document.body.appendChild(d); }
    d.textContent='offsetY='+(FLOW.veils[0].tex.offset.y).toFixed(3)
      +' map='+(FLOW.veils[0].m.map?'yes':'NO')
      +' same='+(FLOW.veils[0].m.map===FLOW.veils[0].tex?'y':'n');
  }
  /* 滚 UV：offset 增大 = 水纹往下走。贴图是周期闭合的，滚多久都不会露缝。 */
  FLOW.veils.forEach(v=>{
    v.tex.offset.y = STILL ? v.rep*0.34 : t*v.sp;
    if(QS.has('offy')) v.tex.offset.y = parseFloat(QS.get('offy'));   // 调试：钉死 UV 偏移
    v.m.opacity = v.opacity * (STILL ? 1 : (0.86 + 0.14*Math.sin(t*0.9 + v.sp)));
    if(QS.has('noveil')) v.m.opacity = 0;    // 调试：关水纱但不动随机序列
  });
  /* 白沫：位置直接由时间算出来（不做累加），
     这样帧率高低、机器快慢都不会改变它的速度。 */
  {
    const pos=FLOW.sprayObj.geometry.attributes.position;
    const TOP=0.80, SPAN=0.62;
    for(let i=0;i<FLOW.spray.length;i++){
      const p=FLOW.spray[i];
      const k = STILL ? p.ph : ((t*p.v + p.ph) % 1);
      pos.setX(i, p.x + (STILL?0:0.0026*Math.sin(t*2.1 + i*1.7)));
      pos.setY(i, TOP - k*SPAN);
    }
    pos.needsUpdate = true;
  }
  /* 被砸起来的水珠：抛物线（sin 弧），落回水面就重来 */
  {
    const pos=FLOW.splObj.geometry.attributes.position;
    const BOT=0.154;
    for(let i=0;i<FLOW.spl.length;i++){
      const p=FLOW.spl[i];
      const k = STILL ? p.ph : ((t*p.sp + p.ph) % 1);
      const arc = Math.sin(Math.PI*k);
      pos.setX(i, p.x0 + p.dir*p.spread*k*1.7);
      pos.setY(i, BOT + p.hi*arc);
      pos.setZ(i, 0.04 + 0.022*k);
    }
    pos.needsUpdate = true;
  }
  FLOW.mist.forEach(m=>{
    /* 幅度从 ±8% 拉到 ±30%：落点的白沫是水一直砸出来的，
       它必须不停地胀、缩、换形状，这一块在整幅画里最抓眼。 */
    const s = STILL ? 1 : 0.92 + 0.34*Math.sin(t*m.sp + m.ph);
    m.mesh.scale.set(m.sw0*s, m.sh0*(2-s), 1);   // 胀得宽一点的时候就矮一点，像雾在散
    m.m.opacity = m.base * (STILL ? 1 : (0.78 + 0.22*Math.sin(t*m.sp*1.4 + m.ph)));
  });
  /* 水面高光横移：offset.x 一直加，贴图左右无缝，滚多久都不会露边 */
  if(FLOW.glint){
    FLOW.glint.tex.offset.x = STILL ? 0.12 : (t*0.185)%1;
    FLOW.glint.m.opacity = STILL ? 0.80 : (0.86 + 0.12*Math.sin(t*0.53));
  }
  /* 落点水雾：从砸落点到外抛出、边飞边涨，飞到一半就淡掉 */
  FLOW.splashes.forEach(p=>{
    if(STILL){ p.m.opacity=0; return; }
    const k=(t*p.sp + p.ph)%1;
    const arc=Math.sin(Math.PI*k);
    /* 往上飞是往白沫里飞，白点落白沫还是看不见。
       真实的瀑布是砸在潭面上往四外铺开，所以这里让它**贴着水面往外走**，
       白色落在浅青的潭面上，对比才出得来。 */
    /* 落点在 fall 层本地 y≈0.15，潭面在世界 y≈0.12 到 -0.07，
       换算到 fall 本地就是 -0.04 往下 —— 所以这里要一路铺到 -0.06，
       否则水花全堆在白沫里，永远看不见。 */
    p.mesh.position.set(p.x0 + p.dir*p.spr*k*1.5, 0.150 - 0.210*k + p.hi*arc*0.35, 0.05);
    const sc=p.sz*(0.30 + 1.30*k);
    p.mesh.scale.set(sc, sc*0.70, 1);
    p.m.opacity = 0.92*(1-k)*Math.min(1, k*6);
  });
  /* 水舌下落：一个循环 = 从水口滑到潭面。出入场都淡掉，不会突然冒出来 */
  FLOW.tongues.forEach(tg=>{
    if(STILL){ tg.m.opacity=0; return; }
    const k=(t*tg.sp*0.55 + tg.ph)%1;
    tg.mesh.position.y = tg.yA + (tg.yB-tg.yA)*k;
    tg.m.opacity = tg.base * Math.min(1,k*5) * Math.min(1,(1-k)*2.6);
  });
  /* 涟漪：从落点往外胀、边胀边淡，胀到水面边缘就重来 */
  FLOW.ripples.forEach(r=>{
    if(STILL){ r.m.opacity=0; return; }
    const k=(t*0.50 + r.ph)%1;
    const s=0.34 + 1.30*k;
    /* 越往外越扁：水面是躺平的，环不可能保持正圆 */
    r.mesh.scale.set(s, s*0.86, 1);
    r.m.opacity = 0.55*(1-k)*(1-k)*Math.min(1, k*7);
  });
}

/* ——— 热点圆点（dotTex 已提到文件级：两首诗共用同一颗扣子） ——— */

const SPOTS={
  sun:{pos:[0.86,1.16,-0.72], tag:'纸雕 · 天光', name:'山上的太阳',
    desc:'太阳照在山上，山间的雾气被烤得发亮，远远看去像浮着一层紫色的烟。诗的第二个字不是「山」，是「光」。'},
  fall:{pos:[-0.26,0.66,-0.13], tag:'纸雕 · 水口', name:'挂在山前的水',
    desc:'注意这个「挂」字。水明明是流动的，怎么会挂住？因为它从上到下没有一处弯，像有人把一匹白布挂在了半空。'},
  pond:{pos:[0.02,0.10,0.22], tag:'纸雕 · 水潭', name:'落水的水潭',
    desc:'白水一路落到山脚，砸进潭里，翻起一片白沫。李白看入了神，觉得那不像人间的瀑布，倒像天上的银河整个儿掉了下来。'},
  pine:{pos:[-0.90,0.86,0.10], tag:'纸雕 · 松', name:'水边的老松',
    desc:'松是斜着长的，向着水面探出去。剪纸里常用这种「歪一点」的线条，让画面有风，不死板。'},
};
const dotSprites=[];
Object.keys(SPOTS).forEach(k=>{
  const s=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true, depthTest:true, depthWrite:false}));
  s.scale.setScalar(0.085);
  s.position.set(...SPOTS[k].pos);
  s.userData.key=k;
  root.add(s);
  dotSprites.push(s);
  SPOTS[k].sprite=s;
});

/* 一首诗的东西全在 root 下面。切诗时只要 root.visible 一关，
   它就不参与渲染；机位、诗句卡、动效各归各的，互不干扰。 */
return {
  id:'lushan',
  root, layers:layerObjs, flow:FLOW,
  spots:dotSprites, spotsMap:SPOTS,
  update:updateFlow,
  /* 留着给"诗很多"的那天用：清贴图与几何体，避免显存一首首堆积。
     现在只有两首，切诗只切 visible（零延迟、来回秒开），不调用它。 */
  dispose(){
    root.traverse(o=>{
      if(o.geometry) o.geometry.dispose();
      if(o.material){
        const ms=Array.isArray(o.material)?o.material:[o.material];
        ms.forEach(m=>{ if(m.map) m.map.dispose(); m.dispose(); });
      }
    });
    book.remove(root);
  }
};
}

    return buildLushan();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;

    return null;
  }

  window.__ZSSR_REGISTER__("lushan", {
    id: "lushan",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
