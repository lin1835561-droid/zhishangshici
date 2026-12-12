/* 纸上山河 · 二年级下 · 绝句 */
(function(){
  const ASSETS={
  "base": "./poems/jueju/assets/base.webp",
  "ridge": "./poems/jueju/assets/ridge.webp",
  "willow": "./poems/jueju/assets/willow.webp",
  "oriole": "./poems/jueju/assets/oriole.webp",
  "oriole_head": "./poems/jueju/assets/oriole_head.webp",
  "beak": "./poems/jueju/assets/beak.webp",
  "egret": "./poems/jueju/assets/egret.webp",
  "wing": "./poems/jueju/assets/wing.webp",
  "shutter": "./poems/jueju/assets/shutter.webp",
  "doorway": "./poems/jueju/assets/doorway.webp",
  "boat": "./poems/jueju/assets/boat.webp",
  "bollard": "./poems/jueju/assets/bollard.webp"
};
  const VOICES={
  "绝句。杜甫。": "./poems/jueju/voice/title.mp3",
  "两个黄鹂鸣翠柳": "./poems/jueju/voice/line1.mp3",
  "一行白鹭上青天": "./poems/jueju/voice/line2.mp3",
  "窗含西岭千秋雪": "./poems/jueju/voice/line3.mp3",
  "门泊东吴万里船": "./poems/jueju/voice/line4.mp3",
  "两个黄鹂鸣翠柳。两只黄鹂站在绿柳枝上，你一声，我一声。": "./poems/jueju/voice/act1.mp3",
  "一行白鹭上青天。白鹭排成一行，拍着翅膀，从低处飞上蓝天。": "./poems/jueju/voice/act2.mp3",
  "窗含西岭千秋雪。木窗一打开，就像有个画框框住了远处的雪山。": "./poems/jueju/voice/act3.mp3",
  "门泊东吴万里船。门外的船停在岸边，水在流，船还在原地轻轻摇。": "./poems/jueju/voice/act4.mp3",
  "数一数，一只、两只。它们站在绿柳枝上，你张嘴唱一句，我也唱一句。": "./poems/jueju/voice/tour1.mp3",
  "看它们从河边往上飞。白翅膀一上一下，好几只排成斜斜的一队。": "./poems/jueju/voice/tour2.mp3",
  "打开木格窗。远远的山顶戴着白白的雪帽子，正好落在窗框里。": "./poems/jueju/voice/tour3.mp3",
  "从门里往外看，好几条帆船停在岸边。水波一直在动，船只在原地轻轻起伏。": "./poems/jueju/voice/tour4.mp3"
};
  const INFO={
  "id": "jueju",
  "grade": "二年级下",
  "gradeNum": 2,
  "title": "绝句",
  "author": "杜甫",
  "seal": "杜",
  "lines": [
    "两个黄鹂鸣翠柳",
    "一行白鹭上青天",
    "窗含西岭千秋雪",
    "门泊东吴万里船"
  ]
};
  const SAYS=[
  "两个黄鹂鸣翠柳。两只黄鹂站在绿柳枝上，你一声，我一声。",
  "一行白鹭上青天。白鹭排成一行，拍着翅膀，从低处飞上蓝天。",
  "窗含西岭千秋雪。木窗一打开，就像有个画框框住了远处的雪山。",
  "门泊东吴万里船。门外的船停在岸边，水在流，船还在原地轻轻摇。"
];
  const STOPS=[
  [
    "orioles",
    "柳枝上有两只黄鹂",
    "数一数，一只、两只。它们站在绿柳枝上，你张嘴唱一句，我也唱一句。"
  ],
  [
    "egrets",
    "白鹭排队飞上天",
    "看它们从河边往上飞。白翅膀一上一下，好几只排成斜斜的一队。"
  ],
  [
    "snow",
    "窗里看见大雪山",
    "打开木格窗。远远的山顶戴着白白的雪帽子，正好落在窗框里。"
  ],
  [
    "boats",
    "门外的船靠岸了",
    "从门里往外看，好几条帆船停在岸边。水波一直在动，船只在原地轻轻起伏。"
  ]
];
  const MID='ridge',GROUND=['#bed3a8','#8fae9b','#689e97'];
  const POINTS=[[-.53,1.00,.13],[.31,1.55,.1],[.20,1.21,.22],[.63,.74,.19]];
  const VIEWS=[
    {pitch:.129,yaw:0,target:[.01,.86,-.12],dist:[5.66,4.78],noFit:true},
    {pitch:.12,yaw:0,target:[.33,1.00,-.08],dist:[5.21,4.36],noFit:true},
    {pitch:.104,yaw:0,target:[.48,.81,-.08],dist:[4.85,3.87],noFit:true},
    {pitch:.098,yaw:0,target:[.59,.71,-.07],dist:[4.49,3.60],noFit:true}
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
    const willowJoint=new T.Group();
    willowJoint.position.set(-1.22,1.09,.051);stage.add(willowJoint);
    const branch=paper('willow',.98,.84,840);
    branch.position.set(.40,.19,.01);willowJoint.add(branch);
    const notesTex=painted(144,144,ctx=>{
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='104px "Segoe UI Symbol",serif';
      ctx.lineWidth=8;ctx.strokeStyle='#fff3cd';ctx.fillStyle='#b36b28';
      ctx.strokeText('♪',70,76);ctx.fillText('♪',70,76);
    });
    const orioles=[[-.99,.868,.33,1],[-.48,.863,.30,-1]].map(([x,y,w,mirror],i)=>{
      const perch=new T.Group();
      perch.name='oriole-perch';perch.position.set(x,y,.149+i*.009);stage.add(perch);
      perch.scale.x=mirror;
      const h=w*.84;
      const body=paper('oriole',w,h,620);
      body.position.y=h*.49;perch.add(body);
      const head=new T.Group();
      head.name='head-joint';head.position.set(w*.222,h*.675,-.010);perch.add(head);
      const face=paper('oriole_head',w,h,620);
      face.position.set(-head.position.x,h*.49-head.position.y,0);head.add(face);
      const jaw=new T.Group();
      jaw.position.set(w*.334-head.position.x,h*.86-head.position.y,-.006);head.add(jaw);
      const beak=paper('beak',w*.154,h*.064,144);
      beak.position.set(w*.061,-h*.019,0);jaw.add(beak);
      const note=new T.Sprite(new T.SpriteMaterial({map:notesTex,transparent:true,depthWrite:false}));
      note.name='bird-note';stage.add(note);
      return {perch,head,jaw,note,x,y,w,h,mirror,i};
    });

    const egrets=Array.from({length:5},(_,i)=>{
      const bird=new T.Group();bird.name='egret';stage.add(bird);
      const w=.31-i*.021,h=w*.420;
      const wings=[0,1].map((side)=>{
        const joint=new T.Group();joint.name='wing-joint';
        joint.position.set(-w*.065,h*.115,side?-.020:-.009);bird.add(joint);
        const wh=w*(side?.78:.91),ww=wh*.74;
        const wing=paper('wing',ww,wh,565);
        wing.geometry.translate(-ww*.32,wh*.43,0);
        wing.scale.x=side?-1:1;joint.add(wing);
        return joint;
      });
      const body=paper('egret',w,h,670);
      bird.add(body);
      return {bird,wings,i};
    });

    const openings=new T.Group();openings.name='foreground-woodwork';
    openings.position.set(.025,.28,.38);stage.add(openings);
    const window=new T.Group();window.name='window-frame';openings.add(window);
    const sashW=.86,sashH=1.25;
    const jambs=[-1,1].map(dir=>{
      const hinge=new T.Group();
      hinge.name='window-hinge';hinge.position.set(dir*sashW,.08,.021);
      window.add(hinge);
      const leaf=paper('shutter',sashW,sashH,556);
      leaf.position.set(-dir*sashW/2,sashH/2,0);hinge.add(leaf);
      return {hinge,dir};
    });
    const frame=paper('doorway',2.18,1.59,820);
    frame.position.set(0,.738,-.022);window.add(frame);
    const door=paper('doorway',2.67,1.68,820);
    door.name='doorway';door.position.set(.09,.69,0);openings.add(door);
    const sparkleMap=painted(112,112,ctx=>{
      const g=ctx.createRadialGradient(56,56,1,56,56,54);
      g.addColorStop(0,'rgba(255,246,218,1)');g.addColorStop(.19,'rgba(255,249,224,.86)');
      g.addColorStop(1,'rgba(255,249,224,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,112,112);
    });
    const glint=new T.Sprite(new T.SpriteMaterial({map:sparkleMap,transparent:true,depthWrite:false}));
    glint.name='snow-glint';glint.position.set(.02,1.57,-.022);
    glint.scale.set(.24,.12,1);stage.add(glint);
    const bob=waves(stage,'rgba(207,247,211,.75)');
    const boats=[[-.35,.57,.58,.42], [.19,.45,.78,.56], [.83,.59,.51,.39]].map(([x,y,w,h],i)=>{
      const boat=paper('boat',w,h,775);
      boat.name='moored-boat';
      boat.geometry.translate(0,h*.39,0);
      boat.position.set(x,y,.128+i*.023);stage.add(boat);
      const right=i===2;
      const postX=[.93,1.14,1.24][i],postY=[.618,.575,.635][i];
      const post=paper('bollard',.052,.080,200);
      post.position.set(postX,postY+.023,.023+(right?.016:0));
      stage.add(post);
      const cordGeo=new T.BufferGeometry();
      const positions=new T.BufferAttribute(new Float32Array(17*3),3);
      cordGeo.setAttribute('position',positions);
      const cord=new T.Line(cordGeo,new T.LineBasicMaterial({color:0x765330,transparent:true,opacity:.83}));
      cord.frustumCulled=false;stage.add(cord);
      const cleat=new T.Vector3(w*.455,-h*.021,0);
      const knot=new T.Vector3();
      return {boat,post,cord,positions,cleat,knot,y,i};
    });

    return (act,t)=>{
      const song=act===0,flying=act===1,looking=act===2,moored=act===3;
      willowJoint.visible=song;
      willowJoint.rotation.z=.033*Math.sin(t*1.7);
      for(const {perch,head,jaw,note,x,y,w,h,mirror,i} of orioles){
        const beat=((t+i*.54)%1.12)/1.12;
        const singing=beat<.58;
        const open=singing?Math.pow(Math.sin(beat/.58*Math.PI),.9)*(.72+.28*Math.sin(beat*42)):0;
        perch.visible=song;
        perch.rotation.z=mirror*(.029*Math.sin(t*1.7)+.066*open);
        head.rotation.z=.11*open;
        jaw.rotation.z=-.42*open;
        note.visible=song&&singing&&beat>.06;
        note.position.set(x+mirror*(w*.44+.137*beat),y+h*(.72+beat*.73),.211);
        note.scale.setScalar(.085+.040*beat);
        note.material.opacity=1-ease(beat,.32,.62);
      }
      for(const {bird,wings,i} of egrets){
        const rise=ease(t,.10+i*.15,4.00+i*.15);
        bird.visible=flying;
        bird.position.set(lerp(-1.06,.86,rise)-i*.228,lerp(.92,1.66,rise)-i*.092,.075-i*.031);
        bird.rotation.z=.13+.056*Math.sin(t*8.4-i*.76);
        const flap=Math.sin(t*9.6-i*.64);
        wings[0].rotation.x=.71*flap;
        wings[0].rotation.z=.42*flap-.32;
        wings[1].rotation.x=.83*flap;
        wings[1].rotation.z=-.40-.36*flap;
      }
      window.visible=looking;
      door.visible=moored;
      const spread=1.30*ease(t,.15,2.02);
      for(const {hinge,dir} of jambs)hinge.rotation.y=dir*spread;
      glint.visible=looking;
      glint.material.opacity=.67*ease(t,1.21,2.42)*(1-ease(t,3.11,4.61));
      bob(t,moored?.80:song?.26:.15,.18);
      for(const {boat,post,cord,positions,cleat,knot,y,i} of boats){
        boat.visible=post.visible=cord.visible=moored;
        if(!moored)continue;
        boat.position.y=y+.019*Math.sin(t*2.30+i*.70);
        boat.rotation.z=.028*Math.sin(t*2.16+i*.97);
        knot.copy(cleat);
        knot.applyEuler(boat.rotation).add(boat.position);
        for(let j=0;j<=16;j++){
          const u=j/16;
          positions.setXYZ(j,lerp(knot.x,post.position.x,u),
            lerp(knot.y,post.position.y+.006,u)-.038*Math.sin(Math.PI*u),
            lerp(knot.z+.003,post.position.z+.003,u));
        }
        positions.needsUpdate=true;
      }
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

