/* 纸上山河 · 五年级下 · 乡村四月 */
(function(){
  const ASSETS={
  "base": "./poems/xiangcunsiyue/assets/base.webp",
  "mid": "./poems/xiangcunsiyue/assets/mid.webp",
  "cuckoo": "./poems/xiangcunsiyue/assets/cuckoo.webp",
  "silkworm": "./poems/xiangcunsiyue/assets/silkworm.webp",
  "planter": "./poems/xiangcunsiyue/assets/planter.webp",
  "worker": "./poems/xiangcunsiyue/assets/worker.webp",
  "seedling": "./poems/xiangcunsiyue/assets/seedling.webp",
  "mist": "./poems/xiangcunsiyue/assets/mist.webp",
  "cuckoo_wing": "./poems/xiangcunsiyue/assets/cuckoo_wing.webp"
};
  const VOICES={
  "乡村四月。翁卷。": "./poems/xiangcunsiyue/voice/title.mp3",
  "绿遍山原白满川": "./poems/xiangcunsiyue/voice/line1.mp3",
  "子规声里雨如烟": "./poems/xiangcunsiyue/voice/line2.mp3",
  "乡村四月闲人少": "./poems/xiangcunsiyue/voice/line3.mp3",
  "才了蚕桑又插田": "./poems/xiangcunsiyue/voice/line4.mp3",
  "绿遍山原白满川。初夏，山坡和原野都绿了，灌满水的水田映着亮白的天空。": "./poems/xiangcunsiyue/voice/act1.mp3",
  "子规声里雨如烟。细雨像薄烟轻轻飘，树上时不时传来杜鹃的叫声。": "./poems/xiangcunsiyue/voice/act2.mp3",
  "乡村四月闲人少。村里的路上几乎没有闲逛的人，田里却有人弯腰忙活。": "./poems/xiangcunsiyue/voice/act3.mp3",
  "才了蚕桑又插田。刚忙完养蚕的活，放下桑篮，又赶去田里插秧了。": "./poems/xiangcunsiyue/voice/act4.mp3",
  "顺着绿山看下来。白亮的是水面反光。": "./poems/xiangcunsiyue/voice/tour1.mp3",
  "先看淡淡的细雨，再找树间的鸟。子规就是杜鹃。": "./poems/xiangcunsiyue/voice/tour2.mp3",
  "看看空出来的小路，再看田里。忙的是初夏农活。": "./poems/xiangcunsiyue/voice/tour3.mp3",
  "从桑叶上的蚕看到一株株插下去的秧苗，农活一件紧跟一件。": "./poems/xiangcunsiyue/voice/tour4.mp3"
};
  const INFO={
  "id": "xiangcunsiyue",
  "title": "乡村四月",
  "author": "翁卷",
  "seal": "翁",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "绿遍山原白满川",
    "子规声里雨如烟",
    "乡村四月闲人少",
    "才了蚕桑又插田"
  ]
};
  const CUES=[
  "绿遍山原白满川",
  "子规声里雨如烟",
  "乡村四月闲人少",
  "才了蚕桑又插田"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "绿遍山原白满川。初夏，山坡和原野都绿了，灌满水的水田映着亮白的天空。",
  "子规声里雨如烟。细雨像薄烟轻轻飘，树上时不时传来杜鹃的叫声。",
  "乡村四月闲人少。村里的路上几乎没有闲逛的人，田里却有人弯腰忙活。",
  "才了蚕桑又插田。刚忙完养蚕的活，放下桑篮，又赶去田里插秧了。"
];
  const STOPS=[
  [
    "act1",
    "绿山白水田",
    "顺着绿山看下来。白亮的是水面反光。"
  ],
  [
    "act2",
    "烟雨里听杜鹃",
    "先看淡淡的细雨，再找树间的鸟。子规就是杜鹃。"
  ],
  [
    "act3",
    "路静人忙",
    "看看空出来的小路，再看田里。忙的是初夏农活。"
  ],
  [
    "act4",
    "放下桑篮去插秧",
    "从桑叶上的蚕看到一株株插下去的秧苗，农活一件紧跟一件。"
  ]
];
  const GROUND=[
  "#698e54",
  "#9cac81",
  "#415942"
];
  const PIECES={
  "cuckoo": [
    27,
    78,
    490,
    482,
    258,
    470
  ],
  "silkworm": [
    533,
    90,
    999,
    464,
    766,
    453
  ],
  "planter": [
    0,
    0,
    364,
    385,
    153,
    378
  ],
  "worker": [
    0,
    0,
    292,
    472,
    137,
    463
  ],
  "seedling": [
    565,
    532,
    954,
    996,
    760,
    982
  ],
  "mist": [
    1027,
    654,
    1527,
    859,
    1277,
    853
  ],
  "cuckoo_wing": [
    95,
    157,
    362,
    400,
    338,
    205
  ]
};
  const POINTS=[
  [
    0.044,
    0.733,
    0.32
  ],
  [
    -0.281,
    1.062,
    0.32
  ],
  [
    0.046,
    0.811,
    0.32
  ],
  [
    -0.004,
    0.562,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.172,yaw:0.012,target:[0.404,0.770,-.08],dist:[6.91,5.97],noFit:true},
    {pitch:0.108,yaw:0.042,target:[0.290,0.907,-.08],dist:[6.55,5.61],noFit:true},
    {pitch:0.156,yaw:-0.013,target:[0.405,0.802,-.08],dist:[6.20,5.26],noFit:true},
    {pitch:0.205,yaw:0.047,target:[0.378,0.699,-.08],dist:[5.86,4.92],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,lerp}){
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
    function icon(w,h,text,color,parent=stage,order=6){
      return decoration(w,h,ctx=>{
        ctx.font='600 125px "Microsoft YaHei", sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=color;
        ctx.strokeStyle='rgba(69,52,33,.42)';ctx.lineWidth=4;
        ctx.strokeText(text,96,103);ctx.fillText(text,96,103);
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
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
    }
    function fingeredWing(key,wingKey,width,x,y,z){
      const body=model(key,width,x,y,z);
      const [l,t,r,b,px,py]=PIECES[wingKey];
      const length=width*.64;
      const vane=paper(wingKey,length,length*(b-t)/(r-l),512,true);
      const neck=new T.Group();
      neck.position.set(-width*.04,width*.11,-.025);
      vane.position.x=-length*.18;
      neck.add(vane);
      body.node.add(neck);
      body.hinge=neck;
      return body;
    }
    function notes(count,color='#f3d9a2'){
      return Array.from({length:count},(_,i)=>icon(.077+.009*(i%3),.098,'♪',color));
    }
    function driftNotes(markers,t,active,x0,y0,x1,y1,reverse=false){
      markers.forEach((m,i)=>{
        const u=((t*.31+i*.21)%1+1)%1;
        m.visible=active;
        if(!active)return;
        m.material.opacity=.93*Math.sin(Math.PI*u);
        place(m,lerp(x0,x1,u),lerp(y0,y1,u)+18*Math.sin(u*3.8+i),.25+i*.008);
        m.scale.setScalar(reverse?.64+.43*u:1.17-.64*u);
        m.rotation.z=.20*Math.sin(u*5+i);
      });
    }
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function dotRain(n,color,w=.022,h=.060){
      return Array.from({length:n},()=>decoration(w,h,ctx=>{
        ctx.strokeStyle=color;ctx.lineWidth=13;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(158,23);ctx.lineTo(43,166);ctx.stroke();
      },stage,12));
    }
    const bird=fingeredWing('cuckoo','cuckoo_wing',.44,639,454,.216);
    const tray=model('silkworm',.55,545,814,.231);
    const planter=model('planter',.67,908,838,.213);
    const worker=model('worker',.48,532,849,.230);
    const seed=scraps(11,'seedling',.127,.24);
    const mist=scraps(3,'mist',1.01,.14);
    const distant=scraps(3,'planter',.29,.196);
    const rain=dotRain(39,'rgba(231,244,234,.70)',.026,.092);
    const melody=notes(5,'#faefba');
    const wavesOut=waves(stage,'rgba(225,246,222,.55)');
    return (a,t)=>{
      const travel=ease(t,1.47,4.16), u=ease(t,.45,1.75);
      propAt(bird,608,485,a===1,.05*Math.sin(t*4.43));
      flap(bird,t*12,.31);
      propAt(worker,552+332*travel,853-7*Math.abs(Math.sin(t*7))*(1-travel),a===3&&travel<.96,.020*Math.sin(t*4.4)*(1-travel));
      propAt(tray,817,853,a===3&&travel>=.96,0,.46);
      propAt(planter,891,853,a===3&&travel>=.96,.025*Math.sin(t*3.7));
      distant.forEach((o,i)=>propAt(o,856+i*145,621+i%2*83,a===2,.096*Math.sin(t*2.7+i)));
      seed.forEach((o,i)=>propAt(o,785+39*i,853+i%2*17,a===3&&t>3.42+.11*i,.012*Math.sin(t*5+i),.71+.29*ease(t,3.42+.11*i,4.56+.11*i)));
      mist.forEach((o,i)=>propAt(o,514+i*267+90*Math.sin(t*.35+i),492+(i%2)*93,a===1,0));
      rain.forEach((o,i)=>{
        const u=(t*.29+i*.127)%1;
        o.visible=a===1;place(o,299+(i*67)%1013-61*u,268+548*u,.256);o.material.opacity=.57*Math.sin(Math.PI*u);
      });
      driftNotes(melody,t,a===1,696,429,911,387);
      wavesOut(t,a===0?.56:a===1?.21:a===3?.35:0,.30);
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

