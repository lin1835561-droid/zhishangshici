/* 纸上山河 · 二年级上 · 小儿垂钓 */
(function(){
  const ASSETS={
  "base": "./poems/chuidiao/assets/base.webp",
  "moss_stone": "./poems/chuidiao/assets/moss_stone.webp",
  "grass_front": "./poems/chuidiao/assets/grass_front.webp",
  "traveler": "./poems/chuidiao/assets/traveler.webp",
  "fish_body": "./poems/chuidiao/assets/fish_body.webp",
  "fish_tail": "./poems/chuidiao/assets/fish_tail.webp",
  "fishing_rest": "./poems/chuidiao/assets/fishing_rest.webp",
  "fishing_act": "./poems/chuidiao/assets/fishing_act.webp"
};
  const VOICES={
  "小儿垂钓。胡令能。": "./poems/chuidiao/voice/title.mp3",
  "蓬头稚子学垂纶": "./poems/chuidiao/voice/line1.mp3",
  "侧坐莓苔草映身": "./poems/chuidiao/voice/line2.mp3",
  "路人借问遥招手": "./poems/chuidiao/voice/line3.mp3",
  "怕得鱼惊不应人": "./poems/chuidiao/voice/line4.mp3",
  "蓬头稚子学垂纶。头发乱蓬蓬的小娃，正拿着竹竿学钓鱼。": "./poems/chuidiao/voice/act1.mp3",
  "侧坐莓苔草映身。他侧坐在青苔石上，绿草挡住了半个身子。": "./poems/chuidiao/voice/act2.mp3",
  "路人借问遥招手。叔叔来问路，他远远摆手，请叔叔轻一点。": "./poems/chuidiao/voice/act3.mp3",
  "怕得鱼惊不应人。小鱼游到钩边了，他怕吓跑小鱼，没有说话。": "./poems/chuidiao/voice/act4.mp3",
  "看，头发乱蓬蓬的小娃拿着长竹竿。细线垂进水里，红浮漂轻轻点头。": "./poems/chuidiao/voice/tour1.mp3",
  "小娃侧坐在青苔石上，草在身前轻轻摇。他看着浮漂，小鱼也游近了。": "./poems/chuidiao/voice/tour2.mp3",
  "路上的叔叔停下来问路。小娃一只手稳住鱼竿，另一只手在远处摆一摆，请叔叔轻一点。": "./poems/chuidiao/voice/tour3.mp3",
  "红鱼摆着尾巴游到钩旁，轻轻一碰，浮漂就往下点一下。小娃忍住没说话，怕把它吓跑。": "./poems/chuidiao/voice/tour4.mp3"
};
  const META={...{"id":"chuidiao","title":"小儿垂钓","author":"胡令能","seal":"胡","grade":"二年级上","gradeNum":2},lines:["蓬头稚子学垂纶","侧坐莓苔草映身","路人借问遥招手","怕得鱼惊不应人"],
    pose:{pitch:.18,yaw:0,target:[0,.79,-.15],dist:[5.49,4.65]},
    light:{key:0xffeccb,keyI:1.05,keyPos:[-1.1,3.6,2.2],hemiSky:0xd9ede2,hemiGnd:0x557368,
      hemiI:1.1,fill:0xe6eed0,fillI:.43,rim:0xffedc6,rimI:.32},hasTour:true};
  const STOPS=[
  [
    "rod",
    "小娃学钓鱼",
    "看，头发乱蓬蓬的小娃拿着长竹竿。细线垂进水里，红浮漂轻轻点头。"
  ],
  [
    "grass",
    "绿草遮着小娃",
    "小娃侧坐在青苔石上，草在身前轻轻摇。他看着浮漂，小鱼也游近了。"
  ],
  [
    "wave",
    "叔叔来了，小娃摆摆手",
    "路上的叔叔停下来问路。小娃一只手稳住鱼竿，另一只手在远处摆一摆，请叔叔轻一点。"
  ],
  [
    "fish",
    "轻一点，小鱼要来啦",
    "红鱼摆着尾巴游到钩旁，轻轻一碰，浮漂就往下点一下。小娃忍住没说话，怕把它吓跑。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.36,say:"蓬头稚子学垂纶。头发乱蓬蓬的小娃，正拿着竹竿学钓鱼。",
      pose:{pitch:.18,yaw:0,target:[0,.79,-.16],dist:[5.47,4.69],noFit:true}},
    {name:META.lines[1],line:1,dur:6.42,say:"侧坐莓苔草映身。他侧坐在青苔石上，绿草挡住了半个身子。",
      pose:{pitch:.177,yaw:0,target:[.12,.74,-.21],dist:[4.86,4.04],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"路人借问遥招手。叔叔来问路，他远远摆手，请叔叔轻一点。",
      pose:{pitch:.145,yaw:0,target:[-.16,.80,-.25],dist:[4.49,3.70],noFit:true}},
    {name:META.lines[3],line:3,dur:6.58,say:"怕得鱼惊不应人。小鱼游到钩边了，他怕吓跑小鱼，没有说话。",
      pose:{pitch:.20,yaw:0,target:[-.035,.85,-.15],dist:[4.12,3.43],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-(act===2?.70:.40),...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.92,H=W*2/3,REF_Z=-.55;
  const SEAT=[258,270], ROAD_START=[77,181],ROAD_STOP=[109,311], FLOAT=[483,347];
  const FISHING_TIPS=[[0.50124375,0.38441250000000005],[0.5087812500000001,0.38818125]];
  const FISH={bounds:[375,122,750,378],nose:[384,252],joint:[600,252],unit:.00082};
  const X=x=>W*(x/768-.5),Y=y=>H*(1-y/512);
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:chuidiao';book.add(root);
    const maps=new Map();
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      if(!maps.has(key)) maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      return new T.Mesh(geo,new T.MeshBasicMaterial({map:maps.get(key),
        side:T.DoubleSide,alphaTest:.28,toneMapped:false}));
    }
    const layers=[{key:'base',z:-.73,delay:.012},{key:'moss_stone',z:-.55,delay:.069},
      {key:'grass_front',z:-.23,delay:.126}].map(def=>{
      const geo=new T.PlaneGeometry(W,H,24,18);
      geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      mesh.name='chuidiao:'+def.key;
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF_Z-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);l.holder.scale.set(k,k,1);
      }
    }
    const edge=layers[2].mesh.geometry.attributes.position,edgeRest=edge.array.slice();
    function ink(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    function effect(w,h,map,geo=new T.PlaneGeometry(w,h)){
      const m=new T.Mesh(geo,new T.MeshBasicMaterial({map,
        side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false}));
      root.add(m);return m;
    }
    function show(m,value,ready){
      m.visible=ready&&value>.012;m.material.opacity=value;
    }

    const boy=new T.Group();boy.name='chuidiao:boy';root.add(boy);
    const restPose=paper('fishing_rest',1.26,1.26,840);
    const actionPose=paper('fishing_act',1.26,1.26,840);
    restPose.position.set(0,1.26*0.12,.015);
    actionPose.position.copy(restPose.position);
    boy.add(restPose,actionPose);
    const pose=E.wholePaperPose(restPose,actionPose);
    const traveler=new T.Group();
    traveler.name='chuidiao:traveler';
    root.add(traveler);
    const walker=paper('traveler',.44,.64,720,new T.PlaneGeometry(.44,.64,12,24));
    const walkerRest=walker.geometry.attributes.position.array.slice();
    walker.position.y=.32;
    traveler.add(walker);

    const floatMap=ink(64,124,ctx=>{
      ctx.save();ctx.translate(32,61);ctx.rotate(.17);
      const g=ctx.createLinearGradient(-17,0,18,0);
      g.addColorStop(0,'#7f281f');g.addColorStop(.50,'#ed6648');g.addColorStop(1,'#bb4030');
      ctx.fillStyle='#513c32';ctx.fillRect(-2,-49,4,99);
      ctx.fillStyle=g;
      ctx.beginPath();ctx.ellipse(0,0,16,31,0,0,Math.PI*2);ctx.fill();
      ctx.save();ctx.clip();ctx.fillStyle='#f5e5bc';ctx.fillRect(-18,3,36,13);ctx.restore();
      ctx.fillStyle='rgba(255,235,198,.67)';
      ctx.beginPath();ctx.ellipse(-5,-13,4,12,-.19,0,Math.PI*2);ctx.fill();ctx.restore();
    });
    const float=effect(.067,.126,floatMap);
    float.name='chuidiao:float';
    const ringMap=ink(128,128,ctx=>{
      const g=ctx.createRadialGradient(64,64,30,64,64,62);
      g.addColorStop(0,'rgba(230,253,219,0)');
      g.addColorStop(.49,'rgba(234,252,228,.84)');
      g.addColorStop(.66,'rgba(218,250,222,.32)');
      g.addColorStop(1,'rgba(218,250,222,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
    });
    const rings=Array.from({length:3},()=>effect(.28,.068,ringMap));

    const lineTexture=ink(8,32,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,32);
      g.addColorStop(0,'transparent');g.addColorStop(.28,'rgba(63,80,67,.72)');
      g.addColorStop(.51,'rgba(239,232,186,.92)');g.addColorStop(.74,'rgba(122,138,106,.69)');
      g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,8,32);
    });
    const SEG=24;
    const line=effect(1,1,lineTexture,new T.PlaneGeometry(1,1,SEG,1));
    line.frustumCulled=false;line.name='chuidiao:line';
    const leader=effect(1,1,lineTexture,new T.PlaneGeometry(1,1,SEG,1));
    leader.frustumCulled=false;leader.name='chuidiao:leader';
    const hookPath=new T.CatmullRomCurve3([
      new T.Vector3(0,.019,0),new T.Vector3(0,-.007,0),new T.Vector3(.008,-.021,0),
      new T.Vector3(.023,-.014,0),new T.Vector3(.026,-.002,0)
    ]);
    const hook=new T.Mesh(new T.TubeGeometry(hookPath,14,.0039,5,false),
      new T.MeshBasicMaterial({color:0x5e694c,toneMapped:false}));
    hook.name='chuidiao:hook';root.add(hook);
    const rodTop=new T.Vector3(),floatPoint=new T.Vector3(),hookPoint=new T.Vector3();
    function ribbon(m,start,end,bow,half){
      const p=m.geometry.attributes.position;
      for(let i=0;i<=SEG;i++){
        const f=i/SEG;
        const x=lerp(start.x,end.x,f)+bow*Math.sin(Math.PI*f);
        const y=lerp(start.y,end.y,f),z=lerp(start.z,end.z,f);
        p.setXYZ(i,x-half,y,z);p.setXYZ(i+SEG+1,x+half,y,z);
      }
      p.needsUpdate=true;
    }

    const fish=new T.Group();
    fish.name='chuidiao:fish';root.add(fish);
    const {bounds:[fl,ft,fr,fb],nose:[fnx,fny],joint:[fjx,fjy],unit:fu}=FISH;
    const fw=(fr-fl)*fu,fh=(fb-ft)*fu,fmx=((fl+fr)/2-fnx)*fu,fmy=(fny-(ft+fb)/2)*fu;
    const fbody=paper('fish_body',fw,fh,540),ftail=paper('fish_tail',fw,fh,540);
    const tail=new T.Group();tail.name='chuidiao:tail';
    tail.position.set((fjx-fnx)*fu,(fny-fjy)*fu,0);
    fbody.position.set(fmx,fmy,.012);
    ftail.position.set(fmx-tail.position.x,fmy-tail.position.y,0);
    tail.add(ftail);fish.add(tail,fbody);
    const causticMap=ink(216,122,ctx=>{
      const gradient=ctx.createRadialGradient(108,61,1,108,61,60);
      gradient.addColorStop(0,'rgba(110,218,188,.39)');
      gradient.addColorStop(.47,'rgba(112,216,183,.22)');
      gradient.addColorStop(1,'rgba(119,225,189,0)');
      ctx.save();ctx.scale(1.74,1);ctx.translate(-46,0);
      ctx.fillStyle=gradient;ctx.fillRect(0,0,216,122);ctx.restore();
      ctx.globalCompositeOperation='source-atop';
      ctx.lineWidth=1.7;
      for(let j=0;j<4;j++){
        ctx.beginPath();ctx.moveTo(32,j*22+18);
        ctx.bezierCurveTo(68,j*22+32,148,j*22-2,182,j*22+12);
        ctx.strokeStyle='rgba(184,248,212,.21)';ctx.stroke();
      }
    });
    const water=effect(.99,.42,causticMap);
    water.name='chuidiao:water';water.renderOrder=3;

    const focus=[[.75,.46,-.15],[-.27,.73,-.13],[-.50,1.00,-.17],[.77,.40,-.14]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,started=0;
    function ease(t,a,b){
      const v=clamp((t-a)/(b-a),0,1);return v*v*(3-2*v);
    }
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i;started=now;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!opt.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1050,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,activeAct),t=STILL?3.7:Math.max(0,(now-started)/1000);
      const ready=layers[2].p>.64;
      const seatBias=act===1?.009*Math.sin(t*1.3):0;
      boy.visible=ready;boy.position.set(X(SEAT[0]),Y(SEAT[1])+seatBias,-.38);
      const up=act===2?ease(t,.84,1.47)*(1-ease(t,3.2,4.06)):0;
      pose(up);
      const bite=act===3?
        Math.sin(Math.PI*ease(t,3.74,4.34))+.61*Math.sin(Math.PI*ease(t,4.65,5.31)):0;
      boy.rotation.z=(act===0?.009:.005)*Math.sin(t*3.3)+.008*bite;
      rodTop.set(lerp(FISHING_TIPS[0][0],FISHING_TIPS[1][0],up),
        lerp(FISHING_TIPS[0][1],FISHING_TIPS[1][1],up),.016);
      boy.localToWorld(rodTop);root.worldToLocal(rodTop);
      const impactX=X(FLOAT[0]),impactY=Y(FLOAT[1]);
      floatPoint.set(impactX+.014*Math.sin(t*1.7),impactY+.015*Math.sin(t*3.15)-bite*.075,-.29);
      hookPoint.set(floatPoint.x+.030,floatPoint.y-.177-.019*bite,-.285);
      ribbon(line,rodTop,floatPoint,.048+.016*Math.sin(t*1.32),.0053);
      ribbon(leader,floatPoint,hookPoint,-.011,.0038);
      show(line,.95,ready);
      show(leader,act>=1?.79:.32,ready);
      float.position.copy(floatPoint);float.rotation.z=.10*Math.sin(t*3)-bite*.14;
      show(float,1,ready);
      hook.position.copy(hookPoint);hook.visible=ready&&act>=1;
      rings.forEach((m,i)=>{
        const p=(t*.66+i*.326)%1;m.scale.setScalar(.43+p*1.15+bite*.32);
        m.position.set(impactX+.013*Math.sin(t*1.7),impactY-.016,-.275);
        show(m,(1-p)*(.30+.54*bite),ready);
      });

      const walk=act===2?ease(t,.12,2.88):1;
      const step=act===2?Math.sin(t*7.75)*(1-ease(t,2.16,2.87)):0;
      const lean=act===2?ease(t,2.29,3.68)*(1-.44*ease(t,4.8,5.78)):.36;
      traveler.position.set(X(lerp(ROAD_START[0],ROAD_STOP[0],walk)),
        Y(lerp(ROAD_START[1],ROAD_STOP[1],walk))+.023*Math.abs(step),-.42);
      traveler.scale.setScalar(lerp(.59,1,walk));
      traveler.rotation.z=-.145*lean+.045*step;
      traveler.visible=ready&&act>=2;
      for(let i=0;i<walker.geometry.attributes.position.count;i++){
        const p=walkerRest[i*3],q=walkerRest[i*3+1],hem=1-ease(q,-.366,-.105);
        walker.geometry.attributes.position.setXY(i,p+.034*step*hem,q+.037*(p/.33)*step*hem);
      }
      walker.geometry.attributes.position.needsUpdate=true;
      const grassSway=(act===1?.038:.018)*Math.sin(t*(act===1?2.6:1.65));
      for(let i=0;i<edge.count;i++){
        const x=edgeRest[3*i],y=edgeRest[3*i+1],v=y/H;
        const blade=ease(v,.09,.34)*(1-ease(v,.43,.58));
        const aroundSeat=ease(x,-.94,-.76)*(1-ease(x,-.15,.12));
        edge.setXY(i,x+blade*grassSway,y+blade*(grassSway*.31+.088*aroundSeat));
      }
      edge.needsUpdate=true;

      const swim=act===1?ease(t,.49,4.95):act===2?.50:act===3?ease(t,.16,3.54):0;
      const ping=act===3?.015*Math.sin(t*17)*bite:0;
      fish.position.set(hookPoint.x+lerp(act===3?.34:.50,act===3?.024:.24,swim)+ping,
        hookPoint.y-.046-.051*(1-swim)+.018*Math.sin(t*3.1)+.048*bite,hookPoint.z-.012);
      fish.rotation.z=.065*Math.sin(t*2.7)+.10*bite;
      fish.visible=ready&&act>=1&&(act!==1||t>.24);
      tail.rotation.z=.17*Math.sin(t*(act===3?10.5:8.4));
      tail.rotation.y=.44*Math.sin(t*(act===3?10.5:8.4));
      water.position.set(impactX+.27+.026*Math.sin(t*1.78),impactY-.153,-.249);
      show(water,act===3?.82:act>0?.60:0,ready);
      spots.forEach((p,i)=>{p.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      dispose(){
        const tex=new Set(),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) tex.add(o.material.map);
        });
        geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());tex.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h*.58);
      g.addColorStop(0,'#b89e67');g.addColorStop(.28,'#94a673');g.addColorStop(.50,'#399c90');g.addColorStop(1,'#16878f');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2160;i++){
        ctx.fillStyle=i%3?'rgba(228,248,208,.13)':'rgba(26,95,65,.09)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,17),E.rnd(.6,1.8));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('chuidiao',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
