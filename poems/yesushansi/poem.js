/* 纸上山河 · 二年级上 · 夜宿山寺 */
(function(){
  const ASSETS={
  "poet_rest": "./poems/yesushansi/assets/poet_rest.webp",
  "base": "./poems/yesushansi/assets/base.webp",
  "cloud_waist": "./poems/yesushansi/assets/cloud_waist.webp",
  "temple_tower": "./poems/yesushansi/assets/temple_tower.webp",
  "poet_body": "./poems/yesushansi/assets/poet_body.webp",
  "poet_arm": "./poems/yesushansi/assets/poet_arm.webp",
  "poet_hush": "./poems/yesushansi/assets/poet_hush.webp",
  "star_a": "./poems/yesushansi/assets/star_a.webp",
  "star_b": "./poems/yesushansi/assets/star_b.webp",
  "celestials": "./poems/yesushansi/assets/celestials.webp",
  "balustrade": "./poems/yesushansi/assets/balustrade.webp"
};
  const VOICES={
  "夜宿山寺。李白。": "./poems/yesushansi/voice/title.mp3",
  "危楼高百尺": "./poems/yesushansi/voice/line1.mp3",
  "手可摘星辰": "./poems/yesushansi/voice/line2.mp3",
  "不敢高声语": "./poems/yesushansi/voice/line3.mp3",
  "恐惊天上人": "./poems/yesushansi/voice/line4.mp3",
  "危楼高百尺。你看，这座楼比山腰的云还高。": "./poems/yesushansi/voice/act1.mp3",
  "手可摘星辰。楼高得好像踮起脚一伸手，就能摸到天上的星星。": "./poems/yesushansi/voice/act2.mp3",
  "不敢高声语。嘘，他把手指贴到嘴边，不敢大声说话。": "./poems/yesushansi/voice/act3.mp3",
  "恐惊天上人。李白想象天上的神仙也许正睡着，怕大声说话吵醒他们。": "./poems/yesushansi/voice/act4.mp3",
  "从山脚顺着灯笼往上看。云绕在楼的半截，楼顶还在云的上面。": "./poems/yesushansi/voice/tour1.mp3",
  "楼实在太高了。李白夸张地说，好像踮起脚伸伸手，就能摸到天上的星星。": "./poems/yesushansi/voice/tour2.mp3",
  "李白收回手，把一根手指竖在嘴边。他看着天上，悄悄不说话。": "./poems/yesushansi/voice/tour3.mp3",
  "李白想象天上的神仙也许正睡着，所以他连说话都轻轻的，生怕把他们吵醒。": "./poems/yesushansi/voice/tour4.mp3"
};
  const INFO={
  "id": "yesushansi",
  "title": "夜宿山寺",
  "author": "李白",
  "seal": "白",
  "grade": "二年级上",
  "gradeNum": 2,
  "lines": [
    "危楼高百尺",
    "手可摘星辰",
    "不敢高声语",
    "恐惊天上人"
  ]
};
  const SAYS=[
  "危楼高百尺。你看，这座楼比山腰的云还高。",
  "手可摘星辰。楼高得好像踮起脚一伸手，就能摸到天上的星星。",
  "不敢高声语。嘘，他把手指贴到嘴边，不敢大声说话。",
  "恐惊天上人。李白想象天上的神仙也许正睡着，怕大声说话吵醒他们。"
];
  const STOPS=[
  [
    "height",
    "山寺高过了云",
    "从山脚顺着灯笼往上看。云绕在楼的半截，楼顶还在云的上面。"
  ],
  [
    "reach",
    "楼高得仿佛能摸到星星",
    "楼实在太高了。李白夸张地说，好像踮起脚伸伸手，就能摸到天上的星星。"
  ],
  [
    "hush",
    "嘘，轻一点",
    "李白收回手，把一根手指竖在嘴边。他看着天上，悄悄不说话。"
  ],
  [
    "sleep",
    "想象神仙正在睡觉",
    "李白想象天上的神仙也许正睡着，所以他连说话都轻轻的，生怕把他们吵醒。"
  ]
];
  const META={...INFO,pose:{pitch:.135,yaw:0,target:[0,.92,-.20],dist:[5.63,4.79]},
    light:{key:0xffdcb2,keyI:.94,keyPos:[-1.1,3.6,2.4],hemiSky:0xc0cdec,hemiGnd:0x474e5d,
      hemiI:.96,fill:0xd4e0f4,fillI:.55,rim:0xffdcba,rimI:.51},hasTour:true};
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:SAYS[0],
      pose:{pitch:.135,yaw:0,target:[-.19,.92,-.20],dist:[5.63,4.79],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:SAYS[1],
      pose:{pitch:.065,yaw:0,target:[-.10,1.31,-.20],dist:[4.91,4.12],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:SAYS[2],
      pose:{pitch:.052,yaw:0,target:[-.18,1.32,-.20],dist:[4.47,3.68],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:SAYS[3],
      pose:{pitch:.028,yaw:0,target:[.15,1.40,-.20],dist:[4.03,3.34],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.47,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.95,H=W*2/3,ALIGN_Z=-.55;
  const X=x=>W*(x/768-.5),Y=y=>H*(1-y/512);
  const SHOULDER=[155,154], TOES=[201,491], FINGER=[296,21];
  const POET_BOUNDS=[59,10,309,496], UNIT=.00133;
  const PLATFORM=[319,253];

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:yesushansi';book.add(root);
    function ease(t,a,b){
      const x=clamp((t-a)/(b-a),0,1);
      return x*x*(3-2*x);
    }
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      const mat=new T.MeshBasicMaterial({map:texFromImage(ASSETS[key],w,h,false,res),
        side:T.DoubleSide,alphaTest:.39,toneMapped:false});
      const m=new T.Mesh(geo,mat);m.name='yesushansi:'+key;
      return m;
    }
    const layers=[
      {key:'base',z:-.77,delay:.01},{key:'cloud_waist',z:-.66,delay:.062},
      {key:'temple_tower',z:-.50,delay:.118}
    ].map(def=>{
      const geo=new T.PlaneGeometry(W,H);geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      return {def,mesh,holder,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(ALIGN_Z-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);l.holder.scale.set(k,k,1);
      }
    }
    function halo(rgb){
      const c=newCanvas(128,128),ctx=c.getContext('2d');
      const g=ctx.createRadialGradient(64,64,2,64,64,63);
      g.addColorStop(0,'rgba('+rgb+',.81)');
      g.addColorStop(.32,'rgba('+rgb+',.34)');
      g.addColorStop(1,'rgba('+rgb+',0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
      return canvasTex(c);
    }
    function haze(w,h,map,blend=T.NormalBlending){
      return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,transparent:true,opacity:0,depthWrite:false,blending:blend,toneMapped:false}));
    }
    const tower=layers[2].mesh;
    const cloudPaper=layers[1].mat;
    cloudPaper.transparent=true;
    cloudPaper.depthWrite=false;
    cloudPaper.alphaTest=.025;
    const terraceWidth=.82,terraceHeight=terraceWidth*239/1250;
    const terraceTop=paper('balustrade',terraceWidth,terraceHeight,1100);
    terraceTop.position.set(X(312),Y(PLATFORM[1])+.004,.009);
    tower.add(terraceTop);
    // Use the sky paper's top edge to continue the navy sky into the close shots.
    const sky=layers[0].mesh;
    const skyHeight=.55;
    const skyGeometry=new T.PlaneGeometry(W,skyHeight);
    const uv=skyGeometry.attributes.uv;
    for(let i=0;i<uv.count;i++) uv.setY(i,1-uv.getY(i)*.067);
    const skyAbove=new T.Mesh(skyGeometry,sky.material);
    skyAbove.position.set(0,H+skyHeight/2-.0007,0);
    sky.add(skyAbove);
    const amber=halo('255,179,60');
    const lamps=[[138,171,.145],[234,188,.148],[188,325,.114],[265,313,.098],[264,435,.110]].map(([x,y,size])=>{
      const m=haze(size,size*1.06,amber,T.AdditiveBlending);
      m.position.set(X(x),Y(y),.015);tower.add(m);return m;
    });

    const poet=new T.Group();poet.name='yesushansi:poet';tower.add(poet);
    const [left,top,right,bottom]=POET_BOUNDS;
    const px=x=>(x-TOES[0])*UNIT,py=y=>(TOES[1]-y)*UNIT;
    const width=(right-left)*UNIT,height=(bottom-top)*UNIT;
    const imgX=px((left+right)/2),imgY=py((top+bottom)/2);
    const body=paper('poet_body',width,height,992);
    body.position.set(imgX,imgY,.017);
    const arm=paper('poet_arm',width,height,992);
    const joint=new T.Group();joint.name='yesushansi:shoulder';
    joint.position.set(px(SHOULDER[0]),py(SHOULDER[1]),.010);
    arm.position.set(imgX-joint.position.x,imgY-joint.position.y,0);
    joint.add(arm);poet.add(joint,body);
    const settleSleeve=E.limitPaperSleeve(joint,-0.27,0.16);
    const rest=paper('poet_rest',height*385/1100,height,992);
    rest.position.set(-.018,height/2,.020);poet.add(rest);
    const hush=paper('poet_hush',width,height,992);
    hush.position.set(imgX,imgY,.024);poet.add(hush);
    const finger=new T.Vector3(px(FINGER[0])-joint.position.x,py(FINGER[1])-joint.position.y,0);
    const fingertip=new T.Vector3();
    const heelShade=haze(.24,.045,halo('49,19,16'));
    heelShade.position.set(X(PLATFORM[0])-.02,Y(PLATFORM[1])+.004,.029);
    tower.add(heelShade);
    const starMap=halo('255,213,106');
    const gold=haze(.46,.46,starMap,T.AdditiveBlending);
    gold.name='yesushansi:contact-glow';tower.add(gold);
    const stars=[
      {key:'star_a',x:0,y:0,w:.214},
      {key:'star_b',x:.63,y:1.81,w:.105},
      {key:'star_b',x:.32,y:1.96,w:.089}
    ].map(({key,x,y,w},i)=>{
      const star=paper(key,w,w*(i?.96:.94),505);
      const soft=haze(w*1.78,w*1.78,starMap,T.AdditiveBlending);
      const holder=new T.Group();holder.position.set(x,y,.115);
      star.position.z=.012;holder.add(star,soft);tower.add(holder);
      return {holder,star,soft};
    });

    const sleeping=paper('celestials',.86,.594,1040);
    sleeping.name='yesushansi:celestials';
    sleeping.material.transparent=true;
    sleeping.material.depthWrite=false;
    sleeping.material.alphaTest=.035;
    tower.add(sleeping);
    const dreamLight=haze(1.20,.87,halo('125,165,224'),T.AdditiveBlending);
    tower.add(dreamLight);
    const twinkleMap=halo('198,217,252');
    const twinkles=[[81,58],[181,49],[307,52],[510,51],[556,81],[635,53],[709,21],[705,143],
      [488,178],[591,200],[637,246],[735,243],[553,283],[441,119],[386,86],[67,142],[696,61],
      [503,115],[340,126],[607,113],[645,168],[455,204],[748,95]]
      .map(([x,y],i)=>{
        const sp=new T.Sprite(new T.SpriteMaterial({map:twinkleMap,transparent:true,depthWrite:false}));
        sp.position.set(X(x),Y(y),.04);sp.scale.setScalar(i%4?.018:.031);tower.add(sp);
        return sp;
      });
    const spotsMap={};
    const points=[[-.65,1.55,-.20],[.06,1.71,-.20],[.00,1.4,-.20],[.63,1.77,-.22]];
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...points[act]);sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,started=0,visibleAt=null;
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i;started=now;visibleAt=null;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!opt.instant&&!STILL&&!first){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1070,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,activeAct),ready=layers[2].p>.69;
      if(ready&&visibleAt===null) visibleAt=now;
      const t=STILL?[3.1,3.35,4.45,5.2][act]:Math.max(0,(now-(visibleAt??started))/1000);
      skyAbove.visible=ready&&act>0;
      layers[1].mesh.position.x=.093*Math.sin(.52*t-.29);
      layers[1].mesh.position.y=.011*Math.sin(.59*t);
      lamps.forEach((m,i)=>{
        m.visible=ready;m.material.opacity=(act===0?.51:.31)+.12*Math.sin(2.05*t+i*1.39);
      });
      twinkles.forEach((m,i)=>{
        m.visible=ready;m.material.opacity=(act>=2?.24:.42)*(.63+.36*Math.sin(.93*t+i*2.24));
      });

      const reaching=act===1, retracting=act===2;
      const extension=reaching?ease(t,.58,2.85)*(1-ease(t,4.32,5.47)):0;
      const shushing=(retracting&&t>1.02&&t<4.44)||(act===3&&t>.74&&t<4.55);
      const touching=reaching&&t>1.10&&t<5.02;
      const pitch=shushing?-.017*Math.sin(t*1.32):-.094*extension;
      poet.position.set(X(PLATFORM[0]),Y(PLATFORM[1]),.061);
      poet.rotation.z=pitch;
      poet.visible=ready&&act>=1;
      body.visible=joint.visible=touching;
      rest.visible=!touching&&!shushing;
      hush.visible=shushing;
      joint.rotation.z=.055+.019*Math.sin(t*2.6);
      settleSleeve();
      heelShade.visible=poet.visible;heelShade.material.opacity=.42-.13*extension;
      heelShade.scale.setScalar(1-.11*extension);
      poet.updateMatrix();joint.updateMatrix();
      fingertip.copy(finger).applyMatrix4(joint.matrix).applyMatrix4(poet.matrix);

      // Leave the star suspended until the fingertips meet its lower point.
      const strike=ease(t,2.67,3.02)*(1-ease(t,3.20,4.70));
      const ring=reaching?strike:0;
      const quiet=act>=2;
      const goal=new T.Vector2(X(PLATFORM[0])+.184,Y(PLATFORM[1])+.714);
      const grab=stars[0];
      const lock=touching?ease(t,2.62,2.94)*(1-ease(t,3.45,4.32)):0;
      grab.holder.position.x=lerp(goal.x,fingertip.x+.010,lock)+.020*ring*Math.sin(t*9);
      grab.holder.position.y=lerp(goal.y,fingertip.y+.086,lock)+.024*ring*Math.sin(t*7);
      grab.star.rotation.z=.068*Math.sin(t*1.54)+ring*.20*Math.sin((t-2.69)*12);
      grab.holder.scale.setScalar(1+.15*ring);
      gold.position.set(grab.holder.position.x,grab.holder.position.y,.117);
      gold.material.opacity=.54*ring;gold.visible=ready&&reaching&&ring>.01;
      stars.forEach(({holder,star,soft},i)=>{
        holder.visible=ready&&(act===1||(i>0&&quiet));
        if(i){
          star.rotation.z=(i-1.5)*.22+.095*Math.sin(t*.91+i);
          star.scale.setScalar(1+.061*Math.sin(t*1.4+i));
        }
        soft.material.opacity=(i?.17:.29)+.066*Math.sin(t*1.70+i);
      });
      const reveal=act===3?ease(t,.53,3.64):0;
      sleeping.visible=ready&&reveal>.01;
      sleeping.material.opacity=reveal;
      sleeping.position.set(X(491)+.017*Math.sin(t*.74),Y(103)+.024*Math.sin(t*1.13)+.065*reveal,.121);
      sleeping.rotation.z=.025*Math.sin(t*.79);
      sleeping.scale.setScalar(.88+.12*reveal);
      dreamLight.position.copy(sleeping.position);dreamLight.position.z=.079;
      dreamLight.visible=sleeping.visible;
      dreamLight.material.opacity=.41*reveal;
      spots.forEach((m,i)=>{m.visible=ready&&act===i;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      dispose(){
        const maps=new Set(),mats=new Set(),geos=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) maps.add(o.material.map);
        });
        geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());maps.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#394256');g.addColorStop(.34,'#2b3b54');
      g.addColorStop(.76,'#192c43');g.addColorStop(1,'#18263b');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2360;i++){
        ctx.fillStyle=i%3?'rgba(213,219,234,.12)':'rgba(12,20,36,.19)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,22),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('yesushansi',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

