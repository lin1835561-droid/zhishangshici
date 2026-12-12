/* 纸上山河 · 六年级下 · 采薇（节选） */
(function(){
  const ASSETS={
  "base": "./poems/caiwei/assets/base.webp",
  "mid": "./poems/caiwei/assets/mid.webp",
  "depart": "./poems/caiwei/assets/depart.webp",
  "return": "./poems/caiwei/assets/return.webp",
  "hungry": "./poems/caiwei/assets/hungry.webp",
  "mourn": "./poems/caiwei/assets/mourn.webp",
  "snow": "./poems/caiwei/assets/snow.webp",
  "winter": "./poems/caiwei/assets/winter.webp"
};
  const VOICES={
  "采薇（节选）。佚名。": "./poems/caiwei/voice/title.mp3",
  "昔我往矣": "./poems/caiwei/voice/line1.mp3",
  "杨柳依依": "./poems/caiwei/voice/line2.mp3",
  "今我来思": "./poems/caiwei/voice/line3.mp3",
  "雨雪霏霏": "./poems/caiwei/voice/line4.mp3",
  "行道迟迟": "./poems/caiwei/voice/line5.mp3",
  "载渴载饥": "./poems/caiwei/voice/line6.mp3",
  "我心伤悲": "./poems/caiwei/voice/line7.mp3",
  "莫知我哀": "./poems/caiwei/voice/line8.mp3",
  "昔我往矣，杨柳依依。那年离开家乡时，还是春天，路旁杨柳轻轻垂着。": "./poems/caiwei/voice/act1.mp3",
  "今我来思，雨雪霏霏。如今走上回乡的路，眼前已是飘雪的冬景。": "./poems/caiwei/voice/act2.mp3",
  "行道迟迟，载渴载饥。雪路难走，他又饿又渴，只好拖着腿慢慢向前。": "./poems/caiwei/voice/act3.mp3",
  "我心伤悲，莫知我哀！他停下低头，周围没有人能懂他的悲伤。": "./poems/caiwei/voice/act4.mp3",
  "那年离开家乡时，还是春天，路旁杨柳轻轻垂着。征人背上行装远行。": "./poems/caiwei/voice/tour1.mp3",
  "如今走上回乡的路，眼前已是飘雪的冬景。同一条路，季节和心情都变了。": "./poems/caiwei/voice/tour2.mp3",
  "雪路难走，他又饿又渴，只好拖着腿慢慢向前。载渴载饥说的是又渴又饿。": "./poems/caiwei/voice/tour3.mp3",
  "他停下低头，周围没有人能懂他的悲伤。诗把久别和归途的苦都留在这一刻。": "./poems/caiwei/voice/tour4.mp3"
};
  const INFO={
  "id": "caiwei",
  "title": "采薇（节选）",
  "author": "佚名",
  "seal": "先",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "昔我往矣",
    "杨柳依依",
    "今我来思",
    "雨雪霏霏",
    "行道迟迟",
    "载渴载饥",
    "我心伤悲",
    "莫知我哀"
  ]
};
  const CUES=[
  "昔我往矣，杨柳依依",
  "今我来思，雨雪霏霏",
  "行道迟迟，载渴载饥",
  "我心伤悲，莫知我哀！"
];
  const LINE_INDEX=[
  0,
  2,
  4,
  6
];
  const SAYS=[
  "昔我往矣，杨柳依依。那年离开家乡时，还是春天，路旁杨柳轻轻垂着。",
  "今我来思，雨雪霏霏。如今走上回乡的路，眼前已是飘雪的冬景。",
  "行道迟迟，载渴载饥。雪路难走，他又饿又渴，只好拖着腿慢慢向前。",
  "我心伤悲，莫知我哀！他停下低头，周围没有人能懂他的悲伤。"
];
  const STOPS=[
  [
    "act1",
    "杨柳春日出征",
    "那年离开家乡时，还是春天，路旁杨柳轻轻垂着。征人背上行装远行。"
  ],
  [
    "act2",
    "风雪里归来",
    "如今走上回乡的路，眼前已是飘雪的冬景。同一条路，季节和心情都变了。"
  ],
  [
    "act3",
    "归路又渴又饿",
    "雪路难走，他又饿又渴，只好拖着腿慢慢向前。载渴载饥说的是又渴又饿。"
  ],
  [
    "act4",
    "独自承受悲伤",
    "他停下低头，周围没有人能懂他的悲伤。诗把久别和归途的苦都留在这一刻。"
  ]
];
  const GROUND=[
  "#6b7960",
  "#9b9c8d",
  "#52626b"
];
  const PIECES={
  "depart": [
    82,
    24,
    435,
    490,
    258,
    476
  ],
  "return": [
    591,
    11,
    923,
    491,
    757,
    477
  ],
  "hungry": [
    1096,
    37,
    1473,
    493,
    1284,
    479
  ],
  "mourn": [
    79,
    528,
    377,
    1007,
    228,
    993
  ],
  "snow": [
    1037,
    635,
    1506,
    921,
    1272,
    912
  ]
};
  const POINTS=[
  [
    -0.171,
    0.604,
    0.32
  ],
  [
    0.036,
    0.709,
    0.32
  ],
  [
    -0.078,
    0.554,
    0.32
  ],
  [
    -0.026,
    0.657,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.160,yaw:-0.058,target:[0.290,0.890,-.08],dist:[7.38,6.38],noFit:true},
    {pitch:0.170,yaw:0.070,target:[0.450,0.830,-.08],dist:[6.90,5.95],noFit:true},
    {pitch:0.240,yaw:-0.038,target:[0.310,0.580,-.08],dist:[6.51,5.62],noFit:true},
    {pitch:0.120,yaw:-0.010,target:[0.300,0.720,-.08],dist:[5.65,4.88],noFit:true},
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
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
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
    function portal(panel,on){
      panel.visible=on;
      layers[1].mesh.visible=!on;
    }
    const cold=surface('winter',layers[0].holder);
    const going=model('depart',.51,637,892,.217),coming=model('return',.59,938,870,.228),hunger=model('hungry',.58,817,874,.233),grief=model('mourn',.52,757,874,.235);
    const snow=fleet('snow',22,.05,.236);
    const haze=tint('rgba(50,75,102,.56)','rgba(72,90,104,.39)');
    return(a,t)=>{
      const u=ease(t,.43,5.7);
      portal(cold,a>=1);
      propAt(going,495+434*u,922-170*u-16*Math.abs(Math.sin(t*7.8)),a===0,.048*Math.sin(t*7.77),.98-.28*u);
      propAt(coming,1025-307*u,769+124*u-10*Math.abs(Math.sin(t*5.1)),a===1,-.06+.043*Math.sin(t*5.12),.66+.31*u);
      propAt(hunger,918-199*u,861-9*Math.abs(Math.sin(t*4.92)),a===2,-.073+.052*Math.sin(t*4.8));
      propAt(grief,719,866,a===3,.05*u);
      snow.forEach((m,i)=>{const f=(t*.24+i*.073)%1;propAt(m,285+(i*83)%1022-47*f,310+637*f,a>=1,.11*i+.6*f,.69+f*.38);});
      haze.material.opacity=a>=1?.31+.08*a:0;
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

