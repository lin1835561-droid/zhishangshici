/* 纸上山河 · 四年级下 · 四时田园杂兴（其二十五） */
(function(){
  const ASSETS={
  "base": "./poems/tianyuansishi_25/assets/base.webp",
  "mid": "./poems/tianyuansishi_25/assets/mid.webp",
  "dragonfly": "./poems/tianyuansishi_25/assets/dragonfly.webp",
  "butterfly": "./poems/tianyuansishi_25/assets/butterfly.webp",
  "dragonfly_joint": "./poems/tianyuansishi_25/assets/dragonfly_joint.webp",
  "butterfly_joint": "./poems/tianyuansishi_25/assets/butterfly_joint.webp"
};
  const VOICES={
  "四时田园杂兴（其二十五）。范成大。": "./poems/tianyuansishi_25/voice/title.mp3",
  "梅子金黄杏子肥": "./poems/tianyuansishi_25/voice/line1.mp3",
  "麦花雪白菜花稀": "./poems/tianyuansishi_25/voice/line2.mp3",
  "日长篱落无人过": "./poems/tianyuansishi_25/voice/line3.mp3",
  "惟有蜻蜓蛱蝶飞": "./poems/tianyuansishi_25/voice/line4.mp3",
  "梅子金黄杏子肥。梅子变黄了，杏子也长得圆鼓鼓。": "./poems/tianyuansishi_25/voice/act1.mp3",
  "麦花雪白菜花稀。麦花白得像雪，黄菜花只剩几小丛。": "./poems/tianyuansishi_25/voice/act2.mp3",
  "日长篱落无人过。初夏白天长，大人们都下田忙农活，村里的小路静悄悄。": "./poems/tianyuansishi_25/voice/act3.mp3",
  "惟有蜻蜓蛱蝶飞。大家都在田里忙，篱边就只剩蜻蜓和蝴蝶飞来飞去。": "./poems/tianyuansishi_25/voice/act4.mp3",
  "枝头两边是两种果子。顺着枝条找一找，哪一边的杏子圆鼓鼓？": "./poems/tianyuansishi_25/voice/tour1.mp3",
  "白花铺得远，黄色的菜花却零零散散。": "./poems/tianyuansishi_25/voice/tour2.mp3",
  "初夏白天长，篱笆的影子慢慢拉长。大人们都下田忙农活去了，村里静悄悄，路上没人走动。": "./poems/tianyuansishi_25/voice/tour3.mp3",
  "大人们在田里忙，村里安静下来。篱边能看见的，就只有蜻蜓停一停、蝴蝶飞一飞。": "./poems/tianyuansishi_25/voice/tour4.mp3"
};
  const INFO={
  "id": "tianyuansishi_25",
  "title": "四时田园杂兴（其二十五）",
  "author": "范成大",
  "seal": "范",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "梅子金黄杏子肥",
    "麦花雪白菜花稀",
    "日长篱落无人过",
    "惟有蜻蜓蛱蝶飞"
  ]
};
  const CUES=[
  "梅子金黄杏子肥",
  "麦花雪白菜花稀",
  "日长篱落无人过",
  "惟有蜻蜓蛱蝶飞"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "梅子金黄杏子肥。梅子变黄了，杏子也长得圆鼓鼓。",
  "麦花雪白菜花稀。麦花白得像雪，黄菜花只剩几小丛。",
  "日长篱落无人过。初夏白天长，大人们都下田忙农活，村里的小路静悄悄。",
  "惟有蜻蜓蛱蝶飞。大家都在田里忙，篱边就只剩蜻蜓和蝴蝶飞来飞去。"
];
  const STOPS=[
  [
    "act0",
    "金黄梅子，胖杏子",
    "枝头两边是两种果子。顺着枝条找一找，哪一边的杏子圆鼓鼓？"
  ],
  [
    "act1",
    "找白花和黄花",
    "白花铺得远，黄色的菜花却零零散散。"
  ],
  [
    "act2",
    "人们下田去了，村里静下来",
    "初夏白天长，篱笆的影子慢慢拉长。大人们都下田忙农活去了，村里静悄悄，路上没人走动。"
  ],
  [
    "act3",
    "只有蜻蜓和蝴蝶还在飞",
    "大人们在田里忙，村里安静下来。篱边能看见的，就只有蜻蜓停一停、蝴蝶飞一飞。"
  ]
];
  const GROUND=[
  "#8b9b60",
  "#6f8755",
  "#526748"
];
  const PIECES={
  "dragonfly": [
    533,
    603,
    1005,
    949,
    769,
    782
  ],
  "dragonfly_joint": [
    543,
    603,
    1005,
    806,
    768,
    732
  ],
  "butterfly": [
    1051,
    604,
    1505,
    887,
    1278,
    751
  ],
  "butterfly_joint": [
    1270,
    623,
    1505,
    884,
    1290,
    778
  ]
};
  const POINTS=[
  [
    -0.683,
    1.104,
    0.34
  ],
  [
    0.213,
    0.689,
    0.34
  ],
  [
    -0.052,
    0.472,
    0.34
  ],
  [
    0.4,
    0.898,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.200,0.824,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.306,0.787,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.372,0.781,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.645,0.804,-.08],dist:[5.08,4.20],noFit:true},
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
    function longShade(){
      return decoration(.72,.46,ctx=>{
        ctx.fillStyle='rgba(69,49,45,.48)';
        for(let i=0;i<7;i++){
          ctx.beginPath();
          ctx.moveTo(i*24,19);ctx.lineTo(i*24+8,19);
          ctx.lineTo(i*22+50,192);ctx.lineTo(i*22+44,192);ctx.fill();
        }
        ctx.fillRect(12,55,169,8);
        ctx.fillRect(35,124,156,7);
      },stage,1);
    }
    const dragon=model('dragonfly',.23,800,520,.22);
    const butterflies=Array.from({length:3},(_,i)=>model('butterfly',.157-i*.018,1000,680,.24+i*.012));
    const shade=longShade();place(shade,925,822,.038);
    return (a,t)=>{
      const long=ease(t,.4,5.6);
      shade.visible=a===2;shade.scale.set(1,lerp(.36,1.6,long),1);
      place(shade,860+74*long,810+59*long,.054);
      const s=ease(t,.12,1.27),q=ease(t,2.76,5.52);
      propAt(dragon,lerp(576,972,s)+335*q,lerp(406,653,s)-258*q,a===3,.08*Math.sin(9*t)*(s<.99||q>.01));
      flap(dragon,t*28,s<.99||q>.01?1:.08);
      butterflies.forEach((p,i)=>{
        const u=t*(1.9+i*.16)+i*2.21;
        propAt(p,920+i*141+92*Math.sin(u),695-i*43+67*Math.cos(u*1.15),a===3,.22*Math.cos(u));
        flap(p,t*17+i*.7);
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

