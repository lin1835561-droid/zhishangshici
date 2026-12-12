/* 纸上山河 · 一年级下 · 池上 */
(function(){
  const ASSETS={
  "base": "./poems/chishang/assets/base.webp",
  "lotus_mid": "./poems/chishang/assets/lotus_mid.webp",
  "reed_front": "./poems/chishang/assets/reed_front.webp",
  "boat_kid_body": "./poems/chishang/assets/boat_kid_body.webp",
  "kid_pole_arm": "./poems/chishang/assets/kid_pole_arm.webp",
  "kid_pick_body": "./poems/chishang/assets/kid_pick_body.webp",
  "white_lotus": "./poems/chishang/assets/white_lotus.webp",
  "duckweed_a": "./poems/chishang/assets/duckweed_a.webp",
  "duckweed_b": "./poems/chishang/assets/duckweed_b.webp"
};
  const VOICES={
  "池上。白居易。": "./poems/chishang/voice/title.mp3",
  "小娃撑小艇": "./poems/chishang/voice/line1.mp3",
  "偷采白莲回": "./poems/chishang/voice/line2.mp3",
  "不解藏踪迹": "./poems/chishang/voice/line3.mp3",
  "浮萍一道开": "./poems/chishang/voice/line4.mp3",
  "小娃撑小艇。小娃双手握着竹篙，把小船往前撑。": "./poems/chishang/voice/act1.mp3",
  "偷采白莲回。他悄悄摘下一朵白莲花，掉头回去了。": "./poems/chishang/voice/act2.mp3",
  "不解藏踪迹。他只顾着高兴，船后留下一道水痕。": "./poems/chishang/voice/act3.mp3",
  "浮萍一道开。小船把浮萍推向两边，留下一条长水路。": "./poems/chishang/voice/act4.mp3",
  "小娃两只手握住长长的竹篙，往水里一撑，小船就往前滑。": "./poems/chishang/voice/tour1.mp3",
  "小船贴到莲花边。小娃伸手摘下一朵大白莲，抱回船里，转过船头就走。": "./poems/chishang/voice/tour2.mp3",
  "小娃高高兴兴带着花划回来，没留心船后已经多了一条亮亮的水痕。": "./poems/chishang/voice/tour3.mp3",
  "你看，船一过，绿浮萍就被挤到两边，中间露出一条长长的水路。": "./poems/chishang/voice/tour4.mp3"
};
  const META={...{"id":"chishang","title":"池上","author":"白居易","seal":"易","grade":"一年级下","gradeNum":1},lines:["小娃撑小艇","偷采白莲回","不解藏踪迹","浮萍一道开"],
    pose:{pitch:.24,yaw:0,target:[0,.65,-.13],dist:[5.42,4.62]},
    light:{key:0xffedcd,keyI:1.10,keyPos:[-1.2,3.7,2.1],hemiSky:0xdcefe3,hemiGnd:0x5b7560,
      hemiI:1.05,fill:0xe2eed5,fillI:.43,rim:0xfcecc3,rimI:.33},hasTour:true};
  const STOPS=[
  [
    "punt",
    "小娃撑着小船走",
    "小娃两只手握住长长的竹篙，往水里一撑，小船就往前滑。"
  ],
  [
    "lotus",
    "偷偷摘朵白莲花",
    "小船贴到莲花边。小娃伸手摘下一朵大白莲，抱回船里，转过船头就走。"
  ],
  [
    "trace",
    "呀，船后有条水痕",
    "小娃高高兴兴带着花划回来，没留心船后已经多了一条亮亮的水痕。"
  ],
  [
    "open",
    "浮萍往两边开",
    "你看，船一过，绿浮萍就被挤到两边，中间露出一条长长的水路。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"小娃撑小艇。小娃双手握着竹篙，把小船往前撑。",
      pose:{pitch:.22,yaw:0,target:[0,.72,-.24],dist:[5.45,4.68],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:"偷采白莲回。他悄悄摘下一朵白莲花，掉头回去了。",
      pose:{pitch:.23,yaw:0,target:[.45,.49,-.20],dist:[4.74,3.94],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"不解藏踪迹。他只顾着高兴，船后留下一道水痕。",
      pose:{pitch:.33,yaw:0,target:[.23,.42,.02],dist:[4.38,3.61],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"浮萍一道开。小船把浮萍推向两边，留下一条长水路。",
      pose:{pitch:.46,yaw:0,target:[-.22,.33,.16],dist:[4.08,3.38],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.40,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const PUNT={bounds:[31,3,440,264],water:[234,249],shoulder:[222,103],tip:[288,260],unit:.00212};
  const PICK={bounds:[31,266,440,505],water:[234,493],unit:.00212};
  const FLOWER=[1.12,.155,-.285], HELD=[.236,.177,.060], REACH=[.285,.358,.056];
  const W=2.91,H=W*2/3;
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:chishang';
    book.add(root);
    function paperMaterial(key,w,h,res){
      return new T.MeshBasicMaterial({map:texFromImage(ASSETS[key],w,h,false,res),
        side:T.DoubleSide,alphaTest:.26,toneMapped:false});
    }
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,paperMaterial(key,w,h,res));
    }
    const refZ=-.56;
    const layers=[
      {key:'base',z:-.75,delay:.01},
      {key:'lotus_mid',z:-.56,delay:.067},
      {key:'reed_front',z:-.37,delay:.12}
    ].map(def=>{
      const geo=new T.PlaneGeometry(W,H);
      geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      mesh.name='chishang:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(refZ-c.z);
        l.holder.position.x=c.x*(1-k);
        l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    function ink(w,h,draw){
      const c=newCanvas(w,h);
      draw(c.getContext('2d'));
      return canvasTex(c);
    }
    const hull=new T.Group(), gondola=new T.Group();
    hull.name='chishang:hull';
    root.add(hull);
    hull.add(gondola);
    function posePiece(key,{bounds:[l,t,r,b],water:[wx,wy],unit},neck){
      const width=(r-l)*unit,height=(b-t)*unit;
      const geometry=neck?new T.PlaneGeometry(width,height,20,24):undefined;
      const mesh=paper(key,width,height,2*(r-l),geometry);
      if(neck){
        mesh.userData.head={
          x:(neck[0]-(l+r)/2)*unit,y:((t+b)/2-neck[1])*unit,
          rest:geometry.attributes.position.array.slice()
        };
      }
      mesh.position.set(((l+r)/2-wx)*unit,(wy-(t+b)/2)*unit,0);
      return mesh;
    }
    const body=posePiece('boat_kid_body',PUNT,[244,88]), arm=posePiece('kid_pole_arm',PUNT);
    const reachBody=posePiece('kid_pick_body',PICK,[276,347]);
    body.position.z=.012;
    reachBody.position.z=.013;
    const armPivot=new T.Group();
    armPivot.name='chishang:pole';
    armPivot.position.set((PUNT.shoulder[0]-PUNT.water[0])*PUNT.unit,
      (PUNT.water[1]-PUNT.shoulder[1])*PUNT.unit,0);
    arm.position.sub(armPivot.position);
    arm.position.z=.021;
    armPivot.add(arm);
    const settleSleeve=E.limitPaperSleeve(armPivot,-0.105,0.125);
    gondola.add(armPivot,body,reachBody);
    const lotus=paper('white_lotus',.215,.249,390);
    lotus.name='chishang:flower';
    root.add(lotus);
    const shadeMap=ink(144,112,ctx=>{
      const gradient=ctx.createRadialGradient(72,56,0,72,56,55);
      gradient.addColorStop(0,'rgba(15,56,49,.70)');
      gradient.addColorStop(.48,'rgba(15,56,49,.32)');
      gradient.addColorStop(1,'rgba(15,56,49,0)');
      ctx.scale(1.28,.95);
      ctx.translate(-17,3);
      ctx.fillStyle=gradient;
      ctx.fillRect(0,0,144,112);
    });
    function effect(w,h,map,blending=T.NormalBlending){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending}));
      root.add(m);
      return m;
    }
    const shade=effect(1.0,.32,shadeMap);
    shade.rotation.x=-Math.PI/2;
    const ringTexture=ink(128,128,ctx=>{
      const g=ctx.createRadialGradient(64,64,28,64,64,62);
      g.addColorStop(0,'rgba(191,238,214,0)');
      g.addColorStop(.48,'rgba(191,238,214,.64)');
      g.addColorStop(.67,'rgba(217,247,228,.32)');
      g.addColorStop(1,'rgba(217,247,228,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
    });
    const rings=Array.from({length:3},()=>{
      const m=effect(.38,.26,ringTexture);
      m.rotation.x=-Math.PI/2;
      return m;
    });
    const laneZ=u=>.19+.45*u+.055*Math.sin(Math.PI*u);
    const travelX=u=>.81-1.82*u;
    const laneU=x=>clamp((.81-x)/1.82,0,1);
    const rows=16,cols=23;
    let seed=187;
    function rnd(){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    }
    const patchData=[[],[]];
    for(let row=0;row<rows;row++){
      for(let col=0;col<cols;col++){
        const x=-1.22+2.40*(col+rnd()*.82)/cols;
        const z=-.49+1.34*(row+rnd()*.77)/rows;
        const span=.078+rnd()*.092;
        patchData[(col+row)%2].push({x,z,span,tilt:rnd()*Math.PI*2,phase:rnd()*6.28,
          persist:rnd()>.39,shade:.82+rnd()*.18});
      }
    }
    const leaf=new T.Object3D();
    const leafColor=new T.Color();
    leaf.rotation.x=-Math.PI/2;
    const weeds=patchData.map((patch,i)=>{
      const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,.75),paperMaterial(i?'duckweed_b':'duckweed_a',1,.75,540),patch.length);
      mesh.name='chishang:weeds'+i;
      mesh.frustumCulled=false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      for(let n=0;n<patch.length;n++) mesh.setColorAt(n,leafColor.setScalar(patch[n].shade));
      root.add(mesh);
      return mesh;
    });
    const SECTIONS=40;
    function ribbon(name,side){
      const geo=new T.PlaneGeometry(1,1,SECTIONS,1);
      const map=ink(240,64,ctx=>{
        const across=ctx.createLinearGradient(0,0,0,64);
        across.addColorStop(0,'rgba(186,248,215,0)');
        across.addColorStop(.30,'rgba(171,238,208,.31)');
        across.addColorStop(.65,'rgba(205,255,230,.45)');
        across.addColorStop(1,'rgba(186,248,215,0)');
        ctx.fillStyle=across;ctx.fillRect(0,0,240,64);
        const length=ctx.createLinearGradient(0,0,240,0);
        length.addColorStop(0,'transparent');
        length.addColorStop(.14,'#fff');
        length.addColorStop(.93,'#fff');
        length.addColorStop(1,'transparent');
        ctx.globalCompositeOperation='destination-in';
        ctx.fillStyle=length;ctx.fillRect(0,0,240,64);
      });
      const m=effect(1,1,map);
      m.geometry.dispose();
      m.geometry=geo;
      m.name='chishang:'+name;
      m.frustumCulled=false;
      return {m,side};
    }
    const ribbons=[ribbon('water-road',0),ribbon('wake-left',-1),ribbon('wake-right',1)];

    const focus=[[-.44,.15,.21],[.91,.23,-.18],[-.03,.047,.46],[.41,.047,.73]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);
      sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);
      return sp;
    });
    let activeAct=-1,started=0;
    function ease(t,a,b){
      const p=clamp((t-a)/(b-a),0,1);
      return p*p*(3-2*p);
    }
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i; started=now;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!opt.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1000,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function nod(mesh,angle){
      const {x,y,rest}=mesh.userData.head;
      const attr=mesh.geometry.attributes.position;
      for(let i=0;i<attr.count;i++){
        const dx=rest[3*i]-x,dy=rest[3*i+1]-y;
        // Keep the collar fixed, with the full tilt starting above the neck.
        const a=angle*ease(dy,0,.064);
        attr.setXY(i,x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a));
      }
      attr.needsUpdate=true;
    }
    const grip=new T.Vector3(), carried=new T.Vector3(), bambooTip=new T.Vector3();
    const planted=new T.Vector3(...FLOWER);
    let splitCount=0;
    function update(now){
      layout();
      const act=Math.max(0,activeAct),t=STILL?3.3:Math.max(0,(now-started)/1000);
      const ready=layers[2].p>.65;
      const stroke=t*3.5;
      const paddle=act===1?0:ease(t,.32,1.05)*(1-ease(t,5.1,5.93));
      const thrust=.5+.5*paddle*Math.cos(stroke);
      const pickup=act===1?ease(t,1.14,2.78):act>1?1:0;
      const turn=act===1?ease(t,3.55,5.22):act>1?1:0;
      const course=act===2?lerp(0,.40,ease(t,.12,5.68)):act===3?lerp(.40,.887,ease(t,.12,5.66)):0;
      const beforeTurnZ=lerp(-.27,laneZ(0),turn);
      const outbound=act===0?ease(t,.12,6.30):1;
      const x=act===0?lerp(-.99,.55,outbound)+(thrust-.5)*.038:
        act===1?lerp(.55,.81,ease(t,0,1.02))-.032*turn:travelX(course);
      const z=act===0?lerp(.09,-.24,outbound):act===1?beforeTurnZ:laneZ(course);
      hull.visible=ready;
      hull.position.set(x,.018+.014*Math.sin(stroke),z);
      hull.rotation.z=.027*Math.sin(stroke+.5)+(act===1?-.05*Math.sin(Math.PI*pickup):0);
      // Rotate the hull in plan, retaining a narrow paper silhouette as it turns.
      gondola.rotation.y=turn*Math.PI;
      // Keep the exposed pole and the little hands on the viewer-facing side after the turn.
      const facing=turn>.5?-1:1;
      arm.position.z=facing*.021;
      body.position.z=facing*.012;
      const reaching=act===1&&t>.61&&t<3.56;
      body.visible=armPivot.visible=!reaching;
      reachBody.visible=reaching;
      const delight=act===1?ease(t,1.92,2.45)*(1-ease(t,4.4,5.7)):0;
      nod(body,.087*delight*Math.sin(t*6.9));
      nod(reachBody,.10*delight*Math.sin(t*7.4));
      armPivot.rotation.z=.09*paddle*Math.cos(stroke);
      armPivot.position.y=(PUNT.water[1]-PUNT.shoulder[1])*PUNT.unit;
      settleSleeve();
      shade.visible=ready;
      shade.material.opacity=.70;
      shade.position.set(x,.008,z+.027);

      lotus.visible=ready;
      grip.set(...REACH); carried.set(...HELD);
      gondola.localToWorld(grip); root.worldToLocal(grip);
      gondola.localToWorld(carried); root.worldToLocal(carried);
      if(act===1&&t<3.56){
        lotus.position.copy(planted).lerp(grip,ease(t,1.07,1.89)).lerp(carried,ease(t,2.39,3.56));
        lotus.position.y+=Math.sin(Math.PI*pickup)*.045;
      }else{
        lotus.position.copy(act>0?carried:planted);
      }
      lotus.rotation.z=act===0?-.08:lerp(-.07,.22,pickup)*Math.cos(turn*Math.PI);
      lotus.scale.setScalar(act===0?.80:lerp(.80,1.04,pickup));

      bambooTip.set((PUNT.tip[0]-PUNT.shoulder[0])*PUNT.unit,(PUNT.shoulder[1]-PUNT.tip[1])*PUNT.unit,.05);
      armPivot.localToWorld(bambooTip); root.worldToLocal(bambooTip);
      for(let i=0;i<rings.length;i++){
        const p=(t*.68+i*.32)%1,m=rings[i];
        m.visible=ready&&!reaching;
        m.position.set(i===0?bambooTip.x:x+.17*(turn>.5?1:-1)*p,.012,
          i===0?bambooTip.z:z+.11*p);
        m.scale.setScalar(.29+1.1*p);
        m.material.opacity=.59*(1-p)*(i===0?.43+.57*thrust:.58);
      }

      splitCount=0;
      weeds.forEach((mesh,group)=>{
        mesh.visible=ready;
        patchData[group].forEach((p,i)=>{
          const u=laneU(p.x),middle=laneZ(u),delta=p.z-middle;
          const inLane=p.x>=-.99&&p.x<=.91;
          const pressure=inLane?ease(course-u,-.03,.13):0;
          const half=.126+.046*Math.sin(u*Math.PI);
          const shift=Math.max(0,half+.59*p.span-Math.abs(delta))*pressure;
          const sign=delta<0?-1:1;
          const drift=.009*Math.sin(t*1.1+p.phase);
          if(shift>.017) splitCount++;
          leaf.position.set(p.x+.055*shift/.12,.016+.0018*(i%3),p.z+sign*shift+drift);
          leaf.rotation.z=p.tilt+.48*pressure*sign;
          const size=act<2&&!p.persist?p.span*.72:p.span;
          leaf.scale.set(size,size,1);
          leaf.updateMatrix();
          mesh.setMatrixAt(i,leaf.matrix);
        });
        mesh.instanceMatrix.needsUpdate=true;
      });
      for(const {m,side} of ribbons){
        m.visible=ready&&act>=2&&course>.042;
        m.material.opacity=side?(act===3?.57:.46):(act===3?.52:.33);
        const arr=m.geometry.attributes.position;
        for(let i=0;i<=SECTIONS;i++){
          const f=i/SECTIONS,u=f*Math.max(.002,course-.04);
          const cx=travelX(u),mid=laneZ(u);
          const spread=side*(.079+.025*u+.009*Math.sin(t*2.7+f*17+side));
          const halfWidth=side?.020*(.5+.5*Math.sin(f*Math.PI)):.136*(.60+.40*Math.sin(f*Math.PI));
          arr.setXYZ(i,cx,.012,mid+spread+halfWidth);
          arr.setXYZ(i+SECTIONS+1,cx,.012,mid+spread-halfWidth);
        }
        arr.needsUpdate=true;
      }
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      wakeState:()=>splitCount,
      dispose(){
        const tex=new Set(),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) tex.add(o.material.map);
          if(o.isInstancedMesh) o.dispose?.();
        });
        geos.forEach(g=>g.dispose()); mats.forEach(m=>m.dispose()); tex.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#0b6958');g.addColorStop(.50,'#166f60');g.addColorStop(1,'#287d6c');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2150;i++){
        ctx.fillStyle=i%3?'rgba(214,247,211,.093)':'rgba(21,86,71,.12)';
        const x=E.rnd(w),y=E.rnd(h);
        ctx.fillRect(x,y,E.rnd(1,22),E.rnd(.6,1.9));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('chishang',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
