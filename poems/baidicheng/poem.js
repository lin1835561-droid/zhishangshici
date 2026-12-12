/* 纸上山河 · 独立诗模块：早发白帝城（三年级上 · 李白） */
(function(){
  const ASSETS = {
  "TEX_CITY": "./poems/baidicheng/assets/tex_city.webp",
  "TEX_CLOUD": "./poems/baidicheng/assets/tex_cloud.webp",
  "TEX_APE_CRY": "./poems/baidicheng/assets/tex_ape_cry.webp",
  "TEX_APE": "./poems/baidicheng/assets/tex_ape.webp",
  "TEX_POET": "./poems/baidicheng/assets/tex_poet.webp",
  "TEX_BOAT": "./poems/baidicheng/assets/tex_boat.webp"
};
  const VOICES = {
  "朝辞白帝彩云间": "./poems/baidicheng/voice/v01.mp3",
  "千里江陵一日还": "./poems/baidicheng/voice/v02.mp3",
  "两岸猿声啼不住": "./poems/baidicheng/voice/v03.mp3",
  "轻舟已过万重山": "./poems/baidicheng/voice/v04.mp3",
  "朝辞白帝彩云间云不是飘在天上是一层层堆在城的脚下身后城就在云中间": "./poems/baidicheng/voice/v05.mp3",
  "千里江陵一日还千里是说路很远这么远的路一天就回来了不是路短是船快": "./poems/baidicheng/voice/v06.mp3",
  "两岸猿声啼不住船从两边的山中间穿过去山上的猿一直在叫船走远了叫声还没停": "./poems/baidicheng/voice/v07.mp3",
  "轻舟已过万重山小船轻快飞驰转眼穿过层层叠叠的无数座高山": "./poems/baidicheng/voice/v08.mp3"
};

  const META = Object.assign({
    id:'baidicheng', title:'早发白帝城', author:'李白', seal:'白',
    lines:['朝辞白帝彩云间','千里江陵一日还','两岸猿声啼不住','轻舟已过万重山'],
    /* 这首诗是"坐在船上顺流而下"，所以机位更低平：
       pitch 小 = 视线更接近水面；target 抬高一点 = 把城和云留在框中。 */
    pose:{ pitch:0.33, target:[0,0.50,0.02], lim:[0.82,0.90], dist:[4.9,4.5] },
    /* 清晨：天光是冷的，日光从**右边**（东）打进来，
       所以主光挪到右上——影子往左后拖，跟画里那条晨光带同一个方向。
       全是暖光的话，"朝辞"就变成了"暮宿"。 */
    light:{ key:0xffeedd, keyI:1.60, keyPos:[2.7,4.0,2.2],
            hemiSky:0xc4dde8, hemiGnd:0x4e6058, hemiI:1.14,
            fill:0xa9cfda, fillI:0.74, rim:0xffdcae, rimI:0.46 },
    hasTour:true
  }, {
    grade: "三年级上",
    gradeNum: 3
  });

  const TOUR = [
    {key:'caiyun', act:0, line:0, title:'被云夹住的城', sub:'朝辞白帝彩云间',
     body:'注意「间」字。不是站在云上，是**被云围在中间**——云堆在崖下、堆在城后，城夹在里头。再看那个「辞」：他是一大早「离开」这里，不是来玩的。所以第一句写的不是景，是告别。',
     cam:{tgt:[-0.72,0.92,-0.26], dist:2.28, pitch:0.10, yaw:0.0}},
    {key:'river', act:1, line:1, title:'水在替他赶路', sub:'千里江陵一日还',
     body:'「千里」不是里程，是速度。怎么把速度画出来？靠水：江面的碎光一直在往前跑，风线从两边划过去，船就轻轻颠——这段的水比别处快一倍多。',
     cam:{tgt:[0.04,0.18,-0.02], dist:2.30, pitch:0.30, yaw:0.0}},
    {key:'ape', act:2, line:2, title:'画不出来的声音', sub:'两岸猿声啼不住',
     body:'声音没法画。所以这里画的不是猿叫，是猿「在呼吸」：胸口一鼓一缩。两只猿不同拍，一只叫完另一只接上——「啼不住」就是这么来的。',
     cam:{tgt:[-0.88,0.88,-0.22], dist:2.05, pitch:0.06, yaw:0.0}},
    {key:'ranges', act:3, line:3, title:'山在往后退', sub:'轻舟已过万重山',
     body:'「已过」两个字最轻，也最重。到这个镜头，城没了、猿没了、峡口也没了，只剩一层层山。什么都在退，只有船在往前走。',
     cam:{tgt:[0.02,0.50,-0.58], dist:3.05, pitch:0.14, yaw:0.0}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp, easeOut,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, QS, W_PAGE, D_PAGE,
      IMG_CLIFF, cliffReady, blobPts, dieCut, paperBase, setLightTarget, smoothClosed, vgrad
    } = E;
  const TEX_CITY=ASSETS.TEX_CITY;
  const TEX_CLOUD=ASSETS.TEX_CLOUD;
  const TEX_APE_CRY=ASSETS.TEX_APE_CRY;
  const TEX_APE=ASSETS.TEX_APE;
  const TEX_POET=ASSETS.TEX_POET;
  const TEX_BOAT=ASSETS.TEX_BOAT;

function buildBaidicheng(){
  const root=new T.Group();
  root.name='poem:baidicheng';
  book.add(root);

  /* 纸的纤维噪点：和 paperBase 一个路子，但不清底，叠在渐变上面 */
  function grain(x,W,H,a){
    x.save();
    x.globalAlpha=a===undefined?1:a;
    for(let i=0;i<Math.round(W*H/1400);i++){
      x.strokeStyle=Math.random()<.5?'rgba(255,255,255,.20)':'rgba(120,104,74,.12)';
      x.lineWidth=nrnd(0.5,1.1);
      const px=rnd(0,W), py=rnd(0,H), len=rnd(3,14), ang=rnd(0,6.2832);
      x.beginPath(); x.moveTo(px,py);
      x.lineTo(px+Math.cos(ang)*len, py+Math.sin(ang)*len); x.stroke();
    }
    for(let i=0;i<W*H/2200;i++){
      x.fillStyle=Math.random()<.5?'rgba(255,255,255,.26)':'rgba(110,94,66,.10)';
      x.fillRect(rnd(0,W),rnd(0,H),1,1);
    }
    x.restore();
  }

  /* ---------- 天穹：清晨，上冷下暖 ---------- */
  function drawSkyB(x,W,H){
    /* 上沿必须是一条**弧**，不能是直边。
       纸片是一张竖着的纸，直边会从书上沿"切"出来，一眼穿帮；
       弧形读成"一块剪出来的背板"，就自然了。 */
    x.save();
    x.beginPath();
    x.moveTo(0,H*1.02);
    x.lineTo(0,H*0.13);
    x.quadraticCurveTo(W*0.50,-H*0.075,W,H*0.13);
    x.lineTo(W,H*1.02);
    x.closePath();
    x.clip();

    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'#3f6270');   // 天顶：还没亮的青
    g.addColorStop(0.22,'#6d8f95');
    g.addColorStop(0.44,'#a8bcb6');
    g.addColorStop(0.62,'#dbd3b4');
    g.addColorStop(0.80,'#f3d9a6');   // 地平线：晨光
    g.addColorStop(1.00,'#f0cb92');
    x.fillStyle=g; x.fillRect(0,0,W,H);

    /* 东边的日头：不画圆盘，只画一片被烤亮的空气。
       "朝辞"的"朝"由这片暖光说明，不必画太阳。 */
    const s=x.createRadialGradient(W*0.84,H*0.32,0,W*0.84,H*0.32,H*0.78);
    s.addColorStop(0,'rgba(255,242,205,.62)');
    s.addColorStop(0.42,'rgba(255,229,176,.20)');
    s.addColorStop(1,'rgba(255,224,168,0)');
    x.fillStyle=s; x.fillRect(0,0,W,H);

    // 高层云丝
    for(let i=0;i<22;i++){
      const cy=rnd(H*0.08,H*0.58), cw2=rnd(W*0.08,W*0.30);
      x.strokeStyle='rgba(255,250,238,'+nrnd(0.04,0.13).toFixed(3)+')';
      x.lineWidth=nrnd(1,4);
      x.beginPath(); x.ellipse(rnd(0,W),cy,cw2,nrnd(1,3.2),0,0,6.2832); x.stroke();
    }
    grain(x,W,H,0.75);
    x.restore();

    // 弧形边缘压一道极淡的纸厚暗边
    x.save();
    x.beginPath();
    x.moveTo(0,H*0.13);
    x.quadraticCurveTo(W*0.50,-H*0.075,W,H*0.13);
    x.strokeStyle='rgba(70,52,32,.16)';
    x.lineWidth=Math.max(2,H*0.006); x.stroke();
    x.restore();
  }

  /* ---------- 彩云带：横着的一条霞 ---------- */
  function drawCloudBandB(x,W,H){
    /* soft 层：透明度就是纸的"薄"。
       一条横贯的霞，两端淡出，中间厚。 */
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'rgba(255,236,214,0)');
    g.addColorStop(0.22,'rgba(255,228,204,.30)');
    g.addColorStop(0.48,'rgba(255,214,196,.62)');
    g.addColorStop(0.72,'rgba(255,226,206,.40)');
    g.addColorStop(1.00,'rgba(255,240,224,0)');
    x.fillStyle=g;
    /* 云不是一条直尺，边缘要有起伏：用一串椭圆叠出"棉絮" */
    for(let i=0;i<26;i++){
      const cx=rnd(-W*0.05,W*1.05), cy=H*nrnd(0.35,0.66);
      const rx=nrnd(W*0.05,W*0.16), ry=nrnd(H*0.10,H*0.26);
      x.beginPath(); x.ellipse(cx,cy,rx,ry,0,0,6.2832); x.fill();
    }
    // 两端收掉，别让纸边露出来
    x.globalCompositeOperation='destination-out';
    const e=x.createLinearGradient(0,0,W,0);
    e.addColorStop(0,'rgba(0,0,0,1)');
    e.addColorStop(0.14,'rgba(0,0,0,0)');
    e.addColorStop(0.86,'rgba(0,0,0,0)');
    e.addColorStop(1,'rgba(0,0,0,1)');
    x.fillStyle=e; x.fillRect(0,0,W,H);
    x.globalCompositeOperation='source-over';
  }

  /* ---------- 远山：三重，越远越淡越偏蓝 ---------- */
  function drawFarB(x,W,H){
    /* 一道山脊。用粗的同色描边把折角磨圆——
       纸雕的山是剪出来的，边缘其实是"圆润的折线"，不是尖角。 */
    function ridge(baseY, amp, fill, edgeCol, seed, alpha){
      const N=11;
      x.save();
      x.globalAlpha=alpha===undefined?1:alpha;
      x.beginPath();
      x.moveTo(-W*0.04, H+4);
      const pts=[];
      for(let i=0;i<=N;i++){
        const px=(i/N)*W*1.08 - W*0.04;
        /* 用复合正弦造山峰：高的峰和低的鞍交替，
           纯随机会出现"一排等高的三角"，像锯齿。 */
        const h=0.30+0.56*Math.abs(Math.sin(i*1.63+seed))
                   +0.14*Math.sin(i*0.71+seed*2.3);
        pts.push([px, baseY - amp*H*Math.min(1.15,h)]);
      }
      x.lineTo(pts[0][0],pts[0][1]);
      for(let i=1;i<pts.length;i++){
        const [px,py]=pts[i], [qx,qy]=pts[i-1];
        x.quadraticCurveTo(qx+(px-qx)*0.55, qy+(py-qy)*0.18, px, py);
      }
      x.lineTo(W*1.04, H+4);
      x.closePath();
      x.fillStyle=fill; x.fill();
      x.lineJoin='round'; x.lineCap='round';
      x.lineWidth=Math.max(3, H*0.020);
      x.strokeStyle=edgeCol||fill; x.stroke();
      x.restore();
    }
    /* 三道山脊：越远越淡越偏蓝。
       它们大部分会被两岸崖壁挡住，只在峡口露出来 ——
       这正是"两岸夹峙，望见万重山"的构图。 */
    ridge(H*0.50, 0.50, '#a6bfc4', '#bdd1d4', 1.1, 1);     // 最远，最淡
    ridge(H*0.64, 0.46, '#87a6ac', '#9db9bd', 3.4, 1);
    ridge(H*0.82, 0.38, '#67898c', '#7f9c9d', 6.2, 1);     // 最近的一重
  }

  /* ---------- 峡壁：两岸夹峙（左右用同一张，flip） ----------
     一版失败的记录：原先画成"从底部往左上收的窄条"，结果两块变成
     两根竖立的刀片，中间空荡荡，完全不是峡。
     正确形状 = **一块从画面边缘伸向中间的楔形山体**：
     外侧贴住画面边缘（全高实心），内侧是一条向下斜的坡，
     两块的斜边在中间偏下交汇，只在上方留出峡口。
     ------------------------------------------------ */
  function drawCliffB(x,W,H,vr){
    /* vr：0 = 左岸，1 = 右岸。两片崖壁本来是同一张图 flip 过去的，
       轮廓可以对称，**肌理不能**——一模一样的两块石头会立刻露馅。 */
    vr = vr||0;
    /* 关键：崖顶平台要够宽（0~0.55），城才坐得住；
       内侧斜边在"水面高度"收窄到 0.72 —— 收得太晚，两崖会在底部合拢把江面全挡住。 */
    const P=[
      [0.00,0.075],[0.18,0.050],[0.36,0.055],[0.55,0.090],
      [0.60,0.240],[0.65,0.430],[0.69,0.620],[0.72,0.840],[0.74,1.060]
    ];
    const path=()=>{
      x.beginPath();
      x.moveTo(P[0][0]*W,P[0][1]*H);
      for(let i=1;i<P.length-1;i++){
        const [ax,ay]=P[i], [bx,by]=P[i+1];
        x.quadraticCurveTo(ax*W,ay*H,(ax+bx)/2*W,(ay+by)/2*H);
      }
      x.lineTo(W*1.04,H*1.06);
      x.lineTo(W*1.04,H*1.10);
      x.lineTo(-W*0.04,H*1.10);
      x.lineTo(-W*0.04,P[0][1]*H);
      x.closePath();
    };

    // 白纸边（刀口留白）
    x.save(); x.lineJoin='round'; x.strokeStyle='#fffdf6';
    x.lineWidth=Math.max(3,H*0.008); path(); x.stroke(); x.restore();

    x.save(); path();
    const g=x.createLinearGradient(0,0,W*0.55,H);
    g.addColorStop(0,'#33544c');
    g.addColorStop(0.34,'#3f6a60');
    g.addColorStop(0.68,'#2b4d47');
    g.addColorStop(1,'#1b3531');
    x.fillStyle=g; x.fill();
    x.clip();

    /* ——— 先铺 AI 的石壁肌理，再叠程序的光 ———
       裁在楔形里（clip 已经生效），所以形状一点都不会跑。
       缩放按"cover"：等比放大到盖满整块纸，不拉伸——拉伸会把
       竖着的石层拉成横的，一眼假。 */
    if(cliffReady){
      /* 放大到 1.45 倍再铺：留出水平余量，两崖才能各取一段不同的石头，
         否则一平移就露出没画到的白边。 */
      const sc=Math.max(W/IMG_CLIFF.width, H/IMG_CLIFF.height)*1.45;
      const dw=IMG_CLIFF.width*sc, dh=IMG_CLIFF.height*sc;
      /* 两崖各取纹理的不同区域，再各自上下错开一点。
         否则 flip 之后两块石头的裂缝走向一模一样，一眼就看出是同张图。 */
      const ox=(vr? 0.16:-0.10)*W;
      const oy=(H-dh)*(vr? 0.58:0.10);
      x.save();
      x.globalAlpha=0.80;
      x.drawImage(IMG_CLIFF, (W-dw)*0.5 + ox, oy, dw, dh);
      x.restore();
    }

    // 石纹：竖向的（横纹会读成砖墙）
    /* 80 条、alpha 0.04~0.15 的一版在屏幕上看不见 ——
       峡壁是画面里最大的一块面，太平就变成"两张深绿色的纸"。
       加到 170 条、alpha 0.07~0.28，并在内侧斜坡补一道晨光。 */
    for(let i=0;i<170;i++){
      const px=rnd(0,W), wid=nrnd(W*0.004,W*0.020);
      const a=nrnd(0.07,0.28);
      x.fillStyle=(Math.random()<0.58)
        ? 'rgba(10,28,26,'+a.toFixed(3)+')'
        : 'rgba(160,196,186,'+(a*0.66).toFixed(3)+')';
      const y0=rnd(-H*0.1,H*0.92), y1=y0+rnd(H*0.07,H*0.40);
      x.beginPath();
      x.moveTo(px,y0);
      x.quadraticCurveTo(px+nrnd(-wid*2,wid*2),(y0+y1)/2,px+nrnd(-wid,wid),y1);
      x.lineTo(px+wid*2,y1);
      x.quadraticCurveTo(px+wid*3,(y0+y1)/2,px+wid*2,y0);
      x.closePath(); x.fill();
    }
    /* 内侧坡面受光：坡朝峡谷、晨光从峡口进来，这一面该比外侧亮。
       没有这道光，两片崖就是一块平板。 */
    const sg=x.createLinearGradient(W*0.40,0,W*0.74,0);
    sg.addColorStop(0.00,'rgba(196,226,212,0)');
    sg.addColorStop(0.70,'rgba(196,226,212,.20)');
    sg.addColorStop(1.00,'rgba(196,226,212,.06)');
    x.fillStyle=sg; x.fillRect(0,0,W,H);
    // 崖顶那一线晨光
    const lg=x.createLinearGradient(0,H*0.05,0,H*0.34);
    lg.addColorStop(0,'rgba(255,240,206,.26)');
    lg.addColorStop(1,'rgba(255,240,206,0)');
    x.fillStyle=lg; x.fillRect(0,0,W,H*0.36);
    // 崖脚：压暗，让它"扎"进书里
    const dg=x.createLinearGradient(0,H*0.72,0,H);
    dg.addColorStop(0,'rgba(10,26,24,0)');
    dg.addColorStop(1,'rgba(10,26,24,.42)');
    x.fillStyle=dg; x.fillRect(0,H*0.72,W,H*0.28);
    x.restore();

    x.save(); x.lineJoin='round'; x.lineWidth=Math.max(1.6,H*0.0045);
    x.strokeStyle='rgba(12,32,29,.40)'; path(); x.stroke(); x.restore();

    /* 崖顶草木：沿脊线一溜小树团。
       这一层同时承担"猿声啼不住"的转译 —— 它们会一直摆。 */
    for(let i=0;i<15;i++){
      const t=i/14;
      const bx=(0.01+0.44*t)*W;
      const by=(0.115-0.055*Math.sin(t*3.1))*H + nrnd(-H*0.008,H*0.012);
      if(bx>W*0.5) break;
      const r=nrnd(H*0.016,H*0.034);
      const pts=blobPts(bx,by-r*0.4,r,r*0.82,9,0.34);
      x.save(); smoothClosed(x,pts,1);
      x.fillStyle=i%3===0?'#1d3a33':'#274b41'; x.fill(); x.restore();
    }
    // 更矮的灌木，铺在斜边上
    for(let i=0;i<12;i++){
      const t=i/11;
      const bx=(0.47+0.24*t)*W;
      const by=(0.14+0.80*t)*H;
      const r=nrnd(H*0.010,H*0.024);
      const pts=blobPts(bx,by,r,r*0.8,8,0.36);
      x.save(); smoothClosed(x,pts,1);
      x.fillStyle='#2a4f45'; x.fill(); x.restore();
    }
  }

  /* ---------- 白帝城：崖顶上的城，要小、要敦实 ---------- */
  function drawBaidiB(x,W,H){
    /* 一版失败：两个鲜红的尖顶像两把伞，下面还吊着一块白雾，整座城悬空。
       改法：① 崖基加宽、压到贴图底部，让它"长在崖顶上"；
              ② 屋顶压暗成褐（红顶太跳，像卡通）；
              ③ 城体矮而宽，别做高塔。 */
    const baseY=H*0.66;

    // 崖基：一块上窄下宽的石台，坐稳在层底
    x.save();
    x.beginPath();
    x.moveTo(-W*0.02,H*1.04);
    x.lineTo(W*0.04,baseY+H*0.26);
    x.lineTo(W*0.18,baseY+H*0.06);
    x.lineTo(W*0.82,baseY+H*0.06);
    x.lineTo(W*0.96,baseY+H*0.26);
    x.lineTo(W*1.02,H*1.04);
    x.closePath();
    const rg=x.createLinearGradient(0,baseY,0,H);
    rg.addColorStop(0,'#3d6058');
    rg.addColorStop(1,'#1e3833');
    x.fillStyle=rg; x.fill();
    x.restore();

    // 城墙（矮而宽）
    const wallY=baseY-H*0.02, wallH=H*0.20;
    x.fillStyle='#e3d1b0';
    x.fillRect(W*0.12,wallY,W*0.76,wallH);
    // 墙面明暗：左亮右暗（晨光从右后来，城墙正面略暗）
    const wg=x.createLinearGradient(W*0.12,0,W*0.88,0);
    wg.addColorStop(0,'rgba(255,246,222,.34)');
    wg.addColorStop(1,'rgba(90,70,44,.20)');
    x.fillStyle=wg; x.fillRect(W*0.12,wallY,W*0.76,wallH);
    // 墙脚暗边
    x.fillStyle='rgba(96,74,48,.34)';
    x.fillRect(W*0.12,wallY+wallH-H*0.024,W*0.76,H*0.024);
    // 垛口
    x.fillStyle='#e3d1b0';
    for(let i=0;i<8;i++){
      x.fillRect(W*(0.14+i*0.094),wallY-H*0.034,W*0.046,H*0.040);
    }
    // 城门：一个暗口，别画门钉（太小看不见，只会变成脏点）
    x.fillStyle='rgba(52,38,26,.72)';
    x.beginPath();
    x.moveTo(W*0.455,wallY+wallH);
    x.lineTo(W*0.455,wallY+H*0.10);
    x.quadraticCurveTo(W*0.50,wallY+H*0.03,W*0.545,wallY+H*0.10);
    x.lineTo(W*0.545,wallY+wallH);
    x.closePath(); x.fill();

    /* 城楼：飞檐是这座城唯一的建筑表情。
       屋顶用两条凹曲线（檐角起翘），不用三角形；颜色压成暖褐，不用鲜红。 */
    function tower(cx, w, h){
      const top=wallY-h;
      // 楼身
      x.fillStyle='#d6c2a0';
      x.fillRect(cx-w*0.30,top+h*0.46,w*0.60,h*0.56);
      x.fillStyle='rgba(92,70,44,.18)';
      x.fillRect(cx+w*0.12,top+h*0.46,w*0.18,h*0.56);
      /* 窗：两个小暗口。没有窗，楼身就是一个饼干盒 ——
         放大看之前，整座城就是"两个斗笠 + 三个方盒"。 */
      x.fillStyle='rgba(70,50,32,.55)';
      x.fillRect(cx-w*0.17, top+h*0.60, w*0.10, h*0.13);
      x.fillRect(cx+w*0.07, top+h*0.60, w*0.10, h*0.13);
      // 屋檐：檐口更宽、起翘更高，飞檐才"飞"得起来
      x.beginPath();
      x.moveTo(cx-w*0.84, top+h*0.56);
      x.quadraticCurveTo(cx-w*0.40, top+h*0.34, cx-w*0.10, top+h*0.10);
      x.lineTo(cx+w*0.10, top+h*0.10);
      x.quadraticCurveTo(cx+w*0.40, top+h*0.34, cx+w*0.84, top+h*0.56);
      x.quadraticCurveTo(cx+w*0.40, top+h*0.46, cx, top+h*0.46);
      x.quadraticCurveTo(cx-w*0.40, top+h*0.46, cx-w*0.84, top+h*0.56);
      x.closePath();
      x.fillStyle='#7d5a3c'; x.fill();
      // 屋脊亮边（一道就行，多了像钢盔）
      x.beginPath();
      x.moveTo(cx-w*0.10, top+h*0.11);
      x.lineTo(cx+w*0.10, top+h*0.11);
      x.strokeStyle='rgba(255,232,188,.62)';
      x.lineWidth=Math.max(1.2,h*0.045); x.stroke();
    }
    tower(W*0.33, W*0.26, H*0.30);
    tower(W*0.67, W*0.22, H*0.25);

    /* 旗：小、暗。原来又大又红，远看是"城上插了一面革命旗"，
       把整座城的注意力全吸走了。 */
    x.strokeStyle='#6b5334'; x.lineWidth=Math.max(1.2,H*0.008);
    x.beginPath(); x.moveTo(W*0.505,wallY-H*0.235); x.lineTo(W*0.505,wallY-H*0.02); x.stroke();
    x.beginPath();
    x.moveTo(W*0.505,wallY-H*0.235);
    x.quadraticCurveTo(W*0.568,wallY-H*0.226,W*0.596,wallY-H*0.192);
    x.quadraticCurveTo(W*0.560,wallY-H*0.182,W*0.505,wallY-H*0.168);
    x.closePath();
    x.fillStyle='#8d5644'; x.fill();

    // 白纸刀口边
    x.save(); x.lineJoin='round'; x.strokeStyle='rgba(255,253,246,.90)';
    x.lineWidth=Math.max(4,H*0.014);
    x.beginPath();
    x.moveTo(W*0.04,baseY+H*0.26);
    x.lineTo(W*0.18,baseY+H*0.06);
    x.lineTo(W*0.82,baseY+H*0.06);
    x.lineTo(W*0.96,baseY+H*0.26);
    x.stroke(); x.restore();
  }

  /* ---------- 江面：底色 + 反光带 ---------- */
  function drawRiverB(x,W,H){
    /* 一版失败：整片矩形 fillRect，上沿是一条笔直的边，
       远看像一块立在中间的板。江水的上沿必须有起伏（远岸的岸线）。 */
    const top=[]; const N=9;
    for(let i=0;i<=N;i++){
      const px=(i/N)*W;
      const py=H*(0.055 + 0.045*Math.abs(Math.sin(i*1.7+0.9)));
      top.push([px,py]);
    }
    x.save();
    x.beginPath();
    x.moveTo(-W*0.02,top[0][1]);
    for(let i=1;i<=N;i++){
      const [px,py]=top[i], [qx,qy]=top[i-1];
      x.quadraticCurveTo((qx+px)/2,(qy+py)/2-H*0.02,px,py);
    }
    x.lineTo(W*1.02,H*1.04);
    x.lineTo(-W*0.02,H*1.04);
    x.closePath();
    x.clip();
    const g=x.createLinearGradient(0,0,0,H);
    /* 两头浅、中间深：远处接山脚要淡，近处要接**书页上那片江**（#d3e6e0）。
       原来底部给的是 #5b887e，比书页深一大截，
       交界处就切出一条直横线，像一块板插在书页上。 */
    g.addColorStop(0.00,'#a9c7c1');   // 远处（接山脚，浅）
    g.addColorStop(0.30,'#96b8b1');
    g.addColorStop(0.62,'#8db1a9');
    g.addColorStop(1.00,'#c5ded7');   // 近处（接书页，回浅）
    x.fillStyle=g; x.fillRect(0,0,W,H);

    /* 晨光的反光带：从右上斜向左下的一条暖金。
       "朝辞"的光不是天上一团，是落在水上的一条。 */
    x.save();
    x.globalCompositeOperation='lighter';
    const b=x.createLinearGradient(W*0.62,0,W*0.10,H);
    b.addColorStop(0,'rgba(255,228,168,0)');
    b.addColorStop(0.30,'rgba(255,230,176,.34)');
    b.addColorStop(0.52,'rgba(255,238,196,.22)');
    b.addColorStop(1,'rgba(255,228,168,0)');
    x.fillStyle=b; x.fillRect(0,0,W,H);
    x.restore();

    // 静水里的横向细纹（暗的，给叠加的波光留对比）
    for(let i=0;i<110;i++){
      const y0=rnd(0,H), len=rnd(W*0.03,W*0.16), x0=rnd(-len,W);
      x.fillStyle='rgba(28,64,62,'+nrnd(0.05,0.15).toFixed(3)+')';
      x.fillRect(x0,y0,len,nrnd(1,2.6));
    }
    // 岸边更亮的浅色
    const s=x.createLinearGradient(0,H*0.62,0,H);
    s.addColorStop(0,'rgba(220,238,230,0)');
    s.addColorStop(1,'rgba(224,240,232,.34)');
    x.fillStyle=s; x.fillRect(0,H*0.62,W,H*0.38);
    x.restore();

    // 水天线：一道浅色，把"水"和"天/岸"分开
    x.save();
    x.beginPath();
    x.moveTo(-W*0.02,top[0][1]);
    for(let i=1;i<=N;i++){
      const [px,py]=top[i], [qx,qy]=top[i-1];
      x.quadraticCurveTo((qx+px)/2,(qy+py)/2-H*0.02,px,py);
    }
    x.strokeStyle='rgba(226,242,236,.62)';
    x.lineWidth=Math.max(2,H*0.030); x.stroke();
    x.restore();

    /* ——— 底边淡出 ———
       这张纸片是**竖着插进书页**的，它的下沿会在书页平面上切出一条
       笔直的接缝 —— 远看像"贴了一块板"。纸雕书里插进去的纸本来没有硬边，
       是纸没进水里了。所以越靠下越透明：接缝自己就化开了。 */
    x.globalCompositeOperation='destination-out';
    const fadeTop=H*0.58;
    const fg=x.createLinearGradient(0,fadeTop,0,H);
    fg.addColorStop(0.00,'rgba(0,0,0,0)');
    fg.addColorStop(0.55,'rgba(0,0,0,0.66)');
    fg.addColorStop(1.00,'rgba(0,0,0,1)');
    x.fillStyle=fg; x.fillRect(0,fadeTop,W,H-fadeTop);
    x.globalCompositeOperation='source-over';
  }

  /* ---------- 轻舟：要小 ---------- */
  function drawBoatB(x,W,H){
    /* 船在画面里只占很小的比例。"轻舟"的"轻"字，
       一半在船身画得薄，一半在它小。 */
    x.save();
    // 船身：一条弯月，两端起翘
    x.beginPath();
    x.moveTo(W*0.06,H*0.62);
    x.quadraticCurveTo(W*0.50,H*0.86,W*0.94,H*0.58);
    x.quadraticCurveTo(W*0.86,H*0.80,W*0.50,H*0.82);
    x.quadraticCurveTo(W*0.16,H*0.80,W*0.06,H*0.62);
    x.closePath();
    x.fillStyle='#4a3626'; x.fill();
    // 船舷亮边
    x.beginPath();
    x.moveTo(W*0.08,H*0.62);
    x.quadraticCurveTo(W*0.50,H*0.84,W*0.92,H*0.58);
    x.strokeStyle='rgba(226,198,150,.60)';
    x.lineWidth=Math.max(1,H*0.035); x.stroke();

    // 篷：半圆拱
    x.beginPath();
    x.moveTo(W*0.34,H*0.66);
    x.quadraticCurveTo(W*0.50,H*0.24,W*0.66,H*0.64);
    x.closePath();
    x.fillStyle='#3c3a2e'; x.fill();

    // 人影：一个极小的剪影，不画五官
    x.beginPath();
    x.arc(W*0.76,H*0.46,H*0.055,0,6.2832);
    x.fillStyle='#e6dcc4'; x.fill();
    x.beginPath();
    x.moveTo(W*0.765,H*0.50);
    x.quadraticCurveTo(W*0.80,H*0.58,W*0.755,H*0.64);
    x.lineTo(W*0.735,H*0.64);
    x.quadraticCurveTo(W*0.72,H*0.56,W*0.765,H*0.50);
    x.closePath();
    x.fillStyle='#efe6cf'; x.fill();
    x.restore();
  }

  /* ---------- 前景浪：速度感的来源 ---------- */
  function drawWaveB(x,W,H){
    /* 一版失败：画成圆弧连成的"绿色山丘"，看着像草坡。
       浪必须是**尖的、有白沫的**，而且颜色要偏青灰，不能绿。 */
    const N=15;
    const tops=[];
    for(let i=0;i<=N;i++){
      const px=(i/N)*W*1.08-W*0.04;
      // 尖峰：用 |sin| 的幂次，峰更尖、鞍更深
      const h=0.24+0.24*Math.pow(Math.abs(Math.sin(i*1.83+0.7)),0.62);
      tops.push([px, H*h]);
    }

    const crest=()=>{
      x.beginPath();
      x.moveTo(tops[0][0],tops[0][1]);
      for(let i=1;i<=N;i++){
        const [px,py]=tops[i], [qx,qy]=tops[i-1];
        const mx=(qx+px)/2, my=Math.min(qy,py)-H*0.10;   // 控制点在两峰之间抬起
        x.quadraticCurveTo(mx,my,px,py);
      }
    };

    // 水体
    x.save();
    x.beginPath();
    x.moveTo(-W*0.06,H*1.08);
    x.lineTo(-W*0.06,tops[0][1]);
    for(let i=1;i<=N;i++){
      const [px,py]=tops[i], [qx,qy]=tops[i-1];
      x.quadraticCurveTo((qx+px)/2,Math.min(qy,py)-H*0.10,px,py);
    }
    x.lineTo(W*1.08,H*1.08);
    x.closePath();
    const g=x.createLinearGradient(0,H*0.18,0,H*1.05);
    g.addColorStop(0,'#b3cdc8');
    g.addColorStop(0.30,'#8fb2ac');
    g.addColorStop(0.68,'#6d9a92');
    g.addColorStop(1,'#4f7d75');
    x.fillStyle=g; x.fill();
    x.clip();

    // 水里的横向暗纹
    for(let i=0;i<40;i++){
      x.fillStyle='rgba(26,64,62,'+nrnd(0.04,0.12).toFixed(3)+')';
      x.fillRect(rnd(0,W),rnd(H*0.30,H),rnd(W*0.04,W*0.16),nrnd(1,3));
    }
    x.restore();

    // 浪尖白边：这一条是"水在跑"最直观的证据
    x.save();
    crest();
    x.strokeStyle='rgba(255,255,252,.94)';
    x.lineWidth=Math.max(4,H*0.085);
    x.lineJoin='round'; x.lineCap='round';
    x.stroke();
    crest();
    x.strokeStyle='rgba(255,255,255,.55)';
    x.lineWidth=Math.max(2,H*0.030);
    x.stroke();
    x.restore();

    // 泡沫：贴着浪尖下方的一串白色碎块
    x.save();
    for(let i=0;i<26;i++){
      const t=Math.random();
      const idx=Math.floor(t*N);
      const [px,py]=tops[idx];
      const bx=px+nrnd(-W*0.02,W*0.02);
      const by=py+nrnd(H*0.02,H*0.10);
      x.beginPath();
      x.ellipse(bx,by,nrnd(W*0.008,W*0.026),nrnd(H*0.010,H*0.026),0,0,6.2832);
      x.fillStyle='rgba(255,255,255,'+nrnd(0.35,0.85).toFixed(2)+')';
      x.fill();
    }
    x.restore();
  }

  /* ---------- 白帝城下的云：城要"在云间" ---------- */
  function drawBaidiMistB(x,W,H){
    /* soft 层。城楼的下沿被它遮掉一半，城就像浮在云上。
       这不是装饰 —— "彩云间"的"间"字全靠它。 */
    const g=x.createLinearGradient(0,0,0,H);
    /* 透明度一路压下来（0.50→0.28）：这层是"城在云里"的暗示，
       不是一条白棉被。压不住的时候，它会在浅色书页上横成一道亮带。 */
    g.addColorStop(0.00,'rgba(252,246,236,0)');
    g.addColorStop(0.34,'rgba(250,244,232,.10)');
    g.addColorStop(0.62,'rgba(248,242,230,.18)');
    g.addColorStop(1.00,'rgba(246,240,226,.06)');
    x.fillStyle=g;
    for(let i=0;i<24;i++){
      const cx=rnd(-W*0.05,W*1.05), cy=H*nrnd(0.30,0.86);
      x.beginPath();
      x.ellipse(cx,cy,nrnd(W*0.10,W*0.26),nrnd(H*0.12,H*0.30),0,0,6.2832);
      x.fill();
    }
    x.globalCompositeOperation='destination-out';
    const e=x.createLinearGradient(0,0,W,0);
    e.addColorStop(0,'rgba(0,0,0,.9)');
    e.addColorStop(0.12,'rgba(0,0,0,0)');
    e.addColorStop(0.88,'rgba(0,0,0,0)');
    e.addColorStop(1,'rgba(0,0,0,.9)');
    x.fillStyle=e; x.fillRect(0,0,W,H);
    x.globalCompositeOperation='source-over';
  }

  /* =========================================================
     四幕各自要用的纸片
     ---------------------------------------------------------
     一首"纪行型"的诗不是一处景，是一段路。四句四地，
     所以纸片要分成"哪一幕才出现"的几组。
     ========================================================= */

  /* ---------- 幕一：彩云 ----------
     "彩云间"的"间"字是这句的诗眼 —— 城不是站在云上，是夹在云里。
     所以云不能做成雾（雾会糊掉城的轮廓，和 baidiMist 重了），
     要做成**剪出来的纸云**：硬边、留白纸口、晨光染成桃金。
     城压在云上，云从城的腰里穿过去，才叫"间"。 */
  function drawCaiyunB(x,W,H){
    const C=[
      {cx:0.15, cy:0.60, rx:0.17, ry:0.21, n:9},
      {cx:0.36, cy:0.44, rx:0.20, ry:0.23, n:10},
      {cx:0.58, cy:0.66, rx:0.19, ry:0.17, n:9},
      {cx:0.80, cy:0.52, rx:0.15, ry:0.16, n:8}
    ];
    C.forEach(c=>{
      const pts=blobPts(W*c.cx, H*c.cy, W*c.rx, H*c.ry, c.n, 0.15);
      dieCut(x, ()=>smoothClosed(x,pts,0.5), {
        rim:Math.max(3,H*0.055), fill:'#f6d6b6',
        edgeColor:'rgba(148,106,86,.26)'
      });
    });
    /* 统一染色：上暖金、中桃粉、下青紫。
       晨光从山背后透过来，云的上缘最先被照亮 —— 这就是"朝"字。 */
    x.save();
    x.globalCompositeOperation='source-atop';
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'rgba(252,233,206,.90)');
    g.addColorStop(0.42,'rgba(246,215,198,.80)');
    g.addColorStop(0.74,'rgba(231,203,207,.62)');
    g.addColorStop(1.00,'rgba(208,192,212,.46)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    x.restore();
    /* 不能靠"整体降透明度"来让云变虚 ——
       硬边层在 texFrom 里会把 alpha 二值化（>108 全变 255），
       压薄根本留不住。云要虚，只能靠**画小、画散、颜色淡**。 */
  }

  /* ---------- 幕三：猿 ----------
     "两岸猿声啼不住" —— 声音画不出来，只能画**会动的猿**。
     一版失败：白边给了 5% 宽度，猿变成"白描边的黑团贴纸"。
     纸雕的白边是纸的厚度，只有一两毫米；宽了就成了卡通描边。
     二版失败：身体画成圆。猿坐着是**拱背**的，圆身体读成熊。
     所以这里：身体是弓形、头小、一只长臂往上抓藤、一条尾巴卷起来。 */
  function drawApeB(x,W,H,faceR){
    const sgn=faceR?1:-1;
    const cx=W*0.50;
    /* 猿**不描白边**。纸口白边是为浅背景准备的；
       在深绿的崖壁上，一圈白线把剪影变成"白色线条画"（放大看像气球挂绳子）。
       逆光剪影只要一团暗 + 外面一线暖光。 */
    const RIM=0;

    // 长臂（先画，被身体压住一截）
    const arm=(w,col)=>{
      x.save(); x.lineCap='round'; x.strokeStyle=col; x.lineWidth=w;
      x.beginPath();
      x.moveTo(cx+sgn*W*0.02, H*0.52);
      x.quadraticCurveTo(cx+sgn*W*0.26, H*0.40, cx+sgn*W*0.20, H*0.14);
      x.stroke(); x.restore();
    };
    arm(W*0.085+RIM*2,'#fffdf6');
    arm(W*0.085,'#2b3734');

    // 尾巴：从身后卷上来
    const tail=(w,col)=>{
      x.save(); x.lineCap='round'; x.strokeStyle=col; x.lineWidth=w;
      x.beginPath();
      x.moveTo(cx-sgn*W*0.14, H*0.72);
      x.bezierCurveTo(cx-sgn*W*0.42,H*0.80, cx-sgn*W*0.44,H*0.50, cx-sgn*W*0.26,H*0.46);
      x.stroke(); x.restore();
    };
    tail(W*0.055+RIM*2,'#fffdf6');
    tail(W*0.055,'#2b3734');

    // 身体：拱背的弓形，不是圆
    dieCut(x, ()=>{
      x.beginPath();
      x.moveTo(cx-W*0.20, H*0.74);
      x.bezierCurveTo(cx-W*0.26,H*0.48, cx-W*0.06,H*0.40, cx+W*0.04,H*0.44);
      x.bezierCurveTo(cx+W*0.18,H*0.48, cx+W*0.20,H*0.62, cx+W*0.16,H*0.76);
      x.bezierCurveTo(cx+W*0.06,H*0.82, cx-W*0.10,H*0.82, cx-W*0.20,H*0.74);
      x.closePath();
    }, {rim:RIM*1.4, fill:'#2b3734', edgeColor:'rgba(8,16,14,.6)'});

    // 头：小、前伸
    const hx=cx+sgn*W*0.11, hy=H*0.40;
    dieCut(x, ()=>{ x.beginPath(); x.ellipse(hx,hy,W*0.115,H*0.085,0,0,6.2832); },
      {rim:RIM, fill:'#303d39', edgeColor:'rgba(8,16,14,.55)'});
    // 口鼻的小凸起：侧脸才认得出是猿，而不是一团墨
    dieCut(x, ()=>{ x.beginPath(); x.ellipse(hx+sgn*W*0.085,hy+H*0.020,W*0.055,H*0.042,0,0,6.2832); },
      {rim:RIM*0.7, fill:'#2b3734', edgeColor:'rgba(8,16,14,.5)'});

    // 撑地的短臂
    const arm2=(w,col)=>{
      x.save(); x.lineCap='round'; x.strokeStyle=col; x.lineWidth=w;
      x.beginPath();
      x.moveTo(cx+sgn*W*0.10,H*0.52);
      x.quadraticCurveTo(cx+sgn*W*0.16,H*0.66, cx+sgn*W*0.12,H*0.78);
      x.stroke(); x.restore();
    };
    arm2(W*0.062+RIM*1.6,'#fffdf6');
    arm2(W*0.062,'#2b3734');

    /* 天光：只在外侧镀一条极细的暖边。逆光剪影的"逆"全在这一条上。 */
    x.save(); x.globalAlpha=.5; x.strokeStyle='rgba(255,228,186,.9)';
    x.lineWidth=Math.max(1,W*0.010); x.lineCap='round';
    x.beginPath();
    x.ellipse(hx,hy,W*0.115,H*0.085,0, sgn>0? -1.2:1.7, sgn>0? 0.6:3.5);
    x.stroke(); x.restore();
  }

  /* ---------- 幕四：万重山 ----------
     三代失败记录都在这几句里：
     ① 用正弦造峰 → 一排等高圆包，读成"水波纹"，不是山。
        正解：峰谷交替，峰要尖、谷要圆 —— 剪纸山就是这么剪的。
     ② 山的填色画到贴图边缘 → 左右两侧出现两条竖直硬边，
        而且镜头一拉远就露在画面里。正解：山脊线必须画到画布外面，
        填色在看不见的地方结束。
     ③ 每重山都描白边 → 九重白边叠成一道白楼梯。
        正解：远山不描白纸口，只留一线受光的细脊。 */
  function makeRangesB(seed, col, topCol, alpha, nRidge, y0, edge){
    return function(x,W,H){
      for(let r=0;r<nRidge;r++){
        const baseY=H*(y0+r*0.16);
        const amp=H*(0.42-r*0.06);
        /* ——— 峰高序列：一大一小交替 ———
           第二版用 |sin| 造峰，出来是"一排等高的圆包"（读成水波纹）。
           根因不是公式，是**没有一处高差**：所有峰一样高，眼睛就只看到波。
           现在给一张固定的峰高表，每层错开取——同一层里也有大有小。 */
        const H8=[0.98,0.44,0.86,0.50,1.00,0.40,0.78];
        const N=7, pts=[];
        for(let i=0;i<=N;i++){
          const px=-W*0.30 + (i/N)*W*1.60;
          let k;
          if(i%2===0){
            /* 峰高差从 0.55~1.00（只有 27%）拉到 0.34~1.00（66%）。
               27% 的差别眼睛读不出来，一排峰就还是"等高"，还是像折扇的扇骨。 */
            const hh=H8[(((i/2)|0) + Math.floor(seed*2) + r*3) % 7];
            k=0.34+0.66*hh;
          }else{
            k=0.06+0.20*Math.abs(Math.sin(i*2.3+seed+r*1.9));
          }
          pts.push([px, baseY - amp*k]);
        }
        /* ——— 峰要尖、谷要圆 ———
           第三版的错：全程用一条 quadratic、控制点统一压到中点下方，
           峰和谷被同一个手法磨圆，出来是一串馒头。
           正解是把两种转折分开画：
             到峰 → 控制点贴到离终点 80% 处，曲线末端急折，峰就尖了；
             到谷 → 控制点抬到两点中间偏上，谷口拉成圆弧。 */
        const ridge=()=>{
          x.beginPath();
          x.moveTo(pts[0][0],pts[0][1]);
          for(let i=1;i<pts.length;i++){
            const q=pts[i-1], p=pts[i];
            if(i%2===0){
              /* 到峰：控制点几乎压在终点正上方 → 末端切线竖直 → 峰是尖的 */
              x.quadraticCurveTo(p[0]-(p[0]-q[0])*0.12, q[1]+(p[1]-q[1])*0.88, p[0],p[1]);
            }else{
              /* 到谷：控制点**和谷底同高** → 末端切线水平 → 谷口是圆的。
                 上一版把控制点抬到 min(q,p)+0.06H，那是抬到峰顶上方去了，
                 曲线在中途被顶起来，画出来是一整排波浪，根本不是山。 */
              x.quadraticCurveTo((q[0]+p[0])/2, p[1], p[0],p[1]);
            }
          }
        };
        const fill=()=>{
          ridge();
          x.lineTo(W*1.30,H*1.02);
          x.lineTo(-W*0.30,H*1.02);
          x.closePath();
        };
        x.save();
        x.globalAlpha=alpha*(1-0.14*r);
        fill(); x.fillStyle=col; x.fill();
        /* 山脊受光：只有**最近那一重**才描，而且极淡。
           三层都描，九道白边会叠成一道白楼梯。 */
        if(edge){
          x.globalAlpha=alpha*0.13;
          ridge();
          x.lineJoin='round'; x.lineWidth=Math.max(1, H*0.0045);
          x.strokeStyle=topCol; x.stroke();
        }
        x.restore();
      }
    };
  }

  /* ---------- 幕二：风线 ----------
     "千里"不是里程，是速度。速度在纸雕里怎么画？
     最快的信号不是水，是**从两侧划过去的风线**：细、淡、短促、
     越靠边越快。它不需要任何实体，也就不会穿帮。 */
  function drawSpeedB(x,W,H){
    x.clearRect(0,0,W,H);
    x.lineCap='round';
    for(let i=0;i<54;i++){
      const y=rnd(0,H), len=nrnd(W*0.05,W*0.20), th=nrnd(1.2,3.6);
      const a=nrnd(0.10,0.36), x0=rnd(0,W);
      /* 左右各画一遍：这张图要横向循环滚动 */
      [x0, x0-W].forEach(sx=>{
        const g=x.createLinearGradient(sx,0,sx+len,0);
        g.addColorStop(0,'rgba(255,255,255,0)');
        g.addColorStop(0.45,'rgba(255,255,255,'+a.toFixed(3)+')');
        g.addColorStop(1,'rgba(255,255,255,0)');
        x.strokeStyle=g; x.lineWidth=th;
        x.beginPath(); x.moveTo(sx,y); x.lineTo(sx+len,y); x.stroke();
      });
    }
  }

  /* ---------- 江面波光：无缝横向贴图，单独一层滚 ---------- */
  function makeWaterTex(){
    const W=512,H=128;
    const c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let i=0;i<120;i++){
      const y0=rnd(0,H-4), len=rnd(W*0.04,W*0.20);
      /* 高度 2.5~9：原来 1.0~3.4 太细了。
         这张图 128px 高，压在屏幕上 0.30m 的窄江面上（约 75px），
         一个纹素只有 0.4px —— 条纹细到亚像素，等于没画。 */
      const x0=rnd(0,W), hgt=nrnd(2.5,9.0);
      const lit=Math.random()<0.64;
      const col=lit?'255,255,255':'48,92,94';
      const a=nrnd(0.18,0.78);
      /* 位置绕回：画两段（x0 和 x0-W），左右接头天然吻合。
         这是"横向滚动不露缝"的唯一可靠做法。 */
      [x0, x0-W].forEach(sx=>{
        const g=x.createLinearGradient(sx,0,sx+len,0);
        g.addColorStop(0,`rgba(${col},0)`);
        g.addColorStop(0.5,`rgba(${col},${a.toFixed(3)})`);
        g.addColorStop(1,`rgba(${col},0)`);
        x.fillStyle=g; x.fillRect(sx,y0,len,hgt);
      });
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping;
    t.wrapT=T.ClampToEdgeWrapping;
    return t;
  }

  /* ================= 组装 ================= */
  /* 层序就是这首诗的空间：左岸在远、右岸在近，江从中间穿过。
     "岸近岸远"的错落，比"左右对称"更能读出纵深。 */
  const LAYERS=[
    /* skyTint：天空是"软"层吗？不是——它是受光材质，但一张贴图的天光
       不可能被一盏灯从早照到晚。所以每幕再叠一个颜色乘子，
       "朝"和"一日"才在画面上有钟点。 */
    {key:'sky',    z:-0.82, w:2.34, h:1.30, dx: 0.00, dy:-0.05, delay:0.02, draw:drawSkyB},
    /* 万重山：幕四才立起来的三层。平时收在书里（gate=0），
       所以一层也不占画面 —— 这就是"哪一幕才出现的纸片"该有的样子。 */
    /* 三层错开 0.12 的基线高度：最远的峰最高（0.08）、最近的峰最低（0.32）。
       三层原来只差 0.08，山脊叠在一条线上，读成"三明治"，没有纵深。 */
    {key:'rangesFar',  z:-0.78, w:2.06, h:1.00, dx:0.00, dy:0.06, delay:0.10,
     draw:makeRangesB(1.7,'#c8d9db','#e2eced', 0.88, 1, 0.50, 0)},
    {key:'rangesMid',  z:-0.74, w:2.06, h:1.00, dx:0.00, dy:0.02, delay:0.12,
     draw:makeRangesB(4.3,'#a3bcbf','#c4d5d7', 0.93, 1, 0.62, 0)},
    {key:'rangesNear', z:-0.70, w:2.06, h:1.00, dx:0.00, dy:-0.02, delay:0.14,
     draw:makeRangesB(7.1,'#7b9a9d','#9dbabd', 0.97, 1, 0.74, 1)},
    {key:'cloudA', z:-0.66, w:2.00, h:0.26, dx: 0.00, dy: 0.76, delay:0.08, draw:drawCloudBandB, soft:true,
     sway:{ampX:0.0060, sp:0.42, dx:0.150, lift:0.020}},
    {key:'far',    z:-0.54, w:2.20, h:0.86, dx: 0.00, dy: 0.06, delay:0.12, draw:drawFarB},
    /* 彩云：幕一的"彩云间"。z 比城更靠后（-0.30 < -0.28），
       城才会压在云上 —— 城在云前、云从城腰穿过，才叫"间"。 */
    {key:'caiyun', z:-0.37, w:1.30, h:0.39, dx:-0.74, dy: 0.57, delay:0.19, img:TEX_CLOUD,
     sway:{ampX:0.0055, sp:0.55, dx:0.185, lift:0.024}},
    {key:'cliffL', z:-0.32, w:1.50, h:1.14, dx:-0.62, dy:-0.02, delay:0.17, draw:(x,W,H)=>drawCliffB(x,W,H,0.0),
     sway:{ampZ:0.0055, sp:0.46}},
    /* 两只猿分两层：不同相位，才读得出"此起彼伏"。
       同一层画两只只会一起摇，像图片在抖。 */
    /* 猿换成"仰头张口"的那一张。
       原来那张是"坐着发呆"的剪影，画得再准也读不出"啼"字。
       "啼不住"不是"有两只猿"，是**它们在一句接一句地叫**——
       所以两只的摆动频率特意错开（1.22 / 0.86），一快一慢，才像你一句我一句。 */
    {key:'apeL', z:-0.24, w:0.430, h:0.320, dx:-0.88, dy: 0.600, delay:0.26, img:TEX_APE_CRY,
     sway:{ampX:0.0075, sp:1.22, dx:0.030, lift:0.040}},
    {key:'baidi',  z:-0.25, w:1.06, h:0.494, dx:-0.84, dy: 0.555, delay:0.21, img:TEX_CITY},
    {key:'baidiMist', z:-0.26, w:0.76, h:0.10, dx:-0.86, dy: 0.345, delay:0.24, draw:drawBaidiMistB, soft:true,
     sway:{ampX:0.0065, sp:0.62, dx:0.155, lift:0.016}},
    {key:'river',  z:-0.15, w:2.12, h:0.36, dx: 0.00, dy:-0.08, delay:0.28, draw:drawRiverB,
     softTex:true, alphaGrad:true},
    {key:'cliffR', z:-0.06, w:1.46, h:1.10, dx: 0.64, dy:-0.02, delay:0.33, draw:(x,W,H)=>drawCliffB(x,W,H,1.0), flip:true,
     sway:{ampZ:0.0062, sp:0.52}},
    {key:'apeR', z:-0.02, w:0.400, h:0.298, dx: 0.90, dy: 0.555, delay:0.30, img:TEX_APE_CRY, flip:true,
     sway:{ampX:0.0062, sp:0.86, dx:0.026, lift:0.034}},
    /* 船和人拆成两层，才各自能演自己的戏。
       以前两个都画在同一张贴图里，于是"人回头"这件事**根本做不到**——
       人在图上钉死了，只能整艘船一起翻面。
       贴图船头朝左，flip 让它朝右（顺流东下）。 */
    {key:'boat',   z: 0.10, w:0.470, h:0.095, dx:-0.30, dy: 0.000, delay:0.39,
     img:TEX_BOAT, flip:true},
    /* 人贴在船板上方，每帧跟着船走（见 update 里的 follow）。
       船高 0.095，人高 0.104——人比船略高一点，像小舟上站着一位乘客。
       这一层不给 sway：人在船上不会自己晃。 */
    {key:'poet',   z: 0.13, w:0.098, h:0.148, dx:-0.30, dy: 0.082, delay:0.42,
     img:TEX_POET},
    /* 风线：幕二专用。"千里"不是里程，是速度 —— 纸雕里最快的信号
       不是水，是从两侧划过去的细线，它不等同于任何实体，所以不会穿帮。 */
    {key:'speed',  z: 0.60, w:2.30, h:1.10, dx: 0.00, dy: 0.04, delay:0.44, draw:drawSpeedB, soft:true, flow:true}
    /* 这里原本还有一层 wave（书页前缘的浪）。
       两次都不成立：埋进书里时只露 20 个像素、等于没有；
       抬起来就变成一条横贯全宽的白带，把江切成两截。
       根因是**书页本身就是江**，再在中间插一道浪，是同一块水面上放两道水。
       江行的"快"交给书页上的碎光和船，不再靠浪层。
       drawWaveB 留着 —— 将来做"海上/渡口"那几种类型还要用。 */
  ];

  /* ================= 四幕 =================
     纪行型：一首诗不是一处景，是一段路。四句四地，一幕一景。
     每一幕只回答三件事：**哪几张纸立着 / 看哪儿 / 这一段走多快**。
     （spd 是这一段的"速度感"倍率，水的流速、碎光、风线都跟着它走） */
  /* 四幕 = 一整天。
     诗里"朝"和"一日"是钟点，不是形容词。四幕共用一套光，
     孩子就看不出这是"从大清早出发、当天到"的——那"一日还"三个字就落空了。
     所以每一幕各带一份光：光走完一天，比任何文字都直。 */
  const SCENES=[
    { name:'朝辞白帝彩云间',
      say:'朝辞白帝彩云间。云不是飘在天上，是一层层堆在城的脚下、身后，城就在云中间。',
      on:['sky','rangesFar','cloudA','caiyun','far','cliffL','cliffR','baidi','baidiMist','river','boat','poet'],
      /* 朗读第 1 幕：**放行出框**，贴到城跟前。
         原来的 lim 0.84 要求"整本书必须入框"，相机被顶到 5.22 米（实测），
         城只有指甲盖大 —— 台词说"云把城围在中间"，孩子根本看不清围没围。
         现在 lim 放到 1.12（允许书角出框约一成），距离落到 4.10；
         target 同时挪到城上，不然推近的只是画面正中那团空气。 */
      /* 视点抬到城上（y 0.98）：这一句说的是"城被云围在中间"，
         镜头盯着城下的云，城就跑到框外去了。 */
      pose:{ pitch:0.120, target:[-0.66,0.78,-0.24], lim:[1.32,1.38], dist:[2.80,2.74] },
      spd:0.88, dur:7.5,
      /* 刚亮。光低（压到 y=2.3）、偏青、不强，影子拖得长。
         这一刻城里的人还没起，江面上有隔夜的凉气。 */
      light:{ key:0xd6e9e4, keyI:1.02, keyPos:[3.4,2.0,2.2],
              hemiSky:0x9ec6d8, hemiGnd:0x3c4d4c, hemiI:0.92,
              fill:0x92bccc, fillI:0.86, rim:0xffc996, rimI:0.26 },
      /* 船的位姿：刚离岸，还在左边，小。
         人是**回过头去看城的**——"辞"这个字只能由人来演，景替不了。 */
      crew:{ bx:-0.30, by:-0.010, bs:0.84, pflip:true },
      tint:0x9fcbdd, water:0x9ec8d6, mtn:0xc6dbe2 },

    { name:'千里江陵一日还',
      say:'千里江陵一日还。千里是说路很远。这么远的路，一天就回来了——不是路短，是船快。',
      on:['sky','rangesFar','far','cliffL','cliffR','river','boat','poet','speed'],
      pose:{ pitch:0.21, target:[0,0.36,0.02], lim:[0.86,0.92], dist:[5.0,4.6] },
      spd:2.40, dur:7.5,
      /* 日头最高。光最白最亮、角度最高，影子最短。
         "千里"和"一日"放在一句里，说的就是又远又快——中午的太阳最像一个"赶路"的太阳。 */
      light:{ key:0xfffef8, keyI:2.26, keyPos:[1.2,6.0,1.5],
              hemiSky:0xe8f4f6, hemiGnd:0x59695f, hemiI:1.28,
              fill:0xc6e2ea, fillI:0.56, rim:0xffeccd, rimI:0.24 },
      crew:{ bx:-0.04, by:0.014, bs:0.94, pflip:false },
      tint:0xf4fbfd, water:0xdceff4, mtn:0xeef7f9 },

    { name:'两岸猿声啼不住',
      say:'两岸猿声啼不住。船从两边的山中间穿过去，山上的猿一直在叫；船走远了，叫声还没停。',
      on:['sky','rangesFar','far','cliffL','cliffR','apeL','apeR','river','boat','poet'],
      /* 视点原来在江心（x -0.06）—— 猿在左崖顶上，全被推出画框。
         这一句讲的就是两岸的猿，镜头必须往左崖去。 */
      pose:{ pitch:0.30, target:[-0.50,0.80,-0.18], lim:[1.22,1.28], dist:[4.05,3.95] },
      spd:1.28, dur:7.5,
      /* 午后。光开始转暖、偏斜，但还算亮。
         "啼不住"不是"有两只猿"，是**船已经划过去了，叫声还留在耳朵里**——
         所以这一幕船比上一幕更靠右，而猿钉在刚经过的崖上。 */
      light:{ key:0xffedc8, keyI:1.92, keyPos:[0.2,4.2,2.4],
              hemiSky:0xd8dfd2, hemiGnd:0x5b5c4e, hemiI:1.06,
              fill:0xb4cdd2, fillI:0.62, rim:0xffd49a, rimI:0.46 },
      crew:{ bx:0.20, by:0.008, bs:0.94, pflip:false },
      tint:0xfff0d2, water:0xefe6cf, mtn:0xf4e8d2 },

    { name:'轻舟已过万重山',
      say:'轻舟已过万重山。小船轻快飞驰，转眼穿过层层叠叠的无数座高山。',
      on:['sky','rangesFar','rangesMid','rangesNear','far','river','boat','poet'],
      /* 机位反过来了。原来拉到最远（6.2），船缩成一个小点，
         读出来是"船还在万重山里慢慢走"——跟"已过"正好相反。
         "已过"是**过去了**：船在近处、大、"快要出画"，山一层层全在它身后退。 */
      /* 视点挪到远山那一侧（x 0.34、y 0.56）：这一句只剩"万重山"，
         还盯着船就只是"船在走"，不是"山在退"。 */
      pose:{ pitch:0.26, target:[0.34,0.56,-0.18], lim:[1.05,1.10], dist:[4.10,3.95] },
      spd:0.45, dur:8.5,
      /* 黄昏。低、金、逆光。一天走到这里，"一日"才真的还完。 */
      light:{ key:0xffbe72, keyI:1.76, keyPos:[-3.0,1.9,2.4],
              hemiSky:0xb8a488, hemiGnd:0x40382a, hemiI:0.84,
              fill:0x8898a0, fillI:0.54, rim:0xffa24e, rimI:0.92 },
      crew:{ bx:0.30, by:0.105, bs:1.26, pflip:false },
      tint:0xffb877, water:0xe8bf8c, mtn:0xffd3a0 }
  ];

  const layerObjs=[];
  LAYERS.forEach(def=>{
    /* img：这一层用生成图（云、猿），不走程序画；
       其它层照旧用 draw 画。两者都要经过同一套"按层的宽高比定贴图尺寸"。 */
    const t = def.img
      ? texFromImage(def.img, def.w, def.h, false)
      : texFrom(def.draw, def.w, def.h, def.soft || def.softTex);
    /* flow：这张贴图要横向循环滚（风线），左右必须无缝 */
    if(def.flow){ t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping; }
    const mat = def.soft
      ? new T.MeshBasicMaterial({
          map:t, transparent:true, opacity:1, depthWrite:false,
          premultipliedAlpha:true, side:T.DoubleSide, blending:T.NormalBlending
        })
      : new T.MeshStandardMaterial({
          map:t,
          /* ——— 这里必须是 false ———
             纸片是刀刃切出来的，texFrom 已经把 alpha 二值化成 0/255，
             根本不需要半透明混合。一旦声明 transparent:true，three 就把它们
             丢进"透明队列"，而透明队列按**物体中心到相机的距离**排序：
             城在左边（离相机 5.58）、云偏中间（5.56），于是云被排在后面画，
             直接盖在城楼上——明明云的 z 更靠后。
             走不透明队列，遮挡完全交给深度缓冲，跟物体摆在哪无关。
             （alphaGrad 的远江例外：它靠 alpha 渐变淡出，必须留在透明队列。） */
          transparent:!!def.alphaGrad, alphaTest:def.alphaGrad?0.004:0.5,
          roughness:0.93, metalness:0,
          side:T.DoubleSide, color:(def.tint===undefined?0xffffff:def.tint)
        });
    const geo=new T.PlaneGeometry(def.w, def.h, 1, 1);
    geo.translate(0,def.h/2,0);
    const mesh=new T.Mesh(geo,mat);
    /* 投影规则：只有"小件"才投影（船、城）。
       天空、远山、峡壁是**背板**——它们又高又宽，影子会在书页上盖出一大块
       暖灰色的块，看着像凭空多了一片沙滩（真踩过，查了半天以为是底图脏了）。
       纸雕里背板本来就贴着后板，本来就不该有这么大的影子。 */
    const NO_SHADOW={sky:1,cloudA:1,far:1,cliffL:1,cliffR:1,baidiMist:1,river:1,wave:1,
                     caiyun:1,rangesFar:1,rangesMid:1,rangesNear:1,apeL:1,apeR:1};
    mesh.castShadow=!def.soft && !NO_SHADOW[def.key];
    mesh.receiveShadow=!def.soft;
    if(def.soft) mesh.renderOrder=3;
    mesh.userData.key=def.key;
    if(def.flip) mesh.scale.x=-1;
    const holder=new T.Group();
    holder.position.set(def.dx, def.dy===undefined?-0.006:def.dy, def.z);
    holder.add(mesh);
    root.add(holder);
    layerObjs.push({def, holder, mesh, mat, tex:t});
  });

  const byKey=k=>layerObjs.find(o=>o.def.key===k);

  /* =========================================================
     热点：四个，各自只在自己那一幕露头
     ---------------------------------------------------------
     庐山的热点是一张"图鉴"，随时都能点，因为那是**一处景**。
     这首诗不是：第三幕的猿，在第四幕里根本不在画面内。
     一个停在空中、点开讲的还是别处东西的扣子，比没有更糟。
     所以每个热点带一个幕号，不在那一幕就收起来。
     ========================================================= */
  const SPOTS_B={
    caiyun:{pos:[-0.30,1.00,-0.30], act:0, tag:'纸雕 · 云', name:'彩云间',
      desc:'「间」不是在云上，是被云夹在中间。你看城的腰——云从那道横缝里穿过去了。'},
    baidi:{pos:[-1.06,1.12,-0.24], act:0, tag:'纸雕 · 崖顶', name:'白帝城',
      desc:'城很小，小得像崖顶上扣了一顶帽子。李白不是来看它的——他是从这里「走」的，所以第一句的动词是「辞」。'},
    ape:{pos:[-0.90,1.08,-0.20], act:2, tag:'纸雕 · 两岸', name:'会喘气的猿',
      desc:'声音是画不出来的。所以这里画的不是猿叫，是猿「在呼吸」——你盯着它胸口，它一鼓一缩。'},
    ranges:{pos:[0.78,0.92,-0.62], act:3, tag:'纸雕 · 远山', name:'万重山',
      desc:'「已过」两个字最轻，也最重。城没了、猿没了、峡口也没了，只剩一层层山往后倒。'}
  };
  const spotsB=[];
  Object.keys(SPOTS_B).forEach(k=>{
    const s=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true, depthTest:true, depthWrite:false}));
    s.scale.setScalar(0.085);
    s.position.set(...SPOTS_B[k].pos);
    s.userData.key=k;
    s.visible=false;
    root.add(s);
    spotsB.push(s);
    SPOTS_B[k].sprite=s;
  });

  /* ——— 江面波光：叠在江面上的一层 ———
     **不能用 makeWaterTex 的长横条**：那种条纹只有纵向才有锐边，
     横向滚动是沿条纹自身方向滑，颜色几乎不变（实测只有 0.06，等于没动）。
     换成碎光纹理（短划、方向乱）＋斜向滚动，每一划移动都会被看见。 */
  const waterTex=makeGlintTex();
  waterTex.repeat.set(3.0,0.55);
  const riverObj=byKey('river');
  const waterMat=new T.MeshBasicMaterial({
    map:waterTex, transparent:true, opacity:0.62, depthWrite:false,
    premultipliedAlpha:true, side:T.DoubleSide, color:0xffffff
  });
  const waterMesh=new T.Mesh(new T.PlaneGeometry(2.02,0.30), waterMat);
  waterMesh.position.set(0,0.01,0.010);
  waterMesh.renderOrder=4;
  riverObj.mesh.add(waterMesh);

  /* ——— 第二层逆流水纹：和主波光反向、更淡更碎 ———
     一层横移看着像整块贴图在平移；两层反向交错，才是"碎光在水上跳"。 */
  const waterTex2=makeGlintTex();
  waterTex2.repeat.set(4.2,0.80);
  const waterMat2=new T.MeshBasicMaterial({
    map:waterTex2, transparent:true, opacity:0.30, depthWrite:false,
    premultipliedAlpha:true, side:T.DoubleSide, color:0xffffff
  });
  const waterMesh2=new T.Mesh(new T.PlaneGeometry(2.02,0.30), waterMat2);
  waterMesh2.position.set(0,0.011,0.012);
  waterMesh2.renderOrder=5;
  riverObj.mesh.add(waterMesh2);

  /* ——— 书页碎光贴图 ———
     makeWaterTex 是给"远处一道窄江面"用的长横条；
     直接铺满整块书页就变成条纹布（太规整、方向全一样）。
     近处水面的高光是**碎的**：短划、微微斜、疏密不匀。 */
  function makeGlintTex(){
    const W=512,H=512;
    const c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    x.lineCap='round';
    for(let i=0;i<2200;i++){
      const x0=rnd(0,W), y0=rnd(0,H);
      const len=nrnd(6,34), hgt=nrnd(1.2,3.2);
      const ang=nrnd(-0.26,0.26);            // 大体横向，带点歪
      const a=nrnd(0.15,1.0)*(Math.random()<0.5?1:0.55);
      /* 四向环绕：这张图横竖都要滚，四个角都得能接上 */
      [[0,0],[W,0],[0,H],[W,H]].forEach(([ox,oy])=>{
        x.save();
        x.globalAlpha=a;
        x.strokeStyle='#ffffff';
        x.lineWidth=hgt;
        x.translate(x0-ox,y0-oy); x.rotate(ang);
        x.beginPath(); x.moveTo(-len/2,0); x.lineTo(len/2,0); x.stroke();
        x.restore();
      });
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.RepeatWrapping;
    return t;
  }

  /* ——— 书页上的水光：这首诗真正的"江"在书页上 ———
     书页占整幅画 15%，是最大的一块面。它原来是一张画死的水纹贴图 ——
     纸不动是对的，但"千里江陵"的水不能是死的。

     做法：**不滚底图**（滚了连沙岸和鹅卵石一起挪，穿帮），
     而是在书页上覆几层流动的碎光。高光本来就是光，光在纸上滑过，
     不会露出任何"图案在平移"的痕迹。

     为什么是三层：单层滚动只是"位移"，测出来只有 0.15。
     三层各走各的方向和速度，亮点交叠的地方不断有新点生出来、旧点被盖掉 ——
     那才是水面碎光不停在闪的样子，也是唯一能在两帧差分里站得住的做法。

     几何用和 groundMesh 完全相同的顶点位移（gutter/lift/wob），
     只抬高几毫米，所以严丝合缝地跟着中缝下凹，不会浮在缝上。 */
  const sheetGlints=(function(){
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
    /* vx/vy 滚动速度、rx/ry 重复、op 基础透明度、sp 明暗脉动频率、ph 相位 */
    const SOLO=[
      {vx: 0.55, vy: 0.03, rx:5.0, ry:2.4, op:0.40, sp:2.1, ph:0.0},
      {vx:-0.42, vy: 0.07, rx:6.5, ry:3.0, op:0.31, sp:2.7, ph:1.9},
      {vx: 0.28, vy:-0.09, rx:4.0, ry:1.8, op:0.26, sp:1.6, ph:3.4}
    ];
    return SOLO.map((s,i)=>{
      const tex=makeGlintTex();
      tex.repeat.set(s.rx,s.ry);
      const mat=new T.MeshBasicMaterial({
        map:tex, transparent:true, opacity:s.op, depthWrite:false,
        premultipliedAlpha:true, side:T.DoubleSide, color:0xffffff
      });
      const mesh=new T.Mesh(geo, mat);
      mesh.rotation.x=-Math.PI/2;
      mesh.position.y=0.005+i*0.0014;
      mesh.renderOrder=2+i;
      root.add(mesh);
      return Object.assign({mesh, tex, mat}, s);
    });
  })();

  /* ——— 书页上的水纱 ———
     这首诗最大的"江"在**书页**上（占整幅画 15%），不是远处那道窄江面（只占 4%）。
     窄江面滚得再欢，眼睛也只觉得"远处有点动静"；要让整条江在流，
     必须把水纹铺到书页上。
     铺法和碎光完全一样：同一套顶点位移，只抬高几毫米，跟着中缝下凹，
     所以它严丝合缝地趴在纸上，不会浮在缝上。 */
  const sheetFlow=(function(){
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
    const tex=makeFlowTexH(0.7);
    /* 竖着铺 1.7 次：纸长 1.82、宽 2.59，横向一格 1.08m 左右，
       纹理周期在屏幕上约 10 厘米，正好是"一片水花"的尺度。 */
    tex.repeat.set(2.6,1.7);
    const mat=new T.MeshBasicMaterial({
      map:tex, transparent:true, opacity:0.38, depthWrite:false,
      /* 这张水纹贴图是**非预乘**的（canvas putImageData 存的是独立 alpha）。
         声明成预乘会让颜色再乘一次 alpha，30% 的透明度直接压成 9%，
         整层就"看不见"——庐山那边靠的是水上本身 alpha 接近 1 才蒙混过去。 */
      premultipliedAlpha:false, side:T.DoubleSide, color:0xffffff
    });
    const mesh=new T.Mesh(geo, mat);
    mesh.rotation.x=-Math.PI/2;
    mesh.position.y=0.0026;
    mesh.renderOrder=1;
    root.add(mesh);
    return {mesh, tex, mat};
  })();

  /* ——— 远岸水汽：贴图底部渐变，见 drawRiverB ——— */

  /* ——— 船头破浪的白沫：跟着船走的一小团 ——— */
  const puffTex=(function(){
    const S=128,c=newCanvas(S,S),x=c.getContext('2d');
    x.clearRect(0,0,S,S);
    const g=x.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
    g.addColorStop(0,'rgba(255,255,255,1)');
    g.addColorStop(0.52,'rgba(255,255,255,.55)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=g; x.beginPath(); x.arc(S/2,S/2,S/2,0,6.2832); x.fill();
    return canvasTex(c);
  })();
  const foamMat=new T.MeshBasicMaterial({
    map:puffTex, transparent:true, opacity:0.85, depthWrite:false,
    premultipliedAlpha:true, side:T.DoubleSide, color:0xffffff
  });
  const foam=new T.Mesh(new T.PlaneGeometry(0.13,0.075), foamMat);
  foam.position.set(0.105,0.028,0.02);
  foam.renderOrder=6;
  byKey('boat').mesh.add(foam);

  /* =========================================================
     江的动效：水纱 / 水沫 / 船尾浪
     ---------------------------------------------------------
     庐山那边量出来一件事：**纸是死的，水必须是活的**。
     这首诗的"活"全在江上，但江底图不能滚（沙岸、卵石会一起挪，穿帮），
     只能另铺一层"自己接得回自己"的水纹纸，再滚它的 UV。
     ========================================================= */

  /* ——— 横向水纹 ———
     庐山的水丝是**竖着落**的，江面的水是**横着走**的。
     造法一样：一排并列的水道、亮暗交替、沿流向整数个明暗循环。
     整数循环 + 首尾同相 = 贴图左右闭合，滚多久都不会露出接缝。 */
  function makeFlowTexH(seedShift){
    const cw=512, ch=160;
    const c=newCanvas(cw,ch), x=c.getContext('2d');
    x.clearRect(0,0,cw,ch);
    const NR=9, rows=[];
    for(let i=0;i<NR;i++){
      const lit=(i%2===0);
      rows.push({
        /* 位置均匀铺开再加抖动：纯随机会全挤到一半，另一半整片空白 */
        y:(i+0.5)/NR*ch + nrnd(-ch/NR*0.24, ch/NR*0.24),
        w: lit? nrnd(11,24) : nrnd(8,18),
        f: 2+Math.floor(Math.random()*3),
        ph: Math.random()*6.2832,
        amp: lit? nrnd(0.72,0.96) : nrnd(0.58,0.86),
        lit
      });
    }
    const wave=5+Math.random()*4;
    const img=x.createImageData(cw,ch), d=img.data;
    for(let xx=0;xx<cw;xx++){
      const u=xx/cw;
      const shift=wave*Math.sin(6.2832*u+seedShift);
      for(let yy=0;yy<ch;yy++){
        let bestL=0, bestD=0;
        const sy=yy+shift;
        for(let k=0;k<NR;k++){
          const R=rows[k];
          let dy=Math.abs(sy-R.y);
          dy=dy-ch*Math.floor(dy/ch);
          if(dy>ch*0.5) dy=ch-dy;
          if(dy>R.w) continue;
          let fw=1-dy/R.w; fw*=fw;
          const pulse=0.28+0.72*(0.5+0.5*Math.sin(6.2832*R.f*u+R.ph));
          const a=R.amp*fw*pulse;
          if(R.lit){ if(a>bestL) bestL=a; } else { if(a>bestD) bestD=a; }
        }
        /* 江底是中间调（#8db1a9 一带），白的提不上去、只有压暗才看得见；
           所以亮丝之外必须有暗丝——水膜之间的缝就是压暗的那一条。 */
        const aL=bestL*0.85, aD=bestD*0.72;
        const den=aL+aD;
        const i4=(yy*cw+xx)*4;
        if(den<0.005){ d[i4]=255; d[i4+1]=255; d[i4+2]=255; d[i4+3]=0; }
        else{
          const w2=aL/den;
          d[i4]  =Math.round(255*w2+112*(1-w2));
          d[i4+1]=Math.round(255*w2+152*(1-w2));
          d[i4+2]=Math.round(255*w2+164*(1-w2));
          d[i4+3]=Math.round(Math.min(1,den)*255);
        }
      }
    }
    x.putImageData(img,0,0);
    if(QS.has('dumpflow')){
      c.style.cssText='position:fixed;left:0;top:0;width:700px;height:220px;z-index:9999;background:#333';
      document.body.appendChild(c);
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping;
    return t;
  }

  /* 一层水纱的几何：四边用顶点透明度淡掉。
     淡出**不能画进贴图**——贴图要滚，淡出跟着滚就成了忽明忽暗。
     淡出必须留在几何上（顶点 alpha），它不参与滚动。 */
  function makeVeilH(w,h){
    const geo=new T.PlaneGeometry(w,h,26,8);
    geo.translate(0,h/2,0);
    const pos=geo.attributes.position;
    const col=new Float32Array(pos.count*4);
    const sm=f=>{ f=f<0?0:(f>1?1:f); return f*f*(3-2*f); };
    for(let i=0;i<pos.count;i++){
      const px=pos.getX(i)/w+0.5;      // 0=左 1=右
      const py=pos.getY(i)/h;          // 0=底 1=顶
      col[i*4]=1; col[i*4+1]=1; col[i*4+2]=1;
      col[i*4+3]=Math.min(sm(px/0.11), sm((1-px)/0.11), sm(py/0.13), sm((1-py)/0.13));
    }
    geo.setAttribute('color', new T.BufferAttribute(col,4));
    return geo;
  }

  const RIV_W=2.02, RIV_H=0.30, RIV_Y=0.018;
  const flowTexA=makeFlowTexH(0), flowTexB=makeFlowTexH(1.9);
  const riverMesh=byKey('river').mesh;
  const flows=[
    {tex:flowTexA, rep:2, sp:0.055, z:0.006, op:0.46, col:0xffffff},
    {tex:flowTexB, rep:3, sp:0.038, z:0.008, op:0.26, col:0xcfe8e2}
  ];
  flows.forEach(v=>{
    v.tex.repeat.set(v.rep,1);
    const m=new T.MeshBasicMaterial({
      map:v.tex, transparent:true, depthWrite:false, side:T.DoubleSide,
      premultipliedAlpha:false, vertexColors:true, opacity:v.op, color:v.col
    });
    if(QS.has('veiltest')){ m.color.setHex(0xff00ff); m.opacity=1; }
    const mesh=new T.Mesh(makeVeilH(RIV_W,RIV_H), m);
    mesh.position.set(0,RIV_Y,v.z);
    mesh.renderOrder=2;
    riverMesh.add(mesh);
    v.mesh=mesh; v.m=m;
  });

  /* ——— 江面漂沫 ———
     竖着滚的水纹几乎没有"边缘位移"，眼睛就当它是静态花纹。
     真让人看出水在走的是**有明确位移的小点**。
     白点落在浅青江面上本来够亮，但还是掺 1/3 冷灰：
     亮暗混着，点的行进才看得清。 */
  const WASH_N=130;
  const washPos=new Float32Array(WASH_N*3);
  const washCol=new Float32Array(WASH_N*3);
  const wash=[];
  for(let i=0;i<WASH_N;i++){
    const x0=nrnd(-RIV_W/2, RIV_W/2);
    const y=nrnd(RIV_Y+0.015, RIV_Y+RIV_H-0.02);
    const lit=(i%3!==0);
    washPos[i*3]=x0; washPos[i*3+1]=y; washPos[i*3+2]=0.020;
    washCol[i*3]  = lit?1.00:0.62;
    washCol[i*3+1]= lit?1.00:0.82;
    washCol[i*3+2]= lit?1.00:0.88;
    /* 速度拉开：一样快的一串点像雨刷，快慢混着才像被水带着走 */
    wash.push({x0, y, v:nrnd(0.035,0.145), ph:Math.random(), sz:nrnd(0.7,1.5)});
  }
  const washGeo=new T.BufferGeometry();
  washGeo.setAttribute('position', new T.BufferAttribute(washPos,3));
  washGeo.setAttribute('color', new T.BufferAttribute(washCol,3));
  const washMat=new T.PointsMaterial({
    size:0.013, map:puffTex, transparent:true, depthWrite:false,
    color:0xffffff, opacity:0.90, premultipliedAlpha:true,
    vertexColors:true, sizeAttenuation:true
  });
  const washObj=new T.Points(washGeo, washMat);
  washObj.renderOrder=6;
  riverMesh.add(washObj);

  /* 漂沫位置直接由时间算出来（不做累加）：
     帧率高低、机器快慢都不该改变它的速度，seek 也才能复现同一帧。 */
  function updateWash(t){
    const pos=washObj.geometry.attributes.position;
    const span=RIV_W;
    for(let i=0;i<wash.length;i++){
      const p=wash[i];
      const px0=p.x0 + t*p.v*spd*3.2;
      const px=((px0+span*0.5)%span+span)%span - span*0.5;
      pos.setX(i, px);
      pos.setY(i, p.y + (STILL?0:0.0024*Math.sin(t*1.6 + i*1.3)));
    }
    pos.needsUpdate=true;
  }

  /* ——— 船尾浪 ———
     船在画里只横移四十几毫米，读不出"在走"。
     尾迹是唯一能说明"船刚刚从这里过去"的东西：
     一条越往后越宽、越淡的 V，贴着水面。 */
  const wakeTex=(function(){
    const W=256,H=128;
    const c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let s=-1;s<=1;s+=2){
      for(let i=0;i<30;i++){
        const k=i/29;
        const px=W*(1-0.92*k);
        const py=H*(0.5+s*0.44*k*(0.35+0.65*k)) + nrnd(-2,2);
        const r=nrnd(3,10)*(1-k*0.35);
        const g=x.createRadialGradient(px,py,0,px,py,r);
        g.addColorStop(0,'rgba(255,255,255,'+(0.52*(1-k*0.72)).toFixed(3)+')');
        g.addColorStop(1,'rgba(255,255,255,0)');
        x.fillStyle=g; x.beginPath(); x.arc(px,py,r,0,6.2832); x.fill();
      }
    }
    return canvasTex(c);
  })();
  const wakeMat=new T.MeshBasicMaterial({
    map:wakeTex, transparent:true, depthWrite:false, premultipliedAlpha:true,
    opacity:0.62, side:T.DoubleSide, color:0xffffff
  });
  const wake=new T.Mesh(new T.PlaneGeometry(0.46,0.22), wakeMat);
  wake.position.set(-0.28,0.055,-0.012);
  wake.renderOrder=3;
  byKey('boat').mesh.add(wake);

  /* ——— 崖顶草木：跟着"峡壁"层轻轻摆（猿声不停的转译） ——— */
  const boatObj=byKey('boat');

  /* =========================================================
     换幕
     ---------------------------------------------------------
     纸雕书的换景语言是「纸片倒伏、再立起」，不是淡出淡入：
     淡出淡入是两个画面在叠，纸雕书里根本没有"两个画面"，
     只有"这一页的纸收回去、那一页的纸支起来"。
     ========================================================= */
  const speedObj=byKey('speed');
  let curScene=-1, sceneTimer=null, spd=1, spdT=1;

  function sceneGates(on){
    layerObjs.forEach(L=>{ L.gate = on.indexOf(L.def.key)>=0 ? 1 : 0; });
  }

  /* 相机跟着幕走。做法：把这一幕的 pose 交给 E.getPoem().pose（之后的 resize
     也用它），让 fitCamera 算出该停在哪，再从当前位置插值过去。 */
  function camToScene(sc, dur){
    if(!E.getPoem() || E.getPoem().id!=='baidicheng') return;
    const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
    fitCamera(sc.pose);
    const to={pos:camera.position.clone(), tgt:baseTarget.clone()};
    if(!dur || STILL) return;
    applyPose(from.pos, from.tgt);       // 退回旧位，交给插值，不闪帧
    E.setCamAnim({from, to, t0:(T_FIX!==null?T_FIX:performance.now()+SEEK), dur:dur});
  }

  function setScene(i, opt){
    opt=opt||{};
    i=((i%SCENES.length)+SCENES.length)%SCENES.length;
    if(opt.fresh) curScene=-1;
    if(i===curScene && !opt.force) return curScene;
    const first=(curScene<0);
    curScene=i;
    const sc=SCENES[i];
    spdT=sc.spd;
    /* 换幕连光一起换。太阳也在这四幕里走了一天——
       只换纸片不换光，四幕就成了"同一时刻的四个地方"。 */
    if(sc.light) setLightTarget(sc.light);
    /* 船的目标位姿。差值交给 update 每帧插，不在这里直接跳。 */
    if(sc.crew){
      crewFrom={bx:crewNow.bx, by:crewNow.by, bs:crewNow.bs};
      crewTO=sc.crew;
      crewT0=(T_FIX!==null?T_FIX:performance.now()+SEEK);
    }
    /* 天空的逐幕色。只有天空要——远山、峡壁的固有色是纸的颜色，
       跟着变会显得整本书在换滤镜。 */
    /* 天空和江面是画面里最大的两块色，它们的颜色定的是"几点钟"。
       只调灯光调不动它们——纸是青灰色的，暖光打上去只变成灰黄，
       四点看起来跟十点一样。所以这两层直接按幕上色。 */
    if(sc.tint){
      const sk=byKey('sky');
      if(sk) sk.mat.color.setHex(sc.tint);
    }
    if(sc.mtn){
      /* 远山也要吃这口光。夕照打在万重山上，山脊是金的、山坳是青的——
         整片灰蓝的山，看着就不像被太阳照到过。 */
      ['rangesFar','rangesMid','rangesNear'].forEach(k=>{
        const m=byKey(k); if(m) m.mat.color.setHex(sc.mtn);
      });
    }
    if(sc.water){
      const rv=byKey('river');
      if(rv) rv.mat.color.setHex(sc.water);
      const sf=byKey('sheetFlow');
      if(sf) sf.mat.color.setHex(sc.water);
    }

    if(first){
      /* 第一次进这首：只定门和机位，**不碰每层的 p** ——
         p 留给引擎的"翻开"动画，不然纸片会在半空中直接立好，书白开了 */
      sceneGates(sc.on);
      camToScene(sc, 0);
    }else if(opt.instant){
      sceneGates(sc.on);
      layerObjs.forEach(L=>{ L.p=L.gate; });
      camToScene(sc, 0);
    }else{
      /* 先收后起：要退的立刻倒伏，要进的等 220ms 再立起。
         反了就成了"一边倒一边起"，像整叠纸在扇风。 */
      const on=sc.on;
      layerObjs.forEach(L=>{ if(on.indexOf(L.def.key)<0) L.gate=0; });
      /* 220ms 太急：旧的还没倒干净，新的就冒头，两叠纸在半空中叠成一团。
         拉到 420ms —— 先看清楚它倒下，再让它立起来。 */
      if(sceneTimer) clearTimeout(sceneTimer);
      sceneTimer=setTimeout(()=>{
        sceneTimer=null;
        layerObjs.forEach(L=>{ if(on.indexOf(L.def.key)>=0) L.gate=1; });
      }, 420);
      /* 镜头比纸片慢半拍。镜头先飞过去，纸片还在立，
         看到的就是"空台子上慢慢长出景"；镜头后到，才是"景立好了、你才看清"。 */
      camToScene(sc, sceneFlyDur(sc));
    }
    if(E.getActive() && E.getActive().onSceneChange) E.getActive().onSceneChange(i);
    return i;
  }

  /* 相位用 t*速度 直接算，**不做积分**。
     积分看起来更"正确"（速度变化时不跳），但它有个致命的副作用：
     画面状态取决于"跑到现在一共推进了多少帧"，而 seek 只挪时钟、不补帧。
     结果就是同一首诗两次截图对不上，动效根本没法量（实测同一幕在 0.1~3.4 之间乱跳）。
     碎光是随机短划，速度切换时跳一下只像"闪了一瞬"，看不出来；
     测不出来的动效，才是真的看不见。 */
  let lastNow=-1;

  /* 船的位姿：每帧往这一幕的目标靠。
     用 lerp 而不是直接赋值 —— 换幕时船是"划过去"的，不是瞬移。
     flip 走 mesh.scale.x（-1 或 1），缩放走 holder.scale，两者相乘不打架。 */
  let crewTO={ bx:-0.30, by:0.00, bs:0.84, pflip:true };
  let crewFrom={ bx:-0.30, by:0.00, bs:0.84 };
  const crewNow={ bx:-0.30, by:0.00, bs:0.84 };
  let crewT0=-1;
  let lastUp=-1;
  /* 船的位移**不能靠每帧累加**。
     累加式的动画只认"跑了多少帧"，而截图和调试靠的是把时钟往前推（seek）——
     时钟推过去了，帧数没跟上，船就还停在半路（实测第四幕跑满 9 秒只走了 40% 的路）。
     换成"换幕时刻 + 已经过去多久"，推时钟就等于推动画。 */
  function updateCrew(now){
    const el = (crewT0<0 || STILL) ? 1 : clamp((now-crewT0)/900, 0, 1);
    const k = easeOut(el);
    crewNow.bx = crewFrom.bx + (crewTO.bx-crewFrom.bx)*k;
    crewNow.by = crewFrom.by + (crewTO.by-crewFrom.by)*k;
    crewNow.bs = crewFrom.bs + (crewTO.bs-crewFrom.bs)*k;
    const b=byKey('boat'), p=byKey('poet');
    if(b){
      b.holder.position.x=crewNow.bx;
      b.holder.scale.setScalar(crewNow.bs);
      /* y 不能直接写 holder.position.y —— 那一行每帧被"立起"动画占着，
         写了就把纸片从书页里撑出来的位移抹掉，船会"浮"起来而不是"立"起来。 */
      b.oy=crewNow.by;
    }
    if(p){
      /* ★ 人必须跟着**船的摇晃**走，不能只跟着 crewNow。
         crewNow 是这一幕船的"目的地"，真正在动的还有三样：
         mesh.position.x（横摆 ±0.09）、mesh.position.y（起伏）、
         mesh.rotation.z（侧倾）。原来只跟 bx —— 船左右晃、人钉在原地，
         最远能分开 0.09（屏幕上约 40px），看起来就是"诗人掉水里了"。
         现在把后甲板的偏移 back 连同船的倾角一起转过去，
         人站在甲板的那一点上，船晃他就晃。 */
      const th=b? b.mesh.rotation.z : 0;
      const bx0=b? b.mesh.position.x : 0;
      const by0=b? b.mesh.position.y : 0;
      const back = crewTO.pflip? 0.062 : -0.048;
      const lx=back*crewNow.bs;
      p.holder.position.x=crewNow.bx+bx0+lx*Math.cos(th);
      p.oy=crewNow.by+by0+lx*Math.sin(th);
      p.holder.scale.setScalar(crewNow.bs);
      p.mesh.scale.x = crewTO.pflip? -1 : 1;
      /* 人跟着甲板轻微侧倾（乘 flip，因为镜像之后旋转方向是反的）。
         不倾的话，船斜着、人笔直，像在船上插了根钉子。 */
      p.mesh.rotation.z = th * (crewTO.pflip? -1 : 1);
    }
  }

  function update(now){
    const t=now*0.001;
    const dtUL2 = lastUp<0 ? 1/60 : Math.min(0.06,(now-lastUp)/1000);
    lastUp=now;
    updateCrew(now);
    if(QS.has('crewdbg')){
      let d=document.getElementById('crewdbg');
      if(!d){ d=document.createElement('div'); d.id='crewdbg';
        d.style.cssText='position:fixed;left:8px;bottom:120px;z-index:99999;font:13px monospace;color:#0f0;background:rgba(0,0,0,.85);padding:4px 8px';
        document.body.appendChild(d); }
      const bb=byKey('boat'), pp=byKey('poet');
      d.textContent='TO bx='+crewTO.bx.toFixed(2)+' bs='+crewTO.bs.toFixed(2)
        +' | NOW bx='+crewNow.bx.toFixed(2)+' bs='+crewNow.bs.toFixed(2)
        +' | boat.x='+(bb?bb.holder.position.x.toFixed(2):'NA')
        +' | poet.x='+(pp?pp.holder.position.x.toFixed(2):'NA');
    }
    const dt = lastNow<0 ? 0 : Math.min(0.06, (now-lastNow)/1000);
    lastNow=now;

    /* 热点只在它自己那一幕露头 */
    Object.keys(SPOTS_B).forEach(k=>{ SPOTS_B[k].sprite.visible=(curScene===SPOTS_B[k].act); });

    if(STILL){
      waterTex.offset.set(0.12,0);
      waterTex2.offset.set(0.30,0);
      sheetGlints.forEach(g=>{ g.tex.offset.set(0.20,0.10); });
      sheetFlow.tex.offset.set(0.15,0.08); sheetFlow.mat.opacity=0.30;
      flows.forEach(v=>{ v.tex.offset.x=0.22; v.m.opacity=v.op; });
      updateWash(0);
      wakeMat.opacity=0.62;
      boatObj.mesh.position.set(0,0,0);
      boatObj.mesh.rotation.z=0;
      foamMat.opacity=0.8;
      if(speedObj){ speedObj.tex.offset.x=0.18; speedObj.mat.opacity=0.0; }
      return;
    }
    /* 速度倍率缓慢靠近目标：幕二是"越走越快"走出来的，不是切出来的 */
    spd += (spdT-spd)*Math.min(1, dt*1.6);

    /* 水在跑：波光横移。近处的水比远山快得多，
       "千里江陵一日还"的速度感就是从这来的。
       两层反向交错 —— 单层平移读起来像"整张贴图在挪"，两层才有碎光跳动。 */
    waterTex.offset.x =((t*0.85*spd)%1+1)%1;   waterTex.offset.y=((t*0.10*spd)%1+1)%1;
    waterTex2.offset.x=((-t*0.55*spd)%1+1)%1;  waterTex2.offset.y=((-t*0.07*spd)%1+1)%1;
    waterMat.opacity =0.58+0.10*Math.sin(t*0.37);
    waterMat2.opacity=0.26+0.08*Math.sin(t*0.61+2.1);

    /* 书页碎光：三层不同向不同速，亮点交叠处不断生灭 ——
       这是整幅画动效的主力（书页占 15%，江面只占 4%）。 */
    sheetGlints.forEach(g=>{
      g.tex.offset.x=((t*g.vx*spd)%1+1)%1;
      g.tex.offset.y=((t*g.vy*spd)%1+1)%1;
      g.mat.opacity=g.op*(0.74+0.42*Math.sin(t*g.sp+g.ph));
    });

    /* 水纱：底下那层连续的水在横着走。
       它负责"整条江在流"，碎光负责"水面在闪"——两件事不能互相替代。 */
    flows.forEach(v=>{
      v.tex.offset.x=((t*v.sp*spd*2.4)%1+1)%1;
      v.m.opacity=v.op*(0.84+0.16*Math.sin(t*0.85 + v.sp*40));
    });
    /* 书页上那层：整幅画的主要动效担当。滚得比远处慢一点 ——
       近处的水在俯视角下看着"走得慢"，这是透视在帮忙。 */
    sheetFlow.tex.offset.x=((t*0.042*spd)%1+1)%1;
    sheetFlow.tex.offset.y=((t*0.006*spd)%1+1)%1;
    sheetFlow.mat.opacity=0.28+0.06*Math.sin(t*0.62);
    /* 漂沫：被水带着走的小点，出左边界从右边界回来 */
    updateWash(t);
    /* 船尾浪：一胀一缩，像水刚被船推开又合拢 */
    wakeMat.opacity=0.50+0.16*Math.sin(t*1.25);
    wake.scale.set(1+0.06*Math.sin(t*0.9), 1+0.10*Math.sin(t*1.1+0.8), 1);

    /* 风线：幕二的"千里"。越靠边越快，中间细而淡 —— 只有眼睛余光看得见，
       但这正是速度感的来处。 */
    if(speedObj){
      speedObj.tex.offset.x=((t*0.95*spd)%1+1)%1;
      speedObj.mat.opacity=0.34+0.16*Math.sin(t*1.7);
    }

    /* 轻舟：正弦横移 + 起伏。颠得有多凶由 spd 定 ——
       平水时轻轻晃，冲进峡里就颠得厉害。 */
    const bx=0.09*Math.sin(t*0.55);
    boatObj.mesh.position.x=bx;
    boatObj.mesh.position.y=0.011*Math.min(2.0,spd)*Math.sin(t*2.20);
    boatObj.mesh.rotation.z=0.028*Math.min(1.9,spd)*Math.sin(t*1.90+1.1);

    // 船头白沫：走一步冒一下
    foamMat.opacity=0.52+0.34*Math.sin(t*3.4);
    foam.scale.set(1+0.22*Math.sin(t*2.6), 1+0.30*Math.sin(t*3.1+1.4), 1);

    /* "啼"：猿的胸口一鼓一缩 —— 叫的时候就是这个样子。
       声音画不出来，就把它画成呼吸；这比让整只猿晃来晃去更像"在叫"。 */
    const aL=byKey('apeL'), aR=byKey('apeR');
    if(aL) aL.mesh.scale.y=1+0.085*Math.sin(t*2.55);
    if(aR) aR.mesh.scale.y=1+0.085*Math.sin(t*2.20+1.7);

    /* 穿峡：两岸极轻微地一进一退。位移只有 1.5cm，
       但它让"峡"像一个真的缝，而不是两块贴纸。 */
    const rush=(spd-1);
    if(rush>0.05){
      const k=Math.min(0.020, 0.014*rush);
      byKey('cliffL').holder.position.x=-0.62+k*Math.sin(t*0.85);
      byKey('cliffR').holder.position.x= 0.64-k*Math.sin(t*0.85+0.6);
    }
  }

  return {id:'baidicheng', root, layers:layerObjs, spots:spotsB, spotsMap:SPOTS_B, update,
          scenes:SCENES, setScene, sceneIndex:()=>curScene};
}

    return buildBaidicheng();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd, paperBase, vgrad } = E;
