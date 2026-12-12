/* 纸上山河 · 六年级下 · 马诗 */
(function(){
  const ASSETS={
  "base": "./poems/mashi/assets/base.webp",
  "mid": "./poems/mashi/assets/mid.webp",
  "crescent": "./poems/mashi/assets/crescent.webp",
  "horse": "./poems/mashi/assets/horse.webp",
  "bridle": "./poems/mashi/assets/bridle.webp",
  "dust": "./poems/mashi/assets/dust.webp",
  "trail_stride_0": "./poems/mashi/assets/rebuild/trail_stride_0.webp",
  "trail_stride_1": "./poems/mashi/assets/rebuild/trail_stride_1.webp",
  "trail_stride_2": "./poems/mashi/assets/rebuild/trail_stride_2.webp",
  "trail_stride_3": "./poems/mashi/assets/rebuild/trail_stride_3.webp"
};
  const VOICES={
  "马诗。李贺。": "./poems/mashi/voice/title.mp3",
  "大漠沙如雪": "./poems/mashi/voice/line1.mp3",
  "燕山月似钩": "./poems/mashi/voice/line2.mp3",
  "何当金络脑": "./poems/mashi/voice/line3.mp3",
  "快走踏清秋": "./poems/mashi/voice/line4.mp3",
  "大漠沙如雪。夜色里，月光照亮大片大漠，沙地白得像雪。": "./poems/mashi/voice/act1.mp3",
  "燕山月似钩。燕山上空的弯月，像一把弯弯的吴钩。吴钩是古代带弧形刀刃的兵器，让人想到边塞和战场。": "./poems/mashi/voice/act2.mp3",
  "何当金络脑。骏马什么时候才能戴上金饰的笼头，让人骑着它去驰骋？李贺借骏马写自己，盼着有人赏识，能施展本领。": "./poems/mashi/voice/act3.mp3",
  "快走踏清秋。骏马多想迎着秋风在沙地上飞奔。李贺借马说出自己的志向，盼着有一天能施展才干、建功立业。": "./poems/mashi/voice/act4.mp3",
  "夜色里，月光照亮大片大漠，沙地白得像雪。脚下仍然是细细的沙。": "./poems/mashi/voice/tour1.mp3",
  "吴钩是古代的一种弯刀。诗人把月牙比作吴钩，月色里便有了边塞征战的气息。": "./poems/mashi/voice/tour2.mp3",
  "金络脑是带金饰的马笼头。骏马等着被选中，李贺也盼着得到机会，施展自己的本领。": "./poems/mashi/voice/tour3.mp3",
  "马在清秋的大漠上跑得飞快。李贺借它说自己的愿望，盼能得到机会，到广阔的天地里施展本领。": "./poems/mashi/voice/tour4.mp3"
};
  const INFO={
  "id": "mashi",
  "title": "马诗",
  "author": "李贺",
  "seal": "贺",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "大漠沙如雪",
    "燕山月似钩",
    "何当金络脑",
    "快走踏清秋"
  ]
};
  const CUES=[
  "大漠沙如雪",
  "燕山月似钩",
  "何当金络脑",
  "快走踏清秋"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "大漠沙如雪。夜色里，月光照亮大片大漠，沙地白得像雪。",
  "燕山月似钩。燕山上空的弯月，像一把弯弯的吴钩。吴钩是古代带弧形刀刃的兵器，让人想到边塞和战场。",
  "何当金络脑。骏马什么时候才能戴上金饰的笼头，让人骑着它去驰骋？李贺借骏马写自己，盼着有人赏识，能施展本领。",
  "快走踏清秋。骏马多想迎着秋风在沙地上飞奔。李贺借马说出自己的志向，盼着有一天能施展才干、建功立业。"
];
  const STOPS=[
  [
    "act1",
    "月下白沙",
    "夜色里，月光照亮大片大漠，沙地白得像雪。脚下仍然是细细的沙。"
  ],
  [
    "act2",
    "燕山月如钩",
    "吴钩是古代的一种弯刀。诗人把月牙比作吴钩，月色里便有了边塞征战的气息。"
  ],
  [
    "act3",
    "等披金络脑",
    "金络脑是带金饰的马笼头。骏马等着被选中，李贺也盼着得到机会，施展自己的本领。"
  ],
  [
    "act4",
    "奔踏清秋",
    "马在清秋的大漠上跑得飞快。李贺借它说自己的愿望，盼能得到机会，到广阔的天地里施展本领。"
  ]
];
  const GROUND=[
  "#5c6268",
  "#8c8982",
  "#403e4a"
];
  const PIECES={
  "trail_stride_3": [0,0,543,400,271,398],

  "trail_stride_2": [0,0,543,429,271,427],

  "trail_stride_1": [0,0,543,433,271,431],

  "trail_stride_0": [0,0,543,450,271,448],

  "crescent": [
    83,
    58,
    444,
    465,
    264,
    266
  ],
  "horse": [
    526,
    37,
    991,
    458,
    758,
    445
  ],
  "bridle": [
    84,
    4,
    1397,
    996,
    740,
    982
  ],
  "gallop": [
    14,
    595,
    511,
    872,
    262,
    864
  ],
  "stride": [
    527,
    585,
    995,
    886,
    761,
    877
  ],
  "dust": [
    1030,
    682,
    1498,
    872,
    1264,
    779
  ]
};
  const POINTS=[
  [
    -0.03,
    0.729,
    0.32
  ],
  [
    0.275,
    1.325,
    0.32
  ],
  [
    -0.046,
    0.769,
    0.32
  ],
  [
    0.213,
    0.675,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.180,yaw:-0.050,target:[0.250,0.800,-.08],dist:[7.53,6.46],noFit:true},
    {pitch:0.083,yaw:0.047,target:[0.650,1.120,-.08],dist:[7.02,6.04],noFit:true},
    {pitch:0.090,yaw:-0.028,target:[0.470,0.780,-.08],dist:[6.04,5.17],noFit:true},
    {pitch:0.170,yaw:0.075,target:[0.490,0.650,-.08],dist:[5.58,4.86],noFit:true},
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
    function dust(count, color){
      return Array.from({length:count},()=>softOval(.36,.127,color,stage,3));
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
    function quiet(m,opacity){
      m.node.traverse(o=>{
        if(o.material){
          o.material.transparent=true;
          o.material.alphaTest=.035;
          o.material.depthWrite=false;
          o.material.opacity=opacity;
        }
      });
    }
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    const moonAccent=bLight(1181,181,'rgba(211,228,255,.67)',.65,.60),wild=model('horse',1.09,742,873,.212),dressed=model('bridle',1.09,742,873,.229);
    const running=['trail_stride_0','trail_stride_1','trail_stride_2','trail_stride_3'].map(key=>model(key,.465*PIECES[key][2]/PIECES[key][3],809,856,.225));
    const sand=fleet('dust',4,.125,.211),light=bLight(905,657,'rgba(196,216,249,.62)',2.23,1.40);
    const shine=bLight(856,557,'rgba(252,194,75,.67)',.78,.68);
    sand.forEach(m=>quiet(m,.25));
    const fadeHorse=(actor,opacity)=>{
      actor.node.traverse(part=>{
        if(!part.isMesh)return;
        part.material.transparent=true;
        part.material.alphaTest=.04;
        part.material.depthWrite=false;
        part.material.opacity=opacity;
      });
    };
    return (a,t)=>{
      const u=ease(t,.3,5.62),fit=ease(t,.66,2.72);
      moonAccent.material.opacity=a===1?.25+.49*u:0;
      light.material.opacity=a===0?.47+.39*u:.29;
      const xStand=a===0?485+88*u:a===1?655:738;
      const yStand=a===0?819-18*u:a===1?823:857;
      const zoom=a===0?.50:a===1?.70:1;
      const angle=-.02+.015*Math.sin(t*2.1);
      propAt(wild,xStand,yStand,a<=2&&fit<.995||a<2,angle,zoom);
      propAt(dressed,738,857,a===2&&fit>.005,angle,.96);
      fadeHorse(wild,a===2?1-fit:1);
      fadeHorse(dressed,fit);
      shine.material.opacity=a===2?.79*Math.sin(Math.PI*.90*fit):0;
      const k=Math.floor(t*10.5)%4,x=474+625*u,y=866-37*u-(k===3?13:0);
      running.forEach((m,i)=>propAt(m,x,y,a===3&&i===k,.014*Math.sin(t*8.72),1-.17*u));
      shimmer(sand,t,a===3,[x-245,y-19],[-80,27],.015,.52);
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

