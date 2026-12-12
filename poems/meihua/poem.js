/* 纸上山河 · 二年级上 · 梅花 */
(function(){
  const ASSETS={
  "base": "./poems/meihua/assets/base.webp",
  "wall_mid": "./poems/meihua/assets/wall_mid.webp",
  "plum_branch": "./poems/meihua/assets/plum_branch.webp",
  "bud": "./poems/meihua/assets/bud.webp",
  "bloom_a": "./poems/meihua/assets/bloom_a.webp",
  "bloom_b": "./poems/meihua/assets/bloom_b.webp",
  "petal": "./poems/meihua/assets/petal.webp",
  "child_rest": "./poems/meihua/assets/child_rest.webp",
  "child_act": "./poems/meihua/assets/child_act.webp"
};
  const VOICES={
  "梅花。王安石。": "./poems/meihua/voice/title.mp3",
  "墙角数枝梅": "./poems/meihua/voice/line1.mp3",
  "凌寒独自开": "./poems/meihua/voice/line2.mp3",
  "遥知不是雪": "./poems/meihua/voice/line3.mp3",
  "为有暗香来": "./poems/meihua/voice/line4.mp3",
  "墙角数枝梅。墙角伸出几枝梅花，花瓣白白的，还带着一点粉。": "./poems/meihua/voice/act1.mp3",
  "凌寒独自开。天这么冷，雪还在下，梅花自己一朵朵开了。": "./poems/meihua/voice/act2.mp3",
  "遥知不是雪。远远看着白白的一簇，闻到香气，就知道是梅花。": "./poems/meihua/voice/act3.mp3",
  "为有暗香来。风把淡淡的清香送来，他站得远远的也闻到了。": "./poems/meihua/voice/act4.mp3",
  "沿着青砖墙往上看，墙角伸出几根弯弯的梅枝。枝头有花苞，也有开了的小花。": "./poems/meihua/voice/tour1.mp3",
  "细雪还在飘，枝头圆圆的花苞一个接一个舒展开，露出暖白花瓣和黄花蕊。": "./poems/meihua/voice/tour2.mp3",
  "小娃站在远处，乍一看像雪。风送来一阵淡淡的香，他就知道那是梅花。": "./poems/meihua/voice/tour3.mp3",
  "梅花离小娃还远。风把清香送过来，他站在原地闻到了，抬手指向墙角。": "./poems/meihua/voice/tour4.mp3"
};
  const META={...{"id":"meihua","title":"梅花","author":"王安石","seal":"王","grade":"二年级上","gradeNum":2},lines:["墙角数枝梅","凌寒独自开","遥知不是雪","为有暗香来"],
    pose:{pitch:.166,yaw:0,target:[0,.77,-.12],dist:[5.52,4.70]},
    light:{key:0xfbe5d2,keyI:1.05,keyPos:[-1.1,3.8,2.3],hemiSky:0xd8e5fa,hemiGnd:0x6f6a77,
      hemiI:1.02,fill:0xd6e5f3,fillI:.49,rim:0xfce5d0,rimI:.30},hasTour:true};
  const STOPS=[
  [
    "corner",
    "墙角伸出几枝梅花",
    "沿着青砖墙往上看，墙角伸出几根弯弯的梅枝。枝头有花苞，也有开了的小花。"
  ],
  [
    "open",
    "下着雪，花也开了",
    "细雪还在飘，枝头圆圆的花苞一个接一个舒展开，露出暖白花瓣和黄花蕊。"
  ],
  [
    "look",
    "远远怎么知道是梅花",
    "小娃站在远处，乍一看像雪。风送来一阵淡淡的香，他就知道那是梅花。"
  ],
  [
    "smell",
    "风把清香送来了",
    "梅花离小娃还远。风把清香送过来，他站在原地闻到了，抬手指向墙角。"
  ]
];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"墙角数枝梅。墙角伸出几枝梅花，花瓣白白的，还带着一点粉。",
      pose:{pitch:.177,yaw:0,target:[0,.79,-.19],dist:[5.52,4.73],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:"凌寒独自开。天这么冷，雪还在下，梅花自己一朵朵开了。",
      pose:{pitch:.11,yaw:0,target:[.25,1.05,-.24],dist:[4.96,4.05],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"遥知不是雪。远远看着白白的一簇，闻到香气，就知道是梅花。",
      pose:{pitch:.103,yaw:0,target:[.00,.98,-.15],dist:[4.58,3.82],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"为有暗香来。风把淡淡的清香送来，他站得远远的也闻到了。",
      pose:{pitch:.10,yaw:0,target:[.12,.92,-.18],dist:[4.17,3.49],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-(act===2?.64:.41),...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.96,H=W*2/3,REF_Z=-.56;
  const CORNER=[655,392], SNOW_CAP=[470,157], SCENT=9;
  const BLOOMS=[
    [170,67,.151,1.55],[203,103,.143,0],[215,127,.162,.56],[251,141,.137,1.23],
    [267,161,.113,2.6],[160,234,.147,0],[203,247,.166,.77],[263,237,.165,2.30],
    [303,229,.123,3.11],[343,302,.190,1.14],[312,289,.147,2.88],[360,314,.163,0],
    [394,270,.165,1.86],[424,238,.171,2.65],[453,271,.152,0],[508,322,.161,2.02],
    [533,311,.145,3.20],[563,235,.174,1.34],[615,267,.166,0],[454,151,.156,.97],
    [403,145,.152,2.42],[346,117,.158,1.62],[311,90,.130,0]
  ];
  const X=x=>W*(x/768-.5), Y=y=>H*(1-y/512);
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group(); root.name='poem:meihua'; book.add(root);
    const paperMaps=new Map();
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      if(!paperMaps.has(key)) paperMaps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const mat=new T.MeshBasicMaterial({map:paperMaps.get(key),side:T.DoubleSide,alphaTest:.27,toneMapped:false});
      return new T.Mesh(geo,mat);
    }
    const layers=[{key:'base',z:-.74,delay:.014},{key:'wall_mid',z:-.56,delay:.067},
      {key:'plum_branch',z:-.37,delay:.124}].map(def=>{
      const geo=new T.PlaneGeometry(W,H);
      geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1536,geo);
      mesh.name='meihua:'+def.key;
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF_Z-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    const twigSheet=layers[2].mesh;
    const twig=new T.Group();
    twig.name='meihua:twig';
    twig.position.set(X(CORNER[0]),Y(CORNER[1]),0);
    layers[2].holder.add(twig);
    // The engine raises the sheet; flowers follow the same height and sway together around its root.
    const flowers=BLOOMS.map(([x,y,size,when],i)=>{
      const position=new T.Group();
      position.position.set(X(x)-twig.position.x,Y(y)-twig.position.y,.034);
      position.rotation.z=(i%4-1.6)*.23;
      const bud=paper('bud',size*.49,size*.62,400);
      const bloom=paper(i%2?'bloom_a':'bloom_b',size,size*.87,550);
      bud.position.y=size*.18;
      bloom.position.y=size*.19;
      bloom.material.transparent=true;bloom.material.depthWrite=false;bloom.material.alphaTest=.08;
      bloom.renderOrder=3;
      bud.position.z=.008;
      position.add(bud,bloom);twig.add(position);
      bloom.name='meihua:bloom'+i;
      return {position,bud,bloom,when};
    });
    const frontP=twigSheet.geometry.attributes.position;
    const restBranch=frontP.array.slice();

    function ink(w,h,draw){
      const c=newCanvas(w,h);draw(c.getContext('2d'));return canvasTex(c);
    }
    function dotmap(rgb){
      return ink(112,112,ctx=>{
        const g=ctx.createRadialGradient(56,56,0,56,56,55);
        g.addColorStop(0,'rgba('+rgb+',.82)');
        g.addColorStop(.42,'rgba('+rgb+',.35)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;ctx.fillRect(0,0,112,112);
      });
    }
    function veil(w,h,map,blending=T.NormalBlending){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:0,toneMapped:false,blending}));
      root.add(m);return m;
    }
    function fade(m,amount,ready){
      m.visible=ready&&amount>.012;
      m.material.opacity=amount;
    }
    const snowLight=veil(.67,.21,dotmap('177,222,255'),T.AdditiveBlending);
    snowLight.position.set(X(SNOW_CAP[0]),Y(SNOW_CAP[1]),-.51);
    const warm=veil(.56,.46,dotmap('252,204,146'),T.AdditiveBlending);
    warm.position.set(X(BLOOMS[SCENT][0]),Y(BLOOMS[SCENT][1])+.055,-.29);
    warm.renderOrder=1;
    const shadow=veil(.47,.29,dotmap('55,77,109'));
    shadow.rotation.x=-Math.PI/2;
    const kid=new T.Group();kid.name='meihua:child';root.add(kid);
    const restPose=paper('child_rest',1.24,1.24,840);
    const actionPose=paper('child_act',1.24,1.24,840);
    restPose.position.set(0,1.24*0.4,.015);
    actionPose.position.copy(restPose.position);
    kid.add(restPose,actionPose);
    const pose=E.wholePaperPose(restPose,actionPose);

    let seed=1841;
    function rnd(){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    }
    const snowCount=157, snowPos=new Float32Array(snowCount*3), snowTone=new Float32Array(snowCount*3);
    const snowSeeds=Array.from({length:snowCount},(_,i)=>{
      const brightness=.70+rnd()*.30;
      snowTone.set([brightness*.9,brightness*.95,brightness],3*i);
      return {x:rnd()*2.46-1.23,y:rnd(),z:rnd()*.92-.46,speed:.17+rnd()*.24,phase:rnd()*6.28};
    });
    const snowGeometry=new T.BufferGeometry();
    snowGeometry.setAttribute('position',new T.BufferAttribute(snowPos,3));
    snowGeometry.setAttribute('color',new T.BufferAttribute(snowTone,3));
    const snow=new T.Points(snowGeometry,new T.PointsMaterial({
      map:dotmap('242,249,255'),size:.045,transparent:true,vertexColors:true,depthWrite:false,
      opacity:0,toneMapped:false}));
    snow.name='meihua:snow';snow.frustumCulled=false;root.add(snow);
    const petals=[.031,.024].map(size=>{
      const m=paper('petal',size,size*1.2,180);
      m.name='meihua:petal';root.add(m);return m;
    });
    const focus=[[-.22,1.21,-.19],[.55,1.28,-.19],[-.50,.88,.32],[.20,.96,.15]];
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
    const source=new T.Vector3(),destination=new T.Vector3();
    function update(now){
      layout();
      const act=Math.max(0,activeAct),t=STILL?3.7:Math.max(0,(now-started)/1000);
      const ready=layers[2].p>.63;
      const sway=(act===1?.022:.012)*Math.sin(t*(act===1?2.35:1.53));
      const cx=X(CORNER[0]),cy=Y(CORNER[1]);
      twig.position.y=cy+twigSheet.position.y;
      twig.rotation.z=sway;
      const sn=Math.sin(sway),cs=Math.cos(sway);
      for(let i=0;i<frontP.count;i++){
        const dx=restBranch[i*3]-cx,dy=restBranch[i*3+1]-cy;
        frontP.setXY(i,cx+dx*cs-dy*sn,cy+dx*sn+dy*cs);
      }
      frontP.needsUpdate=true;
      flowers.forEach(({position,bud,bloom,when})=>{
        const opening=when===0||act>1?1:act===1?ease(t,when,when+1.58):0;
        position.visible=ready;
        bud.visible=opening<.92;bud.scale.setScalar(1-.34*opening);
        bloom.visible=opening>.015;
        bloom.scale.setScalar(lerp(.25,1,opening));
        bloom.material.opacity=opening;
        bloom.material.color.setScalar(act>=2?1.10:1.01);
      });

      const walk=act===2?ease(t,.23,1.64):0;
      const step=act===2?Math.sin(t*7.8)*(1-ease(t,1.09,1.67)):0;
      const inhale=act===3?ease(t,1.91,3.28)*(1-ease(t,3.67,4.24)):0;
      const nod=act===3?Math.sin(Math.PI*ease(t,4.33,4.86))+.55*Math.sin(Math.PI*ease(t,5.06,5.48)):0;
      kid.visible=ready&&act>=2;
      const kidX=act===2?lerp(-1.13,-.78,walk):-.78;
      kid.position.set(kidX,.013+.021*Math.abs(step)+.014*inhale,.28);
      kid.rotation.z=-.054*step+.021*inhale;
      kid.scale.setScalar(1+.021*inhale);
      const point=act===3?ease(t,3.76,4.26)*(1-ease(t,5.0,5.65)):0;
      pose(point);
      shadow.position.set(kidX,.015,kid.position.z+.028);
      fade(shadow,.44,ready&&act>=2);
      fade(snowLight,(.24+.15*Math.sin(t*1.67))*ease(t,.32,2.2),ready&&act===2);
      fade(warm,(.22+.06*Math.sin(t*1.52))*ease(t,.45,2.94),ready&&act>=2);

      const flurry=act===1?ease(t,.04,1.1):act===2?.40:act===3?.15:0;
      fade(snow,flurry*.78,ready);
      snowSeeds.forEach((s,i)=>{
        const y=1.97-((s.y*1.97+t*s.speed)%1.97);
        snowPos[3*i]=s.x+.10*Math.sin(s.phase+t*1.7)+(.17-t*.055);
        snowPos[3*i+1]=y;snowPos[3*i+2]=s.z;
      });
      snowGeometry.attributes.position.needsUpdate=true;
      source.set(0,.06,.015);
      flowers[SCENT].position.localToWorld(source);root.worldToLocal(source);
      destination.set(.145,.82,.045);
      kid.localToWorld(destination);root.worldToLocal(destination);
      petals.forEach((petal,i)=>{
        const p=clamp((t-2.30-i*.37)/1.78,0,1);
        petal.visible=ready&&act===3&&p>0&&p<1;
        petal.position.copy(source).lerp(destination,p);
        petal.position.y+=.09*Math.sin(Math.PI*p+i*.52)-.14*p*p;
        petal.position.z+=.12*Math.sin(Math.PI*p);
        petal.rotation.set(.38*Math.sin(p*6),p*1.5,p*6.5+i);
      });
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
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#718bb3');g.addColorStop(.48,'#8ba1c7');g.addColorStop(1,'#aab4ca');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2370;i++){
        ctx.fillStyle=i%3?'rgba(235,241,249,.15)':'rgba(36,71,111,.085)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,16),E.rnd(.6,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('meihua',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();
