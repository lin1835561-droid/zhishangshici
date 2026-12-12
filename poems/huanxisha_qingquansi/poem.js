/* 纸上山河 · 六年级下 · 浣溪沙（游蕲水清泉寺） */
(function(){
  const ASSETS={
  "qout_distance": "./poems/huanxisha_qingquansi/assets/rebuild/qout_distance.webp",
  "qout_terrain": "./poems/huanxisha_qingquansi/assets/rebuild/qout_terrain.webp",
  "qout_near": "./poems/huanxisha_qingquansi/assets/rebuild/qout_near.webp",
  "qrain_distance": "./poems/huanxisha_qingquansi/assets/rebuild/qrain_distance.webp",
  "qrain_terrain": "./poems/huanxisha_qingquansi/assets/rebuild/qrain_terrain.webp",
  "qrain_near": "./poems/huanxisha_qingquansi/assets/rebuild/qrain_near.webp",
  "qlan_distance": "./poems/huanxisha_qingquansi/assets/rebuild/qlan_distance.webp",
  "qlan_terrain": "./poems/huanxisha_qingquansi/assets/rebuild/qlan_terrain.webp",
  "qlan_near": "./poems/huanxisha_qingquansi/assets/rebuild/qlan_near.webp",
  "q_sushi": "./poems/huanxisha_qingquansi/assets/rebuild/q_sushi.webp",
  "q_cuckoo": "./poems/huanxisha_qingquansi/assets/rebuild/q_cuckoo.webp"
};
  const VOICES={
  "浣溪沙（游蕲水清泉寺）。苏轼。": "./poems/huanxisha_qingquansi/voice/title.mp3",
  "游蕲水清泉寺": "./poems/huanxisha_qingquansi/voice/line1.mp3",
  "寺临兰溪": "./poems/huanxisha_qingquansi/voice/line2.mp3",
  "溪水西流": "./poems/huanxisha_qingquansi/voice/line3.mp3",
  "山下兰芽短浸溪": "./poems/huanxisha_qingquansi/voice/line4.mp3",
  "松间沙路净无泥": "./poems/huanxisha_qingquansi/voice/line5.mp3",
  "萧萧暮雨子规啼": "./poems/huanxisha_qingquansi/voice/line6.mp3",
  "谁道人生无再少": "./poems/huanxisha_qingquansi/voice/line7.mp3",
  "门前流水尚能西": "./poems/huanxisha_qingquansi/voice/line8.mp3",
  "休将白发唱黄鸡": "./poems/huanxisha_qingquansi/voice/line9.mp3",
  "苏轼游蕲水清泉寺。寺旁就是兰溪。看水从右边东面的浅滩来，沿溪流向左边的西面。": "./poems/huanxisha_qingquansi/voice/act1.mp3",
  "山下兰芽短浸溪。短短的兰芽长在浅溪石缝里，清水在细叶旁流过。": "./poems/huanxisha_qingquansi/voice/act2.mp3",
  "松间沙路净无泥，萧萧暮雨子规啼。傍晚细雨落进松林，沙路依旧干净，林间传来杜鹃的叫声。": "./poems/huanxisha_qingquansi/voice/act3.mp3",
  "谁道人生无再少？门前流水尚能西！苏轼站在岸上看，眼前的溪水还能向西流。": "./poems/huanxisha_qingquansi/voice/act4.mp3",
  "休将白发唱黄鸡。苏轼看到西流的溪水，想到人上了年纪也可以有年轻时的精神。": "./poems/huanxisha_qingquansi/voice/act5.mp3",
  "从清泉寺门前找溪流。东边的水过了浅石滩，顺着溪道向西流。": "./poems/huanxisha_qingquansi/voice/tour1.mp3",
  "浸是泡在水里。看着水绕过兰芽，兰芽的根就在浅水下的石缝。": "./poems/huanxisha_qingquansi/voice/tour2.mp3",
  "松林里铺的是沙路，雨后依旧洁净。子规就是杜鹃，傍晚松间传来它的声音。": "./poems/huanxisha_qingquansi/voice/tour3.mp3",
  "苏轼立在干的石岸，向西流方向看。常见的是水向东流，偏在这里遇上西流，他由此想到人也可重新振作。": "./poems/huanxisha_qingquansi/voice/tour4.mp3",
  "白发说的是年纪渐长。苏轼劝人别因为年华走了就只剩叹息，有白发也可以过得有精神。": "./poems/huanxisha_qingquansi/voice/tour5.mp3"
};
  const INFO={"id":"huanxisha_qingquansi","title":"浣溪沙（游蕲水清泉寺）","author":"苏轼","seal":"苏","grade":"六年级下","gradeNum":6,"lines":["游蕲水清泉寺","寺临兰溪","溪水西流","山下兰芽短浸溪","松间沙路净无泥","萧萧暮雨子规啼","谁道人生无再少","门前流水尚能西","休将白发唱黄鸡"]};
  const ART={
    "qout":[{"asset":"qout_distance","depth":0,"xywh":[0.0,0.0,1.0,0.4375],"wind":false},{"asset":"qout_terrain","depth":1,"xywh":[0.0,0.038542,1.0,0.869792],"wind":false},{"asset":"qout_near","depth":2,"xywh":[0.0,0.447917,1.0,0.552083],"wind":false}],
    "qrain":[{"asset":"qrain_distance","depth":0,"xywh":[0.135417,0.0,0.864583,0.6375],"wind":false},{"asset":"qrain_terrain","depth":1,"xywh":[0.070833,0.0,0.929167,1.0],"wind":false},{"asset":"qrain_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}],
    "qlan":[{"asset":"qlan_distance","depth":0,"xywh":[0.0,0.0,1.0,0.657292],"wind":false},{"asset":"qlan_terrain","depth":1,"xywh":[0.0,0.465625,1.0,0.534375],"wind":false},{"asset":"qlan_near","depth":2,"xywh":[0.0,0.6875,1.0,0.3125],"wind":false}],
  };
  const KEY_RES={
    "qout_distance":1440,
    "qout_terrain":1440,
    "qout_near":1440,
    "qrain_distance":1245,
    "qrain_terrain":1338,
    "qrain_near":1440,
    "qlan_distance":1440,
    "qlan_terrain":1440,
    "qlan_near":1440,
    "q_sushi":506,
    "q_cuckoo":1024,
  };
  const SPRITES={
    "q_sushi":[506,1400,0.53,0.996],
    "q_cuckoo":[1024,846,0.5,0.65],
  };
  const GROUND=["#617f72","#4e5b5a"];
  const SHOTS=["qlan","qlan","qrain","qout","qout"];
  const HOTSPOTS=[[0.42,0.59],[0.68,0.73],[0.56,0.57],[0.52,0.49],[0.346,0.638]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.260,0.910,-.10],dist:[6.49,5.97],noFit:true},
    {pitch:.11,target:[0.460,0.770,-.10],dist:[6.08,5.57],noFit:true},
    {pitch:.11,target:[0.250,0.900,-.10],dist:[5.68,5.17],noFit:true},
    {pitch:.11,target:[0.100,0.860,-.10],dist:[5.26,4.78],noFit:true},
    {pitch:.11,target:[0.080,0.880,-.10],dist:[4.84,4.41],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"游蕲水清泉寺，寺临兰溪，溪水西流",line:0,dur:7.20,say:"苏轼游蕲水清泉寺。寺旁就是兰溪。看水从右边东面的浅滩来，沿溪流向左边的西面。",pose:VIEWS[0]},
    {name:"山下兰芽短浸溪",line:3,dur:7.20,say:"山下兰芽短浸溪。短短的兰芽长在浅溪石缝里，清水在细叶旁流过。",pose:VIEWS[1]},
    {name:"松间沙路净无泥。萧萧暮雨子规啼",line:4,dur:7.20,say:"松间沙路净无泥，萧萧暮雨子规啼。傍晚细雨落进松林，沙路依旧干净，林间传来杜鹃的叫声。",pose:VIEWS[2]},
    {name:"谁道人生无再少？门前流水尚能西！",line:6,dur:7.20,say:"谁道人生无再少？门前流水尚能西！苏轼站在岸上看，眼前的溪水还能向西流。",pose:VIEWS[3]},
    {name:"休将白发唱黄鸡",line:8,dur:7.20,say:"休将白发唱黄鸡。苏轼看到西流的溪水，想到人上了年纪也可以有年轻时的精神。",pose:VIEWS[4]},
  ];
  const STOPS=[
    ["act1","清泉寺旁，溪向西流","从清泉寺门前找溪流。东边的水过了浅石滩，顺着溪道向西流。"],
    ["act2","兰芽长在浅溪石缝","浸是泡在水里。看着水绕过兰芽，兰芽的根就在浅水下的石缝。"],
    ["act3","松间沙路与暮雨","松林里铺的是沙路，雨后依旧洁净。子规就是杜鹃，傍晚松间传来它的声音。"],
    ["act4","看水西流，心里一亮","苏轼立在干的石岸，向西流方向看。常见的是水向东流，偏在这里遇上西流，他由此想到人也可重新振作。"],
    ["act5","白发也能有年轻人的精神","白发说的是年纪渐长。苏轼劝人别因为年华走了就只剩叹息，有白发也可以过得有精神。"],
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
  function makeMotion({T,scene,actor,place,shade,ease,lerp,paperSoundWaves}){
    const gardenFlow=attachCurrent(T,scene.qlan.groups[1],
      [[.973,.485],[.866,.545],[.77,.579],[.643,.643],[.493,.714],[.302,.77],[.107,.827]],0xd4e5c4,.51);
    const west=attachCurrent(T,scene.qout.groups[1],
      [[.668,.393],[.6,.427],[.525,.452],[.439,.469],[.337,.5],[.247,.535]],0xe5ebce,.34);
    const rain=attachRain(T,scene.qrain.groups[2],80);
    const bird=actor(scene.qrain.groups[1],['q_cuckoo'],.177);
    bird.show(0);
    const calls=paperSoundWaves(scene.qrain.groups[1],{ink:'#f4e2b2',spread:.33,period:2.22,bearing:Math.PI});
    const scholar=actor(scene.qout.groups[2],['q_sushi'],.61);
    scholar.show(0);
    const ground=shade(scene.qout.groups[2],.218,.053,.41);
    scholar.group.scale.x=-1;
    place(scholar.group,.282,.781,.026);
    place(ground,.282,.788,.014);
    return (act,t,shot,ready)=>{
      gardenFlow(t,shot==='qlan'&&ready,.061);
      west(t,shot==='qout'&&ready,.056);
      if(shot==='qrain'){
        const flight=ease(t,.80,5.92);
        bird.group.visible=ready&&t>.68&&t<6.02;
        const u=lerp(.71,.32,flight),v=.355-.052*Math.sin(Math.PI*flight);
        place(bird.group,u,v,.025);
        calls(t-.90,groundX(u)-.096,groundY(v)+.078,.062,bird.group.visible);
        bird.group.rotation.z=.061*Math.sin(t*19);
        rain(t,ready?.22:0,-.24);
      }
      scholar.group.visible=ground.visible=ready&&act>=3;
      scholar.group.rotation.z=.009*Math.sin(1.6*t);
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

    const effect=makeMotion({T,scene:scenesByShot,sheet,actor,place,shade,ease,clamp,lerp,E,paperSoundWaves:E.paperSoundWaves});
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





