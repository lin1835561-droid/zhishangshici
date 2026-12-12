/* 纸上山河 · 四年级下 · 江畔独步寻花 */
(function(){
  const ASSETS={
  "base": "./poems/jiangpandubuxunhua/assets/base.webp",
  "mid": "./poems/jiangpandubuxunhua/assets/mid.webp",
  "walking": "./poems/jiangpandubuxunhua/assets/walking.webp",
  "choosing": "./poems/jiangpandubuxunhua/assets/choosing.webp",
  "scarlet": "./poems/jiangpandubuxunhua/assets/scarlet.webp",
  "blush": "./poems/jiangpandubuxunhua/assets/blush.webp",
  "petal": "./poems/jiangpandubuxunhua/assets/petal.webp",
  "tower": "./poems/jiangpandubuxunhua/assets/tower.webp",
  "choosing_joint": "./poems/jiangpandubuxunhua/assets/choosing_joint.webp"
};
  const VOICES={
  "江畔独步寻花。杜甫。": "./poems/jiangpandubuxunhua/voice/title.mp3",
  "黄师塔前江水东": "./poems/jiangpandubuxunhua/voice/line1.mp3",
  "春光懒困倚微风": "./poems/jiangpandubuxunhua/voice/line2.mp3",
  "桃花一簇开无主": "./poems/jiangpandubuxunhua/voice/line3.mp3",
  "可爱深红爱浅红？": "./poems/jiangpandubuxunhua/voice/line4.mp3",
  "黄师塔前江水东。黄师塔前，江水一路向东流。": "./poems/jiangpandubuxunhua/voice/act1.mp3",
  "春光懒困倚微风。春风很轻，诗人走累了，停住歇一歇。": "./poems/jiangpandubuxunhua/voice/act2.mp3",
  "桃花一簇开无主。江边一大簇桃花，自己开得满满的。": "./poems/jiangpandubuxunhua/voice/act3.mp3",
  "可爱深红爱浅红？深红的好看，浅红的也好看，到底挑哪边？": "./poems/jiangpandubuxunhua/voice/act4.mp3",
  "看塔站着没动，江上的波纹却向右一路走过去。": "./poems/jiangpandubuxunhua/voice/tour1.mp3",
  "衣角轻轻晃，他低一低头，歇一会儿再抬头。": "./poems/jiangpandubuxunhua/voice/tour2.mp3",
  "没有谁看管它，深红和浅红的桃花挨在一起开。": "./poems/jiangpandubuxunhua/voice/tour3.mp3",
  "诗人看看深红，再转去看看浅红。你会先指哪一枝？": "./poems/jiangpandubuxunhua/voice/tour4.mp3"
};
  const INFO={
  "id": "jiangpandubuxunhua",
  "title": "江畔独步寻花",
  "author": "杜甫",
  "seal": "杜",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "黄师塔前江水东",
    "春光懒困倚微风",
    "桃花一簇开无主",
    "可爱深红爱浅红？"
  ]
};
  const CUES=[
  "黄师塔前江水东",
  "春光懒困倚微风",
  "桃花一簇开无主",
  "可爱深红爱浅红？"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "黄师塔前江水东。黄师塔前，江水一路向东流。",
  "春光懒困倚微风。春风很轻，诗人走累了，停住歇一歇。",
  "桃花一簇开无主。江边一大簇桃花，自己开得满满的。",
  "可爱深红爱浅红？深红的好看，浅红的也好看，到底挑哪边？"
];
  const STOPS=[
  [
    "act0",
    "塔在岸上，水向东流",
    "看塔站着没动，江上的波纹却向右一路走过去。"
  ],
  [
    "act1",
    "春风吹得人想歇歇",
    "衣角轻轻晃，他低一低头，歇一会儿再抬头。"
  ],
  [
    "act2",
    "去看路边那簇花",
    "没有谁看管它，深红和浅红的桃花挨在一起开。"
  ],
  [
    "act3",
    "两种红，选你喜欢的",
    "诗人看看深红，再转去看看浅红。你会先指哪一枝？"
  ]
];
  const GROUND=[
  "#88a582",
  "#668976",
  "#547569"
];
  const PIECES={
  "walking": [
    117,
    17,
    373,
    503,
    245,
    483
  ],
  "choosing": [
    604,
    23,
    934,
    500,
    769,
    480
  ],
  "choosing_joint": [
    712,
    95,
    934,
    262,
    778,
    205
  ],
  "scarlet": [
    1034,
    56,
    1518,
    464,
    1106,
    394
  ],
  "blush": [
    26,
    595,
    495,
    972,
    105,
    892
  ],
  "petal": [
    636,
    637,
    901,
    901,
    768,
    774
  ],
  "tower": [
    1148,
    539,
    1413,
    982,
    1280,
    964
  ]
};
  const POINTS=[
  [
    -0.225,
    0.711,
    0.34
  ],
  [
    -0.088,
    0.478,
    0.34
  ],
  [
    0.369,
    0.948,
    0.34
  ],
  [
    0.661,
    0.861,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.200,0.829,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.265,0.734,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.495,0.923,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.653,0.889,-.08],dist:[5.08,4.20],noFit:true},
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
function makeActors({T,stage,paper,painted,waves,ease,lerp,E}){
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
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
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
    const walk=model('walking',.56,600,859,.18);
    const choose=model('choosing',.58,870,845,.20);
    const chooseSeam=E.limitPaperSleeve(choose.hinge,-0.24,0.19);
    const red=model('scarlet',.92,899,774,.16);
    const pink=model('blush',.94,1181,816,.164);
    const petals=Array.from({length:6},(_,i)=>model('petal',.06,1000,570,.19+i*.009));
    const wake=waves(stage,'rgba(214,236,182,.62)');
    shadow(walk.node,.36);shadow(choose.node,.38);
    return (a,t)=>{
      const u=ease(t,.17,2.3),pick=ease(t,2.45,4.8);
      propAt(walk,lerp(455,739,u),860-13*Math.abs(Math.sin(8*t))*(1-u),a===1,-.08*u+.031*Math.sin(t*3.2));
      propAt(choose,lerp(897,1080,pick),871,a===3,.09*Math.sin(t*2.6),1);
      const reach=a===3?ease(t,.72,1.87)*(1-ease(t,4.15,5.50)):0;
      choose.hinge.visible=reach>.25;
      choose.hinge.rotation.z=.067*Math.sin(t*6)*reach;
      chooseSeam();
      propAt(red,874,751,a>=2,.035*Math.sin(t*2.3),a===3?1+.1*(1-pick):1);
      propAt(pink,1182,790,a>=2,.043*Math.sin(t*2.2+.88),a===3?1+.12*pick:1);
      petals.forEach((p,i)=>{
        const v=(t*.19+i*.173)%1;
        propAt(p,1010+i*62+71*v,500+i%3*48+292*v,a>=2,.6*i+2.4*v);
      });
      wake(t,a===0?.35:.19,-.19);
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

