/* 纸上山河 · 四年级上 · 夏日绝句 */
(function(){
  const ASSETS={
  "base": "./poems/xiarijueju/assets/base.webp",
  "mid": "./poems/xiarijueju/assets/mid.webp",
  "warrior": "./poems/xiarijueju/assets/warrior.webp",
  "front_boot": "./poems/xiarijueju/assets/front_boot.webp",
  "turning": "./poems/xiarijueju/assets/turning.webp",
  "boat": "./poems/xiarijueju/assets/boat.webp",
  "boat_arm": "./poems/xiarijueju/assets/boat_arm.webp",
  "poet": "./poems/xiarijueju/assets/poet.webp"
};
  const VOICES={
  "夏日绝句。李清照。": "./poems/xiarijueju/voice/title.mp3",
  "生当作人杰": "./poems/xiarijueju/voice/line1.mp3",
  "死亦为鬼雄": "./poems/xiarijueju/voice/line2.mp3",
  "至今思项羽": "./poems/xiarijueju/voice/line3.mp3",
  "不肯过江东": "./poems/xiarijueju/voice/line4.mp3",
  "生当作人杰。活着要做有担当、有骨气的人中豪杰。": "./poems/xiarijueju/voice/act1.mp3",
  "死亦为鬼雄。即使死了，仍要做有气节、令人敬重的英雄。": "./poems/xiarijueju/voice/act2.mp3",
  "至今思项羽。李清照想起项羽兵败，退到了乌江边。": "./poems/xiarijueju/voice/act3.mp3",
  "不肯过江东。项羽觉得无颜面对江东父老，宁死也不肯乘船渡江。": "./poems/xiarijueju/voice/act4.mp3",
  "诗人说，活着应当做有担当、有骨气的人中豪杰。": "./poems/xiarijueju/voice/tour1.mp3",
  "诗人接着说，连死后也要做鬼中的英雄。她敬重的是生死都守得住的气节。": "./poems/xiarijueju/voice/tour2.mp3",
  "李清照想起了项羽。他兵败退到乌江，乌江亭长把船靠过来，请他渡江。": "./poems/xiarijueju/voice/tour3.mp3",
  "项羽带出去的江东子弟没能回来，他觉得无颜见江东父老。船就停在眼前，他望着对岸，宁死也不肯过江。": "./poems/xiarijueju/voice/tour4.mp3"
};
  const INFO={
  "id": "xiarijueju",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "夏日绝句",
  "author": "李清照",
  "seal": "李",
  "lines": [
    "生当作人杰",
    "死亦为鬼雄",
    "至今思项羽",
    "不肯过江东"
  ]
};
  const SAYS=[
  "生当作人杰。活着要做有担当、有骨气的人中豪杰。",
  "死亦为鬼雄。即使死了，仍要做有气节、令人敬重的英雄。",
  "至今思项羽。李清照想起项羽兵败，退到了乌江边。",
  "不肯过江东。项羽觉得无颜面对江东父老，宁死也不肯乘船渡江。"
];
  const STOPS=[
  [
    "hero",
    "活着要做人中豪杰",
    "诗人说，活着应当做有担当、有骨气的人中豪杰。"
  ],
  [
    "resolve",
    "生死都要有气节",
    "诗人接着说，连死后也要做鬼中的英雄。她敬重的是生死都守得住的气节。"
  ],
  [
    "remember",
    "想起项羽兵败到乌江",
    "李清照想起了项羽。他兵败退到乌江，乌江亭长把船靠过来，请他渡江。"
  ],
  [
    "refuse",
    "望着江东，决意不渡",
    "项羽带出去的江东子弟没能回来，他觉得无颜见江东父老。船就停在眼前，他望着对岸，宁死也不肯过江。"
  ]
];
  const PIECES={
  "warrior": [
    145,
    14,
    498,
    504,
    419,
    499
  ],
  "front_boot": [
    415,
    393,
    503,
    498,
    446,
    421
  ],
  "turning": [
    0,
    0,
    500,
    383,
    250,
    381
  ],
  "boat": [
    40,
    627,
    726,
    946,
    383,
    944
  ],
  "boat_arm": [
    212,
    667,
    399,
    802,
    242,
    722
  ],
  "poet": [
    1024,
    530,
    1232,
    1005,
    1128,
    1003
  ]
};
  const MID='mid',GROUND=["#8f927e", "#73877d", "#6c7e75"];
  const POINTS=[[-0.18, 0.76, 0.35], [0.06, 0.68, 0.32], [0.46, 0.61, 0.36], [0.5, 0.64, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.03,0.78,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.24,0.79,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.42,0.76,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.53,0.77,-.08],dist:[4.71,3.84],noFit:true},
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
    function waves(parent,color){
      const tex=painted(256,64,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,64);
        g.addColorStop(0,'transparent');g.addColorStop(.48,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,256,64);
        ctx.globalCompositeOperation='destination-in';
        const h=ctx.createLinearGradient(0,0,256,0);
        h.addColorStop(0,'transparent');h.addColorStop(.23,'black');
        h.addColorStop(.73,'black');h.addColorStop(1,'transparent');
        ctx.fillStyle=h;ctx.fillRect(0,0,256,64);
      });
      const marks=Array.from({length:8},(_,index)=>{
        const g=new T.BufferGeometry(),n=36;
        const pos=new T.BufferAttribute(new Float32Array((n+1)*6),3);
        const uv=[],idx=[];
        for(let i=0;i<=n;i++){
          uv.push(i/n,0,i/n,1);
          if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
        }
        g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
        const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,transparent:true,
          opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
        m.name='water-ripple';m.frustumCulled=false;parent.add(m);
        return {m,n,pos,index};
      });
      return (t,opacity,x=0)=>{
        for(const {m,n,pos,index} of marks){
          m.visible=opacity>.001;
          if(!m.visible)continue;
          m.material.opacity=opacity*(.56+.29*Math.sin(t*2.1-index*.9));
          for(let i=0;i<=n;i++){
            const u=i/n,edge=Math.sin(Math.PI*u);
            const cx=x+(u-.5)*(1.60+index*.12)+.22*Math.sin(t*.72-index*.44);
            const cy=.88-index*.062+.016*edge*Math.sin(t*2.6+u*12-index);
            const width=(.011+index*.0014)*edge;
            const z=-.046+index*.009+edge*.025;
            pos.setXYZ(i*2,cx,cy-width,z);pos.setXYZ(i*2+1,cx,cy+width,z);
          }
          pos.needsUpdate=true;
        }
      };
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
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1060,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    const animate=makeActors({T,root,stage,layers,paper,painted,waves,ease,clamp,lerp,E});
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
  function makeActors({T,stage,paper,painted,waves,ease,lerp,E}){
    const pos=(x,y)=>[W*(x/1536-.5),H*(1-y/1024)];
    const group=(x=768,y=512,z=.10,parent=stage)=>{
      const o=new T.Group();
      o.position.set(...pos(x,y),z);
      parent.add(o);
      return o;
    };
    function place(o,x,y,z=o.position.z){o.position.set(...pos(x,y),z);}
    function joint(root,key,units,ax,ay,z=0) {
      const [l,t,r,b,px,py]=PIECES[key];
      const pivot=new T.Group();
      pivot.position.set((px-ax)*units,(ay-py)*units,z);
      const image=paper(key,(r-l)*units,(b-t)*units,700);
      image.position.set(((l+r)/2-px)*units,(py-(t+b)/2)*units,0);
      pivot.add(image);
      root.add(pivot);
      return pivot;
    }
    function decoration(w,h,draw,parent=stage,order=1){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:painted(192,192,draw),transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
      m.renderOrder=order;
      parent.add(m);
      return m;
    }
    function softOval(w,h,color,parent=stage,order=1){
      return decoration(w,h,ctx=>{
        const gradient=ctx.createRadialGradient(96,96,0,96,96,92);
        gradient.addColorStop(0,color);
        gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,192,192);
      },parent,order);
    }
    function prop(key,unit,x,y,z=.13){
      const root=group(x,y,z);
      joint(root,key,unit,...PIECES[key].slice(4),.006);
      return root;
    }
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
    }
    const upright=group(629,866,.181);
    const heroAnchor=PIECES.warrior.slice(4);
    joint(upright,'front_boot',.00127,...heroAnchor,-.012);
    joint(upright,'warrior',.00127,...heroAnchor,.008);
    shadow(upright,.46);
    const resolute=prop('turning',.00122,678,883,.177);
    shadow(resolute,.42);
    const crossing=group(1097,823,.134);
    const bankAnchor=PIECES.boat.slice(4);
    const beckon=joint(crossing,'boat_arm',.00105,...bankAnchor,-.015);
    const beckonSeam=E.limitPaperSleeve(beckon,-0.16,0.16);
    joint(crossing,'boat',.00105,...bankAnchor,.008);
    crossing.scale.x=-1;
    const witness=prop('poet',.00055,366,890,.109);
    shadow(witness,.20);
    const warn=softOval(.86,1.22,'rgba(146,184,229,.61)',stage,1);
    const dusk=decoration(W,H,ctx=>{ctx.fillStyle='rgba(38,58,96,.63)';ctx.fillRect(0,0,192,192);},stage,2);
    dusk.position.set(0,H/2,.065);
    const wake=waves(stage,'rgba(192,229,224,.72)');
    return (act,t)=>{
      const fades=act===1?ease(t,.14,4.77):act===0?0:.73;
      dusk.material.opacity=fades*.80;
      upright.visible=act<2;
      place(upright,624,872,.181);
      upright.scale.setScalar(lerp(.91,1,ease(t,.08,2.18)));
      upright.rotation.z=.012*Math.sin(t*1.6);
      resolute.visible=act>=2;
      place(resolute,661,884,.185);
      const gaze=act===3?ease(t,1.04,2.77):0;
      resolute.rotation.y=-.13*(1-gaze);
      resolute.rotation.z=.009*Math.sin(t*1.65)+.035*gaze;
      const land=act>=2?ease(t,.38,2.36):0;
      crossing.visible=act>=2;
      place(crossing,act===2?lerp(1483,1098,land):1098,823+6*Math.sin(t*2.9),.137);
      crossing.rotation.z=.041*Math.sin(t*3.15);
      const call=act===2?ease(t,1.3,2.25)*(1-ease(t,4.0,5.18)):0;
      beckon.visible=call>.25;
      beckon.rotation.z=.10*Math.sin(t*4.6)*call;
      beckonSeam();
      witness.visible=act===2;witness.rotation.z=.022*Math.sin(t*2.1);
      place(warn,632,648,.102);
      warn.material.opacity=act===1?.46*fades:act===0?.16:.14;
      wake(t,act>=2?.28:.15,.61);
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

