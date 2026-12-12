/* 纸上山河 · 六年级下 · 寒食 */
(function(){
  const ASSETS={
  "fpalace_distance": "./poems/hanshi/assets/rebuild/fpalace_distance.webp",
  "fpalace_terrain": "./poems/hanshi/assets/rebuild/fpalace_terrain.webp",
  "fpalace_near": "./poems/hanshi/assets/rebuild/fpalace_near.webp",
  "fday_distance": "./poems/hanshi/assets/rebuild/fday_distance.webp",
  "fday_terrain": "./poems/hanshi/assets/rebuild/fday_terrain.webp",
  "fday_near": "./poems/hanshi/assets/rebuild/fday_near.webp"
};
  const VOICES={
  "寒食。韩翃。": "./poems/hanshi/voice/title.mp3",
  "春城无处不飞花": "./poems/hanshi/voice/line1.mp3",
  "寒食东风御柳斜": "./poems/hanshi/voice/line2.mp3",
  "日暮汉宫传蜡烛": "./poems/hanshi/voice/line3.mp3",
  "轻烟散入五侯家": "./poems/hanshi/voice/line4.mp3",
  "春城无处不飞花。寒食时的长安已经是春天，城里处处有花，花瓣随风落下。": "./poems/hanshi/voice/act1.mp3",
  "寒食东风御柳斜。东风吹过宫墙下的柳树，细细的柳条向一边轻轻斜过去。": "./poems/hanshi/voice/act2.mp3",
  "日暮汉宫传蜡烛。天晚了，宫里的人举着点燃的蜡烛，把火送出宫门。": "./poems/hanshi/voice/act3.mp3",
  "轻烟散入五侯家。一点点烛烟向几户受恩宠的权贵家飘去。借着宫中送火，诗写出了谁能先得到火。": "./poems/hanshi/voice/act4.mp3",
  "白天先看宫城外。风吹动枝头，花瓣才从花上飘出去。": "./poems/hanshi/voice/tour1.mp3",
  "御柳是御用园地里的柳树。沿着柳丝往上看，它们都连着扎在地上的树。": "./poems/hanshi/voice/tour2.mp3",
  "天色已经暗下来。留意宫人手里一根根有白蜡烛身的火烛，随队伍送往府门。": "./poems/hanshi/voice/tour3.mp3",
  "寒食有禁火的风俗。诗中借汉宫写唐宫，先能得到宫里送火的是受宠的几家。": "./poems/hanshi/voice/tour4.mp3"
};
  const INFO={"id":"hanshi","title":"寒食","author":"韩翃","seal":"翃","grade":"六年级下","gradeNum":6,"lines":["春城无处不飞花","寒食东风御柳斜","日暮汉宫传蜡烛","轻烟散入五侯家"]};
  const ART={
    "fpalace":[{"asset":"fpalace_distance","depth":0,"xywh":[0.0,0.0,1.0,0.458333],"wind":false},{"asset":"fpalace_terrain","depth":1,"xywh":[0.0,0.067708,1.0,0.932292],"wind":false},{"asset":"fpalace_near","depth":2,"xywh":[0.0,0.597917,1.0,0.402083],"wind":false}],
    "fday":[{"asset":"fday_distance","depth":0,"xywh":[0.251389,0.0,0.748611,0.567708],"wind":false},{"asset":"fday_terrain","depth":1,"xywh":[0.211111,0.0,0.788889,1.0],"wind":false},{"asset":"fday_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":true}],
  };
  const KEY_RES={
    "fpalace_distance":1440,
    "fpalace_terrain":1440,
    "fpalace_near":1440,
    "fday_distance":1078,
    "fday_terrain":1136,
    "fday_near":1440,
  };
  const SPRITES={
  };
  const GROUND=["#8c7a5a","#5a5153"];
  const SHOTS=["fday","fday","fpalace","fpalace"];
  const HOTSPOTS=[[0.38,0.53],[0.51,0.36],[0.53,0.66],[0.65,0.63]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.260,0.960,-.10],dist:[6.04,5.55],noFit:true},
    {pitch:.11,target:[0.250,1.020,-.10],dist:[5.65,5.17],noFit:true},
    {pitch:.11,target:[0.210,0.980,-.10],dist:[5.26,4.79],noFit:true},
    {pitch:.11,target:[0.280,0.920,-.10],dist:[4.87,4.40],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"春城无处不飞花",line:0,dur:7.20,say:"春城无处不飞花。寒食时的长安已经是春天，城里处处有花，花瓣随风落下。",pose:VIEWS[0]},
    {name:"寒食东风御柳斜",line:1,dur:7.20,say:"寒食东风御柳斜。东风吹过宫墙下的柳树，细细的柳条向一边轻轻斜过去。",pose:VIEWS[1]},
    {name:"日暮汉宫传蜡烛",line:2,dur:7.20,say:"日暮汉宫传蜡烛。天晚了，宫里的人举着点燃的蜡烛，把火送出宫门。",pose:VIEWS[2]},
    {name:"轻烟散入五侯家",line:3,dur:7.20,say:"轻烟散入五侯家。一点点烛烟向几户受恩宠的权贵家飘去。借着宫中送火，诗写出了谁能先得到火。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","白昼春城花瓣随风","白天先看宫城外。风吹动枝头，花瓣才从花上飘出去。"],
    ["act2","宫墙边的迎风御柳","御柳是御用园地里的柳树。沿着柳丝往上看，它们都连着扎在地上的树。"],
    ["act3","日暮宫里传蜡烛","天色已经暗下来。留意宫人手里一根根有白蜡烛身的火烛，随队伍送往府门。"],
    ["act4","烛火送入五侯府","寒食有禁火的风俗。诗中借汉宫写唐宫，先能得到宫里送火的是受宠的几家。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.10,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function flexFoliage(mesh,limit){
    const points=mesh.geometry.attributes.position,rest=points.array.slice();
    return (drift)=>{
      for(let i=0;i<points.count;i++){
        const x=rest[3*i],y=rest[3*i+1];
        const u=(x+mesh.position.x)/WIDTH+.5,v=1-(y+mesh.position.y)/HEIGHT;
        const tip=limit(u,v);
        points.setXYZ(i,x+drift*tip,y+.21*drift*tip,0);
      }
      points.needsUpdate=true;
    };
  }
  function makeMotion({scene,ease}){
    const willow=flexFoliage(scene.fday.nodes.fday_near,(u,v)=>
      ease(v,.195,.228)*(1-ease(v,.290,.332))*ease(u,.282,.311)*(1-ease(u,.362,.396)));
    return (act,t,shot)=>{
      if(shot==='fday')willow((act===1?.014:.006)*Math.sin(2.45*t));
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





