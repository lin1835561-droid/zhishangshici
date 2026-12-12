/* 纸上山河 · 三年级上 · 望洞庭 */
(function(){
  const ASSETS={
  "base": "./poems/wangdongting/assets/base.webp",
  "mid": "./poems/wangdongting/assets/mid.webp",
  "island": "./poems/wangdongting/assets/island.webp",

  "matte_mirror": "./poems/wangdongting/assets/matte_mirror.webp"
};
  const VOICES={
  "望洞庭。刘禹锡。": "./poems/wangdongting/voice/title.mp3",
  "湖光秋月两相和": "./poems/wangdongting/voice/line1.mp3",
  "潭面无风镜未磨": "./poems/wangdongting/voice/line2.mp3",
  "遥望洞庭山水翠": "./poems/wangdongting/voice/line3.mp3",
  "白银盘里一青螺": "./poems/wangdongting/voice/line4.mp3",
  "湖光秋月两相和。秋月升上来，天上的月亮和湖里的月影照着彼此。": "./poems/wangdongting/voice/act1.mp3",
  "潭面无风镜未磨。湖上没有风，静静的湖面像一面还没磨亮的铜镜。": "./poems/wangdongting/voice/act2.mp3",
  "遥望洞庭山水翠。望向远处，青绿的君山立在宽宽的洞庭湖里。": "./poems/wangdongting/voice/act3.mp3",
  "白银盘里一青螺。银白的湖像一只银盘，青绿的君山像盘里的一颗青螺。": "./poems/wangdongting/voice/act4.mp3",
  "秋天夜里，圆月慢慢升上去，湖里也映出一个圆圆的月亮。": "./poems/wangdongting/voice/tour1.mp3",
  "风停了，湖面平平的，有一点柔柔的银光。": "./poems/wangdongting/voice/tour2.mp3",
  "往远处看，宽宽的洞庭湖中间，有一座青绿的小君山。": "./poems/wangdongting/voice/tour3.mp3",
  "白亮的湖像银盘，小君山像一颗青螺，正好托在盘子的中间。": "./poems/wangdongting/voice/tour4.mp3"
};
  const INFO={
  "id": "wangdongting",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "望洞庭",
  "author": "刘禹锡",
  "seal": "刘",
  "lines": [
    "湖光秋月两相和",
    "潭面无风镜未磨",
    "遥望洞庭山水翠",
    "白银盘里一青螺"
  ]
};
  const SAYS=[
  "湖光秋月两相和。秋月升上来，天上的月亮和湖里的月影照着彼此。",
  "潭面无风镜未磨。湖上没有风，静静的湖面像一面还没磨亮的铜镜。",
  "遥望洞庭山水翠。望向远处，青绿的君山立在宽宽的洞庭湖里。",
  "白银盘里一青螺。银白的湖像一只银盘，青绿的君山像盘里的一颗青螺。"
];
  const STOPS=[
  [
    "moon",
    "看天上的月亮和水里的月亮",
    "秋天夜里，圆月慢慢升上去，湖里也映出一个圆圆的月亮。"
  ],
  [
    "still",
    "湖水静得像一面镜子",
    "风停了，湖面平平的，有一点柔柔的银光。"
  ],
  [
    "island",
    "湖心有一座青山",
    "往远处看，宽宽的洞庭湖中间，有一座青绿的小君山。"
  ],
  [
    "shell",
    "大银盘里有一颗青螺",
    "白亮的湖像银盘，小君山像一颗青螺，正好托在盘子的中间。"
  ]
];
  const MID='mid',GROUND=['#829fa1', '#6c9396', '#677d90'];
  const POINTS=[[0.11, 1.27, 0.2], [0.27, 0.77, 0.19], [0.21, 1.03, 0.22], [0.41, 0.76, 0.28]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.81,-.08],dist:[5.65,4.77],noFit:true},
    {pitch:0.121,yaw:0,target:[0.3,0.78,-.08],dist:[5.19,4.32],noFit:true},
    {pitch:0.112,yaw:0,target:[0.47,0.73,-.08],dist:[4.82,3.94],noFit:true},
    {pitch:0.103,yaw:0,target:[0.57,0.65,-.08],dist:[4.48,3.66],noFit:true},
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
        if(i===2){
          from.tgt.copy(to.tgt);from.pos.copy(to.tgt).lerp(to.pos,.81);
        }
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:i===2?1700:Math.min(1060,sceneFlyDur(SCENES[i]))});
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp}){
    function luminous(map,w,h,name){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,
        transparent:true,depthWrite:false,toneMapped:false}));
      m.name=name;stage.add(m);return m;
    }
    const moonMap=painted(256,256,ctx=>{
      const g=ctx.createRadialGradient(125,120,2,128,128,125);
      g.addColorStop(0,'#fff9dc');g.addColorStop(.60,'#edf8e8');
      g.addColorStop(.625,'#d9eff3');g.addColorStop(.646,'rgba(213,237,245,.46)');
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
    });
    const silver=painted(300,112,ctx=>{
      ctx.scale(300/112,1);
      const g=ctx.createRadialGradient(56,56,1,56,56,55);
      g.addColorStop(0,'rgba(237,249,241,.84)');g.addColorStop(.44,'rgba(179,211,217,.38)');
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.fillRect(0,0,112,112);
    });
    const moon=luminous(moonMap,.65,.65,'rising-moon');
    const copy=luminous(moonMap,.31,.185,'moon-reflection');
    const broad=luminous(silver,1.68,.55,'matte-lake-light');
    broad.position.set(-.01,.57,.062);
    const antique=paper('matte_mirror',1.47,.71,840,true);
    antique.position.set(.12,.59,.17);stage.add(antique);
    const island=paper('island',.62,.275,610,true);
    island.position.set(.07,.83,.185);stage.add(island);
    return (act,t)=>{
      const lift=act===0?ease(t,.24,3.74):1;
      const stillness=act===3?ease(t,.47,3.35):0;
      moon.position.set(.15,lerp(1.04,act===3?1.34:act===2?1.53:1.63,lift),.064);
      moon.scale.setScalar(act>=2?.79:1);
      moon.material.opacity=(.64+.36*lift)*(1-.22*stillness);
      copy.position.set(.15,lerp(.76,.49,lift),.106);
      copy.material.opacity=(.42+.43*lift)*(act===1?.38:1-.36*stillness);
      copy.scale.set(1+.028*(1-stillness)*Math.sin(t*1.6),1,1);
      broad.material.opacity=act===1?.72:act===3?.35+.25*stillness:.27;
      const reveal=act===1?ease(t,.62,2.81)*.72:0;
      antique.visible=reveal>.005;antique.material.opacity=reveal;
      antique.scale.setScalar(lerp(.90,1,ease(t,.62,2.81)));
      const land=act===2?ease(t,.38,2.87):act===3?1:0;
      island.visible=land>.005;
      island.material.opacity=land;
      island.position.y=lerp(.71,.83,land);
      island.scale.setScalar(.77+.23*land+.13*stillness);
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

