/* 纸上山河 · 二年级下 · 赋得古原草送别（节选） */
(function(){
  const ASSETS={
  "base": "./poems/guyuancao/assets/base.webp",
  "far_hills": "./poems/guyuancao/assets/far_hills.webp",
  "grass": "./poems/guyuancao/assets/grass.webp",
  "shoots": "./poems/guyuancao/assets/shoots.webp",
  "soil_roots": "./poems/guyuancao/assets/soil_roots.webp",
  "flame": "./poems/guyuancao/assets/flame.webp",
  "dry": "./poems/guyuancao/assets/dry.webp",
  "char": "./poems/guyuancao/assets/char.webp",
  "turf": "./poems/guyuancao/assets/turf.webp"
};
  const VOICES={
  "赋得古原草送别（节选）。白居易。": "./poems/guyuancao/voice/title.mp3",
  "离离原上草": "./poems/guyuancao/voice/line1.mp3",
  "一岁一枯荣": "./poems/guyuancao/voice/line2.mp3",
  "野火烧不尽": "./poems/guyuancao/voice/line3.mp3",
  "春风吹又生": "./poems/guyuancao/voice/line4.mp3",
  "离离原上草。小草一丛丛钻出地面，铺满了原野。": "./poems/guyuancao/voice/act1.mp3",
  "一岁一枯荣。草叶黄了，低下头。春天一到，又变绿挺起来。": "./poems/guyuancao/voice/act2.mp3",
  "野火烧不尽。火烧过草地，草叶黑了，土里的根还在。": "./poems/guyuancao/voice/act3.mp3",
  "春风吹又生。春风吹来，嫩芽从草根钻出来，又长成了绿草。": "./poems/guyuancao/voice/act4.mp3",
  "一丛小草冒出来，另一丛也冒出来。放眼望去，整片原野都是绿草。": "./poems/guyuancao/voice/tour1.mp3",
  "看中间这几丛草。天冷了，它们变黄，叶尖低下头。春天来了，还是这几丛草，叶子又绿了，又挺起来了。": "./poems/guyuancao/voice/tour2.mp3",
  "火过去了，地上的草叶成了黑黑的小短茬。看看土里，细细的草根还留在原地。": "./poems/guyuancao/voice/tour3.mp3",
  "春风来了。你看，嫩绿的芽从原来的草根上冒了头。一丛接一丛，又长成了绿草。": "./poems/guyuancao/voice/tour4.mp3"
};
  const INFO={
  "id": "guyuancao",
  "title": "赋得古原草送别（节选）",
  "author": "白居易",
  "seal": "白",
  "grade": "二年级下",
  "gradeNum": 2,
  "lines": [
    "离离原上草",
    "一岁一枯荣",
    "野火烧不尽",
    "春风吹又生"
  ]
};
  const SAYS=[
  "离离原上草。小草一丛丛钻出地面，铺满了原野。",
  "一岁一枯荣。草叶黄了，低下头。春天一到，又变绿挺起来。",
  "野火烧不尽。火烧过草地，草叶黑了，土里的根还在。",
  "春风吹又生。春风吹来，嫩芽从草根钻出来，又长成了绿草。"
];
  const STOPS=[
  [
    "field",
    "草地绿油油",
    "一丛小草冒出来，另一丛也冒出来。放眼望去，整片原野都是绿草。"
  ],
  [
    "seasons",
    "小草黄了又变绿",
    "看中间这几丛草。天冷了，它们变黄，叶尖低下头。春天来了，还是这几丛草，叶子又绿了，又挺起来了。"
  ],
  [
    "roots",
    "草根还在土里",
    "火过去了，地上的草叶成了黑黑的小短茬。看看土里，细细的草根还留在原地。"
  ],
  [
    "spring",
    "从原来的草根长出新芽",
    "春风来了。你看，嫩绿的芽从原来的草根上冒了头。一丛接一丛，又长成了绿草。"
  ]
];
  const META={...INFO,hasTour:true,pose:{pitch:.13,yaw:0,target:[0,.86,-.12],dist:[5.6,4.75]},
    light:{key:0xffe8b8,keyI:1,keyPos:[-1,3.7,2.3],hemiSky:0xe2f0e7,
      hemiGnd:0x74865a,hemiI:1,fill:0xe3eee1,fillI:.48,rim:0xffebbd,rimI:.42}};
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.05,say:SAYS[0],
      pose:{pitch:.147,yaw:0,target:[0,.84,-.12],dist:[5.60,4.75],noFit:true}},
    {name:META.lines[1],line:1,dur:6.25,say:SAYS[1],
      pose:{pitch:.123,yaw:0,target:[.31,.81,-.10],dist:[5.07,4.19],noFit:true}},
    {name:META.lines[2],line:2,dur:6.15,say:SAYS[2],
      pose:{pitch:.108,yaw:0,target:[.48,.72,-.07],dist:[4.70,3.76],noFit:true}},
    {name:META.lines[3],line:3,dur:6.25,say:SAYS[3],
      pose:{pitch:.099,yaw:0,target:[.575,.68,-.07],dist:[4.40,3.48],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.39,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.95,H=W*2/3,REF=-.55;
  const SOIL={x:-.08,y:.39,w:2.14,h:.33};
  const SURFACE=SOIL.y+SOIL.h/2-.014;
  const ROOTS=[.11,.24,.38,.51,.64,.75,.87];
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:guyuancao';book.add(root);
    const textures=new Map();
    function ease(t,a,b){
      const k=clamp((t-a)/(b-a),0,1);
      return k*k*(3-2*k);
    }
    function paper(key,w,h,res,transparent=false){
      if(!textures.has(key))textures.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:textures.get(key),alphaTest:transparent?.12:.42,transparent,
        depthWrite:!transparent,side:T.DoubleSide,toneMapped:false}));
      mesh.name='guyuancao:'+key;
      return mesh;
    }
    const layers=[
      {key:'base',z:-.77,delay:.014},
      {key:'far_hills',z:-.60,delay:.052},
      {key:'meadow',z:-.36,delay:.10}
    ].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='meadow'?new T.Group():paper(def.key,W,H,1536);
      if(def.key==='meadow')mesh.material=new T.MeshBasicMaterial();
      else mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF-c.z);
        l.holder.position.set(c.x*(1-k),0,l.def.z);
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    const stage=layers[2].mesh;
    const field=[];
    function plant(x,y,z,w,h,phase,front){
      const anchor=new T.Group();
      anchor.position.set(x,y,z);
      stage.add(anchor);
      const joint=new T.Group();
      joint.position.z=-.008;
      anchor.add(joint);
      const leaf=paper('grass',w,h,660);
      leaf.position.y=h*.46;
      joint.add(leaf);
      const dry=paper('dry',w,h,660,true);
      dry.position.set(0,leaf.position.y,.003);
      joint.add(dry);
      const char=paper('char',w*.73,h*.45,510);
      char.position.y=h*.18;
      joint.add(char);
      const sprout=paper('shoots',w*.83,h*.92,620);
      sprout.position.y=h*.42;
      joint.add(sprout);
      // A stationary basal overlap hides the pivot as the tall blades turn behind it.
      const foot=paper('grass',w*.42,h*.14,660);
      foot.position.set(0,h*.023,.008);
      anchor.add(foot);
      field.push({anchor,joint,leaf,dry,char,sprout,foot,x,phase,front});
    }
    for(let row=0;row<4;row++){
      const count=21-row*3;
      for(let i=0;i<count;i++){
        const phase=i*1.71+row*2.39;
        const x=-1.27+i*2.54/(count-1)+.042*Math.sin(phase);
        const y=.754-row*.055+.027*Math.cos(i*.7+row);
        const h=(.073+row*.054)*(.84+.25*Math.sin(phase));
        plant(x,y,-.092+row*.044,.14+row*.063,h,phase,false);
      }
    }
    ROOTS.forEach((u,i)=>{
      plant(SOIL.x+SOIL.w*(u-.5),SURFACE,.132+i*.0006,.43+.058*Math.sin(i*2.7),
        .47+.10*Math.sin(i*1.29),i*1.25,true);
    });

    const turf=paper('turf',SOIL.w,SOIL.h,820);
    turf.position.set(SOIL.x,SOIL.y,.154);stage.add(turf);
    const earth=paper('soil_roots',SOIL.w,SOIL.h,820,true);
    earth.position.copy(turf.position);earth.position.z+=.004;stage.add(earth);
    const flames=Array.from({length:10},(_,i)=>{
      const h=.17+.062*Math.sin(i*2.3);
      const flame=paper('flame',h*.85,h,495);
      flame.geometry.translate(0,h*.44,0);
      stage.add(flame);
      const x=-1.15+i*.223,y=SURFACE+.019+.114*(i%3)/2;
      flame.position.set(x,y,.186+(i%3)*.012);
      flame.scale.x=i%2?1:-1;
      return {flame,at:.42+i*.275,i};
    });

    const windCanvas=newCanvas(256,64),ctx=windCanvas.getContext('2d');
    const across=ctx.createLinearGradient(0,0,0,64);
    across.addColorStop(0,'rgba(255,210,228,0)');
    across.addColorStop(.28,'rgba(248,194,224,.65)');
    across.addColorStop(.52,'rgba(255,248,240,.9)');
    across.addColorStop(.78,'rgba(252,228,244,.38)');
    across.addColorStop(1,'rgba(255,221,236,0)');
    ctx.fillStyle=across;ctx.fillRect(0,0,256,64);
    ctx.globalCompositeOperation='destination-in';
    const along=ctx.createLinearGradient(0,0,256,0);
    along.addColorStop(0,'transparent');along.addColorStop(.29,'#000');
    along.addColorStop(.68,'#000');along.addColorStop(1,'transparent');
    ctx.fillStyle=along;ctx.fillRect(0,0,256,64);
    const windMap=canvasTex(windCanvas);
    const segments=36;
    const ribbons=[0,1].map(band=>{
      const geo=new T.BufferGeometry();
      const pts=new T.BufferAttribute(new Float32Array((segments+1)*6),3);
      const uv=[],indices=[];
      for(let i=0;i<=segments;i++){
        uv.push(i/segments,0,i/segments,1);
        if(i<segments)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      geo.setAttribute('position',pts);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);
      const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:windMap,transparent:true,
        depthWrite:false,opacity:0,side:T.DoubleSide,toneMapped:false}));
      mesh.frustumCulled=false;stage.add(mesh);
      return {mesh,pts,band};
    });

    const points=[[-.52,.95,.01],[-.04,.92,.02],[-.25,.53,.07],[.45,.95,.08]];
    const spotsMap={};
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...points[act]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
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
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1060,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,actIndex),ready=layers[2].p>.7;
      if(ready&&seen===null)seen=now;
      const t=STILL?[4.0,2.57,3.65,4.22][act]:Math.max(0,(now-(seen??started))/1000);
      const roots=act===2?ease(t,2.03,3.32):act===3?1:0;
      turf.visible=ready&&roots<.999;
      earth.visible=ready&&roots>.001;
      earth.material.opacity=roots;
      earth.material.depthWrite=roots>.999;
      for(const {anchor,joint,leaf,dry,char,sprout,foot,x,phase,front} of field){
        anchor.visible=ready;
        const offset=(x+1.42)*.76+(1+Math.sin(phase))*.135;
        const scarce=act===0?ease(t,.08+offset,1.44+offset):1;
        const wilt=act===1?ease(t,.59,2.05)*(1-ease(t,3.05,5.10)):0;
        const burnAt=.73+(x+1.43)*1.12;
        const burn=act===2?ease(t,burnAt,burnAt+.74):act===3?1:0;
        const sproutAt=.73+(x+1.43)*1.04+(front?0:.26);
        const grow=act===3?ease(t,sproutAt,sproutAt+1.72):0;
        const sway=.047*Math.sin(phase*1.93)+(.027+.016*front)*Math.sin(t*2.45+phase);
        const gust=act===3?ease(t,sproutAt-.42,sproutAt+.18)*(1-ease(t,sproutAt+.43,sproutAt+1.35)):0;
        joint.rotation.z=sway-.58*wilt-.17*gust;
        joint.scale.y=lerp(.075,1,scarce)*(1-.46*wilt);
        leaf.visible=burn<.999;
        leaf.scale.y=1-.76*burn;
        leaf.position.y=leaf.geometry.parameters.height*.46*leaf.scale.y;
        leaf.material.color.setRGB(1-.61*burn,1-.67*burn,1-.53*burn);
        dry.visible=wilt>.01;dry.material.opacity=wilt;
        char.visible=burn>.12&&grow<.98;
        char.scale.set(lerp(.75,1,burn),lerp(.15,.76,burn),1);
        sprout.visible=grow>.005;
        sprout.scale.set(lerp(.36,1,grow),lerp(.045,1,grow),1);
        sprout.position.y=sprout.geometry.parameters.height*(.46*sprout.scale.y-.025);
        foot.visible=scarce>.13&&burn<.19;
        foot.material.color.setRGB(1,.99-.36*wilt,1-.42*wilt);
      }
      for(const {flame,at,i} of flames){
        const life=ease(t,at,at+.33)*(1-ease(t,at+.77,at+1.49));
        flame.visible=ready&&act===2&&life>.002;
        flame.scale.y=life*(.79+.21*Math.sin(t*12+i));
        flame.rotation.z=.10*Math.sin(t*8+i*2)-.13;
      }
      const blowing=act===3?ease(t,.02,.60)*(1-ease(t,3.17,4.64)):0;
      const windX=lerp(-2.28,2.28,clamp((t-.02)/4.40,0,1));
      for(const {mesh,pts,band} of ribbons){
        mesh.visible=ready&&blowing>.01;
        mesh.material.opacity=blowing*(band?.55:.85);
        for(let i=0;i<=segments;i++){
          const u=i/segments,span=Math.sin(Math.PI*u);
          const x=windX+(u-.5)*1.72;
          const y=.83+band*.115+(.115*span)*Math.sin(u*6.2-t*.85+band);
          const z=.28+band*.025+span*.12;
          const w=span*(.051-band*.014);
          pts.setXYZ(i*2,x,y-w,z);pts.setXYZ(i*2+1,x,y+w,z);
        }
        pts.needsUpdate=true;
      }
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>actIndex,spots,spotsMap,update,
      dispose(){
        const mats=new Set(),geos=new Set();
        root.traverse(o=>{
          if(o.material)mats.add(o.material);
          if(o.geometry)geos.add(o.geometry);
        });
        for(const geo of geos)geo.dispose();
        for(const mat of mats)mat.dispose();
        for(const tex of textures.values())tex.dispose();
        windMap.dispose();
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#a5aa65');g.addColorStop(.50,'#9ca057');g.addColorStop(1,'#bbaf6e');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2200;i++){
        ctx.fillStyle=i%3?'rgba(227,222,149,.17)':'rgba(74,88,38,.14)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,19),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('guyuancao',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

