/* 纸上山河 · 五年级上 · 观书有感（其一） */
(function(){
  const ASSETS={
  "base": "./poems/guanshuyougan_1/assets/base.webp",
  "mid": "./poems/guanshuyougan_1/assets/mid.webp",
  "scholar": "./poems/guanshuyougan_1/assets/scholar.webp",
  "cloud": "./poems/guanshuyougan_1/assets/cloud.webp",
  "spring": "./poems/guanshuyougan_1/assets/spring.webp",
  "leaf": "./poems/guanshuyougan_1/assets/leaf.webp",
  "reeds": "./poems/guanshuyougan_1/assets/reeds.webp",
  "stone": "./poems/guanshuyougan_1/assets/stone.webp"
};
  const VOICES={
  "观书有感（其一）。朱熹。": "./poems/guanshuyougan_1/voice/title.mp3",
  "半亩方塘一鉴开": "./poems/guanshuyougan_1/voice/line1.mp3",
  "天光云影共徘徊": "./poems/guanshuyougan_1/voice/line2.mp3",
  "问渠那得清如许？": "./poems/guanshuyougan_1/voice/line3.mp3",
  "为有源头活水来": "./poems/guanshuyougan_1/voice/line4.mp3",
  "半亩方塘一鉴开。小方塘平静而明亮，像一面打开的镜子。": "./poems/guanshuyougan_1/voice/act1.mp3",
  "天光云影共徘徊。天光和云影都映在水里，在塘面慢慢游移。": "./poems/guanshuyougan_1/voice/act2.mp3",
  "问渠那得清如许？问这方池塘啊，怎么能这么清？": "./poems/guanshuyougan_1/voice/act3.mp3",
  "为有源头活水来。因为源头一直有清水流进来。读书也是这样，要不断得到新知识。": "./poems/guanshuyougan_1/voice/act4.mp3",
  "鉴是镜子。塘水平得能映出天空，诗人用镜子来比方；画面里看的是池塘的水。": "./poems/guanshuyougan_1/voice/tour1.mp3",
  "眼睛顺着水中的云影移动。徘徊，写的是影子在清水里来来回回。": "./poems/guanshuyougan_1/voice/tour2.mp3",
  "渠在这句里是它，指方塘。那念哪，是问怎么能这样清。": "./poems/guanshuyougan_1/voice/tour3.mp3",
  "看源头的泉水不断进塘。朱熹借活水讲读书，要不断学习、思考，心里才会一直明白通透。": "./poems/guanshuyougan_1/voice/tour4.mp3"
};
  const INFO={
  "id": "guanshuyougan_1",
  "title": "观书有感（其一）",
  "author": "朱熹",
  "seal": "朱",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "半亩方塘一鉴开",
    "天光云影共徘徊",
    "问渠那得清如许？",
    "为有源头活水来"
  ]
};
  const CUES=[
  "半亩方塘一鉴开",
  "天光云影共徘徊",
  "问渠那得清如许？",
  "为有源头活水来"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "半亩方塘一鉴开。小方塘平静而明亮，像一面打开的镜子。",
  "天光云影共徘徊。天光和云影都映在水里，在塘面慢慢游移。",
  "问渠那得清如许？问这方池塘啊，怎么能这么清？",
  "为有源头活水来。因为源头一直有清水流进来。读书也是这样，要不断得到新知识。"
];
  const STOPS=[
  [
    "act1",
    "方塘水面把天照出来",
    "鉴是镜子。塘水平得能映出天空，诗人用镜子来比方；画面里看的是池塘的水。"
  ],
  [
    "act2",
    "看水里的云影来回过",
    "眼睛顺着水中的云影移动。徘徊，写的是影子在清水里来来回回。"
  ],
  [
    "act3",
    "塘边的人指水发问",
    "渠在这句里是它，指方塘。那念哪，是问怎么能这样清。"
  ],
  [
    "act4",
    "泉从上游流入方塘",
    "看源头的泉水不断进塘。朱熹借活水讲读书，要不断学习、思考，心里才会一直明白通透。"
  ]
];
  const GROUND=[
  "#8fae97",
  "#729e90",
  "#558077"
];
  const PIECES={
  "scholar": [
    94,
    28,
    438,
    512,
    266,
    497
  ],
  "cloud": [
    530,
    175,
    1006,
    412,
    768,
    296
  ],
  "spring": [
    1054,
    237,
    1505,
    469,
    1280,
    462
  ],
  "leaf": [
    118,
    512,
    409,
    843,
    264,
    681
  ],
  "reeds": [
    543,
    600,
    980,
    902,
    762,
    893
  ],
  "stone": [
    1060,
    695,
    1493,
    863,
    1276,
    858
  ]
};
  const POINTS=[
  [
    0.006,
    0.622,
    0.32
  ],
  [
    0.209,
    0.671,
    0.32
  ],
  [
    -0.076,
    0.498,
    0.32
  ],
  [
    0.62,
    0.843,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.225,yaw:0.018,target:[0.240,0.760,-.08],dist:[7.39,6.45],noFit:true},
    {pitch:0.238,yaw:0.020,target:[0.360,0.670,-.08],dist:[6.44,5.50],noFit:true},
    {pitch:0.169,yaw:-0.017,target:[0.020,0.570,-.08],dist:[5.56,4.62],noFit:true},
    {pitch:0.150,yaw:0.000,target:[0.668,1.375,-.08],dist:[3.95,2.94],noFit:true},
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
    const scholar=model('scholar',.49,548,866,.179);
    const shadowCloud=model('cloud',.83,782,731,.152);
    const leaves=Array.from({length:4},(_,i)=>model('leaf',.076+i*.012,1054,735,.190+i*.007));
    const source=model('spring',.52,1184,259,.058);
    const stream=trail([[1261,186],[1213,216],[1179,249],[1143,276],[1104,308],[1090,352]],'rgba(214,248,241,.74)',.020);
    const reflected=sceneLight(823,748,1.36,.59,'rgba(218,236,221,.53)');
    const pond=waves(stage,'rgba(196,239,226,.67)');
    return (a,t)=>{
      const settle=ease(t,.13,3.31), drift=Math.sin(.83*t);
      reflected.material.opacity=a===0?.12+.66*settle:a===1?.62:.28;
      propAt(shadowCloud,811+176*drift,721+10*drift,a===1,.027*drift);
      shadowCloud.node.scale.y*=.58;
      shadowCloud.node.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.material.opacity=.54;}});
      propAt(scholar,532,865,a===2,-.13*ease(t,.32,2.82));
      const enter=ease(t,.17,1.43);
      propAt(source,1184,259,a===3,0);
      stream(t,a===3?.66*enter:0);
      leaves.forEach((m,i)=>{
        const u=(t*.13+i*.244)%1;
        propAt(m,1103-i*37-249*u,388+34*i+189*u,a===3,3.3*u+i);
      });
      pond(t,a===0?.48*(1-settle):a===3?.38:.10,-.08);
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

