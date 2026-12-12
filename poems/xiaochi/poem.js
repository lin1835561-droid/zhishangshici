/* 纸上山河 · 一年级下 · 小池 */
(function(){
  const ASSETS={
  "base": "./poems/xiaochi/assets/base.webp",
  "tree_mid": "./poems/xiaochi/assets/tree_mid.webp",
  "stone_front": "./poems/xiaochi/assets/stone_front.webp",
  "lotus_tip": "./poems/xiaochi/assets/lotus_tip.webp",
  "dragonfly_body": "./poems/xiaochi/assets/dragonfly_body.webp",
  "dragonfly_wing_l": "./poems/xiaochi/assets/dragonfly_wing_l.webp",
  "dragonfly_wing_r": "./poems/xiaochi/assets/dragonfly_wing_r.webp"
};
  const VOICES={
  "小池。杨万里。": "./poems/xiaochi/voice/title.mp3",
  "泉眼无声惜细流": "./poems/xiaochi/voice/line1.mp3",
  "树阴照水爱晴柔": "./poems/xiaochi/voice/line2.mp3",
  "小荷才露尖尖角": "./poems/xiaochi/voice/line3.mp3",
  "早有蜻蜓立上头": "./poems/xiaochi/voice/line4.mp3",
  "泉眼无声惜细流。石缝里流出一细缕泉水，悄悄流进小池。": "./poems/xiaochi/voice/act1.mp3",
  "树阴照水爱晴柔。阳光暖暖的，绿树的影子在水里轻轻晃。": "./poems/xiaochi/voice/act2.mp3",
  "小荷才露尖尖角。小荷叶从水里冒出来，先看见一个尖尖角。": "./poems/xiaochi/voice/act3.mp3",
  "早有蜻蜓立上头。红蜻蜓飞来了，轻轻停在小荷叶的尖尖上。": "./poems/xiaochi/voice/act4.mp3",
  "看左边青石的小缝，泉水细细的，轻轻流进小池，荡开小圈圈。": "./poems/xiaochi/voice/tour1.mp3",
  "池边的树枝轻轻晃，映在水里的绿叶也跟着波纹摇起来。": "./poems/xiaochi/voice/tour2.mp3",
  "一片还卷着的小荷叶从水下慢慢升上来。最先冒出来的是它的尖尖角。": "./poems/xiaochi/voice/tour3.mp3",
  "红蜻蜓扇着翅膀飞过来，绕了一小圈，脚轻轻落在荷叶最尖的地方。": "./poems/xiaochi/voice/tour4.mp3"
};
  const META={...{"id":"xiaochi","title":"小池","author":"杨万里","seal":"杨","grade":"一年级下","gradeNum":1},lines:["泉眼无声惜细流","树阴照水爱晴柔","小荷才露尖尖角","早有蜻蜓立上头"],
    pose:{pitch:.19,yaw:0,target:[0,.74,-.15],dist:[5.48,4.56]},
    light:{key:0xffeccc,keyI:1.05,keyPos:[-1.10,3.7,2.4],hemiSky:0xd9ede5,hemiGnd:0x557768,
      hemiI:1.07,fill:0xe7eed6,fillI:.49,rim:0xfff0c9,rimI:.31},hasTour:true};
  const STOPS=[
  [
    "spring",
    "石缝里流出一缕水",
    "看左边青石的小缝，泉水细细的，轻轻流进小池，荡开小圈圈。"
  ],
  [
    "shade",
    "水里也有一棵绿树",
    "池边的树枝轻轻晃，映在水里的绿叶也跟着波纹摇起来。"
  ],
  [
    "tip",
    "小荷冒出尖尖角",
    "一片还卷着的小荷叶从水下慢慢升上来。最先冒出来的是它的尖尖角。"
  ],
  [
    "land",
    "红蜻蜓停在尖尖上",
    "红蜻蜓扇着翅膀飞过来，绕了一小圈，脚轻轻落在荷叶最尖的地方。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"泉眼无声惜细流。石缝里流出一细缕泉水，悄悄流进小池。",
      pose:{pitch:.17,yaw:0,target:[-.10,.76,-.19],dist:[5.45,4.62],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:"树阴照水爱晴柔。阳光暖暖的，绿树的影子在水里轻轻晃。",
      pose:{pitch:.22,yaw:0,target:[.03,.91,-.18],dist:[4.88,4.00],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"小荷才露尖尖角。小荷叶从水里冒出来，先看见一个尖尖角。",
      pose:{pitch:.29,yaw:0,target:[.23,.45,.05],dist:[4.30,3.58],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"早有蜻蜓立上头。红蜻蜓飞来了，轻轻停在小荷叶的尖尖上。",
      pose:{pitch:.19,yaw:0,target:[.35,.55,.12],dist:[3.91,3.18],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.42,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.92,H=W*2/3,REF_Z=-.55;
  const SPRING=[170,274], SPLASH=[225,310], CANOPY=[140,0,768,206];
  const LEAF={bounds:[70,12,252,509],tip:[232,17],foot:[158,503],unit:.00122};
  const FLY={bounds:[9,3,730,413],foot:[558,370],pivot:[440,258],unit:.00090};
  const X=x=>W*(x/768-.5), Y=y=>H*(1-y/512);

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:xiaochi';
    book.add(root);
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.29,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.73,delay:.008},{key:'tree_mid',z:-.55,delay:.068},{key:'stone_front',z:-.37,delay:.12}
    ].map(def=>{
      const geo=new T.PlaneGeometry(W,H,20,14);
      geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      mesh.name='xiaochi:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF_Z-c.z);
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
    function effect(w,h,map,blending=T.NormalBlending,geo=new T.PlaneGeometry(w,h)){
      const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,
        opacity:0,toneMapped:false,blending});
      const m=new T.Mesh(geo,mat);
      root.add(m);
      return m;
    }
    function show(m,value,ready){
      m.visible=ready&&value>.012;m.material.opacity=value;
    }
    const ringMap=ink(112,112,ctx=>{
      const g=ctx.createRadialGradient(56,56,32,56,56,55);
      g.addColorStop(0,'rgba(224,252,221,0)');
      g.addColorStop(.52,'rgba(224,252,221,.82)');
      g.addColorStop(.72,'rgba(218,249,215,.29)');
      g.addColorStop(1,'rgba(218,249,215,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,112,112);
    });
    const rings=Array.from({length:4},(_,i)=>{
      const m=effect(.48,.48,ringMap);
      m.rotation.x=-Math.PI/2;
      m.position.set(.40,.018,.28);
      m.name='xiaochi:pool-ring'+i;
      return m;
    });
    const springRings=Array.from({length:3},()=>{
      const m=effect(.27,.085,ringMap);
      m.position.set(X(SPLASH[0]),Y(SPLASH[1]),-.51);
      return m;
    });
    const STEPS=36;
    const springMap=ink(256,64,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,64);
      g.addColorStop(0,'rgba(202,242,236,0)');
      g.addColorStop(.35,'rgba(177,231,224,.50)');
      g.addColorStop(.48,'rgba(241,253,231,.95)');
      g.addColorStop(.64,'rgba(192,240,236,.76)');
      g.addColorStop(1,'rgba(202,242,236,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,256,64);
      for(let i=0;i<8;i++){
        const x=i*35;
        const light=ctx.createLinearGradient(x,0,x+30,0);
        light.addColorStop(0,'transparent');light.addColorStop(.5,'rgba(249,255,239,.42)');
        light.addColorStop(1,'transparent');
        ctx.fillStyle=light;ctx.fillRect(x,26,30,16);
      }
    });
    springMap.wrapS=T.RepeatWrapping;
    const spring=effect(1,1,springMap,T.NormalBlending,new T.PlaneGeometry(1,1,STEPS,1));
    spring.name='xiaochi:spring';spring.frustumCulled=false;
    function stream(now,amount){
      const attr=spring.geometry.attributes.position;
      const uvs=spring.geometry.attributes.uv;
      const sx=X(SPRING[0]),sy=Y(SPRING[1]),ex=X(SPLASH[0]),ey=Y(SPLASH[1]);
      for(let i=0;i<=STEPS;i++){
        const f=i/STEPS,p=f*amount;
        const x=lerp(sx,ex,p),y=lerp(sy,ey,p*p)+.018*Math.sin(Math.PI*p);
        const z=-.525+.071*p+.031*p*p;
        const width=(.005+.011*Math.sin(Math.PI*p)+.004*p)*Math.min(1,(1-f)*7+.16);
        attr.setXYZ(i,x,y+width,z);attr.setXYZ(i+STEPS+1,x,y-width,z+.01);
        uvs.setX(i,p-now*.77);uvs.setX(i+STEPS+1,p-now*.77);
      }
      attr.needsUpdate=uvs.needsUpdate=true;
    }
    const branch=layers[1].mesh.geometry.attributes.position;
    const branchRest=branch.array.slice();
    const reflected=paper('tree_mid',1.92,.96,1400,new T.PlaneGeometry(1.92,.96,24,16));
    reflected.name='xiaochi:reflection';
    reflected.rotation.x=-Math.PI/2;
    reflected.position.set(.19,.009,.16);
    reflected.material.transparent=true;
    reflected.material.depthWrite=false;
    reflected.material.alphaTest=.022;
    reflected.material.color.set(0xa1d2b2);
    reflected.material.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 reflectionXY;\n'+shader.vertexShader;
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nreflectionXY=position.xy;');
      shader.fragmentShader='varying vec2 reflectionXY;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',
        '#include <alphatest_fragment>\ndiffuseColor.a *= (1.0-smoothstep(.68,.96,abs(reflectionXY.x)))*(1.0-smoothstep(.31,.48,abs(reflectionXY.y)));');
    };
    reflected.renderOrder=2;
    root.add(reflected);
    const refUV=reflected.geometry.attributes.uv;
    const originalUV=refUV.array.slice();
    function reflection(t,amount){
      const [l,top,r,b]=CANOPY;
      for(let i=0;i<refUV.count;i++){
        const u=originalUV[2*i],v=originalUV[2*i+1];
        const x=lerp(l,r,u)/768+.009*Math.sin(v*30+t*2.2)*amount;
        const y=1-lerp(top,b,v)/512+.005*Math.sin(u*15+v*12-t*1.7)*amount;
        refUV.setXY(i,x,y);
      }
      refUV.needsUpdate=true;
    }
    const sunMap=ink(180,160,ctx=>{
      const g=ctx.createRadialGradient(90,84,3,90,84,77);
      g.addColorStop(0,'rgba(247,239,170,.63)');
      g.addColorStop(.48,'rgba(238,232,171,.25)');
      g.addColorStop(1,'rgba(238,232,171,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,180,160);
    });
    const sun=effect(1.76,.95,sunMap,T.AdditiveBlending);
    sun.rotation.x=-Math.PI/2;
    sun.position.set(.39,.012,-.16);
    const plant=new T.Group(), insect=new T.Group();
    plant.name='xiaochi:plant';insect.name='xiaochi:insect';root.add(plant,insect);
    const {bounds:[ll,lt,lr,lb],foot:[lfx,lfy],tip:[ltx,lty],unit:lu}=LEAF;
    const leaf=paper('lotus_tip',(lr-ll)*lu,(lb-lt)*lu,590);
    leaf.position.set(((ll+lr)/2-lfx)*lu,(lfy-(lt+lb)/2)*lu,0);
    leaf.material.onBeforeCompile=shader=>{
      shader.uniforms.pondLevel={value:book.position.y+.008};
      shader.vertexShader='varying float leafY;\n'+shader.vertexShader;
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nleafY=(modelMatrix*vec4(position,1.0)).y;');
      shader.fragmentShader='uniform float pondLevel; varying float leafY;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',
        'if (leafY<pondLevel) discard;\n#include <alphatest_fragment>');
    };
    plant.add(leaf);
    const leafTip=new T.Vector3(), flySpot=new T.Vector3();
    const leafHeight=(lfy-lty)*lu;
    const {bounds:[fl,ft,fr,fb],foot:[ffx,ffy],pivot:[fpx,fpy],unit:fu}=FLY;
    function insectPiece(key){
      const m=paper(key,(fr-fl)*fu,(fb-ft)*fu,700);
      m.position.set(((fl+fr)/2-ffx)*fu,(ffy-(ft+fb)/2)*fu,0);
      return m;
    }
    const flyBody=insectPiece('dragonfly_body');flyBody.position.z=.025;insect.add(flyBody);
    const wings=['l','r'].map((key,i)=>{
      const hinge=new T.Group(),m=insectPiece('dragonfly_wing_'+key);
      hinge.name='xiaochi:wing-'+key;
      hinge.position.set((fpx-ffx)*fu,(ffy-fpy)*fu,-.014+i*.012);
      m.position.x-=hinge.position.x;m.position.y-=hinge.position.y;
      hinge.add(m);insect.add(hinge);return hinge;
    });

    const focus=[[-.69,.81,-.35],[.36,.105,.48],[.52,.063,.38],[.64,.64,.34]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,started=0;
    function ease(t,a,b){
      const q=clamp((t-a)/(b-a),0,1);return q*q*(3-2*q);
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
      const water=act===0?ease(t,.13,2.79):1;
      stream(t,.16+.84*water);
      show(spring,(act===0?.92:.49)*ease(t,.10,1.28),ready);
      for(let i=0;i<springRings.length;i++){
        const p=(t*.81+i*.328)%1;
        springRings[i].scale.setScalar(.44+p*1.24);
        show(springRings[i],(1-p)*water*(act===0?.57:.24),ready);
      }
      const breeze=Math.sin(t*1.45)*.033;
      for(let i=0;i<branch.count;i++){
        const x=branchRest[i*3],y=branchRest[i*3+1],w=(y/H)**2*clamp((1.6-x)*.58,0,1);
        branch.setXY(i,x+breeze*w,y+breeze*w*.54);
      }
      branch.needsUpdate=true;
      const mirror=act===1?lerp(.19,.76,ease(t,.18,2.44)):act>1?.29:.16;
      reflection(t,act===1?1:.44);
      reflected.position.z=act===1?-.14:.16;
      show(reflected,mirror,ready);
      show(sun,(act===1?.58:.22)*(.83+.17*Math.sin(t*1.25)),ready);
      sun.position.x=.45+.22*Math.sin(t*.67);

      const rise=act===2?ease(t,.87,4.52):act===3?1:0;
      plant.visible=ready&&act>=2;
      plant.position.set(.40,lerp(-leafHeight-.011,.012,rise),.28);
      plant.rotation.z=.036*Math.sin(t*1.78)*rise;
      for(let i=0;i<rings.length;i++){
        const p=(t*.62+i*.248)%1;
        rings[i].scale.setScalar(.42+p*1.25);
        const growth=act===2?ease(t,.47,.91)*(1-.55*ease(t,3.48,5.65)):act===3?.34:0;
        show(rings[i],growth*(1-p)*.68,ready);
      }
      leafTip.set((ltx-lfx)*lu,leafHeight,.018);
      plant.localToWorld(leafTip);root.worldToLocal(leafTip);
      const landing=ease(t,.18,3.68);
      const flight=1-landing;
      flySpot.copy(leafTip);
      flySpot.x-=flight*(.67+.25*Math.sin(landing*Math.PI*2));
      flySpot.y+=flight*(.32+.20*Math.sin(Math.PI*landing));
      flySpot.z-=flight*(.29+.42*Math.sin(Math.PI*landing*1.26));
      insect.visible=ready&&act===3&&t>.10;
      insect.position.copy(flySpot);
      insect.scale.setScalar(lerp(.48,.55,landing));
      insect.rotation.z=.22*Math.sin(landing*Math.PI*2)*flight;
      insect.rotation.y=-.31*Math.sin(landing*Math.PI)*flight;
      const flickA=Math.sin(Math.PI*ease(t,3.80,4.10));
      const flickB=Math.sin(Math.PI*ease(t,4.27,4.56));
      const flap=flight*.62*Math.sin(t*41)+.22*(flickA+flickB);
      for(let i=0;i<wings.length;i++){
        const side=i?1:-1;
        wings[i].rotation.x=side*(flap+.19*landing);
        wings[i].rotation.z=side*(.15*landing+.22*flap);
        wings[i].rotation.y=side*.22*landing;
      }
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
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
      g.addColorStop(0,'#2d7d72');g.addColorStop(.47,'#54a58d');g.addColorStop(1,'#8ec4a4');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2150;i++){
        ctx.fillStyle=i%3?'rgba(239,253,223,.12)':'rgba(26,104,84,.09)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,18),E.rnd(.6,1.8));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('xiaochi',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
