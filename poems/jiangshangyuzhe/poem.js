/* 纸上山河 · 六年级下 · 江上渔者 */
(function(){
  const ASSETS={
  "jmeal_distance": "./poems/jiangshangyuzhe/assets/rebuild/jmeal_distance.webp",
  "jmeal_terrain": "./poems/jiangshangyuzhe/assets/rebuild/jmeal_terrain.webp",
  "jmeal_near": "./poems/jiangshangyuzhe/assets/rebuild/jmeal_near.webp",
  "jstreet_distance": "./poems/jiangshangyuzhe/assets/rebuild/jstreet_distance.webp",
  "jstreet_terrain": "./poems/jiangshangyuzhe/assets/rebuild/jstreet_terrain.webp",
  "jstreet_near": "./poems/jiangshangyuzhe/assets/rebuild/jstreet_near.webp",
  "jstorm_distance": "./poems/jiangshangyuzhe/assets/rebuild/jstorm_distance.webp",
  "jstorm_terrain": "./poems/jiangshangyuzhe/assets/rebuild/jstorm_terrain.webp",
  "jstorm_near": "./poems/jiangshangyuzhe/assets/rebuild/jstorm_near.webp",
  "j_skiff": "./poems/jiangshangyuzhe/assets/rebuild/j_skiff.webp"
};
  const VOICES={
  "江上渔者。范仲淹。": "./poems/jiangshangyuzhe/voice/title.mp3",
  "江上往来人": "./poems/jiangshangyuzhe/voice/line1.mp3",
  "但爱鲈鱼美": "./poems/jiangshangyuzhe/voice/line2.mp3",
  "君看一叶舟": "./poems/jiangshangyuzhe/voice/line3.mp3",
  "出没风波里": "./poems/jiangshangyuzhe/voice/line4.mp3",
  "江上往来人。沿江街上来往的人很多，酒楼朝着江开窗。": "./poems/jiangshangyuzhe/voice/act1.mp3",
  "但爱鲈鱼美。酒楼里的客人坐在桌边尝鲈鱼，觉得味道鲜美。": "./poems/jiangshangyuzhe/voice/act2.mp3",
  "君看一叶舟。请往江上看，那么大的江面上只有一只小小的渔船。": "./poems/jiangshangyuzhe/voice/act3.mp3",
  "出没风波里。浪头一来，小船被挡住了，下一刻又从浪里露出来。端上桌的鱼，是渔人冒险捕来的。": "./poems/jiangshangyuzhe/voice/act4.mp3",
  "先看岸上来往的人，脚下是石路。顺着街看见酒楼，再看窗外那条江。": "./poems/jiangshangyuzhe/voice/tour1.mp3",
  "鲈鱼在桌上，食客在酒楼内坐着。就这一口鲜，渔人要在风浪里费不少力气。": "./poems/jiangshangyuzhe/voice/tour2.mp3",
  "一叶舟把小船比成漂在江上的一片叶子。大江看起来越宽，小船就显得越小。": "./poems/jiangshangyuzhe/voice/tour3.mp3",
  "盯住船下沿。近处浪头把小船和渔人遮住，浪低下去后，船又露出来。诗人把吃鱼和捕鱼摆在一起，叫人看到渔人的辛苦。": "./poems/jiangshangyuzhe/voice/tour4.mp3"
};
  const INFO={"id":"jiangshangyuzhe","title":"江上渔者","author":"范仲淹","seal":"范","grade":"六年级下","gradeNum":6,"lines":["江上往来人","但爱鲈鱼美","君看一叶舟","出没风波里"]};
  const ART={
    "jmeal":[{"asset":"jmeal_distance","depth":0,"xywh":[0.534722,0.033333,0.438194,0.469792],"wind":false},{"asset":"jmeal_terrain","depth":1,"xywh":[0.0,0.0,1.0,0.711458],"wind":false},{"asset":"jmeal_near","depth":2,"xywh":[0.0,0.497917,1.0,0.502083],"wind":false}],
    "jstreet":[{"asset":"jstreet_distance","depth":0,"xywh":[0.0,0.0,1.0,0.378125],"wind":false},{"asset":"jstreet_terrain","depth":1,"xywh":[0.0,0.00625,1.0,0.934375],"wind":false},{"asset":"jstreet_near","depth":2,"xywh":[0.0,0.578125,1.0,0.421875],"wind":false}],
    "jstorm":[{"asset":"jstorm_distance","depth":0,"xywh":[0.0,0.0,1.0,0.578125],"wind":false},{"asset":"jstorm_terrain","depth":1,"xywh":[0.0,0.336458,1.0,0.496875],"wind":false},{"asset":"jstorm_near","depth":2,"xywh":[0.0,0.623958,1.0,0.376042],"wind":false}],
  };
  const KEY_RES={
    "jmeal_distance":631,
    "jmeal_terrain":1440,
    "jmeal_near":1440,
    "jstreet_distance":1440,
    "jstreet_terrain":1440,
    "jstreet_near":1440,
    "jstorm_distance":1440,
    "jstorm_terrain":1440,
    "jstorm_near":1440,
    "j_skiff":1024,
  };
  const SPRITES={
    "j_skiff":[1024,347,0.5,0.98],
  };
  const GROUND=["#836e52","#485f5c"];
  const SHOTS=["jstreet","jmeal","jstorm","jstorm"];
  const HOTSPOTS=[[0.43,0.55],[0.48,0.65],[0.6,0.66],[0.47,0.65]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.250,0.920,-.10],dist:[6.12,5.55],noFit:true},
    {pitch:.11,target:[0.260,0.920,-.10],dist:[5.70,5.14],noFit:true},
    {pitch:.11,target:[0.270,0.860,-.10],dist:[5.27,4.75],noFit:true},
    {pitch:.11,target:[0.240,0.800,-.10],dist:[4.85,4.37],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"江上往来人",line:0,dur:7.20,say:"江上往来人。沿江街上来往的人很多，酒楼朝着江开窗。",pose:VIEWS[0]},
    {name:"但爱鲈鱼美",line:1,dur:7.20,say:"但爱鲈鱼美。酒楼里的客人坐在桌边尝鲈鱼，觉得味道鲜美。",pose:VIEWS[1]},
    {name:"君看一叶舟",line:2,dur:7.20,say:"君看一叶舟。请往江上看，那么大的江面上只有一只小小的渔船。",pose:VIEWS[2]},
    {name:"出没风波里",line:3,dur:7.20,say:"出没风波里。浪头一来，小船被挡住了，下一刻又从浪里露出来。端上桌的鱼，是渔人冒险捕来的。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","沿江石路通向酒楼","先看岸上来往的人，脚下是石路。顺着街看见酒楼，再看窗外那条江。"],
    ["act2","食客桌上的鲜鲈鱼","鲈鱼在桌上，食客在酒楼内坐着。就这一口鲜，渔人要在风浪里费不少力气。"],
    ["act3","风高浪急的一叶舟","一叶舟把小船比成漂在江上的一片叶子。大江看起来越宽，小船就显得越小。"],
    ["act4","被浪遮住又露出来","盯住船下沿。近处浪头把小船和渔人遮住，浪低下去后，船又露出来。诗人把吃鱼和捕鱼摆在一起，叫人看到渔人的辛苦。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.10,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({scene,actor,place,shade,ease,lerp}){
    const boat=actor(scene.jstorm.groups[1],['j_skiff'],.187);
    boat.show(0);
    const hull=shade(scene.jstorm.groups[1],.62,.093,.40);
    return (act,t,shot,ready)=>{
      if(shot!=='jstorm')return;
      const journey=ease(t,.14,6.20);
      const swell=Math.sin(t*3.32-1.44),roll=Math.sin(t*3.32+.55);
      const aim=act===2?lerp(.36,.51,journey):lerp(.49,.65,journey);
      const level=.711+(.039+.033*(act===3))*swell;
      boat.group.visible=hull.visible=ready;
      place(boat.group,aim,level,.023);
      place(hull,aim,level+.015,.014);
      boat.group.rotation.z=.140*roll;
      hull.scale.setScalar(1-.22*swell);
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
    function actor(parent,keys,height){
      const group=new T.Group();
      const frames=keys.map(key=>{
        const [w,h,horizontalAnchor,verticalAnchor]=SPRITES[key];
        const width=height*w/h;
        const mesh=sheet(key,width,height);
        mesh.position.set(width*(.5-horizontalAnchor),height*(verticalAnchor-.5),0);
        group.add(mesh);
        return mesh;
      });
      parent.add(group);
      return {
        group,
        show(index=0){ frames.forEach((frame,i)=>{frame.visible=i===index;}); }
      };
    }
    let contactTexture;
    function shade(parent,width,height,opacity){
      if(!contactTexture){
        const canvas=newCanvas(128,64),ctx=canvas.getContext('2d');
        ctx.scale(2,1);
        const brush=ctx.createRadialGradient(32,32,2,32,32,31);
        brush.addColorStop(0,'rgba(40,34,26,.88)');
        brush.addColorStop(.55,'rgba(40,34,26,.35)');
        brush.addColorStop(1,'rgba(40,34,26,0)');
        ctx.fillStyle=brush;
        ctx.fillRect(0,0,64,64);
        contactTexture=canvasTex(canvas);
      }
      const marker=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({
        map:contactTexture,transparent:true,opacity,depthWrite:false,toneMapped:false
      }));
      parent.add(marker);
      return marker;
    }

    const effect=makeMotion({T,scene:scenesByShot,sheet,actor,place,shade,ease,clamp,lerp,E});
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





