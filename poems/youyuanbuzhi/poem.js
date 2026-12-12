/* 纸上山河 · 六年级下 · 游园不值 */
(function(){
  const ASSETS={
  "ygarden_distance": "./poems/youyuanbuzhi/assets/rebuild/ygarden_distance.webp",
  "ygarden_terrain": "./poems/youyuanbuzhi/assets/rebuild/ygarden_terrain.webp",
  "ygarden_near": "./poems/youyuanbuzhi/assets/rebuild/ygarden_near.webp",
  "ywall_distance": "./poems/youyuanbuzhi/assets/rebuild/ywall_distance.webp",
  "ywall_terrain": "./poems/youyuanbuzhi/assets/rebuild/ywall_terrain.webp",
  "ywall_near": "./poems/youyuanbuzhi/assets/rebuild/ywall_near.webp",
  "ypath_distance": "./poems/youyuanbuzhi/assets/rebuild/ypath_distance.webp",
  "ypath_terrain": "./poems/youyuanbuzhi/assets/rebuild/ypath_terrain.webp",
  "ypath_near": "./poems/youyuanbuzhi/assets/rebuild/ypath_near.webp",
  "y_knock": "./poems/youyuanbuzhi/assets/rebuild/y_knock.webp",
  "y_turn": "./poems/youyuanbuzhi/assets/rebuild/y_turn.webp",
  "y_wait": "./poems/youyuanbuzhi/assets/rebuild/y_wait.webp"
};
  const VOICES={
  "游园不值。叶绍翁。": "./poems/youyuanbuzhi/voice/title.mp3",
  "应怜屐齿印苍苔": "./poems/youyuanbuzhi/voice/line1.mp3",
  "小扣柴扉久不开": "./poems/youyuanbuzhi/voice/line2.mp3",
  "春色满园关不住": "./poems/youyuanbuzhi/voice/line3.mp3",
  "一枝红杏出墙来": "./poems/youyuanbuzhi/voice/line4.mp3",
  "应怜屐齿印苍苔。诗人来到园门前，猜想园主大概爱惜青苔，怕客人的木屐踩出印子。": "./poems/youyuanbuzhi/voice/act1.mp3",
  "小扣柴扉久不开。他轻轻敲了柴门，等了好一会儿，门还是没开。": "./poems/youyuanbuzhi/voice/act2.mp3",
  "春色满园关不住。诗人正要转身离开，抬头看见墙里旺盛的春色。": "./poems/youyuanbuzhi/voice/act3.mp3",
  "一枝红杏出墙来。一枝红杏从墙里长过墙头。门虽然关着，满园春色却藏不住。": "./poems/youyuanbuzhi/voice/act4.mp3",
  "应是大概，怜是爱惜。诗人猜，园主或许怕木屐下面的齿踩坏了青苔。": "./poems/youyuanbuzhi/voice/tour1.mp3",
  "柴扉就是用木枝做的门。他只是轻轻敲，站在门外等了一阵。": "./poems/youyuanbuzhi/voice/tour2.mp3",
  "他仍在墙外的小路上。顺着他的目光向上看，春色先从墙头露出来。": "./poems/youyuanbuzhi/voice/tour3.mp3",
  "沿着杏枝向里看。杏枝连着园里扎在泥土中的杏树，枝上开着红花，越过墙头让外面的人看见。": "./poems/youyuanbuzhi/voice/tour4.mp3"
};
  const INFO={"id":"youyuanbuzhi","title":"游园不值","author":"叶绍翁","seal":"叶","grade":"六年级下","gradeNum":6,"lines":["应怜屐齿印苍苔","小扣柴扉久不开","春色满园关不住","一枝红杏出墙来"]};
  const ART={
    "ygarden":[{"asset":"ygarden_distance","depth":0,"xywh":[0.0,0.0,1.0,0.547917],"wind":false},{"asset":"ygarden_terrain","depth":1,"xywh":[0.0,0.00625,1.0,0.852083],"wind":false},{"asset":"ygarden_near","depth":2,"xywh":[0.0,0.439583,1.0,0.560417],"wind":false}],
    "ywall":[{"asset":"ywall_distance","depth":0,"xywh":[0.0,0.0,1.0,0.567708],"wind":false},{"asset":"ywall_terrain","depth":1,"xywh":[0.0,0.116667,1.0,0.883333],"wind":false},{"asset":"ywall_near","depth":2,"xywh":[0.0,0.617708,1.0,0.382292],"wind":false}],
    "ypath":[{"asset":"ypath_distance","depth":0,"xywh":[0.0,0.0,1.0,0.408333],"wind":false},{"asset":"ypath_terrain","depth":1,"xywh":[0.0,0.0,1.0,1.0],"wind":false},{"asset":"ypath_near","depth":2,"xywh":[0.0,0.647917,1.0,0.352083],"wind":false}],
  };
  const KEY_RES={
    "ygarden_distance":1440,
    "ygarden_terrain":1440,
    "ygarden_near":1440,
    "ywall_distance":1440,
    "ywall_terrain":1440,
    "ywall_near":1440,
    "ypath_distance":1440,
    "ypath_terrain":1440,
    "ypath_near":1440,
    "y_knock":425,
    "y_turn":436,
    "y_wait":502,
  };
  const SPRITES={
    "y_knock":[425,998,0.5,0.995],
    "y_turn":[436,997,0.5,0.995],
    "y_wait":[502,1400,0.5,0.995],
  };
  const GROUND=["#8c9b68","#5b7250"];
  const SHOTS=["ypath","ypath","ywall","ygarden"];
  const HOTSPOTS=[[0.51,0.82],[0.54,0.56],[0.65,0.29],[0.64,0.41]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.240,0.800,-.10],dist:[6.00,5.54],noFit:true},
    {pitch:.11,target:[0.240,0.860,-.10],dist:[5.63,5.16],noFit:true},
    {pitch:.11,target:[0.280,0.980,-.10],dist:[5.23,4.80],noFit:true},
    {pitch:.11,target:[0.270,0.980,-.10],dist:[4.83,4.44],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"应怜屐齿印苍苔",line:0,dur:7.20,say:"应怜屐齿印苍苔。诗人来到园门前，猜想园主大概爱惜青苔，怕客人的木屐踩出印子。",pose:VIEWS[0]},
    {name:"小扣柴扉久不开",line:1,dur:7.20,say:"小扣柴扉久不开。他轻轻敲了柴门，等了好一会儿，门还是没开。",pose:VIEWS[1]},
    {name:"春色满园关不住",line:2,dur:7.20,say:"春色满园关不住。诗人正要转身离开，抬头看见墙里旺盛的春色。",pose:VIEWS[2]},
    {name:"一枝红杏出墙来",line:3,dur:7.20,say:"一枝红杏出墙来。一枝红杏从墙里长过墙头。门虽然关着，满园春色却藏不住。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","苔痕和木屐","应是大概，怜是爱惜。诗人猜，园主或许怕木屐下面的齿踩坏了青苔。"],
    ["act2","小扣柴扉，等了一会","柴扉就是用木枝做的门。他只是轻轻敲，站在门外等了一阵。"],
    ["act3","转身望见墙头红杏","他仍在墙外的小路上。顺着他的目光向上看，春色先从墙头露出来。"],
    ["act4","杏枝从园里长过围墙","沿着杏枝向里看。杏枝连着园里扎在泥土中的杏树，枝上开着红花，越过墙头让外面的人看见。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.10,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({scene,actor,place,shade,ease,lerp}){
    const knock=actor(scene.ypath.groups[1],['y_wait','y_knock','y_turn'],.61);
    const outside=actor(scene.ywall.groups[1],['y_turn'],.42);
    const after=actor(scene.ygarden.groups[2],['y_turn'],.39);
    const doorShade=shade(scene.ypath.groups[1],.205,.056,.37);
    const pathShade=shade(scene.ywall.groups[1],.183,.051,.37);
    const wallShade=shade(scene.ygarden.groups[2],.157,.047,.36);
    outside.show(0);after.show(0);
    return (act,t,shot,ready)=>{
      knock.group.visible=doorShade.visible=ready&&act<=1;
      outside.group.visible=pathShade.visible=ready&&act===2;
      after.group.visible=wallShade.visible=ready&&act===3;
      if(act<2){
        const knockNow=act===1&&((t>.70&&t<1.22)||(t>1.52&&t<1.99));
        const leave=act===1?ease(t,4.3,6.42):0;
        knock.show(knockNow?1:leave>.1?2:0);
        place(knock.group,lerp(.495,.424,leave),lerp(.727,.824,leave),.024);
        place(doorShade,lerp(.495,.424,leave),lerp(.734,.831,leave),.017);
      }
      if(act===2){
        const step=ease(t,.29,2.84);
        const x=lerp(.60,.52,step),y=lerp(.865,.892,step);
        place(outside.group,x,y,.025);
        place(pathShade,x,y+.003,.015);
      }
      if(act===3){
        place(after.group,.205,.895,.023);
        place(wallShade,.205,.900,.014);
      }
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





