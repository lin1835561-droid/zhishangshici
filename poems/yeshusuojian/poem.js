/* 纸上山河 · 三年级上 · 夜书所见 */
(function(){
  const ASSETS={
  "base": "./poems/yeshusuojian/assets/base.webp",
  "mid": "./poems/yeshusuojian/assets/mid.webp",
  "yard": "./poems/yeshusuojian/assets/yard.webp",
  "traveler": "./poems/yeshusuojian/assets/traveler.webp",
  "kid_left": "./poems/yeshusuojian/assets/kid_left.webp",
  "kid_right": "./poems/yeshusuojian/assets/kid_right.webp",
  "kid_arm": "./poems/yeshusuojian/assets/kid_arm.webp",
  "cricket": "./poems/yeshusuojian/assets/cricket.webp",
  "leaf": "./poems/yeshusuojian/assets/leaf.webp"
};
  const VOICES={
  "夜书所见。叶绍翁。": "./poems/yeshusuojian/voice/title.mp3",
  "萧萧梧叶送寒声": "./poems/yeshusuojian/voice/line1.mp3",
  "江上秋风动客情": "./poems/yeshusuojian/voice/line2.mp3",
  "知有儿童挑促织": "./poems/yeshusuojian/voice/line3.mp3",
  "夜深篱落一灯明": "./poems/yeshusuojian/voice/line4.mp3",
  "萧萧梧叶送寒声。冷风吹过，枯黄的梧桐叶打着转落下来。": "./poems/yeshusuojian/voice/act1.mp3",
  "江上秋风动客情。江边的人裹紧衣服，望着远方想起了家。": "./poems/yeshusuojian/voice/act2.mp3",
  "知有儿童挑促织。两个小朋友拨了拨草，一只蟋蟀跳出来。": "./poems/yeshusuojian/voice/act3.mp3",
  "夜深篱落一灯明。夜深了，篱笆旁的一盏小灯还亮着。": "./poems/yeshusuojian/voice/act4.mp3",
  "看梧桐叶从高处转着圈儿落下来。冷风吹来了。": "./poems/yeshusuojian/voice/tour1.mp3",
  "秋风吹过江面。他把衣服裹紧，望着远处，想起了家。": "./poems/yeshusuojian/voice/tour2.mp3",
  "小朋友蹲在篱笆边，用草棍轻轻拨草。一只蟋蟀跳出来了！": "./poems/yeshusuojian/voice/tour3.mp3",
  "夜很深了。暖黄的小灯照亮了竹篱笆，也照亮了草丛。": "./poems/yeshusuojian/voice/tour4.mp3"
};
  const INFO={
  "id": "yeshusuojian",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "夜书所见",
  "author": "叶绍翁",
  "seal": "叶",
  "lines": [
    "萧萧梧叶送寒声",
    "江上秋风动客情",
    "知有儿童挑促织",
    "夜深篱落一灯明"
  ]
};
  const SAYS=[
  "萧萧梧叶送寒声。冷风吹过，枯黄的梧桐叶打着转落下来。",
  "江上秋风动客情。江边的人裹紧衣服，望着远方想起了家。",
  "知有儿童挑促织。两个小朋友拨了拨草，一只蟋蟀跳出来。",
  "夜深篱落一灯明。夜深了，篱笆旁的一盏小灯还亮着。"
];
  const STOPS=[
  [
    "leaves",
    "梧桐叶落了",
    "看梧桐叶从高处转着圈儿落下来。冷风吹来了。"
  ],
  [
    "traveler",
    "江边的人想家了",
    "秋风吹过江面。他把衣服裹紧，望着远处，想起了家。"
  ],
  [
    "cricket",
    "草里跳出一只蟋蟀",
    "小朋友蹲在篱笆边，用草棍轻轻拨草。一只蟋蟀跳出来了！"
  ],
  [
    "lantern",
    "篱笆旁亮着一盏灯",
    "夜很深了。暖黄的小灯照亮了竹篱笆，也照亮了草丛。"
  ]
];
  const MID='mid',GROUND=['#526077', '#394d66', '#29374b'];
  const POINTS=[[-0.45, 1.24, 0.21], [0.11, 0.83, 0.24], [0.4, 0.73, 0.23], [0.67, 1.13, 0.19]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.85,-.08],dist:[5.65,4.77],noFit:true},
    {pitch:0.121,yaw:0,target:[0.29,0.8,-.08],dist:[5.19,4.32],noFit:true},
    {pitch:0.112,yaw:0,target:[0.45,0.74,-.08],dist:[4.82,3.94],noFit:true},
    {pitch:0.103,yaw:0,target:[0.55,0.68,-.08],dist:[4.48,3.66],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[i],line:i,
    dur:[6.05,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,clamp,lerp,E}){
    const yard=paper('yard',W,H,1536);
    yard.position.set(0,H/2,.029);layers[0].holder.add(yard);
    const traveler=paper('traveler',.49,.93,770);
    traveler.geometry.translate(0,.453,0);stage.add(traveler);
    const children=[['kid_left',-.37,.32],['kid_right',.30,.35]].map(([key,x,y])=>{
      const joint=new T.Group();joint.position.set(x,y,.21);stage.add(joint);
      const body=paper(key,.61,.52,660);
      body.position.y=.24;body.position.z=-.007;joint.add(body);
            if(key==='kid_left'){
        const sleeve=new T.Group();
        sleeve.name='twig-arm-joint';sleeve.position.set(-.005,.215,-.016);
        const part=paper('kid_arm',.61,.52,660);
        part.position.set(.005,.025,0);sleeve.add(part);
        joint.add(sleeve);joint.userData.sleeve=sleeve;
        joint.userData.settleSleeve=E.limitPaperSleeve(sleeve,-0.19,0.19);
      }
      return joint;
    });
    const bug=paper('cricket',.215,.128,536);stage.add(bug);
    const leaves=Array.from({length:14},(_,i)=>{
      const leaf=paper('leaf',.095+(i%5)*.018,.099+(i%4)*.019,475,true);
      stage.add(leaf);return leaf;
    });
    const water=waves(stage,'rgba(162,200,216,.59)');
    const shine=painted(288,240,ctx=>{
      ctx.scale(1.2,1);
      const g=ctx.createRadialGradient(120,120,2,120,120,118);
      g.addColorStop(0,'rgba(255,233,150,.85)');g.addColorStop(.18,'rgba(255,206,107,.53)');
      g.addColorStop(.51,'rgba(255,172,67,.18)');g.addColorStop(1,'rgba(241,139,45,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,240,240);
    });
    const lamp=new T.Mesh(new T.PlaneGeometry(1.52,1.36),new T.MeshBasicMaterial({map:shine,
      transparent:true,depthWrite:false,toneMapped:false}));
    lamp.position.set(.80,1.17,.092);stage.add(lamp);
    return (act,t)=>{
      const home=act>=2;
      yard.visible=home;layers[1].mesh.visible=!home;
      traveler.visible=act===1;
      traveler.position.set(-.17-.035*ease(t,.37,1.49),.291,.18);
      traveler.rotation.z=-.014-.073*ease(t,.69,1.72)+.035*ease(t,2.16,3.58);
      const shiver=.013*Math.sin(t*10)*(1-ease(t,2.29,4.11));
      traveler.scale.set(1-.078*ease(t,.65,1.66)+shiver,1-.035*ease(t,.67,1.67),1);
      water(t,act===1?.66:act===0?.17:0,.12);
      for(let i=0;i<leaves.length;i++){
        const leaf=leaves[i],age=t-(i%8)*.315-(i>7?2.5:.24);
        const p=clamp(age/(2.0+(i%4)*.31),0,1);
        leaf.visible=!home&&age>0&&(act===0||i%3===0);
        leaf.position.set(-1.20+(i%7)*.18+.55*p+.11*Math.sin(p*8+i),
          lerp(1.88-(i%4)*.09,.21+(i%4)*.075,p),.12+(i%5)*.07);
        leaf.rotation.set(.64*Math.sin(p*9+i),p*8.4+i,.9*Math.sin(p*8.4+i));
        leaf.material.opacity=act===0?.96:.66;
      }
      const touch=act===2?(1-ease(t,2.22,2.75))*ease(t,.25,.75):0;
      children.forEach((child,i)=>{
        child.visible=act===2;
        child.rotation.z=(i?1:-1)*(.038+.056*Math.sin(7*t-i*.76))*touch;
        if(child.userData.sleeve){
          child.userData.sleeve.visible=touch>.24;
          child.userData.sleeve.rotation.z=.068*touch*Math.sin(t*7.6);
          child.userData.settleSleeve();
        }
      });
      const hopStart=t-1.85,k=clamp(hopStart/1.62,0,1);
      bug.visible=act===2&&hopStart>0;
      const hops=Math.abs(Math.sin(k*2.5*Math.PI))*(1-ease(k,.72,1));
      bug.position.set(lerp(-.28,-.074,k),.398+.43*hops,.38);
      bug.rotation.z=.23*Math.sin(k*6*Math.PI)*(1-k);
      lamp.visible=home;
      lamp.material.opacity=(act===3?lerp(.27,1,ease(t,.36,3.15)):.27)*(.952+.048*Math.sin(t*4.6));
      lamp.scale.setScalar(act===3?.88+.13*ease(t,.36,3.15):.77);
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

