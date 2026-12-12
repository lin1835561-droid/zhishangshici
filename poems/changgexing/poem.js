/* 纸上山河 · 六年级下 · 长歌行 */
(function(){
  const ASSETS={
  "adew_distance": "./poems/changgexing/assets/rebuild/adew_distance.webp",
  "adew_terrain": "./poems/changgexing/assets/rebuild/adew_terrain.webp",
  "adew_near": "./poems/changgexing/assets/rebuild/adew_near.webp",
  "astudy_distance": "./poems/changgexing/assets/rebuild/astudy_distance.webp",
  "astudy_terrain": "./poems/changgexing/assets/rebuild/astudy_terrain.webp",
  "astudy_near": "./poems/changgexing/assets/rebuild/astudy_near.webp",
  "asea_distance": "./poems/changgexing/assets/rebuild/asea_distance.webp",
  "asea_terrain": "./poems/changgexing/assets/rebuild/asea_terrain.webp",
  "asea_near": "./poems/changgexing/assets/rebuild/asea_near.webp",
  "aspring_distance": "./poems/changgexing/assets/rebuild/aspring_distance.webp",
  "aspring_terrain": "./poems/changgexing/assets/rebuild/aspring_terrain.webp",
  "aspring_near": "./poems/changgexing/assets/rebuild/aspring_near.webp",
  "aautumn_distance": "./poems/changgexing/assets/rebuild/aautumn_distance.webp",
  "aautumn_terrain": "./poems/changgexing/assets/rebuild/aautumn_terrain.webp",
  "aautumn_near": "./poems/changgexing/assets/rebuild/aautumn_near.webp"
};
  const VOICES={
  "长歌行。汉乐府。": "./poems/changgexing/voice/title.mp3",
  "青青园中葵": "./poems/changgexing/voice/line1.mp3",
  "朝露待日晞": "./poems/changgexing/voice/line2.mp3",
  "阳春布德泽": "./poems/changgexing/voice/line3.mp3",
  "万物生光辉": "./poems/changgexing/voice/line4.mp3",
  "常恐秋节至": "./poems/changgexing/voice/line5.mp3",
  "焜黄华叶衰": "./poems/changgexing/voice/line6.mp3",
  "百川东到海": "./poems/changgexing/voice/line7.mp3",
  "何时复西归": "./poems/changgexing/voice/line8.mp3",
  "少壮不努力": "./poems/changgexing/voice/line9.mp3",
  "老大徒伤悲": "./poems/changgexing/voice/line10.mp3",
  "青青园中葵，朝露待日晞。天刚亮，园里的葵叶托着露珠。太阳升起，露珠慢慢晒干。": "./poems/changgexing/voice/act1.mp3",
  "阳春布德泽，万物生光辉。春光洒满田野，嫩叶和新花一道长起来，到处生气勃勃。": "./poems/changgexing/voice/act2.mp3",
  "常恐秋节至，焜黄华叶衰。春天的青叶到了秋天也会发黄枯萎，最好的时候会过去。": "./poems/changgexing/voice/act3.mp3",
  "百川东到海，何时复西归？一条条河流向东汇进大海，流过去的水，哪里还能倒转回来？": "./poems/changgexing/voice/act4.mp3",
  "少壮不努力，老大徒伤悲。时间也像流水。趁年少把想学的学好，等年老再后悔，已经来不及了。": "./poems/changgexing/voice/act5.mp3",
  "先看朝露贴在绿叶的边上。这里的葵是古时园里种的葵菜。晞就是说露水被太阳晒干。": "./poems/changgexing/voice/tour1.mp3",
  "从一片叶子看到整个春日田野。春光和暖气让田园里的万物一起生长。": "./poems/changgexing/voice/tour2.mp3",
  "同看圆叶，一幕是青翠，一幕是秋黄。作者想到繁盛的时节也会过去。": "./poems/changgexing/voice/tour3.mp3",
  "沿着水路看，从谷地来的河流合起来，往东进入开阔的大海。诗用这个去处写时间不会回头。": "./poems/changgexing/voice/tour4.mp3",
  "趁还有精力，把今天该学的学了，该做的做了。最后两句把园葵、秋叶和流水说成了惜时的道理。": "./poems/changgexing/voice/tour5.mp3"
};
  const INFO={"id":"changgexing","title":"长歌行","author":"汉乐府","seal":"乐","grade":"六年级下","gradeNum":6,"lines":["青青园中葵","朝露待日晞","阳春布德泽","万物生光辉","常恐秋节至","焜黄华叶衰","百川东到海","何时复西归","少壮不努力","老大徒伤悲"]};
  const ART={
    "adew":[{"asset":"adew_distance","depth":0,"xywh":[0.0,0.0,1.0,0.458333],"wind":false},{"asset":"adew_terrain","depth":1,"xywh":[0.0,0.047917,1.0,0.860417],"wind":false},{"asset":"adew_near","depth":2,"xywh":[0.0,0.358333,1.0,0.641667],"wind":false}],
    "astudy":[{"asset":"astudy_distance","depth":0,"xywh":[0.477778,0.1125,0.446528,0.451042],"wind":false},{"asset":"astudy_terrain","depth":1,"xywh":[0.093056,0.0,0.906944,0.860417],"wind":false},{"asset":"astudy_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}],
    "asea":[{"asset":"asea_distance","depth":0,"xywh":[0.0,0.0,1.0,0.5125],"wind":false},{"asset":"asea_terrain","depth":1,"xywh":[0.0,0.2375,1.0,0.7625],"wind":false},{"asset":"asea_near","depth":2,"xywh":[0.0,0.308333,1.0,0.691667],"wind":false}],
    "aspring":[{"asset":"aspring_distance","depth":0,"xywh":[0.121528,0.0,0.878472,0.408333],"wind":false},{"asset":"aspring_terrain","depth":1,"xywh":[0.08125,0.0,0.91875,1.0],"wind":false},{"asset":"aspring_near","depth":2,"xywh":[0.0,0.0,0.848611,1.0],"wind":false}],
    "aautumn":[{"asset":"aautumn_distance","depth":0,"xywh":[0.0,0.0,1.0,0.508333],"wind":false},{"asset":"aautumn_terrain","depth":1,"xywh":[0.0,0.066667,1.0,0.832292],"wind":false},{"asset":"aautumn_near","depth":2,"xywh":[0.0,0.342708,1.0,0.657292],"wind":false}],
  };
  const KEY_RES={
    "adew_distance":1440,
    "adew_terrain":1440,
    "adew_near":1440,
    "astudy_distance":643,
    "astudy_terrain":1306,
    "astudy_near":1440,
    "asea_distance":1440,
    "asea_terrain":1440,
    "asea_near":1440,
    "aspring_distance":1265,
    "aspring_terrain":1323,
    "aspring_near":1222,
    "aautumn_distance":1440,
    "aautumn_terrain":1440,
    "aautumn_near":1440,
  };
  const SPRITES={
  };
  const GROUND=["#968052","#5a6540"];
  const SHOTS=["adew","aspring","aautumn","asea","astudy"];
  const HOTSPOTS=[[0.34,0.65],[0.48,0.47],[0.45,0.7],[0.67,0.52],[0.51,0.61]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.250,0.940,-.10],dist:[6.35,5.86],noFit:true},
    {pitch:.11,target:[0.320,0.890,-.10],dist:[5.98,5.53],noFit:true},
    {pitch:.11,target:[0.220,0.830,-.10],dist:[5.61,5.18],noFit:true},
    {pitch:.11,target:[0.330,0.930,-.10],dist:[5.18,4.80],noFit:true},
    {pitch:.11,target:[0.290,0.880,-.10],dist:[4.76,4.46],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"青青园中葵，朝露待日晞",line:0,dur:7.20,say:"青青园中葵，朝露待日晞。天刚亮，园里的葵叶托着露珠。太阳升起，露珠慢慢晒干。",pose:VIEWS[0]},
    {name:"阳春布德泽，万物生光辉",line:2,dur:7.20,say:"阳春布德泽，万物生光辉。春光洒满田野，嫩叶和新花一道长起来，到处生气勃勃。",pose:VIEWS[1]},
    {name:"常恐秋节至，焜黄华叶衰",line:4,dur:7.20,say:"常恐秋节至，焜黄华叶衰。春天的青叶到了秋天也会发黄枯萎，最好的时候会过去。",pose:VIEWS[2]},
    {name:"百川东到海，何时复西归？",line:6,dur:7.20,say:"百川东到海，何时复西归？一条条河流向东汇进大海，流过去的水，哪里还能倒转回来？",pose:VIEWS[3]},
    {name:"少壮不努力，老大徒伤悲！",line:8,dur:7.20,say:"少壮不努力，老大徒伤悲。时间也像流水。趁年少把想学的学好，等年老再后悔，已经来不及了。",pose:VIEWS[4]},
  ];
  const STOPS=[
    ["act1","葵叶托起朝露","先看朝露贴在绿叶的边上。这里的葵是古时园里种的葵菜。晞就是说露水被太阳晒干。"],
    ["act2","阳春万物生长","从一片叶子看到整个春日田野。春光和暖气让田园里的万物一起生长。"],
    ["act3","绿叶染上秋色","同看圆叶，一幕是青翠，一幕是秋黄。作者想到繁盛的时节也会过去。"],
    ["act4","一路向东流进大海","沿着水路看，从谷地来的河流合起来，往东进入开阔的大海。诗用这个去处写时间不会回头。"],
    ["act5","今日努力，莫待老来","趁还有精力，把今天该学的学了，该做的做了。最后两句把园葵、秋叶和流水说成了惜时的道理。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.10,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function attachCurrent(T,parent,route,color,width){
    const center=new T.CatmullRomCurve3(route.map(([u,v])=>new T.Vector3(groundX(u),groundY(v),.017)));
    const count=12;
    const geometry=new T.BufferGeometry();
    const pos=new T.BufferAttribute(new Float32Array(count*6),3);
    geometry.setAttribute('position',pos);
    const mesh=new T.LineSegments(geometry,new T.LineBasicMaterial({
      color,transparent:true,opacity:width,depthWrite:false,toneMapped:false
    }));
    mesh.frustumCulled=false;
    parent.add(mesh);
    const start=new T.Vector3(),end=new T.Vector3();
    return (time,visible,speed=.075)=>{
      mesh.visible=visible;
      if(!visible)return;
      for(let i=0;i<count;i++){
        const phase=(time*speed+i*.083333)%1;
        center.getPoint(phase,start);
        center.getPoint(Math.min(1,phase+.023),end);
        pos.setXYZ(i*2,start.x,start.y,start.z);
        pos.setXYZ(i*2+1,end.x,end.y,end.z);
      }
      pos.needsUpdate=true;
    };
  }
  function makeMotion({T,scene}){
    const eastbound=attachCurrent(T,scene.asea.groups[1],
      [[.251,.639],[.387,.657],[.499,.637],[.602,.581],[.686,.544],[.781,.504],[.898,.488]],0xf6e7c2,.33);
    return (act,t,shot,ready)=>eastbound(t,ready&&act===3,.073);
  }

  const WIDTH=3.28,HEIGHT=WIDTH*2/3,REFERENCE_Z=-.55;
  const groundX=u=>WIDTH*(u-.5),groundY=v=>HEIGHT*(1-v);

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:'+META.id;
    book.add(root);

    const levels=[{key:'distant',z:-.93,delay:.018},{key:'terrain',z:-.55,delay:.067},
      {key:'foreground',z:-.28,delay:.121}].map(def=>{
      const holder=new T.Group(),mesh=new T.Group();
      mesh.material=new T.MeshBasicMaterial();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const materials=new Map();

    function ease(t,a,b){
      const p=clamp((t-a)/(b-a),0,1);
      return p*p*(3-2*p);
    }
    function sheet(key,w,h,segments=1,blend=false){
      let material=materials.get(key);
      if(!material){
        material=new T.MeshBasicMaterial({
          map:texFromImage(ASSETS[key],w,h,false,segments>1?1440:KEY_RES[key]||1440),
          side:T.DoubleSide,alphaTest:blend?.035:.20,transparent:blend,depthWrite:!blend,toneMapped:false
        });
        materials.set(key,material);
      }
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h,segments,segments),material);
      mesh.name=key;
      return mesh;
    }
    function place(node,u,v,z=node.position.z){
      node.position.set(groundX(u),groundY(v),z);
    }
    function assetGroup(){
      return levels.map(({mesh})=>{
        const group=new T.Group();
        group.visible=false;
        mesh.add(group);
        return group;
      });
    }
    const scenesByShot=Object.fromEntries(Object.entries(ART).map(([key,pieces])=>{
      const groups=assetGroup(),nodes={};
      for(const {asset,depth,xywh:[x,y,w,h],wind=false} of pieces){
        const seamBlend=asset.endsWith('_terrain')||asset.endsWith('_near');
        const mesh=sheet(asset,WIDTH*w,HEIGHT*h,wind?40:1,seamBlend);
        place(mesh,x+w/2,y+h/2);
        groups[depth].add(mesh);
        nodes[asset]=mesh;
      }
      return [key,{groups,nodes}];
    }));
    const effect=makeMotion({T,scene:scenesByShot,sheet,place,ease,clamp,lerp,E});
    function layout(){
      const c=camera.position,y=c.y-book.position.y;
      for(const layer of levels){
        const z=layer.def.z,k=(z-c.z)/(REFERENCE_Z-c.z);
        const compensation=z===REFERENCE_Z ? 1:.86;
        layer.holder.position.set(c.x*(1-k)*compensation,layer.holder.position.y,z);
        layer.oy=y*(1-k)*compensation;
        layer.holder.scale.set(k,k,1);
      }
    }
    const spotsMap={};
    const spots=TOUR.map(({key,title,body,act,cam})=>{
      const node=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      node.position.set(groundX(HOTSPOTS[act][0]),groundY(HOTSPOTS[act][1]),.19);
      node.scale.setScalar(.049);
      node.userData={key,sz:.049};
      root.add(node);
      spotsMap[key]={name:title,desc:body,tag:'找一找',act,cam,sprite:node};
      return node;
    });

    let activeAct=-1,started=0,readyAt=null,activeShot;
    function changeShot(key){
      if(activeShot===key)return;
      if(activeShot) scenesByShot[activeShot].groups.forEach(group=>{group.visible=false;});
      activeShot=key;
      scenesByShot[activeShot].groups.forEach(group=>{group.visible=true;});
      root.userData.shot=key;
    }
    function setScene(index,options={}){
      const i=(index%SCENES.length+SCENES.length)%SCENES.length;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      const first=activeAct<0||options.fresh;
      if(i===activeAct&&!options.force&&!options.fresh&&now-started<700)return i;
      activeAct=i;started=now;readyAt=null;
      changeShot(SHOTS[i]);
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!options.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(880,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      const i=Math.max(0,activeAct);
      const ready=levels[2].p>.64;
      if(ready&&readyAt===null)readyAt=now;
      const t=STILL?3.85:Math.max(0,(now-(readyAt??started))/1000);
      const change=SHOT_WINDOWS.find(window=>window.act===i&&t>=window.from&&t<window.until);
      const shot=change?.key??SHOTS[i];
      changeShot(shot);
      layout();
      effect(i,t,shot,ready);
      spots.forEach((node,index)=>{node.visible=ready&&index===i;});
    }
    return {id:META.id,root,layers:levels,layout,scenes:SCENES,setScene,
      sceneIndex:()=>activeAct,spots,spotsMap,update,dispose(){
        const geometries=new Set(),mats=new Set(),textures=new Set();
        root.traverse(node=>{
          if(node.geometry)geometries.add(node.geometry);
          if(node.material){
            mats.add(node.material);
            if(node.material.map&&node.material.map!==dotTex)textures.add(node.material.map);
          }
        });
        geometries.forEach(geo=>geo.dispose());
        mats.forEach(mat=>mat.dispose());
        textures.forEach(map=>map.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return (w,h)=>{
      const canvas=E.newCanvas(w,h),ctx=canvas.getContext('2d');
      const shade=ctx.createLinearGradient(0,0,0,h);
      shade.addColorStop(0,GROUND[0]);
      shade.addColorStop(1,GROUND[1]);
      ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
      for(let i=0;i<1250;i++){
        ctx.fillStyle=i%3?'rgba(243,226,188,.14)':'rgba(39,49,49,.15)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,17),E.rnd(.6,1.8));
      }
      return canvas;
    };
  }

  window.__ZSSR_REGISTER__(META.id,{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();





