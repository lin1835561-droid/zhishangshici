/* 纸上山河 · 五年级上 · 示儿 */
(function(){
  const ASSETS={
  "base": "./poems/shier/assets/base.webp",
  "mid": "./poems/shier/assets/mid.webp",
  "elder": "./poems/shier/assets/elder.webp",
  "pointing": "./poems/shier/assets/pointing.webp",
  "banners": "./poems/shier/assets/banners.webp",
  "tornland": "./poems/shier/assets/tornland.webp",
  "altar": "./poems/shier/assets/altar.webp",
  "son": "./poems/shier/assets/son.webp",
  "land_a": "./poems/shier/assets/land_a.webp",
  "land_b": "./poems/shier/assets/land_b.webp"
};
  const VOICES={
  "示儿。陆游。": "./poems/shier/voice/title.mp3",
  "死去元知万事空": "./poems/shier/voice/line1.mp3",
  "但悲不见九州同": "./poems/shier/voice/line2.mp3",
  "王师北定中原日": "./poems/shier/voice/line3.mp3",
  "家祭无忘告乃翁": "./poems/shier/voice/line4.mp3",
  "死去元知万事空。陆游病重时说，他本来知道，人死以后世上的事就顾不上了。": "./poems/shier/voice/act1.mp3",
  "但悲不见九州同。他唯独难过一件事，没能亲眼看到失地收复、国家统一。": "./poems/shier/voice/act2.mp3",
  "王师北定中原日。他盼着朝廷的军队有一天收复北方的中原失地。": "./poems/shier/voice/act3.mp3",
  "家祭无忘告乃翁。他嘱咐儿子，到那一天家祭时，记得把这个消息告诉父亲。": "./poems/shier/voice/act4.mp3",
  "老人一手轻轻落下。元知，就是本来知道。这里是陆游临终写给儿子的嘱托。": "./poems/shier/voice/tour1.mp3",
  "山河图上的缺口表示国家还没有统一。九州同，说的是盼望山河重归一统。": "./poems/shier/voice/tour2.mp3",
  "旗队北进是陆游的盼望。诗中说的是等到将来的那一天。": "./poems/shier/voice/tour3.mp3",
  "乃翁就是你们的父亲，是陆游自称。儿子在家祭时禀告父亲，画面说的是陆游的嘱托。": "./poems/shier/voice/tour4.mp3"
};
  const INFO={
  "id": "shier",
  "title": "示儿",
  "author": "陆游",
  "seal": "陆",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "死去元知万事空",
    "但悲不见九州同",
    "王师北定中原日",
    "家祭无忘告乃翁"
  ]
};
  const CUES=[
  "死去元知万事空",
  "但悲不见九州同",
  "王师北定中原日",
  "家祭无忘告乃翁"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "死去元知万事空。陆游病重时说，他本来知道，人死以后世上的事就顾不上了。",
  "但悲不见九州同。他唯独难过一件事，没能亲眼看到失地收复、国家统一。",
  "王师北定中原日。他盼着朝廷的军队有一天收复北方的中原失地。",
  "家祭无忘告乃翁。他嘱咐儿子，到那一天家祭时，记得把这个消息告诉父亲。"
];
  const STOPS=[
  [
    "act1",
    "听病榻上的话",
    "老人一手轻轻落下。元知，就是本来知道。这里是陆游临终写给儿子的嘱托。"
  ],
  [
    "act2",
    "山河图上还有缺口",
    "山河图上的缺口表示国家还没有统一。九州同，说的是盼望山河重归一统。"
  ],
  [
    "act3",
    "盼朝廷军队向北收复中原",
    "旗队北进是陆游的盼望。诗中说的是等到将来的那一天。"
  ],
  [
    "act4",
    "家祭时记得告诉父亲",
    "乃翁就是你们的父亲，是陆游自称。儿子在家祭时禀告父亲，画面说的是陆游的嘱托。"
  ]
];
  const GROUND=[
  "#7e857e",
  "#657373",
  "#505f64"
];
  const PIECES={
  "elder": [
    12,
    117,
    500,
    423,
    256,
    414
  ],
  "pointing": [
    524,
    115,
    1011,
    426,
    768,
    417
  ],
  "banners": [
    1036,
    98,
    1523,
    409,
    1280,
    400
  ],
  "tornland": [
    14,
    595,
    500,
    917,
    257,
    907
  ],
  "altar": [
    534,
    550,
    1011,
    976,
    772,
    963
  ],
  "son": [
    1101,
    512,
    1417,
    992,
    1259,
    978
  ],
  "land_a": [
    14,
    603,
    267,
    916,
    264,
    786
  ],
  "land_b": [
    225,
    595,
    500,
    918,
    242,
    786
  ]
};
  const POINTS=[
  [
    -0.283,
    0.671,
    0.32
  ],
  [
    0.572,
    1.078,
    0.32
  ],
  [
    0.333,
    0.737,
    0.32
  ],
  [
    0.299,
    0.488,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.162,yaw:-0.030,target:[0.190,0.800,-.08],dist:[7.06,6.12],noFit:true},
    {pitch:0.099,yaw:0.021,target:[0.696,0.914,-.08],dist:[6.12,5.18],noFit:true},
    {pitch:0.081,yaw:0.047,target:[0.430,0.800,-.08],dist:[5.41,4.47],noFit:true},
    {pitch:0.153,yaw:0.031,target:[0.545,0.668,-.08],dist:[4.70,3.76],noFit:true},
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
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
      return m;
    }
    const elder=model('elder',1.02,543,832,.181);
    const gesture=model('pointing',1.04,559,823,.184);
    const map=model('tornland',1.04,1062,611,.158);
    const lowlands=model('land_a',.76,787,615,.174);
    const highlands=model('land_b',.76,883,615,.174);
    const banners=model('banners',1.46,828,765,.232);
    const shrine=model('altar',.86,1018,844,.225);
    const son=model('son',.61,761,913,.25);
    const night=tint('rgba(23,42,71,.53)','rgba(23,30,46,.66)');
    const focus=sceneLight(1016,689,1.08,1.22,'rgba(248,205,123,.64)');
    const hope=sceneLight(1000,504,1.65,.96,'rgba(226,181,90,.62)');
    return (a,t)=>{
      const lower=ease(t,.37,3.67),show=ease(t,.4,2.72),march=ease(t,.18,5.62);
      propAt(elder,476,709,a===0,.029*(1-lower),.94);
      propAt(gesture,482,721,a===1,-.028*show,.94);
      propAt(map,1044,624,a===1,0,.95+.12*show);
      propAt(lowlands,lerp(779,835,march),594,a===2,-.026*(1-march));
      propAt(highlands,lerp(924,843,march),594,a===2,.022*(1-march));
      propAt(banners,lerp(1081,649,march),756+30*march,a===2,.008*Math.sin(t*5.4),.83+.15*march);
      propAt(shrine,1049,868,a===3,0);
      const bow=ease(t,.42,2.28)*(1-.91*ease(t,3.35,5.11));
      propAt(son,763+21*bow,907,a===3,-.21*bow);
      night.material.opacity=a===2?.29:a===3?.69:.34;
      focus.visible=a===3;focus.material.opacity=.39+.17*Math.sin(t*2.5);
      hope.visible=a===2;hope.material.opacity=.65*ease(t,2.01,4.25);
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

