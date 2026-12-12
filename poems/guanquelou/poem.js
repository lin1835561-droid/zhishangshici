/* 纸上山河 · 二年级上 · 登鹳雀楼 */
(function(){
  const ASSETS={
  "base": "./poems/guanquelou/assets/base.webp",
  "mountains_far": "./poems/guanquelou/assets/mountains_far.webp",
  "river_mid": "./poems/guanquelou/assets/river_mid.webp",
  "tower_front": "./poems/guanquelou/assets/tower_front.webp",
  "sun": "./poems/guanquelou/assets/sun.webp",
  "poet_rest": "./poems/guanquelou/assets/poet_rest.webp",
  "poet_act": "./poems/guanquelou/assets/poet_act.webp"
};
  const VOICES={
  "登鹳雀楼。王之涣。": "./poems/guanquelou/voice/title.mp3",
  "白日依山尽": "./poems/guanquelou/voice/line1.mp3",
  "黄河入海流": "./poems/guanquelou/voice/line2.mp3",
  "欲穷千里目": "./poems/guanquelou/voice/line3.mp3",
  "更上一层楼": "./poems/guanquelou/voice/line4.mp3",
  "白日依山尽。红太阳挨着大山，慢慢落到山后。": "./poems/guanquelou/voice/act1.mp3",
  "黄河入海流。站在楼上，看黄河奔腾，向远方的大海流去。": "./poems/guanquelou/voice/act2.mp3",
  "欲穷千里目。他抬手搭在额前，想看看更远的地方。": "./poems/guanquelou/voice/act3.mp3",
  "更上一层楼。他沿楼梯再上了一层，站高了，看得更远。": "./poems/guanquelou/voice/act4.mp3",
  "看，圆圆的太阳贴着山背，一点点落下去。最后只剩天边的金色晚霞。": "./poems/guanquelou/voice/tour1.mp3",
  "黄河绕过山弯，一直向远方的大海流去。从楼上能看见这段河，海还在很远很远的地方。": "./poems/guanquelou/voice/tour2.mp3",
  "诗人站在下面一层，抬起手搭在额前，朝很远很远的地方望。": "./poems/guanquelou/voice/tour3.mp3",
  "跟着诗人再上一层楼。他抬眼一望，看得更远了，远处的山河也显得更辽阔。": "./poems/guanquelou/voice/tour4.mp3"
};
  const META={...{"id":"guanquelou","title":"登鹳雀楼","author":"王之涣","seal":"王","grade":"二年级上","gradeNum":2},lines:["白日依山尽","黄河入海流","欲穷千里目","更上一层楼"],
    pose:{pitch:.16,yaw:0,target:[0,.82,-.18],dist:[5.57,4.72]},
    light:{key:0xffdfaa,keyI:1.03,keyPos:[-.7,3.7,2.3],hemiSky:0xf0d5be,hemiGnd:0x65574b,
      hemiI:1.06,fill:0xe6dbc8,fillI:.46,rim:0xffdab2,rimI:.39},hasTour:true};
  const STOPS=[
  [
    "sun",
    "太阳落到大山后面",
    "看，圆圆的太阳贴着山背，一点点落下去。最后只剩天边的金色晚霞。"
  ],
  [
    "river",
    "黄河向远方奔流",
    "黄河绕过山弯，一直向远方的大海流去。从楼上能看见这段河，海还在很远很远的地方。"
  ],
  [
    "look",
    "手搭额头，往远处看",
    "诗人站在下面一层，抬起手搭在额前，朝很远很远的地方望。"
  ],
  [
    "stairs",
    "再上去一层楼",
    "跟着诗人再上一层楼。他抬眼一望，看得更远了，远处的山河也显得更辽阔。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"白日依山尽。红太阳挨着大山，慢慢落到山后。",
      pose:{pitch:.17,yaw:0,target:[.00,.86,-.19],dist:[5.55,4.72],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:"黄河入海流。站在楼上，看黄河奔腾，向远方的大海流去。",
      pose:{pitch:.23,yaw:0,target:[.42,.84,-.24],dist:[4.91,4.07],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"欲穷千里目。他抬手搭在额前，想看看更远的地方。",
      pose:{pitch:.12,yaw:0,target:[-.44,.86,-.18],dist:[4.48,3.73],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"更上一层楼。他沿楼梯再上了一层，站高了，看得更远。",
      pose:{pitch:.09,yaw:0,target:[-.11,1.16,-.20],dist:[4.16,3.42],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.46,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.95,H=W*2/3,REF_Z=-.55;
  const SUN=[515,62,206];
  const RIVER=[[425,189,7],[502,196,7],[555,210,8],[506,225,11],[411,247,17],
    [475,269,24],[600,300,35],[540,330,31],[462,353,23],[429,376,24],[494,385,19],[550,391,18]];
  const LOWER=[236,418], UPPER=[204,243];
  const STEPS=[[303,407],[295,387],[277,368],[261,349],[243,331],[225,313],[208,294],[191,274],[173,255],[170,249]];
  const X=x=>W*(x/768-.5),Y=y=>H*(1-y/512);
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:guanquelou';book.add(root);
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.29,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.79,delay:.009},{key:'mountains_far',z:-.66,delay:.054},
      {key:'river_mid',z:-.52,delay:.093},{key:'tower_front',z:-.34,delay:.137}
    ].map(def=>{
      const geo=new T.PlaneGeometry(W,H);geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      mesh.name='guanquelou:'+def.key;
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
    function ink(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    function radial(rgb){
      return ink(140,140,ctx=>{
        const g=ctx.createRadialGradient(70,70,3,70,70,68);
        g.addColorStop(0,'rgba('+rgb+',.88)');
        g.addColorStop(.48,'rgba('+rgb+',.34)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;ctx.fillRect(0,0,140,140);
      });
    }
    function veil(w,h,map,blending=T.NormalBlending){
      return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,blending,toneMapped:false}));
    }
    function fade(m,amount,ready){
      m.visible=ready&&amount>.012;m.material.opacity=amount;
    }
    const sky=layers[0].mesh,bank=layers[2].mesh,tower=layers[3].mesh;
    const sun=paper('sun',.48,.48,620);
    sun.name='guanquelou:sun';sky.add(sun);
    const glow=veil(.96,.78,radial('255,163,83'),T.AdditiveBlending);
    sky.add(glow);
    const horizon=veil(2.05,.58,radial('255,173,99'),T.AdditiveBlending);
    horizon.position.set(.43,1.31,.025);sky.add(horizon);
    const haze=veil(1.65,.25,radial('255,206,147'),T.AdditiveBlending);
    haze.position.set(.62,1.48,.018);sky.add(haze);

    const riverPath=new T.CatmullRomCurve3(RIVER.map(([x,y])=>new T.Vector3(X(x),Y(y),.028)),false,'centripetal');
    const ripple=ink(384,96,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,96);
      g.addColorStop(0,'rgba(255,211,117,0)');
      g.addColorStop(.24,'rgba(252,196,99,.34)');
      g.addColorStop(.49,'rgba(255,226,155,.61)');
      g.addColorStop(.73,'rgba(250,196,93,.36)');
      g.addColorStop(1,'rgba(255,211,117,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,384,96);
      ctx.globalCompositeOperation='source-atop';
      for(let i=-1;i<10;i++){
        const x=i*48,k=ctx.createLinearGradient(x,0,x+39,0);
        k.addColorStop(0,'transparent');k.addColorStop(.43,'rgba(255,246,200,.66)');
        k.addColorStop(.75,'rgba(255,211,131,.29)');k.addColorStop(1,'transparent');
        ctx.fillStyle=k;ctx.fillRect(x,34+(i%2)*8,39,24);
      }
    });
    ripple.wrapS=T.RepeatWrapping;
    const segments=78;
    const ribbons=[-.61,-.23,.19,.58].map((across,band)=>{
      const g=new T.BufferGeometry();
      const p=new Float32Array((segments+1)*6),uv=new Float32Array((segments+1)*4);
      const weight=new Float32Array((segments+1)*2),idx=[];
      const normal=new T.Vector2();
      for(let i=0;i<=segments;i++){
        const t=i/segments,pos=riverPath.getPoint(t),tan=riverPath.getTangent(t);
        normal.set(-tan.y,tan.x).normalize();
        const ix=Math.floor(t*(RIVER.length-1)),next=Math.min(ix+1,RIVER.length-1);
        const spread=lerp(RIVER[ix][2],RIVER[next][2],t*(RIVER.length-1)-ix)*W/768;
        const x=pos.x+normal.x*spread*across,y=pos.y+normal.y*spread*across;
        const half=spread*(.12+.024*Math.sin(t*17+band));
        p.set([x-normal.x*half,y-normal.y*half,pos.z,x+normal.x*half,y+normal.y*half,pos.z],i*6);
        uv.set([t*3.1+band*.15,0,t*3.1+band*.15,1],i*4);
        const fadeEdge=Math.min(1,t*9,(1-t)*12);
        weight.set([fadeEdge,fadeEdge],i*2);
        if(i<segments)idx.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);
      }
      g.setAttribute('position',new T.BufferAttribute(p,3));
      g.setAttribute('uv',new T.BufferAttribute(uv,2));
      g.setAttribute('ribbonFade',new T.BufferAttribute(weight,1));g.setIndex(idx);
      const mat=new T.MeshBasicMaterial({map:ripple,transparent:true,side:T.DoubleSide,depthWrite:false,
        opacity:.4,toneMapped:false,blending:T.AdditiveBlending});
      mat.onBeforeCompile=shader=>{
        shader.vertexShader='attribute float ribbonFade; varying float channelFade;\n'+shader.vertexShader;
        shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nchannelFade=ribbonFade;');
        shader.fragmentShader='varying float channelFade;\n'+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',
          'diffuseColor.a*=channelFade;\n#include <alphatest_fragment>');
      };
      const m=new T.Mesh(g,mat);m.name='guanquelou:river'+band;bank.add(m);
      return m;
    });
    const mouth=veil(.70,.23,radial('251,202,121'),T.AdditiveBlending);
    const lastRiver=RIVER[RIVER.length-1];
    mouth.position.set(X(lastRiver[0])-.08,Y(lastRiver[1]),.029);bank.add(mouth);

    const poet=new T.Group();poet.name='guanquelou:poet';tower.add(poet);
    const restPose=paper('poet_rest',.565,.565,840);
    const actionPose=paper('poet_act',.565,.565,840);
    restPose.position.set(0,.565*0.4,.015);
    actionPose.position.copy(restPose.position);
    poet.add(restPose,actionPose);
    const pose=E.wholePaperPose(restPose,actionPose);
    const stepPath=[LOWER,...STEPS,UPPER];
    const footShade=veil(.18,.059,radial('60,38,24'));
    tower.add(footShade);
    const focus=[[.51,1.64,-.31],[.78,.64,-.29],[-.62,.98,-.12],[-.41,1.34,-.12]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,started=0;
    function ease(t,a,b){const q=clamp((t-a)/(b-a),0,1);return q*q*(3-2*q);}
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i;started=now;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!opt.instant&&!STILL&&(i===3||!first)){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        if(i===3){
          from.pos.copy(to.pos);from.tgt.copy(to.tgt);
          from.pos.y-=.41;from.tgt.y-=.41;
          from.pos.x-=.24;from.tgt.x-=.24;
        }
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:i===3?3650:Math.min(1050,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,activeAct),t=STILL?3.85:Math.max(0,(now-started)/1000);
      const ready=layers[3].p>.65;
      const dusk=act===0?ease(t,.30,5.47):1;
      const sunAngle=act===0?ease(t,.22,4.99):1;
      sun.position.set(X(SUN[0])+sunAngle*.08,Y(lerp(SUN[1],SUN[2],sunAngle)),.029);
      sun.visible=ready&&act===0;
      glow.position.copy(sun.position);glow.position.z=.025;
      fade(glow,.44*(1-.88*dusk),ready&&act===0);
      fade(horizon,.19+.18*(1-dusk),ready);
      sky.material.color.setRGB(1,1-.095*dusk,1-.14*dusk);
      haze.position.x=.23+.32*Math.sin(.43*t);
      fade(haze,act>=2?.28:.12,ready);

      ripple.offset.x=-(act===1?1.15:.37)*t;
      ribbons.forEach((m,i)=>{
        m.visible=ready;
        m.material.opacity=(act===1?.50:act===3?.32:.23)*(.90+.10*Math.sin(i*2.8+t*2.3));
      });
      fade(mouth,act===1?.35+.12*Math.sin(t*2.25):.14,ready);
      mouth.scale.setScalar(.92+.13*Math.sin(t*1.6));

      const climb=act===3?ease(t,.46,3.91):0;
      const progress=climb*(stepPath.length-1);
      const step=Math.min(stepPath.length-2,Math.floor(progress)),f=progress-step;
      const a=stepPath[step],b=stepPath[step+1];
      const gait=act===3?Math.sin(Math.PI*2*progress)*(1-ease(t,3.65,4.06)):0;
      const gaze=act===2?ease(t,.67,2.61):act===3?ease(t,4.00,5.26):0;
      const slope=act===3?ease(t,.47,1.08)*(1-ease(t,3.5,4.08)):0;
      poet.visible=ready&&act>=2;
      poet.position.set(X(lerp(a[0],b[0],f)),Y(lerp(a[1],b[1],ease(f,0,1)))+.016*Math.abs(gait),.071);
      poet.rotation.z=.12*slope-.085*gaze;
      const size=lerp(.97,1.02,climb);
      const lookingUpstairs=act===3&&t>.51&&t<3.82;
      poet.scale.set(size*(lookingUpstairs?-1:1),size,size);
      const presenting=act===2?ease(t,.76,1.40)*(1-ease(t,3.97,4.75)):0;
      pose(presenting);
      footShade.position.set(poet.position.x,poet.position.y-.014,.080);
      fade(footShade,.42,ready&&act>=2);
      spots.forEach((sp,i)=>{sp.visible=ready&&act===i;});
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
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#776157');g.addColorStop(.33,'#907a61');g.addColorStop(.68,'#6c8780');g.addColorStop(1,'#537a78');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2420;i++){
        ctx.fillStyle=i%3?'rgba(239,224,187,.14)':'rgba(48,53,53,.12)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,18),E.rnd(.6,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('guanquelou',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
