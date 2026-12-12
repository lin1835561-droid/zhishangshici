/* 纸上山河 · 一年级上 · 咏鹅 */
(function(){
  const ASSETS = {
  "base": "./poems/yonge/assets/base.webp",
  "goose_body": "./poems/yonge/assets/goose_body.webp",
  "goose_foot_l": "./poems/yonge/assets/goose_foot_l.webp",
  "goose_foot_r": "./poems/yonge/assets/goose_foot_r.webp",
  "goose_neck": "./poems/yonge/assets/goose_neck.webp",
  "wave_front": "./poems/yonge/assets/wave_front.webp",
  "willow": "./poems/yonge/assets/willow.webp"
};
  const VOICES = {
  "鹅，鹅，鹅。": "./poems/yonge/voice/line1.mp3",
  "曲项向天歌。": "./poems/yonge/voice/line2.mp3",
  "白毛浮绿水。": "./poems/yonge/voice/line3.mp3",
  "红掌拨清波。": "./poems/yonge/voice/line4.mp3",
  "大白鹅从岸边游过来了，瞧，它点了三下头。": "./poems/yonge/voice/tour1.mp3",
  "大白鹅弯着长脖子，仰起头朝天唱歌。": "./poems/yonge/voice/tour2.mp3",
  "白白的羽毛浮在绿水上，水一动，鹅也跟着轻轻晃。": "./poems/yonge/voice/tour3.mp3",
  "两只红脚掌轮着向后划，把水往后推，大白鹅就往前游。": "./poems/yonge/voice/tour4.mp3",
  "鹅，鹅，鹅。大白鹅游过来，点了三下头。": "./poems/yonge/voice/act1.mp3",
  "曲项向天歌。大白鹅仰起长脖子，朝天唱歌。": "./poems/yonge/voice/act2.mp3",
  "白毛浮绿水。白白的羽毛浮在绿水上，一起一落。": "./poems/yonge/voice/act3.mp3",
  "红掌拨清波。红脚掌一下下往后划，鹅就往前游。": "./poems/yonge/voice/act4.mp3",
  "咏鹅。唐代，骆宾王。": "./poems/yonge/voice/title.mp3"
};

  const META = {
    id:'yonge', title:'咏鹅', author:'骆宾王', seal:'骆', grade:'一年级上', gradeNum:1,
    lines:['鹅，鹅，鹅','曲项向天歌','白毛浮绿水','红掌拨清波'],
    pose:{pitch:0.26, yaw:0, target:[0,0.79,-0.12], lim:[0.90,0.92], dist:[4.9,3.65]},
    light:{key:0xfff4df, keyI:1.46, keyPos:[0.6,4.4,3.0], hemiSky:0xcce3e5,
      hemiGnd:0x51684f, hemiI:1.05, fill:0xbdd9dd, fillI:0.48, rim:0xffe9bd, rimI:0.5},
    hasTour:true
  };

  const SCENES = [
    {name:META.lines[0], line:0, dur:6.4, say:'鹅，鹅，鹅。大白鹅游过来，点了三下头。',
      pose:{pitch:0.16, yaw:0, target:[0,0.69,-0.21], dist:[5.36,4.64], noFit:true}},
    {name:META.lines[1], line:1, dur:6.5, say:'曲项向天歌。大白鹅仰起长脖子，朝天唱歌。',
      pose:{pitch:0.015, yaw:0, target:[0.12,1.07,-0.30], dist:[5.04,4.10], noFit:true}},
    {name:META.lines[2], line:2, dur:6.8, say:'白毛浮绿水。白白的羽毛浮在绿水上，一起一落。',
      pose:{pitch:0.24, yaw:0, target:[0.04,0.985,-0.26], dist:[4.69,3.71], noFit:true}},
    {name:META.lines[3], line:3, dur:6.6, say:'红掌拨清波。红脚掌一下下往后划，鹅就往前游。',
      pose:{pitch:0.16, yaw:0, target:[0.08,0.78,-0.13], dist:[4.30,3.35], noFit:true}},
  ];

  const stops = [
    ['goose','大白鹅来了','大白鹅从岸边游过来了，瞧，它点了三下头。',[-0.49,0.48,-0.08]],
    ['song','鹅抬头唱歌','大白鹅弯着长脖子，仰起头朝天唱歌。',[0.36,1.03,-0.06]],
    ['float','白鹅浮在绿水上','白白的羽毛浮在绿水上，水一动，鹅也跟着轻轻晃。',[-0.43,0.58,0.01]],
    ['paddles','红脚掌把水往后推','两只红脚掌轮着向后划，把水往后推，大白鹅就往前游。',[0.33,0.43,0.03]],
  ];
  const TOUR = stops.map(([key,title,body],act)=>{
    const {target,dist,pitch,yaw}=SCENES[act].pose;
    const tgt=[[-0.90,-0.33,-0.44,-0.47][act],target[1],target[2]];
    return {key, act, line:act, title, body, sub:META.lines[act], cam:{tgt,dist,pitch,yaw}};
  });

  // 剪纸原图上的同一组坐标：左、上、右、下，以及关节轴心。
  const PIECES = {
  "goose_body": [
    226,
    492,
    1001,
    903,
    620,
    873
  ],
  "goose_neck": [
    770,
    114,
    1079,
    703,
    868,
    623
  ],
  "goose_foot_l": [
    462,
    881,
    614,
    1051,
    528,
    890
  ],
  "goose_foot_r": [
    698,
    886,
    876,
    1044,
    725,
    899
  ]
};

  function create(E){
    const {T, book, camera, baseTarget, fitCamera, applyPose, sceneFlyDur, canvasTex,
      newCanvas, texFromImage, dotTex, clamp, lerp, T_FIX, SEEK, STILL}=E;
    const root=new T.Group();
    root.name='poem:yonge';
    book.add(root);

    const paperWidth=2.60, paperHeight=paperWidth*2/3, referenceZ=-0.48;
    function cutPaper(asset,w,h,transparent=false){
      const tex=texFromImage(ASSETS[asset],w,h,false,asset.startsWith('goose_')?640:1440);
      const mat=new T.MeshBasicMaterial({map:tex, side:T.DoubleSide, transparent, alphaTest:0.32,
        depthWrite:!transparent, toneMapped:false});
      return new T.Mesh(new T.PlaneGeometry(w,h),mat);
    }

    const layers=[
      {key:'base', z:-0.71, delay:0.01},
      {key:'willow', z:-0.53, delay:0.12},
      {key:'wave_front', z:-0.30, delay:0.22, sway:{ampX:0.011,lift:0.009,sp:1.36}},
    ].map(def=>{
      const holder=new T.Group();
      const mesh=cutPaper(def.key,paperWidth,paperHeight);
      mesh.name='yonge:'+def.key;
      if(def.key==='willow'){
        mesh.geometry.dispose();
        mesh.geometry=new T.PlaneGeometry(paperWidth,paperHeight,64,40);
      }
      mesh.geometry.translate(0,paperHeight/2,0);
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });

    const willowPoints=layers[1].mesh.geometry.attributes.position;
    const willowRest=willowPoints.array.slice();

    let sheetScale=1;
    function layout(){
      const c=camera.position;
      for(const layer of layers){
        const k=(layer.def.z-c.z)/(referenceZ-c.z);
        layer.holder.position.x=c.x*(1-k);
        layer.holder.position.z=layer.def.z;
        layer.oy=(c.y-book.position.y)*(1-k);
        layer.holder.scale.set(k*sheetScale,k,1);
      }
    }

    const goose=new T.Group();
    goose.visible=false;
    root.add(goose);
    const pixel=0.00096, originX=620, originY=873;
    function mountPiece(name,z){
      const [left,top,right,bottom,px,py]=PIECES[name];
      const joint=new T.Group();
      joint.position.set((px-originX)*pixel,(originY-py)*pixel,z);
      const mesh=cutPaper(name,(right-left)*pixel,(bottom-top)*pixel);
      mesh.position.set(((left+right)/2-px)*pixel,(py-(top+bottom)/2)*pixel,0);
      joint.add(mesh);
      goose.add(joint);
      return {joint,mesh};
    }
    const neck=mountPiece('goose_neck',0);
    const feet=[mountPiece('goose_foot_l',0.009), mountPiece('goose_foot_r',0.014)];
    const body=mountPiece('goose_body',0.023);

    function transparentMaterial(map,additive=false){
      return new T.MeshBasicMaterial({map, transparent:true, opacity:0, depthWrite:false,
        side:T.DoubleSide, toneMapped:false, blending:additive?T.AdditiveBlending:T.NormalBlending});
    }

    function softTexture(){
      const c=newCanvas(128,128), ctx=c.getContext('2d');
      const glow=ctx.createRadialGradient(64,64,4,64,64,62);
      glow.addColorStop(0,'rgba(7,51,43,.78)');
      glow.addColorStop(0.61,'rgba(10,62,54,.50)');
      glow.addColorStop(1,'rgba(10,62,54,0)');
      ctx.fillStyle=glow;
      ctx.fillRect(0,0,128,128);
      return canvasTex(c);
    }
    const shadow=new T.Mesh(new T.PlaneGeometry(0.81,0.154),transparentMaterial(softTexture()));
    shadow.rotation.x=-1.04;
    root.add(shadow);

    // u 沿曲线连续滚动，v 控制柔边。一个周期首尾同色、同斜率。
    function ribbonTexture(color,travel){
      const c=newCanvas(128,32), ctx=c.getContext('2d'), img=ctx.createImageData(c.width,c.height);
      for(let y=0;y<c.height;y++){
        for(let x=0;x<c.width;x++){
          const i=(y*c.width+x)*4;
          const edge=Math.sin(Math.PI*y/(c.height-1))**1.65;
          const pulse=travel?0.66+0.34*Math.cos(2*Math.PI*x/c.width):1;
          img.data.set([...color,Math.round(edge*pulse*255)],i);
        }
      }
      ctx.putImageData(img,0,0);
      const tex=canvasTex(c);
      tex.wrapS=T.RepeatWrapping;
      return tex;
    }

    // 每一条水纹都是连续三维曲面，铺在池面或从脚掌后方弯出。
    function ribbon(sample,color,{additive=false,travel=false}={}){
      const steps=48, coords=[], uv=[], indices=[];
      for(let i=0;i<=steps;i++){
        const u=i/steps;
        for(const side of [-1,1]){
          coords.push(...sample(u,side));
          uv.push(u*(travel?2:1),(side+1)/2);
        }
        if(i<steps){
          const j=i*2;
          indices.push(j,j+1,j+2,j+1,j+3,j+2);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(indices);
      const mesh=new T.Mesh(geo,transparentMaterial(ribbonTexture(color,travel),additive));
      root.add(mesh);
      return mesh;
    }

    const rings=Array.from({length:4},()=>{
      const ring=ribbon((u,side)=>{
        const a=u*Math.PI*2, r=1+side*0.029;
        return [r*Math.cos(a),0,0.72*r*Math.sin(a)];
      },[239,255,233]);
      ring.material.depthTest=false;
      ring.renderOrder=2;
      return ring;
    });
    const calls=Array.from({length:3},(_,idx)=>ribbon((u,side)=>{
      const angle=lerp(-0.75,0.75,u);
      const radius=0.098+idx*0.059+side*0.022*Math.sin(Math.PI*u);
      return [radius*Math.cos(angle),radius*Math.sin(angle),0.006*u];
    },[244,168,63]));
    const wakes=Array.from({length:6},(_,idx)=>ribbon((u,side)=>{
      const lane=idx%3-1;
      const width=(0.026+0.070*u)*Math.sin(Math.PI*u);
      return [-0.61*u, 0.026*Math.sin(Math.PI*u)-0.016*u,
        lane*0.043+(lane*0.093+0.247)*u*u+width*side];
    },[189,250,224],{additive:true,travel:true}));

    // 只给水下部分覆一层透绿薄纸，鲜红的脚掌仍看得清。
    const veilCanvas=newCanvas(64,128), veilCtx=veilCanvas.getContext('2d');
    const veilGradient=veilCtx.createLinearGradient(0,0,0,128);
    veilGradient.addColorStop(0,'rgba(176,239,211,0)');
    veilGradient.addColorStop(0.09,'rgba(153,235,209,.24)');
    veilGradient.addColorStop(0.38,'rgba(58,180,152,.17)');
    veilGradient.addColorStop(1,'rgba(40,153,125,0)');
    veilCtx.fillStyle=veilGradient;
    veilCtx.fillRect(0,0,64,128);
    const veil=new T.Mesh(new T.PlaneGeometry(2.85,0.31),transparentMaterial(canvasTex(veilCanvas)));
    veil.renderOrder=1;
    root.add(veil);

    const spotsMap={}, spots=[];
    stops.forEach(([key,title,desc,pos],i)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sprite.position.set(...pos);
      sprite.userData={key,sz:0.052};
      sprite.scale.setScalar(0.052);
      root.add(sprite);
      spots.push(sprite);
      spotsMap[key]={name:title,desc,tag:'找一找',act:i,cam:TOUR[i].cam,sprite};
    });

    const rad=Math.PI/180, cycle=Math.PI*2;
    const smooth=(a,b,x)=>{
      const f=clamp((x-a)/(b-a),0,1);
      return f*f*(3-2*f);
    };
    let sceneIndex=-1, started=0, previous=null, opening=false;
    let openingVisibleAt=0, autoStarted=false;
    const readButton=document.getElementById('btn-read');
    function setScene(index,opt={}){
      index=(index+SCENES.length)%SCENES.length;
      const same=sceneIndex===index;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      // The engine queues the first silent scene after opening the book.
      if(same&&opening&&!autoStarted&&!opt.force&&!opt.fresh&&!readButton?.classList.contains('live')){
        autoStarted=true;
        started=now;
        return index;
      }
      const first=sceneIndex<0||opt.fresh;
      opening=first;
      openingVisibleAt=0;
      autoStarted=false;
      previous=first||same||opt.instant?null:{
        x:goose.position.x,y:goose.position.y,z:goose.position.z,angle:neck.joint.rotation.z,act:sceneIndex
      };
      sceneIndex=index;
      started=now;
      const sc=SCENES[index];
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(sc.pose);
      if(!first&&!opt.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:started,dur:Math.min(sceneFlyDur(sc),1050)});
      }
      const active=E.getActive();
      if(active&&active.onSceneChange) active.onSceneChange(index);
      return index;
    }

    function update(now){
      const act=Math.max(0,sceneIndex);
      const visible=layers[2].p>0.42;
      if(opening&&visible&&!openingVisibleAt) openingVisibleAt=now;
      const motionStart=opening?Math.max(started,openingVisibleAt||now):started;
      const t=STILL?2.55:Math.max(0,(now-motionStart)/1000);
      const swing=Math.sin(t*1.5)*.018;
      for(let i=0;i<willowPoints.count;i++){
        const x=willowRest[3*i],y=willowRest[3*i+1];
        const edge=Math.abs(x)/paperWidth;
        const freeEnds=smooth(.26,.32,edge)*(1-smooth(.43,.48,edge));
        const tip=smooth(.752,.79,y/paperHeight)*(1-smooth(.845,.89,y/paperHeight))*freeEnds;
        willowPoints.setXYZ(i,x+swing*tip,y,0);
      }
      willowPoints.needsUpdate=true;
      const bob=Math.sin(cycle*t/2.6);
      const zoomFill=smooth(0,0.85,t);
      const fill=act===0?(previous?1-zoomFill:0):previous?.act===0?zoomFill:1;
      sheetScale=1+0.27*fill;
      layout();
      const swim=smooth(opening?0.28:0.08,opening?5.18:5.85,t);
      const nudge=smooth(0.1,5.9,t);
      let x=0.02, y=0.565+0.014*bob, z=-0.36, angle=0;
      if(act===0){
        x=lerp(-0.92,0.02,swim);
        const nod=(opening?[1.92,2.62,3.32]:[0.39,1.09,1.73]).reduce((sum,beat)=>sum+Math.exp(-((t-beat)**2)/0.043),0);
        angle=-13*rad*nod;
      }else if(act===1){
        angle=rad*(24.5+1.5*Math.sin(cycle*t/1.32))*smooth(0.15,1.18,t);
      }else if(act===2){
        y=0.574+0.049*bob;
        angle=rad*(-4+1.8*bob);
      }else{
        x=lerp(-0.16,0.32,nudge);
        y=0.57+0.014*bob;
        z+=0.10*nudge;
        angle=-3*rad;
      }
      const fadeIn=previous?smooth(0,0.82,t):1;
      goose.position.set(previous?lerp(previous.x,x,fadeIn):x,previous?lerp(previous.y,y,fadeIn):y,
        previous?lerp(previous.z,z,fadeIn):z);
      neck.joint.rotation.z=previous?lerp(previous.angle,angle,fadeIn):angle;
      body.mesh.material.color.setRGB(1,act===2?0.989+0.011*Math.max(0,bob):1,
        act===2?0.965+0.035*Math.max(0,bob):1);
      goose.visible=visible;
      shadow.visible=goose.visible;
      shadow.position.set(goose.position.x-0.038,0.570,goose.position.z+0.023);
      shadow.material.opacity=0.52;

      const beatPeriod=1.18;
      feet.forEach(({joint},index)=>{
        joint.visible=act===3;
        joint.rotation.z=28*rad*Math.cos(cycle*t/beatPeriod+index*Math.PI);
      });

      rings.forEach((ring,i)=>{
        const p=((t*0.80+i*0.25)%1);
        ring.visible=goose.visible&&act!==1&&(act!==3||i<2);
        const span=lerp(act===3?0.11:0.20,act===3?0.45:0.65,p);
        ring.scale.set(span,1,span*0.66);
        ring.position.set(goose.position.x-(act===3?0.41:0.10),(act===3?0.547:0.585)-i*0.002,
          goose.position.z+(act===3?0.22:0.090));
        ring.material.opacity=(act===0?0.48:0.73)*Math.sin(Math.PI*p);
      });

      if(act===1) goose.updateMatrixWorld(true);
      const bill=act===1?neck.joint.localToWorld(new T.Vector3(0.216,0.474,0)):
        new T.Vector3();
      if(act===1) root.worldToLocal(bill);
      calls.forEach((call,i)=>{
        const p=(t*0.72+i/3)%1;
        call.visible=goose.visible&&act===1&&t>0.28;
        call.position.set(bill.x+0.039+p*0.069,bill.y-0.055+p*0.044,bill.z+0.060);
        call.rotation.z=0.48;
        call.scale.setScalar(0.70+p*0.42);
        call.material.opacity=(0.98-0.38*p)*smooth(0.29,0.52,t);
      });

      const leadingShoe=new T.Vector3();
      wakes.forEach((wake,i)=>{
        const footIndex=Math.floor(i/3);
        // Opposite half-cycles: a curved wake grows exactly on each power stroke.
        const p=(t/beatPeriod+0.5*footIndex)%1;
        wake.visible=goose.visible&&act===3&&p<0.86;
        if(!wake.visible) return;
        const joint=feet[footIndex].joint;
        joint.updateMatrix();
        leadingShoe.set(-0.012,-0.086,0).applyMatrix4(joint.matrix).add(goose.position);
        wake.position.set(leadingShoe.x-0.01-p*0.12,
          lerp(leadingShoe.y,0.552,p),leadingShoe.z+0.030);
        wake.scale.set(0.57+0.50*p,1,0.65+0.5*p);
        wake.material.map.offset.x=-2.35*t;
        wake.material.opacity=(0.93-i%3*0.16)*smooth(0,0.18,p)*(1-smooth(0.46,0.86,p));
      });
      veil.visible=act===3;
      veil.position.set(0,0.427,goose.position.z+0.24);
      veil.material.opacity=0.90;
      spots.forEach((spot,i)=>{spot.visible=goose.visible&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>sceneIndex,
      spots,spotsMap,update,
      dispose(){
        root.traverse(obj=>{
          if(obj.geometry) obj.geometry.dispose();
          if(!obj.material) return;
          if(obj.material.map&&obj.material.map!==dotTex) obj.material.map.dispose();
          obj.material.dispose();
        });
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h), ctx=c.getContext('2d');
      const ramp=ctx.createLinearGradient(0,0,0,h);
      ramp.addColorStop(0,'#227f67');
      ramp.addColorStop(0.56,'#257d68');
      ramp.addColorStop(1,'#1a6454');
      ctx.fillStyle=ramp;
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<1250;i++){
        const x=E.rnd(w),y=E.rnd(h);
        ctx.fillStyle=i%2?'rgba(226,249,218,.035)':'rgba(10,49,39,.045)';
        ctx.fillRect(x,y,E.rnd(2,19),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('yonge',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build:create,makeGround});
})();
