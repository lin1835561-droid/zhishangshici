/* 纸上山河 · 六年级上 · 回乡偶书 */
(function(){
  const ASSETS={
  "base": "./poems/huixiangoushu/assets/base.webp",
  "mid": "./poems/huixiangoushu/assets/mid.webp",
  "young_village": "./poems/huixiangoushu/assets/young_village.webp",
  "young_traveler": "./poems/huixiangoushu/assets/young_traveler.webp",
  "elder_walk": "./poems/huixiangoushu/assets/elder_walk.webp",
  "elder_temples": "./poems/huixiangoushu/assets/elder_temples.webp",
  "children_wait": "./poems/huixiangoushu/assets/children_wait.webp",
  "children_ask": "./poems/huixiangoushu/assets/children_ask.webp"
};
  const VOICES={
  "回乡偶书。贺知章。": "./poems/huixiangoushu/voice/title.mp3",
  "少小离家老大回": "./poems/huixiangoushu/voice/line1.mp3",
  "乡音无改鬓毛衰": "./poems/huixiangoushu/voice/line2.mp3",
  "儿童相见不相识": "./poems/huixiangoushu/voice/line3.mp3",
  "笑问客从何处来": "./poems/huixiangoushu/voice/line4.mp3",
  "少小离家老大回。从小离开家乡的人，等到白发苍苍，才拄着杖走回村口。": "./poems/huixiangoushu/voice/act1.mp3",
  "乡音无改鬓毛衰。老人说话还是家乡的口音，两鬓的头发却已经稀疏花白。": "./poems/huixiangoushu/voice/act2.mp3",
  "儿童相见不相识。几个小孩子跑过来又停住，他们见到了老人，却都不认得他。": "./poems/huixiangoushu/voice/act3.mp3",
  "笑问客从何处来。孩子笑着问他，客人，您从哪里来呀？老人回到了家乡，却被当成了客人。": "./poems/huixiangoushu/voice/act4.mp3",
  "眼前的村口熟悉，他朝村里慢慢走来，已经是位老人了。": "./poems/huixiangoushu/voice/tour1.mp3",
  "老人摸摸鬓边。岁月改变了他的模样，家乡话还跟当年一样。": "./poems/huixiangoushu/voice/tour2.mp3",
  "孩子和老人面对面，还是要歪头打量。孩子们出生时，老人早已离开家乡。": "./poems/huixiangoushu/voice/tour3.mp3",
  "孩子好奇地问，老人有些感慨。家乡还是那个村子，这里的孩子却已经不认识他。": "./poems/huixiangoushu/voice/tour4.mp3"
};
  const INFO={
  "id": "huixiangoushu",
  "title": "回乡偶书",
  "author": "贺知章",
  "seal": "贺",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "少小离家老大回",
    "乡音无改鬓毛衰",
    "儿童相见不相识",
    "笑问客从何处来"
  ]
};
  const CUES=[
  "少小离家老大回",
  "乡音无改鬓毛衰",
  "儿童相见不相识",
  "笑问客从何处来"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "少小离家老大回。从小离开家乡的人，等到白发苍苍，才拄着杖走回村口。",
  "乡音无改鬓毛衰。老人说话还是家乡的口音，两鬓的头发却已经稀疏花白。",
  "儿童相见不相识。几个小孩子跑过来又停住，他们见到了老人，却都不认得他。",
  "笑问客从何处来。孩子笑着问他，客人，您从哪里来呀？老人回到了家乡，却被当成了客人。"
];
  const STOPS=[
  [
    "act1",
    "白发老人回村",
    "眼前的村口熟悉，他朝村里慢慢走来，已经是位老人了。"
  ],
  [
    "act2",
    "乡音未改，两鬓已白",
    "老人摸摸鬓边。岁月改变了他的模样，家乡话还跟当年一样。"
  ],
  [
    "act3",
    "村童停步打量",
    "孩子和老人面对面，还是要歪头打量。孩子们出生时，老人早已离开家乡。"
  ],
  [
    "act4",
    "善意问客从哪里来",
    "孩子好奇地问，老人有些感慨。家乡还是那个村子，这里的孩子却已经不认识他。"
  ]
];
  const GROUND=[
  "#837451",
  "#a79d76",
  "#574e3d"
];
  const POINTS=[[-.43,.53,.04],[-.14,.91,.04],[.41,.80,.04],[.19,.69,.04]];
  const VIEWS=[
    {pitch:0.154,yaw:0.023,target:[0.030,0.714,-.08],dist:[6.78,5.84],noFit:true},
    {pitch:0.112,yaw:0.069,target:[-0.250,0.850,-.08],dist:[6.43,5.49],noFit:true},
    {pitch:0.189,yaw:-0.027,target:[0.036,0.715,-.08],dist:[6.07,5.13],noFit:true},
    {pitch:0.138,yaw:0.043,target:[0.065,0.745,-.08],dist:[5.70,4.76],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffd29f,keyI:1.03,keyPos:[2.9,2.55,-.65],hemiSky:0xebd6c8,hemiGnd:0x896747,hemiI:.95,fill:0xe6bd90,fillI:.34,rim:0xffe3be,rimI:.59}};
  const SCENES=VIEWS.map((pose,i)=>({name:CUES[i],line:LINE_INDEX[i],
    dur:6.55,say:SAYS[i],pose}));
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.34,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=3.06,H=W*2/3,REF=-.55;
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:'+META.id;book.add(root);
    const maps=new Map();
    function ease(t,a,b){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u);}
    function paper(key,w,h,res,soft=false){
      if(!maps.has(key))maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:maps.get(key),alphaTest:soft?.035:.43,transparent:soft,depthWrite:!soft,
        side:T.DoubleSide,toneMapped:false}));
      m.name=key;return m;
    }
    function painted(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    const layers=[
      {key:'base',z:-.78,delay:.013},{key:'mid',z:-.61,delay:.06},{key:'stage',z:-.38,delay:.093}
    ].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='stage'?new T.Group():paper(def.key,W,H,1536);
      if(def.key==='stage')mesh.material=new T.MeshBasicMaterial();
      else mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const stage=layers[2].mesh;
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    const spotsMap={};
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...POINTS[act]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let actIndex=-1,started=0,seen=null;
    function setScene(index,options={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=actIndex<0||options.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(actIndex===i&&!options.force&&!options.fresh&&now-started<700)return i;
      actIndex=i;started=now;seen=null;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      const pose=SCENES[i].pose;
      fitCamera(pose);
      if(pose.yaw){
        const shift=pose.yaw*pose.dist[1];
        const target=baseTarget.clone();
        const position=camera.position.clone();
        position.x+=shift;
        applyPose(position,target);
      }
      if(!first&&!options.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1060,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    const animate=makeActors({T,stage,paper,painted,ease,lerp,E});
    function update(now){
      layout();
      const act=Math.max(0,actIndex),ready=layers[2].p>.68;
      if(ready&&seen===null)seen=now;
      const t=STILL?3.9:Math.max(0,(now-(seen??started))/1000);
      stage.visible=ready;
      animate(act,t);
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>actIndex,spots,spotsMap,update,
      dispose(){
        const tex=new Set(),mat=new Set(),geo=new Set();
        root.traverse(o=>{
          if(o.geometry)geo.add(o.geometry);
          if(o.material){
            mat.add(o.material);
            if(o.material.map&&o.material.map!==dotTex)tex.add(o.material.map);
          }
        });
        geo.forEach(g=>g.dispose());mat.forEach(m=>m.dispose());tex.forEach(m=>m.dispose());book.remove(root);
      }
    };
  }
  function makeActors({T,stage,paper,painted,ease,lerp,E}){
    const memory=paper('young_village',W,H,1536,true);
    memory.position.set(0,H/2,-.029);
    stage.add(memory);
    const shade=painted(128,128,ctx=>{
      const fade=ctx.createRadialGradient(64,64,0,64,64,62);
      fade.addColorStop(0,'rgba(83,52,33,.49)');
      fade.addColorStop(1,'rgba(83,52,33,0)');
      ctx.fillStyle=fade;
      ctx.fillRect(0,0,128,128);
    });
    function person(name,keys,height,z){
      const node=new T.Group();
      node.name='huixiangoushu:'+name;
      stage.add(node);
      const extent=height/.74;
      const poses=keys.map(key=>{
        const mesh=paper(key,extent,extent,896,keys.length===1);
        mesh.position.y=.40*extent;
        node.add(mesh);
        return mesh;
      });
      const shadow=new T.Mesh(new T.PlaneGeometry(height*.62,.060),new T.MeshBasicMaterial({
        map:shade,transparent:true,depthWrite:false,toneMapped:false}));
      shadow.position.set(0,.009,-.011);
      node.add(shadow);
      return {node,z,mesh:poses[0],shadow,pose:keys.length>1?E.wholePaperPose(...poses):null};
    }
    function place(actor,x,y,visible=true){
      actor.node.visible=visible;
      actor.node.position.set(x,y,actor.z);
    }
    const youth=person('youth',['young_traveler'],.47,.074);
    const elder=person('elder',['elder_walk','elder_temples'],.70,.100);
    const children=person('children',['children_wait','children_ask'],.48,.127);
    return (act,t)=>{
      const flash=act===0?1-ease(t,1.35,2.55):0;
      const returning=act===0?ease(t,2.55,5.73):1;
      const meeting=act===2?ease(t,.32,2.53):1;
      memory.visible=flash>.015;
      memory.material.opacity=flash;
      const leaving=ease(t,.09,2.55);
      place(youth,lerp(.32,-.43,leaving),.284,flash>.015);
      youth.mesh.material.opacity=flash;
      youth.shadow.material.opacity=flash;
      youth.node.rotation.z=.018*Math.sin(t*10);
      place(elder,act===0?lerp(-.87,-.29,returning):-.29,.284,act!==0||flash<.32);
      elder.node.rotation.z=act===0?.017*Math.sin(t*7)*(1-returning):0;
      elder.pose(act===1?ease(t,.56,1.43)*(1-ease(t,4.83,5.46)):0);
      place(children,lerp(.97,.43,meeting),.267,act>=2);
      children.node.rotation.z=act===2?.031*Math.sin(t*9)*(1-meeting):0;
      children.pose(act===3?ease(t,.48,1.36):0);
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      GROUND.forEach((key,i)=>g.addColorStop(i/(GROUND.length-1),key));
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<1850;i++){
        ctx.fillStyle=i%3?'rgba(244,232,189,.13)':'rgba(36,80,65,.13)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,20),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__(META.id,{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

