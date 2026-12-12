/* 纸上山河 · 六年级上 · 过故人庄 */
(function(){
  const ASSETS={
  "goutside_distance": "./poems/guogurenzhuang/assets/rebuild/goutside_distance.webp",
  "goutside_terrain": "./poems/guogurenzhuang/assets/rebuild/goutside_terrain.webp",
  "goutside_near": "./poems/guogurenzhuang/assets/rebuild/goutside_near.webp",
  "gridge_distance": "./poems/guogurenzhuang/assets/rebuild/gridge_distance.webp",
  "gridge_terrain": "./poems/guogurenzhuang/assets/rebuild/gridge_terrain.webp",
  "gridge_near": "./poems/guogurenzhuang/assets/rebuild/gridge_near.webp",
  "groom_outside": "./poems/guogurenzhuang/assets/rebuild/groom_outside.webp",
  "groom_frame": "./poems/guogurenzhuang/assets/rebuild/groom_frame.webp",
  "gmeal_distance": "./poems/guogurenzhuang/assets/rebuild/gmeal_distance.webp",
  "gmeal_terrain": "./poems/guogurenzhuang/assets/rebuild/gmeal_terrain.webp",
  "gmeal_near": "./poems/guogurenzhuang/assets/rebuild/gmeal_near.webp",
  "gfall_distance": "./poems/guogurenzhuang/assets/rebuild/gfall_distance.webp",
  "gfall_terrain": "./poems/guogurenzhuang/assets/rebuild/gfall_terrain.webp",
  "gfall_near": "./poems/guogurenzhuang/assets/rebuild/gfall_near.webp",
  "gchrys_distance": "./poems/guogurenzhuang/assets/rebuild/gchrys_distance.webp",
  "gchrys_terrain": "./poems/guogurenzhuang/assets/rebuild/gchrys_terrain.webp",
  "gchrys_near": "./poems/guogurenzhuang/assets/rebuild/gchrys_near.webp",
  "gmealrest_distance": "./poems/guogurenzhuang/assets/rebuild/gmealrest_distance.webp",
  "gmealrest_terrain": "./poems/guogurenzhuang/assets/rebuild/gmealrest_terrain.webp",
  "gmealrest_near": "./poems/guogurenzhuang/assets/rebuild/gmealrest_near.webp",
  "g_shutter_left": "./poems/guogurenzhuang/assets/rebuild/g_shutter_left.webp",
  "g_shutter_right": "./poems/guogurenzhuang/assets/rebuild/g_shutter_right.webp"
};
  const VOICES={
  "过故人庄。孟浩然。": "./poems/guogurenzhuang/voice/title.mp3",
  "故人具鸡黍": "./poems/guogurenzhuang/voice/line1.mp3",
  "邀我至田家": "./poems/guogurenzhuang/voice/line2.mp3",
  "绿树村边合": "./poems/guogurenzhuang/voice/line3.mp3",
  "青山郭外斜": "./poems/guogurenzhuang/voice/line4.mp3",
  "开轩面场圃": "./poems/guogurenzhuang/voice/line5.mp3",
  "把酒话桑麻": "./poems/guogurenzhuang/voice/line6.mp3",
  "待到重阳日": "./poems/guogurenzhuang/voice/line7.mp3",
  "还来就菊花": "./poems/guogurenzhuang/voice/line8.mp3",
  "故人具鸡黍，邀我至田家。老朋友准备了鸡肉和黄米饭，在农舍门前迎孟浩然进屋。": "./poems/guogurenzhuang/voice/act1.mp3",
  "绿树村边合。村边成排的大树长在土里，树冠挨着树冠，给房屋撑起一片绿荫。": "./poems/guogurenzhuang/voice/act2.mp3",
  "青山郭外斜。视线越过村边的树，远处青山斜斜地伸向天边。": "./poems/guogurenzhuang/voice/act3.mp3",
  "开轩面场圃。屋里的木窗推开，窗外正对着打谷的空场，空场旁边排着一畦畦菜。": "./poems/guogurenzhuang/voice/act4.mp3",
  "把酒话桑麻。两个老朋友坐在矮桌前，举着陶杯，说起种田、种桑和种麻的家常事。": "./poems/guogurenzhuang/voice/act5.mp3",
  "待到重阳日，还来就菊花。辞别时他们约定，等到秋天的重阳节，再回来一起赏菊。": "./poems/guogurenzhuang/voice/act6.mp3",
  "顺着村路走到农舍门前。备好鸡黍的老朋友已经站在门口等着，迎的是多年相识的人。": "./poems/guogurenzhuang/voice/tour1.mp3",
  "看看屋旁一棵棵树。树干各自扎到土里，茂密的树冠在上面连成一片。": "./poems/guogurenzhuang/voice/tour2.mp3",
  "从村里的近树向远处看，青山一层比一层淡，斜斜落到村子的外边。": "./poems/guogurenzhuang/voice/tour3.mp3",
  "轩就是窗。木窗扇转开，先露出离屋近的打谷场，再看见后头一行行菜畦。": "./poems/guogurenzhuang/voice/tour4.mp3",
  "桌上只有陶酒壶、杯和农家饭。朋友一边喝酒，一边谈的是平常上手做的农活。": "./poems/guogurenzhuang/voice/tour5.mp3",
  "这会儿还是相聚的日子，诗人约的是以后。秋菊的画面是他们想象中重阳再来时的情景。": "./poems/guogurenzhuang/voice/tour6.mp3"
};
  const INFO={"id":"guogurenzhuang","title":"过故人庄","author":"孟浩然","seal":"孟","grade":"六年级上","gradeNum":6,"lines":["故人具鸡黍","邀我至田家","绿树村边合","青山郭外斜","开轩面场圃","把酒话桑麻","待到重阳日","还来就菊花"]};
  const ART={"goutside":[{"asset":"goutside_distance","depth":0,"xywh":[0.0,0.0,1.0,0.547917],"wind":false},{"asset":"goutside_terrain","depth":1,"xywh":[0.0,0.0,1.0,0.9875],"wind":false},{"asset":"goutside_near","depth":2,"xywh":[0.0,0.708333,1.0,0.291667],"wind":false}],"gridge":[{"asset":"gridge_distance","depth":0,"xywh":[0.0,0.0,1.0,0.5375],"wind":false},{"asset":"gridge_terrain","depth":1,"xywh":[0.0,0.326042,1.0,0.6375],"wind":false},{"asset":"gridge_near","depth":2,"xywh":[0.0,0.629167,1.0,0.370833],"wind":false}],"groom":[{"asset":"groom_outside","depth":0,"xywh":[0.164245,0.1704424,0.66051,0.49938000000000005]},{"asset":"groom_frame","depth":2,"xywh":[0.0,0.0,1.0,1.0],"wind":false}],"gmeal":[{"asset":"gmeal_distance","depth":0,"xywh":[0.41875,0.0,0.58125,0.567708],"wind":false},{"asset":"gmeal_terrain","depth":1,"xywh":[0.0,0.0,1.0,0.863542],"wind":false},{"asset":"gmeal_near","depth":2,"xywh":[0.0,0.275,1.0,0.725],"wind":false}],"gfall":[{"asset":"gfall_distance","depth":0,"xywh":[0.0,0.0,1.0,0.547917],"wind":false},{"asset":"gfall_terrain","depth":1,"xywh":[0.0,0.10625,1.0,0.89375],"wind":false},{"asset":"gfall_near","depth":2,"xywh":[0.0,0.729167,1.0,0.270833],"wind":false}],"gchrys":[{"asset":"gchrys_distance","depth":0,"xywh":[0.0,0.0,1.0,0.567708],"wind":false},{"asset":"gchrys_terrain","depth":1,"xywh":[0.0,0.0,1.0,0.854167],"wind":false},{"asset":"gchrys_near","depth":2,"xywh":[0.0,0.547917,1.0,0.452083],"wind":false}],"gmealrest":[{"asset":"gmealrest_distance","depth":0,"xywh":[0.41875,0.0,0.58125,0.567708],"wind":false},{"asset":"gmealrest_terrain","depth":1,"xywh":[0.0,0.0,1.0,0.863542],"wind":false},{"asset":"gmealrest_near","depth":2,"xywh":[0.0,0.275,1.0,0.725],"wind":false}]};
  const KEY_RES={"goutside_distance":1440,"goutside_terrain":1440,"goutside_near":1440,"gridge_distance":1440,"gridge_terrain":1440,"gridge_near":1440,"groom_frame":1440,"groom_outside":952,"gmeal_distance":837,"gmeal_terrain":1440,"gmeal_near":1440,"gfall_distance":1440,"gfall_terrain":1440,"gfall_near":1440,"gchrys_distance":1440,"gchrys_terrain":1440,"gchrys_near":1440,"gmealrest_distance":837,"gmealrest_terrain":1440,"gmealrest_near":1440,"g_shutter_left":508,"g_shutter_right":507};
  const SPRITES={"g_shutter_left":[508,1020,0.5,0.994],"g_shutter_right":[507,1020,0.5,0.994]};
  const APERTURES={"groom":[0.226,0.219,0.763,0.625]};
  const GROUND=["#8c7850","#5c5335"];
  const SHOTS=["goutside","goutside","gridge","groom","gmealrest","gfall"];
  const HOTSPOTS=[[0.52,0.73],[0.2,0.44],[0.67,0.31],[0.5,0.45],[0.46,0.68],[0.59,0.7]];
  const SHOT_WINDOWS=[{"act":4,"from":1.08,"until":4.28,"key":"gmeal"},{"act":5,"from":3.72,"until":30,"key":"gchrys"}];
  const VIEWS=[
    {pitch:.11,target:[0.300,0.870,-.10],dist:[6.22,5.76],noFit:true},
    {pitch:.11,target:[0.210,0.960,-.10],dist:[5.89,5.43],noFit:true},
    {pitch:.11,target:[0.340,1.000,-.10],dist:[5.56,5.10],noFit:true},
    {pitch:.11,target:[0.150,1.120,-.10],dist:[5.20,4.77],noFit:true},
    {pitch:.11,target:[0.270,0.980,-.10],dist:[4.88,4.45],noFit:true},
    {pitch:.11,target:[0.300,0.880,-.10],dist:[4.55,4.14],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0]};
  const SCENES=[
    {name:"故人具鸡黍，邀我至田家",line:0,dur:7.10,say:"故人具鸡黍，邀我至田家。老朋友准备了鸡肉和黄米饭，在农舍门前迎孟浩然进屋。",pose:VIEWS[0]},
    {name:"绿树村边合",line:2,dur:7.10,say:"绿树村边合。村边成排的大树长在土里，树冠挨着树冠，给房屋撑起一片绿荫。",pose:VIEWS[1]},
    {name:"青山郭外斜",line:3,dur:7.10,say:"青山郭外斜。视线越过村边的树，远处青山斜斜地伸向天边。",pose:VIEWS[2]},
    {name:"开轩面场圃",line:4,dur:7.10,say:"开轩面场圃。屋里的木窗推开，窗外正对着打谷的空场，空场旁边排着一畦畦菜。",pose:VIEWS[3]},
    {name:"把酒话桑麻",line:5,dur:7.10,say:"把酒话桑麻。两个老朋友坐在矮桌前，举着陶杯，说起种田、种桑和种麻的家常事。",pose:VIEWS[4]},
    {name:"待到重阳日，还来就菊花",line:6,dur:7.10,say:"待到重阳日，还来就菊花。辞别时他们约定，等到秋天的重阳节，再回来一起赏菊。",pose:VIEWS[5]},
  ];
  const STOPS=[
    ["act1","到农舍门前","顺着村路走到农舍门前。备好鸡黍的老朋友已经站在门口等着，迎的是多年相识的人。"],
    ["act2","绿树围着村子","看看屋旁一棵棵树。树干各自扎到土里，茂密的树冠在上面连成一片。"],
    ["act3","斜伸向远方的青山","从村里的近树向远处看，青山一层比一层淡，斜斜落到村子的外边。"],
    ["act4","轩窗打开见场圃","轩就是窗。木窗扇转开，先露出离屋近的打谷场，再看见后头一行行菜畦。"],
    ["act5","矮桌边话桑麻","桌上只有陶酒壶、杯和农家饭。朋友一边喝酒，一边谈的是平常上手做的农活。"],
    ["act6","约好重阳赏菊","这会儿还是相聚的日子，诗人约的是以后。秋菊的画面是他们想象中重阳再来时的情景。"],
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,
      cam:{tgt:[pose.target[0]-.11,pose.target[1],pose.target[2]],dist:pose.dist,pitch:pose.pitch}};
  });

  function makeMotion({T,scene,sheet,place,ease}){
    const [x,y,r,b]=APERTURES.groom;
    const center=(x+r)/2,vertical=(y+b)/2;
    const span=WIDTH*(r-x)/2;
    const sill=HEIGHT*(b-y);
    const shutterFrame=scene.groom.nodes.groom_frame;
    shutterFrame.position.z=.028;
    const shutters=['left','right'].map((side,i)=>{
      const pivot=new T.Group();
      pivot.name='casement-'+side;
      place(pivot,i?r:x,vertical,.018);
      const face=sheet('g_shutter_'+side,span+.009,sill+.012);
      face.position.x=(i?-1:1)*(span/2-.0005);
      pivot.add(face);
      scene.groom.groups[2].add(pivot);
      return pivot;
    });

    return (act,t,shot)=>{
      if(shot!=='groom')return;
      const open=ease(t,.51,2.66);
      shutters[0].rotation.y=1.43*open;
      shutters[1].rotation.y=-1.43*open;
      // Keep the two hinged boards on their jambs through the whole turn.
      shutterFrame.userData.open=open;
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





