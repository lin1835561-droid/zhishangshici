/* 纸上山河 · 三年级上 · 所见 */
(function(){
  const ASSETS={
  "base": "./poems/suojian/assets/base.webp",
  "canopy": "./poems/suojian/assets/canopy.webp",
  "cow": "./poems/suojian/assets/cow.webp",
  "tail": "./poems/suojian/assets/tail.webp",
  "leg_far_hind": "./poems/suojian/assets/leg_far_hind.webp",
  "leg_near_hind": "./poems/suojian/assets/leg_near_hind.webp",
  "leg_far_front": "./poems/suojian/assets/leg_far_front.webp",
  "leg_near_front": "./poems/suojian/assets/leg_near_front.webp",
  "cicada": "./poems/suojian/assets/cicada.webp",
  "wing_left": "./poems/suojian/assets/wing_left.webp",
  "wing_right": "./poems/suojian/assets/wing_right.webp",
  "herdboy_riding": "./poems/suojian/assets/herdboy_riding.webp",
  "herdboy_bracing": "./poems/suojian/assets/herdboy_bracing.webp",
  "herdboy_sliding": "./poems/suojian/assets/herdboy_sliding.webp",
  "herdboy_landing": "./poems/suojian/assets/herdboy_landing.webp",
  "herdboy_still": "./poems/suojian/assets/herdboy_still.webp",
  "herdboy_reach": "./poems/suojian/assets/herdboy_reach.webp"
};
  const VOICES={
  "所见。袁枚。": "./poems/suojian/voice/title.mp3",
  "牧童骑黄牛": "./poems/suojian/voice/line1.mp3",
  "歌声振林樾": "./poems/suojian/voice/line2.mp3",
  "意欲捕鸣蝉": "./poems/suojian/voice/line3.mp3",
  "忽然闭口立": "./poems/suojian/voice/line4.mp3",
  "牧童骑黄牛。小牧童骑着黄牛，晃悠悠走进树林。": "./poems/suojian/voice/act1.mp3",
  "歌声振林樾。他仰起头唱歌，响亮的歌声传遍了树林。": "./poems/suojian/voice/act2.mp3",
  "意欲捕鸣蝉。树上有只知了在叫，他滑下牛背，踮起脚往上看。": "./poems/suojian/voice/act3.mp3",
  "忽然闭口立。他一下子闭上嘴，站住不动，怕把知了吓跑。": "./poems/suojian/voice/act4.mp3",
  "数数牛脚，前脚后脚轮着往前走。小牧童坐在牛背上，跟着轻轻晃。": "./poems/suojian/voice/tour1.mp3",
  "他抬头张大嘴唱歌，歌声飘到树叶间。": "./poems/suojian/voice/tour2.mp3",
  "树干上的知了在抖翅膀。牧童从牛背滑下来，踮起脚仔细瞧。": "./poems/suojian/voice/tour3.mp3",
  "他的嘴闭上了，脚也停住了。他想离知了近一点，又怕惊动它。": "./poems/suojian/voice/tour4.mp3"
};
  const INFO={
  "id": "suojian",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "所见",
  "author": "袁枚",
  "seal": "袁",
  "lines": [
    "牧童骑黄牛",
    "歌声振林樾",
    "意欲捕鸣蝉",
    "忽然闭口立"
  ]
};
  const SAYS=[
  "牧童骑黄牛。小牧童骑着黄牛，晃悠悠走进树林。",
  "歌声振林樾。他仰起头唱歌，响亮的歌声传遍了树林。",
  "意欲捕鸣蝉。树上有只知了在叫，他滑下牛背，踮起脚往上看。",
  "忽然闭口立。他一下子闭上嘴，站住不动，怕把知了吓跑。"
];
  const STOPS=[
  [
    "ride",
    "骑牛走进树林",
    "数数牛脚，前脚后脚轮着往前走。小牧童坐在牛背上，跟着轻轻晃。"
  ],
  [
    "sing",
    "歌声传进树林",
    "他抬头张大嘴唱歌，歌声飘到树叶间。"
  ],
  [
    "cicada",
    "发现一只知了",
    "树干上的知了在抖翅膀。牧童从牛背滑下来，踮起脚仔细瞧。"
  ],
  [
    "quiet",
    "一下子安静下来",
    "他的嘴闭上了，脚也停住了。他想离知了近一点，又怕惊动它。"
  ]
];
  const MID='canopy',GROUND=['#749b58','#8ba45c','#baaa78'];
  const POINTS=[[-.39,1.01,.23],[-.15,1.43,.26],[.91,1.12,.29],[.51,1.07,.32]];
  const VIEWS=[
    {pitch:.130,yaw:0,target:[.04,.84,-.10],dist:[5.65,4.78],noFit:true},
    {pitch:.106,yaw:0,target:[.30,.84,-.09],dist:[5.26,4.36],noFit:true},
    {pitch:.107,yaw:0,target:[.47,.77,-.08],dist:[4.83,3.94],noFit:true},
    {pitch:.099,yaw:0,target:[.55,.72,-.07],dist:[4.51,3.68],noFit:true}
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
    function texture(key,w,h,res){
      if(!maps.has(key))maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      return maps.get(key);
    }
    function paper(key,w,h,res,soft=false){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:texture(key,w,h,res),alphaTest:soft?.035:.43,transparent:soft,depthWrite:!soft,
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
    const animate=makeActors({T,root,stage,layers,paper,painted,ease,lerp,texture});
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
        const tex=new Set(maps.values()),mat=new Set(),geo=new Set();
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp,texture}){
    function cut(parent,key,w,h,px,py,z,res=620){
      const joint=new T.Group();
      joint.name=key+'-joint';joint.position.set((px-.5)*w,(.5-py)*h,z);
      const mesh=paper(key,w,h,res);
      mesh.position.set(-joint.position.x,-joint.position.y,0);
      joint.add(mesh);parent.add(joint);
      return joint;
    }
    const cow=new T.Group();
    cow.name='walking-ox';stage.add(cow);
    const w=1.46,h=.793;
    cow.add(paper('cow',w,h,1080));
    const tail=cut(cow,'tail',w,h,.213,.285,-.022,780);
    const legs=[
      cut(cow,'leg_far_hind',w,h,.163,.57,-.042,780),
      cut(cow,'leg_near_hind',w,h,.285,.56,-.013,780),
      cut(cow,'leg_far_front',w,h,.708,.55,-.049,780),
      cut(cow,'leg_near_front',w,h,.632,.50,-.011,780)
    ];
    const shadeMap=painted(192,64,ctx=>{
      ctx.scale(3,1);
      const g=ctx.createRadialGradient(32,32,3,32,32,30);
      g.addColorStop(0,'rgba(65,49,31,.43)');
      g.addColorStop(.50,'rgba(65,49,31,.23)');
      g.addColorStop(1,'rgba(65,49,31,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
    });
    const shadow=new T.Mesh(new T.PlaneGeometry(1.33,.106),new T.MeshBasicMaterial({
      map:shadeMap,transparent:true,depthWrite:false,toneMapped:false}));
    shadow.position.z=.080;stage.add(shadow);
    // Every body drawing uses the same neckline and the same face.
    const child=new T.Group();
    child.name='shepherd';stage.add(child);
    const size=.670/.74;
    const bodyKeys=['riding','bracing','sliding','landing','still','reach'].map(key=>'herdboy_'+key);
    const bodyMaps=bodyKeys.map(key=>texture(key,size,size,896));
    const body=paper('herdboy_riding',size,size,896);
    body.name='herdboy-body';
    body.position.y=size*(294/896-.5);
    child.add(body);

    // Blend on one cutout. Shared clothing stays opaque and the background
    // cannot show through when the pose changes.
    const poseFrom={value:bodyMaps[0]},poseTo={value:bodyMaps[1]},poseMix={value:0};
    body.material.alphaTest=.5;
    body.material.onBeforeCompile=shader=>{
      shader.uniforms.poseFrom=poseFrom;
      shader.uniforms.poseTo=poseTo;
      shader.uniforms.poseMix=poseMix;
      shader.fragmentShader='uniform sampler2D poseFrom, poseTo; uniform float poseMix;\n'
        +shader.fragmentShader.replace('#include <map_fragment>',`
        vec4 first=texture2D(poseFrom,vMapUv);
        vec4 next=texture2D(poseTo,vMapUv);
        float firstAlpha=first.a*(1.0-poseMix);
        float nextAlpha=next.a*poseMix;
        float coverage=firstAlpha+nextAlpha;
        vec3 color=(first.rgb*firstAlpha+next.rgb*nextAlpha)/max(coverage,0.0001);
        diffuseColor*=vec4(color,coverage);
      `);
    };

    function playPose(index,progress){
      poseFrom.value=bodyMaps[index];
      poseTo.value=bodyMaps[index+1];
      poseMix.value=ease(progress,.20,.80);
      body.userData.pose=progress<.5?bodyKeys[index]:bodyKeys[index+1];
    }

    const footShadow=new T.Mesh(new T.PlaneGeometry(.24,.060),new T.MeshBasicMaterial({
      map:shadeMap,transparent:true,depthWrite:false,toneMapped:false
    }));
    footShadow.position.y=.246;
    footShadow.position.z=.214;
    stage.add(footShadow);

    const chirp=new T.Group();
    chirp.name='cicada-on-bark';
    chirp.position.set(.975,1.173,.065);
    chirp.rotation.z=-.09;
    stage.add(chirp);
    const iw=.222,ih=.282;
    chirp.add(paper('cicada',iw,ih,620));
    const wings=[
      {joint:cut(chirp,'wing_left',iw,ih,.436,.311,-.013,610),side:-1},
      {joint:cut(chirp,'wing_right',iw,ih,.657,.324,-.009,610),side:1}
    ];
    function symbol(chars,color){
      return painted(145,145,ctx=>{
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 103px "Segoe UI Symbol",serif';
        ctx.lineWidth=8;ctx.strokeStyle='rgba(255,248,214,.82)';ctx.fillStyle=color;
        ctx.strokeText(chars,73,75);ctx.fillText(chars,73,75);
      });
    }
    const musicMaps=[symbol('♪','#be7831'),symbol('♫','#ad6627')];
    const notes=Array.from({length:8},(_,i)=>{
      const p=new T.Sprite(new T.SpriteMaterial({map:musicMaps[i%2],transparent:true,
        opacity:0,depthWrite:false}));
      p.name='song-note';stage.add(p);return p;
    });
    const chirps=symbol('♪','#ccc158');
    const clicks=Array.from({length:3},()=>{
      const p=new T.Sprite(new T.SpriteMaterial({map:chirps,transparent:true,depthWrite:false}));
      p.name='cicada-chirp';stage.add(p);return p;
    });
    const canopy=layers[1].mesh;

    return (act,t)=>{
      const ride=act===0,sing=act===1,spot=act===2,quiet=act===3;
      const walk=ride?ease(t,.18,4.95):1;
      const backOff=quiet?1:spot?ease(t,2.42,4.02):0;
      const retreatStride=spot?ease(t,2.42,2.66)*(1-ease(t,3.71,4.02)):0;
      const gait=t*5.1;
      const stride=ride?1-ease(t,4.25,5.49):.38*retreatStride;
      const cowX=lerp(-1.22,-.28,walk);
      const bob=.023*stride*Math.sin(gait*2);
      cow.position.set(cowX-.18*backOff,.625+bob,.152);
      cow.rotation.z=.016*stride*Math.sin(gait);
      shadow.position.set(cow.position.x,.257,.101);
      shadow.material.opacity=1;
      tail.rotation.z=(quiet?.014:.118)*Math.sin(t*2.7+.41);
      legs.forEach((joint,i)=>{
        const phase=[0,Math.PI,0,Math.PI][i];
        joint.rotation.z=(ride?stride:-stride)*.257*Math.sin(gait+phase);
      });

      const brace=quiet?1:spot?ease(t,.56,1.12):0;
      const lower=quiet?1:spot?ease(t,1.03,2.17):0;
      const settle=quiet?1:spot?ease(t,2.06,2.58):0;
      const clearCow=quiet?1:spot?ease(t,2.44,3.03):0;
      const stretch=spot?ease(t,3.11,3.89)*(1-ease(t,4.76,5.59)):0;
      const seatY=cow.position.y+.565;
      const landY=.803,standY=.792;
      const contactDip=.025*Math.sin(Math.PI*settle);
      child.position.set(cowX+.008+.105*brace+.585*lower+.112*clearCow,
        lerp(seatY+.019*brace,landY,lower)+(standY-landY)*settle-contactDip+.014*stretch,
        .223+.086*brace+.026*lower);
      const singSway=sing?.030*Math.sin(t*3)*ease(t,.0,.40)*(1-ease(t,5.52,6.16)):0;
      child.rotation.z=.020*stride*(1-lower)*Math.sin(gait)+singSway;
      if(quiet){
        playPose(4,0);
      }else if(!spot||t<1.03){
        playPose(0,brace);
      }else if(t<1.79){
        playPose(1,ease(t,1.03,1.61));
      }else if(t<2.20){
        playPose(2,ease(t,1.79,2.20));
      }else if(t<2.74){
        playPose(3,ease(t,2.20,2.74));
      }else{
        playPose(4,stretch);
      }
      footShadow.position.x=child.position.x;
      footShadow.material.opacity=.53*lower;
      footShadow.scale.setScalar(.62+.38*lower);
      chirp.visible=spot||quiet;
      const chirping=spot?Math.pow(Math.max(0,Math.sin(t*5.3)),2):0;
      for(const {joint,side} of wings){
        joint.rotation.z=side*(.026+.13*chirping*Math.sin(t*44));
        joint.rotation.y=side*.36*chirping*Math.sin(t*38);
      }
      for(let i=0;i<clicks.length;i++){
        const p=clicks[i],k=((t+i*.17)%1.04)/1.04;
        p.visible=spot&&k<.70;
        p.position.set(chirp.position.x+.076+k*.136,chirp.position.y+.093+.16*k,.20);
        p.material.opacity=.77*(1-ease(k,.25,.70));p.scale.setScalar(.059+i*.008);
      }
      canopy.rotation.z=(sing?.022:0)*Math.sin(t*5.7);
      for(let i=0;i<notes.length;i++){
        const p=notes[i],lifetime=1.53+(i%3)*.12;
        const dt=t-i*.29;
        const k=((dt%lifetime)+lifetime)%lifetime/lifetime;
        p.visible=sing&&dt>0;
        p.position.set(child.position.x+.093+k*(.26+i*.052)+.063*Math.sin(k*6+i),
          child.position.y+.081+k*(.39+(i%4)*.062),.265);
        p.scale.setScalar(.088+.030*k+(i%3)*.014);
        p.material.opacity=ease(k,0,.12)*(1-ease(k,.61,1));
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

