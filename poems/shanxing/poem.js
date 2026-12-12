/* 纸上山河 · 独立诗模块：山行（三年级上 · 杜牧） */
(function(){
  const ASSETS = {
  "TEX_SX_BASE": "./poems/shanxing/assets/tex_sx_base.webp",
  "TEX_SX_FRONTL": "./poems/shanxing/assets/tex_sx_frontl.webp",
  "TEX_SX_FRONTR": "./poems/shanxing/assets/tex_sx_frontr.webp",
  "TEX_SX_MAPLE": "./poems/shanxing/assets/tex_sx_maple.webp",
  "TEX_SX_MAPLE_B": "./poems/shanxing/assets/tex_sx_maple_b.webp",
  "TEX_SX_MAPLE_C": "./poems/shanxing/assets/tex_sx_maple_c.webp",
  "TEX_SX_MAPLE_D": "./poems/shanxing/assets/tex_sx_maple_d.webp",
  "TEX_SX_WALKER": "./poems/shanxing/assets/tex_sx_walker.webp"
};
  const VOICES = {
  "远上寒山石径斜": "./poems/shanxing/voice/v01.mp3",
  "白云生处有人家": "./poems/shanxing/voice/v02.mp3",
  "停车坐爱枫林晚": "./poems/shanxing/voice/v03.mp3",
  "霜叶红于二月花": "./poems/shanxing/voice/v04.mp3",
  "远上寒山石径斜深秋的山上一条石头小路弯弯曲曲往远处伸上去看不到头": "./poems/shanxing/voice/v05.mp3",
  "白云生处有人家云不是飘来的是从山里长出来的云上头露出几个屋顶那里住着人家": "./poems/shanxing/voice/v06.mp3",
  "停车坐爱枫林晚他停下车来是因为太爱这片枫林一直看到天晚": "./poems/shanxing/voice/v07.mp3",
  "霜叶红于二月花被霜打过的叶子比二月的花还要红": "./poems/shanxing/voice/v08.mp3"
};

  const META = Object.assign({
    id:'shanxing', title:'山行', author:'杜牧', seal:'牧',
    /* 第五首切片型（同暮江吟同一套书、同一套灯）。
       这首是"一段路走完"：远景认路 → 抬头看云 → 转身看林 → 停在叶前。 */
    lines:['远上寒山石径斜','白云生处有人家','停车坐爱枫林晚','霜叶红于二月花'],
    /* 平视略仰：这首诗的动势是**往上走**，俯角一大，"远上"就没了。
       target 抬到纸雕中上部，让云带留在框内。 */
    pose:{ pitch:0.105, yaw:0, target:[-0.02,0.86,-0.18], lim:[0.95,0.91], dist:[3.60,3.60] },
    /* 秋日侧光：主光从**右前方**低角度进来（下午的太阳在西边，
       画面朝北则光从右来），影子往左下拖 —— 和石阶右侧的暗边同向。 */
    light:{ key:0xfff0d2, keyI:1.72, keyPos:[2.6,3.2,2.8],
            hemiSky:0xc8d2dc, hemiGnd:0x4a4234, hemiI:1.02,
            fill:0xa8bcc8, fillI:0.46, rim:0xffe2bc, rimI:0.52 },
    /* 课本要求会认会写的两个易错字。只标读音，字义在讲解里破（"坐"不是读音问题）。 */
    notes:'径 jìng　斜 xié',
    hasTour:true                 // 四站讲解 + 四个部件热点
  }, {
    grade: "三年级上",
    gradeNum: 3
  });

  const TOUR = [
    {key:'path', act:0, line:0, title:'「斜」是一条路在说话', sub:'远上寒山石径斜',
     body:'先看诗题：**山行**，就是在山里走。这一句说的全是这条路上的事。\n\n三个字要摁住。**远上**——不是"上去"，是往远处、往高处一直延伸；**寒山**——不是山上冷，是深秋了、草黄了，山看着凉，这两个字是全诗的季节；**石径**——石头铺的小路；**斜**，念 xié，不念 xiá，意思是弯弯曲曲不直，不是"歪"。\n\n再看这条路。它从画面**下边**切进来，一路斜着往左上爬，爬到林子里就没了。石阶是一级一级的，走起来累；画里把它画成一条长斜线，累这件事就变成了看得见的东西——线越长、越陡，山就越高、越远。\n\n还有个细节：路是往**画里**去的，不是横着走。横着走是"在山里逛"，往里去才是"上山"。',
     cam:{tgt:[-0.02,0.76,-0.46], dist:2.75, pitch:0.095, yaw:0}},

    {key:'house', act:1, line:1, title:'「生」是个动词', sub:'白云生处有人家',
     body:'注意云的位置：它不是飘在天上的，它是**贴着山脊**的，从山里头冒出来，一直堆到屋顶点上。\n\n所以用"生"，不用"飘"。飘是云自己走，生是云从这儿长出来——山是云的根。\n\n**"生处"就是云生出来的那一片**。顺便记一笔：有的旧版本印成"白云**深**处"，意思也通，但"深"只说位置远，"生"多了一层从无到有的动静。课本用"生"。\n\n那"人家"在哪儿？只有几个尖屋顶露在云上头。诗人没画人、没画炊烟，就靠这几个尖：有屋顶就有人住，有人住就说明这山里有路可走。跟上一句的"石径"接上了。',
     cam:{tgt:[0.26,1.24,-0.54], dist:2.28, pitch:0.035, yaw:0}},

    {key:'maple', act:2, line:2, title:'「爱」字有多重', sub:'停车坐爱枫林晚',
     body:'先破一个字：**坐**。这里的"坐"不是坐下，是**因为**。"停车坐爱"＝停下车，是因为喜爱。这个字最容易看错，十个孩子里有九个会读成"停下车、坐下来欣赏"。\n\n破完这个字，这一句才有个动作：**停**。\n\n古人赶路是有时辰的，天晚了要投店，停车是要耽误事的。他明明知道要耽误，还是停了——不是"看见枫林"，是"为它停下来"。这个"爱"字的分量全在这个"停"上。\n\n还有一个字容易漏："晚"。停到什么时候？停到天都晚了。所以下一句那片红，是**傍晚的红**——斜阳打在叶子上，比正午红得多。',
     cam:{tgt:[-0.26,0.92,-0.46], dist:1.98, pitch:0.050, yaw:0}},

    {key:'red', act:3, line:3, title:'「红于」不是红', sub:'霜叶红于二月花',
     body:'注意这三个字：红**于**。不是"红得像"，是"红过"——这是一句比较，把霜叶和二月的花放在一起比，然后判霜叶赢。\n\n为什么能赢？因为打过霜。霜把叶子里的水抽走，颜色反而浓了；二月的花是嫩的、粉的，霜叶是熬过来的。\n\n所以这句不是在夸颜色好看，是在说：**经过冷的东西，比刚开的东西更有颜色**。这是全诗最后落下来的地方，也是你在这幅画里唯一看到的那片红。\n\n最后回头看整首：前三句一直在**走**——远远地上去、抬头看云、再往前走；到这一句才**停**下来。一条路走了很久，被一片红留住。这就是《山行》。',
     cam:{tgt:[-0.52,1.15,-0.42], dist:1.66, pitch:0.045, yaw:0}}

  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, NO_SHADOW
    } = E;
  const TEX_SX_BASE=ASSETS.TEX_SX_BASE;
  const TEX_SX_FRONTL=ASSETS.TEX_SX_FRONTL;
  const TEX_SX_FRONTR=ASSETS.TEX_SX_FRONTR;
  const TEX_SX_MAPLE=ASSETS.TEX_SX_MAPLE;
  const TEX_SX_MAPLE_B=ASSETS.TEX_SX_MAPLE_B;
  const TEX_SX_MAPLE_C=ASSETS.TEX_SX_MAPLE_C;
  const TEX_SX_MAPLE_D=ASSETS.TEX_SX_MAPLE_D;
  const TEX_SX_WALKER=ASSETS.TEX_SX_WALKER;

function buildShanxing(){
  const root=new T.Group();
  root.name='poem:shanxing';
  book.add(root);

  const ART_W=2.60, ART_H=2.60*1024/1536;      // 1.7333（正好等于书页宽）

  const LAYERS=[
    {key:'base',   z:-0.640, delay:0.02, img:TEX_SX_BASE},
    {key:'frontL', z:-0.528, delay:0.16, img:TEX_SX_FRONTL, sh:0.26},
    {key:'frontR', z:-0.466, delay:0.24, img:TEX_SX_FRONTR, sh:0.26},
    {key:'maple',  z:-0.396, delay:0.34, img:TEX_SX_MAPLE,  sh:0.30},
  ];

  const ZREF=-0.528;
  const layerObjs=[];

  LAYERS.forEach(def=>{
    const tx=texFromImage(def.img, ART_W, ART_H, false, 1000, true);
    const mat=new T.MeshBasicMaterial({map:tx, transparent:true,
        alphaTest:0.18, side:T.DoubleSide, color:0xffffff});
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

  /* 枫「林」：只在左侧林深处补三株退远树冠，不再挤占石径正中 */
  const GROVE=[
    {img:TEX_SX_MAPLE_B, h:0.480, x:-0.400, y:0.650, flip:false, z:-0.565, rot:-0.050},
    {img:TEX_SX_MAPLE_C, h:0.360, x:-0.230, y:0.720, flip:true,  z:-0.585, rot: 0.060},
    {img:TEX_SX_MAPLE_D, h:0.440, x:-0.740, y:0.740, flip:true,  z:-0.555, rot:-0.030}
  ];
  const GROVE_AR=383/347;
  GROVE.forEach((g, idx)=>{
    const w=g.h*GROVE_AR;
    const tx=texFromImage(g.img, w, g.h, false, 512, false);
    const mat=new T.MeshBasicMaterial({map:tx, transparent:true, alphaTest:0.18,
        side:T.DoubleSide, color:0xffffff});
    mat.toneMapped=false;
    const geo=new T.PlaneGeometry(w, g.h);
    const mesh=new T.Mesh(geo, mat);
    mesh.position.set(g.x, g.y+g.h/2, 0);
    mesh.rotation.z=g.rot||0;
    mesh.castShadow=false; mesh.receiveShadow=false;
    mesh.userData.key='grove';
    const holder=new T.Group();
    holder.add(mesh);
    root.add(holder);
    layerObjs.push({def:{key:'maple', isGrove:true, baseRot:g.rot||0, phase:idx*1.9+0.5, z:g.z, delay:0.30, flip:g.flip},
                    holder, mesh, mat, tex:tx});
  });

  /* 山脊薄云微动层：让「白云生处」真的有云气缓缓生出 */
  const cloudTex=(function(){
    const W=768, H=256, c=newCanvas(W,H), x=c.getContext('2d');
    x.clearRect(0,0,W,H);
    for(let i=0;i<18;i++){
      const cx=rnd(0,W), cy=rnd(H*0.26, H*0.74);
      const rx=rnd(W*0.09, W*0.20), ry=rnd(H*0.16, H*0.32);
      for(const ox of [0, -W, W]){
        const g=x.createRadialGradient(cx+ox, cy, 0, cx+ox, cy, rx);
        g.addColorStop(0.0, 'rgba(248,244,234,0.34)');
        g.addColorStop(0.55,'rgba(244,239,228,0.14)');
        g.addColorStop(1.0, 'rgba(244,239,228,0)');
        x.save();
        x.translate(cx+ox, cy);
        x.scale(1, ry/rx);
        x.fillStyle=g;
        x.beginPath(); x.arc(0,0,rx,0,6.2832); x.fill();
        x.restore();
      }
    }
    const t=canvasTex(c);
    t.wrapS=T.RepeatWrapping; t.wrapT=T.ClampToEdgeWrapping;
    return t;
  })();
  const cloudMat=new T.MeshBasicMaterial({map:cloudTex, transparent:true, opacity:0.35,
      depthWrite:false, premultipliedAlpha:false, side:T.DoubleSide, color:0xffffff});
  cloudMat.toneMapped=false;
  const cloudGeo=new T.PlaneGeometry(ART_W*0.98, 0.56);
  const cloudMesh=new T.Mesh(cloudGeo, cloudMat);
  cloudMesh.position.set(0, 1.24, 0);
  const cloudHolder=new T.Group();
  cloudHolder.add(cloudMesh);
  root.add(cloudHolder);
  layerObjs.push({def:{key:'cloudVeil', z:-0.605, delay:0.12},
                  holder:cloudHolder, mesh:cloudMesh, mat:cloudMat, tex:cloudTex});

  /* 傍晚斜阳暖光层：第 3/4 幕渐显，烘托「枫林晚」与「霜叶红于二月花」 */
  const glowTex=(function(){
    const W=512, H=512, c=newCanvas(W,H), x=c.getContext('2d');
    const g=x.createRadialGradient(W*0.24, H*0.28, 0, W*0.28, H*0.36, W*0.76);
    g.addColorStop(0.00,'rgba(255,196,120,0.88)');
    g.addColorStop(0.35,'rgba(248,154,84,0.44)');
    g.addColorStop(0.72,'rgba(232,118,62,0.12)');
    g.addColorStop(1.00,'rgba(220,100,50,0)');
    x.fillStyle=g; x.fillRect(0,0,W,H);
    return canvasTex(c);
  })();
  const glowMat=new T.MeshBasicMaterial({map:glowTex, transparent:true, opacity:0,
      depthWrite:false, premultipliedAlpha:false, blending:T.AdditiveBlending,
      side:T.DoubleSide, color:0xffffff});
  glowMat.toneMapped=false;
  const glowGeo=new T.PlaneGeometry(ART_W*1.02, ART_H*1.02);
  glowGeo.translate(0, ART_H/2, 0);
  const glowMesh=new T.Mesh(glowGeo, glowMat);
  const glowHolder=new T.Group();
  glowHolder.add(glowMesh);
  root.add(glowHolder);
  layerObjs.push({def:{key:'sunsetGlow', z:-0.355, delay:0.20},
                  holder:glowHolder, mesh:glowMesh, mat:glowMat, tex:glowTex});

  /* 飘落红枫叶：22 片纸雕五角枫叶，全由时刻驱动，第 3~4 幕渐密 */
  const leafTexes=[
    ['#c93a27','#8d2217'],
    ['#d9552c','#9c3218'],
    ['#b32a20','#751914']
  ].map(([fill, edge])=>{
    const S=96, c=newCanvas(S,S), x=c.getContext('2d');
    x.clearRect(0,0,S,S);
    x.translate(S*0.5, S*0.54);
    /* 五裂纸雕枫叶轮廓 */
    const pts=[
      [0,20],[3,10],[12,14],[22,10],[16,2],[30,-4],[18,-8],[22,-22],
      [9,-14],[0,-34],[-9,-14],[-22,-22],[-18,-8],[-30,-4],[-16,2],
      [-22,10],[-12,14],[-3,10],[0,20]
    ];
    x.beginPath();
    x.moveTo(pts[0][0], pts[0][1]);
    for(let i=1;i<pts.length;i++) x.lineTo(pts[i][0], pts[i][1]);
    x.closePath();
    x.fillStyle=fill; x.fill();
    x.strokeStyle=edge; x.lineWidth=2.0; x.lineJoin='round'; x.stroke();
    /* 细叶脉 */
    x.strokeStyle='rgba(255,216,178,0.38)'; x.lineWidth=1.2;
    [[0,10,0,-22],[0,6,-18,-14],[0,6,18,-14],[0,8,-20,4],[0,8,20,4]].forEach(([a,b,cx,cy])=>{
      x.beginPath(); x.moveTo(a,b); x.lineTo(cx,cy); x.stroke();
    });
    return canvasTex(c);
  });
  const leaves=[];
  for(let i=0;i<22;i++){
    const sz=0.044 + (i%5)*0.008;
    const mat=new T.MeshBasicMaterial({map:leafTexes[i%3], transparent:true, opacity:0.92,
        alphaTest:0.15, side:T.DoubleSide, color:0xffffff});
    mat.toneMapped=false;
    const geo=new T.PlaneGeometry(sz, sz);
    const mesh=new T.Mesh(geo, mat);
    mesh.castShadow=false; mesh.receiveShadow=false;
    root.add(mesh);
    /* 确定性分布：从左侧枫林飘向右下方石径 */
    const h1=((i*37+13)%100)/100, h2=((i*61+29)%100)/100, h3=((i*83+7)%100)/100;
    leaves.push({
      mesh, mat,
      x0: -1.18 + h1*1.12,
      y0: 0.92 + h2*0.66,
      z: -0.37 + h3*0.12,
      dur: 6800 + (i%6)*1150,
      phase: h2,
      driftX: 0.34 + h3*0.30,
      fallY: 0.72 + h1*0.42,
      swayAmp: 0.055 + (i%4)*0.018,
      swaySp: 1.6 + (i%5)*0.35,
      rotSp: (i%2?1:-1)*(0.85 + h1*0.9),
      minAct: i<8 ? 0 : (i<15 ? 2 : 3)
    });
  }

  /* =========================================================
     纸雕诗人（唐代文人行者，全新生图+绿幕精抠）
     ========================================================= */
  const WALK_H=0.220, WALK_W=WALK_H*0.4785;
  const walkerTx=texFromImage(TEX_SX_WALKER, WALK_W, WALK_H, false, 512, false);
  const walkerMat=new T.MeshBasicMaterial({map:walkerTx, transparent:true,
      alphaTest:0.20, side:T.DoubleSide, color:0xffffff});
  walkerMat.toneMapped=false;
  const walkerGeo=new T.PlaneGeometry(WALK_W, WALK_H);
  walkerGeo.translate(0, WALK_H/2, 0);
  const walkerMesh=new T.Mesh(walkerGeo, walkerMat);
  walkerMesh.castShadow=false; walkerMesh.receiveShadow=false;
  walkerMesh.userData.key='walker';

  /* 脚底接地软影：把人"种"在石阶上，不再像浮空的贴纸 */
  const footShTex=(function(){
    const c=newCanvas(128,48), x=c.getContext('2d');
    const g=x.createRadialGradient(64,24,4,64,24,58);
    g.addColorStop(0,'rgba(22,20,16,0.46)');
    g.addColorStop(0.6,'rgba(22,20,16,0.18)');
    g.addColorStop(1,'rgba(22,20,16,0)');
    x.fillStyle=g; x.fillRect(0,0,128,48);
    return canvasTex(c);
  })();
  const footShMesh=new T.Mesh(
    new T.PlaneGeometry(WALK_W*0.92, WALK_W*0.30),
    new T.MeshBasicMaterial({map:footShTex, transparent:true, depthWrite:false, premultipliedAlpha:false})
  );
  footShMesh.position.set(0.004, 0.006, -0.002);
  walkerMesh.add(footShMesh);

  const walkerHolder=new T.Group();
  walkerHolder.add(walkerMesh);
  root.add(walkerHolder);
  layerObjs.push({def:{key:'walker', z:-0.440, delay:0.28},
                  holder:walkerHolder, mesh:walkerMesh, mat:walkerMat, tex:walkerTx});

  const walkerTO={x:0,y:0,s:1};
  let walkerS=1;
  function setWalker(a, snap){
    walkerTO.x=a[0]; walkerTO.y=a[1];
    walkerTO.s=(a[2]===undefined?1:a[2]);
    if(STILL || snap){ walkerMesh.position.set(a[0],a[1],0); walkerS=walkerTO.s; }
  }

  /* 热点：更精致的尺寸、z 提到前景不被树叶半遮，并按幕逐步放行 */
  const SPOTS_SX={
    path:{pos:[-0.24,0.56,-0.34], act:0, tag:'纸雕 · 石径', name:'一路往上的石阶',
      cam:{tgt:[-0.02,0.76,-0.46], dist:2.75, pitch:0.095},
      desc:'注意这条路是**斜**的：从右下角切进来，一路往左上爬到林子里看不见。 "远上"两个字不用解释，看这条线就懂了——它一头在脚下，一头在画外。'},
    house:{pos:[0.18,1.34,-0.34], act:1, tag:'纸雕 · 人家', name:'云里的屋顶',
      cam:{tgt:[0.26,1.24,-0.54], dist:2.28, pitch:0.035},
      desc:'云不是飘在山上面的，它是从山里头**生**出来的：云带贴着山脊，只在中间露出几个尖屋顶。"有人家"三个字全靠这几个尖——不画人，也能让人知道那里住着人。'},
    maple:{pos:[-0.64,1.08,-0.34], act:2, tag:'纸雕 · 枫', name:'唯一的红',
      cam:{tgt:[-0.52,1.15,-0.42], dist:1.66, pitch:0.045},
      desc:'整幅画只有这一处是高饱和的：青灰的山、米的云、灰绿的林，全是"退"的颜色，只有枫叶往前扑。这就是诗眼——四句诗写到最后，眼睛只能落在这儿。'},
    pine:{pos:[0.72,0.92,-0.34], act:0, tag:'纸雕 · 林', name:'越远越淡',
      cam:{tgt:[0.58,0.92,-0.56], dist:2.55, pitch:0.08},
      desc:'看这片松林的颜色：近的深、远的淡，最远那几株几乎跟山一个色。画家用"褪色"制造纵深，剪纸也一样——只是它靠换纸，不靠调颜料。'}
  };
  const spotsArr=[];
  Object.keys(SPOTS_SX).forEach(k=>{
    const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex, transparent:true,
        depthTest:true, depthWrite:false}));
    sp.scale.setScalar(0.056);
    sp.position.set(...SPOTS_SX[k].pos);
    sp.userData.key=k;
    root.add(sp);
    spotsArr.push(sp);
    SPOTS_SX[k].sprite=sp;
  });

  /* 四幕：远景认路（看见立体书） → 抬头看云生人家 → 驻足枫林晚 → 霜叶红于二月花 */
  const SCENES=[
    { name:'远上寒山石径斜', line:0, dur:9, walker:[0.070,0.295,1.28],
      say:'远上寒山石径斜。深秋的山上，一条石头小路弯弯曲曲往远处伸上去，看不到头。',
      pose:{ pitch:0.095, yaw:0, target:[-0.02,0.76,-0.46], lim:[1.30,1.36],
             dist:[2.75,2.75], noFit:true },
      tint:[0.95,0.98,1.01], mtint:[1.00,1.00,1.00], glow:0.00, cloud:0.30 },

    { name:'白云生处有人家', line:1, dur:9, walker:[-0.015,0.390,1.18],
      say:'白云生处有人家。云不是飘来的，是从山里长出来的；云上头露出几个屋顶，那里住着人家。',
      pose:{ pitch:0.035, yaw:0, target:[0.16,1.19,-0.54], lim:[2.20,2.30],
             dist:[2.28,2.28], noFit:true },
      tint:[0.99,1.00,1.00], mtint:[1.00,1.00,1.00], glow:0.04, cloud:0.56 },

    { name:'停车坐爱枫林晚', line:2, dur:9, walker:[-0.085,0.485,1.04],
      say:'停车坐爱枫林晚。他停下车来，是因为太爱这片枫林，一直看到天晚。',
      pose:{ pitch:0.050, yaw:0, target:[-0.26,0.92,-0.46], lim:[1.60,1.68],
             dist:[1.98,1.98], noFit:true },
      tint:[1.03,0.91,0.79], mtint:[1.04,0.97,0.93], glow:0.25, cloud:0.34 },

    { name:'霜叶红于二月花', line:3, dur:10, walker:[-0.145,0.540,0.92],
      say:'霜叶红于二月花。被霜打过的叶子，比二月的花还要红。',
      pose:{ pitch:0.045, yaw:0, target:[-0.52,1.15,-0.42], lim:[0.97,0.96],
             dist:[1.66,1.66], noFit:true },
      tint:[1.05,0.88,0.75], mtint:[1.10,0.96,0.90], glow:0.34, cloud:0.28 }
  ];

  let curScene=-1;
  const tn={r:1,g:1,b:1}, tt={r:1,g:1,b:1};
  const mn={r:1,g:1,b:1}, mt={r:1,g:1,b:1};
  let glowNow=0, glowTarget=0, cloudNow=0.30, cloudTarget=0.30;

  function layout(){
    const C=camera.position;
    const denom=(ZREF-C.z);
    if(Math.abs(denom)<0.001) return;
    layerObjs.forEach(o=>{
      const d=o.def;
      if(d.key==='walker'){
        const kb=(LAYERS[0].z-C.z)/denom;
        const pxb=C.x+(0-C.x)*kb, pyb=C.y+(0-C.y)*kb;
        o.holder.position.set(pxb, pyb, d.z);
        o.holder.scale.set(kb,kb,1);
        o.mesh.scale.set(walkerS, walkerS, 1);
        return;
      }
      const k=(d.z-C.z)/denom;
      const px=C.x+(0-C.x)*k, py=C.y+(0-C.y)*k;
      o.holder.position.set(px, py, d.z);
      o.mesh.scale.set(k*(d.flip?-1:1), k, 1);
      if(o.shMesh){
        o.shMesh.scale.set(k,k,1);
        o.shMesh.position.set(px+0.012*k, py-0.016*k, d.z-0.006);
      }
    });
  }

  function camToScene(sc, dur){
    if(!E.getPoem() || E.getPoem().id!=='shanxing') return;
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
    if(sc.tint){ tt.r=sc.tint[0]; tt.g=sc.tint[1]; tt.b=sc.tint[2]; }
    if(sc.mtint){ mt.r=sc.mtint[0]; mt.g=sc.mtint[1]; mt.b=sc.mtint[2]; }
    glowTarget=sc.glow||0;
    cloudTarget=sc.cloud||0.30;
    if(sc.walker) setWalker(sc.walker, first || opt.instant);
    if(first || opt.instant){
      tn.r=tt.r; tn.g=tt.g; tn.b=tt.b;
      mn.r=mt.r; mn.g=mt.g; mn.b=mt.b;
      glowNow=glowTarget; cloudNow=cloudTarget;
      camToScene(sc, 0);
    }else{
      camToScene(sc, sceneFlyDur(sc));
    }
    if(E.getActive() && E.getActive().onSceneChange) E.getActive().onSceneChange(i);
    return i;
  }

  function update(now){
    layout();
    const kk=STILL?1:0.055;
    tn.r=lerp(tn.r,tt.r,kk); tn.g=lerp(tn.g,tt.g,kk); tn.b=lerp(tn.b,tt.b,kk);
    mn.r=lerp(mn.r,mt.r,kk); mn.g=lerp(mn.g,mt.g,kk); mn.b=lerp(mn.b,mt.b,kk);
    glowNow=lerp(glowNow,glowTarget,kk);
    cloudNow=lerp(cloudNow,cloudTarget,kk);

    const si=Math.max(curScene,0);
    layerObjs.forEach(o=>{
      const d=o.def;
      if(d.key==='cloudVeil'){
        o.mat.opacity=cloudNow;
        if(o.tex) o.tex.offset.x = STILL?0.15:((now*0.000028)%1);
        o.mat.color.setRGB(tn.r,tn.g,tn.b);
        return;
      }
      if(d.key==='sunsetGlow'){
        const breathe=STILL?1:(0.92+0.08*Math.sin(now*0.0008));
        o.mat.opacity=glowNow*breathe;
        o.mesh.visible=glowNow>0.005;
        return;
      }
      const isMaple=(d.key==='maple');
      const isWalker=(d.key==='walker');
      if(d.isGrove && !STILL){
        o.mesh.rotation.z = d.baseRot + 0.011*Math.sin(now*0.0011 + d.phase);
      }else if(isMaple && !d.isGrove && !STILL){
        o.mesh.rotation.z = 0.0045*Math.sin(now*0.00095 + 0.4);
      }
      const wr=(isMaple?mn.r:tn.r)*(isWalker?0.97:1);
      const wg=(isMaple?mn.g:tn.g)*(isWalker?0.96:1);
      const wb=(isMaple?mn.b:tn.b)*(isWalker?0.94:1);
      o.mat.color.setRGB(wr,wg,wb);
      if(FIGDBG && isWalker) o.mat.color.setRGB(1,0,1);
    });

    /* 飘落红枫叶（时刻驱动） */
    const tLeaf = STILL ? 4200 : now;
    leaves.forEach(lf=>{
      const activeLeaf = (si >= lf.minAct);
      lf.mesh.visible = activeLeaf;
      if(!activeLeaf) return;
      const u = ((tLeaf / lf.dur) + lf.phase) % 1;
      const x = lf.x0 + lf.driftX * u + Math.sin(u * 6.2832 * lf.swaySp + lf.phase*9) * lf.swayAmp;
      const y = lf.y0 - lf.fallY * u;
      lf.mesh.position.set(x, y, lf.z);
      lf.mesh.rotation.z = u * 6.2832 * lf.rotSp;
      lf.mesh.rotation.y = Math.sin(u * 6.2832 * 1.4 + lf.phase*6) * 0.55;
      const edgeFade = Math.min(1, u*7) * Math.min(1, (1-u)*5);
      lf.mat.opacity = 0.92 * edgeFade;
      lf.mat.color.setRGB(mn.r, mn.g, mn.b);
    });

    if(!STILL && !E.getCamAnim()){
      walkerMesh.position.x=lerp(walkerMesh.position.x, walkerTO.x, 0.070);
      walkerMesh.position.y=lerp(walkerMesh.position.y, walkerTO.y, 0.070);
      walkerS=lerp(walkerS, walkerTO.s, 0.070);
    }

    spotsArr.forEach(sp=>{
      const need=SPOTS_SX[sp.userData.key].act||0;
      sp.visible = si>=need;
    });
  }

  return {
    id:'shanxing',
    root, layers:layerObjs,
    layout,
    scenes:SCENES,
    setScene,
    sceneIndex(){ return curScene; },
    spots:spotsArr, spotsMap:SPOTS_SX,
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

    return buildShanxing();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;
function drawGroundS(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  const g=x.createLinearGradient(0,H*0.04,0,H);
  g.addColorStop(0,'#575040');
  g.addColorStop(0.42,'#463f31');
  g.addColorStop(1,'#2f2b22');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  /* 碎石：秋山下的土坡不是草，是碎石子 */
  for(let i=0;i<W*H/1100;i++){
    const px=rnd(0,W), py=rnd(0,H), r=rnd(2,7);
    x.fillStyle=Math.random()<.5?'rgba(168,158,136,.17)':'rgba(40,36,28,.20)';
    x.beginPath(); x.ellipse(px,py,r,r*rnd(.5,.9),rnd(0,3.14),0,6.283); x.fill();
  }
  /* 落叶：越靠近读者越密（近处才看得见叶子，远处只是一层锈色） */
  for(let i=0;i<240;i++){
    const py=rnd(H*0.08,H), k=(py-H*0.08)/(H*0.92);
    if(Math.random()>k*0.85+0.12) continue;
    const px=rnd(0,W), sz=rnd(6,17);
    x.save(); x.translate(px,py); x.rotate(rnd(0,6.283));
    x.fillStyle=['rgba(150,64,40,.30)','rgba(118,50,34,.27)',
                 'rgba(176,92,52,.22)','rgba(96,78,46,.24)'][i%4];
    x.beginPath(); x.ellipse(0,0,sz,sz*0.55,0,0,6.283); x.fill();
    x.restore();
  }
  /* 帘纹：让它还是"一页纸" */
  x.strokeStyle='rgba(120,110,90,.045)';
  for(let y=0;y<H;y+=rnd(2.4,4.6)){
    x.lineWidth=rnd(0.6,1.4);
    x.beginPath(); x.moveTo(0,y); x.lineTo(W,y+nrnd(-1,1)); x.stroke();
  }
  return c;
}
    return drawGroundS;
  }

  window.__ZSSR_REGISTER__("shanxing", {
    id: "shanxing",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
