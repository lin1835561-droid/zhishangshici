/* 纸上山河 · 独立诗模块：望天门山（三年级上 · 李白） */
(function(){
  const ASSETS = {
  "TEX_TM_BASE": "./poems/wangtianmen/assets/tex_tm_base.webp",
  "TEX_TM_CLIFFL": "./poems/wangtianmen/assets/tex_tm_cliffl.webp",
  "TEX_TM_CLIFFR": "./poems/wangtianmen/assets/tex_tm_cliffr.webp",
  "TEX_TM_WAVE": "./poems/wangtianmen/assets/tex_tm_wave.webp",
  "TEX_TM_SAIL": "./poems/wangtianmen/assets/tex_tm_sail.webp"
};
  const VOICES = {
  "天门中断楚江开。长江冲到两座山中间，把山撞开一道口子，水就从这道口子里奔出来。": "./poems/wangtianmen/voice/v01.mp3",
  "碧水东流至此回。绿色的江水一直往东流，到了东梁山脚下被挡住，只好折个弯，往北拐过去。": "./poems/wangtianmen/voice/v02.mp3",
  "两岸青山相对出。船一直往前开，两边的青山就一座接一座迎面站出来，越来越大。": "./poems/wangtianmen/voice/v03.mp3",
  "孤帆一片日边来。太阳那边，一片白帆正顺着江往这边来。": "./poems/wangtianmen/voice/v04.mp3",
  "天门中断楚江开": "./poems/wangtianmen/voice/line1.mp3",
  "碧水东流至此回": "./poems/wangtianmen/voice/line2.mp3",
  "两岸青山相对出": "./poems/wangtianmen/voice/line3.mp3",
  "孤帆一片日边来": "./poems/wangtianmen/voice/line4.mp3",
  "望天门山。唐代，李白。": "./poems/wangtianmen/voice/v05.mp3"
};

  const META = Object.assign({
    id:'wangtianmen', title:'望天门山', author:'李白', seal:'白',
    /* T2 江行型的「同景推进」子型：山不动，船在走。
       跟《早发白帝城》的"四地四幕"不同 —— 这首四幕共用同一段江、同一对山，
       只换机位与光，一片纸都不新建。 */
    lines:['天门中断楚江开','碧水东流至此回','两岸青山相对出','孤帆一片日边来'],
    /* 全景（进诗 / 念完复位 / 看全景）：**不带 noFit**，让 fit 把整本书四角收进来。
       四幕各自带 noFit、用自己给的 dist —— 两套机位不能混，
       混了就是《山行》那个"念完退不回去"的老毛病。 */
    pose:{ pitch:0.16, yaw:0, target:[0,0.88,-0.28], lim:[0.94,0.92], dist:[3.40,3.20] },
    /* 春晨：光从缺口（下游、东）来。纸上的色是烤死的，灯只负责书页和桌面，
       所以 key 给得低一档 —— 别的诗用暖光没问题，这首一把书页烤黄，青黛的山就脏了。 */
    light:{ key:0xfff2d8, keyI:1.46, keyPos:[0.6,4.4,3.0],
            hemiSky:0xc8dce0, hemiGnd:0x3f4f46, hemiI:1.06,
            fill:0xa8c4cc, fillI:0.52, rim:0xffe4b8, rimI:0.54 },
    hasTour:true                 // 四站讲解 + 四个部件热点
  }, {
    grade: "三年级上",
    gradeNum: 3
  });

  const TOUR = [
    {key:'gap', act:0, line:0, title:'「中断」不是塌了，是撞开的', sub:'天门中断楚江开',
     body:'先认这三个字：**天门**是这两座山的名字——南边叫东梁山，北边叫西梁山，它们夹着长江站着，从江中间看过去就像两扇门。\n\n关键是「**中断**」。不是山塌了，是这两座山本来连在一起，被长江从中间硬生生**撞开**了一道口子。\n\n所以下一句的「开」是结果：口子开了，水才奔得出来。\n\n再看这张画：两座山立在左右两边，中间那一道是亮的。这道亮缝就是"中断"的地方——要是把两座山画成连着的，这首诗就没了。',
     cam:{tgt:[0.00,0.92,-0.48], dist:[2.92,2.92], pitch:0.095, yaw:0}},

    {key:'river', act:1, line:1, title:'「回」是改了道，不是打转', sub:'碧水东流至此回',
     body:'这句最容易讲错。很多人以为"至此回"是水在这儿打了个漩涡、转了个圈。\n\n不是。长江一路往**东**流，到了东梁山脚下被这座山挡住，只能折个弯、**往北去**——这是改道。\n\n所以你看左崖脚下那道白色水纹：波浪贴着崖脚拐出一个大弯，顺着江面往远处折去——那就是「回」。\n\n船是顺江东下的，这时候北在你左手边。水被南岸那座山顶了一下，只好折向北去——所以这道弯是"被顶开"，不是"自己转圈"。\n\n为什么要费劲讲这个？因为「东流」和「回」是相反的：本来往东，硬被山逼着拐弯。七个字里，山有多大劲儿，全在这一个弯上。',
     cam:{tgt:[-0.24,0.60,-0.46], dist:[2.48,2.48], pitch:0.125, yaw:0}},

    {key:'cliff', act:2, line:2, title:'山没动，是你在动', sub:'两岸青山相对出',
     body:'摁住中间两个字：**相对**。\n\n不是"两边有青山"，是两边的青山**迎面站出来**。\n\n这是坐在船上才有的感觉：船一直往前开，两岸的山一步都没挪，可你眼里它们是一座接一座从远处冒出来、越来越大、最后从两边过去。\n\n所以这一句明着写山，实际写的是**船在开**。画面上也一样：镜头往前推一档，两边的崖就自然往画面外张开——这就是「出」。\n\n顺便记一笔：这两座山其实很矮，东梁山 81 米，西梁山 65 米。它们不靠高，靠**贴着水直上直下**，像被刀削过。',
     cam:{tgt:[0.00,0.96,-0.46], dist:[2.12,2.12], pitch:0.065, yaw:0}},

    {key:'sail', act:3, line:3, title:'「一片」是个量词', sub:'孤帆一片日边来',
     body:'最后落在「**一片**」上。\n\n不说"一舟"，不说"一帆船"，说"一片"。因为离得太远，看不清船，只看见太阳那边有那么**一片白**。\n\n它在整幅画里占不到二十分之一，可你一眼就看见它——四周全是青的、碧的，只有这片白帆从金色日路里驶来。这就是「孤」。\n\n再想一层：诗人是顺水往东走的，那片帆是**迎面**往西来的。两个人在江上错身而过，谁也没停。他看见的不只是一片帆，是别人也在赶路。',
     cam:{tgt:[0.02,0.98,-0.48], dist:[1.90,1.90], pitch:0.045, yaw:0}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, NO_SHADOW
    } = E;
  const TEX_TM_BASE=ASSETS.TEX_TM_BASE;
  const TEX_TM_CLIFFL=ASSETS.TEX_TM_CLIFFL;
  const TEX_TM_CLIFFR=ASSETS.TEX_TM_CLIFFR;
  const TEX_TM_WAVE=ASSETS.TEX_TM_WAVE;
  const TEX_TM_SAIL=ASSETS.TEX_TM_SAIL;

function buildWangtianmen(){
  const root=new T.Group();
  root.name='poem:wangtianmen';
  book.add(root);

  /* =========================================================
     望天门山 v3（四幕动词主动作版）：
     · 幕1「中断 / 开」：两崖从合拢豁然向左右裂开 + 天门晨光涌出 + 江流前冲
     · 幕2「东流 / 至此回」：28 道流动水纹沿江奔流 → 撞左崖脚激起 16 朵跳跃白浪 → 清晰折弯向北远去
     · 幕3「相对出」：船穿峡口推进 + 双崖迎面高耸张开（强立体视差）+ 两侧江浪掠过
     · 幕4「日边来」：孤帆从最远朝阳金光里极小一点白（scale 0.09）破光驶近 + 动态扩散 V 形尾迹
     ========================================================= */
  const ART_W=2.60, ART_H=2.60*682/1024;       // 1.7316（满书页宽，3:2）

  const LAYERS=[
    {key:'base',   z:-0.680, delay:0.02, img:TEX_TM_BASE},
    {key:'cliffL', z:-0.500, delay:0.18, img:TEX_TM_CLIFFL, sh:0.28},
    {key:'cliffR', z:-0.460, delay:0.24, img:TEX_TM_CLIFFR, sh:0.28},
    {key:'wave',   z:-0.390, delay:0.34, img:TEX_TM_WAVE,   sh:0.20},
  ];

  const ZREF=-0.500;
  const layerObjs=[];

  LAYERS.forEach(def=>{
    const tx=texFromImage(def.img, ART_W, ART_H, false, 1200, true);
    const mat=new T.MeshBasicMaterial({map:tx, transparent:true,
        alphaTest:0.16, side:T.DoubleSide, color:0xffffff});
    mat.toneMapped=false;
    const geo=new T.PlaneGeometry(ART_W, ART_H);
    geo.translate(0, ART_H/2, 0);
    const mesh=new T.Mesh(geo, mat);
    mesh.castShadow=false; mesh.receiveShadow=false;
    mesh.userData.key=def.key;
    const holder=new T.Group();
    holder.add(mesh);
    root.add(holder);
    const obj={def, holder, mesh, mat, tex:tx};

    if(def.sh){
      const shT=shadowTexFrom(def.img, ART_W, ART_H);
      const shM=new T.MeshBasicMaterial({map:shT, transparent:true, opacity:def.sh,
          depthWrite:false, side:T.DoubleSide});
      shM.toneMapped=false;
      const g2=new T.PlaneGeometry(ART_W, ART_H);
      g2.translate(0, ART_H/2, 0);
      const shMesh=new T.Mesh(g2, shM);
      shMesh.userData.key=def.key+':sh';
      root.add(shMesh);
      obj.shMesh=shMesh;
    }
    layerObjs.push(obj);
  });

  /* =========================================================
     第 3 幕专属「两岸青山相对出」真 3D Z 轴穿峡接力山体：
     不走 2D 平移，完全按真实透视投影沿 +Z 从远方峡口迎面驶来、
     随船前冲从镜头两侧呼啸退到身后，一重接一重！
     ========================================================= */
  const passGroup=new T.Group();
  passGroup.visible=false;
  root.add(passGroup);
  const passCliffs=[];
  const cliffLTex=layerObjs.find(o=>o.def.key==='cliffL').tex;
  const cliffRTex=layerObjs.find(o=>o.def.key==='cliffR').tex;
  [
    /* 第 2 重青山（接力主崖：从远处峡口探出，一路迎面逼近到前景主位） */
    {side:'L', tex:cliffLTex, zStart:-1.38, zEnd:-0.48, xOff:-0.04, yOff:-0.02, tDelay:0.00},
    {side:'R', tex:cliffRTex, zStart:-1.34, zEnd:-0.45, xOff: 0.04, yOff:-0.02, tDelay:0.00},
    /* 第 3 重青山（远方接力：第 2 重逼近时，第 3 重从薄雾深处再冒出头来） */
    {side:'L', tex:cliffLTex, zStart:-2.05, zEnd:-1.12, xOff:-0.08, yOff:-0.03, tDelay:0.18},
    {side:'R', tex:cliffRTex, zStart:-2.00, zEnd:-1.08, xOff: 0.08, yOff:-0.03, tDelay:0.18},
  ].forEach(cfg=>{
    const mat=new T.MeshBasicMaterial({map:cfg.tex, transparent:true, opacity:0,
        alphaTest:0.16, side:T.DoubleSide, color:0xffffff});
    mat.toneMapped=false;
    const geo=new T.PlaneGeometry(ART_W, ART_H);
    geo.translate(0, ART_H/2, 0);
    const mesh=new T.Mesh(geo, mat);
    mesh.castShadow=false; mesh.receiveShadow=false;
    passGroup.add(mesh);
    passCliffs.push({mesh, mat, ...cfg});
  });

  /* 动效层 1：朝阳晨光（幕 1 开门涌光 + 幕 4 日边来金光盛放） */
  const sunGlowTex=(function(){
    const W=512, H=512, c=newCanvas(W,H), x=c.getContext('2d');
    const g=x.createRadialGradient(W*0.5, H*0.5, 0, W*0.5, H*0.5, W*0.5);
    g.addColorStop(0.00,'rgba(255,248,204,0.92)');
    g.addColorStop(0.28,'rgba(255,226,144,0.48)');
    g.addColorStop(0.65,'rgba(255,204,116,0.14)');
    g.addColorStop(1.00,'rgba(255,196,108,0)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    return canvasTex(c);
  })();
  const sunGlowMat=new T.MeshBasicMaterial({map:sunGlowTex, transparent:true, opacity:0.28,
      depthWrite:false, premultipliedAlpha:false, blending:T.AdditiveBlending,
      side:T.DoubleSide, color:0xffffff});
  sunGlowMat.toneMapped=false;
  const sunGlowMesh=new T.Mesh(new T.PlaneGeometry(1.22, 1.22), sunGlowMat);
  sunGlowMesh.position.set(0.0, 1.38, 0);
  const sunGlowHolder=new T.Group();
  sunGlowHolder.add(sunGlowMesh);
  root.add(sunGlowHolder);
  layerObjs.push({def:{key:'sunGlow', z:-0.650, delay:0.08},
                  holder:sunGlowHolder, mesh:sunGlowMesh, mat:sunGlowMat, tex:sunGlowTex});

  /* 动效层 2：峡口晨雾流岚 */
  const mistTex=(function(){
    const W=768, H=256, c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let i=0;i<18;i++){
      const cx=rnd(0,W), cy=rnd(H*0.24, H*0.76);
      const rx=rnd(W*0.09, W*0.18), ry=rnd(H*0.18, H*0.36);
      for(const ox of [0,-W,W]){
        const g=x.createRadialGradient(cx+ox,cy,0,cx+ox,cy,rx);
        g.addColorStop(0,'rgba(255,248,232,0.28)');
        g.addColorStop(0.55,'rgba(232,240,234,0.11)');
        g.addColorStop(1,'rgba(232,240,234,0)');
        x.save(); x.translate(cx+ox,cy); x.scale(1,ry/rx);
        x.fillStyle=g; x.beginPath(); x.arc(0,0,rx,0,6.2832); x.fill();
        x.restore();
      }
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping;
    return t;
  })();
  const mistMat=new T.MeshBasicMaterial({map:mistTex, transparent:true, opacity:0.38,
      depthWrite:false, premultipliedAlpha:false, side:T.DoubleSide, color:0xffffff});
  mistMat.toneMapped=false;
  const mistMesh=new T.Mesh(new T.PlaneGeometry(ART_W*0.95, 0.44), mistMat);
  mistMesh.position.set(0, 0.96, 0);
  const mistHolder=new T.Group();
  mistHolder.add(mistMesh);
  root.add(mistHolder);
  layerObjs.push({def:{key:'mist', z:-0.610, delay:0.12},
                  holder:mistHolder, mesh:mistMesh, mat:mistMat, tex:mistTex});

  /* 动效层 3：柔和碎金波光（顺江向近处奔涌，幕 1/3 加速表达「开」与船行穿峡） */
  const glintTex=(function(){
    const W=768, H=384, c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let i=0;i<120;i++){
      const py=rnd(0,H), px=rnd(0,W);
      const nearCenter=Math.abs(px - W*0.5) < W*0.20;
      const len=W*nrnd(0.020, 0.065);
      x.strokeStyle=nearCenter
        ? 'rgba(255,240,170,'+nrnd(0.14,0.30).toFixed(3)+')'
        : 'rgba(220,248,236,'+nrnd(0.05,0.12).toFixed(3)+')';
      x.lineWidth=Math.max(1.0, H*0.0065*nrnd(0.5,1.2));
      x.lineCap='round';
      x.beginPath();
      x.moveTo(px, py);
      x.quadraticCurveTo(px+len*0.5, py+nrnd(-2,2), px+len, py);
      x.stroke();
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.RepeatWrapping;
    return t;
  })();
  const glintMat=new T.MeshBasicMaterial({map:glintTex, transparent:true, opacity:0.36,
      depthWrite:false, premultipliedAlpha:false, blending:T.AdditiveBlending,
      side:T.DoubleSide, color:0xffffff});
  glintMat.toneMapped=false;
  const glintGeo=new T.PlaneGeometry(ART_W*0.92, 0.62);
  glintGeo.translate(0, 0.31, 0);
  const glintMesh=new T.Mesh(glintGeo, glintMat);
  glintMesh.position.set(0, 0.04, 0);
  const glintHolder=new T.Group();
  glintHolder.add(glintMesh);
  root.add(glintHolder);
  layerObjs.push({def:{key:'glint', z:-0.560, delay:0.28},
                  holder:glintHolder, mesh:glintMesh, mat:glintMat, tex:glintTex});

  /* =========================================================
     动效层 4（核心动词 · 幕 2「碧水东流至此回」）：
     真正沿曲线弯曲的 3 条纸雕水脉缎带（BufferGeometry Ribbon + 无缝 UV 沿江流滚动）
     + 左崖脚分层剪纸白浪花冠（贴合江面透视，彻底告别廉价短条与光球）
     ========================================================= */
  /* 纸雕风格无缝流动水纹纹理（横向可循环平铺，沿丝带 UV.x 持续奔流） */
  const ribbonTex=(function(){
    const W=512, H=128, c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    /* 柔和翡翠白水体底带（中间亮、上下缘柔化） */
    const bg=x.createLinearGradient(0,0,0,H);
    bg.addColorStop(0.00,'rgba(210,248,240,0)');
    bg.addColorStop(0.25,'rgba(222,250,244,0.22)');
    bg.addColorStop(0.50,'rgba(248,255,252,0.42)');
    bg.addColorStop(0.75,'rgba(222,250,244,0.22)');
    bg.addColorStop(1.00,'rgba(210,248,240,0)');
    x.fillStyle=bg; x.fillRect(0,0,W,H);

    /* 多层错落的剪纸感波浪脊线（无缝周期，横向滚起来像真的江水在流） */
    const strokes=[
      {y:0.32, amp:7,  freq:2, lw:3.2, col:'rgba(255,255,252,0.72)'},
      {y:0.48, amp:9,  freq:3, lw:4.2, col:'rgba(255,253,242,0.88)'},
      {y:0.62, amp:6,  freq:2, lw:2.8, col:'rgba(232,252,246,0.65)'},
      {y:0.74, amp:5,  freq:4, lw:2.0, col:'rgba(186,238,228,0.45)'}
    ];
    strokes.forEach((st, idx)=>{
      x.beginPath();
      for(let px=0; px<=W; px+=4){
        const u=px/W;
        const py=H*st.y + Math.sin(u*Math.PI*2*st.freq + idx*1.4)*st.amp;
        if(px===0) x.moveTo(px,py); else x.lineTo(px,py);
      }
      x.strokeStyle=st.col; x.lineWidth=st.lw; x.lineCap='round'; x.stroke();
    });

    /* 细碎浪沫短弧（无缝平铺） */
    for(let i=0;i<26;i++){
      const px=(i*97)%W, py=H*(0.24 + ((i*43)%52)/100);
      const len=28 + (i%5)*14;
      for(const ox of [0, -W, W]){
        x.strokeStyle='rgba(255,255,252,'+(0.35+(i%4)*0.12).toFixed(2)+')';
        x.lineWidth=1.8 + (i%3)*0.8;
        x.beginPath();
        x.moveTo(px+ox, py);
        x.quadraticCurveTo(px+ox+len*0.5, py-4, px+ox+len, py);
        x.stroke();
      }
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping;
    return t;
  })();

  /* 构建沿任意 2D 曲线平滑弯曲的丝带几何体（宽度随透视由近及远自然收窄，首尾渐隐） */
  function makeCurvedRibbon(ptsFn, segs, halfWStart, halfWEnd, uvRepeat){
    const pos=[], uvs=[], cols=[], idx=[];
    for(let i=0;i<=segs;i++){
      const u=i/segs;
      const p=ptsFn(u);
      const pNext=ptsFn(Math.min(1, u+0.008));
      const pPrev=ptsFn(Math.max(0, u-0.008));
      let tx=pNext[0]-pPrev[0], ty=pNext[1]-pPrev[1];
      const tl=Math.hypot(tx,ty)||1; tx/=tl; ty/=tl;
      const nx=-ty, ny=tx;
      const hw=halfWStart + (halfWEnd-halfWStart)*u;
      /* 首尾平滑淡入淡出，弯角撞崖处最饱满 */
      const endFade=Math.min(1, u*5.5) * Math.min(1, (1-u)*4.5);
      const bendBoost=(u>0.40 && u<0.72) ? 1.15 : 1.0;
      const c=Math.min(1, endFade*bendBoost);
      pos.push(p[0]+nx*hw, p[1]+ny*hw, 0);
      pos.push(p[0]-nx*hw, p[1]-ny*hw, 0);
      uvs.push(u*uvRepeat, 0);
      uvs.push(u*uvRepeat, 1);
      cols.push(c,c,c, c,c,c);
      if(i<segs){
        const a=i*2, b=a+1, d=a+2, e=a+3;
        idx.push(a,b,d, b,e,d);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uvs,2));
    g.setAttribute('color', new T.Float32BufferAttribute(cols,3));
    g.setIndex(idx);
    return g;
  }

  /* 3 条贴合原图江面与左崖脚弧度的平滑水流路径：
     从右中江面（x=+0.88）宽阔奔流而来 → 贴着左崖脚（x≈-0.66）撞山拐出大弯 → 折向北远去（x≈-0.38, y≈0.63） */
  function riverBendPt(u, lane){
    /* 三次贝塞尔：P0(右侧江心) → P1(中左江面) → P2(左崖脚弯折处) → P3(远处北去峡口) */
    const s=1-u;
    const p0=[ 0.88, 0.25 + lane*0.055];
    const p1=[-0.22, 0.30 + lane*0.042];
    const p2=[-0.98 - lane*0.05, 0.44 + lane*0.022];
    const p3=[-0.36 - lane*0.03, 0.63 + lane*0.008];
    const x=s*s*s*p0[0] + 3*s*s*u*p1[0] + 3*s*u*u*p2[0] + u*u*u*p3[0];
    const y=s*s*s*p0[1] + 3*s*s*u*p1[1] + 3*s*u*u*p2[1] + u*u*u*p3[1];
    return [x, y];
  }

  const flowGroup=new T.Group();
  root.add(flowGroup);
  const flowRibbons=[];
  [
    {lane: 0.0, hw0:0.068, hw1:0.024, rep:2.6, spd:0.00055, op:0.86},
    {lane:-0.9, hw0:0.048, hw1:0.018, rep:2.2, spd:0.00046, op:0.68},
    {lane: 0.9, hw0:0.044, hw1:0.016, rep:2.4, spd:0.00062, op:0.62}
  ].forEach(cfg=>{
    const tex=ribbonTex.clone();
    tex.needsUpdate=true;
    tex.wrapS=T.RepeatWrapping; tex.wrapT=T.ClampToEdgeWrapping;
    const mat=new T.MeshBasicMaterial({
      map:tex, transparent:true, opacity:0, vertexColors:true,
      blending:T.AdditiveBlending, depthWrite:false, premultipliedAlpha:false, side:T.DoubleSide
    });
    mat.toneMapped=false;
    const geo=makeCurvedRibbon(u=>riverBendPt(u, cfg.lane), 72, cfg.hw0, cfg.hw1, cfg.rep);
    const mesh=new T.Mesh(geo, mat);
    flowGroup.add(mesh);
    flowRibbons.push({mesh, mat, tex, spd:cfg.spd, op:cfg.op});
  });

  /* 左崖脚撞山激起的剪纸风格分层白浪花冠（3 层纸雕浪沫，随水流节拍起伏翻涌） */
  const crestTex=(function(){
    const W=256, H=128, c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    /* 三重波浪形剪纸白沫弧 */
    const drawWave=(yBase, hAmp, col)=>{
      x.beginPath();
      x.moveTo(12, H);
      for(let i=0;i<=24;i++){
        const u=i/24, px=12 + u*(W-24);
        const env=Math.sin(u*Math.PI);
        const py=H*yBase - env*hAmp*(0.65 + 0.35*Math.sin(u*Math.PI*7));
        x.lineTo(px, py);
      }
      x.lineTo(W-12, H);
      x.closePath();
      x.fillStyle=col; x.fill();
    };
    drawWave(0.86, 48, 'rgba(218,248,242,0.55)');
    drawWave(0.90, 36, 'rgba(244,254,250,0.78)');
    drawWave(0.94, 22, 'rgba(255,255,252,0.92)');
    /* 底部柔化融进江面 */
    x.globalCompositeOperation='destination-out';
    const g=x.createLinearGradient(0,H*0.72,0,H);
    g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,1)');
    x.fillStyle=g; x.fillRect(0,H*0.72,W,H*0.28);
    x.globalCompositeOperation='source-over';
    return canvasTex(c);
  })();
  const foamCrests=[];
  [
    {x:-0.63, y:0.43, w:0.24, h:0.11, rot:-0.12, ph:0.0},
    {x:-0.55, y:0.48, w:0.20, h:0.09, rot:-0.26, ph:2.1},
    {x:-0.70, y:0.39, w:0.18, h:0.08, rot: 0.08, ph:4.2}
  ].forEach(fc=>{
    const m=new T.MeshBasicMaterial({map:crestTex, transparent:true, opacity:0,
        depthWrite:false, premultipliedAlpha:false, side:T.DoubleSide});
    m.toneMapped=false;
    const mesh=new T.Mesh(new T.PlaneGeometry(fc.w, fc.h), m);
    mesh.position.set(fc.x, fc.y, 0.004);
    mesh.rotation.z=fc.rot;
    flowGroup.add(mesh);
    foamCrests.push({mesh, mat:m, x:fc.x, y:fc.y, ph:fc.ph});
  });

  /* =========================================================
     动效层 5（核心动词 · 幕 4「孤帆一片日边来」）：
     唐代孤帆 + 3 道动态扩散 V 形尾迹波纹
     ========================================================= */
  const SAIL_H=0.360, SAIL_W=SAIL_H*0.7987;
  const sailTx=texFromImage(TEX_TM_SAIL, SAIL_W, SAIL_H, false, 640, false);
  const sailMat=new T.MeshBasicMaterial({map:sailTx, transparent:true, opacity:0,
      alphaTest:0.18, side:T.DoubleSide, color:0xffffff});
  sailMat.toneMapped=false;
  const sailGeo=new T.PlaneGeometry(SAIL_W, SAIL_H);
  sailGeo.translate(0, SAIL_H/2, 0);
  const sailMesh=new T.Mesh(sailGeo, sailMat);
  sailMesh.castShadow=false; sailMesh.receiveShadow=false;
  sailMesh.userData.key='sail';

  /* 3 道向船后不断扩散的动态 V 形白浪尾迹 */
  const wakeRingTex=(function(){
    const c=newCanvas(256,64), x=c.getContext('2d');
    x.strokeStyle='rgba(255,252,232,0.82)'; x.lineWidth=4.0; x.lineCap='round';
    x.beginPath(); x.moveTo(22,42); x.quadraticCurveTo(128,12,234,42); x.stroke();
    x.strokeStyle='rgba(210,248,238,0.45)'; x.lineWidth=7.0;
    x.beginPath(); x.moveTo(36,48); x.quadraticCurveTo(128,22,220,48); x.stroke();
    return canvasTex(c);
  })();
  const wakeRings=[];
  for(let i=0;i<3;i++){
    const wm=new T.MeshBasicMaterial({map:wakeRingTex, transparent:true, opacity:0,
        depthWrite:false, premultipliedAlpha:false, blending:T.AdditiveBlending, side:T.DoubleSide});
    wm.toneMapped=false;
    const wMesh=new T.Mesh(new T.PlaneGeometry(SAIL_W*1.6, SAIL_H*0.26), wm);
    sailMesh.add(wMesh);
    wakeRings.push({mesh:wMesh, mat:wm, phase:i/3});
  }

  const sailHolder=new T.Group();
  sailHolder.add(sailMesh);
  root.add(sailHolder);
  layerObjs.push({def:{key:'sail', z:-0.535, delay:0.44},
                  holder:sailHolder, mesh:sailMesh, mat:sailMat, tex:sailTx});

  /* 每幕动词驱动的动态偏移状态（在 layout 里叠加到双崖上） */
  let cliffSplit=0;     // 幕 1：1=略合拢，0=豁然劈开
  let cliffLoom=0;      // 幕 3：0→1 双崖迎面高耸张开（相对出）

  function layout(){
    const C=camera.position;
    const denom=(ZREF-C.z);
    if(Math.abs(denom)<0.001) return;

    /* 回流粒子组按 z=-0.435 投影，贴在水面与双崖之间 */
    const kf=(-0.435 - C.z)/denom;
    flowGroup.position.set(C.x+(0-C.x)*kf, C.y+(0-C.y)*kf, -0.435);
    flowGroup.scale.set(kf, kf, 1);

    layerObjs.forEach(o=>{
      const d=o.def;
      const k=(d.z-C.z)/denom;
      let ox=0, oy=0, scExtra=1;

      /* 幕 1「天门中断楚江开」：双崖从合拢（±0.26）向两侧豁然推开（X 轴裂开）。
         幕 3「两岸青山相对出」：彻底不走 2D 斜上平移！主双崖沿真实 3D +Z 轴朝镜头迎面扑来、
         由透视自然放大并从镜头左右两侧向身后掠过！ */
      let zEff = d.z;
      if(d.key==='cliffL'){
        ox = 0.26*cliffSplit;
        zEff = d.z + 1.38*cliffLoom;          // 真实 +Z 迎面逼近并掠过镜头两侧
      }else if(d.key==='cliffR'){
        ox = -0.26*cliffSplit;
        zEff = d.z + 1.38*cliffLoom;
      }else if(d.key==='wave'){
        zEff = d.z + 0.42*cliffLoom;          // 脚下江浪真实沿 +Z 向船底后掠
      }

      /* 关键：主双崖在幕 3 沿 +Z 前移时，用固定基准缩放 kBase（不再用 zEff 抵消透视！），
         这样 Three.js 真实透视投影自然产生“迎面扑来、山脚向下方与外侧退到身后”的立体穿峡感！ */
      const kBase = (d.z - C.z)/denom;
      const px = C.x + (ox - C.x)*kBase;
      const py = C.y + (oy - C.y)*kBase;
      o.holder.position.set(px, py, zEff);
      if(d.key==='sail'){
        o.holder.scale.set(kBase, kBase, 1);
      }else{
        o.mesh.scale.set(kBase, kBase, 1);
      }
      if(o.shMesh){
        o.shMesh.scale.set(kBase, kBase, 1);
        o.shMesh.position.set(px+0.012*kBase, py-0.016*kBase, zEff-0.006);
        o.shMesh.visible = cliffLoom < 0.72;
      }
    });
  }

  /* 四幕机位：单调推近 35%（2.92 → 2.48 → 2.12 → 1.90） */
  const SCENES=[
    { name:'天门中断楚江开', line:0, dur:9,
      say:'天门中断楚江开。长江冲到两座山中间，把山撞开一道口子，水就从这道口子里奔出来。',
      pose:{ pitch:0.095, yaw:0, target:[0.00,0.92,-0.48], lim:[0.94,0.92],
             dist:[2.92,2.92], noFit:true },
      tint:[0.98,1.00,1.01], sailOn:0, eddyOn:0, sun:0.30 },

    { name:'碧水东流至此回', line:1, dur:9,
      say:'碧水东流至此回。绿色的江水一直往东流，到了东梁山脚下被挡住，只好折个弯，往北拐过去。',
      pose:{ pitch:0.125, yaw:0, target:[-0.24,0.60,-0.46], lim:[0.94,0.92],
             dist:[2.48,2.48], noFit:true },
      tint:[0.99,1.02,1.01], sailOn:0, eddyOn:1, sun:0.28 },

    { name:'两岸青山相对出', line:2, dur:9,
      say:'两岸青山相对出。船一直往前开，两边的青山就一座接一座迎面站出来，越来越大。',
      pose:{ pitch:0.065, yaw:0, target:[0.00,0.96,-0.46], lim:[0.94,0.92],
             dist:[2.12,2.12], noFit:true },
      tint:[1.00,1.01,1.00], sailOn:0, eddyOn:0, sun:0.34 },

    { name:'孤帆一片日边来', line:3, dur:10,
      say:'孤帆一片日边来。太阳那边，一片白帆正顺着江往这边来。',
      pose:{ pitch:0.045, yaw:0, target:[0.02,0.98,-0.48], lim:[0.94,0.92],
             dist:[1.90,1.90], noFit:true },
      tint:[1.02,0.99,0.95], sailOn:1, eddyOn:0, sun:0.52 },
  ];

  let curScene=-1;
  const tn={r:1,g:1,b:1}, tt={r:1,g:1,b:1};
  let sailS=0, sailTO=0;
  let eddyS=0, eddyTO=0;
  let sunNow=0.30, sunTO=0.30;
  let sceneT0=0;

  function camToScene(sc, dur){
    if(!E.getPoem() || E.getPoem().id!=='wangtianmen') return;
    const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
    fitCamera(sc.pose);
    const to={pos:camera.position.clone(), tgt:baseTarget.clone()};
    if(!dur || STILL) return;
    applyPose(from.pos, from.tgt);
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
    tt.r=sc.tint[0]; tt.g=sc.tint[1]; tt.b=sc.tint[2];
    sailTO=sc.sailOn?1:0;
    eddyTO=sc.eddyOn?1:0;
    sunTO=sc.sun||0.30;
    sceneT0=(T_FIX!==null?T_FIX:performance.now()+SEEK);
    if(first || opt.instant){
      tn.r=tt.r; tn.g=tt.g; tn.b=tt.b;
      sailS=sailTO; eddyS=eddyTO; sunNow=sunTO;
      camToScene(sc, 0);
    }else{
      camToScene(sc, sceneFlyDur(sc));
    }
    if(E.getActive() && E.getActive().onSceneChange) E.getActive().onSceneChange(i);
    return i;
  }

  function update(now){
    const kk=STILL?1:0.065;
    tn.r=lerp(tn.r,tt.r,kk); tn.g=lerp(tn.g,tt.g,kk); tn.b=lerp(tn.b,tt.b,kk);
    sailS=lerp(sailS,sailTO,kk);
    eddyS=lerp(eddyS,eddyTO,kk);
    sunNow=lerp(sunNow,sunTO,kk);
    const si=Math.max(curScene,0);
    const elapsed=Math.max(0, now - sceneT0);

    /* 1) 幕 1「中断 / 开」：前 2.4 秒双崖从合拢（1）豁然劈开到（0） */
    if(si===0){
      const p1=STILL?1:Math.min(1, elapsed/2400);
      const e1=1 - Math.pow(1-p1, 3);          // easeOutCubic：起手有撞开的冲劲，末段稳住
      cliffSplit = 1 - e1;
    }else{
      cliffSplit = lerp(cliffSplit, 0, kk);
    }

    /* 2) 幕 3「两岸青山相对出」：8.6 秒全程真 3D Z 轴穿峡（前崖掠过退到身后 + 后两重青山接力迎面而出） */
    const targetLoom = (si===2) ? (STILL?0.55:Math.min(1, elapsed/8600)) : 0;
    /* 线性为主、略带缓入缓出：模拟船匀速往前开，8.6 秒全程不停顿！ */
    const eLoom = targetLoom*0.75 + (targetLoom*targetLoom*(3-2*targetLoom))*0.25;
    cliffLoom = (si===2) ? eLoom : lerp(cliffLoom, 0, kk);

    layout();

    /* 更新第 2/3 重接力青山（真实 3D Z 轴由远及近迎面冒出） */
    const showPass = (si===2) || cliffLoom > 0.02;
    passGroup.visible = showPass;
    if(showPass){
      const C=camera.position;
      const denom=(ZREF-C.z)||-1;
      const kRef=(-0.48 - C.z)/denom;
      passCliffs.forEach(pc=>{
        const uRaw = Math.max(0, Math.min(1, (cliffLoom - pc.tDelay)/(1 - pc.tDelay)));
        const zCur = pc.zStart + (pc.zEnd - pc.zStart)*uRaw;
        /* 越远越带青白晨雾色，驶近后显出浓郁青翠本色 */
        const mistK = Math.max(0, Math.min(1, (-0.48 - zCur)/1.45));
        const px = C.x + (pc.xOff - C.x)*kRef;
        const py = C.y + (pc.yOff - C.y)*kRef;
        pc.mesh.position.set(px, py, zCur);
        pc.mesh.scale.set(kRef, kRef, 1);
        /* 刚从远处雾里探头时柔和淡入，不突兀跳出 */
        const fadeIn = Math.min(1, uRaw * 4.0);
        const fadeAct = (si===2) ? 1 : Math.min(1, cliffLoom * 3.0);
        pc.mat.opacity = fadeIn * fadeAct;
        pc.mat.color.setRGB(
          tn.r*(1 + 0.16*mistK),
          tn.g*(1 + 0.18*mistK),
          tn.b*(1 + 0.22*mistK)
        );
      });
    }

    /* 3) 幕 2「碧水东流至此回」：3 条弯曲纸雕水脉缎带无缝奔流 + 左崖脚分层白浪起伏 */
    const showFlow = eddyS > 0.01;
    flowGroup.visible = showFlow;
    if(showFlow){
      const tFlow = STILL ? 4200 : now;
      flowRibbons.forEach((rb, idx)=>{
        /* 负向滚 offset.x = 水纹沿丝带从 u=0(右中江面) 奔流向 u=1(撞崖折弯向北) */
        rb.tex.offset.x = STILL ? -0.35 : -((tFlow * rb.spd) % 1);
        const pulse = STILL ? 1 : (0.88 + 0.12*Math.sin(tFlow*0.0018 + idx*1.5));
        rb.mat.opacity = eddyS * rb.op * pulse;
      });
      foamCrests.forEach(fc=>{
        const w = STILL ? 0.5 : (0.5 + 0.5*Math.sin(tFlow*0.0032 + fc.ph));
        fc.mesh.position.set(fc.x, fc.y + 0.012*w, 0.004);
        fc.mesh.scale.set(0.92 + 0.16*w, 0.78 + 0.36*w, 1);
        fc.mat.opacity = eddyS * (0.45 + 0.42*w);
      });
    }

    /* 4) 各层动效更新 */
    layerObjs.forEach(o=>{
      const k=o.def.key;
      if(k==='sunGlow'){
        /* 幕 1 开门瞬间晨光涌出；幕 4 日边来晨光盛放 */
        const openBurst = (si===0) ? (0.45 + 0.55*(1-cliffSplit)) : 1.0;
        const breathe = STILL?1:(0.90+0.10*Math.sin(now*0.0009));
        o.mat.opacity = Math.min(0.85, sunNow * openBurst * breathe);
        const sScale = (si===3?1.22:1.0) * (si===0?(0.65+0.35*(1-cliffSplit)):1.0);
        o.mesh.scale.multiplyScalar(sScale);
        return;
      }
      if(k==='mist'){
        o.mat.opacity=STILL?0.38:(0.32+0.10*Math.sin(now*0.0006));
        if(o.tex) o.tex.offset.x=STILL?0.12:((now*0.000028)%1);
        return;
      }
      if(k==='glint'){
        /* 幕 1「楚江开」和幕 3「船穿峡口」水流加速感更强 */
        const speed = (si===2) ? 0.00034 : ((si===0) ? 0.00024 : 0.00016);
        o.mat.opacity=STILL?0.36:(0.30+0.12*Math.sin(now*0.0008+0.9));
        if(o.tex){
          o.tex.offset.y=STILL?0:((now*speed)%1);
          o.tex.offset.x=STILL?0:(0.03*Math.sin(now*0.00045));
        }
        return;
      }
      if(k==='sail'){
        o.mat.opacity=sailS;
        o.mesh.visible=sailS>0.01;
        /* 幕 4「孤帆一片日边来」：从最远朝阳水天相接处（y=0.68, scale=0.09）
           一路破光摇曳驶近至江心（y=0.43, scale=0.84），初段泛金白剪影光！ */
        const pr=STILL?1:Math.min(1, elapsed/6600);
        const e=pr*pr*(3-2*pr);
        const bob=STILL?0:(0.009*Math.sin(now*0.0024));
        const sx=0.03 * e;
        const sy=0.68 - 0.25*e + bob;
        const sc=0.09 + 0.75*e;
        o.mesh.position.set(sx, sy, 0);
        o.mesh.scale.set(sc, sc, 1);
        o.mesh.rotation.z=STILL?0:(0.028*Math.sin(now*0.0021+0.5));
        /* 远处逆着朝阳偏金白，驶近后显出温润纸雕本色 */
        const sunRim=1 - e;
        o.mat.color.setRGB(1.02 + 0.22*sunRim, 0.99 + 0.16*sunRim, 0.94 + 0.04*sunRim);

        /* 3 道动态向后扩散的 V 形白浪尾迹 */
        const tW = STILL ? 4200 : now;
        wakeRings.forEach(wr=>{
          const wu=((tW/1900) + wr.phase) % 1;
          wr.mesh.position.set(0.01, 0.015 + 0.06*wu, -0.003);
          const ws=0.65 + 0.95*wu;
          wr.mesh.scale.set(ws, ws*0.85, 1);
          wr.mat.opacity=sailS * (1-wu) * 0.72 * Math.min(1, wu*5);
        });
        return;
      }
      if(k==='wave' && !STILL){
        const wAmp=(si===0||si===2)?0.012:0.007;
        o.mesh.position.y = wAmp*Math.sin(now*0.0020);
      }
      if((k==='cliffL' || k==='cliffR') && si===2){
        o.mat.opacity = cliffLoom > 0.82 ? Math.max(0, 1 - (cliffLoom - 0.82)/0.18) : 1;
      }else if(k==='cliffL' || k==='cliffR'){
        o.mat.opacity = 1;
      }
      o.mat.color.setRGB(tn.r, tn.g, tn.b);
    });

    spotsArr.forEach(sp=>{
      const need=SPOTS_TM[sp.userData.key].act||0;
      sp.visible = si>=need;
    });
  }

  const SPOTS_TM={
    gap:{pos:[0.00,1.02,-0.34], act:0, tag:'纸雕 · 天门', name:'两山之间那道口子',
      cam:{tgt:[0.00,0.92,-0.48], dist:2.92, pitch:0.095},
      desc:'看这两座山：它们本来是一整条山脉，被长江从中间**撞开**了，才立成左右两扇"门"。所以叫天门——不是山长得像门，是水在这儿开了个门。'},
    river:{pos:[-0.64,0.44,-0.34], act:1, tag:'纸雕 · 楚江', name:'水在这里拐弯',
      cam:{tgt:[-0.24,0.60,-0.46], dist:2.48, pitch:0.125},
      desc:'注意左崖脚下奔流而来的白色水纹：江水撞到山脚激起浪花，只能**折向北**——这就是「至此回」。回不是打转，是改道。'},
    cliff:{pos:[-0.86,1.16,-0.34], act:0, tag:'纸雕 · 青山', name:'陡得能削人',
      cam:{tgt:[0.00,0.96,-0.46], dist:2.12, pitch:0.065},
      desc:'这两座山其实不高：东梁山 81 米，西梁山 65 米。可船往前一穿，它们**贴着水迎面立起来**——山不在高，站在江边才显得险。'},
    sail:{pos:[0.22,0.64,-0.34], act:3, tag:'纸雕 · 孤帆', name:'一点白',
      cam:{tgt:[0.02,0.98,-0.48], dist:1.90, pitch:0.045},
      desc:'整幅画就这一处白。从朝阳金光里一点点驶出来，四周全是青的、碧的，只有这片白帆破浪而来。'}
  };
  const spotsArr=[];
  Object.keys(SPOTS_TM).forEach(k=>{
    const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true,
        depthTest:true, depthWrite:false}));
    sp.scale.setScalar(0.052);
    sp.position.set(...SPOTS_TM[k].pos);
    sp.userData.key=k;
    sp.userData.sz=0.052;
    root.add(sp);
    spotsArr.push(sp);
    SPOTS_TM[k].sprite=sp;
  });

  return {
    id:'wangtianmen',
    root, layers:layerObjs,
    layout,
    scenes:SCENES,
    setScene,
    sceneIndex(){ return curScene; },
    spots:spotsArr, spotsMap:SPOTS_TM,
    update,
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

    return buildWangtianmen();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;
function drawGroundW(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0.00,'#2e887a');   // 精准接新图底部翡翠江水色
  g.addColorStop(0.28,'#26776c');
  g.addColorStop(0.62,'#1e645c');
  g.addColorStop(1.00,'#174e49');
  x.fillStyle=g; x.fillRect(0,0,W,H);

  /* 中轴朝阳金色倒影水路 */
  const s=x.createLinearGradient(W*0.30,0,W*0.70,0);
  s.addColorStop(0.00,'rgba(255,228,142,0)');
  s.addColorStop(0.35,'rgba(255,232,150,0.16)');
  s.addColorStop(0.50,'rgba(255,240,172,0.34)');
  s.addColorStop(0.65,'rgba(255,232,150,0.16)');
  s.addColorStop(1.00,'rgba(255,228,142,0)');
  x.fillStyle=s; x.fillRect(0,0,W,H);

  /* 分层纸雕波浪横纹 */
  for(let i=0;i<320;i++){
    const t=Math.random(), py=H*Math.pow(t,0.65);
    const px=rnd(-W*0.04, W*1.04);
    const len=W*nrnd(0.03,0.14)*(0.4+t);
    const inSun=Math.abs(px+len*0.5-W*0.5)<W*0.16;
    x.strokeStyle=inSun && Math.random()<0.62
      ? 'rgba(255,238,168,'+nrnd(0.16,0.38).toFixed(3)+')'
      : (Math.random()<0.50
        ? 'rgba(12,56,52,'+nrnd(0.12,0.24).toFixed(3)+')'
        : 'rgba(182,232,218,'+nrnd(0.08,0.18).toFixed(3)+')');
    x.lineWidth=Math.max(1.2, H*0.002*(0.5+t*1.8));
    x.beginPath();
    x.moveTo(px,py);
    x.quadraticCurveTo(px+len*0.5, py+nrnd(-1,1)*H*0.005, px+len, py);
    x.stroke();
  }

  /* 纸帘纹 */
  x.strokeStyle='rgba(220,235,220,.035)';
  for(let y=0;y<H;y+=rnd(2.6,4.8)){
    x.lineWidth=rnd(0.6,1.2);
    x.beginPath(); x.moveTo(0,y); x.lineTo(W,y+nrnd(-1,1)); x.stroke();
  }
  return c;
}
    return drawGroundW;
  }

  window.__ZSSR_REGISTER__("wangtianmen", {
    id: "wangtianmen",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
