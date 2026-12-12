/* 纸上山河 · 二年级上 · 敕勒歌 */
(function(){
  const ASSETS={
  "base": "./poems/chilege/assets/base.webp",
  "yinshan_mid": "./poems/chilege/assets/yinshan_mid.webp",
  "meadow_mid": "./poems/chilege/assets/meadow_mid.webp",
  "cloud_arc": "./poems/chilege/assets/cloud_arc.webp",
  "cow": "./poems/chilege/assets/cow.webp",
  "sheep_a": "./poems/chilege/assets/sheep_a.webp",
  "sheep_b": "./poems/chilege/assets/sheep_b.webp",
  "grass_a": "./poems/chilege/assets/grass_a.webp",
  "grass_b": "./poems/chilege/assets/grass_b.webp"
};
  const VOICES={
  "敕勒歌。北朝民歌。": "./poems/chilege/voice/title.mp3",
  "敕勒川": "./poems/chilege/voice/line1.mp3",
  "阴山下": "./poems/chilege/voice/line2.mp3",
  "天似穹庐": "./poems/chilege/voice/line3.mp3",
  "笼盖四野": "./poems/chilege/voice/line4.mp3",
  "天苍苍": "./poems/chilege/voice/line5.mp3",
  "野茫茫": "./poems/chilege/voice/line6.mp3",
  "风吹草低见牛羊": "./poems/chilege/voice/line7.mp3",
  "敕勒川，阴山下。大山脚下，有一片绿绿的草原。": "./poems/chilege/voice/act1.mp3",
  "天似穹庐，笼盖四野。蓝天像大帐篷，盖住草原。": "./poems/chilege/voice/act2.mp3",
  "天苍苍，野茫茫。蓝天好大，绿草一直长到天边。": "./poems/chilege/voice/act3.mp3",
  "风吹草低见牛羊。大风吹弯了草，牛和羊都露出来啦！": "./poems/chilege/voice/act4.mp3",
  "从连在一起的大山往下看，绿草坡一层接一层，一直铺到这里。": "./poems/chilege/voice/tour1.mp3",
  "先看看草坡上的圆顶帐篷，再抬头看蓝天。白云弯弯的，像顶更大的帐篷盖着草原。": "./poems/chilege/voice/tour2.mp3",
  "远处的草坡看不到头。近处的草长得高，一阵微风过去，草尖像波浪一样摇。": "./poems/chilege/voice/tour3.mp3",
  "你猜高草后面藏着谁？大风一吹，高草朝一边低下去。瞧，是小牛和小绵羊！": "./poems/chilege/voice/tour4.mp3"
};
  const INFO={
  "id": "chilege",
  "title": "敕勒歌",
  "author": "北朝民歌",
  "seal": "歌",
  "grade": "二年级上",
  "gradeNum": 2,
  "lines": [
    "敕勒川",
    "阴山下",
    "天似穹庐",
    "笼盖四野",
    "天苍苍",
    "野茫茫",
    "风吹草低见牛羊"
  ]
};
  const SAYS=[
  "敕勒川，阴山下。大山脚下，有一片绿绿的草原。",
  "天似穹庐，笼盖四野。蓝天像大帐篷，盖住草原。",
  "天苍苍，野茫茫。蓝天好大，绿草一直长到天边。",
  "风吹草低见牛羊。大风吹弯了草，牛和羊都露出来啦！"
];
  const STOPS=[
  [
    "mountains",
    "大山脚下是草原",
    "从连在一起的大山往下看，绿草坡一层接一层，一直铺到这里。"
  ],
  [
    "canopy",
    "蓝天像大帐篷",
    "先看看草坡上的圆顶帐篷，再抬头看蓝天。白云弯弯的，像顶更大的帐篷盖着草原。"
  ],
  [
    "grasses",
    "绿草长到了天边",
    "远处的草坡看不到头。近处的草长得高，一阵微风过去，草尖像波浪一样摇。"
  ],
  [
    "herd",
    "草一低，牛羊露出来",
    "你猜高草后面藏着谁？大风一吹，高草朝一边低下去。瞧，是小牛和小绵羊！"
  ]
];
  const META={...INFO,pose:{pitch:.16,yaw:0,target:[0,.88,-.20],dist:[5.56,4.75]},
    light:{key:0xffe4b0,keyI:1.04,keyPos:[-1.1,3.6,2.4],hemiSky:0xd8edf9,hemiGnd:0x657056,
      hemiI:1.01,fill:0xe5efe1,fillI:.49,rim:0xffe9b9,rimI:.48},hasTour:true};
  const SCENES=[
    {name:'敕勒川，阴山下',line:0,dur:6.35,say:SAYS[0],
      pose:{pitch:.163,yaw:0,target:[0,.88,-.20],dist:[5.56,4.75],noFit:true}},
    {name:'天似穹庐，笼盖四野',line:2,dur:6.40,say:SAYS[1],
      pose:{pitch:.074,yaw:0,target:[-.07,1.07,-.21],dist:[4.96,4.23],noFit:true}},
    {name:'天苍苍，野茫茫',line:4,dur:6.45,say:SAYS[2],
      pose:{pitch:.118,yaw:0,target:[-.05,.76,-.19],dist:[4.46,3.66],noFit:true}},
    {name:'风吹草低见牛羊',line:6,dur:6.55,say:SAYS[3],
      pose:{pitch:.136,yaw:0,target:[.02,.65,-.14],dist:[4.03,3.19],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.48,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const WIDTH=2.95,HEIGHT=WIDTH*2/3,ALIGN=-.55;
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:chilege';book.add(root);
    function ease(t,a,b){
      const x=clamp((t-a)/(b-a),0,1);
      return x*x*(3-2*x);
    }
    function flat(map){
      return new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.32,toneMapped:false});
    }
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,flat(texFromImage(ASSETS[key],w,h,false,res)));
    }
    const layers=[
      {key:'base',z:-.81,delay:.013},{key:'yinshan_mid',z:-.65,delay:.068},
      {key:'meadow_mid',z:-.48,delay:.112}
    ].map(def=>{
      const geo=new T.PlaneGeometry(WIDTH,HEIGHT);geo.translate(0,HEIGHT/2,0);
      const mesh=paper(def.key,WIDTH,HEIGHT,1536,geo);
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      return {def,mesh,holder,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(ALIGN-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);l.holder.scale.set(k,k,1);
      }
    }
    function texture(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    function oval(rgb){
      return texture(128,128,ctx=>{
        const g=ctx.createRadialGradient(64,64,1,64,64,62);
        g.addColorStop(0,'rgba('+rgb+',.85)');
        g.addColorStop(.38,'rgba('+rgb+',.49)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
      });
    }
    function wash(w,h,map,blend=T.NormalBlending){
      return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending:blend,side:T.DoubleSide}));
    }
    const sky=layers[0].mesh;
    const capHeight=.38;
    const capShape=new T.PlaneGeometry(WIDTH,capHeight);
    const capUV=capShape.attributes.uv;
    for(let i=0;i<capUV.count;i++) capUV.setY(i,1-capUV.getY(i)*.078);
    const cap=new T.Mesh(capShape,sky.material);
    cap.position.set(0,HEIGHT+capHeight/2-.0006,0);sky.add(cap);
    const cloud=paper('cloud_arc',WIDTH,HEIGHT,1536);
    cloud.name='chilege:cloud';
    cloud.material.transparent=true;cloud.material.alphaTest=.025;cloud.material.depthWrite=false;
    cloud.position.set(0,HEIGHT/2,.036);sky.add(cloud);
    const daybreak=wash(2.87,1.05,oval('255,229,160'),T.AdditiveBlending);
    daybreak.position.set(-.12,.81,.039);sky.add(daybreak);
    const field=layers[2].mesh;
    const herd=new T.Group();herd.name='chilege:herd';field.add(herd);
    const hoofShadow=oval('42,68,22');
    const animals=[
      {key:'cow',x:-.55,y:.335,z:.106,w:.53,h:.464},
      {key:'sheep_b',x:-.05,y:.323,z:.121,w:.339,h:.231},
      {key:'sheep_a',x:.40,y:.342,z:.080,w:.35,h:.327},
      {key:'sheep_b',x:.77,y:.364,z:.072,w:.258,h:.173}
    ].map(({key,x,y,z,w,h},i)=>{
      const shape=new T.PlaneGeometry(w,h);shape.translate(0,h/2,0);
      const m=paper(key,w,h,850,shape);
      m.name='chilege:animal'+i;m.position.set(x,y,z);
      if(i===3) m.scale.x=-1;
      herd.add(m);
      const shadow=wash(w*1.21,.071,hoofShadow);
      shadow.position.set(x+.009,y+.011,z-.019);herd.add(shadow);
      return {m,shadow};
    });

    const textureA=texFromImage(ASSETS.grass_a,.54,.78,false,980);
    const textureB=texFromImage(ASSETS.grass_b,.54,.78,false,980);
    const grassMat=[flat(textureA),flat(textureB)];
    const front=new T.Group();front.name='chilege:grass-bank';
    field.add(front);
    const reeds=[];
    for(let row=0;row<2;row++){
      for(let i=0;i<14;i++){
        const x=-1.24+i*.181+row*.065;
        const y=.266-row*.059+.014*Math.sin(i*1.74);
        const h=.69+row*.105+.064*Math.sin(i*2.35+row);
        const w=.50+.035*Math.cos(i*1.49+row);
        const geo=new T.PlaneGeometry(w,h,6,18);geo.translate(0,h/2,0);
        const mat=grassMat[(i+row)%2];
        const m=new T.Mesh(geo,mat);
        m.name='chilege:grass'+row+'-'+i;
        m.position.set(x,y,.171+row*.089+(i%3)*.003);
        front.add(m);
        const verts=geo.attributes.position;
        reeds.push({m,x,y,h,verts,rest:verts.array.slice(),phase:i*.78+row,mirror:i%4===2?-1:1});
      }
    }
    const windMap=texture(160,80,ctx=>{
      const streak=ctx.createLinearGradient(0,0,0,80);
      streak.addColorStop(0,'rgba(211,248,232,0)');
      streak.addColorStop(.37,'rgba(213,248,236,.45)');
      streak.addColorStop(.54,'rgba(247,255,237,.79)');
      streak.addColorStop(1,'rgba(211,248,232,0)');
      ctx.fillStyle=streak;ctx.fillRect(0,0,160,80);
      ctx.globalCompositeOperation='destination-in';
      const tap=ctx.createLinearGradient(0,0,160,0);
      tap.addColorStop(0,'rgba(0,0,0,0)');
      tap.addColorStop(.24,'rgba(0,0,0,.73)');
      tap.addColorStop(.61,'rgba(0,0,0,1)');
      tap.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=tap;ctx.fillRect(0,0,160,80);
    });
    const segments=56;
    const gusts=Array.from({length:2},(_,band)=>{
      const geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(6*(segments+1)),3);
      const uv=[],indices=[];
      for(let i=0;i<=segments;i++){
        uv.push(i/segments,0,i/segments,1);
        if(i<segments)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      geo.setAttribute('position',p);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(indices);
      const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:windMap,transparent:true,depthWrite:false,
        opacity:0,side:T.DoubleSide,toneMapped:false}));
      m.frustumCulled=false;m.name='chilege:gust'+band;field.add(m);
      return {m,p,band};
    });

    const spotsMap={};
    const points=[[-.59,1.02,-.19],[-.31,1.39,-.17],[.24,.94,-.09],[.63,.79,-.08]];
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...points[act]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,start=0,visibleAt=null;
    function setScene(index,options={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||options.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!options.force&&!options.fresh&&now-start<700) return i;
      activeAct=i;start=now;visibleAt=null;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!options.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1050,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,activeAct),ready=layers[2].p>.67;
      if(ready&&visibleAt===null)visibleAt=now;
      const t=STILL?[2.7,3.25,3.45,4.62][act]:Math.max(0,(now-(visibleAt??start))/1000);
      const final=act===3;
      const heightScale=act<2?.50:1;
      const canopy=act===1?ease(t,.25,4.72):0;
      cap.visible=ready&&act===1;
      cloud.position.x=.013*Math.sin(.72*t)-.018*canopy;
      cloud.position.y=HEIGHT/2+.045*canopy+.007*Math.sin(t);
      cloud.scale.x=(act===1?.932:1)+.065*canopy;
      cloud.visible=ready;
      daybreak.visible=ready&&act===1;
      daybreak.material.opacity=.13+.19*canopy;

      front.visible=ready;
      reeds.forEach(({m,x,y,h,verts,rest,mirror,phase})=>{
        m.position.y=y-(act<2?.043:0);
        m.scale.y=heightScale*(1-.27*ease(Math.abs(x),.91,1.32));
        const at=.49+(x+1.24)*.43;
        const press=final?ease(t,at,at+.83):0;
        const hold=.96+.035*Math.sin(t*2.6-phase);
        const bend=press*hold;
        const sway=(act===2?.082:.033)*Math.sin(t*2.05-phase)*(1-.81*bend);
        for(let i=0;i<verts.count;i++){
          const xx=rest[i*3]*mirror,y=rest[i*3+1],u=y/h;
          const drift=h*(sway*u*u+.62*bend*u*u);
          const newY=h*((1-.956*bend)*u+.075*bend*Math.sin(Math.PI*u));
          verts.setXYZ(i,xx+drift,newY,-.052*bend*u*u);
        }
        verts.needsUpdate=true;
        m.userData.bend=bend;
      });
      herd.visible=ready&&final;
      for(const {shadow} of animals) shadow.material.opacity=.40;
      gusts.forEach(({m,p,band})=>{
        const local=t-band*.23;
        const power=final?ease(local,.39,.69)*(1-ease(local,1.45,2.26)):0;
        m.visible=ready&&power>.01;
        m.material.opacity=.66*power;
        const center=lerp(-1.62,1.73,clamp((local-.35)/1.97,0,1));
        for(let i=0;i<=segments;i++){
          const s=i/segments;
          const k=Math.sin(Math.PI*s);
          const x=center+1.48*(s-.5);
          const y=.64+band*.091+.12*Math.sin(s*5.8+band*.72)*k-.063*s;
          const z=.37+.142*k+band*.029;
          const w=.046*k*(1+.39*Math.sin(s*8.1));
          p.setXYZ(2*i,x,y-w,z);p.setXYZ(2*i+1,x,y+w,z);
        }
        p.needsUpdate=true;
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      dispose(){
        const maps=new Set(),mats=new Set(),geos=new Set();
        root.traverse(o=>{
          if(o.geometry)geos.add(o.geometry);
          if(!o.material)return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex)maps.add(o.material.map);
        });
        geos.forEach(x=>x.dispose());mats.forEach(x=>x.dispose());maps.forEach(x=>x.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#829751');g.addColorStop(.29,'#78944e');
      g.addColorStop(.68,'#5e7843');g.addColorStop(1,'#566b3b');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2400;i++){
        ctx.fillStyle=i%3?'rgba(237,226,154,.16)':'rgba(39,66,29,.14)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,22),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('chilege',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

