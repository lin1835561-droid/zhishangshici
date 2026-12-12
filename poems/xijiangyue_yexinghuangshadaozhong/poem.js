/* 纸上山河 · 六年级上 · 西江月·夜行黄沙道中 */
(function(){
  const ASSETS={
  "xm_distance": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xm_distance.webp",
  "xm_terrain": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xm_terrain.webp",
  "xm_near": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xm_near.webp",
  "xr_distance": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xr_distance.webp",
  "xr_terrain": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xr_terrain.webp",
  "xr_near": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xr_near.webp",
  "xrain_distance": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xrain_distance.webp",
  "xrain_terrain": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xrain_terrain.webp",
  "xrain_near": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xrain_near.webp",
  "xinn_distance": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xinn_distance.webp",
  "xinn_terrain": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xinn_terrain.webp",
  "xinn_near": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/xinn_near.webp",
  "x_walk0": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_walk0.webp",
  "x_walk1": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_walk1.webp",
  "x_walk2": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_walk2.webp",
  "x_walk3": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_walk3.webp",
  "x_magpie": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_magpie.webp",
  "x_magpie_flight": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_magpie_flight.webp",
  "x_cicada": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_cicada.webp",
  "x_frog": "./poems/xijiangyue_yexinghuangshadaozhong/assets/rebuild/x_frog.webp"
};
  const VOICES={
  "西江月·夜行黄沙道中。辛弃疾。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/title.mp3",
  "明月别枝惊鹊": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line1.mp3",
  "清风半夜鸣蝉": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line2.mp3",
  "稻花香里说丰年": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line3.mp3",
  "听取蛙声一片": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line4.mp3",
  "七八个星天外": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line5.mp3",
  "两三点雨山前": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line6.mp3",
  "旧时茅店社林边": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line7.mp3",
  "路转溪桥忽见": "./poems/xijiangyue_yexinghuangshadaozhong/voice/line8.mp3",
  "明月别枝惊鹊。明亮的月光穿过树冠，枝头的喜鹊一惊，拍翅飞进夜空。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act1.mp3",
  "清风半夜鸣蝉。半夜的风吹过树叶，蝉还伏在树干上，一声一声地叫。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act2.mp3",
  "稻花香里说丰年。词人沿黄沙小路向前走。路旁的稻子开了花，稻花香让人想起今年的好收成。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act3.mp3",
  "听取蛙声一片。词人停在路边，听见稻田的水沟里蛙声相应。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act4.mp3",
  "七八个星天外，两三点雨山前。云盖了大半个天，只有远处露出几颗星，山前落下几点雨。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act5.mp3",
  "旧时茅店社林边，路转溪桥忽见。顺着小路绕过去，跨过溪上的小桥，树林边那间熟悉的茅店忽然出现在眼前。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/act6.mp3",
  "月亮照着真树，枝头的鹊从原地飞起来。留意它飞进夜空前，曾在枝头停了一会儿。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour1.mp3",
  "看半夜的树林。蝉叫起来，风一吹，只有梢头的叶子轻轻摆动。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour2.mp3",
  "脚下这条浅黄的是小路，两边的翠绿才是稻田。稻穗上开了很小的花，词人闻着香气往前走。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour3.mp3",
  "蛙声从田边有水的地方传来。这边刚叫完，那边又接上几声。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour4.mp3",
  "乌云挡住了大半个天空，远处还露着几颗星。近处山前落了几滴雨，夜路要往前赶了。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour5.mp3",
  "先看溪水从桥下流过，再沿桥后的路看过去。茅屋在夏夜的树林边，转过弯才看得见。": "./poems/xijiangyue_yexinghuangshadaozhong/voice/tour6.mp3"
};
  const INFO={"id":"xijiangyue_yexinghuangshadaozhong","title":"西江月·夜行黄沙道中","author":"辛弃疾","seal":"辛","grade":"六年级上","gradeNum":6,"lines":["明月别枝惊鹊","清风半夜鸣蝉","稻花香里说丰年","听取蛙声一片","七八个星天外","两三点雨山前","旧时茅店社林边","路转溪桥忽见"]};
  const ART={"xm":[{"asset":"xm_distance","depth":0,"xywh":[0.0,0.0,0.761111,0.617708],"wind":false},{"asset":"xm_terrain","depth":1,"xywh":[0.0,0.0,0.859028,1.0],"wind":false},{"asset":"xm_near","depth":2,"xywh":[0.042361,0.0,0.957639,1.0],"wind":true}],"xr":[{"asset":"xr_distance","depth":0,"xywh":[0.0,0.0,1.0,0.527083],"wind":false},{"asset":"xr_terrain","depth":1,"xywh":[0.0,0.376042,1.0,0.607292],"wind":false},{"asset":"xr_near","depth":2,"xywh":[0.0,0.71875,1.0,0.28125],"wind":false}],"xrain":[{"asset":"xrain_distance","depth":0,"xywh":[0.0,0.0,1.0,0.7375],"wind":false},{"asset":"xrain_terrain","depth":1,"xywh":[0.0,0.545833,1.0,0.454167],"wind":false},{"asset":"xrain_near","depth":2,"xywh":[0.0,0.698958,1.0,0.301042],"wind":false}],"xinn":[{"asset":"xinn_distance","depth":0,"xywh":[0.0,0.0,1.0,0.5375],"wind":false},{"asset":"xinn_terrain","depth":1,"xywh":[0.0,0.0,1.0,1.0],"wind":false},{"asset":"xinn_near","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}]};
  const KEY_RES={"xm_distance":1096,"xm_terrain":1237,"xm_near":1379,"xr_distance":1440,"xr_terrain":1440,"xr_near":1440,"xrain_distance":1440,"xrain_terrain":1440,"xrain_near":1440,"xinn_distance":1440,"xinn_terrain":1440,"xinn_near":1440,"x_walk0":439,"x_walk1":439,"x_walk2":439,"x_walk3":439,"x_magpie":544,"x_magpie_flight":552,"x_cicada":556,"x_frog":486};
  const SPRITES={"x_walk0":[439,685,0.5,0.99],"x_walk1":[439,685,0.5,0.99],"x_walk2":[439,685,0.5,0.99],"x_walk3":[439,685,0.5,0.99],"x_magpie":[544,378,0.63,0.99],"x_magpie_flight":[552,561,0.7,0.65],"x_cicada":[556,297,0.6,0.72],"x_frog":[486,357,0.46,0.98]};
  const GROUND=["#344950","#26333b"];
  const SHOTS=["xm","xm","xr","xr","xrain","xinn"];
  const HOTSPOTS=[[0.48,0.32],[0.79,0.43],[0.44,0.8],[0.24,0.82],[0.4,0.38],[0.65,0.53]];
  const SHOT_WINDOWS=[];
  const VIEWS=[
    {pitch:.11,target:[0.310,1.030,-.10],dist:[6.00,5.65],noFit:true},
    {pitch:.11,target:[0.640,1.080,-.10],dist:[5.64,5.29],noFit:true},
    {pitch:.11,target:[0.290,0.850,-.10],dist:[5.28,4.94],noFit:true},
    {pitch:.11,target:[0.210,0.670,-.10],dist:[4.97,4.62],noFit:true},
    {pitch:.11,target:[0.320,0.960,-.10],dist:[4.68,4.29],noFit:true},
    {pitch:.11,target:[0.390,0.880,-.10],dist:[4.39,4.02],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"明月别枝惊鹊",line:0,dur:7.10,say:"明月别枝惊鹊。明亮的月光穿过树冠，枝头的喜鹊一惊，拍翅飞进夜空。",pose:VIEWS[0]},
    {name:"清风半夜鸣蝉",line:1,dur:7.10,say:"清风半夜鸣蝉。半夜的风吹过树叶，蝉还伏在树干上，一声一声地叫。",pose:VIEWS[1]},
    {name:"稻花香里说丰年",line:2,dur:7.10,say:"稻花香里说丰年。词人沿黄沙小路向前走。路旁的稻子开了花，稻花香让人想起今年的好收成。",pose:VIEWS[2]},
    {name:"听取蛙声一片",line:3,dur:7.10,say:"听取蛙声一片。词人停在路边，听见稻田的水沟里蛙声相应。",pose:VIEWS[3]},
    {name:"七八个星天外，两三点雨山前",line:4,dur:7.10,say:"七八个星天外，两三点雨山前。云盖了大半个天，只有远处露出几颗星，山前落下几点雨。",pose:VIEWS[4]},
    {name:"旧时茅店社林边，路转溪桥忽见",line:6,dur:7.10,say:"旧时茅店社林边，路转溪桥忽见。顺着小路绕过去，跨过溪上的小桥，树林边那间熟悉的茅店忽然出现在眼前。",pose:VIEWS[5]},
  ];
  const STOPS=[
    ["act1","月光惊鹊","月亮照着真树，枝头的鹊从原地飞起来。留意它飞进夜空前，曾在枝头停了一会儿。"],
    ["act2","夏夜清风与蝉声","看半夜的树林。蝉叫起来，风一吹，只有梢头的叶子轻轻摆动。"],
    ["act3","黄沙小路旁的稻花","脚下这条浅黄的是小路，两边的翠绿才是稻田。稻穗上开了很小的花，词人闻着香气往前走。"],
    ["act4","田边蛙声","蛙声从田边有水的地方传来。这边刚叫完，那边又接上几声。"],
    ["act5","云外疏星与山前细雨","乌云挡住了大半个天空，远处还露着几颗星。近处山前落了几滴雨，夜路要往前赶了。"],
    ["act6","转过溪桥见茅店","先看溪水从桥下流过，再沿桥后的路看过去。茅屋在夏夜的树林边，转过弯才看得见。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.11,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({T,scene,actor,place,shade,ease,lerp,paperSoundWaves}){
    const tree=scene.xm.nodes.xm_near;
    const treePoints=tree.geometry.attributes.position;
    const treeRest=treePoints.array.slice();
    const perch=actor(scene.xm.groups[2],['x_magpie','x_magpie_flight'],.146);
    const cicada=actor(scene.xm.groups[2],['x_cicada'],.135);
    place(cicada.group,.873,.389,.023);
    cicada.group.rotation.z=.53;
    cicada.show(0);
    const frog=actor(scene.xr.groups[2],['x_frog'],.098);
    place(frog.group,.162,.942,.018);
    frog.show(0);
    const chirps=paperSoundWaves(scene.xm.groups[2],{ink:'#f6e4a9',spread:.41,period:2.38,bearing:Math.PI});
    const splash=paperSoundWaves(scene.xr.groups[2],{ink:'#c4efe0',spread:.43,flatten:.29,period:2.75,water:true});
    const reply=paperSoundWaves(scene.xr.groups[2],{ink:'#a5d9d2',spread:.32,flatten:.27,period:2.75,water:true});
    const path=actor(scene.xr.groups[1],['x_walk0','x_walk1','x_walk2','x_walk3'],.51);
    const rush=actor(scene.xrain.groups[1],['x_walk0','x_walk1','x_walk2','x_walk3'],.45);
    const arrival=actor(scene.xinn.groups[1],['x_walk0','x_walk1','x_walk2','x_walk3'],.41);
    const tracks=[path,rush,arrival].map(({group})=>shade(group.parent,.22,.050,.42));
    const lines=new Float32Array(68*6);
    const rainMesh=new T.BufferGeometry();
    const points=new T.BufferAttribute(lines,3);
    rainMesh.setAttribute('position',points);
    const rain=new T.LineSegments(rainMesh,new T.LineBasicMaterial({
      color:0xc8dcec,transparent:true,opacity:0,depthWrite:false,toneMapped:false
    }));
    rain.frustumCulled=false;
    scene.xrain.groups[2].add(rain);

    function walk(sprite,shadow,from,to,p,t,drift=0){
      const u=lerp(from[0],to[0],p),v=lerp(from[1],to[1],p);
      const frame=Math.floor(Math.max(0,t-drift)*6.4)%4;
      sprite.show(p<.005||p>.995?1:frame);
      place(sprite.group,u,v,.020);
      place(shadow,u,v+.002,.014);
    }
    return (act,t,shot,ready)=>{
      perch.group.visible=ready&&act===0&&t<4.42;
      const takeoff=ease(t,1.24,4.42);
      perch.show(t<1.24?0:1);
      place(perch.group,.574-.33*takeoff,.237-.160*takeoff-.058*Math.sin(takeoff*Math.PI),.024);
      perch.group.scale.x=-1;
      perch.group.rotation.z=t<1.24?-.01:.088*Math.sin(t*18)*(1-takeoff);
      cicada.group.visible=ready&&act===1;
      const tremor=act===1?.028*Math.sin(t*13)*Math.max(0,Math.sin(t*2.65)):0;
      cicada.group.rotation.z=.53+tremor;
      chirps(t-.32,groundX(.876),groundY(.346),.061,ready&&act===1);
      if(shot==='xm'){
        const air=Math.sin(t*2.2)*.008;
        for(let i=0;i<treePoints.count;i++){
          const x=treeRest[i*3],y=treeRest[i*3+1];
          const u=(x+tree.position.x)/WIDTH+.5,v=1-(y+tree.position.y)/HEIGHT;
          const tip=ease(u,.342,.373)*(1-ease(u,.438,.467))
            *ease(v,.182,.208)*(1-ease(v,.242,.268));
          treePoints.setXYZ(i,x+air*tip,y+air*tip*.50,0);
        }
        treePoints.needsUpdate=true;
      }
      const listening=act===3;
      frog.group.visible=ready&&listening;
      frog.group.scale.y=1+.023*Math.max(0,Math.sin(t*5.8));
      splash(t-.28,groundX(.169),groundY(.957),.060,ready&&listening);
      reply(t-1.48,groundX(.221),groundY(.962),.060,ready&&listening);
      const onPath=ready&&(act===2||act===3);
      path.group.visible=tracks[0].visible=onPath;
      walk(path,tracks[0],[.26,.793],[.58,.793],listening?1:ease(t,.39,5.98),t);
      rush.group.visible=tracks[1].visible=ready&&act===4;
      walk(rush,tracks[1],[.26,.916],[.53,.818],ease(t,.41,5.95),t,.41);
      arrival.group.visible=tracks[2].visible=ready&&act===5;
      const walkRoute=[[.243,.938],[.250,.836],[.281,.75],[.321,.678],[.42,.615],[.53,.575],[.628,.574],[.728,.566],[.797,.525]];
      const edge=(walkRoute.length-1)*ease(t,.32,6.04);
      const segment=Math.min(walkRoute.length-2,Math.floor(edge));
      walk(arrival,tracks[2],walkRoute[segment],walkRoute[segment+1],edge-segment,t,.32);
      arrival.group.scale.setScalar(lerp(1,.67,edge/(walkRoute.length-1)));
      rain.visible=ready&&act===4;
      if(rain.visible){
        rain.material.opacity=.35*ease(t,.34,2.55);
        for(let i=0;i<68;i++){
          const x=groundX(.06+.86*((i*.413)%1));
          const y=groundY(.21+.68*((i*.171+t*.49)%1));
          points.setXYZ(i*2,x,y,.051);
          points.setXYZ(i*2+1,x-.040,y-.106-(i%4)*.008,.051);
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





