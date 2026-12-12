/* 纸上山河 · 六年级上 · 春日 */
(function(){
  const ASSETS={
  "cwalk_distance": "./poems/chunri/assets/rebuild/cwalk_distance.webp",
  "cwalk_terrain": "./poems/chunri/assets/rebuild/cwalk_terrain.webp",
  "cwalk_near": "./poems/chunri/assets/rebuild/cwalk_near.webp",
  "cpano_distance": "./poems/chunri/assets/rebuild/cpano_distance.webp",
  "cpano_terrain": "./poems/chunri/assets/rebuild/cpano_terrain.webp",
  "cpano_near": "./poems/chunri/assets/rebuild/cpano_near.webp",
  "cbloom_distance": "./poems/chunri/assets/rebuild/cbloom_distance.webp",
  "cbloom_terrain": "./poems/chunri/assets/rebuild/cbloom_terrain.webp",
  "cbloom_near": "./poems/chunri/assets/rebuild/cbloom_near.webp",
  "c_walker": "./poems/chunri/assets/rebuild/c_walker.webp"
};
  const VOICES={
  "春日。朱熹。": "./poems/chunri/voice/title.mp3",
  "胜日寻芳泗水滨": "./poems/chunri/voice/line1.mp3",
  "无边光景一时新": "./poems/chunri/voice/line2.mp3",
  "等闲识得东风面": "./poems/chunri/voice/line3.mp3",
  "万紫千红总是春": "./poems/chunri/voice/line4.mp3",
  "胜日寻芳泗水滨。天气晴朗，诗中人沿泗水岸上的土路慢慢走，看看哪里露出了春色。": "./poems/chunri/voice/act1.mp3",
  "无边光景一时新。从岸边望出去，水波、嫩叶和连绵的坡地都在阳光里变得鲜亮起来。": "./poems/chunri/voice/act2.mp3",
  "等闲识得东风面。柳树梢上的细条跟着风摆动，一看就知道是春风来了。": "./poems/chunri/voice/act3.mp3",
  "万紫千红总是春。红花、紫花和各种小花沿着河岸开满了，远远近近都是春天。": "./poems/chunri/voice/act4.mp3",
  "泗水是一条河。看人走的那条土路贴着岸，顺着土路去看春天最先长出来的花草。": "./poems/chunri/voice/tour1.mp3",
  "镜头开阔起来。近岸、河面、对岸和远山一层接一层，春天的绿意铺得很远。": "./poems/chunri/voice/tour2.mp3",
  "等闲是平常、很容易的意思。根和树干稳稳地扎在河边，细柳条一动，我们就看得出春风。": "./poems/chunri/voice/tour3.mp3",
  "花从岸上的泥土长出来，颜色远远近近连成一片。泗水也让人想起孔子讲学，诗里的开阔还可以读成求学时的领悟。": "./poems/chunri/voice/tour4.mp3"
};
  const INFO={"id":"chunri","title":"春日","author":"朱熹","seal":"朱","grade":"六年级上","gradeNum":6,"lines":["胜日寻芳泗水滨","无边光景一时新","等闲识得东风面","万紫千红总是春"]};
  const ART={"cwalk":[{"asset":"cwalk_distance","depth":0,"xywh":[0.0,0.0,1.0,0.596875],"wind":false},{"asset":"cwalk_terrain","depth":1,"xywh":[0.0,0.086458,1.0,0.896875],"wind":false},{"asset":"cwalk_near","depth":2,"xywh":[0.0,0.76875,1.0,0.23125],"wind":false}],"cpano":[{"asset":"cpano_distance","depth":0,"xywh":[0.0,0.0,1.0,0.677083],"wind":false},{"asset":"cpano_terrain","depth":1,"xywh":[0.0,0.386458,1.0,0.613542],"wind":false},{"asset":"cpano_near","depth":2,"xywh":[0.0,0.688542,1.0,0.311458],"wind":false}],"cbloom":[{"asset":"cbloom_distance","depth":0,"xywh":[0.474306,0.0,0.525694,0.5875],"wind":false},{"asset":"cbloom_terrain","depth":1,"xywh":[0.340278,0.0,0.659722,0.823958],"wind":false},{"asset":"cbloom_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":true}]};
  const KEY_RES={"cwalk_distance":1440,"cwalk_terrain":1440,"cwalk_near":1440,"cpano_distance":1440,"cpano_terrain":1440,"cpano_near":1440,"cbloom_distance":757,"cbloom_terrain":950,"cbloom_near":1440,"c_walker":468};
  const SPRITES={"c_walker":[468,1020,0.53,0.996]};
  const GROUND=["#8d9d5b","#5d733e"];
  const SHOTS=["cwalk","cpano","cbloom","cbloom"];
  const HOTSPOTS=[[0.5,0.77],[0.56,0.48],[0.27,0.36],[0.63,0.68]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.260,0.880,-.10],dist:[5.25,4.42],noFit:true},
    {pitch:.11,target:[0.310,0.980,-.10],dist:[5.58,4.75],noFit:true},
    {pitch:.11,target:[0.120,1.030,-.10],dist:[5.92,5.08],noFit:true},
    {pitch:.11,target:[0.310,0.910,-.10],dist:[6.28,5.47],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"胜日寻芳泗水滨",line:0,dur:7.10,say:"胜日寻芳泗水滨。天气晴朗，诗中人沿泗水岸上的土路慢慢走，看看哪里露出了春色。",pose:VIEWS[0]},
    {name:"无边光景一时新",line:1,dur:7.10,say:"无边光景一时新。从岸边望出去，水波、嫩叶和连绵的坡地都在阳光里变得鲜亮起来。",pose:VIEWS[1]},
    {name:"等闲识得东风面",line:2,dur:7.10,say:"等闲识得东风面。柳树梢上的细条跟着风摆动，一看就知道是春风来了。",pose:VIEWS[2]},
    {name:"万紫千红总是春",line:3,dur:7.10,say:"万紫千红总是春。红花、紫花和各种小花沿着河岸开满了，远远近近都是春天。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","沿泗水岸寻春","泗水是一条河。看人走的那条土路贴着岸，顺着土路去看春天最先长出来的花草。"],
    ["act2","河谷春色铺开","镜头开阔起来。近岸、河面、对岸和远山一层接一层，春天的绿意铺得很远。"],
    ["act3","东风吹过柳梢","等闲是平常、很容易的意思。根和树干稳稳地扎在河边，细柳条一动，我们就看得出春风。"],
    ["act4","一河两岸万紫千红","花从岸上的泥土长出来，颜色远远近近连成一片。泗水也让人想起孔子讲学，诗里的开阔还可以读成求学时的领悟。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.11,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({scene,actor,place,shade,ease,lerp}){
    const travel=actor(scene.cwalk.groups[1],['c_walker'],.45);
    travel.show(0);
    const stepShade=shade(scene.cwalk.groups[1],.184,.051,.36);
    const willow=scene.cbloom.nodes.cbloom_near;
    const points=willow.geometry.attributes.position;
    const rest=points.array.slice();
    return (act,t,shot,ready)=>{
      travel.group.visible=ready&&act===0;
      stepShade.visible=travel.group.visible;
      if(travel.group.visible){
        const step=ease(t,.43,5.18);
        const x=lerp(.55,.37,step),y=lerp(.919,.755,step);
        place(travel.group,x,y,.022);
        const distance=lerp(1,.81,step);
        travel.group.scale.set(-distance,distance,1);
        place(stepShade,x,y+.006,.014);
        travel.group.rotation.z=.011*Math.sin(t*4.7)*Math.sin(Math.PI*step);
      }
      if(shot==='cbloom'){
        const breeze=(act===2?1:.66)*.013*Math.sin(t*2.6);
        for(let i=0;i<points.count;i++){
          const x=rest[i*3],y=rest[i*3+1];
          const u=(x+willow.position.x)/WIDTH+.5,v=1-(y+willow.position.y)/HEIGHT;
          // The entire willow is on this sheet. Weight only the low hanging tips.
          const end=ease(u,.315,.342)*(1-ease(u,.436,.470))
            *ease(v,.378,.440)*(1-ease(v,.567,.606));
          points.setXYZ(i,x+breeze*end,y,0);
        }
        points.needsUpdate=true;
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





