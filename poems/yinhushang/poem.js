/* 纸上山河 · 三年级上 · 饮湖上初晴后雨 */
(function(){
  const ASSETS={
  "base": "./poems/yinhushang/assets/base.webp",
  "mid": "./poems/yinhushang/assets/mid.webp",
  "rain": "./poems/yinhushang/assets/rain.webp",
  "mirror": "./poems/yinhushang/assets/mirror.webp",
  "round_scene": "./poems/yinhushang/assets/round_scene.webp",
  "round_back": "./poems/yinhushang/assets/round_back.webp",
  "xishi_light": "./poems/yinhushang/assets/xishi_light.webp",
  "xishi_rich": "./poems/yinhushang/assets/xishi_rich.webp",
  "lake_rain_arch": "./poems/yinhushang/assets/lake_rain_arch.webp",
  "lake_sun_arch": "./poems/yinhushang/assets/lake_sun_arch.webp"
};
  const VOICES={
  "饮湖上初晴后雨。苏轼。": "./poems/yinhushang/voice/title.mp3",
  "水光潋滟晴方好": "./poems/yinhushang/voice/line1.mp3",
  "山色空蒙雨亦奇": "./poems/yinhushang/voice/line2.mp3",
  "欲把西湖比西子": "./poems/yinhushang/voice/line3.mp3",
  "淡妆浓抹总相宜": "./poems/yinhushang/voice/line4.mp3",
  "水光潋滟晴方好。晴天的西湖亮晶晶，一层一层闪着金光。": "./poems/yinhushang/voice/act1.mp3",
  "山色空蒙雨亦奇。下雨了，远处青山像躲进了薄薄的纱里。": "./poems/yinhushang/voice/act2.mp3",
  "欲把西湖比西子。瞧，西湖像西施一样美。": "./poems/yinhushang/voice/act3.mp3",
  "淡妆浓抹总相宜。雨湖像淡妆，晴湖像浓妆，都美！": "./poems/yinhushang/voice/act4.mp3",
  "看湖面。太阳一照，水波一闪一闪。": "./poems/yinhushang/voice/tour1.mp3",
  "细雨落下来，云雾把远山遮得朦朦胧胧。": "./poems/yinhushang/voice/tour2.mp3",
  "左边是西湖，右边是西施。苏轼看着这么美的西湖，就想起了这位美人。": "./poems/yinhushang/voice/tour3.mp3",
  "细雨让西湖像西施画了淡妆。太阳让西湖像西施涂了红红的胭脂。还是同一个西湖，晴天雨天都好看。": "./poems/yinhushang/voice/tour4.mp3"
};
  const INFO={
  "id": "yinhushang",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "饮湖上初晴后雨",
  "author": "苏轼",
  "seal": "苏",
  "lines": [
    "水光潋滟晴方好",
    "山色空蒙雨亦奇",
    "欲把西湖比西子",
    "淡妆浓抹总相宜"
  ]
};
  const SAYS=[
  "水光潋滟晴方好。晴天的西湖亮晶晶，一层一层闪着金光。",
  "山色空蒙雨亦奇。下雨了，远处青山像躲进了薄薄的纱里。",
  "欲把西湖比西子。瞧，西湖像西施一样美。",
  "淡妆浓抹总相宜。雨湖像淡妆，晴湖像浓妆，都美！"
];
  const STOPS=[
  [
    "sun",
    "太阳照亮西湖",
    "看湖面。太阳一照，水波一闪一闪。"
  ],
  [
    "rain",
    "下雨时的西湖",
    "细雨落下来，云雾把远山遮得朦朦胧胧。"
  ],
  [
    "mirror",
    "西湖像西施一样美",
    "左边是西湖，右边是西施。苏轼看着这么美的西湖，就想起了这位美人。"
  ],
  [
    "both",
    "晴天雨天都好看",
    "细雨让西湖像西施画了淡妆。太阳让西湖像西施涂了红红的胭脂。还是同一个西湖，晴天雨天都好看。"
  ]
];
  const MID='mid',GROUND=['#85a59b', '#81a99e', '#7c9f8c'];
  const POINTS=[[0.21, 0.69, 0.13], [0.53, 1.13, 0.2], [0.49, 0.94, 0.39], [0.64, 0.79, 0.4]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.85,-.08],dist:[5.65,4.77],noFit:true},
    {pitch:0.121,yaw:0,target:[0.3,0.83,-.08],dist:[5.19,4.32],noFit:true},
    {pitch:0.112,yaw:0,target:[0.47,0.78,-.08],dist:[4.82,3.94],noFit:true},
    {pitch:0.103,yaw:0,target:[0.57,0.73,-.08],dist:[4.48,3.66],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
    const rain=paper('rain',W,H,1536,true);
    rain.position.set(0,H/2,.021);rain.renderOrder=-4;layers[0].holder.add(rain);
    const shore=layers[1].mesh;
    shore.material.transparent=true;shore.material.depthWrite=false;shore.renderOrder=-3;
    // The two halves of each comparison remain visible after their entrance.
    const comparison=new T.Group();
    comparison.position.set(.16,1.02,.23);
    stage.add(comparison);
    const beauty=new T.Group(),weather=new T.Group();
    comparison.add(beauty,weather);
    beauty.position.y=-.075;
    weather.position.y=-.215;

    function addArt(group,key,w,h,x,y,z,order){
      const mesh=paper(key,w,h,1024,true);
      mesh.position.set(x,y,z);
      mesh.renderOrder=order;
      group.add(mesh);
      return mesh;
    }
    function caption(group,text,x,y,ink,paperColor,width=.77){
      const pixels=Math.round(width/.77*384);
      const tex=painted(pixels,90,ctx=>{
        ctx.fillStyle=paperColor;
        ctx.beginPath();ctx.roundRect(3,3,pixels-6,84,39);ctx.fill();
        ctx.strokeStyle=ink;ctx.globalAlpha=.34;ctx.lineWidth=2;ctx.stroke();
        ctx.globalAlpha=1;ctx.fillStyle=ink;
        ctx.font='600 46px "Microsoft YaHei", sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(text,pixels/2,46);
      });
      const m=new T.Mesh(new T.PlaneGeometry(width,.18),new T.MeshBasicMaterial({
        map:tex,transparent:true,depthWrite:false,toneMapped:false}));
      m.position.set(x,y,.09);m.renderOrder=10;group.add(m);
      return m;
    }
    const lake=new T.Group(),portrait=new T.Group();
    lake.position.x=-.58;portrait.position.x=.60;
    beauty.add(lake,portrait);
    addArt(lake,'round_scene',.84,.84,0,.04,0,2);
    addArt(lake,'mirror',1.02,1.02,0,.04,.01,3);
    caption(lake,'西湖',0,-.51,'#23594d','#f2ecd4');
    addArt(portrait,'round_back',.91,.91,0,.04,0,2);
    addArt(portrait,'mirror',1.02,1.02,0,.04,.01,3);
    addArt(portrait,'xishi_light',.63,.86,-.005,.04,.025,4);
    caption(portrait,'西施',0,-.51,'#23594d','#f2ecd4');
    const like=caption(beauty,'像',.01,-.51,'#7c532f','#fbefd3',.21);

    function weatherSide(x,panel,face,words,ink,stock){
      const mount=new T.Group();
      mount.position.x=x;
      weather.add(mount);
      addArt(mount,panel,1.08,1.12,0,.03,0,4);
      addArt(mount,face,.63,.86,.01,-.056,.028,5);
      caption(mount,words,0,-.56,ink,stock);
      return mount;
    }
    const rainy=weatherSide(-.58,'lake_rain_arch','xishi_light','雨天 · 淡妆','#23565d','#ecf2e6');
    const sunny=weatherSide(.58,'lake_sun_arch','xishi_rich','晴天 · 浓妆','#803b2b','#fcf0cc');

    function reveal(group,amount,offset){
      group.visible=amount>.008;
      group.position.y=lerp(offset,0,amount);
      group.scale.setScalar(lerp(.91,1,amount));
      group.traverse(o=>{if(o.isMesh)o.material.opacity=amount;});
    }

    function halo(c){
      return painted(192,192,ctx=>{
        const g=ctx.createRadialGradient(96,96,1,96,96,96);
        g.addColorStop(0,c);g.addColorStop(.47,c.replace(/[\d.]+\)$/,'0.20)'));
        g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      });
    }
    const fogMap=halo('rgba(219,227,227,.91)'),sunMap=halo('rgba(255,220,114,.93)');
    const golden=new T.Mesh(new T.PlaneGeometry(.83,.77),new T.MeshBasicMaterial({map:sunMap,
      transparent:true,depthWrite:false,toneMapped:false}));
    golden.position.set(.49,1.64,.039);stage.add(golden);
    const clouds=Array.from({length:4},(_,i)=>{
      const m=new T.Mesh(new T.PlaneGeometry(1.48+i*.10,.42),new T.MeshBasicMaterial({map:fogMap,
        transparent:true,opacity:0,depthWrite:false,toneMapped:false}));
      stage.add(m);return m;
    });
    const dropCount=136, rainGeom=new T.BufferGeometry();
    const stream=new T.BufferAttribute(new Float32Array(dropCount*6),3);
    rainGeom.setAttribute('position',stream);
    const lines=new T.LineSegments(rainGeom,new T.LineBasicMaterial({color:0xd8e9e8,transparent:true,
      depthWrite:false,opacity:0}));
    lines.frustumCulled=false;stage.add(lines);
    const shimmer=waves(stage,'rgba(251,228,146,.77)');
    const dist=(x)=>x-Math.floor(x);
    return (act,t)=>{
      const grey=act===1?ease(t,.21,2.55):act===2?.78:act===3?.88:0;
      rain.visible=grey>.002;rain.material.opacity=grey;
      shore.material.opacity=1-grey;
      golden.visible=act<2;
      golden.material.opacity=.68*(1-grey);
      shimmer(t,act===0?.82:act===1?.20*(1-grey):0,.04);
      for(let i=0;i<clouds.length;i++){
        const m=clouds[i];m.visible=act===1;
        m.position.set(-1.15+i*.68+.35*Math.sin(t*.46+i*.71),1.05+i*.087,.048+i*.026);
        m.material.opacity=grey*(.26+i*.045);
      }
      lines.visible=act===1&&grey>.012;
      lines.material.opacity=.42*grey;
      if(lines.visible){
        for(let i=0;i<dropCount;i++){
          const x=-1.43+dist(i*.618+t*.043)*2.77;
          const y=.28+dist(i*.393-t*(.40+(i%7)*.019))*1.56;
          const len=.032+(i%5)*.014;
          stream.setXYZ(i*2,x,y,.211);
          stream.setXYZ(i*2+1,x+len*.34,y-len,.218);
        }
        stream.needsUpdate=true;
      }
      beauty.visible=act===2;
      weather.visible=act===3;
      if(beauty.visible){
        reveal(lake,ease(t,.18,.85),-.08);
        reveal(portrait,ease(t,1.03,2.27),-.16);
        like.material.opacity=ease(t,1.60,2.42);
      }
      if(weather.visible){
        reveal(rainy,ease(t,.10,1.0),-.10);
        reveal(sunny,ease(t,1.13,2.26),-.13);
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

