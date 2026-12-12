/* 纸上山河 · 六年级上 · 书湖阴先生壁 */
(function(){
  const ASSETS={
  "hcourt_distance": "./poems/shuhuyinxianshengbi/assets/rebuild/hcourt_distance.webp",
  "hcourt_terrain": "./poems/shuhuyinxianshengbi/assets/rebuild/hcourt_terrain.webp",
  "hcourt_near": "./poems/shuhuyinxianshengbi/assets/rebuild/hcourt_near.webp",
  "hbeds_distance": "./poems/shuhuyinxianshengbi/assets/rebuild/hbeds_distance.webp",
  "hbeds_terrain": "./poems/shuhuyinxianshengbi/assets/rebuild/hbeds_terrain.webp",
  "hbeds_near": "./poems/shuhuyinxianshengbi/assets/rebuild/hbeds_near.webp",
  "hwater_distance": "./poems/shuhuyinxianshengbi/assets/rebuild/hwater_distance.webp",
  "hwater_terrain": "./poems/shuhuyinxianshengbi/assets/rebuild/hwater_terrain.webp",
  "hwater_near": "./poems/shuhuyinxianshengbi/assets/rebuild/hwater_near.webp",
  "hmtn_distance": "./poems/shuhuyinxianshengbi/assets/rebuild/hmtn_distance.webp",
  "hmtn_terrain": "./poems/shuhuyinxianshengbi/assets/rebuild/hmtn_terrain.webp",
  "hmtn_near": "./poems/shuhuyinxianshengbi/assets/rebuild/hmtn_near.webp",
  "hframe_frame": "./poems/shuhuyinxianshengbi/assets/rebuild/hframe_frame.webp",
  "h_sweeper": "./poems/shuhuyinxianshengbi/assets/rebuild/h_sweeper.webp",
  "h_gardener": "./poems/shuhuyinxianshengbi/assets/rebuild/h_gardener.webp",
  "h_door_left": "./poems/shuhuyinxianshengbi/assets/rebuild/h_door_left.webp",
  "h_door_right": "./poems/shuhuyinxianshengbi/assets/rebuild/h_door_right.webp"
};
  const VOICES={
  "书湖阴先生壁。王安石。": "./poems/shuhuyinxianshengbi/voice/title.mp3",
  "茅檐长扫净无苔": "./poems/shuhuyinxianshengbi/voice/line1.mp3",
  "花木成畦手自栽": "./poems/shuhuyinxianshengbi/voice/line2.mp3",
  "一水护田将绿绕": "./poems/shuhuyinxianshengbi/voice/line3.mp3",
  "两山排闼送青来": "./poems/shuhuyinxianshengbi/voice/line4.mp3",
  "茅檐长扫净无苔。主人沿茅草屋檐下扫过去，地上的石板很洁净，看不到青苔。": "./poems/shuhuyinxianshengbi/voice/act1.mp3",
  "花木成畦手自栽。院里一道道种花的土畦边留着窄路，主人把幼苗亲手种进土里。": "./poems/shuhuyinxianshengbi/voice/act2.mp3",
  "一水护田将绿绕。溪水从田旁弯过去，又绕到绿田的另一侧。诗人觉得它好像在照看庄稼。": "./poems/shuhuyinxianshengbi/voice/act3.mp3",
  "两山排闼送青来。木门左右两扇缓缓推开，两座青山一左一右出现在门外。迎面的绿意，仿佛是山来推门送来的。": "./poems/shuhuyinxianshengbi/voice/act4.mp3",
  "看扫帚的毛尖挨着石板。屋檐下常扫，院子才能一直这样干净。": "./poems/shuhuyinxianshengbi/voice/tour1.mp3",
  "畦是分好的一长条地。主人蹲在可落脚的泥道旁，把花苗种在松土里。": "./poems/shuhuyinxianshengbi/voice/tour2.mp3",
  "顺着一条溪水看。它从田的一边过来，再绕到另一边，像用手把绿田护在中间。": "./poems/shuhuyinxianshengbi/voice/tour3.mp3",
  "排闼就是推门。两扇门先遮住远景，然后各自沿木轴转开，先看清门槛，再看见门外一近一远的两座青山。": "./poems/shuhuyinxianshengbi/voice/tour4.mp3"
};
  const INFO={"id":"shuhuyinxianshengbi","title":"书湖阴先生壁","author":"王安石","seal":"王","grade":"六年级上","gradeNum":6,"lines":["茅檐长扫净无苔","花木成畦手自栽","一水护田将绿绕","两山排闼送青来"]};
  const ART={"hcourt":[{"asset":"hcourt_distance","depth":0,"xywh":[0.0,0.0,1.0,0.517708],"wind":false},{"asset":"hcourt_terrain","depth":1,"xywh":[0.0,0.026042,1.0,0.942708],"wind":false},{"asset":"hcourt_near","depth":2,"xywh":[0.0,0.71875,1.0,0.28125],"wind":false}],"hbeds":[{"asset":"hbeds_distance","depth":0,"xywh":[0.0,0.0,1.0,0.477083],"wind":false},{"asset":"hbeds_terrain","depth":1,"xywh":[0.0,0.276042,1.0,0.707292],"wind":false},{"asset":"hbeds_near","depth":2,"xywh":[0.0,0.748958,1.0,0.251042],"wind":false}],"hwater":[{"asset":"hwater_distance","depth":0,"xywh":[0.0,0.0,1.0,0.567708],"wind":false},{"asset":"hwater_terrain","depth":1,"xywh":[0.0,0.345833,1.0,0.578125],"wind":false},{"asset":"hwater_near","depth":2,"xywh":[0.0,0.698958,1.0,0.301042],"wind":false}],"hframe":[{"asset":"hmtn_distance","depth":0,"xywh":[0.2,0.311,0.6,0.3860675],"wind":false},{"asset":"hmtn_terrain","depth":1,"xywh":[0.2,0.577926875,0.6,0.27278625],"wind":false},{"asset":"hmtn_near","depth":2,"xywh":[0.2,0.753708125,0.6,0.182291875],"wind":false},{"asset":"hframe_frame","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}]};
  const KEY_RES={"hcourt_distance":1440,"hcourt_terrain":1440,"hcourt_near":1440,"hbeds_distance":1440,"hbeds_terrain":1440,"hbeds_near":1440,"hwater_distance":1440,"hwater_terrain":1440,"hwater_near":1440,"hmtn_distance":1440,"hmtn_terrain":1440,"hmtn_near":1440,"hframe_frame":1440,"h_sweeper":681,"h_gardener":651,"h_door_left":602,"h_door_right":602};
  const SPRITES={"h_sweeper":[681,815,0.3,0.995],"h_gardener":[651,585,0.5,0.994],"h_door_left":[602,1020,0.5,0.994],"h_door_right":[602,1020,0.5,0.994]};
  const APERTURES={"hframe":[0.23194444444444445,0.3229166666666667,0.7673611111111112,0.8708333333333333]};
  const GROUND=["#88764e","#65553e"];
  const SHOTS=["hcourt","hbeds","hwater","hframe"];
  const HOTSPOTS=[[0.41,0.77],[0.64,0.7],[0.61,0.59],[0.53,0.4]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.260,0.870,-.10],dist:[6.04,5.70],noFit:true},
    {pitch:.11,target:[0.320,0.790,-.10],dist:[5.54,5.20],noFit:true},
    {pitch:.11,target:[0.280,0.920,-.10],dist:[5.03,4.68],noFit:true},
    {pitch:.11,target:[0.150,1.070,-.10],dist:[4.54,4.14],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"茅檐长扫净无苔",line:0,dur:7.10,say:"茅檐长扫净无苔。主人沿茅草屋檐下扫过去，地上的石板很洁净，看不到青苔。",pose:VIEWS[0]},
    {name:"花木成畦手自栽",line:1,dur:7.10,say:"花木成畦手自栽。院里一道道种花的土畦边留着窄路，主人把幼苗亲手种进土里。",pose:VIEWS[1]},
    {name:"一水护田将绿绕",line:2,dur:7.10,say:"一水护田将绿绕。溪水从田旁弯过去，又绕到绿田的另一侧。诗人觉得它好像在照看庄稼。",pose:VIEWS[2]},
    {name:"两山排闼送青来",line:3,dur:7.10,say:"两山排闼送青来。木门左右两扇缓缓推开，两座青山一左一右出现在门外。迎面的绿意，仿佛是山来推门送来的。",pose:VIEWS[3]},
  ];
  const STOPS=[
    ["act1","洁净的茅檐和石板","看扫帚的毛尖挨着石板。屋檐下常扫，院子才能一直这样干净。"],
    ["act2","花木整齐地种在畦里","畦是分好的一长条地。主人蹲在可落脚的泥道旁，把花苗种在松土里。"],
    ["act3","一条溪水护着田","顺着一条溪水看。它从田的一边过来，再绕到另一边，像用手把绿田护在中间。"],
    ["act4","双扇木门后的两座青山","排闼就是推门。两扇门先遮住远景，然后各自沿木轴转开，先看清门槛，再看见门外一近一远的两座青山。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.11,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({T,scene,sheet,actor,place,shade,ease,lerp}){
    const sweeper=actor(scene.hcourt.groups[1],['h_sweeper'],.60);
    const gardener=actor(scene.hbeds.groups[1],['h_gardener'],.43);
    sweeper.show(0);
    gardener.show(0);
    const swept=shade(scene.hcourt.groups[1],.27,.053,.38);
    const folded=shade(scene.hbeds.groups[1],.34,.049,.49);
    const [x,y,r,b]=APERTURES.hframe;
    const span=WIDTH*(r-x)/2,sill=HEIGHT*(b-y);
    const frame=scene.hframe.nodes.hframe_frame;
    frame.position.z=.033;
    const leaves=['left','right'].map((side,i)=>{
      const pivot=new T.Group();
      pivot.name='wooden-gate-'+side;
      place(pivot,i?r:x,(y+b)*.5,.029);
      const face=sheet('h_door_'+side,span+.012,sill+.020);
      face.position.x=(i?-1:1)*span*.5;
      pivot.add(face);
      scene.hframe.groups[2].add(pivot);
      return pivot;
    });
    const far=scene.hframe.nodes.hmtn_distance;
    const foot=scene.hframe.nodes.hmtn_terrain;
    const front=scene.hframe.nodes.hmtn_near;
    const base=[far,foot,front].map(m=>m.position.y);
    const streamCurve=[[.224,.447],[.237,.539],[.302,.630],[.414,.699],
      [.52,.743],[.64,.763],[.774,.726],[.872,.633],[.917,.550]];
    const curve=new T.CatmullRomCurve3(streamCurve.map(([u,v])=>
      new T.Vector3(groundX(u),groundY(v),.019)));
    const sparkleGeo=new T.BufferGeometry();
    const sparklePoints=new T.BufferAttribute(new Float32Array(11*6),3);
    sparkleGeo.setAttribute('position',sparklePoints);
    const sparkle=new T.LineSegments(sparkleGeo,new T.LineBasicMaterial({
      color:0xe9eee1,transparent:true,opacity:.47,depthWrite:false,toneMapped:false
    }));
    sparkle.frustumCulled=false;
    scene.hwater.groups[1].add(sparkle);
    const point=new T.Vector3(),next=new T.Vector3();
    return (act,t,shot,ready)=>{
      if(shot==='hwater'){
        for(let i=0;i<11;i++){
          const phase=(t*.052+i*.094)%1;
          curve.getPoint(phase,point);
          curve.getPoint(Math.min(1,phase+.018),next);
          sparklePoints.setXYZ(i*2,point.x,point.y,point.z);
          sparklePoints.setXYZ(i*2+1,next.x,next.y,next.z);
        }
        sparklePoints.needsUpdate=true;
      }
      sweeper.group.visible=swept.visible=ready&&act===0;
      const sweep=ease(t,.55,4.86);
      place(sweeper.group,lerp(.37,.49,sweep),.842,.021);
      place(swept,lerp(.39,.51,sweep),.845,.018);
      sweeper.group.rotation.z=.020*Math.sin(t*5.3)*Math.sin(sweep*Math.PI);
      gardener.group.visible=folded.visible=ready&&act===1;
      const settle=ease(t,.34,2.18)*(1-ease(t,4.1,5.2));
      place(gardener.group,.576,.79,.021);
      place(folded,.585,.789,.012);
      gardener.group.rotation.z=-.029*settle;
      if(shot!=='hframe')return;
      const opening=ease(t,.55,3.65),arrive=ease(t,1.68,5.29);
      leaves[0].rotation.y=1.46*opening;
      leaves[1].rotation.y=-1.46*opening;
      // The outlined foothill and peaks advance at different depths beyond the threshold.
      [far,foot,front].forEach((mesh,i)=>{
        const scale=1+arrive*(.046+i*.023);
        mesh.scale.setScalar(scale);
        mesh.position.y=base[i]+(scale-1)*(base[i]-HEIGHT*.53);
        mesh.position.z=(i===2?-.16:i===1?-.14:-.012)+(.012+.031*i)*arrive;
      });
      frame.userData.open=opening;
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





