/* 纸上山河 · 六年级下 · 泊船瓜洲 */
(function(){
  const ASSETS={
  "bwide_distance": "./poems/bochuanguazhou/assets/rebuild/bwide_distance.webp",
  "bwide_terrain": "./poems/bochuanguazhou/assets/rebuild/bwide_terrain.webp",
  "bwide_near": "./poems/bochuanguazhou/assets/rebuild/bwide_near.webp",
  "bnight_distance": "./poems/bochuanguazhou/assets/rebuild/bnight_distance.webp",
  "bnight_terrain": "./poems/bochuanguazhou/assets/rebuild/bnight_terrain.webp",
  "bnight_near": "./poems/bochuanguazhou/assets/rebuild/bnight_near.webp",
  "bfar_distance": "./poems/bochuanguazhou/assets/rebuild/bfar_distance.webp",
  "bfar_terrain": "./poems/bochuanguazhou/assets/rebuild/bfar_terrain.webp",
  "bfar_near": "./poems/bochuanguazhou/assets/rebuild/bfar_near.webp",
  "bgreen_distance": "./poems/bochuanguazhou/assets/rebuild/bgreen_distance.webp",
  "bgreen_terrain": "./poems/bochuanguazhou/assets/rebuild/bgreen_terrain.webp",
  "bgreen_near": "./poems/bochuanguazhou/assets/rebuild/bgreen_near.webp",
  "b_boat": "./poems/bochuanguazhou/assets/rebuild/b_boat.webp",
  "b_wang": "./poems/bochuanguazhou/assets/rebuild/b_wang.webp"
};
  const VOICES={
  "泊船瓜洲。王安石。": "./poems/bochuanguazhou/voice/title.mp3",
  "京口瓜洲一水间": "./poems/bochuanguazhou/voice/line1.mp3",
  "钟山只隔数重山": "./poems/bochuanguazhou/voice/line2.mp3",
  "春风又绿江南岸": "./poems/bochuanguazhou/voice/line3.mp3",
  "明月何时照我还": "./poems/bochuanguazhou/voice/line4.mp3",
  "京口瓜洲一水间。船停在长江北岸的瓜洲，隔着一条江，对岸就是南岸的京口。": "./poems/bochuanguazhou/voice/act1.mp3",
  "钟山只隔数重山。再往南边望去，一重重青山伸向远方，诗人想着山那头的钟山。": "./poems/bochuanguazhou/voice/act2.mp3",
  "春风又绿江南岸。看江对面的南岸，春风一来，草木又长出了新绿。": "./poems/bochuanguazhou/voice/act3.mp3",
  "明月何时照我还。夜里，诗人站在瓜洲的船头，望着月下的江南，盼着有一天能回家。": "./poems/bochuanguazhou/voice/act4.mp3",
  "这条江把瓜洲和京口隔开。船靠北岸停稳，对岸的京口在江南。": "./poems/bochuanguazhou/voice/tour1.mp3",
  "数重山就是一层又一层的山。钟山在对岸的方向，诗人想到的是那边的家。": "./poems/bochuanguazhou/voice/tour2.mp3",
  "从水面往上看，泛绿的是对岸的江南。又字还写出春风每年来、草木年年绿。": "./poems/bochuanguazhou/voice/tour3.mp3",
  "船仍停在瓜洲，诗人站在船头朝江南远望。还在这里读环，意思是回去。": "./poems/bochuanguazhou/voice/tour4.mp3"
};
  const INFO={"id":"bochuanguazhou","title":"泊船瓜洲","author":"王安石","seal":"王","grade":"六年级下","gradeNum":6,"lines":["京口瓜洲一水间","钟山只隔数重山","春风又绿江南岸","明月何时照我还"]};
  const ART={
    "bwide":[{"asset":"bwide_distance","depth":0,"xywh":[0.0,0.0,1.0,0.458333],"wind":false},{"asset":"bwide_terrain","depth":1,"xywh":[0.0,0.246875,1.0,0.753125],"wind":false},{"asset":"bwide_near","depth":2,"xywh":[0.0,0.467708,1.0,0.532292],"wind":false}],
    "bnight":[{"asset":"bnight_distance","depth":0,"xywh":[0.0,0.0,1.0,0.517708],"wind":false},{"asset":"bnight_terrain","depth":1,"xywh":[0.0,0.386458,1.0,0.613542],"wind":false},{"asset":"bnight_near","depth":2,"xywh":[0.0,0.508333,1.0,0.491667],"wind":false}],
    "bfar":[{"asset":"bfar_distance","depth":0,"xywh":[0.0,0.0,1.0,0.5875],"wind":false},{"asset":"bfar_terrain","depth":1,"xywh":[0.0,0.347917,1.0,0.610417],"wind":false},{"asset":"bfar_near","depth":2,"xywh":[0.0,0.847917,1.0,0.152083],"wind":false}],
    "bgreen":[{"asset":"bgreen_distance","depth":0,"xywh":[0.0,0.0,1.0,0.428125],"wind":false},{"asset":"bgreen_terrain","depth":1,"xywh":[0.0,0.266667,1.0,0.691667],"wind":false},{"asset":"bgreen_near","depth":2,"xywh":[0.0,0.847917,1.0,0.152083],"wind":false}],
  };
  const KEY_RES={
    "bwide_distance":1440,
    "bwide_terrain":1440,
    "bwide_near":1440,
    "bnight_distance":1440,
    "bnight_terrain":1440,
    "bnight_near":1440,
    "bfar_distance":1440,
    "bfar_terrain":1440,
    "bfar_near":1440,
    "bgreen_distance":1440,
    "bgreen_terrain":1440,
    "bgreen_near":1440,
    "b_boat":1024,
    "b_wang":539,
  };
  const SPRITES={
    "b_boat":[1024,336,0.5,0.97],
    "b_wang":[539,1400,0.53,0.995],
  };
  const GROUND=["#728374","#465969"];
  const SHOTS=["bwide","bfar","bgreen","bnight"];
  const HOTSPOTS=[[0.7,0.68],[0.47,0.35],[0.57,0.47],[0.52,0.65]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.320,0.970,-.10],dist:[6.55,6.02],noFit:true},
    {pitch:.11,target:[0.270,0.960,-.10],dist:[6.13,5.63],noFit:true},
    {pitch:.11,target:[0.260,0.890,-.10],dist:[5.69,5.22],noFit:true},
    {pitch:.11,target:[0.200,0.910,-.10],dist:[5.22,4.77],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"京口瓜洲一水间",line:0,dur:7.20,say:"京口瓜洲一水间。船停在长江北岸的瓜洲，隔着一条江，对岸就是南岸的京口。",pose:VIEWS[0]},
    {name:"钟山只隔数重山",line:1,dur:7.20,say:"钟山只隔数重山。再往南边望去，一重重青山伸向远方，诗人想着山那头的钟山。",pose:VIEWS[1]},
    {name:"春风又绿江南岸",line:2,dur:7.20,say:"春风又绿江南岸。看江对面的南岸，春风一来，草木又长出了新绿。",pose:VIEWS[2]},
    {name:"明月何时照我还",line:3,dur:7.20,say:"明月何时照我还。夜里，诗人站在瓜洲的船头，望着月下的江南，盼着有一天能回家。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","北岸瓜洲与南岸京口","这条江把瓜洲和京口隔开。船靠北岸停稳，对岸的京口在江南。"],
    ["act2","对岸数重山","数重山就是一层又一层的山。钟山在对岸的方向，诗人想到的是那边的家。"],
    ["act3","春风拂绿江南岸","从水面往上看，泛绿的是对岸的江南。又字还写出春风每年来、草木年年绿。"],
    ["act4","瓜洲船上望月思乡","船仍停在瓜洲，诗人站在船头朝江南远望。还在这里读环，意思是回去。"],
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
  function makeMotion({T,scene,actor,place,shade,ease}){
    const day=actor(scene.bwide.groups[1],['b_boat'],.184);
    const night=actor(scene.bnight.groups[1],['b_boat'],.231);
    day.show(0);
    night.show(0);
    const passenger=actor(night.group,['b_wang'],.37);
    passenger.show(0);
    passenger.group.position.set(-.189,.082,.008);
    const mooringShade=shade(scene.bwide.groups[1],.61,.076,.35);
    const moonShade=shade(scene.bnight.groups[1],.72,.085,.36);
    const spring={value:0};
    for(const {asset,xywh:[left,top,w,h]} of ART.bgreen){
      const material=scene.bgreen.nodes[asset].material;
      material.onBeforeCompile=shader=>{
        shader.uniforms.spring=spring;
        shader.fragmentShader='uniform float spring;\n'+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
          #include <map_fragment>
          vec3 landColor=diffuseColor.rgb;
          float x=${left.toFixed(6)}+vMapUv.x*${w.toFixed(6)};
          float y=${top.toFixed(6)}+(1.0-vMapUv.y)*${h.toFixed(6)};
          // Once wind reaches this part of the far bank, leave the original spring colors visible.
          float green=smoothstep(0.012,0.15,landColor.g-landColor.b)
            *smoothstep(-0.12,0.033,landColor.g-landColor.r);
          float bank=(1.0-smoothstep(0.465,0.50,y))*green;
          float stillDormant=1.0-smoothstep(x-0.19,x+0.22,spring);
          vec3 dry=vec3(landColor.r*1.19+0.073,landColor.g*0.76,landColor.b*0.71+0.026);
          diffuseColor.rgb=mix(landColor,dry,bank*stillDormant);
        `);
      };
      material.customProgramCacheKey=()=>asset+'-south-bank';
    }
    const ropePositions=new T.BufferAttribute(new Float32Array(18),3);
    const ropeGeometry=new T.BufferGeometry();
    ropeGeometry.setAttribute('position',ropePositions);
    const rope=new T.Line(ropeGeometry,new T.LineBasicMaterial({color:0x4a4233,transparent:true,opacity:.78}));
    rope.frustumCulled=false;
    scene.bwide.groups[1].add(rope);
    const ripples=attachCurrent(T,scene.bwide.groups[1],[[.29,.75],[.43,.736],[.55,.718],[.65,.727],[.72,.74]],0xd3d7ba,.29);
    return (act,t,shot,ready)=>{
      const drift=Math.sin(t*1.83);
      if(act===0){
        place(day.group,.617,.800+.003*drift,.026);
        place(mooringShade,.617,.809+.003*drift,.015);
        day.group.rotation.z=.016*drift;
        for(let i=0;i<6;i++){
          const u=i/5,sag=Math.sin(Math.PI*u)*.009;
          ropePositions.setXYZ(i,groundX(.672+.075*u),groundY(.770+.047*u+sag),.016);
        }
        ropePositions.needsUpdate=true;
      }
      if(act===2)spring.value=-.24+1.51*ease(t,.32,4.95);
      if(act===3){
        place(night.group,.525,.785+.004*drift,.027);
        place(moonShade,.525,.789+.004*drift,.013);
        night.group.rotation.z=.011*drift;
      }
      ripples(t,ready&&act===0,.049);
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