function drawGroundB(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  paperBase(x,W,H,'#f6efdc','rgba(196,176,138,1)');

  const water=(xx)=>{
    xx.beginPath();
    xx.moveTo(-W*0.02,H*0.30);
    xx.bezierCurveTo(W*0.24,H*0.25, W*0.44,H*0.33, W*0.62,H*0.30);
    xx.bezierCurveTo(W*0.80,H*0.27, W*0.92,H*0.32, W*1.02,H*0.27);
    xx.lineTo(W*1.02,H*0.96);
    xx.bezierCurveTo(W*0.74,H*0.99, W*0.30,H*0.92, -W*0.02,H*0.97);
    xx.closePath();
  };

  x.save();
  water(x);
  x.fillStyle=vgrad(x,H*0.26,H*0.97,'#d3e6e0','#9cc3ba');
  x.fill();
  x.clip();
  // 水的横向细纹（俯视的水面就是一道道横线）
  for(let i=0;i<40;i++){
    const py=H*nrnd(0.28,0.96), px=W*nrnd(-0.02,0.92), len=W*nrnd(0.03,0.12);
    x.strokeStyle='rgba(255,255,255,'+nrnd(0.10,0.34).toFixed(2)+')';
    x.lineWidth=nrnd(1,2.6);
    x.beginPath(); x.moveTo(px,py);
    x.quadraticCurveTo(px+len*0.5,py-nrnd(1,4), px+len,py); x.stroke();
  }
  for(let i=0;i<40;i++){
    const py=H*nrnd(0.28,0.96), px=W*nrnd(-0.02,0.92), len=W*nrnd(0.02,0.09);
    x.strokeStyle='rgba(96,150,146,'+nrnd(0.06,0.18).toFixed(2)+')';
    x.lineWidth=nrnd(1,2.2);
    x.beginPath(); x.moveTo(px,py);
    x.quadraticCurveTo(px+len*0.5,py+nrnd(1,4), px+len,py); x.stroke();
  }
  x.restore();

  // 岸线：水的上沿压一道浅色湿痕，读成"岸边"
  x.save();
  x.beginPath();
  x.moveTo(-W*0.02,H*0.30);
  x.bezierCurveTo(W*0.24,H*0.25, W*0.44,H*0.33, W*0.62,H*0.30);
  x.bezierCurveTo(W*0.80,H*0.27, W*0.92,H*0.32, W*1.02,H*0.27);
  x.strokeStyle='rgba(232,246,240,.72)';
  x.lineWidth=Math.max(3,H*0.008); x.stroke();
  x.restore();

  /* 左下角一小片卵石滩：给"岸"一点实体，不然书页是空的。
     但必须**淡、扁、小** —— 一版做成了亮白圆点，在浅青江面上像撒了一把石头。
     水漫过石头的读法：颜色只比水略深一点点，压得极扁。 */
  x.save();
  for(let i=0;i<26;i++){
    const px=W*nrnd(-0.01,0.30), py=H*nrnd(0.84,0.99);
    const r=W*nrnd(0.004,0.011);
    x.beginPath(); x.ellipse(px,py,r,r*nrnd(0.36,0.58),nrnd(0,3.1),0,6.2832);
    x.fillStyle=Math.random()<.5?'rgba(150,158,144,.24)':'rgba(122,132,122,.20)';
    x.fill();
  }
  x.restore();

  return c;
}
    return drawGroundB;
  }

  window.__ZSSR_REGISTER__("baidicheng", {
    id: "baidicheng",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
