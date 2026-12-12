/* 纸上山河 · 五年级下 · 四时田园杂兴（其三十一） */
(function(){
  const ASSETS={
  "mulberry_plot": "./poems/tianyuansishi_31/assets/mulberry_plot.webp",
  "house_night": "./poems/tianyuansishi_31/assets/house_night.webp",
  "base": "./poems/tianyuansishi_31/assets/base.webp",
  "mid": "./poems/tianyuansishi_31/assets/mid.webp",
  "weeder": "./poems/tianyuansishi_31/assets/weeder.webp",
  "spinner": "./poems/tianyuansishi_31/assets/spinner.webp",
  "child": "./poems/tianyuansishi_31/assets/child.webp"
};
  const VOICES={
  "四时田园杂兴（其三十一）。范成大。": "./poems/tianyuansishi_31/voice/title.mp3",
  "昼出耘田夜绩麻": "./poems/tianyuansishi_31/voice/line1.mp3",
  "村庄儿女各当家": "./poems/tianyuansishi_31/voice/line2.mp3",
  "童孙未解供耕织": "./poems/tianyuansishi_31/voice/line3.mp3",
  "也傍桑阴学种瓜": "./poems/tianyuansishi_31/voice/line4.mp3",
  "昼出耘田。白天，大人弯下腰，把稻苗旁的杂草一把一把拔掉。": "./poems/tianyuansishi_31/voice/act1.mp3",
  "夜绩麻。夜里回到同一个村子，灯下又用双手把麻搓成线。": "./poems/tianyuansishi_31/voice/act2.mp3",
  "村庄儿女各当家。村里的男男女女都能独当一面，各有自己的农活。": "./poems/tianyuansishi_31/voice/act3.mp3",
  "童孙未解供耕织。供，在这里就是从事。孩子们年纪小，还不会下田耕种，也不会织布。": "./poems/tianyuansishi_31/voice/act4.mp3",
  "也傍桑阴学种瓜。孩子们也学大人，在桑树荫下挖开泥土，把小瓜苗种下去。": "./poems/tianyuansishi_31/voice/act5.mp3",
  "看大人握住稻苗旁的杂草，连根拔起来。拔掉杂草，禾苗才有更多地方长。": "./poems/tianyuansishi_31/voice/tour1.mp3",
  "一缕缕麻纤维搓成线。白天忙田里，天黑了还有活要做。": "./poems/tianyuansishi_31/voice/tour2.mp3",
  "白天在田里除草，夜里进屋搓麻。村里的人各有一门农活，人人都能独当一面。": "./poems/tianyuansishi_31/voice/tour3.mp3",
  "供，在这里就是从事。耕是耕种，织是织布，孩子们还没学会大人的活。": "./poems/tianyuansishi_31/voice/tour4.mp3",
  "看小手把苗放下，再拍一拍松土。孩子也想帮忙，可他们还在学呢。": "./poems/tianyuansishi_31/voice/tour5.mp3"
};
  const INFO={
  "id": "tianyuansishi_31",
  "title": "四时田园杂兴（其三十一）",
  "author": "范成大",
  "seal": "范",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "昼出耘田夜绩麻",
    "村庄儿女各当家",
    "童孙未解供耕织",
    "也傍桑阴学种瓜"
  ]
};
  const CUES=[
  "昼出耘田",
  "夜绩麻",
  "村庄儿女各当家",
  "童孙未解供耕织",
  "也傍桑阴学种瓜"
];
  const LINE_INDEX=[
  0,
  0,
  1,
  2,
  3
];
  const SAYS=[
  "昼出耘田。白天，大人弯下腰，把稻苗旁的杂草一把一把拔掉。",
  "夜绩麻。夜里回到同一个村子，灯下又用双手把麻搓成线。",
  "村庄儿女各当家。村里的男男女女都能独当一面，各有自己的农活。",
  "童孙未解供耕织。供，在这里就是从事。孩子们年纪小，还不会下田耕种，也不会织布。",
  "也傍桑阴学种瓜。孩子们也学大人，在桑树荫下挖开泥土，把小瓜苗种下去。"
];
  const STOPS=[
  [
    "act1",
    "白天拔草",
    "看大人握住稻苗旁的杂草，连根拔起来。拔掉杂草，禾苗才有更多地方长。"
  ],
  [
    "act2",
    "灯下搓麻",
    "一缕缕麻纤维搓成线。白天忙田里，天黑了还有活要做。"
  ],
  [
    "act3",
    "各有各的活",
    "白天在田里除草，夜里进屋搓麻。村里的人各有一门农活，人人都能独当一面。"
  ],
  [
    "act4",
    "还不会耕田织布",
    "供，在这里就是从事。耕是耕种，织是织布，孩子们还没学会大人的活。"
  ],
  [
    "act5",
    "桑荫下学种瓜",
    "看小手把苗放下，再拍一拍松土。孩子也想帮忙，可他们还在学呢。"
  ]
];
  const GROUND=[
  "#6e8c45",
  "#a2a662",
  "#57452b"
];
  const PIECES={
  "weeder": [
    11,
    45,
    500,
    499,
    256,
    485
  ],
  "spinner": [
    30,
    14,
    715,
    503,
    372,
    488
  ],
  "child": [
    1042,
    36,
    1502,
    490,
    1272,
    476
  ]
};
  const POINTS=[
  [
    -0.574,
    0.697,
    0.32
  ],
  [
    0.215,
    0.741,
    0.32
  ],
  [
    -0.116,
    0.725,
    0.32
  ],
  [
    0.375,
    0.48,
    0.32
  ],
  [0.36,0.53,0.32]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.176,yaw:0.015,target:[0.290,0.755,-.08],dist:[6.98,6.04],noFit:true},
    {pitch:0.135,yaw:0.059,target:[0.499,0.773,-.08],dist:[6.66,5.72],noFit:true},
    {pitch:0.109,yaw:-0.025,target:[0.316,0.767,-.08],dist:[6.31,5.37],noFit:true},
    {pitch:0.216,yaw:0.068,target:[0.587,0.665,-.08],dist:[5.91,4.97],noFit:true},
    {pitch:0.144,yaw:0.022,target:[0.430,0.630,-.08],dist:[5.14,4.20],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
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
      {key:'base',z:-.78,delay:.013},{key:MID,z:-.61,delay:.06},{key:'stage',z:-.38,delay:.093}
    ].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='stage'?new T.Group():paper(def.key,W,H,1536);
      if(def.key==='stage')mesh.material=new T.MeshBasicMaterial();
      else mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const stage=layers[2].mesh;
    const dayScene=layers[0].mesh;
    const nightScene=paper('house_night',W,H,1536);
    const melonScene=paper('mulberry_plot',W,H,1536);
    for(const scene of [nightScene,melonScene]){
      scene.position.y=H/2;
      scene.visible=false;
      layers[0].holder.add(scene);
    }
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    function waves(parent,color){
      const tex=painted(256,64,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,64);
        g.addColorStop(0,'transparent');g.addColorStop(.48,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,256,64);
        ctx.globalCompositeOperation='destination-in';
        const h=ctx.createLinearGradient(0,0,256,0);
        h.addColorStop(0,'transparent');h.addColorStop(.23,'black');
        h.addColorStop(.73,'black');h.addColorStop(1,'transparent');
        ctx.fillStyle=h;ctx.fillRect(0,0,256,64);
      });
      const marks=Array.from({length:8},(_,index)=>{
        const g=new T.BufferGeometry(),n=36;
        const pos=new T.BufferAttribute(new Float32Array((n+1)*6),3);
        const uv=[],idx=[];
        for(let i=0;i<=n;i++){
          uv.push(i/n,0,i/n,1);
          if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
        }
        g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
        const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,transparent:true,
          opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
        m.name='water-ripple';m.frustumCulled=false;parent.add(m);
        return {m,n,pos,index};
      });
      return (t,opacity,x=0)=>{
        for(const {m,n,pos,index} of marks){
          m.visible=opacity>.001;
          if(!m.visible)continue;
          m.material.opacity=opacity*(.56+.29*Math.sin(t*2.1-index*.9));
          for(let i=0;i<=n;i++){
            const u=i/n,edge=Math.sin(Math.PI*u);
            const cx=x+(u-.5)*(1.60+index*.12)+.22*Math.sin(t*.72-index*.44);
            const cy=.88-index*.062+.016*edge*Math.sin(t*2.6+u*12-index);
            const width=(.011+index*.0014)*edge;
            const z=-.046+index*.009+edge*.025;
            pos.setXYZ(i*2,cx,cy-width,z);pos.setXYZ(i*2+1,cx,cy+width,z);
          }
          pos.needsUpdate=true;
        }
      };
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
    const animate=makeActors({T,stage,layers,paper,painted,ease,lerp,dayScene,nightScene,melonScene});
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp,dayScene,nightScene,melonScene}){
    const pos=(x,y)=>[W*(x/1536-.5),H*(1-y/1024)];
    const group=(x=768,y=512,z=.10,parent=stage)=>{
      const o=new T.Group();
      o.position.set(...pos(x,y),z);
      parent.add(o);
      return o;
    };
    function place(o,x,y,z=o.position.z){o.position.set(...pos(x,y),z);}
    function joint(root,key,units,ax,ay,z=0) {
      const [l,t,r,b,px,py]=PIECES[key];
      const pivot=new T.Group();
      pivot.position.set((px-ax)*units,(ay-py)*units,z);
      const image=paper(key,(r-l)*units,(b-t)*units,700);
      image.position.set(((l+r)/2-px)*units,(py-(t+b)/2)*units,0);
      pivot.add(image);
      root.add(pivot);
      return pivot;
    }
    function decoration(w,h,draw,parent=stage,order=1){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:painted(192,192,draw),transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
      m.renderOrder=order;
      parent.add(m);
      return m;
    }
    function softOval(w,h,color,parent=stage,order=1){
      return decoration(w,h,ctx=>{
        const gradient=ctx.createRadialGradient(96,96,0,96,96,92);
        gradient.addColorStop(0,color);
        gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,192,192);
      },parent,order);
    }
    function model(key,width,x,y,z=.12){
      const bounds=PIECES[key];
      const unit=width/(bounds[2]-bounds[0]);
      const anchor=bounds.slice(4);
      const node=group(x,y,z);
      const part=PIECES[key+'_joint'];
      const hinge=part?joint(node,key+'_joint',unit,...anchor,-.012):null;
      joint(node,key,unit,...anchor,.006);
      return {node,hinge};
    }
    function propAt(obj,x,y,on=true,angle=0,zoom=1){
      obj.node.visible=on;
      if(!on)return;
      place(obj.node,x,y);
      obj.node.rotation.z=angle;
      obj.node.scale.setScalar(zoom);
    }
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    const weeder=model('weeder',.64,485,762,.196);
    const spinner=model('spinner',.69,881,754,.198);
    const child=model('child',.69,986,861,.227);
    const spinnerContact=softOval(.72,.13,'rgba(99,59,27,.49)',stage,2);
    const childContact=softOval(.58,.105,'rgba(46,66,26,.42)',stage,2);
    place(spinnerContact,804,860,.180);
    place(childContact,843,873,.198);
    const lamp=sceneLight(880,599,1.61,1.35,'rgba(255,168,70,.83)');
    const grassLeaf=painted(96,192,ctx=>{
      const green=ctx.createLinearGradient(5,0,91,160);
      green.addColorStop(0,'#adbf64');green.addColorStop(1,'#566835');
      ctx.fillStyle=green;
      ctx.beginPath();ctx.moveTo(18,182);
      ctx.bezierCurveTo(18,111,59,71,84,10);
      ctx.bezierCurveTo(83,83,54,138,18,182);
      ctx.fill();
    });
    const lifted=Array.from({length:6},()=>{
      const tip=new T.Mesh(new T.PlaneGeometry(.024,.067),new T.MeshBasicMaterial({
        map:grassLeaf,transparent:true,depthWrite:false,side:T.DoubleSide}));
      stage.add(tip);
      return tip;
    });
    return (act,t)=>{
      const day=act===0||(act===2&&t<3.0);
      const night=act===1||(act===2&&!day);
      const shade=act>=3;
      const swing=Math.sin(t*4.1),lower=ease(t,.38,2.46);
      dayScene.visible=layers[1].mesh.visible=day;
      nightScene.visible=night;
      melonScene.visible=shade;
      spinnerContact.visible=night;
      childContact.visible=shade;
      propAt(weeder,480,770,day,-.04+swing*.07);
      propAt(spinner,804,860,night,.020*Math.sin(t*3.27));
      lamp.position.set(...pos(1163,649),lamp.position.z);
      lamp.material.opacity=night?.33:0;
      propAt(child,844-12*lower,874,shade,act===4?.035*lower+.018*Math.sin(t*5.3):.010*Math.sin(t*2.6));
      lifted.forEach((leaf,i)=>{
        const u=(t*.66+.06*i)%1;
        leaf.visible=act===0&&u<.82&&t>.45;
        if(leaf.visible){
          place(leaf,552+(i-2)*18+47*u,725-55*Math.sin(Math.PI*u),.25);
          leaf.rotation.z=i*.91+5*u;
          leaf.material.opacity=.80*(1-u);
        }
      });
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

