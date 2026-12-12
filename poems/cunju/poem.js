/* 纸上山河 · 二年级下 · 敕勒歌 */
(function(){
  const ASSETS={
  "kid_rest_a": "./poems/cunju/assets/kid_rest_a.webp",
  "kid_rest_b": "./poems/cunju/assets/kid_rest_b.webp",
  "base": "./poems/cunju/assets/base.webp",
  "willow_mid": "./poems/cunju/assets/willow_mid.webp",
  "grass_front": "./poems/cunju/assets/grass_front.webp",
  "oriole_body": "./poems/cunju/assets/oriole_body.webp",
  "oriole_wing": "./poems/cunju/assets/oriole_wing.webp",
  "kite": "./poems/cunju/assets/kite.webp",
  "kid_body": "./poems/cunju/assets/kid_body.webp",
  "kid_arm": "./poems/cunju/assets/kid_arm.webp",
  "kid_b": "./poems/cunju/assets/kid_b.webp"
};
  const VOICES={
  "村居。高鼎。": "./poems/cunju/voice/title.mp3",
  "草长莺飞二月天": "./poems/cunju/voice/line1.mp3",
  "拂堤杨柳醉春烟": "./poems/cunju/voice/line2.mp3",
  "儿童散学归来早": "./poems/cunju/voice/line3.mp3",
  "忙趁东风放纸鸢": "./poems/cunju/voice/line4.mp3",
  "草长莺飞二月天。春草往上长，两只小黄鸟飞过去。": "./poems/cunju/voice/act1.mp3",
  "拂堤杨柳醉春烟。风一吹，长长的柳条轻扫河堤。": "./poems/cunju/voice/act2.mp3",
  "儿童散学归来早。放学啦！两个小朋友背着书包跑回来。": "./poems/cunju/voice/act3.mp3",
  "忙趁东风放纸鸢。牵好线，纸风筝迎着风越飞越高！": "./poems/cunju/voice/act4.mp3",
  "先看脚边的新芽，一点点长高了。再抬头看看，两只黄莺拍着翅膀飞过去。": "./poems/cunju/voice/tour1.mp3",
  "长长的柳条像绿辫子。风一吹，柳梢先拂过堤岸，再轻轻荡回来。": "./poems/cunju/voice/tour2.mp3",
  "看村口的小路。两个孩子背着书包，一步接一步小跑回来，在草地上蹦了一下。": "./poems/cunju/voice/tour3.mp3",
  "顺着孩子手里的细线往上看。彩纸风筝带着长尾巴飞起来了，越飞越高。": "./poems/cunju/voice/tour4.mp3"
};
  const INFO={
  "id": "cunju",
  "title": "村居",
  "author": "高鼎",
  "seal": "高",
  "grade": "二年级下",
  "gradeNum": 2,
  "lines": [
    "草长莺飞二月天",
    "拂堤杨柳醉春烟",
    "儿童散学归来早",
    "忙趁东风放纸鸢"
  ]
};
  const SAYS=[
  "草长莺飞二月天。春草往上长，两只小黄鸟飞过去。",
  "拂堤杨柳醉春烟。风一吹，长长的柳条轻扫河堤。",
  "儿童散学归来早。放学啦！两个小朋友背着书包跑回来。",
  "忙趁东风放纸鸢。牵好线，纸风筝迎着风越飞越高！"
];
  const STOPS=[
  [
    "birds",
    "草长起来，黄莺飞过",
    "先看脚边的新芽，一点点长高了。再抬头看看，两只黄莺拍着翅膀飞过去。"
  ],
  [
    "willow",
    "柳条轻扫河堤",
    "长长的柳条像绿辫子。风一吹，柳梢先拂过堤岸，再轻轻荡回来。"
  ],
  [
    "children",
    "放学了，跑回草地",
    "看村口的小路。两个孩子背着书包，一步接一步小跑回来，在草地上蹦了一下。"
  ],
  [
    "kite",
    "迎着风放风筝",
    "顺着孩子手里的细线往上看。彩纸风筝带着长尾巴飞起来了，越飞越高。"
  ]
];
  const ART={
  "treeRoot": [
    474,
    340
  ],
  "path": [
    [
      151,
      296,
      0.021
    ],
    [
      125,
      307,
      0.03
    ],
    [
      101,
      323,
      0.037
    ],
    [
      120,
      339,
      0.043
    ],
    [
      176,
      352,
      0.052
    ],
    [
      181,
      363,
      0.064
    ],
    [
      151,
      389,
      0.082
    ],
    [
      218,
      408,
      0.098
    ],
    [
      306,
      421,
      0.119
    ],
    [
      398,
      430,
      0.147
    ]
  ],
  "kite": [
    0.24,
    1.0,
    0.25,
    1.52
  ],
  "spots": [
    [
      -0.36,
      1.32,
      -0.09
    ],
    [
      0.93,
      0.93,
      -0.14
    ],
    [
      -0.45,
      0.69,
      -0.11
    ],
    [
      0.92,
      1.16,
      -0.07
    ]
  ]
};
  const META={...INFO,pose:{pitch:.142,yaw:0,target:[0,.89,-.19],dist:[5.55,4.76]},
    light:{key:0xffe5b5,keyI:1.01,keyPos:[-1.2,3.6,2.4],hemiSky:0xd8ecfd,hemiGnd:0x62775a,
      hemiI:1.025,fill:0xe4ebeb,fillI:.51,rim:0xffdf9a,rimI:.43},hasTour:true};
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:SAYS[0],
      pose:{pitch:.145,yaw:0,target:[0,.89,-.18],dist:[5.55,4.76],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:SAYS[1],
      pose:{pitch:.124,yaw:0,target:[.60,.85,-.18],dist:[5.02,4.22],noFit:true}},
    {name:META.lines[2],line:2,dur:6.70,say:SAYS[2],
      pose:{pitch:.131,yaw:0,target:[-.30,.68,-.18],dist:[4.53,3.76],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:SAYS[3],
      pose:{pitch:.056,yaw:0,target:[.12,1.096,-.18],dist:[4.12,3.53],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    const room=[.38,.46,.40,.44][act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-room,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const WIDTH=2.95,HEIGHT=WIDTH*2/3,ALIGN=-.55;
  const X=x=>WIDTH*(x/768-.5),Y=y=>HEIGHT*(1-y/512);
  const KID_A={box:[24,62,334,481],floor:[170,469],shoulder:[195,194],spool:[304,87]};
  const KID_B={box:[447,74,725,480],floor:[568,470]};
  const BIRD={box:[14,62,369,367],core:[189,251],joint:[155,245]};
  const KITE={box:[389,70,763,478],bridle:[557,214]};

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:cunju';book.add(root);
    const ease=(x,a,b)=>{
      const u=clamp((x-a)/(b-a),0,1);
      return u*u*(3-2*u);
    };
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      const map=texFromImage(ASSETS[key],w,h,false,res);
      const mat=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.35,toneMapped:false});
      const m=new T.Mesh(geo,mat);m.name='cunju:'+key;
      return m;
    }
    const layers=[
      {key:'base',z:-.77,delay:.012},{key:'willow_mid',z:-.58,delay:.061},
      {key:'grass_front',z:-.38,delay:.115}
    ].map(def=>{
      const geo=new T.PlaneGeometry(WIDTH,HEIGHT,56,42);geo.translate(0,HEIGHT/2,0);
      const mesh=paper(def.key,WIDTH,HEIGHT,1536,geo);
      mesh.name='cunju:'+def.key;
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      const points=geo.attributes.position;
      return {def,mesh,holder,mat:mesh.material,points,rest:points.array.slice()};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(ALIGN-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);l.holder.scale.set(k,k,1);
      }
    }
    const sky=layers[0].mesh;
    const stage=new T.Group();stage.name='cunju:stage';layers[2].mesh.add(stage);
    const skyHeight=.44;
    const topGeometry=new T.PlaneGeometry(WIDTH,skyHeight);
    const uv=topGeometry.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i)*.086);
    const extraSky=new T.Mesh(topGeometry,sky.material);
    extraSky.position.set(0,HEIGHT+skyHeight/2-.0007,0);sky.add(extraSky);
    function gaussian(rgb){
      const c=newCanvas(96,96),ctx=c.getContext('2d');
      const g=ctx.createRadialGradient(48,48,0,48,48,47);
      g.addColorStop(0,'rgba('+rgb+',.94)');
      g.addColorStop(.48,'rgba('+rgb+',.48)');
      g.addColorStop(1,'rgba('+rgb+',0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
      return canvasTex(c);
    }
    function veil(w,h,map){
      return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false}));
    }
    const vapor=gaussian('246,251,224');
    const mists=Array.from({length:5},(_,i)=>{
      const m=veil(.52+i*.047,.063+i*.010,vapor);
      m.name='cunju:mist'+i;layers[1].mesh.add(m);
      return m;
    });
    function coords(box,origin,unit){
      const [l,t,r,b]=box;
      const px=x=>(x-origin[0])*unit,py=y=>(origin[1]-y)*unit;
      return {w:(r-l)*unit,h:(b-t)*unit,cx:px((l+r)/2),cy:py((t+b)/2),px,py};
    }
    const birdUnit=.00135;
    const a=coords(BIRD.box,BIRD.core,birdUnit);
    const birds=[1,.76].map((size,i)=>{
      const group=new T.Group();group.name='cunju:bird'+i;stage.add(group);
      const body=paper('oriole_body',a.w,a.h,720);
      body.position.set(a.cx,a.cy,.017);
      const wing=paper('oriole_wing',a.w,a.h,720);
      const pivot=new T.Group();pivot.name='cunju:wing'+i;
      pivot.position.set(a.px(BIRD.joint[0]),a.py(BIRD.joint[1]),.005);
      wing.position.set(a.cx-pivot.position.x,a.cy-pivot.position.y,0);
      pivot.add(wing);group.add(pivot,body);
      group.scale.setScalar(size);
      return {group,pivot,size};
    });
    const shadows=gaussian('48,74,32');
    const kids=[KID_A,KID_B].map((rig,i)=>{
      const dims=coords(rig.box,rig.floor,i?.00125:.00133);
      const {w,h,cx,cy}=dims;
      const geo=new T.PlaneGeometry(w,h,22,29);
      geo.translate(cx,cy,0);
      const body=paper(i?'kid_b':'kid_body',w,h,870,geo);
      body.position.z=.017;
      const standingHeight=i?.465:.550;
      const standingWidth=standingHeight*(i?0.39700:0.41700);
      const standing=paper(i?'kid_rest_b':'kid_rest_a',standingWidth,standingHeight,870);
      standing.position.set(0,standingHeight*.5,.019);
      const kid=new T.Group();kid.name='cunju:kid'+i;kid.add(body,standing);stage.add(kid);
      const shadow=veil(i?.20:.235,.062,shadows);stage.add(shadow);
      const points=geo.attributes.position;
      return {kid,body,standing,points,rest:points.array.slice(),shadow,dims};
    });
    const lead=kids[0],d=lead.dims;
    const arm=paper('kid_arm',d.w,d.h,870);
    const wrist=new T.Group();wrist.name='cunju:reel-arm';
    wrist.position.set(d.px(KID_A.shoulder[0]),d.py(KID_A.shoulder[1]),.008);
    arm.position.set(d.cx-wrist.position.x,d.cy-wrist.position.y,0);
    wrist.add(arm);lead.kid.add(wrist);
    const spool=new T.Vector3(d.px(KID_A.spool[0])-wrist.position.x,d.py(KID_A.spool[1])-wrist.position.y,.015);
    const spoolPos=new T.Vector3();

    const k=coords(KITE.box,[(KITE.box[0]+KITE.box[2])/2,(KITE.box[1]+KITE.box[3])/2],.00145);
    const kiteGeom=new T.PlaneGeometry(k.w,k.h,20,28);
    const kite=paper('kite',k.w,k.h,790,kiteGeom);stage.add(kite);
    const kitePoints=kiteGeom.attributes.position,kiteRest=kitePoints.array.slice();
    const threadAnchor=new T.Vector3(k.px(KITE.bridle[0]),k.py(KITE.bridle[1]),.025);
    const skyEnd=new T.Vector3();
    const count=33;
    const threadGeo=new T.BufferGeometry();
    const threadPoints=new T.BufferAttribute(new Float32Array(count*3),3);
    threadGeo.setAttribute('position',threadPoints);
    const thread=new T.Line(threadGeo,new T.LineBasicMaterial({color:0x775844,
      transparent:true,opacity:.92,depthWrite:false,toneMapped:false}));
    thread.name='cunju:thread';thread.frustumCulled=false;stage.add(thread);

    const path=new T.CatmullRomCurve3(ART.path.map(([x,y,z])=>new T.Vector3(X(x),Y(y),z)),false,'centripetal');
    const route=new T.Vector3();
    const spotsMap={};
    const spots=STOPS.map(([key,title,desc],i)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...ART.spots[i]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act:i,cam:TOUR[i].cam,sprite:sp};
      root.add(sp);return sp;
    });
    let activeAct=-1,started=0,seen=null;
    function setScene(index,options={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||options.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!options.force&&!options.fresh&&now-started<700)return i;
      activeAct=i;started=now;seen=null;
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

    function update(now){
      layout();
      const act=Math.max(0,activeAct),ready=layers[2].p>.68;
      if(ready&&seen===null)seen=now;
      const t=STILL?[2.45,2.7,3.5,4.68][act]:Math.max(0,(now-(seen??started))/1000);
      extraSky.visible=ready&&act===3;
      const willow=layers[1];
      const brush=(act===1?.023:.009)*Math.sin(t*1.77-.32);
      const foot=X(ART.treeRoot[0]),bank=Y(ART.treeRoot[1]);
      for(let i=0;i<willow.points.count;i++){
        const x=willow.rest[3*i],y=willow.rest[3*i+1];
        const u=x/WIDTH+.5,v=1-y/HEIGHT;
        const fringe=ease(u,.70,.76)*(1-ease(u,.91,.97));
        const tips=fringe*ease(v,.44,.51)*(1-ease(v,.61,.67));
        willow.points.setXYZ(i,x+tips*brush,y,0);
      }
      willow.points.needsUpdate=true;
      willow.mesh.userData.brush=brush;
      mists.forEach((m,i)=>{
        m.visible=ready&&act===1;
        m.position.set(foot+.17+i*.121+Math.sin(t*.52+i*.72)*.074,
          bank+.31+i*.049+.017*Math.sin(t*.83+i),.081+i*.005);
        m.material.opacity=.31+.078*Math.sin(t*.94+i);
      });
      const grass=layers[2];
      const growth=act===0?lerp(.40,1,ease(t,.26,3.9)):1;
      grass.mesh.userData.growth=growth;
      for(let i=0;i<grass.points.count;i++){
        const x=grass.rest[i*3],y=grass.rest[i*3+1];
        const ground=Y(484);
        const stem=ease(y,ground,ground+.18);
        const shift=.032*stem*stem*Math.sin(t*2.31+x*5.8);
        grass.points.setXYZ(i,x+shift,y-(1-growth)*Math.max(0,y-ground),0);
      }
      grass.points.needsUpdate=true;

      birds.forEach(({group,pivot,size},i)=>{
        const q=clamp((t-.16-i*.66)/(4.86+i*.14),0,1);
        group.visible=ready&&act===0&&t>=.12+i*.39&&q<1;
        group.scale.setScalar(size*(.67+.33*ease(q,0,.17))*(1-.72*ease(q,.78,1)));
        group.position.set(lerp(-1.18,1.21,q),1.31+i*.19+.16*Math.sin(Math.PI*q)+.029*Math.sin(t*7.2-i),.118-i*.045);
        group.rotation.z=.095*Math.cos(q*3.8)+.036*Math.sin(t*10);
        const flap=Math.sin(t*12.4+i*2.1);
        pivot.rotation.x=.30+.70*flap;
        pivot.rotation.z=.25*flap;
        pivot.scale.y=.73+.26*flap;
      });

      const running=act===2,flying=act===3;
      const lift=flying?ease(t,.26,1.77):0;
      const launch=flying?lift*(1-ease(t,4.78,5.73)):0;
      kids.forEach(({kid,body,standing,points,rest,shadow},i)=>{
        const delay=i*.35;
        const travel=ease(t,.24+delay,4.13+delay);
        const gait=running?(1-ease(t,3.65+delay,4.18+delay)):0;
        const beat=t*11.9-i*1.1;
        const hop=running?.091*Math.sin(Math.PI*ease(t,4.04+delay,4.99+delay)):0;
        const cheer=flying&&i?.067*Math.sin(Math.PI*ease(t,.84,1.42))+
          .054*Math.sin(Math.PI*ease(t,2.48,3.13)):0;
        path.getPoint(running?travel:1,route);
        const prog=running?travel:1;
        const size=lerp(.44,1,prog)*(i?.87:1);
        const x=route.x-(i?lerp(.15,.43,prog):0)-(flying?.142+.070*lift:0);
        const y=route.y+(i?.016:0);
        const resting=i===1&&flying&&cheer<.013;
        standing.visible=resting;
        body.visible=!resting;
        kid.visible=ready&&(running||flying);
        kid.position.set(x,y+.027*gait*Math.abs(Math.sin(beat))+Math.max(0,hop+cheer),
          route.z-(i?.047:0));
        kid.scale.setScalar(size);
        kid.rotation.z=running?(-.075+.044*Math.sin(beat))*gait:(resting?.010*Math.sin(t*2.2):(i?.087:-.069)*lift);
        for(let j=0;j<points.count;j++){
          const px=rest[3*j],py=rest[3*j+1];
          const side=(px<0?-1:1)*(i?-1:1);
          const legs=1-ease(py,.041,.173);
          const stride=legs*gait*.064*Math.cos(beat)*side;
          const footLift=legs*gait*.057*Math.max(0,side*Math.sin(beat));
          points.setXYZ(j,px+stride,py+footLift,0);
        }
        points.needsUpdate=true;
        shadow.position.set(x,y-.004,route.z-.017);
        shadow.scale.setScalar(size*(1-.64*(hop+cheer)));
        shadow.visible=kid.visible;shadow.material.opacity=.55;
      });
      wrist.rotation.z=lerp(-1.65,0,launch)+.05*Math.sin(t*3.9)*launch;
      const climb=ease(t,.62,4.92);
      kite.visible=ready&&flying;
      kite.position.set(lerp(ART.kite[0],ART.kite[2],climb)+.074*climb*Math.sin(t*2.07),
        lerp(ART.kite[1],ART.kite[3],climb)+.035*climb*Math.sin(t*2.92),.235+.059*climb);
      kite.rotation.z=-.15+.13*Math.sin(t*2.17)+.13*climb;
      kite.scale.setScalar(lerp(.76,.92,climb));
      for(let i=0;i<kitePoints.count;i++){
        const x=kiteRest[3*i],y=kiteRest[3*i+1];
        const tail=1-ease(y,-.26,-.076);
        kitePoints.setXYZ(i,x+.014*tail*Math.cos(t*6-y*31),y+.030*tail*Math.sin(t*7.9-x*24),.036*tail*Math.sin(t*7.7+x*16));
      }
      kitePoints.needsUpdate=true;
      thread.visible=kite.visible;
      lead.kid.updateMatrix();wrist.updateMatrix();kite.updateMatrix();
      spoolPos.copy(spool).applyMatrix4(wrist.matrix);
      spoolPos.applyMatrix4(lead.kid.matrix);
      skyEnd.copy(threadAnchor).applyMatrix4(kite.matrix);
      for(let i=0;i<count;i++){
        const u=i/(count-1),sag=u*(1-u)*(1-climb*.87);
        threadPoints.setXYZ(i,lerp(spoolPos.x,skyEnd.x,u)+.038*sag,lerp(spoolPos.y,skyEnd.y,u)-.198*sag,
          lerp(spoolPos.z,skyEnd.z,u));
      }
      threadPoints.needsUpdate=true;
      spots.forEach((sp,i)=>{sp.visible=ready&&act===i;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      dispose(){
        const maps=new Set(),mats=new Set(),geos=new Set();
        root.traverse(o=>{
          if(o.geometry)geos.add(o.geometry);
          if(!o.material)return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex)maps.add(o.material.map);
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
      g.addColorStop(0,'#87a253');g.addColorStop(.33,'#83a05d');g.addColorStop(.72,'#658952');g.addColorStop(1,'#638d61');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2350;i++){
        ctx.fillStyle=i%3?'rgba(240,233,172,.14)':'rgba(49,79,40,.15)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,22),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('cunju',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

