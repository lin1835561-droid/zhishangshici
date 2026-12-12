/* 纸上山河 · 六年级下 · 春夜喜雨 */
(function(){
  const ASSETS={
  "pdawn_distance": "./poems/chunyexiyu/assets/rebuild/pdawn_distance.webp",
  "pdawn_terrain": "./poems/chunyexiyu/assets/rebuild/pdawn_terrain.webp",
  "pdawn_near": "./poems/chunyexiyu/assets/rebuild/pdawn_near.webp",
  "pnight_distance": "./poems/chunyexiyu/assets/rebuild/pnight_distance.webp",
  "pnight_terrain": "./poems/chunyexiyu/assets/rebuild/pnight_terrain.webp",
  "pnight_near": "./poems/chunyexiyu/assets/rebuild/pnight_near.webp"
};
  const VOICES={
  "春夜喜雨。杜甫。": "./poems/chunyexiyu/voice/title.mp3",
  "好雨知时节": "./poems/chunyexiyu/voice/line1.mp3",
  "当春乃发生": "./poems/chunyexiyu/voice/line2.mp3",
  "随风潜入夜": "./poems/chunyexiyu/voice/line3.mp3",
  "润物细无声": "./poems/chunyexiyu/voice/line4.mp3",
  "野径云俱黑": "./poems/chunyexiyu/voice/line5.mp3",
  "江船火独明": "./poems/chunyexiyu/voice/line6.mp3",
  "晓看红湿处": "./poems/chunyexiyu/voice/line7.mp3",
  "花重锦官城": "./poems/chunyexiyu/voice/line8.mp3",
  "好雨知时节，当春乃发生。春天庄稼和花木需要水，雨就在这个时候来了。": "./poems/chunyexiyu/voice/act1.mp3",
  "随风潜入夜，润物细无声。雨跟着风在夜里轻轻落下，把叶子和泥土润湿。": "./poems/chunyexiyu/voice/act2.mp3",
  "野径云俱黑，江船火独明。云把郊外小路盖得黑沉沉，江里只有一只船的灯火亮着。": "./poems/chunyexiyu/voice/act3.mp3",
  "晓看红湿处，花重锦官城。天亮走到成都城里，看见红花还挂着水，湿重的花枝向下压。": "./poems/chunyexiyu/voice/act4.mp3",
  "这是春雨刚开始落下的夜晚。土和叶都是活的，雨水慢慢润进去。": "./poems/chunyexiyu/voice/tour1.mp3",
  "看夜色下细雨落在哪里。雨沿着正在生长的枝叶和田园落，轻轻的几乎听不到。": "./poems/chunyexiyu/voice/tour2.mp3",
  "从黑沉沉的田野看向江面，留意远处船上的一点灯火。": "./poems/chunyexiyu/voice/tour3.mp3",
  "天亮了，目光换到城里。清早的红花带着一夜的雨水，连着它们原来长着的树枝和泥土。": "./poems/chunyexiyu/voice/tour4.mp3"
};
  const INFO={"id":"chunyexiyu","title":"春夜喜雨","author":"杜甫","seal":"杜","grade":"六年级下","gradeNum":6,"lines":["好雨知时节","当春乃发生","随风潜入夜","润物细无声","野径云俱黑","江船火独明","晓看红湿处","花重锦官城"]};
  const ART={
    "pdawn":[{"asset":"pdawn_distance","depth":0,"xywh":[0.218056,0.0,0.781944,0.578125],"wind":false},{"asset":"pdawn_terrain","depth":1,"xywh":[0.18125,0.0,0.81875,1.0],"wind":false},{"asset":"pdawn_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}],
    "pnight":[{"asset":"pnight_distance","depth":0,"xywh":[0.111806,0.0,0.888194,0.582292],"wind":false},{"asset":"pnight_terrain","depth":1,"xywh":[0.111111,0.0,0.888889,0.988542],"wind":false},{"asset":"pnight_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}],
  };
  const KEY_RES={
    "pdawn_distance":1126,
    "pdawn_terrain":1179,
    "pdawn_near":1440,
    "pnight_distance":1279,
    "pnight_terrain":1280,
    "pnight_near":1440,
  };
  const SPRITES={
  };
  const GROUND=["#556b65","#405452"];
  const SHOTS=["pnight","pnight","pnight","pdawn"];
  const HOTSPOTS=[[0.51,0.59],[0.32,0.71],[0.278,0.45],[0.47,0.65]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.240,0.920,-.10],dist:[6.38,5.87],noFit:true},
    {pitch:.11,target:[0.290,0.850,-.10],dist:[5.96,5.46],noFit:true},
    {pitch:.11,target:[-0.420,0.950,-.10],dist:[5.52,5.06],noFit:true},
    {pitch:.11,target:[0.250,1.010,-.10],dist:[5.10,4.64],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"好雨知时节，当春乃发生",line:0,dur:7.20,say:"好雨知时节，当春乃发生。春天庄稼和花木需要水，雨就在这个时候来了。",pose:VIEWS[0]},
    {name:"随风潜入夜，润物细无声",line:2,dur:7.20,say:"随风潜入夜，润物细无声。雨跟着风在夜里轻轻落下，把叶子和泥土润湿。",pose:VIEWS[1]},
    {name:"野径云俱黑，江船火独明",line:4,dur:7.20,say:"野径云俱黑，江船火独明。云把郊外小路盖得黑沉沉，江里只有一只船的灯火亮着。",pose:VIEWS[2]},
    {name:"晓看红湿处，花重锦官城",line:6,dur:7.20,say:"晓看红湿处，花重锦官城。天亮走到成都城里，看见红花还挂着水，湿重的花枝向下压。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","春雨来得正好","这是春雨刚开始落下的夜晚。土和叶都是活的，雨水慢慢润进去。"],
    ["act2","细雨润物","看夜色下细雨落在哪里。雨沿着正在生长的枝叶和田园落，轻轻的几乎听不到。"],
    ["act3","江船一点灯火","从黑沉沉的田野看向江面，留意远处船上的一点灯火。"],
    ["act4","天亮后锦官城红花湿重","天亮了，目光换到城里。清早的红花带着一夜的雨水，连着它们原来长着的树枝和泥土。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.10,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function attachRain(T,parent,count){
    const geometry=new T.BufferGeometry();
    const points=new T.BufferAttribute(new Float32Array(count*6),3);
    geometry.setAttribute('position',points);
    const rain=new T.LineSegments(geometry,new T.LineBasicMaterial({
      color:0xcbd9dc,transparent:true,opacity:0,depthWrite:false,toneMapped:false
    }));
    rain.frustumCulled=false;
    parent.add(rain);
    return (t,intensity,cross)=>{
      rain.visible=intensity>.01;
      if(!rain.visible)return;
      rain.material.opacity=intensity;
      for(let i=0;i<count;i++){
        const x=groundX(.055+.89*((i*.621+t*.047)%1));
        const y=groundY(.07+.86*((i*.197-t*(.61+(i%5)*.05))%1+1)%1);
        const length=.038+(i%6)*.012;
        points.setXYZ(i*2,x,y,.048);
        points.setXYZ(i*2+1,x+cross*length,y-length,.049);
      }
      points.needsUpdate=true;
    };
  }
  function makeMotion({T,scene,ease}){
    const drizzle=attachRain(T,scene.pnight.groups[2],96);
    return (act,t,shot,ready)=>{
      if(shot==='pnight')drizzle(t,ready?(.14+.12*ease(t,.25,1.9)):0,-.17);
    };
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





