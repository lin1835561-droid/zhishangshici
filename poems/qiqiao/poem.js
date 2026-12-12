/* 纸上山河 · 五年级上 · 乞巧 */
(function(){
  const ASSETS={
  "needlework": "./poems/qiqiao/assets/needlework.webp",
  "base": "./poems/qiqiao/assets/base.webp",
  "mid": "./poems/qiqiao/assets/mid.webp",
  "bridge": "./poems/qiqiao/assets/bridge.webp",
  "herdsman": "./poems/qiqiao/assets/herdsman.webp",
  "weaver": "./poems/qiqiao/assets/weaver.webp",
  "women": "./poems/qiqiao/assets/women.webp",
  "threads": "./poems/qiqiao/assets/threads.webp"
};
  const VOICES={
  "乞巧。林杰。": "./poems/qiqiao/voice/title.mp3",
  "七夕今宵看碧霄": "./poems/qiqiao/voice/line1.mp3",
  "牵牛织女渡河桥": "./poems/qiqiao/voice/line2.mp3",
  "家家乞巧望秋月": "./poems/qiqiao/voice/line3.mp3",
  "穿尽红丝几万条": "./poems/qiqiao/voice/line4.mp3",
  "七夕今宵看碧霄。七夕这晚，人们望着深蓝的天空。": "./poems/qiqiao/voice/act1.mp3",
  "牵牛织女渡河桥。传说牛郎和织女渡过银河，在喜鹊搭成的桥上相会。": "./poems/qiqiao/voice/act2.mp3",
  "家家乞巧望秋月。许多人家望着秋月举起针线，向织女求一双巧手。": "./poems/qiqiao/voice/act3.mp3",
  "穿尽红丝几万条。她们把红丝一根根穿过针眼，针下挂满了红线。": "./poems/qiqiao/voice/act4.mp3",
  "今宵就是今天晚上，碧霄就是青青的天空。望过去，夜空中只有月和淡淡的星。": "./poems/qiqiao/voice/tour1.mp3",
  "这是七夕传说。看喜鹊在银河上连成一座桥，两个人从两头走到中间。": "./poems/qiqiao/voice/tour2.mp3",
  "乞巧是七夕的习俗，姑娘们对月穿针，盼着自己也会像织女一样手巧。": "./poems/qiqiao/voice/tour3.mp3",
  "看一小段红丝怎样穿过针眼。几万条写出很多人一起穿了许多线。": "./poems/qiqiao/voice/tour4.mp3"
};
  const INFO={
  "id": "qiqiao",
  "title": "乞巧",
  "author": "林杰",
  "seal": "林",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "七夕今宵看碧霄",
    "牵牛织女渡河桥",
    "家家乞巧望秋月",
    "穿尽红丝几万条"
  ]
};
  const CUES=[
  "七夕今宵看碧霄",
  "牵牛织女渡河桥",
  "家家乞巧望秋月",
  "穿尽红丝几万条"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "七夕今宵看碧霄。七夕这晚，人们望着深蓝的天空。",
  "牵牛织女渡河桥。传说牛郎和织女渡过银河，在喜鹊搭成的桥上相会。",
  "家家乞巧望秋月。许多人家望着秋月举起针线，向织女求一双巧手。",
  "穿尽红丝几万条。她们把红丝一根根穿过针眼，针下挂满了红线。"
];
  const STOPS=[
  [
    "act1",
    "七夕抬头看夜空",
    "今宵就是今天晚上，碧霄就是青青的天空。望过去，夜空中只有月和淡淡的星。"
  ],
  [
    "act2",
    "喜鹊搭桥，两人相会",
    "这是七夕传说。看喜鹊在银河上连成一座桥，两个人从两头走到中间。"
  ],
  [
    "act3",
    "望着秋月举针线",
    "乞巧是七夕的习俗，姑娘们对月穿针，盼着自己也会像织女一样手巧。"
  ],
  [
    "act4",
    "红丝穿过小针眼",
    "看一小段红丝怎样穿过针眼。几万条写出很多人一起穿了许多线。"
  ]
];
  const GROUND=[
  "#667da0",
  "#526c90",
  "#3a537a"
];
  const PIECES={
  "needlework": [0, 0, 680, 498, 340, 491],
  "bridge": [
    18,
    150,
    510,
    375,
    264,
    308
  ],
  "herdsman": [
    636,
    25,
    897,
    486,
    766,
    472
  ],
  "weaver": [
    1136,
    24,
    1511,
    486,
    1324,
    472
  ],
  "women": [
    0,
    0,
    306,
    318,
    159,
    313
  ],
  "threads": [
    1112,
    551,
    1446,
    989,
    1279,
    774
  ]
};
  const POINTS=[
  [
    0.038,
    1.261,
    0.32
  ],
  [
    0.141,
    1.122,
    0.32
  ],
  [
    0.131,
    0.49,
    0.32
  ],
  [
    0.504,
    0.598,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.075,yaw:0.010,target:[0.260,1.120,-.08],dist:[7.20,6.20],noFit:true},
    {pitch:0.090,yaw:0.020,target:[0.180,1.100,-.08],dist:[6.43,5.47],noFit:true},
    {pitch:0.165,yaw:0.000,target:[0.040,0.710,-.08],dist:[5.53,4.62],noFit:true},
    {pitch:0.055,yaw:0.000,target:[0.270,.840,-.08],dist:[5.29,4.39],noFit:true},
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
  function makeActors({T,stage,paper,painted,ease,lerp}){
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
    function trail(path,color,width=.04){
      const material=new T.MeshBasicMaterial({map:painted(128,30,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,30);
        g.addColorStop(0,'transparent');g.addColorStop(.50,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,128,30);
      }),transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false});
      const n=36,g=new T.BufferGeometry(),positions=new T.Float32BufferAttribute(new Float32Array((n+1)*6),3);
      const idx=[],uv=[];
      for(let i=0;i<=n;i++){
        uv.push(i/n,0,i/n,1);
        if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      g.setAttribute('position',positions);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      const mesh=new T.Mesh(g,material);mesh.frustumCulled=false;stage.add(mesh);
      return (t,amount=.8)=>{
        mesh.visible=amount>.001;if(!mesh.visible)return;
        material.opacity=amount*(.82+.14*Math.sin(t*2.2));
        for(let i=0;i<=n;i++){
          const u=i/n,nx=u*(path.length-1),j=Math.min(path.length-2,Math.floor(nx)),v=nx-j;
          const a=path[j],b=path[j+1];
          const [x,y]=pos(lerp(a[0],b[0],v),lerp(a[1],b[1],v));
          const thick=width*Math.sin(Math.PI*u)*(.78+.23*Math.sin(u*21-t*5));
          positions.setXYZ(i*2,x,y-thick,.154);
          positions.setXYZ(i*2+1,x,y+thick,.155);
        }
        positions.needsUpdate=true;
      };
    }
    const crossing=model('bridge',1.52,780,400,.032);
    // Both figures stand on the same deck, so compare their heights instead of their widths.
    function bridgeFigure(key,height,x){
      const [left,top,right,bottom]=PIECES[key];
      return model(key,height*(right-left)/(bottom-top),x,365,.035);
    }
    const herdsman=bridgeFigure('herdsman',.37,528);
    const weaver=bridgeFigure('weaver',.35,1066);
    const women=model('women',1.08,749,868,.18);
    const needlework=model('needlework',.98,810,925,.012);
    const threads=model('threads',.31,1142,927,.014);
    const workLight=sceneLight(877,672,1.6,.94,'rgba(243,185,106,.48)');
    const stars=Array.from({length:14},(_,i)=>sceneLight(327+i*79,135+i%3*95,.053,.048,'rgba(223,239,248,.73)'));
    return (a,t)=>{
      const u=ease(t,.22,4.69);
      stars.forEach((p,i)=>{p.material.opacity=(a<2?.74:.35)*(.63+.37*Math.sin(2*t+i));});
      propAt(crossing,792,420,a===1);
      // The contact arc follows the back of the birds on the actual bridge art.
      const bridgeDeck=[[502,418],[563,366],[626,320],[695,288],[756,270],[806,271],
        [860,285],[918,308],[976,344],[1036,395],[1088,434]];
      function deckAt(x){
        const right=bridgeDeck.findIndex(point=>point[0]>=x);
        const [x0,y0]=bridgeDeck[right-1], [x1,y1]=bridgeDeck[right];
        return lerp(y0,y1,(x-x0)/(x1-x0));
      }
      const nx=lerp(548,742,u), wx=lerp(1037,853,u);
      propAt(herdsman,nx,deckAt(nx),a===1);
      propAt(weaver,wx,deckAt(wx),a===1);
      propAt(women,749,868,a===2,.009*Math.sin(2.1*t));
      propAt(needlework,810,925,a===3);
      propAt(threads,1142,927,a===3,0,.82);
      workLight.visible=a>=2;workLight.material.opacity=.23+.19*ease(t,.72,3.21);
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

