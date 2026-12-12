/* 纸上山河 · 三年级下 · 元日 */
(function(){
  const ASSETS={
  "base": "./poems/yuanri/assets/base.webp",
  "tusu_family": "./poems/yuanri/assets/tusu_family.webp",
  "plaque_family": "./poems/yuanri/assets/plaque_family.webp",
  "mid": "./poems/yuanri/assets/mid.webp",
  "fireworks": "./poems/yuanri/assets/fireworks.webp",

  "plaque_new": "./poems/yuanri/assets/plaque_new.webp"
};
  const VOICES={
  "元日。王安石。": "./poems/yuanri/voice/title.mp3",
  "爆竹声中一岁除": "./poems/yuanri/voice/line1.mp3",
  "春风送暖入屠苏": "./poems/yuanri/voice/line2.mp3",
  "千门万户曈曈日": "./poems/yuanri/voice/line3.mp3",
  "总把新桃换旧符": "./poems/yuanri/voice/line4.mp3",
  "爆竹声中一岁除。红爆竹一响，旧的一年过去啦。": "./poems/yuanri/voice/act1.mp3",
  "春风送暖入屠苏。春风吹暖了屋子，一家人举杯过新年。": "./poems/yuanri/voice/act2.mp3",
  "千门万户曈曈日。新年的太阳，把家家户户都照亮了。": "./poems/yuanri/voice/act3.mp3",
  "总把新桃换旧符。取下旧桃符，换上红亮的新桃符。": "./poems/yuanri/voice/act4.mp3",
  "红纸爆竹一节一节炸开，院子里热闹起来了。": "./poems/yuanri/voice/tour1.mp3",
  "暖风吹进屋里，一家人把杯子举起来，轻轻碰一下。": "./poems/yuanri/voice/tour2.mp3",
  "金红的太阳升起来。你看，家家户户的红灯笼都亮了。": "./poems/yuanri/voice/tour3.mp3",
  "先把旧的木牌揭下来，再把两块新桃符贴到门的两边。": "./poems/yuanri/voice/tour4.mp3"
};
  const INFO={
  "id": "yuanri",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "元日",
  "author": "王安石",
  "seal": "王",
  "lines": [
    "爆竹声中一岁除",
    "春风送暖入屠苏",
    "千门万户曈曈日",
    "总把新桃换旧符"
  ]
};
  const SAYS=[
  "爆竹声中一岁除。红爆竹一响，旧的一年过去啦。",
  "春风送暖入屠苏。春风吹暖了屋子，一家人举杯过新年。",
  "千门万户曈曈日。新年的太阳，把家家户户都照亮了。",
  "总把新桃换旧符。取下旧桃符，换上红亮的新桃符。"
];
  const STOPS=[
  [
    "pop",
    "爆竹送走旧年",
    "红纸爆竹一节一节炸开，院子里热闹起来了。"
  ],
  [
    "toast",
    "家人举杯迎春",
    "暖风吹进屋里，一家人把杯子举起来，轻轻碰一下。"
  ],
  [
    "sun",
    "太阳照亮家家户户",
    "金红的太阳升起来。你看，家家户户的红灯笼都亮了。"
  ],
  [
    "door",
    "旧桃符换成新的",
    "先把旧的木牌揭下来，再把两块新桃符贴到门的两边。"
  ]
];
  const LINE_ORDER=[
  0,
  1,
  2,
  3
];
  const PIECES={
    fireworks:[305, 524, 491, 1001, 395, 530],
  };
  const MID='mid',GROUND=["#bdb297", "#a99b81", "#968a74"];
  const POINTS=[[-0.51, 0.92, 0.34], [-0.47, 0.66, 0.33], [0.59, 1.4, 0.34], [0.74, 0.59, 0.38]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.83,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.22,0.76,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.44,0.84,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.57,0.8,-.08],dist:[4.63,3.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[LINE_ORDER[i]],line:LINE_ORDER[i],
    dur:[6.15,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
    layers[1].mesh.visible=false;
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
      fitCamera(SCENES[i].pose);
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
      const t=STILL?[2.15,2.7,3.9,3.9][act]:Math.max(0,(now-(seen??started))/1000);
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp}){
    const dot=2*Math.PI;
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
    function sprite(key,w,h,x=768,y=512,z=.10,parent=stage,soft=true){
      const m=paper(key,w,h,1024,soft);
      if(parent===stage)place(m,x,y,z);
      else m.position.set(x,y,z);
      parent.add(m);
      return m;
    }
    function paperPetal(w,color){
      return decoration(w,w*.78,ctx=>{
        ctx.fillStyle=color;ctx.beginPath();
        ctx.moveTo(20,115);ctx.bezierCurveTo(39,47,109,27,163,52);
        ctx.bezierCurveTo(174,106,93,151,20,115);ctx.fill();
        ctx.strokeStyle='rgba(109,68,38,.25)';ctx.lineWidth=3;
        ctx.beginPath();ctx.moveTo(30,111);ctx.quadraticCurveTo(73,92,131,64);ctx.stroke();
      });
    }
    function warmSun(w){
      const m=decoration(w,w,ctx=>{
        const spread=ctx.createRadialGradient(96,96,5,96,96,94);
        spread.addColorStop(0,'rgba(250,149,66,1)');
        spread.addColorStop(.4,'rgba(253,162,65,.73)');
        spread.addColorStop(1,'rgba(255,202,95,0)');
        ctx.fillStyle=spread;ctx.fillRect(0,0,192,192);
        const disc=ctx.createLinearGradient(66,55,131,137);
        disc.addColorStop(0,'#fff18c');disc.addColorStop(.44,'#ffa643');disc.addColorStop(1,'#e15932');
        ctx.fillStyle=disc;ctx.strokeStyle='#ffc476';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(96,96,42,0,dot);ctx.fill();ctx.stroke();
      });
      return m;
    }
    const sun=warmSun(.98);
    const glow=softOval(2.36,1.19,'rgba(255,203,108,.55)');
    place(glow,922,425,.032);
    const crack=group(552,643,.070);
    joint(crack,'fireworks',.00047,...PIECES.fireworks.slice(4),.01);
    const sparks=Array.from({length:34},(_,i)=>paperPetal(.055+(i%5)*.008,['#f6bb45','#e84a3c','#ffe6aa'][i%3]));
    const snow=Array.from({length:28},()=>softOval(.038,.043,'rgba(237,245,248,.92)'));
    const haze=Array.from({length:4},()=>softOval(.16,.27,'rgba(255,236,193,.59)',stage,3));
    function standingFamily(key,x,y,w,h){
      const node=group(x,y,.11);
      const image=paper(key,w,h,1103);
      image.position.set(0,h/2,.01);
      node.add(image);
      const contact=softOval(w*.93,.045,'rgba(82,59,41,.40)',node);
      contact.position.set(0,.007,-.011);
      return node;
    }
    const family=standingFamily('tusu_family',413,862,.61,.73);
    const hanging=standingFamily('plaque_family',785,787,.47,.675);
    const plaques=[912,1371].map(x=>sprite('plaque_new',.077,.198,x,448,.072));
    return (act,t)=>{
      crack.visible=act===0&&t<5.6;
      crack.rotation.z=.10*Math.sin(t*12)*(1-ease(t,2.2,5.6));
      sparks.forEach((p,i)=>{
        const shot=.50+Math.floor(i/6)*.69;const u=clamp((t-shot)/1.01,0,1);
        p.visible=act===0&&u>0&&u<1;
        const a=i*2.399;
        place(p,551+u*125*Math.cos(a),705+Math.floor(i/6)*8+u*115*Math.sin(a)+u*u*42,.115);
        p.rotation.z=5*u+i;p.material.opacity=1-u;
      });
      snow.forEach((p,i)=>{
        const blow=ease(t,.80,4.8), u=(i*.618+t*.135)%1;
        p.visible=act===0&&blow<1;
        place(p,(i*109)%1500+blow*343,184+u*796,.112);
        p.material.opacity=(1-blow)*.72;
      });
      family.visible=act===1;
      hanging.visible=act===3;
      haze.forEach((p,i)=>{
        p.visible=act===1;
        const u=(t*.46+i*.24)%1;
        place(p,357+26*Math.sin(u*5+i),623-130*u,.230);
        p.material.opacity=Math.sin(u*Math.PI)*.37;
      });
      sun.visible=act===2;
      const up=ease(t,.10,3.8);
      place(sun,965,lerp(381,111,up),.010);
      glow.material.opacity=act===2?.14+.86*up:act===1?.54:.23;
      plaques.forEach((plaque,i)=>{
        plaque.visible=act===3;
        plaque.material.opacity=ease(t,.45+i*.66,1.15+i*.66);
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

