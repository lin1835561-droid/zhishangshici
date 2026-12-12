/* 纸上山河 · 三年级上 · 赠刘景文 */
(function(){
  const ASSETS={
  "base": "./poems/zengliujingwen/assets/base.webp",
  "bank": "./poems/zengliujingwen/assets/bank.webp",
  "orchard": "./poems/zengliujingwen/assets/orchard.webp",
  "orchard_canopy": "./poems/zengliujingwen/assets/orchard_canopy.webp",
  "lotus": "./poems/zengliujingwen/assets/lotus.webp",
  "leaf_stem": "./poems/zengliujingwen/assets/leaf_stem.webp",
  "mum": "./poems/zengliujingwen/assets/mum.webp",
  "orange": "./poems/zengliujingwen/assets/orange.webp",
  "mandarin": "./poems/zengliujingwen/assets/mandarin.webp",
  "petal": "./poems/zengliujingwen/assets/petal.webp"
};
  const VOICES={
  "赠刘景文。苏轼。": "./poems/zengliujingwen/voice/title.mp3",
  "荷尽已无擎雨盖": "./poems/zengliujingwen/voice/line1.mp3",
  "菊残犹有傲霜枝": "./poems/zengliujingwen/voice/line2.mp3",
  "一年好景君须记": "./poems/zengliujingwen/voice/line3.mp3",
  "最是橙黄橘绿时": "./poems/zengliujingwen/voice/line4.mp3",
  "荷尽已无擎雨盖。从前像小伞的荷叶枯了，慢慢垂进池水。": "./poems/zengliujingwen/voice/act1.mp3",
  "菊残犹有傲霜枝。菊花瓣落了，枝条顶着白霜还站得直直的。": "./poems/zengliujingwen/voice/act2.mp3",
  "一年好景君须记。看看山坡那边，初冬的阳光照亮了整片果园。": "./poems/zengliujingwen/voice/act3.mp3",
  "最是橙黄橘绿时。枝头挂满金黄的橙子和青绿的橘子，这景色真好。": "./poems/zengliujingwen/voice/act4.mp3",
  "夏天的荷叶像一把把小伞。现在叶子黄了，连叶梗都慢慢弯下去。": "./poems/zengliujingwen/voice/tour1.mp3",
  "看菊花，花瓣一片片落了。风吹过，结了白霜的枝条还挺立着。": "./poems/zengliujingwen/voice/tour2.mp3",
  "往远处看，冷冷的池塘过去了，山坡上的果园被暖暖的阳光照亮。": "./poems/zengliujingwen/voice/tour3.mp3",
  "看枝头，橙子圆圆的、黄澄澄的，青橘饱满又鲜绿。它们沉甸甸地垂着。": "./poems/zengliujingwen/voice/tour4.mp3"
};
  const INFO={
  "id": "zengliujingwen",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "赠刘景文",
  "author": "苏轼",
  "seal": "苏",
  "lines": [
    "荷尽已无擎雨盖",
    "菊残犹有傲霜枝",
    "一年好景君须记",
    "最是橙黄橘绿时"
  ]
};
  const SAYS=[
  "荷尽已无擎雨盖。从前像小伞的荷叶枯了，慢慢垂进池水。",
  "菊残犹有傲霜枝。菊花瓣落了，枝条顶着白霜还站得直直的。",
  "一年好景君须记。看看山坡那边，初冬的阳光照亮了整片果园。",
  "最是橙黄橘绿时。枝头挂满金黄的橙子和青绿的橘子，这景色真好。"
];
  const STOPS=[
  [
    "lotus",
    "荷叶弯进水里",
    "夏天的荷叶像一把把小伞。现在叶子黄了，连叶梗都慢慢弯下去。"
  ],
  [
    "frost",
    "白霜里的菊枝",
    "看菊花，花瓣一片片落了。风吹过，结了白霜的枝条还挺立着。"
  ],
  [
    "orchard",
    "阳光照亮果园",
    "往远处看，冷冷的池塘过去了，山坡上的果园被暖暖的阳光照亮。"
  ],
  [
    "citrus",
    "数数橙子和橘子",
    "看枝头，橙子圆圆的、黄澄澄的，青橘饱满又鲜绿。它们沉甸甸地垂着。"
  ]
];
  const MID='bank',GROUND=['#718887','#a1ada0','#a99976'];
  const POINTS=[[-.41,.87,.24],[.64,.77,.29],[.12,1.13,.13],[.42,.91,.27]];
  const VIEWS=[
    {pitch:.141,yaw:0,target:[.02,.83,-.10],dist:[5.66,4.79],noFit:true},
    {pitch:.134,yaw:0,target:[.33,.80,-.09],dist:[5.19,4.34],noFit:true},
    {pitch:.127,yaw:0,target:[.48,.76,-.08],dist:[4.90,3.97],noFit:true},
    {pitch:.097,yaw:0,target:[.60,.68,-.07],dist:[4.50,3.62],noFit:true}
  ];

  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[i],line:i,
    dur:[6.05,6.25,6.15,6.25][i],say:SAYS[i],pose}));
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.34,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=3.06,H=W*2/3,REF=-.55;
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:'+META.id;book.add(root);
    const maps=new Map();
    function ease(t,a,b){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u);}
    function paper(key,w,h,res,soft=false){
      if(!maps.has(key))maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:maps.get(key),alphaTest:soft?.035:.43,transparent:soft,depthWrite:!soft,
        side:T.DoubleSide,toneMapped:false}));
      m.name=key;return m;
    }
    function painted(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    const layers=[
      {key:'base',z:-.78,delay:.013},{key:MID,z:-.61,delay:.06},{key:'stage',z:-.38,delay:.093}
    ].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='stage'?new T.Group():paper(def.key,W,H,1536);
      if(def.key==='stage')mesh.material=new T.MeshBasicMaterial();
      else mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const stage=layers[2].mesh;
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    const spotsMap={};
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...POINTS[act]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let actIndex=-1,started=0,seen=null;
    function setScene(index,options={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=actIndex<0||options.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(actIndex===i&&!options.force&&!options.fresh&&now-started<700)return i;
      actIndex=i;started=now;seen=null;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!options.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        if(i===2){
          from.tgt.copy(to.tgt);
          from.pos.copy(to.tgt).lerp(to.pos,.835);
        }
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:i===2?1820:Math.min(1060,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    const animate=makeActors({T,root,stage,layers,paper,painted,ease,lerp});
    function update(now){
      layout();
      const act=Math.max(0,actIndex),ready=layers[2].p>.68;
      if(ready&&seen===null)seen=now;
      const t=STILL?[2.15,2.7,3.9,3.9][act]:Math.max(0,(now-(seen??started))/1000);
      stage.visible=ready;
      animate(act,t);
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>actIndex,spots,spotsMap,update,
      dispose(){
        const tex=new Set(),mat=new Set(),geo=new Set();
        root.traverse(o=>{
          if(o.geometry)geo.add(o.geometry);
          if(o.material){
            mat.add(o.material);
            if(o.material.map&&o.material.map!==dotTex)tex.add(o.material.map);
          }
        });
        geo.forEach(g=>g.dispose());mat.forEach(m=>m.dispose());tex.forEach(m=>m.dispose());book.remove(root);
      }
    };
  }
  function makeActors({T,stage,layers,paper,painted,ease,lerp}){
    const frostBank=layers[1].mesh;
    frostBank.material.transparent=true;
    frostBank.material.depthWrite=false;
    frostBank.renderOrder=-9;
    const sunlit=paper('orchard',W,H,1536,true);
    sunlit.position.set(0,H/2,.013);
    sunlit.renderOrder=-8;layers[0].holder.add(sunlit);
    const trees=paper('orchard_canopy',W,H,1536,true);
    trees.position.set(0,H/2,.021);
    trees.renderOrder=-7;layers[1].holder.add(trees);
    const lightMap=painted(256,192,ctx=>{
      ctx.scale(256/192,1);
      const g=ctx.createRadialGradient(96,96,1,96,96,96);
      g.addColorStop(0,'rgba(255,226,141,.58)');
      g.addColorStop(.36,'rgba(252,197,101,.31)');
      g.addColorStop(1,'rgba(245,175,91,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
    });
    const light=new T.Mesh(new T.PlaneGeometry(1.85,1.24),new T.MeshBasicMaterial({
      map:lightMap,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));
    light.position.set(.72,1.49,.062);stage.add(light);

    const lotuses=[[-.86,.51,.34],[-.37,.56,.48],[.11,.67,.30],[-.13,.42,.33],[-1.12,.65,.26]]
      .map(([x,y,size],i)=>{
        const plant=new T.Group();
        plant.name='lotus-root';plant.position.set(x,y,.13+i*.014);stage.add(plant);
        const stem=paper('leaf_stem',size*.36,size,422,true);
        stem.position.set(0,size*.44,.008);plant.add(stem);
        const branch=new T.Group();
        branch.name='lotus-leaf-joint';branch.position.set(size*.058,size*.86,-.004);plant.add(branch);
        const leaf=paper('lotus',size*.77,size*.59,470,true);
        leaf.position.set(-size*.08,size*.078,0);branch.add(leaf);
        return {plant,stem,branch,leaf,i};
      });
    const mums=[[.39,.48,.48],[.67,.39,.65],[.92,.49,.52],[1.14,.53,.49],[.27,.37,.35]]
      .map(([x,y,h],i)=>{
        const root=new T.Group();
        root.name='frost-chrysanthemum';root.position.set(x,y,.16+i*.012);stage.add(root);
        const joint=new T.Group();joint.position.z=-.007;root.add(joint);
        const stem=paper('mum',h*.32,h,512,true);
        stem.geometry.translate(0,h*.472,0);
        joint.add(stem);
        return {root,joint,stem,x,y,h,i};
      });
    const petals=Array.from({length:14},(_,i)=>{
      const p=paper('petal',.078,.071,260,true);
      p.name='falling-petals';stage.add(p);
      return p;
    });
    const fruitAnchor=[
      [-1.08,1.63,.25,0],[-.89,1.43,.22,1],[-1.17,1.13,.23,0],[-.74,1.18,.26,0],
      [-.58,1.60,.20,1],[-.96,.93,.21,1],[-.58,1.36,.23,1],[-1.19,1.46,.18,1],
      [.25,1.52,.19,1],[.44,1.45,.23,0],[.63,1.62,.22,0],[.87,1.50,.25,1],
      [1.09,1.63,.25,0],[1.19,1.38,.24,1],[1.26,1.11,.20,0],[.98,1.29,.29,0],
      [.70,1.21,.26,1],[.43,1.13,.24,0],[.87,.99,.26,1],[1.11,.91,.24,0],
      [.60,.91,.22,0],[.91,1.71,.17,1],[-.72,1.79,.18,0]
    ];
    const fruits=fruitAnchor.map(([x,y,h,green],i)=>{
      const root=new T.Group();
      root.name='citrus-stem';root.position.set(x,y,.165+(i%4)*.019);
      stage.add(root);
      const piece=paper(green?'mandarin':'orange',h*.91,h,486,true);
      piece.material.alphaTest=.10;
      piece.geometry.translate(0,-h*.453,0);root.add(piece);
      return {root,piece,i,green};
    });

    return (act,t)=>{
      const warm=act===2?ease(t,.24,3.86):act===3?1:0;
      sunlit.visible=trees.visible=warm>.005;
      sunlit.material.opacity=warm;trees.material.opacity=warm;
      frostBank.material.opacity=1-warm;
      light.material.opacity=warm*(act===2?.64:.31);
      light.position.x=act===2?lerp(1.31,.58,warm):.58;
      for(const {plant,stem,branch,leaf,i} of lotuses){
        const k=ease(t,.30+i*.26,3.58+i*.30);
        const droop=act>0?1:k;
        plant.visible=warm<.99;
        plant.rotation.z=-.15-droop*(.76+(i%3)*.16);
        plant.scale.y=1-.24*droop;
        plant.position.y=(i===0?.51:i===1?.56:i===2?.67:i===3?.42:.65)-.065*droop;
        branch.rotation.z=-.47*droop+.035*Math.sin(t*2.05+i);
        stem.material.opacity=(1-warm)*(1-.61*droop);
        leaf.material.opacity=(1-warm)*(1-.87*ease(droop,.57,1));
      }
      for(const {root,joint,stem,i} of mums){
        root.visible=warm<.99&&act!==0;
        stem.material.opacity=1-warm;
        joint.rotation.z=.045*Math.sin(t*2.35+i*.84);
      }
      for(let i=0;i<petals.length;i++){
        const p=petals[i],b=mums[i%mums.length];
        const u=(t-.34-i*.27)/(1.64+(i%3)*.33);
        p.visible=act===1&&u>0&&u<1;
        if(!p.visible)continue;
        p.position.set(b.x+.057*Math.sin(u*7.6+i)+.14*u,b.y+b.h*(.82-.71*u),.30+i*.001);
        p.rotation.z=i*.74+u*2.57;
        p.scale.setScalar(.36+(i%4)*.14);
        p.material.opacity=1-ease(u,.77,1);
      }
      for(const {root,piece,i,green} of fruits){
        const arrive=act===3?ease(t,.30+i*.115,1.27+i*.138):0;
        root.visible=arrive>.005;
        root.rotation.z=.074*Math.sin(t*1.95+i*.82)*arrive;
        piece.scale.setScalar(.09+.91*arrive);
        piece.material.opacity=arrive;
        const glint=1+.025*Math.sin(t*2.7+i);
        piece.material.color.setRGB(glint,glint,green?glint:glint*.95);
      }
    };
  }

  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      GROUND.forEach((key,i)=>g.addColorStop(i/(GROUND.length-1),key));
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<1850;i++){
        ctx.fillStyle=i%3?'rgba(244,232,189,.13)':'rgba(36,80,65,.13)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,20),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__(META.id,{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

