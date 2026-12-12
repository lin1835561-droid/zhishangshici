/* 纸上山河 · 五年级上 · 题临安邸 */
(function(){
  const ASSETS={
  "base": "./poems/tilinandi/assets/base.webp",
  "mid": "./poems/tilinandi/assets/mid.webp",
  "dancers": "./poems/tilinandi/assets/dancers.webp",
  "sleeve": "./poems/tilinandi/assets/sleeve.webp",
  "guest": "./poems/tilinandi/assets/guest.webp",
  "oldcity": "./poems/tilinandi/assets/oldcity.webp",
  "fan": "./poems/tilinandi/assets/fan.webp"
};
  const VOICES={
  "题临安邸。林升。": "./poems/tilinandi/voice/title.mp3",
  "山外青山楼外楼": "./poems/tilinandi/voice/line1.mp3",
  "西湖歌舞几时休？": "./poems/tilinandi/voice/line2.mp3",
  "暖风熏得游人醉": "./poems/tilinandi/voice/line3.mp3",
  "直把杭州作汴州": "./poems/tilinandi/voice/line4.mp3",
  "山外青山楼外楼。临安的青山一层又一层，西湖边的楼台一座又一座。": "./poems/tilinandi/voice/act1.mp3",
  "西湖歌舞几时休？西湖边一直有人歌舞，诗人问，到什么时候才停呢？": "./poems/tilinandi/voice/act2.mp3",
  "暖风熏得游人醉。暖风既是西湖的和暖春风，也暗指南宋权贵沉迷歌舞酒宴的风气。他们只顾享乐，忘了北方失去的国土。": "./poems/tilinandi/voice/act3.mp3",
  "直把杭州作汴州。他们竟把杭州当成了汴州，在这里享乐，把故都忘在一旁。": "./poems/tilinandi/voice/act4.mp3",
  "临安就是今天的杭州。诗先写山水楼台，看起来很繁华。": "./poems/tilinandi/voice/tour1.mp3",
  "几时休是一句责问。故都还没有收复，权贵们却整日沉迷歌舞。": "./poems/tilinandi/voice/tour2.mp3",
  "杯斜、人倚着栏杆，是酒意。诗里的醉还说他们陶醉在眼前的享乐里。": "./poems/tilinandi/voice/tour3.mp3",
  "汴州是北宋旧都，今开封。诗人用热闹的临安和冷清的故都作对照，讽刺只顾偏安享乐的权贵。": "./poems/tilinandi/voice/tour4.mp3"
};
  const INFO={
  "id": "tilinandi",
  "title": "题临安邸",
  "author": "林升",
  "seal": "林",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "山外青山楼外楼",
    "西湖歌舞几时休？",
    "暖风熏得游人醉",
    "直把杭州作汴州"
  ]
};
  const CUES=[
  "山外青山楼外楼",
  "西湖歌舞几时休？",
  "暖风熏得游人醉",
  "直把杭州作汴州"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "山外青山楼外楼。临安的青山一层又一层，西湖边的楼台一座又一座。",
  "西湖歌舞几时休？西湖边一直有人歌舞，诗人问，到什么时候才停呢？",
  "暖风熏得游人醉。暖风既是西湖的和暖春风，也暗指南宋权贵沉迷歌舞酒宴的风气。他们只顾享乐，忘了北方失去的国土。",
  "直把杭州作汴州。他们竟把杭州当成了汴州，在这里享乐，把故都忘在一旁。"
];
  const STOPS=[
  [
    "act1",
    "青山和楼台层层排开",
    "临安就是今天的杭州。诗先写山水楼台，看起来很繁华。"
  ],
  [
    "act2",
    "舞袖一遍遍抬起",
    "几时休是一句责问。故都还没有收复，权贵们却整日沉迷歌舞。"
  ],
  [
    "act3",
    "斜了的酒杯和倚栏的游人",
    "杯斜、人倚着栏杆，是酒意。诗里的醉还说他们陶醉在眼前的享乐里。"
  ],
  [
    "act4",
    "对照西湖和冷清故都",
    "汴州是北宋旧都，今开封。诗人用热闹的临安和冷清的故都作对照，讽刺只顾偏安享乐的权贵。"
  ]
];
  const GROUND=[
  "#a58a62",
  "#907758",
  "#77604b"
];
  const PIECES={
  "dancers": [
    29,
    20,
    976,
    496,
    502,
    482
  ],
  "sleeve": [
    1103,
    102,
    1483,
    404,
    1293,
    256
  ],
  "guest": [
    0,
    0,
    457,
    254,
    224,
    244
  ],
  "oldcity": [
    419,
    604,
    865,
    963,
    642,
    952
  ],
  "fan": [
    1251,
    558,
    1481,
    1002,
    1366,
    784
  ]
};
  const POINTS=[
  [
    -0.106,
    0.99,
    0.32
  ],
  [
    0.598,
    0.582,
    0.32
  ],
  [
    0.197,
    0.464,
    0.32
  ],
  [
    0.761,
    0.944,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.119,yaw:0.026,target:[0.252,0.950,-.08],dist:[7.39,6.45],noFit:true},
    {pitch:0.136,yaw:0.063,target:[0.720,0.800,-.08],dist:[6.36,5.42],noFit:true},
    {pitch:0.120,yaw:0.000,target:[0.670,0.870,-.08],dist:[5.25,4.23],noFit:true},
    {pitch:0.103,yaw:0.015,target:[0.470,0.870,-.08],dist:[4.62,3.62],noFit:true},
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
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
      return m;
    }
    const dancers=model('dancers',1.0,986,758,.191);
    const guest=model('guest',.67,676,816,.203);
    const oldcity=model('oldcity',1.38,1165,723,.247);
    const dusk=tint('rgba(40,61,88,.61)');
    const warm=sceneLight(960,577,1.6,1.04,'rgba(255,178,81,.52)');
    const wake=waves(stage,'rgba(246,223,166,.43)');
    return (a,t)=>{
      const sway=Math.sin(t*4.92);
      propAt(dancers,a===3?1137:1158,a===3?691:685,a===1||a===3,.091*sway, a===3?.83:1);
      const lean=ease(t,.43,3.12);
      propAt(guest,1095+9*lean,670,a===2,-.077*lean+.004*Math.sin(t*2));
      const reveal=ease(t,.42,3.19);
      propAt(oldcity,629,766,a===3&&reveal>.045,.005,.75+.25*reveal);
      dusk.material.opacity=a===3?.48*reveal:0;
      warm.visible=a!==3;warm.material.opacity=a===2?.44:.27;
      wake(t,a===3?.09:.22,.02);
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

