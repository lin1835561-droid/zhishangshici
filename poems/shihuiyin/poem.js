/* 纸上山河 · 六年级下 · 石灰吟 */
(function(){
  const ASSETS={
  "scaffold": "./poems/shihuiyin/assets/scaffold.webp",
  "base": "./poems/shihuiyin/assets/base.webp",
  "mid": "./poems/shihuiyin/assets/mid.webp",
  "mason": "./poems/shihuiyin/assets/mason.webp",
  "rock": "./poems/shihuiyin/assets/rock.webp",
  "chips": "./poems/shihuiyin/assets/chips.webp",
  "brush": "./poems/shihuiyin/assets/brush.webp",
  "bucket": "./poems/shihuiyin/assets/bucket.webp",
  "kiln_bed": "./poems/shihuiyin/assets/rebuild/kiln_bed.webp"
};
  const VOICES={
  "石灰吟。于谦。": "./poems/shihuiyin/voice/title.mp3",
  "千锤万凿出深山": "./poems/shihuiyin/voice/line1.mp3",
  "烈火焚烧若等闲": "./poems/shihuiyin/voice/line2.mp3",
  "粉骨碎身浑不怕": "./poems/shihuiyin/voice/line3.mp3",
  "要留清白在人间": "./poems/shihuiyin/voice/line4.mp3",
  "千锤万凿出深山。石匠在山里一锤锤凿，石屑落下，一块石灰石从山岩中被采出。": "./poems/shihuiyin/voice/act1.mp3",
  "烈火焚烧若等闲。石灰石被送进窑里，烈火包住了它。": "./poems/shihuiyin/voice/act2.mp3",
  "粉骨碎身浑不怕。坚硬的石头经煅烧、遇水变化，碎成细粉。": "./poems/shihuiyin/voice/act3.mp3",
  "要留清白在人间。石灰经过锤打和烈火，仍留下洁白。于谦借石灰说自己的志向，哪怕受尽磨难，也要做一个清白正直的人。": "./poems/shihuiyin/voice/act4.mp3",
  "深山凿石。石匠在山里一锤锤凿，石屑落下，一块石灰石从山岩中被采出。": "./poems/shihuiyin/voice/tour1.mp3",
  "石灰石被送进窑里，烈火包住了它。诗人把石头写成面对烈火也从容的样子。": "./poems/shihuiyin/voice/tour2.mp3",
  "坚硬的石头经煅烧、遇水变化，碎成细粉。诗里的石灰把这番折磨视作平常。": "./poems/shihuiyin/voice/tour3.mp3",
  "刷在墙上的石灰是洁白的。于谦借这种洁白说自己的心愿，即使付出很大的代价，也要守住清白和正直。": "./poems/shihuiyin/voice/tour4.mp3"
};
  const INFO={
  "id": "shihuiyin",
  "title": "石灰吟",
  "author": "于谦",
  "seal": "于",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "千锤万凿出深山",
    "烈火焚烧若等闲",
    "粉骨碎身浑不怕",
    "要留清白在人间"
  ]
};
  const CUES=[
  "千锤万凿出深山",
  "烈火焚烧若等闲",
  "粉骨碎身浑不怕",
  "要留清白在人间"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "千锤万凿出深山。石匠在山里一锤锤凿，石屑落下，一块石灰石从山岩中被采出。",
  "烈火焚烧若等闲。石灰石被送进窑里，烈火包住了它。",
  "粉骨碎身浑不怕。坚硬的石头经煅烧、遇水变化，碎成细粉。",
  "要留清白在人间。石灰经过锤打和烈火，仍留下洁白。于谦借石灰说自己的志向，哪怕受尽磨难，也要做一个清白正直的人。"
];
  const STOPS=[
  [
    "act1",
    "深山凿石",
    "深山凿石。石匠在山里一锤锤凿，石屑落下，一块石灰石从山岩中被采出。"
  ],
  [
    "act2",
    "烈火炼石",
    "石灰石被送进窑里，烈火包住了它。诗人把石头写成面对烈火也从容的样子。"
  ],
  [
    "act3",
    "石块碎成粉",
    "坚硬的石头经煅烧、遇水变化，碎成细粉。诗里的石灰把这番折磨视作平常。"
  ],
  [
    "act4",
    "白灰留清白",
    "刷在墙上的石灰是洁白的。于谦借这种洁白说自己的心愿，即使付出很大的代价，也要守住清白和正直。"
  ]
];
  const GROUND=[
  "#6b675b",
  "#a18d75",
  "#544a41"
];
  const PIECES={
  "mason": [
    21,
    32,
    488,
    500,
    254,
    486
  ],
  "rock": [
    566,
    94,
    963,
    445,
    764,
    434
  ],
  "flame": [
    1078,
    26,
    1477,
    490,
    1278,
    263
  ],
  "chips": [
    49,
    656,
    450,
    888,
    250,
    774
  ],
  "brush": [
    512,
    519,
    1024,
    1003,
    768,
    988
  ],
  "bucket": [
    1114,
    544,
    1449,
    991,
    1282,
    978
  ]
};
  const POINTS=[
  [
    -0.299,
    0.61,
    0.32
  ],
  [
    0.209,
    0.705,
    0.32
  ],
  [
    0.169,
    0.584,
    0.32
  ],
  [
    0.402,
    0.713,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.220,yaw:-0.120,target:[0.190,0.750,-.08],dist:[7.44,6.37],noFit:true},
    {pitch:0.140,yaw:0.060,target:[0.560,0.740,-.08],dist:[6.84,5.93],noFit:true},
    {pitch:0.215,yaw:0.000,target:[0.350,0.660,-.08],dist:[6.29,5.43],noFit:true},
    {pitch:0.110,yaw:0.120,target:[0.900,0.780,-.08],dist:[5.61,4.85],noFit:true},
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
    const animate=makeActors({T,root,stage,layers,paper,painted,waves,ease,clamp,lerp,E});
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp}){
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
    function surface(canvasKey,holder){
      const panel=paper(canvasKey,W,H,1536);
      panel.position.set(0,H/2,.021);
      holder.add(panel);
      return panel;
    }
    function fleet(key,n,w,z=.22){
      return Array.from({length:n},(_,i)=>model(key,w*(1+i%3*.11),768,680,z+i*.0007));
    }
    function shimmer(parts,t,visible,origin,span,tilt=0,pace=.24){
      parts.forEach((m,i)=>{
        const u=(t*pace+i*.173)%1;
        const w=Math.sin(u*Math.PI);
        propAt(m,origin[0]+span[0]*u+i%4*41,origin[1]+span[1]*u+(i*23)%95-29*w,visible,
          tilt+u*2.9+i*.23,.52+.41*w);
      });
    }
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    function portal(panel,on){
      panel.visible=on;
      layers[1].mesh.visible=!on;
    }
    const forge=surface('kiln_bed',layers[0].holder),miner=model('mason',.83,617,866,.224),stone=model('rock',.63,824,885,.224);
    const brushMan=model('brush',.72,748,852,.229);
    const sparks=fleet('chips',6,.023,.234);
    const hot=bLight(877,652,'rgba(255,134,64,.95)',1.45,1.12);
    const wallMap=painted(1536,1024,ctx=>{
      ctx.beginPath();
      ctx.moveTo(1250,365);ctx.lineTo(1536,222);ctx.lineTo(1536,744);ctx.lineTo(1250,728);
      ctx.closePath();ctx.clip();
      const brushFade=ctx.createLinearGradient(1250,390,1515,610);
      brushFade.addColorStop(0,'rgba(240,230,207,0)');
      brushFade.addColorStop(.33,'rgba(239,231,213,.49)');
      brushFade.addColorStop(1,'rgba(251,245,226,.88)');
      ctx.fillStyle=brushFade;ctx.fillRect(1230,220,306,531);
      for(let i=0;i<31;i++){
        const x=1250+(i*89)%297,y=362+(i*53)%352;
        ctx.strokeStyle=i%3?'rgba(254,248,225,.15)':'rgba(201,184,154,.16)';
        ctx.lineWidth=1+(i%4);
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-8,y+32,x-14,y+75+i%31);ctx.stroke();
      }
    });
    const whitewash=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({
      map:wallMap,transparent:true,depthWrite:false,toneMapped:false
    }));
    whitewash.position.set(0,H/2,.012);
    layers[0].holder.add(whitewash);
    const scaffold=paper('scaffold',W,H,1536);
    scaffold.position.set(0,H/2,.023);
    layers[0].holder.add(scaffold);
    return (a,t)=>{
      const u=ease(t,.23,5.52),swing=Math.sin(t*5.4);
      portal(forge,a===1||a===2);
      propAt(miner,615,873,a===0,.11+.14*swing);
      propAt(stone,852,883,a===0,0,1);
      shimmer(sparks,t,a===0&&swing>.06,[793,843],[67,33],.18,.49);
      hot.material.opacity=a===1?.24+.10*Math.sin(t*6.8):a===2?.15:0;
      propAt(brushMan,1175+34*u,851,a===3,-.034+swing*.069,.92);
      scaffold.visible=whitewash.visible=a===3;
      whitewash.material.opacity=.12+.83*u;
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

