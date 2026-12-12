/* 纸上山河 · 独立诗模块：暮江吟（四年级上 · 白居易） */
(function(){
  const ASSETS = {
  "TEX_MJ_SKY": "./poems/mujiang/assets/tex_mj_sky.webp",
  "TEX_MJ_RIDGE": "./poems/mujiang/assets/tex_mj_ridge.webp",
  "TEX_MJ_WATER": "./poems/mujiang/assets/tex_mj_water.webp",
  "TEX_MJ_RED": "./poems/mujiang/assets/tex_mj_red.webp",
  "TEX_MJ_SHORE": "./poems/mujiang/assets/tex_mj_shore.webp"
};
  const VOICES = {
  "一道残阳铺水中": "./poems/mujiang/voice/v01.mp3",
  "半江瑟瑟半江红": "./poems/mujiang/voice/v02.mp3",
  "可怜九月初三夜": "./poems/mujiang/voice/v03.mp3",
  "露似真珠月似弓": "./poems/mujiang/voice/v04.mp3",
  "暮江吟唐代白居易": "./poems/mujiang/voice/v05.mp3",
  "露似真珠": "./poems/mujiang/voice/v06.mp3",
  "月似弓": "./poems/mujiang/voice/v07.mp3",
  "一道残阳铺水中太阳快落了光不是照在水上是整片摊开铺在水面上": "./poems/mujiang/voice/v08.mp3",
  "半江瑟瑟半江红同一条江左边照到落日是红的右边落在山的影子里是青的": "./poems/mujiang/voice/v09.mp3",
  "可怜九月初三夜可爱的是九月初三这个晚上天一黑整条江都换了颜色": "./poems/mujiang/voice/v10.mp3",
  "露似真珠月似弓草叶上的露水圆得像珍珠天边那弯新月细得像一把弓": "./poems/mujiang/voice/v11.mp3",
  "一道残阳铺水中。": "./poems/mujiang/voice/v12.mp3",
  "半江瑟瑟半江红。": "./poems/mujiang/voice/v13.mp3",
  "可怜九月初三夜。": "./poems/mujiang/voice/v14.mp3",
  "露似真珠。": "./poems/mujiang/voice/v15.mp3",
  "月似弓。": "./poems/mujiang/voice/v16.mp3",
  "暮江吟。唐代，白居易。": "./poems/mujiang/voice/v17.mp3",
  "一道残阳铺水中。太阳快落了，光不是照在水上，是整片摊开、铺在水面上。": "./poems/mujiang/voice/v18.mp3",
  "半江瑟瑟半江红。同一条江，左边照到落日，是红的；右边落在山的影子里，是青的。": "./poems/mujiang/voice/v19.mp3",
  "可怜九月初三夜。可爱的是九月初三这个晚上——天一黑，整幅颜色就换了。": "./poems/mujiang/voice/v20.mp3",
  "露似真珠月似弓。草叶上的露水，圆得像珍珠；天边那弯新月，细得像一把弓。": "./poems/mujiang/voice/v21.mp3"
};

  const META = Object.assign({
    id:'mujiang', title:'暮江吟', author:'白居易', seal:'易',
    /* 这一首走 three.js 主引擎（和前三首同一套书、同一套灯）。
       曾经试过用 CSS3D 搭，结果是一屏幕平涂色块 —— 因为没有书、没有桌、
       也没有"纸片投影落在下层纸上"这件事，而那才是纸雕的立体感本身。 */
    lines:['一道残阳铺水中','半江瑟瑟半江红','可怜九月初三夜','露似真珠月似弓'],
    /* 视线压得比前三首都平：这首诗的主角是**贴在水面上**的一道斜光，
       俯角一大，水面就被压扁了，"铺"字读不出来。target 抬到地平线高度。 */
    pose:{ pitch:0.17, yaw:0, target:[0,0.86,0.02], lim:[0.86,0.92], dist:[4.30,4.00] },
    /* 黄昏：主光从**左边**（落日方向）低角度打进来，
       影子往右后拖 —— 和画里那条向右下铺开的光带同一个方向。 */
    light:{ key:0xffd7ac, keyI:1.62, keyPos:[-2.8,2.7,2.6],
            hemiSky:0xa9b5c6, hemiGnd:0x424c44, hemiI:1.02,
            fill:0x9fb2c0, fillI:0.48, rim:0xffcda0, rimI:0.56 },
    hasTour:true                 // 四站讲解 + 四个部件热点（曾经漏配，按钮整个不出现）
  }, {
    grade: "四年级上",
    gradeNum: 4
  });

  const TOUR = [
    {key:'band', act:0, line:0, title:'「铺」是一个动词', sub:'一道残阳铺水中',
     body:'先别读整句，只盯住这个「铺」字。太阳快落了，光已经弱到照不亮东西，可它没有灭——它摊开了。顺着这道橙看：从左边山脊一路斜下来，到水面之后是**平着**过去的，不是从上往下砸。为什么能铺？这时候太阳压得极低，光几乎贴着地面走，水面又平，落上去只能摊成一片。一个「铺」字，把高度、角度、水面三件事同时说完了。',
     cam:{tgt:[-0.20,0.75,-0.60], dist:2.60, pitch:0.09, yaw:0}},
    {key:'band', act:1, line:1, title:'一条江，两种颜色', sub:'半江瑟瑟半江红',
     body:'退远一点，让整条江都进画面。它被分成了两半：靠我们这边是青绿的，靠对岸是暗红的——分界线不是直的，是山的影子压下来的轮廓。同一个水面，为什么两种颜色？因为红的那半还照得到落日的余光，青的那半已经沉进山的背影里。顺便说，「瑟瑟」不是"发抖"，是青绿色的玉。七个字里，他把"受光"和"背光"写成了一块玉和一片红。',
     cam:{tgt:[0.05,0.60,-0.45], dist:5.10, pitch:0.20, yaw:0}},
    {key:'moon', act:2, line:2, title:'天是自己黑下来的', sub:'可怜九月初三夜',
     body:'这一句什么都没写——没有江，没有露，没有月，只有"九月初三"这个日子和"夜"这个时间。诗人在这里停了一下，让天自己黑下来。看画面：颜色一层层退，先退暖，再退亮，最后只剩蓝灰。这是全诗的转轴，前面是傍晚，后面是夜里，中间就靠这七个字把时间推过去。',
     cam:{tgt:[0.10,1.05,-0.60], dist:2.70, pitch:0.05, yaw:0}},
    {key:'dew', act:3, line:3, title:'两个比喻，两样小东西', sub:'露似真珠月似弓',
     body:'最后一句是两个比喻并排放着，中间没有一个形容词。露水像珍珠——因为它圆、它亮、能把光收在里面；月亮像弓——因为初三的月只剩一牙，弯着，细细的。留意这两样都很小、都很短：露水天亮就干，月牙一会儿就落。他看完一整个黄昏，最后落在两个马上要消失的东西上。所以这首诗厉害的不是写景，是他知道什么值得看。',
     cam:{tgt:[0.22,0.82,-0.55], dist:5.30, pitch:0.16, yaw:0}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp, shadePoemCard,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, QS, W_PAGE, D_PAGE,
      setLightTarget, texComposite
    } = E;
  const TEX_MJ_SKY=ASSETS.TEX_MJ_SKY;
  const TEX_MJ_RIDGE=ASSETS.TEX_MJ_RIDGE;
  const TEX_MJ_WATER=ASSETS.TEX_MJ_WATER;
  const TEX_MJ_RED=ASSETS.TEX_MJ_RED;
  const TEX_MJ_SHORE=ASSETS.TEX_MJ_SHORE;

function buildMujiang(){
  const root=new T.Group();
  root.name='poem:mujiang';
  book.add(root);

  /* 生图 1536x1024 等比映射到 2.26 宽。地平线因此落在 0.90（原图 40% 处）。 */
  const HORIZON=1.012;
  const CW=2.54;

  /* z 从 -0.74 排到 -0.40：纸雕的纵深得留，九片全挤在一个平面就成一张贴纸。
     每层再按 (D-z) 反比放大，把透视吃掉的几个百分点补回来 —— 不补的话，
     斜坡那条边在近层会比远层偏出七八像素，一眼看出"没贴准"。 */
  /* 宽度一个都不许动（试过，撤回了）：
     天空那张切片不是"空天"，它是**底卡** —— 太阳、月亮、远山、芦苇、红坡
     都已经烤在它的像素里，上面那几片只是把同样的区域再盖一遍。
     把底卡放大 6%，烤在图里的月亮就会比盖它的那片纸大出一圈，
     屏幕上是"两个月亮"、两道山脊。所以九片的尺寸只能来自同一张原图的裁切。 */
  /* 这里只剩三片：
     ① base —— 整幅底卡（天空+远山+水面拼回去，没有内部接缝）
     ② red  —— 红坡（连芦苇、橙光带一起，它的右缘是坡的真实轮廓）
     ③ shore—— 右下滩涂
     之前是九片，另外六片（月牙/太阳/露珠/远山/水面/天空）各自独立，
     结果是"九块尺寸不一的板"，接缝全是直尺裁出来的。 */
  const LAYERS=[
    {key:'base', z:-0.740, w:2.540, h:1.786, dx:+0.000, dy:0.000, delay:0.02,
     parts:[{src:TEX_MJ_WATER, bottom:1024},
            {src:TEX_MJ_RIDGE, bottom:440},
            {src:TEX_MJ_SKY,   bottom:430}]},
    {key:'red',   z:-0.520, w:1.521, h:1.197, dx:-0.509, dy:0.000, delay:0.24, img:TEX_MJ_RED,   sh:0.34},
    {key:'shore', z:-0.440, w:1.316, h:0.635, dx:+0.612, dy:0.000, delay:0.40, img:TEX_MJ_SHORE, sh:0.30},
  ];


  const layerObjs=[];
  const ZREF=-0.56;      // 参考平面：z 正好等于它的那一层（水面）内容 1:1
  LAYERS.forEach(def=>{
    /* 生图切片用 1000 长边 —— 640 那档纸纹就糊了，质感全在这上头。
       末尾的 true = 底边做"接页"：压暗 + 不齐的剪口。三片纸的底
       才不会在书页上拼成一条笔直的横杠。 */
    const tx = def.parts ? texComposite(def.parts, 1000, true)
                         : texFromImage(def.img, def.w, def.h, false, 1000, true);
    /* MeshBasic：颜色直出。fade 层（太阳/月牙/露珠）四周渐隐，
       alphaTest 一高就切成硬方框，所以给它压到 0.01。 */
    const mat = new T.MeshBasicMaterial({map:tx, transparent:true,
        alphaTest: def.fade?0.01:0.22, side:T.DoubleSide, color:0xffffff});
    /* toneMapped=false：渲染器全局 exposure 1.18 会把这张"成片"整体提亮 18%，
       砖红被推成粉红、暗部浮起来。这九片必须原样出 = 一个字节都不改。
       alphaTest 压到 0.22 而不是 0.38：斜边上的 1px 抗锯齿被硬阈值切掉
       会变成楼梯状锯齿 —— 纸剪的边是斜的，一有台阶就露馅。 */
    const geo=new T.PlaneGeometry(def.w, def.h);
    geo.translate(0, def.h/2, 0);
    const mesh=new T.Mesh(geo, mat);
    mat.toneMapped=false;
    /* 不投影：九片贴得太近，每片都在别人身上留影，叠成一片黑块。
       投影已经烤在图里了。 */
    mesh.castShadow=false; mesh.receiveShadow=false;
    mesh.userData.key=def.key;
    const holder=new T.Group();
    holder.add(mesh);
    root.add(holder);
    const obj={def, holder, mesh, mat, tex:tx};

    /* 层间影：每片纸压在下一层上，刀口外沿会落一道软影 ——
       真实体书里，"这里有层纸"全靠这道影让人看见。
       九片挤在 0.34 的纵深里，开真投影会叠成一团黑（踩过，整幅发黑），
       所以把这道影自己烤出来：轮廓模糊一遍刷成纯黑，贴在本层后面错开几毫米。 */
    if(def.sh){
      const shT=shadowTexFrom(def.img, def.w, def.h);
      const shM=new T.MeshBasicMaterial({map:shT, transparent:true, opacity:def.sh,
          depthWrite:false, side:T.DoubleSide});
      shM.toneMapped=false;
      const g2=new T.PlaneGeometry(def.w, def.h);
      g2.translate(0, def.h/2, 0);
      const shMesh=new T.Mesh(g2, shM);
      shMesh.userData.key=def.key+':sh';
      /* 不要设 renderOrder：影必须排在"它压着的那一层"之后画。
         three.js 对 transparent 按深度排序，影比本层远 6mm，
         自然就落在 天空→影→本层 这个正确次序上。设成负数会先画，
         然后被后面不透明的那层整个盖掉，等于白做。 */
      root.add(shMesh);
      obj.shMesh=shMesh;
    }
    layerObjs.push(obj);
  });

  /* =========================================================
     演出用的三片"滤镜纸"：夜色 / 月光 / 露珠
     ---------------------------------------------------------
     纸片是从生图切的，颜色已经烤死在像素里 —— 它们是 MeshBasic，
     **根本不吃灯**。所以"入夜"不能靠调灯（调了只会把书页和桌子调暗，
     纸上还是黄昏）。只能用一片半透明的夜色叠在纸雕前面，
     再把月亮和露珠那两处挖空，让它们留在亮处。
     这三片不是纸、不参与"立起/收回"，所以单独放 OV，
     也不进 E.getActive().layers（那套门/立起动画会把它们当纸片放倒）。
     ========================================================= */
  const ART_W=2.54, ART_H=1.786;
  /* 薄纱比画大 6%：它的边要在画外渐隐，不能压在画的轮廓上 */
  const VW=ART_W*1.06, VH=ART_H*1.06;
  const OV=[];
  function ovPlane(key, z, lx, ly, w, h, tex, opt){
    const m=new T.MeshBasicMaterial(Object.assign({
        map:tex, transparent:true, depthWrite:false, side:T.DoubleSide
      }, opt||{}));
    m.toneMapped=false;
    m.opacity=0;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h), m);
    mesh.userData.key=key;
    mesh.visible=false;
    root.add(mesh);
    const o={def:{key,z,lx,ly}, mesh, mat:m};
    OV.push(o);
    return o;
  }

  /* 夜色：上深下浅（天比水黑得快），四边渐隐，月亮/露珠两处挖洞 */
  const veilTex=(function(){
    const W=256, H=Math.round(256*VH/VW);
    const c=newCanvas(W,H), x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'rgba(14,20,40,0.66)');
    g.addColorStop(0.30,'rgba(18,26,48,0.54)');
    g.addColorStop(0.60,'rgba(20,30,52,0.46)');
    g.addColorStop(1.00,'rgba(10,16,30,0.56)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    /* 四边渐隐：薄纱的硬矩形边压在书页上就是一块"黑板框" */
    x.globalCompositeOperation='destination-in';
    const gx=x.createLinearGradient(0,0,W,0);
    gx.addColorStop(0,'rgba(0,0,0,0)'); gx.addColorStop(0.055,'#000');
    gx.addColorStop(0.945,'#000');      gx.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gx; x.fillRect(0,0,W,H);
    const gy=x.createLinearGradient(0,0,0,H);
    gy.addColorStop(0,'rgba(0,0,0,0)');    gy.addColorStop(0.035,'#000');
    gy.addColorStop(0.955,'#000');         gy.addColorStop(1,'rgba(0,0,0,0.85)');
    x.fillStyle=gy; x.fillRect(0,0,W,H);
    /* 两个洞：位置直接从"画上的坐标"换算，不手调 ——
       月亮 lx=0.822 ly=1.339，露珠 lx=-0.422 ly=0.2165 */
    const uOf=lx=>0.5+lx/VW;
    const vOf=ly=>0.5-(ly-ART_H/2)/VH;
    const hole=(u,v,rw)=>{
      const r=rw*W;
      x.globalCompositeOperation='destination-out';
      const gg=x.createRadialGradient(u*W,v*H,0,u*W,v*H,r);
      gg.addColorStop(0,'rgba(0,0,0,1)');
      gg.addColorStop(0.46,'rgba(0,0,0,0.92)');
      gg.addColorStop(1,'rgba(0,0,0,0)');
      x.fillStyle=gg;
      x.beginPath(); x.arc(u*W,v*H,r,0,6.2832); x.fill();
    };
    hole(uOf(0.822), vOf(1.339), 0.112);
    hole(uOf(-0.422), vOf(0.2165), 0.050);
    x.globalCompositeOperation='source-over';
    /* 必须走 sRGB 解码：夜色是"接近黑"的深蓝，按线性直出会被显示环节
       提亮成一层灰蓝雾，越叠越发白。 */
    return canvasTex(c);
  })();

  /* 月光：加法混合的一团暖白，让"月似弓"在夜色里亮起来 */
  const mGlowTex=(function(){
    const S=128, c=newCanvas(S,S), x=c.getContext('2d');
    const g=x.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
    g.addColorStop(0.00,'rgba(255,251,234,0.92)');
    g.addColorStop(0.26,'rgba(255,243,212,0.40)');
    g.addColorStop(0.60,'rgba(240,234,214,0.12)');
    g.addColorStop(1.00,'rgba(230,230,220,0)');
    x.fillStyle=g; x.fillRect(0,0,S,S);
    return canvasTex(c);
  })();

  /* 露珠：一小点冷白，越近核心越亮 —— 它会闪，不能是一颗贴上去的白点 */
  const dGlowTex=(function(){
    const S=64, c=newCanvas(S,S), x=c.getContext('2d');
    const g=x.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
    g.addColorStop(0.00,'rgba(255,255,255,0.98)');
    g.addColorStop(0.20,'rgba(248,252,255,0.62)');
    g.addColorStop(0.52,'rgba(214,232,240,0.16)');
    g.addColorStop(1.00,'rgba(200,220,230,0)');
    x.fillStyle=g; x.fillRect(0,0,S,S);
    return canvasTex(c);
  })();

  /* z 都排在红坡(-0.52)、滩涂(-0.44)前面：夜色要盖住**所有**纸片 */
  const veil =ovPlane('ov:veil', -0.372, 0.000, ART_H/2, VW, VH, veilTex, {});
  const mGlow=ovPlane('ov:moon', -0.366, 0.822, 1.339, 0.74, 0.74, mGlowTex,
                      {blending:T.AdditiveBlending});
  const dGlow=ovPlane('ov:dew',  -0.366,-0.422, 0.2165,0.30, 0.30, dGlowTex,
                      {blending:T.AdditiveBlending});


  /* —— 透视补偿：按"停下来的那个机位"算，机位一变就要重算 ——
     九片在 z 上分开 34cm，离相机远近不同，同一个世界坐标投到屏幕上差 3~4%。
     不补：远的那几片整体缩小，月亮、山脊、岸边在两张纸上错开十几像素，
     接缝处就露出一条双线（"两张纸没贴准"）。补反方向？误差翻倍。
     正确做法只有一个：把参考平面 z=ZREF 上的矩形，从相机投影到这一片的平面上。
     两平面平行，所以这是个纯粹的相似变换 —— 按 k=(z-Cz)/(ZREF-Cz) 放大，
     并以相机所在的 (Cx,Cy) 为中心往外推。相机在上方，所以是"往下、往外"扩，
     不是往上收；上一版 k 取的是倒数，方向整个相反。 */
  function layout(){
    const C=camera.position;
    const denom=(ZREF-C.z);
    if(Math.abs(denom)<0.001) return;      // 相机贴着参考平面，没意义
    layerObjs.forEach(o=>{
      const d=o.def;
      const k=(d.z-C.z)/denom;
      const px=C.x+(d.dx-C.x)*k, py=C.y+(d.dy-C.y)*k;
      o.holder.position.set(px, py, d.z);
      o.mesh.scale.set(k,k,1);
      if(o.shMesh){
        o.shMesh.scale.set(k,k,1);
        /* 光从左上前方来，影往右下后走：横 12mm、竖 -16mm、后 6mm。 */
        o.shMesh.position.set(px+0.012*k, py-0.016*k, d.z-0.006);
      }
    });
    /* 滤镜纸：从相机看，"base 那张卡上的某个位置"投到它自己的深度上。
       不能套上面那套公式 —— base 的 holder.y 每帧会被立起动画写回 0
       （它的底边必须压在书页上），所以基准只能从 base 的**实际**变换反推。
       这样薄纱、月光、露珠永远贴着画面上的月亮/露珠，换幕飞镜头也不会飘。 */
    if(OV.length && layerObjs.length){
      const b=layerObjs[0];
      const kb=b.mesh.scale.x, zb=b.def.z, bx=b.holder.position.x;
      OV.forEach(o=>{
        const d=o.def;
        const t=(C.z-d.z)/(C.z-zb);
        o.mesh.scale.set(kb*t, kb*t, 1);
        const wx=bx+d.lx*kb, wy=d.ly*kb;
        o.mesh.position.set(C.x+(wx-C.x)*t, C.y+(wy-C.y)*t, d.z);
      });
    }
  }
  layout();

  /* 接触影：纸雕是"站"在书页上的，底座会在纸面上压出一片向观众淡出的暗影。
     少了这片影，九层纸看起来是**插**进书页里的（用户原话）；有了它，
     顺带把九层底边那条横线也盖掉了 —— 那是"一块板"最强的一条证据。

     ⚠️ 不能贴一张平的水平面：书页是**带曲率**的（中缝下凹 10mm、两边翘起 16mm，
     见 groundMesh），平面放上去会被两端的纸面穿出来，只剩中缝那一条露在外头，
     看着像地上有一道黑杠。所以这里照抄 groundMesh 的位移公式，做了同一张曲面。 */
  (function(){
    const W=256, H=256;
    const c=newCanvas(W,H), x=c.getContext('2d');
    /* v=1（贴纸雕那一侧）最深，往观众方向渐隐 */
    const g=x.createLinearGradient(0,0,0,H);
    g.addColorStop(0.00,'rgba(0,0,0,0.58)');
    g.addColorStop(0.16,'rgba(0,0,0,0.40)');
    g.addColorStop(0.42,'rgba(0,0,0,0.17)');
    g.addColorStop(0.72,'rgba(0,0,0,0.05)');
    g.addColorStop(1.00,'rgba(0,0,0,0)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    /* 左右两端压掉：不然影会在书页上留下两道竖边，等于又造了一条假框 */
    x.globalCompositeOperation='destination-in';
    const gx=x.createLinearGradient(0,0,W,0);
    gx.addColorStop(0,'rgba(0,0,0,0)'); gx.addColorStop(0.10,'#000');
    gx.addColorStop(0.90,'#000');       gx.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gx; x.fillRect(0,0,W,H);
    x.globalCompositeOperation='source-over';
    const t=canvasTex(c,false);
    const m=new T.MeshBasicMaterial({map:t, transparent:true, depthWrite:false,
        side:T.DoubleSide});
    m.toneMapped=false;
    /* 尺寸照书页收：整跨页 2.60、页深 1.82，影比页小一圈，绝不压到桌面上去。
       ⚠️ 深度必须够到纸雕底边（z=-0.74）——原来是 1.26 深、中心在 0.17，
       只铺到 -0.46，纸雕和影子之间留下 28cm **没被压暗的书页**，
       在那条深影旁边亮成一条横带，看着像纸雕悬空。 */
    const GW=2.55, GD=1.62;
    const geo=new T.PlaneGeometry(GW, GD, 32, 20);
    /* 和 groundMesh 同一套位移：中缝下凹 + 两侧翘起，
       再整体抬 4mm 贴在纸面上。不这么做就会陷进纸里。 */
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){
      const px=pos.getX(i);
      const gutter=-0.010*Math.exp(-(px*px)/0.055);
      const lift=0.016*Math.pow(Math.abs(px)/W_PAGE,2.4);
      pos.setZ(i, gutter+lift);
    }
    geo.computeVertexNormals();
    const gp=new T.Mesh(geo, m);
    gp.rotation.x=-Math.PI/2;
    /* z 从 -0.81（纸雕底边后面）一路铺到 +0.81（页边前停住）：
       最深的一头要压在纸雕脚底下，不能留一条没压暗的缝 */
    gp.position.set(0, 0.004, 0.00);
    gp.userData.key='ground:sh';
    root.add(gp);
  })();

  /* =========================================================
     热点：纸雕部件（自由模式下点一下出卡片）
     ---------------------------------------------------------
     这是"讲解"的另一半。位置全部从画上坐标换算，用的就是夜色薄纱
     挖的那两个洞同一套数（月亮 0.822/1.339、露珠 -0.422/0.2165），
     不手调。z 只压到"对应那一层前面一点点"：太多会浮起来像贴纸，
     太少会被纸挡住点不着。
     ========================================================= */
  const SPOTS_MJ={
    /* cam：点开这张卡片时镜头停哪儿。四站都是 **dist≈2.6 的满幅特写** ——
       这个距离上纸雕盖满画框，四周看不到书页和桌面；
       目标点必须往画面中间拉（±0.2 以内），部件本身靠在框内偏一边来指认。 */
    sun:{pos:[-0.90,1.16,-0.705], tag:'纸雕 · 天光', name:'快要落下去的太阳',
      cam:{tgt:[-0.18,1.08,-0.60], dist:2.60, pitch:0.08},
      desc:'太阳已经贴到山脊上了。它不是一个亮圆点，是一片：光被雾气散开，边沿发虚。这就是「残阳」——不是正午的烈日，是快没了的那一点。'},
    band:{pos:[-0.40,0.59,-0.48], tag:'纸雕 · 光带', name:'铺在水上的那条光',
      cam:{tgt:[-0.20,0.75,-0.60], dist:2.60, pitch:0.09},
      desc:'「铺」是这句诗里唯一的动作。这道橙不挂在天上，也不落在地上，是斜着摊开、贴着水面一路铺过来的。水面一起一伏，这条光就跟着碎一下。'},
    moon:{pos:[0.82,1.34,-0.705], tag:'纸雕 · 月', name:'初三的月牙',
      cam:{tgt:[0.18,1.05,-0.60], dist:2.60, pitch:0.09},
      desc:'九月初三是新月刚过第三天，月亮只剩细细一牙，傍晚挂在西边，露个脸就沉下去。所以这一句写月，写的其实是「时间很短」——等露水起来，月亮已经快没了。'},
    dew:{pos:[-0.42,0.22,-0.42], tag:'纸雕 · 露', name:'叶尖上的露水',
      cam:{tgt:[-0.10,0.70,-0.50], dist:2.55, pitch:0.08},
      desc:'露水是入夜才有的东西。上一句还是黄昏，到这儿天已经凉透。一颗水珠挂在叶尖，圆得能把月光收进去——「真珠」不是夸它好看，是它真的圆成了一颗珠子。'}
  };
  const spotsArr=[];
  Object.keys(SPOTS_MJ).forEach(k=>{
    const s=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true,
        depthTest:true, depthWrite:false}));
    s.scale.setScalar(0.085);
    s.position.set(...SPOTS_MJ[k].pos);
    s.userData.key=k;
    root.add(s);
    spotsArr.push(s);
    SPOTS_MJ[k].sprite=s;
  });

  /* =========================================================
     四幕：这首诗是**一天走完**的，不是四个地方
     ---------------------------------------------------------
     一句一幕：残阳铺水 → 半江红青 → 入夜 → 露与月。
     纸片是生图切片，颜色烤死在像素里（MeshBasic 不吃灯），
     所以每一幕只动三样：**镜头**（眼睛站哪儿）、**夜色薄纱**（几点了）、
     **月光与露珠**（最后一句的两个主角）。这就是立体书换景的语言：
     纸不动，光和视角在动。
     ========================================================= */
  const SCENES=[
    { name:'残阳铺水', line:0, dur:9,
      say:'一道残阳铺水中。太阳快落了，光不是照在水上，是整片摊开、铺在水面上。',
      /* 第一幕是**建立镜头**：先让人认出"这是一本摊开的立体书"，再谈光。
         所以退到全书入框、四周还留一圈桌面（lim 0.76 = 书只占画框四分之三）。
         ⚠️ 别用 noFit+近机位去"贴那条光带"：纸雕是满幅的一张平面，
         一近就整屏都是画，书和桌子全不见，"立体书"当场退化成一张海报。
         （dist 给 3.40 只是下限，真正定距的是 lim —— fit 循环会一路退到角入框。） */
      /* 朗读第 1 幕：**放行出框**，贴到那道橙光上。
         lim 原来 0.86，实测被顶到 5.79 米 —— 光带只剩一条细线，
         "铺"这个字讲不出来（铺是要看出它**平着**过去）。
         lim 放到 1.14 后距离落到 4.30，光带的水面段才进得来。 */
      pose:{ pitch:0.100, yaw:0, target:[-0.40,0.70,-0.46], lim:[1.30,1.36],
             dist:[3.60,3.50] },
      light:{ key:0xffc07a, keyI:2.35, keyPos:[-3.2,1.5,2.6],
              hemiSky:0xc2a688, hemiGnd:0x3e372b, hemiI:1.08,
              fill:0x9fb2c0, fillI:0.50, rim:0xff9440, rimI:1.05 },
      veil:0.00, moon:0.00, dew:0.00 },

    { name:'半江红', line:1, dur:9,
      say:'半江瑟瑟半江红。同一条江，左边照到落日，是红的；右边落在山的影子里，是青的。',
      /* 收紧一档：这一句讲"对照"，红与青必须同框，所以整幅都要在，
         但不留桌面 —— lim 0.90 让书顶到画框边。 */
      pose:{ pitch:0.200, yaw:0, target:[0.02,0.90,-0.10], lim:[0.92,0.90],
             dist:[3.40,3.40] },
      light:{ key:0xffd7ac, keyI:1.95, keyPos:[-2.8,2.7,2.6],
              hemiSky:0xa9b5c6, hemiGnd:0x424c44, hemiI:1.02,
              fill:0x9fb2c0, fillI:0.48, rim:0xffcda0, rimI:0.62 },
      veil:0.16, moon:0.00, dew:0.00 },

    { name:'九月初三夜', line:2, dur:9,
      say:'可怜九月初三夜。可爱的是九月初三这个晚上——天一黑，整条江都换了颜色。',
      /* 机位压到几乎平视、视点抬到天上：天黑要**先从天上看出来**。
         平视会把纸雕上沿以上"让"进画面，所以必须让 fit 兜底（去掉 noFit）：
         它会一路退到 y=1.52 那个角刚好入框，画框顶就停在纸雕内侧。
         原来 2.65 + noFit 直接越过了纸雕上沿 —— 右边 40% 是深棕桌面，
         纸雕右缘在画面中部切一条硬竖线，像是贴在墙上的一张画（踩过）。 */
      pose:{ pitch:0.095, yaw:0, target:[0.14,1.04,-0.30], lim:[0.94,0.93],
             dist:[3.40,3.40] },
      light:{ key:0x93a9cc, keyI:0.98, keyPos:[1.9,3.6,2.2],
              hemiSky:0x3d4c68, hemiGnd:0x1b2320, hemiI:0.66,
              fill:0x6b7f9a, fillI:0.34, rim:0xbfd4f5, rimI:0.44 },
      veil:0.80, moon:0.42, dew:0.16 },

    { name:'露似真珠', line:3, dur:10,
      say:'露似真珠月似弓。草叶上的露水，圆得像珍珠；天边那弯新月，细得像一把弓。',
      /* 收尾退回收景：露在左下、月在右上，一句诗要同时装下这两样，
         所以比第三幕松一档（lim 0.86），把整幅连同书边一起交代完。 */
      pose:{ pitch:0.175, yaw:0, target:[0.06,0.80,-0.14], lim:[0.84,0.82],
             dist:[3.40,3.40] },
      light:{ key:0x9fb4d8, keyI:0.82, keyPos:[2.2,3.8,2.0],
              hemiSky:0x35435c, hemiGnd:0x18201d, hemiI:0.58,
              fill:0x5f7590, fillI:0.30, rim:0xcfe0ff, rimI:0.52 },
      veil:1.00, moon:0.62, dew:0.95, flick:1 }
  ];

  let curScene=-1;
  const actNow={veil:0,moon:0,dew:0}, actTO={veil:0,moon:0,dew:0,flick:0};

  /* 镜头跟着幕走：把这一幕的 pose 交给 E.getPoem().pose（之后的 resize 也用它），
     让 fitCamera 算出该停在哪，再从当前位置插值过去。 */
  function camToScene(sc, dur){
    if(!E.getPoem() || E.getPoem().id!=='mujiang') return;
    const from={pos:camera.position.clone(), tgt:baseTarget.clone()};
    fitCamera(sc.pose);
    const to={pos:camera.position.clone(), tgt:baseTarget.clone()};
    if(!dur || STILL) return;
    applyPose(from.pos, from.tgt);          // 退回旧位，交给插值，不闪帧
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
    /* 换幕连灯一起换：同一叠纸，傍晚和夜里必须是两种光 */
    if(sc.light) setLightTarget(sc.light);
    actTO.veil=sc.veil||0; actTO.moon=sc.moon||0;
    actTO.dew=sc.dew||0;   actTO.flick=sc.flick||0;
    if(first || opt.instant){
      /* 第一次进这首 / 截图直接跳幕：不许插值，一帧就要到位 */
      actNow.veil=actTO.veil; actNow.moon=actTO.moon; actNow.dew=actTO.dew;
      camToScene(sc, 0);
    }else{
      camToScene(sc, sceneFlyDur(sc));
    }
    if(E.getActive() && E.getActive().onSceneChange) E.getActive().onSceneChange(i);
    return i;
  }

  /* 暮江吟的 update 只做两件事：**每帧重算透视补偿**（机位一直在动），
     以及把薄纱/月光/露珠插值到这一幕的目标值。 */
  function update(now){
    const t=now*0.001;
    /* 换幕要飞镜头、拖拽会转视角、改窗口会重新 fit —— 相机每帧都可能变。
       补偿只在"当前机位"成立，所以必须每帧算；算一次的话，
       镜头一动三片纸就错开（双线、双月，踩过）。 */
    layout();
    const kk=STILL?1:0.055;
    actNow.veil=lerp(actNow.veil,actTO.veil,kk);
    actNow.moon=lerp(actNow.moon,actTO.moon,kk);
    actNow.dew =lerp(actNow.dew, actTO.dew, kk);
    veil.mat.opacity=actNow.veil;
    veil.mesh.visible=actNow.veil>0.004;
    /* 月光极轻地明灭：纸是静的，光是会喘的 */
    mGlow.mat.opacity=actNow.moon*(STILL?1:(1+0.055*Math.sin(t*0.85)));
    mGlow.mesh.visible=actNow.moon>0.004;
    /* 露珠是"一点光"，亮度必须有起伏，否则就是一颗贴上去的白点 */
    const tw=STILL?1:(0.55+0.45*Math.pow(0.5+0.5*Math.sin(t*1.9),3));
    dGlow.mat.opacity=actNow.dew*(actTO.flick?tw:1);
    dGlow.mesh.visible=actNow.dew>0.004;
    shadePoemCard(actNow.veil);
  }

  return {
    id:'mujiang',
    root, layers:layerObjs,
    /* 机位一变（换诗、改窗口大小）就得重算透视补偿，否则三片又错开 */
    layout,
    scenes:SCENES,
    setScene,
    sceneIndex(){ return curScene; },
    /* 渲染循环每帧会做 E.getActive().spots.forEach —— 不给数组会直接抛错 */
    spots:spotsArr, spotsMap:SPOTS_MJ,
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

    return buildMujiang();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;
function drawGroundM(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  const g=x.createLinearGradient(0,H*0.05,0,H);
  g.addColorStop(0,'#5a6156');
  g.addColorStop(0.42,'#485045');
  g.addColorStop(1,'#363d34');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  // 沙砾
  for(let i=0;i<W*H/900;i++){
    const px=rnd(0,W), py=rnd(0,H);
    x.fillStyle=Math.random()<.5?'rgba(186,176,148,.15)':'rgba(38,44,36,.16)';
    x.fillRect(px,py,rnd(1,2.4),rnd(1,2.0));
  }
  // 水退下去的湿痕
  for(let k=0;k<11;k++){
    const y=rnd(H*0.08,H);
    x.strokeStyle='rgba(124,146,132,'+nrnd(.05,.13).toFixed(3)+')';
    x.lineWidth=nrnd(3,11);
    x.beginPath(); x.moveTo(-10,y);
    x.bezierCurveTo(W*.3,y+nrnd(-9,9), W*.7,y+nrnd(-9,9), W+10,y+nrnd(-7,7));
    x.stroke();
  }
  // 帘纹：让它还是"一页纸"
  x.strokeStyle='rgba(120,110,90,.045)';
  for(let y=0;y<H;y+=rnd(2.4,4.6)){
    x.lineWidth=rnd(0.6,1.4);
    x.beginPath(); x.moveTo(0,y); x.lineTo(W,y+nrnd(-1,1)); x.stroke();
  }
  return c;
}
    return drawGroundM;
  }

  window.__ZSSR_REGISTER__("mujiang", {
    id: "mujiang",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
