/* 纸上山河 · 六年级下 · 竹石 */
(function(){
  const ASSETS={
  "zwide_distance": "./poems/zhushi/assets/rebuild/zwide_distance.webp",
  "zwide_terrain": "./poems/zhushi/assets/rebuild/zwide_terrain.webp",
  "zwide_near": "./poems/zhushi/assets/rebuild/zwide_near.webp",
  "zclose_distance": "./poems/zhushi/assets/rebuild/zclose_distance.webp",
  "zclose_terrain": "./poems/zhushi/assets/rebuild/zclose_terrain.webp",
  "zclose_near": "./poems/zhushi/assets/rebuild/zclose_near.webp",
  "zstorm_distance": "./poems/zhushi/assets/rebuild/zstorm_distance.webp",
  "zstorm_terrain": "./poems/zhushi/assets/rebuild/zstorm_terrain.webp",
  "zstorm_near": "./poems/zhushi/assets/rebuild/zstorm_near.webp",
  "z_bamboo": "./poems/zhushi/assets/rebuild/z_bamboo.webp"
};
  const VOICES={
  "竹石。郑燮。": "./poems/zhushi/voice/title.mp3",
  "咬定青山不放松": "./poems/zhushi/voice/line1.mp3",
  "立根原在破岩中": "./poems/zhushi/voice/line2.mp3",
  "千磨万击还坚劲": "./poems/zhushi/voice/line3.mp3",
  "任尔东西南北风": "./poems/zhushi/voice/line4.mp3",
  "咬定青山不放松。青山的陡壁上，一丛竹子从石头当中挺起来，稳稳站住。": "./poems/zhushi/voice/act1.mp3",
  "立根原在破岩中。靠近看，竹竿从裂开的石缝里长出来，根深藏在缝隙里。": "./poems/zhushi/voice/act2.mp3",
  "千磨万击还坚劲。大风带着雨打来，竹竿弯了一下。风过去，它又挺了起来。": "./poems/zhushi/voice/act3.mp3",
  "任尔东西南北风。风从不同方向吹来，竹子依然扎在岩缝里。郑燮借竹子写人经得起磨难的骨气。": "./poems/zhushi/voice/act4.mp3",
  "先看山势，再找崖上站稳的竹子。咬定写的就是它扎得牢，像咬住青山一样。": "./poems/zhushi/voice/tour1.mp3",
  "破岩是裂开的岩石。眼睛沿竹竿往下看，竹子的根是在石头缝里。": "./poems/zhushi/voice/tour2.mp3",
  "风过了，枝干回到原来的位置。千磨万击写的是一再受磨难，竹子还是坚韧有劲。": "./poems/zhushi/voice/tour3.mp3",
  "风的方向换了，竹竿的弯曲也跟着换，根底依旧稳着。诗人用竹立志，写人遇到压力也不放弃自己的坚持。": "./poems/zhushi/voice/tour4.mp3"
};
  const INFO={"id":"zhushi","title":"竹石","author":"郑燮","seal":"郑","grade":"六年级下","gradeNum":6,"lines":["咬定青山不放松","立根原在破岩中","千磨万击还坚劲","任尔东西南北风"]};
  const ART={
    "zwide":[{"asset":"zwide_distance","depth":0,"xywh":[0.0,0.0,1.0,0.5375],"wind":false},{"asset":"zwide_terrain","depth":1,"xywh":[0.0,0.1875,1.0,0.8125],"wind":false},{"asset":"zwide_near","depth":2,"xywh":[0.0,0.417708,1.0,0.582292],"wind":false}],
    "zclose":[{"asset":"zclose_distance","depth":0,"xywh":[0.0,0.0,1.0,0.528125],"wind":false},{"asset":"zclose_terrain","depth":1,"xywh":[0.0,0.195833,1.0,0.691667],"wind":false},{"asset":"zclose_near","depth":2,"xywh":[0.0,0.228125,1.0,0.771875],"wind":false}],
    "zstorm":[{"asset":"zstorm_distance","depth":0,"xywh":[0.0,0.0,1.0,0.717708],"wind":false},{"asset":"zstorm_terrain","depth":1,"xywh":[0.0,0.2375,1.0,0.760417],"wind":false},{"asset":"zstorm_near","depth":2,"xywh":[0.0,0.667708,1.0,0.332292],"wind":false}],
  };
  const KEY_RES={
    "zwide_distance":1440,
    "zwide_terrain":1440,
    "zwide_near":1440,
    "zclose_distance":1440,
    "zclose_terrain":1440,
    "zclose_near":1440,
    "zstorm_distance":1440,
    "zstorm_terrain":1440,
    "zstorm_near":1440,
    "z_bamboo":673,
  };
  const SPRITES={
    "z_bamboo":[673,1400,0.5,0.99],
  };
  const GROUND=["#667375","#414e4f"];
  const SHOTS=["zwide","zclose","zstorm","zstorm"];
  const HOTSPOTS=[[0.51,0.56],[0.51,0.74],[0.61,0.48],[0.49,0.38]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.250,1.020,-.10],dist:[6.10,5.63],noFit:true},
    {pitch:.11,target:[0.230,0.910,-.10],dist:[5.69,5.25],noFit:true},
    {pitch:.11,target:[0.220,0.970,-.10],dist:[5.27,4.86],noFit:true},
    {pitch:.11,target:[0.260,1.080,-.10],dist:[4.85,4.48],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"咬定青山不放松",line:0,dur:7.20,say:"咬定青山不放松。青山的陡壁上，一丛竹子从石头当中挺起来，稳稳站住。",pose:VIEWS[0]},
    {name:"立根原在破岩中",line:1,dur:7.20,say:"立根原在破岩中。靠近看，竹竿从裂开的石缝里长出来，根深藏在缝隙里。",pose:VIEWS[1]},
    {name:"千磨万击还坚劲",line:2,dur:7.20,say:"千磨万击还坚劲。大风带着雨打来，竹竿弯了一下。风过去，它又挺了起来。",pose:VIEWS[2]},
    {name:"任尔东西南北风",line:3,dur:7.20,say:"任尔东西南北风。风从不同方向吹来，竹子依然扎在岩缝里。郑燮借竹子写人经得起磨难的骨气。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","青山峭壁上的竹子","先看山势，再找崖上站稳的竹子。咬定写的就是它扎得牢，像咬住青山一样。"],
    ["act2","竹根扎进破岩","破岩是裂开的岩石。眼睛沿竹竿往下看，竹子的根是在石头缝里。"],
    ["act3","风雨打来又挺直","风过了，枝干回到原来的位置。千磨万击写的是一再受磨难，竹子还是坚韧有劲。"],
    ["act4","风换方向，竹依然站住","风的方向换了，竹竿的弯曲也跟着换，根底依旧稳着。诗人用竹立志，写人遇到压力也不放弃自己的坚持。"],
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
  function makeMotion({T,scene,sheet,place,ease}){
    const [w,h]=SPRITES.z_bamboo;
    const height=1.49,width=height*w/h;
    const bamboo=sheet('z_bamboo',width,height,52,true);
    place(bamboo,.534,.827,.022);
    bamboo.geometry.translate(0,height/2,0);
    scene.zstorm.groups[1].add(bamboo);
    const points=bamboo.geometry.attributes.position,rest=points.array.slice();
    const storm=attachRain(T,scene.zstorm.groups[2],120);
    return (act,t,shot,ready)=>{
      if(shot!=='zstorm')return;
      const first=ease(t,.34,.92)*(1-ease(t,1.45,2.62));
      const second=ease(t,2.07,3.10)*(1-ease(t,3.72,4.85));
      const third=ease(t,4.11,4.66)*(1-ease(t,4.91,5.94));
      const direction=act===2?1:-1;
      const gust=direction*(first*.15-second*.125+third*.078);
      for(let i=0;i<points.count;i++){
        const x=rest[i*3],y=rest[i*3+1];
        const above=Math.max(0,y/height);
        const movement=above*above*gust;
        points.setXYZ(i,x+movement,y-Math.abs(movement)*above*.11,0);
      }
      points.needsUpdate=true;
      bamboo.userData.swung=gust;
      storm(t,ready?(.08+.32*Math.max(first,second,third)):0,direction*(.36+.49*first));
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





