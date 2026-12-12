/* 纸上山河 · 一年级下 · 寻隐者不遇 */
(function(){
  const ASSETS={
  "base": "./poems/xunyinzhe/assets/base.webp",
  "mountain_mid": "./poems/xunyinzhe/assets/mountain_mid.webp",
  "pine_front": "./poems/xunyinzhe/assets/pine_front.webp",
  "poet": "./poems/xunyinzhe/assets/poet.webp",
  "hermit": "./poems/xunyinzhe/assets/hermit.webp",
  "cloud_l": "./poems/xunyinzhe/assets/cloud_l.webp",
  "cloud_r": "./poems/xunyinzhe/assets/cloud_r.webp",
  "boy_rest": "./poems/xunyinzhe/assets/boy_rest.webp",
  "boy_act": "./poems/xunyinzhe/assets/boy_act.webp"
};
  const VOICES={
  "寻隐者不遇。贾岛。": "./poems/xunyinzhe/voice/title.mp3",
  "松下问童子": "./poems/xunyinzhe/voice/line1.mp3",
  "言师采药去": "./poems/xunyinzhe/voice/line2.mp3",
  "只在此山中": "./poems/xunyinzhe/voice/line3.mp3",
  "云深不知处": "./poems/xunyinzhe/voice/line4.mp3",
  "松下问童子。贾岛走到松树下，问小朋友。": "./poems/xunyinzhe/voice/act1.mp3",
  "言师采药去。小朋友指着山，说师父采药去了。": "./poems/xunyinzhe/voice/act2.mp3",
  "只在此山中。就在眼前这座大山里呀。": "./poems/xunyinzhe/voice/act3.mp3",
  "云深不知处。白云把山路遮住了，找不到师父啦。": "./poems/xunyinzhe/voice/act4.mp3",
  "贾岛走到松树下，弯弯腰，问小朋友，你师父在哪儿呀？": "./poems/xunyinzhe/voice/tour1.mp3",
  "小朋友抬手往山上一指。原来师父背着竹篓，上山挖草药去了。": "./poems/xunyinzhe/voice/tour2.mp3",
  "顺着小朋友的手看，这就是师父采药的大山。小路弯弯地绕上山腰。": "./poems/xunyinzhe/voice/tour3.mp3",
  "两边的白云慢慢挤过来。山路藏进云里，师父在哪儿也看不清啦。": "./poems/xunyinzhe/voice/tour4.mp3"
};
  const META={...{"id":"xunyinzhe","title":"寻隐者不遇","author":"贾岛","seal":"岛","grade":"一年级下","gradeNum":1},lines:["松下问童子","言师采药去","只在此山中","云深不知处"],
    pose:{pitch:.18,yaw:0,target:[0,.81,-.14],dist:[5.46,4.62]},
    light:{key:0xffebc5,keyI:1.06,keyPos:[-1.1,3.7,2.1],hemiSky:0xd9ead7,hemiGnd:0x766c53,
      hemiI:1.10,fill:0xe9e1bf,fillI:.44,rim:0xfff0c8,rimI:.29},hasTour:true};
  const STOPS=[
  [
    "ask",
    "松树下问一问",
    "贾岛走到松树下，弯弯腰，问小朋友，你师父在哪儿呀？"
  ],
  [
    "herbs",
    "师父上山采药啦",
    "小朋友抬手往山上一指。原来师父背着竹篓，上山挖草药去了。"
  ],
  [
    "mountain",
    "就在这座山里",
    "顺着小朋友的手看，这就是师父采药的大山。小路弯弯地绕上山腰。"
  ],
  [
    "cloud",
    "白云把山路藏起来了",
    "两边的白云慢慢挤过来。山路藏进云里，师父在哪儿也看不清啦。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"松下问童子。贾岛走到松树下，问小朋友。",
      pose:{pitch:.177,yaw:0,target:[0,.79,-.16],dist:[5.46,4.59],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:"言师采药去。小朋友指着山，说师父采药去了。",
      pose:{pitch:.124,yaw:0,target:[-.05,.86,-.25],dist:[4.93,3.99],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"只在此山中。就在眼前这座大山里呀。",
      pose:{pitch:.069,yaw:0,target:[.19,1.09,-.32],dist:[4.59,3.71],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"云深不知处。白云把山路遮住了，找不到师父啦。",
      pose:{pitch:.068,yaw:0,target:[.36,1.07,-.32],dist:[4.27,3.41],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-.44,...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  const HERB=[642,233];
  const WORLD_W=2.96,WORLD_H=WORLD_W*2/3;
  const X=x=>WORLD_W*(x/768-.5), Y=y=>WORLD_H*(1-y/512);

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:xunyinzhe';
    book.add(root);
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.28,toneMapped:false}));
    }
    const referenceZ=-.55;
    const layers=[
      {key:'base',z:-.75,delay:.01},
      {key:'mountain_mid',z:-.55,delay:.066},
      {key:'pine_front',z:-.33,delay:.124}
    ].map(def=>{
      const geo=new T.PlaneGeometry(WORLD_W,WORLD_H,def.key==='pine_front'?64:8,def.key==='pine_front'?40:8);
      geo.translate(0,WORLD_H/2,0);
      const mesh=paper(def.key,WORLD_W,WORLD_H,1536,geo);
      mesh.name='xunyinzhe:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(referenceZ-c.z);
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
    function softDisc(rgb){
      return ink(100,100,ctx=>{
        const g=ctx.createRadialGradient(50,50,2,50,50,49);
        g.addColorStop(0,'rgba('+rgb+',.79)');
        g.addColorStop(.51,'rgba('+rgb+',.35)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;
        ctx.fillRect(0,0,100,100);
      });
    }
    function veil(w,h,map,blending=T.NormalBlending){
      const mat=new T.MeshBasicMaterial({map,blending,depthWrite:false,transparent:true,opacity:0,toneMapped:false});
      const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);
      root.add(m);
      return m;
    }
    function stage(key,group,w,h,res){
      const m=paper(key,w,h,res);
      m.position.y=h/2;
      group.add(m);
      return m;
    }
    const visitor=new T.Group(), boy=new T.Group(), hermit=new T.Group();
    visitor.name='xunyinzhe:visitor';
    boy.name='xunyinzhe:boy';
    hermit.name='xunyinzhe:hermit';
    root.add(visitor,boy);
    layers[1].mesh.add(hermit);
    const visitorGeo=new T.PlaneGeometry(.37,.81,9,14);
    const visitorRest=visitorGeo.attributes.position.array.slice();
    const visitorMesh=paper('poet',.37,.81,610,visitorGeo);
    visitorMesh.position.y=.405;
    visitor.add(visitorMesh);
    const hermitMesh=stage('hermit',hermit,.255,.36,570);
    hermitMesh.material.transparent=true;
    hermitMesh.material.alphaTest=.055;
    hermitMesh.renderOrder=1;

    const restPose=paper('boy_rest',.865,.865,840);
    const actionPose=paper('boy_act',.865,.865,840);
    restPose.position.set(0,.865*0.4,.015);
    actionPose.position.copy(restPose.position);
    boy.add(restPose,actionPose);
    const pose=E.wholePaperPose(restPose,actionPose);

    const shadowMap=softDisc('57,55,42');
    const shadows=[veil(.47,.27,shadowMap),veil(.35,.23,shadowMap)];
    shadows.forEach(m=>{m.rotation.x=-Math.PI/2;});
    const gradeLight=veil(1.95,1.36,softDisc('255,233,157'),T.AdditiveBlending);
    gradeLight.position.set(.57,1.24,-.508);
    const cloudDefs=[
      {key:'cloud_l',w:1.75,h:.79,z:-.43,y:.90,x:-2.31,to:.08,delay:.0,opacity:1},
      {key:'cloud_r',w:1.86,h:.83,z:-.39,y:1.22,x:2.65,to:1.02,delay:.31,opacity:1},
      {key:'cloud_r',w:1.41,h:.58,z:-.37,y:1.40,x:2.12,to:.48,delay:.62,opacity:.82},
      {key:'cloud_l',w:1.76,h:.65,z:-.35,y:.62,x:-2.06,to:.64,delay:.17,opacity:.94}
    ];
    const clouds=cloudDefs.map((def,i)=>{
      const m=paper(def.key,def.w,def.h,900);
      m.name='xunyinzhe:cloud'+i;
      m.material.transparent=true;
      const slide={value:def.x};
      // Fade at the upright page edges, so the clouds never pass over the adjacent desktop.
      m.material.onBeforeCompile=shader=>{
        shader.uniforms.cloudCenter=slide;
        shader.vertexShader='uniform float cloudCenter; varying float cloudX;\n'+shader.vertexShader;
        shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\ncloudX=position.x+cloudCenter;');
        shader.fragmentShader='varying float cloudX;\n'+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',
          'diffuseColor.a *= 1.0-smoothstep(1.26,1.39,abs(cloudX));\n#include <alphatest_fragment>');
      };
      m.material.opacity=def.opacity;
      m.material.alphaTest=.27;
      m.material.depthWrite=def.opacity===1;
      m.renderOrder=3+i;
      root.add(m);
      return {m,def,slide};
    });

    const focus=[[-.43,.12,.44],[-.16,.61,.19],[.61,1.59,-.44],[.72,1.48,-.27]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);
      sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);
      return sp;
    });
    const pine=layers[2].mesh.geometry.attributes.position;
    const pineRest=pine.array.slice();
    const rad=Math.PI/180;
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
      activeAct=i;
      started=now;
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
      const act=Math.max(0,activeAct),t=STILL?3.2:Math.max(0,(now-started)/1000);
      const ready=layers[2].p>.61;
      const approach=act===0?ease(t,.22,2.70):1;
      const step=act===0?Math.abs(Math.sin(t*6.8))*.028*(1-ease(t,2.15,2.74)):0;
      const bow=act===0?ease(t,2.15,3.63)*(1-.56*ease(t,4.12,5.25)):.21;
      visitor.visible=boy.visible=ready;
      visitor.position.set(lerp(-1.06,-.65,approach),.016+step,.34-.16*approach);
      visitor.rotation.z=-.16*bow+step*1.5;
      const gait=(1-ease(t,2.14,2.75))*(act===0?Math.sin(t*7.0):0);
      const coat=visitorGeo.attributes.position;
      for(let i=0;i<coat.count;i++){
        const x=visitorRest[i*3], y=visitorRest[i*3+1];
        const hem=1-ease(y,-.405,-.12);
        coat.setXY(i,x+.038*hem*gait,y+.019*hem*(x/.185)*gait);
      }
      coat.needsUpdate=true;
      const reply=ease(t,3.7,4.1)*(1-ease(t,4.15,4.53));
      boy.position.set(-.22,.012,.18);
      boy.rotation.z=(act===0?.09*reply:-.027*Math.sin(t*2.15));
      const point=act===1?ease(t,.55,1.62)*(1-ease(t,3.87,4.83)):
        act===2?ease(t,.82,1.53)*(1-ease(t,3.43,4.51)):0;
      pose(point);
      for(const [i,p] of [visitor,boy].entries()){
        const m=shadows[i];
        m.visible=ready;
        m.material.opacity=.51;
        m.position.set(p.position.x,.014,p.position.z+.025);
      }

      const reveal=act===0?0:act===1?ease(t,1.03,3.05):1;
      hermit.visible=ready&&reveal>.018;
      hermitMesh.material.opacity=reveal;
      hermit.position.set(X(HERB[0]),Y(HERB[1])-.006*Math.sin(t*2.4),.045);
      hermit.rotation.z=.05+.145*(.5-.5*Math.cos(t*2.5));
      gradeLight.visible=ready&&act===2;
      gradeLight.material.opacity=.23*ease(t,.14,3.31);
      gradeLight.position.x=.22+.57*ease(t,.21,4.76);
      const sway=Math.sin(t*1.4)*.009;
      for(let i=0;i<pine.count;i++){
        const x=pineRest[i*3],y=pineRest[i*3+1];
        const u=x/WORLD_W+.5;
        const v=1-y/WORLD_H;
        const amount=ease(u,.408,.444)*(1-ease(u,.505,.54))
          *ease(v,.441,.478)*(1-ease(v,.542,.580));
        pine.setXY(i,x+sway*amount,y+.40*sway*amount);
      }
      pine.needsUpdate=true;
      for(const {m,def,slide} of clouds){
        const roll=ease(t,.79+def.delay,4.89+def.delay);
        m.visible=ready&&act===3;
        m.position.set(lerp(def.x,def.to,roll),def.y+.027*Math.sin(t*1.37+def.delay*4),def.z);
        slide.value=m.position.x;
      }
      spots.forEach((m,i)=>{m.visible=ready&&act===i;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const tex=new Set(),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) tex.add(o.material.map);
        });
        geos.forEach(g=>g.dispose());
        mats.forEach(m=>m.dispose());
        tex.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h*.6);
      g.addColorStop(0,'#c2b791');
      g.addColorStop(.39,'#e7cf9f');
      g.addColorStop(1,'#dfca9d');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2370;i++){
        ctx.fillStyle=i%2?'rgba(241,227,189,.21)':'rgba(105,90,66,.11)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,16),E.rnd(1,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('xunyinzhe',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
