/* 纸上山河 · 独立诗模块：题西林壁（四年级上 · 苏轼） */
(function(){
  const ASSETS = {
  "TEX_PINE": "./poems/tixilin/assets/tex_pine.png"
};
  const VOICES = {
  "横看成岭侧成峰": "./poems/tixilin/voice/v01.mp3",
  "远近高低各不同": "./poems/tixilin/voice/v02.mp3",
  "不识庐山真面目": "./poems/tixilin/voice/v03.mp3",
  "只缘身在此山中": "./poems/tixilin/voice/v04.mp3",
  "横看成岭横着看过去山连成一条不断的长线这就叫岭": "./poems/tixilin/voice/v05.mp3",
  "侧成峰往旁边走几步再抬头那条长线不见了只剩一根顶天的柱子": "./poems/tixilin/voice/v06.mp3",
  "远近高低各不同远一点近一点站高蹲低每换一个位置山就换一个样": "./poems/tixilin/voice/v07.mp3",
  "不识庐山真面目雾一浓光只剩一条边你说不出它到底长什么样": "./poems/tixilin/voice/v08.mp3",
  "只缘身在此山中认不出它是因为你人就在这座山里头": "./poems/tixilin/voice/v09.mp3",
  "横看成岭": "./poems/tixilin/voice/v10.mp3",
  "侧成峰": "./poems/tixilin/voice/v11.mp3"
};

  const META = Object.assign({
    id:'tixilin', title:'题西林壁', author:'苏轼', seal:'苏',
    lines:['横看成岭侧成峰','远近高低各不同','不识庐山真面目','只缘身在此山中'],
    /* 一景型：诗人没走远，他站在山脚换着方向看。所以机位是主角，
       pose 给的是**幕一**（正面平视看岭），后面三幕由 SCENES 逐幕改。 */
    pose:{ pitch:0.14, yaw:0, target:[0,0.42,0.02], lim:[0.86,0.92], dist:[4.8,4.4] },
    /* 雾天散射光：这诗的光不能是太阳，太阳一来就有了方向，
       有了方向就看清了 —— 而这首诗讲的正是不看清。 */
    light:{ key:0xfff6e0, keyI:1.74, keyPos:[-3.4,3.2,2.6],
            hemiSky:0xd6e0d6, hemiGnd:0x67725f, hemiI:1.04,
            fill:0xbccfca, fillI:0.52, rim:0xf0e0c0, rimI:0.30 },
    hasTour:true
  }, {
    grade: "四年级上",
    gradeNum: 4
  });

  const TOUR = [
    {key:'ridge', act:0, line:0, title:'横着看，是一条线', sub:'横看成岭侧成峰',
     body:'先什么都不用想，就这么平平地看过去。山脊连成一条起伏不断的线，从左铺到右——这个形状，就叫「岭」。它横躺在那儿，你怎么看它都是长的一条。',
     cam:{tgt:[0.00,0.52,-0.42], dist:2.95, pitch:0.09, yaw:0.0}},
    {key:'peak', act:1, line:0, title:'挪几步，它站起来了', sub:'侧成峰',
     body:'现在你往旁边走几步，再抬起头。还是那座山，可那一条横着的脊不见了，剩一根顶天的柱子——这叫「峰」。山一步都没动，是你站的地方换了。',
     cam:{tgt:[0.00,0.74,-0.32], dist:2.70, pitch:0.02, yaw:0.26}},
    {key:'peak', act:2, line:1, title:'再换三个位置', sub:'远近高低各不同',
     body:'远一点、近一点、站高一点、蹲低一点——每换一个位置，山的形状就变一次。所以「各不同」不是山的毛病，是只要你还在换位置，就永远看不全它。',
     cam:{tgt:[0.00,0.50,-0.34], dist:3.30, pitch:0.52, yaw:0.10}},
    {key:'peak', act:3, line:2, title:'现在连光都不给你了', sub:'不识庐山真面目',
     body:'雾一下子浓了，光也只剩一条斜着打在山的左肩上，剩下全沉进暗里。你能看出它是座山，可你说不出它到底长什么样——形有了，面目没有。这就是「不识」。',
     cam:{tgt:[0.00,0.52,-0.30], dist:2.55, pitch:0.16, yaw:0.34}},
    {key:'poet', act:4, line:3, title:'不是你退出去，是你走进去', sub:'只缘身在此山中',
     body:'这一次不往后退了——镜头往前走，钻进两边岩壁之间。书页没了，桌子没了，四周都是石头，你站在山的里面。山脚下那个人抬起头，他看见的和你看的是同一片天。你之所以认不出庐山的真面目，正因为你就在这座山里。',
     cam:{tgt:[0.02,0.70,-0.60], dist:1.85, pitch:-0.14, yaw:0.02}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, QS, W_PAGE, D_PAGE,
      IMG_CLIFF, cliffReady, IMG_KAOSHAN, kaoshanReady, rgrad, setLightTarget
    } = E;
  const TEX_PINE=ASSETS.TEX_PINE;

function buildTixilin(){
  const root=new T.Group();

  /* ——— 山的两种脸：岭（横）与峰（竖）———
     两组贴图必须由**同一套纸**做出来（同底色、同纹理、同刀口），
     只换轮廓。否则"换个角度看"就变成"换了一座山"，
     孩子会以为走错地方了 —— 这首诗的全部力气都垮在这一条上。
     所以下面的门值参数（col/deep/edge）四片山共用一套，只差明度。 */

  /* AI 只供纹理，轮廓由路径控制。
     ox/oy 每层不同 —— 同一块石头不能贴在四片纸上，
     否则一眼看出是复制粘贴（峡谷那边已经栽过一次）。 */
  function rockFace(x,W,H,ox,oy,a){
    if(!cliffReady) return;
    const sc=Math.max(W/IMG_CLIFF.width, H/IMG_CLIFF.height)*1.55;
    const dw=IMG_CLIFF.width*sc, dh=IMG_CLIFF.height*sc;
    /* 用 soft-light 而不是直接叠：纹理只贡献**明暗起伏**，不带自己的颜色。
       直接叠的话，那块"碎石纹理"会把灰白色的石头直接扣在青绿的山上，
       远看像大理石台面 —— 这是"纸"和"照片"最容易分不清的地方。 */
    x.save();
    x.globalCompositeOperation='soft-light';
    /* 纹理本身的对比太强（它是"碎石特写"），直接叠上去会在山腰
       长出一块块白斑，像长了苔或者落了雪。压对比，只留起伏。 */
    x.filter='contrast(0.52) brightness(1.04)';
    x.globalAlpha=a*0.80;
    x.drawImage(IMG_CLIFF, ox*W-(dw-W)*0.5, oy*H-(dh-H)*0.5, dw, dh);
    x.filter='none';
    x.restore();
  }

  /* 刀口白边：纸被刀刃切开的断面。这是"纸"和"色块"的分水岭。
     雾天里它不能是纯白（纯白会跳出来像描边），用带灰的暖白。 */
  const CUT='#f4eeda';

  /* ——— 岭：横着卧下去的一条脊 ———
     起伏必须很小（≤0.14 层高）。"岭"这个字的意思就是一长条；
     一起伏大就变成峰，第一二幕就分不出来了。 */
  function drawRidge(x,W,H,o){
    const lift=o.lift||0;
    /* 脊线用**画布纵坐标**排，不用"抬升量"。
       两端直接落到 0.96H（纸底）—— 山是从书页上长出来、又落回书页的，
       纸张左右两条竖边就只剩最底下一小截，被坡地和书页压住。
       上一版是"一条水平脊 + 两端 3.5% 的短斜坡"，
       斜坡再长也只是梯形，本质还是一块两腰直切的板。 */
    const SY=[0.960, 0.700, 0.430, 0.235, 0.345, 0.225, 0.310, 0.420, 0.690, 0.960];
    const NP=SY.length-1, pts=[];
    for(let k=0;k<=NP;k++){
      /* 横向间距也**不许等**：等距会把起伏读成"一串珠子"。
         用一点点非线性的分配，让脊的段落有长有短。 */
      const u=k/NP;
      pts.push([W*(-0.010+1.020*(u+0.030*Math.sin(u*11.7))), H*(SY[k]-lift)]);
    }
    const path=()=>{
      x.beginPath();
      x.moveTo(-W*0.02, H*1.06);
      x.lineTo(pts[0][0], pts[0][1]);
      for(let k=1;k<pts.length;k++){
        const q=pts[k-1], p=pts[k];
        /* 控制点抬到两端之上 → 出来是**圆肩**。峰那一支正好相反：
           贴着线段走，出来是折角。 */
        x.quadraticCurveTo((q[0]+p[0])*0.5, Math.min(q[1],p[1])-H*0.050, p[0],p[1]);
      }
      x.lineTo(W*1.02, H*1.06);
      x.closePath();
    };

    x.save(); x.lineJoin='round'; x.lineCap='round';
    x.strokeStyle=CUT; x.lineWidth=Math.max(2.5,H*0.012);
    path(); x.stroke(); x.restore();

    x.save(); path();
    /* 只做**上下**的固有色（顶亮底深）。左右的明暗交给三盏灯 ——
       每一幕的光从不同的方向来，"只有一面被照亮"这件事必须由灯演，
       画死在贴图里就再也换不了边了。
       而"永远有一面在暗里"，正是"不识庐山真面目"的根。 */
    const g=x.createLinearGradient(0,H*0.10,0,H*1.0);
    g.addColorStop(0,o.col);
    g.addColorStop(0.55,o.mid);
    g.addColorStop(1,o.deep);
    x.fillStyle=g; x.fill();
    x.clip();
    rockFace(x,W,H,o.ox,o.oy,0.58);
    /* 竖向沟壑：山的壁是竖着裂的（横纹会读成砖墙） */
    for(let k=0;k<80;k++){
      const px=rnd(W*0.02,W*0.98), wid=nrnd(W*0.0018,W*0.0090);
      const a=nrnd(0.05,0.20);
      x.fillStyle=(Math.random()<0.72)
        ? 'rgba(10,26,24,'+a.toFixed(3)+')'
        : 'rgba(206,224,212,'+(a*0.26).toFixed(3)+')';
      const y0=rnd(H*0.14,H*0.74), y1=y0+nrnd(H*0.08,H*0.26);
      x.beginPath(); x.moveTo(px,y0);
      x.quadraticCurveTo(px+nrnd(-wid*3,wid*3),(y0+y1)/2,px+nrnd(-wid,wid),y1);
      x.lineTo(px+wid*2,y1); x.quadraticCurveTo(px+wid*3,(y0+y1)/2,px+wid*2,y0);
      x.closePath(); x.fill();
    }
    /* 脊线上一道极淡的天光：整条脊亮起来，"横看是一条线"才读得出来 */
    const lg=x.createLinearGradient(0,0,0,H*0.34);
    lg.addColorStop(0,'rgba(255,252,232,.52)');
    lg.addColorStop(1,'rgba(255,253,240,0)');
    x.fillStyle=lg; x.fillRect(0,0,W,H*0.36);
    x.restore();
  }

  /* ——— 峰：竖着顶上去的一根柱 ———
     必须窄，而且峰尖是**折**的。圆包读成馒头，折角才读成石头
     （万重山那一轮翻过车：一排等高圆包 = 折扇）。 */
  function drawPeak(x,W,H,o){
    /* 上一版的峰是一块三角板：峰尖居中偏左、左右两支坡度差不多、
       两侧直接落到画布底。视频录出来就是一根竖着的尖锥，不是山。
       真山有三样东西这块板没有：
         ① **肩** —— 主峰旁边挂着低一级的次脊，横向铺开；
         ② **顶** —— 峰顶不是针尖，是一小段歪的平顶；
         ③ **腰折** —— 半山腰一道横向断层，山才会"沉"下去而不是"刺"上去。
       加完这三样，它才立得住。 */
    const path=()=>{
      x.beginPath();
      x.moveTo(W*0.404, H*0.020);              // 峰顶左端
      x.lineTo(W*0.470, H*0.042);              // 峰顶：一小段歪平顶，不是针尖
      x.lineTo(W*0.505, H*0.128);              // 右棱起手：缓
      x.lineTo(W*0.560, H*0.212);
      x.lineTo(W*0.617, H*0.236);
      x.quadraticCurveTo(W*0.678,H*0.336, W*0.716,H*0.452);   // 右肩：先落到一个平台
      x.lineTo(W*0.786, H*0.470);                             // 右肩平台（横向一段，山才有"臂膀"）
      x.quadraticCurveTo(W*0.842,H*0.600, W*0.884,H*0.732);
      x.quadraticCurveTo(W*0.918,H*0.874, W*0.946,H*1.040);
      x.lineTo(W*0.628, H*1.040);                             // 底边（会被书页压住）
      x.lineTo(W*0.566, H*0.742);                             // 右腰的凹口
      x.quadraticCurveTo(W*0.452,H*0.850, W*0.352,H*0.960);
      x.lineTo(W*0.296, H*1.040);
      x.lineTo(W*0.086, H*1.040);
      x.quadraticCurveTo(W*0.122,H*0.842, W*0.168,H*0.688);   // 左次脊：比右肩高，但低主峰一级
      x.lineTo(W*0.246, H*0.664);
      x.quadraticCurveTo(W*0.276,H*0.512, W*0.302,H*0.372);   // 左棱：陡
      x.lineTo(W*0.330, H*0.336);
      x.lineTo(W*0.352, H*0.206);                             // 左肩台阶
      x.lineTo(W*0.372, H*0.192);
      x.lineTo(W*0.404, H*0.020);              // 回到峰顶
      x.closePath();
    };
    x.save(); x.lineJoin='round'; x.strokeStyle=CUT;
    x.lineWidth=Math.max(2,H*0.0065); path(); x.stroke(); x.restore();

    x.save(); path();
    const g=x.createLinearGradient(0,H*0.02,0,H*1.0);
    g.addColorStop(0,o.col);
    g.addColorStop(0.50,o.mid);
    g.addColorStop(1,o.deep);
    x.fillStyle=g; x.fill();
    x.clip();
    rockFace(x,W,H,o.ox,o.oy,0.58);
    /* 竖向棱线 */
    for(let i=0;i<130;i++){
      const px=rnd(W*0.02,W*0.98), wid=nrnd(W*0.002,W*0.008);
      const a=nrnd(0.05,0.20);
      x.fillStyle=(Math.random()<0.60)
        ? 'rgba(10,26,24,'+a.toFixed(3)+')'
        : 'rgba(206,224,212,'+(a*0.42).toFixed(3)+')';
      const y0=rnd(H*0.10,H*0.72), y1=y0+nrnd(H*0.10,H*0.34);
      x.beginPath(); x.moveTo(px,y0);
      x.quadraticCurveTo(px+nrnd(-wid*3,wid*3),(y0+y1)/2,px+nrnd(-wid,wid),y1);
      x.lineTo(px+wid*2,y1); x.quadraticCurveTo(px+wid*3,(y0+y1)/2,px+wid*2,y0);
      x.closePath(); x.fill();
    }
    /* 受光面 / 背光面：主峰左棱切一刀，左亮右暗。
       没有这一刀，整座峰是一个平色块 —— 那就还是纸板。 */
    x.save();
    x.beginPath();
    x.moveTo(W*0.404,H*0.020);
    x.lineTo(W*0.372,H*0.192); x.lineTo(W*0.352,H*0.206);
    x.lineTo(W*0.330,H*0.336); x.lineTo(W*0.302,H*0.372);
    x.lineTo(W*0.246,H*0.664); x.lineTo(W*0.168,H*0.688);
    x.lineTo(W*0.086,H*1.040); x.lineTo(W*0.470,H*1.040);
    x.lineTo(W*0.500,H*0.240); x.lineTo(W*0.470,H*0.042);
    x.closePath();
    const sg=x.createLinearGradient(0,0,W*0.55,H*0.7);
    sg.addColorStop(0,'rgba(255,252,232,0.16)');
    sg.addColorStop(1,'rgba(255,252,232,0.02)');
    x.fillStyle=sg; x.fill();
    x.restore();
    /* 腰折：横向断层，是"峰"和"柱子"的分界 */
    for(let i=0;i<4;i++){
      const yy=H*(0.34+i*0.15);
      x.beginPath();
      x.moveTo(W*0.08, yy+H*0.014);
      x.quadraticCurveTo(W*0.46, yy-H*0.022, W*0.94, yy+H*0.012);
      x.strokeStyle='rgba(12,28,26,'+(0.11+i*0.014).toFixed(3)+')';
      x.lineWidth=Math.max(1.5,H*0.0048); x.stroke();
    }
    const lg=x.createLinearGradient(0,0,0,H*0.22);
    lg.addColorStop(0,'rgba(255,253,240,.28)');
    lg.addColorStop(1,'rgba(255,253,240,0)');
    x.fillStyle=lg; x.fillRect(0,0,W,H*0.24);
    x.restore();
  }

  /* ——— 白衣诗人 ———
     为什么不用 AI 图：这个人在画面里只有 40px 高，AI 出的每一处
     细节都会被压成噪点；而"白衣"要紧的只有三件事 —— 白袍的大块面、
     几道折痕、和一圈能把白从白雾里劈出来的淡墨边。三件全是几何。

     两处配色上的讲究：
     ① 底色不能给纯白。纯白贴在深绿山前会像剪贴画；用**未漂白的宣纸白**
        #f5f1e3，背光侧走青灰 —— 白也是要有颜色的。
     ② 头必须留成深色剪影。白衣人如果连着浅色脸一起画，40px 下就只剩
        一团亮斑，读不出"他在抬头看"；靠那颗深色的头给读者一个锚点。 */
  function drawPoetWhite(x,W,H){
    /* 一张**画布上的尺子**（这一步算错，后面全白画）：
       贴图高 1200~1500px，人在画面上只有约 110px 高，缩放比 ≈ 0.08。
       想在画面上看到 1px 的线，贴图里就得画 12px —— lineWidth ≈ H*0.009。
       第一版按 H*0.0026 画，折痕描边落到画面上只有 0.27px，
       等于一条都没画，整个人读成一枚白蛋。 */
    const px=u=>W*(0.5+u), py=v=>H*v;
    const PAPER='#f7f3e6', FACE='#e0cfb2';
    const INK='#3f4b3a', HAIR='#2b3326';

    /* ——— 袍身 ———
       人为什么读得成"人"：**肩宽、腰收、摆散** 这三个宽度必须拉开。
       肩 ±0.41 / 腰 ±0.29 / 摆 ±0.44。
       第一版三个宽度都写成了 ±0.30，轮廓就成了一个椭圆。 */
    const body=new Path2D();
    body.moveTo(px(-0.072), py(0.226));
    body.lineTo(px(-0.252), py(0.248));                 // 肩线（要平，要直）
    body.lineTo(px(-0.300), py(0.272));                 // 肩头：折角，不是圆弧
    body.quadraticCurveTo(px(-0.336),py(0.372), px(-0.330),py(0.492));
    body.quadraticCurveTo(px(-0.324),py(0.548), px(-0.262),py(0.560)); // 左袖口
    body.lineTo(px(-0.222), py(0.588));                 // 收腰
    body.quadraticCurveTo(px(-0.208),py(0.760), px(-0.286),py(0.902));
    body.lineTo(px(-0.316), py(0.950));
    body.lineTo(px(-0.092), py(0.968));
    body.quadraticCurveTo(px( 0.000),py(0.948), px( 0.090),py(0.964));
    body.lineTo(px( 0.316), py(0.952));
    body.quadraticCurveTo(px( 0.232),py(0.766), px( 0.222),py(0.592));
    body.lineTo(px( 0.262), py(0.564));
    body.quadraticCurveTo(px( 0.328),py(0.552), px( 0.334),py(0.496)); // 右袖口
    body.quadraticCurveTo(px( 0.340),py(0.376), px( 0.300),py(0.272));
    body.lineTo(px( 0.252), py(0.246));
    body.lineTo(px( 0.072), py(0.218));
    body.closePath();

    x.fillStyle=PAPER; x.fill(body);

    x.save(); x.clip(body);
      /* 光从左前方来 → 背光面在右。白也要有明暗，纯色块就是贴纸。 */
      const g=x.createLinearGradient(px(-0.16),0,px(0.48),0);
      g.addColorStop(0,   'rgba(166,180,162,0)');
      g.addColorStop(0.58,'rgba(166,180,162,0.24)');
      g.addColorStop(1,   'rgba(124,140,122,0.88)');
      x.fillStyle=g; x.fillRect(0,0,W,H);

      /* 前襟那条竖带：提供"布折过来"的一块**面**，光靠线条撑不起来。 */
      x.fillStyle='rgba(176,188,170,0.62)';
      x.beginPath();
      x.moveTo(px(-0.018),py(0.214)); x.lineTo(px(0.104),py(0.238));
      x.lineTo(px(0.084),py(0.960)); x.lineTo(px(-0.058),py(0.966));
      x.closePath(); x.fill();

      /* 折痕：越往下越开。H*0.0075 → 画面上约 0.9px，看得见但不抢。 */
      x.lineCap='round';
      [[-0.186,0.320,-0.238,0.918,-0.044],
       [-0.096,0.300,-0.132,0.936,-0.026],
       [ 0.168,0.336, 0.196,0.910, 0.034],
       [ 0.238,0.500, 0.246,0.836, 0.014]].forEach(([ux,uy,vx,vy,bow])=>{
        x.beginPath();
        x.moveTo(px(ux),py(uy));
        x.quadraticCurveTo(px(ux+bow),py((uy+vy)/2), px(vx),py(vy));
        x.strokeStyle='rgba(102,118,100,0.46)';
        x.lineWidth=Math.max(7,H*0.0072); x.stroke();
      });

      /* 袖内缝：从肩窝一直弯到腰。
         没有这条线，袖子跟身体是同一块布 —— 侧面看就是一个筒；
         有了它，才读得出"一个人 + 两只垂下来的宽袖"。 */
      x.lineCap='round';
      [[-1],[1]].forEach(([sd])=>{
        x.beginPath();
        x.moveTo(px(sd*0.148),py(0.306));
        x.quadraticCurveTo(px(sd*0.176),py(0.432), px(sd*0.150),py(0.572));
        x.strokeStyle='rgba(48,60,44,0.38)';
        x.lineWidth=Math.max(7,H*0.0072); x.stroke();
      });

      /* 肩线：全身上下第一道**横**结构。没有它，肩膀只是椭圆的上半段。 */
      x.beginPath();
      x.moveTo(px(-0.250),py(0.272));
      x.quadraticCurveTo(px(0.000),py(0.244), px(0.250),py(0.268));
      x.strokeStyle='rgba(56,68,52,0.40)';
      x.lineWidth=Math.max(6,H*0.0060); x.stroke();

      /* 两片袖口的下缘：让"宽袖"读成两片垂下来的布，而不是两个鼓包。 */
      [[-1,0], [1,0]].forEach(([sd])=>{
        x.beginPath();
        x.moveTo(px(sd*0.318),py(0.482));
        x.quadraticCurveTo(px(sd*0.306),py(0.536), px(sd*0.246),py(0.556));
        x.strokeStyle='rgba(56,68,52,0.34)';
        x.lineWidth=Math.max(6,H*0.0058); x.stroke();
      });

      /* 腰带：第二道横结构，上身与下身的分界。 */
      x.fillStyle='rgba(74,88,68,0.52)';
      x.fillRect(px(-0.336),py(0.572),W*0.672,H*0.019);
      x.fillStyle='rgba(56,68,52,0.30)';
      x.fillRect(px(-0.336),py(0.591),W*0.672,H*0.006);

      /* 纸厚：底边往上压一道暗。没有它，下摆是一片剪影贴纸，不是一张纸。 */
      const gg=x.createLinearGradient(0,py(0.890),0,py(0.972));
      gg.addColorStop(0,'rgba(118,134,116,0)');
      gg.addColorStop(1,'rgba(92,108,90,0.55)');
      x.fillStyle=gg; x.fillRect(0,py(0.890),W,H*0.082);
    x.restore();

    /* ——— 头 ———
       单独一个深色头是必要的：白衣人若连脸也画浅色，40px 下就只剩
       一团亮斑，读不出"他在抬头看"。这颗深色头是读者唯一的锚点。 */
    const cx=px(0.072), cy=py(0.148), r=H*0.072;
    /* 脖子：没有这一段，头读成"贴在肩上的一颗球"。
       仰头的人颈子是露出来的，所以比平时长一点点。 */
    x.beginPath();
    x.moveTo(cx-r*0.56, cy+r*0.55);
    x.lineTo(cx+r*0.50, cy+r*0.60);
    x.lineTo(cx+r*0.62, py(0.246));
    x.lineTo(cx-r*0.70, py(0.250));
    x.closePath();
    x.fillStyle=FACE; x.fill();
    x.strokeStyle=INK; x.lineJoin='round';
    x.lineWidth=Math.max(6,H*0.0058); x.stroke();
    x.beginPath(); x.ellipse(cx,cy,r*0.86,r,0,0,6.2832);
    x.fillStyle=HAIR; x.fill();
    /* 侧脸要露出头巾之外，否则整个人读成"背对着你"。
       头巾是白的、头是深色的，中间这块暖色就是"他正朝右上看着"。 */
    x.beginPath(); x.ellipse(cx+r*0.46,cy-r*0.08,r*0.54,r*0.62,-0.30,0,6.2832);
    x.fillStyle=FACE; x.fill();
    x.beginPath(); x.ellipse(cx+r*0.34,cy+r*0.50,r*0.33,r*0.25,-0.2,0,6.2832);
    x.fillStyle=HAIR; x.fill();                        // 下巴一撮须

    /* ——— 东坡巾 ———
       全身上下唯一有"朝代"的东西。没有它，白衣人只是个光头小沙弥；
       有了这一顶，才读得出"宋代文人"。巾向前倾，因为人正仰头看山。 */
    x.beginPath();
    /* 顶边的斜向决定"抬头还是低头"：
       向右上斜 = 巾向前倒 = 低头；向左上斜 = 巾往后仰 = 抬头。
       上一版写反了，人看上去是在打瞌睡。 */
    x.moveTo(cx-r*0.98, cy-r*0.14);
    x.lineTo(cx-r*0.90, cy-r*1.46);
    x.lineTo(cx+r*0.36, cy-r*1.26);
    x.lineTo(cx+r*0.82, cy-r*0.26);
    x.closePath();
    x.fillStyle=PAPER; x.fill();
    x.strokeStyle=INK; x.lineJoin='round';
    x.lineWidth=Math.max(7,H*0.0072); x.stroke();
    /* 巾上的一道褶：纸雕的方巾不是一块平板，侧面要有一条折。 */
    x.beginPath();
    x.moveTo(cx-r*0.40, cy-r*1.40);
    x.lineTo(cx-r*0.20, cy-r*0.18);
    x.strokeStyle='rgba(96,112,94,0.42)';
    x.lineWidth=Math.max(5,H*0.0055); x.stroke();

    /* 描边：淡墨，不是墨黑 —— 纯黑会压过近处的山。 */
    x.strokeStyle=INK; x.lineJoin='round'; x.lineCap='round';
    x.lineWidth=Math.max(9,H*0.0092);
    x.stroke(body);
    x.beginPath(); x.ellipse(cx,cy,r*0.86,r,0,0,6.2832);
    x.lineWidth=Math.max(7,H*0.0070); x.stroke();
  }

  /* ——— 近处岩壁：第5幕"身在此山中"的围合 ———
     这首诗前三幕都在"看山"，只有最后一句是把人放进山里。
     光靠相机推近做不到围合：推近只会让山变大，四周还是空。
     必须有**贴着镜头的两片暗岩壁**，把画面左右两侧咬住，
     中间只留一条缝 —— 那条缝才是"我在山谷里抬头看"的证据。
     岩壁是逆光的，所以压到很暗（近黑墨绿），只靠纸芯亮边勾出形。 */
  function drawWallSpur(x,W,H,side){
    /* side: -1 从左边伸进来，+1 从右边。右边直接用镜像画，省一套坐标。 */
    const s=side<0?1:-1;
    x.save();
    if(s<0){ x.translate(W,0); x.scale(-1,1); }
    /* 内缘不能是等间距的三角波。间距一均匀，读出来的不是岩石，
       是装饰边框 —— 上一版就被读成了一整圈蕾丝花边。
       真岩壁是"几道长直段 + 几处大裂隙"：折点稀、深浅不一、角度不重复。 */
    /* 左右两壁不能是同一套坐标镜像出来的。
       镜像会让它们变成"两扇对开的门"—— 山不长这样。
       两套折点都写死，只保证底部都落到纸底。 */
    const PA=[[0.286,0.036],[0.246,0.170],[0.372,0.238],[0.330,0.430],
              [0.452,0.474],[0.402,0.688],[0.516,0.726]];
    const PB=[[0.322,0.024],[0.268,0.148],[0.404,0.206],[0.358,0.398],
              [0.486,0.444],[0.436,0.652],[0.548,0.694]];
    const P=(side<0?PA:PB);
    const path=()=>{
      x.beginPath();
      x.moveTo(W*(-0.02), H*0.000);
      x.lineTo(W*P[0][0], H*P[0][1]);
      x.lineTo(W*P[1][0], H*P[1][1]);              // 一道浅凹
      x.lineTo(W*P[2][0], H*P[2][1]);              // 大裂隙：向内突出去
      x.lineTo(W*P[3][0], H*P[3][1]);              // 长直段（这一段是直的，才有重量）
      x.lineTo(W*P[4][0], H*P[4][1]);
      x.lineTo(W*P[5][0], H*P[5][1]);
      x.lineTo(W*P[6][0], H*P[6][1]);
      x.quadraticCurveTo(W*(P[6][0]-0.05),H*0.782, W*(P[6][0]-0.08),H*0.856);
      x.lineTo(W*(P[6][0]+0.008), H*0.916);
      x.lineTo(W*(P[6][0]-0.030), H*1.040);
      x.lineTo(W*(-0.02), H*1.040);
      x.closePath();
    };
    x.save(); x.lineJoin='round'; x.strokeStyle=CUT;
    /* 近景的纸芯边要细。按远景的粗细给，放大到贴脸就成了一圈霓虹灯管。 */
    x.lineWidth=Math.max(1.6,H*0.0034); path(); x.stroke(); x.restore();
    x.save(); path();
    const g=x.createLinearGradient(W*0.55,0,W*0.02,H*0.9);
    g.addColorStop(0,'#26382e');
    g.addColorStop(0.55,'#1a2a21');
    g.addColorStop(1,'#111e18');
    x.fillStyle=g; x.fill();
    x.clip();
    /* 壁面横纹：一层层的岩层，别让它是纯色 */
    /* 横纹别画成百叶窗：条数减半、间距不等、粗细也随机。
       等距等宽的横线一多，岩壁就变成卷帘门。 */
    const YS=[0.06,0.21,0.30,0.47,0.56,0.74,0.88];
    YS.forEach((t,i)=>{
      const yy=H*t;
      x.beginPath();
      x.moveTo(W*(-0.02), yy);
      x.quadraticCurveTo(W*0.30, yy-H*nrnd(0.010,0.030), W*0.64, yy+H*nrnd(0.004,0.016));
      x.strokeStyle='rgba(6,14,11,'+nrnd(0.10,0.20).toFixed(3)+')';
      x.lineWidth=Math.max(1,H*nrnd(0.003,0.008)); x.stroke();
    });
    /* 内缘不要再单独描一道"微光"。
       轮廓那道 CUT 纸芯已经描过内缘了，再叠一条不同粗细的
       就会变成两条平行白线 —— 看着像岩壁镶了一圈亮边。 */
    x.restore();
    x.restore();
  }

  /* ——— 天：雾天的散射光 ———
     背板必须被切成**山的轮廓**，不能是一块矩形板。
     从低机位看，矩形板的四条边会全部露出来，像舞台后面立了个招牌。
     庐山的做法就是这个：背板本身就是一座山，天在山里面。 */
  function drawSkyT(x,W,H){
    /* 这张纸一片顶两片：**上沿是云的边，下沿是远山的脊**，中间是天。
       一块大纸剪出上下两条轮廓，四条边没有任何一条是直线 ——
       直线边只要露出来（哪怕只在画外一毫米），立刻就成一块布。
       上一版就是块布：铺满全屏、没有上沿，灰绿一片像墙。 */
    const TOPC=[[-0.02,0.230],[0.075,0.206],[0.155,0.222],[0.245,0.196],
                [0.330,0.218],[0.420,0.198],[0.505,0.226],[0.595,0.202],
                [0.680,0.220],[0.770,0.200],[0.855,0.224],[0.940,0.204],
                [1.02,0.232]];
    const RIDG=[[-0.02,0.400],[0.055,0.382],[0.125,0.396],[0.200,0.372],
                [0.280,0.390],[0.355,0.376],[0.430,0.398],[0.510,0.366],
                [0.590,0.388],[0.670,0.374],[0.745,0.394],[0.825,0.378],
                [0.900,0.400],[0.965,0.384],[1.02,0.402]];

    /* 上沿：云的边。云是"鼓出来的"，所以控制点往上抬，
       但只抬 0.010H —— 抬多了就成一圈荷叶边。 */
    const topEdge=()=>{
      x.beginPath(); x.moveTo(W*TOPC[0][0], H*TOPC[0][1]);
      for(let k=1;k<TOPC.length;k++){
        const q=TOPC[k-1], p=TOPC[k];
        x.quadraticCurveTo(W*(q[0]+p[0])*0.5, H*Math.min(q[1],p[1])-H*0.012,
                           W*p[0], H*p[1]);
      }
    };
    /* 下沿：远山的脊。起伏只有 0.03H —— 越远越平，
       峰谷交替、间距不等（等距等高就是一排馒头）。 */
    const ridge=()=>{
      x.beginPath(); x.moveTo(W*RIDG[0][0], H*RIDG[0][1]);
      for(let k=1;k<RIDG.length;k++){
        const q=RIDG[k-1], p=RIDG[k];
        x.quadraticCurveTo(W*(q[0]+p[0])*0.5, H*Math.min(q[1],p[1])-H*0.008,
                           W*p[0], H*p[1]);
      }
    };
    const upperShape=()=>{ topEdge(); x.lineTo(W*1.02,H*1.06); x.lineTo(-W*0.02,H*1.06); x.closePath(); };
    const lowerShape=()=>{ ridge(); x.lineTo(W*1.02,H*1.06); x.lineTo(-W*0.02,H*1.06); x.closePath(); };

    /* 1) 天：上冷下暖。天顶被云压着（青灰），靠地平线最暖最亮 ——
       那里雾散开了，透出地面的光。四档全是绿的天，天就没"出去"。 */
    x.save(); upperShape(); x.clip();
    /* 梯度从 canvas 0.10 起，可见的那一段（0.23~0.40）才落进
       "青灰 → 暖白"的整条路上。起点定在 0.19 时，可见段全在渐变后半程，
       天就成了上黄下黄的一层奶皮。 */
    const g=x.createLinearGradient(0,H*0.10,0,H*0.41);
    g.addColorStop(0.00,'#7990a4');
    g.addColorStop(0.34,'#94a9b4');
    g.addColorStop(0.62,'#c3cabf');
    g.addColorStop(0.84,'#e8e0c8');
    g.addColorStop(1.00,'#fbf3d9');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    /* 地平线上的一道薄光：不画太阳（诗里没有时辰），只让天"有一处是亮的"。
       没有这一处，天就是一张平涂的色卡。 */
    x.save();
    /* rgrad 的半径是**像素**，而这纸上 1 单位 ≈ 165px：
       半径写 W*0.34 就是 348px，比画布还高 —— 那不是"一片光"，是重新刷了一遍底色。 */
    x.fillStyle=rgrad(x,W*0.60,H*0.392,W*0.12,'rgba(255,246,212,.34)','rgba(255,246,212,0)');
    x.fillRect(0,0,W,H);
    x.restore();
    /* 云絮：横向拉长的细条。圆团读成"云球"，长条才像被风吹过 */
    for(let k=0;k<26;k++){
      x.fillStyle='rgba(112,138,156,'+nrnd(0.014,0.046).toFixed(3)+')';
      x.beginPath();
      x.ellipse(rnd(0,W),rnd(H*0.19,H*0.40),
                nrnd(W*0.09,W*0.32),nrnd(H*0.005,H*0.020),0,0,6.2832);
      x.fill();
    }
    for(let k=0;k<200;k++){
      x.strokeStyle='rgba(255,255,248,'+nrnd(0.02,0.075).toFixed(3)+')';
      x.lineWidth=nrnd(0.5,1.4);
      const px=rnd(0,W), py=rnd(H*0.19,H*0.41), len=nrnd(W*0.010,W*0.048);
      x.beginPath(); x.moveTo(px,py); x.lineTo(px+len,py+nrnd(-1.2,1.2)); x.stroke();
    }
    x.restore();

    /* 2) 远山：比天冷、比天暗，否则读不成山，读成"天的一道褶"。
       它下缘必须压到底 —— 远山的脚被近山挡住，纸不能在那儿断。 */
    x.save(); lowerShape(); x.clip();
    const m=x.createLinearGradient(0,H*0.38,0,H*0.60);
    m.addColorStop(0.00,'#9fb3bf');
    m.addColorStop(0.50,'#92a7b3');
    m.addColorStop(1.00,'#8398a6');
    x.fillStyle=m; x.fillRect(0,0,W,H);
    /* 山谷里浮一点雾：让远山"没有到底"，才接得住下面那两层雾 */
    for(let k=0;k<22;k++){
      x.fillStyle='rgba(246,244,232,'+nrnd(0.06,0.20).toFixed(3)+')';
      x.beginPath();
      x.ellipse(rnd(0,W),rnd(H*0.385,H*0.47),
                nrnd(W*0.04,W*0.16),nrnd(H*0.005,H*0.018),0,0,6.2832);
      x.fill();
    }
    x.restore();

    /* 3) 两条刀口：纸被剪刀走过的地方。断口是暖白的，
       纯白会跳出来像描边（纸的断面发黄，不发白）。 */
    x.save(); x.lineJoin='round'; x.lineCap='round';
    x.strokeStyle='rgba(246,239,220,.85)';
    x.lineWidth=Math.max(2.4,H*0.0042); topEdge(); x.stroke();
    x.strokeStyle='rgba(246,239,220,.62)';
    x.lineWidth=Math.max(2,H*0.0034); ridge(); x.stroke();
    x.restore();

    /* 4) 云边的下侧留一道极淡的暗边：纸有厚度，云才有"翻过来"的作用 */
    x.save(); x.globalCompositeOperation='source-atop';
    x.strokeStyle='rgba(96,116,130,.22)';
    x.lineWidth=Math.max(2,H*0.004);
    x.translate(0,H*0.006); topEdge(); x.stroke();
    x.restore();
  }

  /* ——— 远山：淡淡的，只用来支住天际线 ——— */
  function drawRangesFar(x,W,H){
    for(let r=0;r<2;r++){
      const baseY=H*(0.60+r*0.19), amp=H*(0.30-r*0.085);
      const N=5, pts=[];
      for(let i=0;i<=N;i++){
        const px=W*(0.020+0.960*(i/N));
        /* 偶数点是峰（高、尖），奇数是谷（低、圆） */
        const k=(i%2===0)?0.55+0.45*Math.abs(Math.sin(i*2.3+r*3.9))
                         :0.10+0.15*Math.abs(Math.sin(i*1.7+r*2.4));
        pts.push([px, baseY-amp*k]);
      }
      const ridge=()=>{
        x.beginPath(); x.moveTo(pts[0][0],pts[0][1]);
        for(let i=1;i<pts.length;i++){
          const q=pts[i-1], p=pts[i];
          if(i%2===1){
            /* 往峰上走：控制点贴近终点，收成尖角 */
            x.quadraticCurveTo(q[0]+(p[0]-q[0])*0.78, q[1]+(p[1]-q[1])*0.16, p[0],p[1]);
          }else{
            /* 从峰下到谷：控制点抬到一半偏上 → 谷是圆的 */
            x.quadraticCurveTo(q[0]+(p[0]-q[0])*0.5,
                               Math.min(q[1],p[1])+Math.abs(p[1]-q[1])*0.40, p[0],p[1]);
          }
        }
      };
      x.save();
      x.beginPath();
      /* 两端斜落到画布底部，不能画到画布外 ——
         超出去的会被 canvas 直接裁掉，剩下一条竖直硬边，
         在画面两侧就是两块"悬空的浅色纸翼"。 */
      x.moveTo(0, H*1.04);
      x.lineTo(pts[0][0], pts[0][1]);
      for(let i=1;i<pts.length;i++){
        const q=pts[i-1], p2=pts[i];
        if(i%2===1){
          x.quadraticCurveTo(q[0]+(p2[0]-q[0])*0.78, q[1]+(p2[1]-q[1])*0.16, p2[0],p2[1]);
        }else{
          x.quadraticCurveTo(q[0]+(p2[0]-q[0])*0.5,
                             Math.min(q[1],p2[1])+Math.abs(p2[1]-q[1])*0.40, p2[0],p2[1]);
        }
      }
      x.lineTo(W, H*1.04);
      x.closePath();
      x.fillStyle=(r===0)?'#a6b9c4':'#8398a4';
      x.globalAlpha=(r===0)?0.90:0.94;
      x.fill();
      x.restore();
    }
  }

  /* ——— 雾带（soft）：这首诗唯一的"大动" ——— */
  function drawFog(x,W,H){
    x.clearRect(0,0,W,H);
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'rgba(250,250,243,0)');
    g.addColorStop(0.34,'rgba(250,250,243,.90)');
    g.addColorStop(0.66,'rgba(248,248,241,.82)');
    g.addColorStop(1.00,'rgba(246,246,238,0)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    /* 上下边缘吃出团块，否则雾带是一条"白杠" */
    x.globalCompositeOperation='destination-out';
    /* 团块沿横向必须够碎：雾带一横向漂移，看的就是这些洞在挪。
       i<30 时一张 12:1 的画布上只有零星几个洞，挪起来像整块白布平移。 */
    for(let i=0;i<58;i++){
      const upper=Math.random()<0.5;
      const cy=upper? rnd(-H*0.10,H*0.36) : rnd(H*0.64,H*1.10);
      const rr=nrnd(H*0.14,H*0.40);
      x.beginPath(); x.ellipse(rnd(-W*0.05,W*1.05), cy, rr*2.6, rr, 0, 0, 6.2832);
      x.fillStyle='rgba(0,0,0,'+nrnd(0.16,0.62).toFixed(2)+')'; x.fill();
    }
    x.globalCompositeOperation='source-over';
    /* 左右两端必须淡出：换幕时机位会横向挪（yaw），
       一挪就看见雾带的两条竖边 —— 那一眼就不是雾，是一块塑料板。 */
    const e=x.createLinearGradient(0,0,W,0);
    e.addColorStop(0.00,'rgba(0,0,0,1)');
    e.addColorStop(0.05,'rgba(0,0,0,0)');
    e.addColorStop(0.95,'rgba(0,0,0,0)');
    e.addColorStop(1.00,'rgba(0,0,0,1)');
    x.globalCompositeOperation='destination-out';
    x.fillStyle=e; x.fillRect(0,0,W,H);
    x.globalCompositeOperation='source-over';
  }

  /* ——— 山脚的松林：给"山脚"一个落点，人站得住 ——— */
  function drawFir(x,W,H){
    x.beginPath();
    x.moveTo(-W*0.02,H*1.04);
    for(let i=0;i<=22;i++){
      const px=(-0.02+i/22*1.04)*W;
      x.lineTo(px, H*(0.66+0.14*Math.sin(i*1.9)+0.07*Math.sin(i*3.3+1.1)));
    }
    x.lineTo(W*1.02,H*1.04); x.closePath();
    x.fillStyle='#334c45'; x.fill();
    for(let i=0;i<40;i++){
      const px=rnd(W*0.02,W*0.98), hh=nrnd(H*0.34,H*0.72), bw=nrnd(H*0.10,H*0.20);
      const yb=H*nrnd(0.74,0.94);
      x.beginPath();
      x.moveTo(px, yb-hh); x.lineTo(px+bw*0.5,yb); x.lineTo(px-bw*0.5,yb);
      x.closePath();
      x.fillStyle='rgba(36,56,50,'+nrnd(0.60,0.92).toFixed(2)+')'; x.fill();
    }
  }

  /* ——— 山脚的坡地：诗里没写，但人要站在什么上头 ——— */
  function drawSlope(x,W,H){
    const path=()=>{
      x.beginPath(); x.moveTo(-W*0.03,H*0.30);
      for(let i=1;i<=9;i++){
        const px=(-0.03+i/9*1.06)*W;
        x.lineTo(px, H*(0.30+0.14*Math.sin(i*1.8+0.7)));
      }
      x.lineTo(W*1.03,H*1.05); x.lineTo(-W*0.03,H*1.05); x.closePath();
    };
    x.save(); x.lineJoin='round'; x.strokeStyle=CUT;
    x.lineWidth=Math.max(2.4,H*0.030); path(); x.stroke(); x.restore();
    x.save(); path();
    const g=x.createLinearGradient(0,H*0.40,0,H);
    g.addColorStop(0,'#c3cba8'); g.addColorStop(1,'#9fae86');
    x.fillStyle=g; x.fill(); x.clip();
    for(let i=0;i<150;i++){
      const px=rnd(0,W), py=rnd(H*0.40,H);
      x.fillStyle=(Math.random()<0.6)
        ? 'rgba(150,136,104,'+nrnd(0.05,0.16).toFixed(3)+')'
        : 'rgba(252,246,226,'+nrnd(0.06,0.18).toFixed(3)+')';
      x.beginPath(); x.ellipse(px,py,nrnd(W*0.004,W*0.020),nrnd(0.6,2.0),0,0,6.2832); x.fill();
    }
    x.restore();
  }

  /* ================= 层 ================= */
  /* 四片山的明度阶梯：后淡前深（空气透视）。
     这是"同一座山"的三个深度，不是三座不同的山。 */
  /* 四片纸的"深度"不能只靠明度差，还要靠**色相**差：
     远的那片偏蓝（空气把红吸走了），近的那片偏黄绿（有草、有土）。
     只压明度的话，四片会糊成一块绿墙 —— 庐山用的是淡紫远山，
     这里没有紫，就把蓝绿这条轴拉满。 */
  const R_FAR ={col:'#aabec7', mid:'#93aab4', deep:'#7c94a1', ox:-0.16, oy:0.05};
  const R_MID ={col:'#7e9c8e', mid:'#69877a', deep:'#547064', ox:0.18,  oy:0.22};
  const R_NEAR={col:'#5b7f6a', mid:'#47695a', deep:'#33503f', ox:-0.05, oy:0.40};
  const R_NEAR2={col:'#4e7159', mid:'#3c5c4a', deep:'#2a4636', ox:0.26, oy:0.58};

  const LAYERS=[
    /* 天必须 unlit：它画的是"远处的光"，不能再被桌上的暖灯照一遍。
       被 key 一照，石青 #7990a4 直接变橄榄 #b7aa85 —— 天就黄了。 */
    {key:'sky',       z:-0.94, w:6.20, h:2.05, dx:0.00, dy:-0.06, delay:0.02, draw:drawSkyT, unlit:true},
    {key:'ridgeA',    z:-0.70, w:2.86, h:1.22, dx:0.00, dy:0.00, delay:0.18,
     draw:(x,W,H)=>drawRidge(x,W,H,{...R_FAR, lift:0.095})},
    {key:'peakA',     z:-0.62, w:1.92, h:1.46, dx:-0.04, dy:0.00, delay:0.22,
     draw:(x,W,H)=>drawPeak(x,W,H,R_FAR)},
    /* 雾原来放在 z=-0.80/-0.72（山的后面），被四片山挡得干干净净：
       既不遮山、也不动，帧差只有 0.02 —— 等于白摆了两层。
       雾在诗里干的活是"把山啃掉一半"，必须站在山**前面**。
       深度排成：远山 → 远雾 → 近山 → 近雾 → 松林。
       （雾在两层山之间，才有"一层压一层"的纵深，
        全放到最前面就成了一块糊在脸上的白布。） */
    {key:'cloudFar',  z:-0.52, w:6.80, h:0.52, dx:0.00, dy:0.46, delay:0.12, draw:drawFog, soft:true, op:0.44,
     /* dx 是**横向漂移**：雾团要真的从画左滚到画右。
        幅度给到 0.26，是因为纸宽 4.80 而画面只占中间 3.7，
        两侧各留 0.55 的余量兜住"淡出边"—— 一露边就成塑料板。 */
     sway:{dx:0.46, sp:0.66, ampX:0.028, lift:0.040}},
    {key:'ridgeB',    z:-0.42, w:2.68, h:1.04, dx:0.00, dy:-0.01, delay:0.26,
     draw:(x,W,H)=>drawRidge(x,W,H,{...R_NEAR, lift:0.0})},
    {key:'peakB',     z:-0.34, w:1.48, h:1.14, dx:0.30, dy:0.00, delay:0.30,
     draw:(x,W,H)=>drawPeak(x,W,H,R_NEAR2)},
    {key:'cloudMid',  z:-0.24, w:6.40, h:0.40, dx:0.00, dy:0.16, delay:0.16, draw:drawFog, soft:true, op:0.36,
     /* 反向漂移（dx 为负）：两层雾对流，才有"雾在走"而不是"雾在抖" */
     sway:{dx:-0.38, sp:0.52, ampX:0.022, lift:0.032}},
    {key:'fir',       z:-0.16, w:2.92, h:0.42, dx:0.00, dy:0.02, delay:0.34, draw:drawFir,
     sway:{ampZ:0.023, sp:0.85}},
    {key:'slope',     z:-0.06, w:2.16, h:0.24, dx:0.00, dy:-0.04, delay:0.38, draw:drawSlope},
    /* 前景松：压在左下角。没有它，整幅是"一排剪纸贴在后面"，
       有它就有"我站在树后面往里看"的第一人称 —— 正是"身在此山中"。 */
    /* 两片近处岩壁：只在第5幕立起。z 比松树更靠前，尺寸更大，
       它们不是"风景的一部分"，是**观众自己的站位** —— 你挤在两壁之间。 */
    /* 尺寸不是按"书"给的，是按**这一幕镜头能看见的那一小块**给的：
       竖屏机位下，画面在 z=0.2 处的可见宽度只有约 0.77 ——
       之前按书的尺寸给了 2.26 宽，结果两片壁把整个画面糊死了。 */
    {key:'wallL',     z: 0.20, w:0.92, h:1.58, dx:-0.40, dy:-0.10, delay:0.36,
     draw:(x,W,H)=>drawWallSpur(x,W,H,-1), unlit:true},
    {key:'wallR',     z: 0.24, w:0.88, h:1.52, dx: 0.44, dy:-0.08, delay:0.40,
     draw:(x,W,H)=>drawWallSpur(x,W,H, 1), unlit:true},
    {key:'pineL',     z: 0.40, w:0.56, h:0.72, dx:-0.86, dy:-0.02, delay:0.50, img:TEX_PINE,
     tint:0xa9b6a6, sway:{ampZ:0.016, sp:0.90}},
    /* 诗人走 draw 不走 img：白衣的辨识度靠"面"和"边"，不靠像素细节。
       AI 那张深色剪影放大后是糊的，改成程序画才有干净的白。 */
    {key:'poet',      z: 0.14, w:0.076, h:0.188, dx:0.13, dy:0.116, delay:0.44, draw:drawPoetWhite}
  ];

  /* ================= 五幕 = 三个看的位置 + 一次"看不见" + 一次"走进去" =================
     上一版是四幕，和四句一对一 —— 结果整首诗的画面比诗**晚了一句**。
     病因在第一句：**「横看成岭侧成峰」自己就是两个动作**，
     硬塞进一幕，念到"侧成峰"三个字时画面上还只有岭。
     分幕不能按句数分，要按**句里的动作数**分。
     所以第一句占两幕：先横看（岭），再侧看（峰）。 */
  const SCENES=[
    { name:'横看成岭', line:0, say:'横看成岭。横着看过去，山连成一条不断的长线，这就叫「岭」。',
      /* 正面、平视。山横铺满画面，"岭"就是一长条。 */
      on:['sky','cloudFar','ridgeA','cloudMid','ridgeB','fir','slope','pineL'],
      pose:{ pitch:0.14, yaw:0.00, target:[0,0.42,0.02], lim:[0.86,0.92], dist:[4.8,4.4] },
      dur:4.4,
      light:{ key:0xfff0c8, keyI:2.92, keyPos:[-3.4,3.0,2.6],
              hemiSky:0xc8d4cc, hemiGnd:0x5d6860, hemiI:0.62,
              fill:0xa8c0bc, fillI:0.40, rim:0xf0e0c0, rimI:0.28 },
      tint:0xe8eadd, mtn:0xc9d7d0 },

    { name:'侧成峰', line:0, say:'侧成峰。往旁边走几步再抬头，那条长线不见了，只剩一根顶天的柱子。',
      /* 往旁边走几步、抬头。yaw 让纸片之间错开（远近不同层位移不同，
         这才是"走过去"的证据）；纸片也换了：横的岭倒下去，竖的峰立起来。
         这一幕的雾要**薄** —— 它唯一的任务是让你看清那座峰真的立起来了。
         上一版把雾留在 0.44，峰被啃得只剩一根尖，看着像块三角板。 */
      on:['sky','cloudFar','peakA','cloudMid','peakB','fir','slope','pineL'],
      /* 朗读第 2 幕：**放行出框**。这一句要让"横线塌下去、柱子立起来"，
         得看见峰的高度，远景 4.80 米时它只是一根短竖线。 */
      pose:{ pitch:0.09, yaw:0.28, target:[-0.60,0.80,-0.16], lim:[1.20,1.26], dist:[3.30,3.22] },
      dur:5.6, fog:0.22,
      light:{ key:0xffeec0, keyI:2.98, keyPos:[3.3,2.8,2.5],
              hemiSky:0xc2d0c8, hemiGnd:0x55605a, hemiI:0.56,
              fill:0x9db8b4, fillI:0.38, rim:0xf6e6c4, rimI:0.32 },
      tint:0xe4e7dc, mtn:0xccd9d2 },

    { name:'远近高低各不同', line:1, say:'远近高低各不同。远一点、近一点、站高、蹲低，每换一个位置，山就换一个样。',
      /* 上到高处往下看。岭和峰同时在场 ——
         俯看时前坡是岭、后坡是峰，一眼看到两三重。 */
      on:['sky','cloudFar','ridgeA','cloudMid','peakA','peakB','fir','slope','pineL'],
      /* yaw 再给一点：俯看时把岭和峰错开，才看得见"一重压一重"。
         yaw=0 的时候峰正好挡在岭前面，看上去只有一座山。 */
      pose:{ pitch:0.64, yaw:0.23, target:[0,0.50,0.02], lim:[0.88,0.94], dist:[4.6,4.2] },
      dur:6.8,
      light:{ key:0xfffdf2, keyI:2.62, keyPos:[0.4,6.2,1.8],
              hemiSky:0xdbe4dc, hemiGnd:0x4b5548, hemiI:0.70,
              fill:0xaec4c2, fillI:0.36, rim:0xf8ecd2, rimI:0.20 },
      tint:0xeef0e4, mtn:0xd2ded8 },

    { name:'不识庐山真面目', line:2, say:'不识庐山真面目。雾一浓，光只剩一条边，你说不出它到底长什么样。',
      /* 这一幕是**新加的**，也是全诗的转折。
         上一版把"不识"寄在雾上，可雾一直是那个浓度，等于没发生。
         这一幕要做的事只有一件：**让你看不清**。
         手段是把光源挪到极侧（侧到只剩一条亮边）、环境光砍到 0.30
         （暗面直接沉下去），再把雾推到最浓 —— 山就成了一大团有体积的黑。 */
      on:['sky','cloudFar','ridgeA','cloudMid','peakA','peakB','fir','slope','pineL'],
      pose:{ pitch:0.22, yaw:0.34, target:[0.02,0.54,0.02], lim:[0.86,0.92], dist:[4.4,4.0] },
      dur:6.8, fog:0.76,
      light:{ key:0xfff2cc, keyI:3.05, keyPos:[-3.9,1.15,0.55],
              hemiSky:0x9fb0a8, hemiGnd:0x39443e, hemiI:0.30,
              fill:0x8aa49e, fillI:0.16, rim:0xf0dcb0, rimI:0.34 },
      tint:0xdfe4de, mtn:0xaebfb7 },

    { name:'只缘身在此山中', line:3, say:'只缘身在此山中。认不出它，是因为你人就在这座山里头。',
      /* ——— 这一幕上一版做反了 ———
         上一版是"退到书外、山缩成一小叠纸、露出书页"，
         想讲"不识是因为站得太近"。可孩子读到的是字面：
         **身在此山中 = 我在山里面**。退到书外给出的恰恰是反画面。
         现在改成**走进去**：相机贴着书页前沿、钻进两片岩壁之间，
         书页/桌面/台灯全部退出画框 —— 画面里只剩山、壁、人。
         pose.noFit：这一幕**不要求全书入框**（默认 fitCamera 会一路拉远
         把书塞进画面，正好把"在山里"拉成"在桌上看书"）。 */
      on:['sky','cloudFar','ridgeA','cloudMid','peakA','ridgeB','peakB','fir','slope','pineL','poet','wallL','wallR'],
      pose:{ pitch:-0.13, yaw:0.02, target:[0.02,0.66,-0.58],
             lim:[1.60,1.80], dist:[2.55,2.40], noFit:true },
      dur:8.0, fog:0.34,
      light:{ key:0xffeccb, keyI:1.92, keyPos:[-2.4,2.3,-1.3],
              hemiSky:0xb6cac0, hemiGnd:0x39443c, hemiI:0.62,
              fill:0x92aca4, fillI:0.26, rim:0xffe8bc, rimI:0.38 },
      tint:0xe9ece0, mtn:0xa8b8b0, ground:0x8e9a7c }
  ];


  /* ================= 组装 ================= */
  const layerObjs=[];
  LAYERS.forEach(def=>{
    const t = def.img
      ? texFromImage(def.img, def.w, def.h, false)
      : texFrom(def.draw, def.w, def.h, def.soft||def.softTex);
    if(def.flow){ t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping; }
    const mat = (def.unlit && !def.soft)
      ? new T.MeshBasicMaterial({
          map:t, transparent:false, side:T.DoubleSide,
          /* alphaTest 必须给！贴图的 alpha 已经二值化成 0/255 了，
             不给 alphaTest 的话透明区会被当成"黑色实心"渲染出来：
             岩壁裁出来的锯齿边完全没用，画面上只剩两块黑矩形。 */
          alphaTest:0.5,
          color:(def.tint===undefined?0xffffff:def.tint)
        })
      : def.soft
      ? new T.MeshBasicMaterial({
          map:t, transparent:true, opacity:(def.op===undefined?1:def.op), depthWrite:false,
          premultipliedAlpha:true, side:T.DoubleSide, blending:T.NormalBlending
        })
      : new T.MeshStandardMaterial({
          map:t,
          /* 纸片是刀刃切的硬边，走**不透明队列**；
             走透明队列会被按"中心到相机的距离"排序（峡谷那边因此丢过城楼）。 */
          transparent:!!def.alphaGrad, alphaTest:def.alphaGrad?0.004:0.5,
          roughness:0.94, metalness:0,
          side:T.DoubleSide, color:(def.tint===undefined?0xffffff:def.tint)
        });
    const geo=new T.PlaneGeometry(def.w, def.h, 1, 1);
    geo.translate(0,def.h/2,0);
    const mesh=new T.Mesh(geo,mat);
    /* 背板不投影：天空、远山又高又宽，影子会在书页上盖出一大块暖灰，
       看着像凭空多了一片沙滩（峡谷那边查了半天以为是底图脏了）。 */
    /* 只有背板不投影（它们又高又宽，影子会在书页上盖出一大块暖灰）。
       **中间的山层必须投影** —— 一层压一层的影子，是纸雕区别于
       "几张彩色纸片贴在一起"的唯一证据。 */
    const NO_SHADOW={sky:1,rangesFar:1,cloudFar:1,cloudMid:1};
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

  book.add(root);
  const byKey=k=>layerObjs.find(o=>o.def.key===k);

  /* ================= 热点：三个，各在自己那一幕 ================= */
  const SPOTS_T={
    ridge:{pos:[0.02,0.56,-0.38], act:0, tag:'纸雕 · 岭', name:'横着看',
      desc:'山脊连成一条线，起起伏伏却不肯断开——这就是「岭」。它横着躺在那儿，你怎么看它都是长的一条。'},
    peak:{pos:[-0.06,0.86,-0.28], act:1, tag:'纸雕 · 峰', name:'侧着看',
      desc:'同一座山。你往旁边挪几步、再抬起头，那一条脊就变成了顶天的一根柱——这就是「峰」。山没动，是位置变了。'},
    poet:{pos:[0.16,0.34,0.16], act:4, tag:'纸雕 · 人', name:'山脚下那个人',
      desc:'整首诗只有他一个人。他一直在山脚抬头看，可你只顾着看山，没看见他——因为看山的那个人，就是他。'}
  };

  /* ================= 机位 ================= */
  function camToScene(sc, dur){
    const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
    /* 每幕的"看法"= pitch 高低 + yaw 左右 + dist 远近。
       横看→侧看不是换一张画，是**你走到侧面去看**，
       所以 yaw 必须真的动 —— 纸片之间的视差才是"走过去"的证据。 */
    camYaw = sc.pose.yaw || 0;
    fitCamera(sc.pose);
    const to={pos:camera.position.clone(), tgt:baseTarget.clone()};
    if(!dur || STILL) return;
    applyPose(from.pos, from.tgt);
    E.setCamAnim({from, to, t0:(T_FIX!==null?T_FIX:performance.now()+SEEK), dur:dur});
  }

  let curScene=-1, sceneTimer=null;

  function setScene(i, opt){
    opt=opt||{};
    i=((i%SCENES.length)+SCENES.length)%SCENES.length;
    if(opt.fresh) curScene=-1;
    if(i===curScene && !opt.force) return curScene;
    const first=(curScene<0);
    curScene=i;
    const sc=SCENES[i];
    if(sc.light) setLightTarget(sc.light);
    if(sc.tint){ const sk=byKey('sky'); if(sk) sk.mat.color.setHex(sc.tint); }
    if(sc.mtn){
      ['ridgeA','peakA','ridgeB','peakB'].forEach(k=>{
        const m=byKey(k); if(m) m.mat.color.setHex(sc.mtn);
      });
    }
    /* 每幕的雾浓度：幕二薄（要看清峰立起来），幕四最浓（要看不清）。
       update() 每帧用 L.def.op 当基准再乘呼吸系数，所以改基准就够。 */
    /* 幕末的坡要压暗。它的颜色跟书页太近，压暗之前整幅读起来
       仍然像"在书页上站着"，而不是"在山里站着"。 */
    if(sc.ground!==undefined){
      const sl=byKey('slope'); if(sl) sl.mat.color.setHex(sc.ground);
    }
    if(sc.fog!==undefined){
      const far=byKey('cloudFar'), mid=byKey('cloudMid');
      if(far) far.def.op=sc.fog;
      if(mid) mid.def.op=sc.fog*0.86;
    }
    /* 热点只在自己那一幕露头。第三幕的峰，在幕一里根本不在画面内——
       一个停在空中、点开讲的还是别处东西的扣子，比没有更糟。 */
    Object.keys(SPOTS_T).forEach(k=>{
      if(SPOTS_T[k].sprite) SPOTS_T[k].sprite.visible=(i===SPOTS_T[k].act);
    });
    if(first){
      sceneGates(sc.on);
      camToScene(sc, 0);
    }else if(opt.instant){
      sceneGates(sc.on);
      layerObjs.forEach(L=>{ L.p=L.gate; });
      camToScene(sc, 0);
    }else{
      const on=sc.on;
      layerObjs.forEach(L=>{ if(on.indexOf(L.def.key)<0) L.gate=0; });
      /* 先收后起：要退的立刻倒下去，要进的等 420ms 再立。
         先看清它倒下，再让它长出来 —— 反了就成整叠纸在扇风。 */
      if(sceneTimer) clearTimeout(sceneTimer);
      sceneTimer=setTimeout(()=>{
        sceneTimer=null;
        layerObjs.forEach(L=>{ if(on.indexOf(L.def.key)>=0) L.gate=1; });
      }, 420);
      /* 镜头比纸片慢半拍：纸先立，你才看清 。播放时按句长给 */
      camToScene(sc, sceneFlyDur(sc));
    }
    if(E.getActive() && E.getActive().onSceneChange) E.getActive().onSceneChange(i);
    return i;
  }

  function sceneGates(on){
    layerObjs.forEach(L=>{ L.gate=(on.indexOf(L.def.key)>=0)?1:0; });
  }

  /* ================= 动效 =================
     这首诗是"静观"。山不动、人不动，只有雾在走 ——
     雾天一静到底就成了静物照，所以雾必须一直在动，别的都别动。 */
  function update(now){
    const t=now*0.001;
    /* 雾的浓淡呼吸（位置交给引擎的 sway）。
       幅度给足：雾是唯一在动的东西，太含蓄就等于没动。 */
    [['cloudFar',0.0],['cloudMid',2.3]].forEach(([k,ph])=>{
      const L=byKey(k); if(!L || !L.def.op) return;
      /* 呼吸要深：雾"吞吐"山，是这首诗唯一的大动。
         0.74±0.26 只让透明度动了 0.09，肉眼看就是没动。 */
      L.mat.opacity=L.def.op*(0.60+0.40*Math.sin(t*0.95+ph));
    });
    /* 松林被风推一下：幅度极小，只让"山脚"看起来是活的 */
    const f=byKey('fir');
    if(f && !STILL) f.mesh.rotation.z=0.006*Math.sin(t*0.46);
  }

  /* 热点是 Sprite（引擎每帧对 E.getActive().spots 做 scale 呼吸），不是纯数据。
     三首诗共用同一颗扣子——孩子认的是这颗扣子代表"这里能点"。 */
  const spotsArr=[];
  Object.keys(SPOTS_T).forEach(k=>{
    const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true, depthTest:true, depthWrite:false}));
    sp.scale.setScalar(0.085);
    sp.position.set(...SPOTS_T[k].pos);
    sp.userData.key=k;
    sp.visible=false;
    root.add(sp);
    spotsArr.push(sp);
    SPOTS_T[k].sprite=sp;
  });
  return {id:'tixilin', root, layers:layerObjs, spots:spotsArr, spotsMap:SPOTS_T, update,
          scenes:SCENES, setScene, sceneIndex:()=>curScene};
}

    return buildTixilin();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;
function drawGroundT(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#d6cbae');
  g.addColorStop(0.55,'#cdc1a2');
  g.addColorStop(1,'#c0b492');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){
    x.fillStyle=(Math.random()<0.5)?'rgba(168,152,116,'+nrnd(0.02,0.07).toFixed(3)+')'
                                   :'rgba(244,236,212,'+nrnd(0.02,0.08).toFixed(3)+')';
    x.beginPath(); x.arc(rnd(0,W),rnd(0,H),nrnd(W*0.04,W*0.18),0,6.2832); x.fill();
  }
  for(let i=0;i<150;i++){
    const px=rnd(0,W), py=rnd(0,H), r=nrnd(5,34);
    x.fillStyle='rgba(104,126,94,'+nrnd(0.07,0.22).toFixed(3)+')';
    x.beginPath(); x.ellipse(px,py,r*1.6,r*0.7,nrnd(-0.3,0.3),0,6.2832); x.fill();
  }
  for(let i=0;i<1300;i++){
    const px=rnd(0,W), py=rnd(0,H);
    x.strokeStyle=(Math.random()<0.6)?'rgba(76,100,76,'+nrnd(0.14,0.34).toFixed(3)+')'
                                     :'rgba(226,220,190,'+nrnd(0.08,0.20).toFixed(3)+')';
    x.lineWidth=nrnd(0.8,1.8);
    x.beginPath(); x.moveTo(px,py); x.lineTo(px+nrnd(-2.5,2.5),py-nrnd(4,13)); x.stroke();
  }
  for(let i=0;i<7;i++){
    const yy=rnd(H*0.05,H*0.85);
    const lg=x.createLinearGradient(0,yy-44,0,yy+44);
    lg.addColorStop(0,'rgba(250,250,242,0)');
    lg.addColorStop(0.5,'rgba(250,250,242,'+nrnd(0.06,0.16).toFixed(3)+')');
    lg.addColorStop(1,'rgba(250,250,242,0)');
    x.fillStyle=lg; x.fillRect(0,yy-44,W,88);
  }
  for(let i=0;i<700;i++){
    x.strokeStyle='rgba(255,255,246,'+nrnd(0.03,0.09).toFixed(3)+')';
    x.lineWidth=nrnd(0.4,1.0);
    const px=rnd(0,W), py=rnd(0,H);
    x.beginPath(); x.moveTo(px,py); x.lineTo(px+nrnd(6,24),py+nrnd(-1.2,1.2)); x.stroke();
  }
  return c;
}
    return drawGroundT;
  }

  window.__ZSSR_REGISTER__("tixilin", {
    id: "tixilin",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
