/* 纸上山河 · 一年级下 · 赠汪伦 */
(function(){
  const ASSETS={
  "base": "./poems/zengwanglun/assets/base.webp",
  "peach_mid": "./poems/zengwanglun/assets/peach_mid.webp",
  "shore_front": "./poems/zengwanglun/assets/shore_front.webp",
  "petal": "./poems/zengwanglun/assets/petal.webp",
  "libai_rest": "./poems/zengwanglun/assets/libai_rest.webp",
  "libai_wave": "./poems/zengwanglun/assets/libai_wave.webp",
  "wanglun_rest": "./poems/zengwanglun/assets/wanglun_rest.webp",
  "wanglun_wave": "./poems/zengwanglun/assets/wanglun_wave.webp",
  "farewell_boat": "./poems/zengwanglun/assets/farewell_boat.webp"
};
  const VOICES={
  "赠汪伦。李白。": "./poems/zengwanglun/voice/title.mp3",
  "李白乘舟将欲行": "./poems/zengwanglun/voice/line1.mp3",
  "忽闻岸上踏歌声": "./poems/zengwanglun/voice/line2.mp3",
  "桃花潭水深千尺": "./poems/zengwanglun/voice/line3.mp3",
  "不及汪伦送我情": "./poems/zengwanglun/voice/line4.mp3",
  "李白乘舟将欲行。李白站在小船上，船慢慢离开岸边。": "./poems/zengwanglun/voice/act1.mp3",
  "忽闻岸上踏歌声。汪伦跑来了，一边踏步，一边唱歌。": "./poems/zengwanglun/voice/act2.mp3",
  "桃花潭水深千尺。花瓣落在水上，潭水深得望不到底。": "./poems/zengwanglun/voice/act3.mp3",
  "不及汪伦送我情。两个好朋友隔着深潭，舍不得说再见。": "./poems/zengwanglun/voice/act4.mp3",
  "看，李白已经上了船。小船慢慢离开石台阶，在身后留下一圈圈水纹。": "./poems/zengwanglun/voice/tour1.mp3",
  "汪伦跑到岸边，一边用脚踏拍子，一边唱歌。船上的李白听到了，抬手回应他。": "./poems/zengwanglun/voice/tour2.mp3",
  "桃花瓣落在水面，荡开小小的水纹。水越往下颜色越深，深得看不到底。": "./poems/zengwanglun/voice/tour3.mp3",
  "船走远了，两个好朋友还在互相挥手。他们舍不得分开，这份情比潭水还深。": "./poems/zengwanglun/voice/tour4.mp3"
};
  const META={...{"id":"zengwanglun","title":"赠汪伦","author":"李白","seal":"白","grade":"一年级下","gradeNum":1},lines:["李白乘舟将欲行","忽闻岸上踏歌声","桃花潭水深千尺","不及汪伦送我情"],
    pose:{pitch:.13,yaw:0,target:[0,.86,-.20],dist:[5.60,4.65]},
    light:{key:0xffe7c4,keyI:1.28,keyPos:[-.9,4,2.5],hemiSky:0xc8e7db,hemiGnd:0x637268,hemiI:1.03,
      fill:0xc0e8d7,fillI:.40,rim:0xffdcbd,rimI:.42},hasTour:true};
  const STOPS=[["boat","小船要出发了","看，李白已经上了船。小船慢慢离开石台阶，在身后留下一圈圈水纹。"],["song","汪伦踏着拍子唱歌","汪伦跑到岸边，一边用脚踏拍子，一边唱歌。船上的李白听到了，抬手回应他。"],["pool","绿色的潭水有多深？","桃花瓣落在水面，荡开小小的水纹。水越往下颜色越深，深得看不到底。"],["farewell","好朋友挥手说再见","船走远了，两个好朋友还在互相挥手。他们舍不得分开，这份情比潭水还深。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"李白乘舟将欲行。李白站在小船上，船慢慢离开岸边。",
      pose:{pitch:0.145,yaw:0,target:[0,0.85,-0.21],dist:[5.58,4.68],noFit:true}},
    {name:META.lines[1],line:1,dur:6.4,say:"忽闻岸上踏歌声。汪伦跑来了，一边踏步，一边唱歌。",
      pose:{pitch:0.105,yaw:0,target:[-0.10,0.96,-0.2],dist:[4.9,3.88],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"桃花潭水深千尺。花瓣落在水上，潭水深得望不到底。",
      pose:{pitch:0.26,yaw:0,target:[0.33,0.54,-0.18],dist:[4.55,3.52],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"不及汪伦送我情。两个好朋友隔着深潭，舍不得说再见。",
      pose:{pitch:0.12,yaw:0,target:[0.09,0.965,-0.16],dist:[4.25,3.35],noFit:true}},
  ];

  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-(act===1?.64:.46),...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const PETAL_SOURCE=[[79,132],[121,114],[168,147],[226,176],[300,65]];
  const SHORE={from:59,to:218,y:312,z:-.09};

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:zengwanglun';
    book.add(root);
    const width=2.88,height=width*2/3,refZ=-.54,tau=Math.PI*2;
    const X=x=>width*(x/768-.5),Y=y=>height*(1-y/512);
    const textureCache=new Map();
    function paper(key,w,h,res,geometry=new T.PlaneGeometry(w,h)){
      if(!textureCache.has(key)) textureCache.set(key,texFromImage(ASSETS[key],w,h,false,res));
      return new T.Mesh(geometry,new T.MeshBasicMaterial({
        map:textureCache.get(key),side:T.DoubleSide,alphaTest:.32,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'peach_mid',z:-.54,delay:.068},
      {key:'shore_front',z:-.37,delay:.115}
    ].map(def=>{
      const geometry=new T.PlaneGeometry(width,height);
      geometry.translate(0,height/2,0);
      const mesh=paper(def.key,width,height,1440,geometry);
      mesh.name='zengwanglun:'+def.key;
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
      const canvas=newCanvas(w,h);
      draw(canvas.getContext('2d'));
      return canvasTex(canvas);
    }
    function disc(rgb){
      return ink(112,112,ctx=>{
        const gradient=ctx.createRadialGradient(56,56,0,56,56,55);
        gradient.addColorStop(0,'rgba('+rgb+',.80)');
        gradient.addColorStop(.43,'rgba('+rgb+',.36)');
        gradient.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=gradient;
        ctx.fillRect(0,0,112,112);
      });
    }
    function effect(w,h,map,parent=root,blending=T.NormalBlending){
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending}));
      mesh.visible=false;
      parent.add(mesh);
      return mesh;
    }
    function person(name,height,parent,x,y,flip=false){
      const extent=height/.74;
      const group=new T.Group();
      group.name='zengwanglun:'+name;
      group.position.set(x,y,.017);
      parent.add(group);
      const poses=['rest','wave'].map(pose=>{
        const mesh=paper(name+'_'+pose,extent,extent,896);
        mesh.position.y=.40*extent;
        mesh.scale.x=flip?-1:1;
        group.add(mesh);
        return mesh;
      });
      return {group,pose:E.wholePaperPose(...poses)};
    }
    const vessel=new T.Group();
    vessel.name='zengwanglun:boat';
    root.add(vessel);
    const hull=paper('farewell_boat',1.44,.205,1024);
    hull.position.y=.035;
    vessel.add(hull);
    const Li=person('libai',.83,vessel,-.18,.052,true);
    const Wang=person('wanglun',.79,root,0,0);
    const boatShadow=effect(1.14,.26,disc('20,74,62'));
    boatShadow.rotation.x=-Math.PI/2;
    const footShadow=effect(.46,.20,disc('57,66,61'));
    footShadow.rotation.x=-Math.PI/2;
    const warm=effect(1.36,1.12,disc('255,208,140'),root,T.AdditiveBlending);
    warm.position.set(-.14,1.29,-.30);

    const soundInk=ink(132,78,ctx=>{
      const fade=ctx.createLinearGradient(0,0,132,0);
      fade.addColorStop(0,'rgba(195,131,64,0)');
      fade.addColorStop(.24,'rgba(190,129,60,.94)');
      fade.addColorStop(.68,'rgba(213,151,71,.75)');
      fade.addColorStop(1,'rgba(222,159,76,0)');
      ctx.strokeStyle=fade;
      ctx.lineWidth=4.2;
      ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(12,55);ctx.bezierCurveTo(30,58,33,25,49,28);
      ctx.bezierCurveTo(65,30,67,42,83,33);ctx.bezierCurveTo(98,25,99,17,122,15);
      ctx.stroke();
    });
    const notes=Array.from({length:3},(_,i)=>effect(.19+.022*i,.105,soundInk,Wang.group));

    const waterMap=ink(256,82,ctx=>{
      const gradient=ctx.createLinearGradient(0,0,0,82);
      gradient.addColorStop(0,'rgba(208,245,222,0)');
      gradient.addColorStop(.38,'rgba(195,241,218,.27)');
      gradient.addColorStop(.53,'rgba(225,251,228,.62)');
      gradient.addColorStop(.72,'rgba(153,220,198,.34)');
      gradient.addColorStop(1,'rgba(140,208,192,0)');
      ctx.fillStyle=gradient;
      ctx.fillRect(0,0,256,82);
      ctx.strokeStyle='rgba(248,255,239,.23)';
      ctx.lineWidth=2;
      ctx.beginPath();
      for(let x=0;x<=256;x+=2){
        const y=43+7*Math.sin(x/256*tau*2);
        if(x===0)ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
      }
      ctx.stroke();
    });
    waterMap.wrapS=T.RepeatWrapping;
    const N=54;
    function ribbon(){
      const geo=new T.BufferGeometry(),uv=[],idx=[];
      geo.setAttribute('position',new T.BufferAttribute(new Float32Array((N+1)*6),3));
      for(let i=0;i<=N;i++){
        uv.push(i/N*2.5,0,i/N*2.5,1);
        if(i<N)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      geo.setIndex(idx);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:waterMap,transparent:true,depthWrite:false,
        toneMapped:false,side:T.DoubleSide,opacity:0}));
      mesh.name='zengwanglun:ribbon';
      mesh.frustumCulled=false;
      root.add(mesh);
      return mesh;
    }
    const ribbons=Array.from({length:7},ribbon);
    function waterShape(mesh,path,hw,tilt){
      const pos=mesh.geometry.attributes.position;
      for(let n=0;n<=N;n++){
        const u=n/N,[x,y,z]=path(u);
        const w=hw*Math.pow(Math.sin(Math.PI*u),.70);
        pos.setXYZ(n*2,x,y+w*tilt,z-w);
        pos.setXYZ(n*2+1,x,y-w*tilt,z+w);
      }
      pos.needsUpdate=true;
    }
    const depthInk=ink(240,160,ctx=>{
      const g=ctx.createRadialGradient(122,92,2,122,92,117);
      g.addColorStop(0,'rgba(13,57,68,.78)');
      g.addColorStop(.43,'rgba(21,71,81,.47)');
      g.addColorStop(.82,'rgba(31,126,108,.15)');
      g.addColorStop(1,'rgba(31,126,108,0)');
      ctx.fillStyle=g;
      ctx.fillRect(0,0,240,160);
    });
    const depth=effect(2.24,1.30,depthInk);
    depth.name='zengwanglun:depth';
    depth.rotation.x=-1.43;
    depth.position.set(.48,.066,.25);
    const ringMap=ink(120,120,ctx=>{
      for(const [w,a] of [[5,.14],[2.5,.31],[1.3,.61]]){
        ctx.lineWidth=w;
        ctx.strokeStyle='rgba(231,255,231,'+a+')';
        ctx.beginPath();ctx.arc(60,60,49,0,tau);ctx.stroke();
      }
    });
    const ripples=[];
    const petals=Array.from({length:44},(_,i)=>{
      const s=.043+(i*7%11)*.0038;
      const mesh=paper('petal',s,s*(.87+(i%4)*.08),150);
      mesh.material.color.set([0xffe7e9,0xffc4d4,0xffbecb,0xffe3d7][i%4]);
      mesh.name='zengwanglun:petal';
      root.add(mesh);
      if(i<7){
        const ring=effect(.19,.19,ringMap);
        ring.rotation.x=-Math.PI/2;
        ring.name='zengwanglun:ripple';
        ripples.push(ring);
      }
      return {mesh,from:PETAL_SOURCE[i%PETAL_SOURCE.length],delay:.21+i%33*.116,
        flight:1.7+(i%8)*.18,landX:-.14+(i*53%115)/119,landZ:-.24+(i*41%109)/126};
    });
    const spotPos=[[-.05,.46,.46],[-.49,1.29,.07],[.52,.27,.46],[.28,1.01,.34]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sprite.position.set(...spotPos[act]);
      sprite.scale.setScalar(.052);
      sprite.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite};
      root.add(sprite);
      return sprite;
    });
    function ease(t,a,b){
      const p=clamp((t-a)/(b-a),0,1);
      return p*p*(3-2*p);
    }
    function alpha(mesh,opacity,ready){
      mesh.visible=ready&&opacity>.012;
      mesh.material.opacity=opacity;
    }
    let act=-1,started=0;
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=act<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(act===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      act=i;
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
    const source=new T.Vector3(),shorePoint=new T.Vector3();
    function update(now){
      const scene=Math.max(0,act);
      const t=STILL?3.2:Math.max(0,(now-started)/1000);
      layout();
      const ready=layers[2].p>.62;
      alpha(warm,.29+scene*.085+.059*Math.sin(t*.66),ready);
      layers[1].mesh.rotation.z=.006*Math.sin(t*1.64);

      const leaving=ease(t,.24,5.23);
      const drifting=ease(t,.18,6.1);
      const bx=scene===0?lerp(-.44,.34,leaving):scene===1?lerp(.26,.39,drifting):lerp(.39,.62,drifting);
      const bz=scene===0?lerp(.38,.13,leaving):scene===1?lerp(.14,.085,drifting):lerp(.11,-.06,drifting);
      vessel.visible=ready&&scene!==2;
      vessel.position.set(bx,.068+.009*Math.sin(t*2.6),bz);
      vessel.rotation.z=.021*Math.sin(t*2.5);
      vessel.scale.setScalar(scene===3?.88:1);
      const answer=scene===1?ease(t,2.09,3.27)*(1-ease(t,4.49,5.47)):
        scene===3?ease(t,.26,1.29)*(1-ease(t,3.72,4.82)):0;
      Li.pose(answer);
      Li.group.rotation.z=.027*answer*Math.sin(t*5.1+.7);
      boatShadow.position.set(bx,.028,bz);
      alpha(boatShadow,.61,vessel.visible);

      const run=scene===1?ease(t,.19,1.92):1;
      const dance=scene===1?ease(t,1.58,2.32):0;
      const beat=t*8.8;
      const bounce=scene===1?(.010+.011*dance)*Math.pow(Math.max(0,Math.sin(beat)),2):.008*Math.sin(t*3);
      Wang.group.visible=ready&&(scene===1||scene===3);
      Wang.group.scale.setScalar(scene===3?.84:.90);
      shorePoint.set(X(lerp(SHORE.from,SHORE.to,run)),Y(SHORE.y),0);
      layers[2].mesh.localToWorld(shorePoint);
      root.worldToLocal(shorePoint);
      const shoreScale=(SHORE.z-camera.position.z)/(shorePoint.z-camera.position.z);
      shorePoint.x=camera.position.x+(shorePoint.x-camera.position.x)*shoreScale;
      const eyeY=camera.position.y-book.position.y;
      shorePoint.y=eyeY+(shorePoint.y-eyeY)*shoreScale;
      Wang.group.position.set(shorePoint.x,shorePoint.y+bounce,SHORE.z);
      Wang.group.rotation.z=scene===1?-.13*(1-run)+.050*dance*Math.sin(beat*.5):-.032+.021*Math.sin(t*5.4);
      const farewell=scene===1?dance*(1-ease(t,4.41,5.44)):
        ease(t,.57,1.3)*(1-ease(t,3.76,4.88));
      Wang.pose(farewell);
      footShadow.position.set(Wang.group.position.x+.013,shorePoint.y+.008,SHORE.z);
      alpha(footShadow,.42,Wang.group.visible);
      notes.forEach((mesh,i)=>{
        const f=(t*1.53+i*.31)%1;
        mesh.position.set(.15+.14*f+.025*i,.675+.08*f+.065*i,.035);
        mesh.scale.setScalar(.70+.43*f);
        alpha(mesh,.80*Math.sin(Math.PI*f),ready&&scene===1&&dance>.45);
      });

      const deep=scene===2?ease(t,.31,2.54):0;
      alpha(depth,.76*deep,ready);
      depth.scale.setScalar(.85+.15*deep);
      waterMap.offset.x=-t*(scene===2?.36:.53);
      ribbons.forEach((mesh,i)=>{
        if(i<3&&scene!==2){
          const k=(t*.60+i*.28)%1;
          alpha(mesh,(.45+.13*leaving)*Math.sin(Math.PI*k),ready&&vessel.visible);
          waterShape(mesh,u=>[bx-.94+(1.47+.20*k)*u-.24*k,
            .046+.016*i+.016*Math.sin(Math.PI*u),bz+(i-1)*.094+.23*k+.12*Math.sin(u*tau+.7*k)],
            .035+.018*k,.75);
        }else{
          const p=(t*.47+i*.197)%1;
          alpha(mesh,(.43+.15*i/6)*Math.sin(Math.PI*p),ready&&scene===2);
          waterShape(mesh,u=>[-.73+(1.66+i*.036)*u+.12*p,
            .055+.049*i+.093*Math.sin(u*Math.PI)+.023*Math.sin(u*tau+p*5),
            -.26+.09*i+.24*Math.sin(Math.PI*u+.43*i)+.16*p],.04+.022*p,1.18);
        }
      });
      petals.forEach(({mesh,from,delay,flight,landX,landZ},i)=>{
        const p=clamp((t-delay)/flight,0,1);
        const wide=scene===3;
        mesh.visible=ready&&(wide||scene===2&&i<7)&&t>=delay;
        if(!mesh.visible){
          if(i<7) ripples[i].visible=false;
          return;
        }
        const lift=Math.sin(Math.PI*p);
        source.set(X(from[0]),Y(from[1]),.075);
        layers[1].mesh.localToWorld(source);
        root.worldToLocal(source);
        const startX=source.x+(wide?i%5*.14:.29+i*.10);
        const dst=landX+(wide?0:.13);
        mesh.position.set(lerp(startX,dst,p)+lift*.13*Math.sin(i+p*8),
          lerp(source.y,.052+(i%4)*.002,Math.pow(p,1.27)),
          lerp(source.z,landZ,p));
        mesh.rotation.set(-Math.PI/2*ease(p,.86,1)+.57*lift*Math.sin(i+p*9),
          .53*lift*Math.cos(p*8+i),i*.65+p*6.2);
        if(i<7){
          const q=(t-delay-flight)/1.34,ring=ripples[i];
          ring.position.set(dst,.046,landZ);
          ring.scale.setScalar(.35+1.48*clamp(q,0,1));
          alpha(ring,.58*(1-clamp(q,0,1)),ready&&q>=0&&q<1);
        }
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&i===scene;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>act,
      spots,spotsMap,update,
      dispose(){
        const tex=new Set([lookingBack,lookingAhead]),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) tex.add(o.material.map);
        });
        geos.forEach(x=>x.dispose());
        mats.forEach(x=>x.dispose());
        tex.forEach(x=>x.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const canvas=E.newCanvas(w,h),ctx=canvas.getContext('2d');
      const water=ctx.createLinearGradient(0,0,w*.66,h);
      water.addColorStop(0,'#7aa997');
      water.addColorStop(.35,'#429b8e');
      water.addColorStop(.69,'#267e82');
      water.addColorStop(1,'#17566b');
      ctx.fillStyle=water;
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<7;i++){
        const y=h*(.05+i*.139);
        ctx.fillStyle=i%2?'rgba(137,213,185,.095)':'rgba(18,80,86,.10)';
        ctx.beginPath();
        ctx.moveTo(0,y+h*.089);
        ctx.bezierCurveTo(w*.30,y-h*.058,w*.63,y+h*.144,w,y-h*.054);
        ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();
      }
      const shore=ctx.createLinearGradient(0,0,w*.3,h*.5);
      shore.addColorStop(0,'#8c9d8d');
      shore.addColorStop(1,'#638d83');
      ctx.fillStyle=shore;
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(w*.30,0);
      ctx.bezierCurveTo(w*.39,h*.28,w*.19,h*.70,w*.12,h);
      ctx.lineTo(0,h);ctx.closePath();ctx.fill();
      for(let i=0;i<2450;i++){
        ctx.fillStyle=i%2?'rgba(236,245,208,.14)':'rgba(35,82,70,.14)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,15),1);
      }
      return canvas;
    };
  }

  window.__ZSSR_REGISTER__('zengwanglun',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

