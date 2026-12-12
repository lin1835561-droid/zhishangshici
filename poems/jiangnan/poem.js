/* 纸上山河 · 一年级上 · 江南 */
(function(){
  const ASSETS={
  "base": "./poems/jiangnan/assets/base.webp",
  "fish_body": "./poems/jiangnan/assets/fish_body.webp",
  "fish_tail": "./poems/jiangnan/assets/fish_tail.webp",
  "lotus_front": "./poems/jiangnan/assets/lotus_front.webp",
  "lotus_mid": "./poems/jiangnan/assets/lotus_mid.webp",
  "lotus_picker_full": "./poems/jiangnan/assets/lotus_picker_full.webp"
};
  const VOICES={
  "江南。汉乐府。": "./poems/jiangnan/voice/title.mp3",
  "江南可采莲": "./poems/jiangnan/voice/line1.mp3",
  "莲叶何田田": "./poems/jiangnan/voice/line2.mp3",
  "鱼戏莲叶间": "./poems/jiangnan/voice/line3.mp3",
  "鱼戏莲叶东": "./poems/jiangnan/voice/line4.mp3",
  "鱼戏莲叶西": "./poems/jiangnan/voice/line5.mp3",
  "鱼戏莲叶南": "./poems/jiangnan/voice/line6.mp3",
  "鱼戏莲叶北": "./poems/jiangnan/voice/line7.mp3",
  "江南可采莲，莲叶何田田。小船来采莲，荷叶一片挨一片。": "./poems/jiangnan/voice/act1.mp3",
  "鱼戏莲叶间。小红鱼摇摇尾巴，从荷叶底下钻出来啦！": "./poems/jiangnan/voice/act2.mp3",
  "鱼戏莲叶东，鱼戏莲叶西。小鱼先游右边，再游左边。": "./poems/jiangnan/voice/act3.mp3",
  "鱼戏莲叶南，鱼戏莲叶北。小鱼游近了，又游远了。": "./poems/jiangnan/voice/act4.mp3",
  "小船来采莲。荷叶一片挨一片，把池塘铺得满满的。": "./poems/jiangnan/voice/tour1.mp3",
  "看！三条小红鱼钻出荷叶，在叶子中间玩。": "./poems/jiangnan/voice/tour2.mp3",
  "小鱼先游到右边的荷叶旁，转过头，又游回左边。": "./poems/jiangnan/voice/tour3.mp3",
  "小鱼朝跟前游来，再转身游回远处的荷花旁。": "./poems/jiangnan/voice/tour4.mp3"
};
  const PARTS={
  "pivot": [
    717,
    458
  ],
  "origin": [
    860,
    461
  ],
  "fish_body": [
    663,
    89,
    1635,
    799
  ],
  "fish_tail": [
    85,
    137,
    780,
    771
  ],
  "fish_width": 1545
};

  const META={
    id:'jiangnan', title:'江南', author:'汉乐府', seal:'汉', grade:'一年级上', gradeNum:1,
    lines:['江南可采莲','莲叶何田田','鱼戏莲叶间','鱼戏莲叶东','鱼戏莲叶西','鱼戏莲叶南','鱼戏莲叶北'],
    pose:{pitch:0.17,yaw:0,target:[0,0.75,-0.23],lim:[0.90,0.91],dist:[5.20,4.32]},
    light:{key:0xfff2d7,keyI:1.43,keyPos:[-0.7,4.4,3],hemiSky:0xc8e5de,hemiGnd:0x46634f,
      hemiI:1.07,fill:0xb8dace,fillI:0.51,rim:0xffe8b7,rimI:0.47},
    hasTour:true
  };
  const SCENES=[
    {name:'江南可采莲，莲叶何田田',line:0,dur:6.8,say:'江南可采莲，莲叶何田田。小船来采莲，荷叶一片挨一片。',
      pose:{pitch:0.16,yaw:0,target:[0,0.72,-0.23],dist:[5.20,4.35],noFit:true}},
    {name:'鱼戏莲叶间',line:2,dur:6.4,say:'鱼戏莲叶间。小红鱼摇摇尾巴，从荷叶底下钻出来啦！',
      pose:{pitch:0.18,yaw:0,target:[0,0.78,-0.30],dist:[4.50,3.11],noFit:true}},
    {name:'鱼戏莲叶东，鱼戏莲叶西',line:3,dur:6.4,say:'鱼戏莲叶东，鱼戏莲叶西。小鱼先游右边，再游左边。',
      pose:{pitch:0.14,yaw:0,target:[0,0.76,-0.27],dist:[4.12,2.64],noFit:true}},
    {name:'鱼戏莲叶南，鱼戏莲叶北',line:5,dur:6.4,say:'鱼戏莲叶南，鱼戏莲叶北。小鱼游近了，又游远了。',
      pose:{pitch:0.20,yaw:0,target:[0.10,0.76,-0.26],dist:[3.70,2.25],noFit:true}},
  ];

  const STOPS=[
    {key:'pick',title:'小船来采莲',body:'小船来采莲。荷叶一片挨一片，把池塘铺得满满的。',x:-0.35,pos:[0.59,1.03,0.06]},
    {key:'hide',title:'小鱼钻出来了',body:'看！三条小红鱼钻出荷叶，在叶子中间玩。',x:-0.43,pos:[-0.20,0.53,0.06]},
    {key:'across',title:'先游右边，再游左边',body:'小鱼先游到右边的荷叶旁，转过头，又游回左边。',x:-0.55,pos:[0.48,0.54,0.06]},
    {key:'depth',title:'游近了，又游远了',body:'小鱼朝跟前游来，再转身游回远处的荷花旁。',x:-0.34,pos:[0.36,0.51,0.08]},
  ];
  const TOUR=STOPS.map(({key,title,body,x},i)=>{
    const {line,name,pose}=SCENES[i];
    return {key,title,body,act:i,line,sub:name,cam:{tgt:[x,...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  function create(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,
      newCanvas,canvasTex,texFromImage,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:jiangnan';
    book.add(root);
    const width=2.76, height=width*2/3, referenceZ=-0.48;
    const theta=Math.PI/180, tau=Math.PI*2;
    function cutMap(key,w,h,res){
      return texFromImage(ASSETS[key],w,h,false,res,key==='base');
    }
    function paper(paperMap,w,h){
      const material=new T.MeshBasicMaterial({map:paperMap,side:T.DoubleSide,
        alphaTest:0.34,transparent:false,toneMapped:false});
      return new T.Mesh(new T.PlaneGeometry(w,h),material);
    }
    const layers=[
      {key:'base',z:-0.73,delay:0.01},
      {key:'lotus_mid',z:-0.57,delay:0.10,sway:{dx:0.009,ampZ:0.007,sp:1.46}},
      {key:'lotus_front',z:0.035,delay:0.20,sway:{lift:0.008,ampZ:0.010,sp:1.12}},
    ].map(def=>{
      const mesh=paper(cutMap(def.key,width,height,1440),width,height);
      mesh.geometry.translate(0,height/2,0);
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const artScale=width/1536;
    const boatStage=new T.Group();
    boatStage.position.z=-0.485;
    root.add(boatStage);
    const boat=paper(cutMap('lotus_picker_full',.99,.42,1024),.99,.42);
    boatStage.add(boat);

    let fill=1;
    function layout(){
      const c=camera.position;
      const scaleAt=z=>(z-c.z)/(referenceZ-c.z);
      for(const layer of layers){
        const k=scaleAt(layer.def.z);
        layer.holder.position.x=c.x*(1-k);
        layer.holder.position.z=layer.def.z;
        layer.oy=(c.y-book.position.y)*(1-k);
        layer.holder.scale.set(k*fill,k,1);
      }
      const d=scaleAt(boatStage.position.z);
      boatStage.position.x=c.x*(1-d);
      boatStage.position.y=(c.y-book.position.y)*(1-d)-0.006;
      boatStage.scale.set(d*fill,d,1);
    }

    function fishTemplate(name){
      const [l,t,r,b]=PARTS[name], w=r-l,h=b-t;
      return {center:[(l+r)/2,(t+b)/2],w,h,texture:cutMap(name,w,h,720)};
    }
    const tailSource=fishTemplate('fish_tail');
    const bodySource=fishTemplate('fish_body');
    const [ox,oy]=PARTS.origin, [px,py]=PARTS.pivot;
    const pixel=1/PARTS.fish_width;
    const school=[0.37,0.265,0.235].map((length,i)=>{
      const actor=new T.Group();
      actor.name='jiangnan:fish-'+i;
      actor.visible=false;
      root.add(actor);
      const body=paper(bodySource.texture,bodySource.w*pixel,bodySource.h*pixel);
      body.position.set((bodySource.center[0]-ox)*pixel,(oy-bodySource.center[1])*pixel,0.016);
      actor.add(body);
      const tail=new T.Group();
      tail.name='jiangnan:tail-'+i;
      tail.position.set((px-ox)*pixel,(oy-py)*pixel,0);
      const fin=paper(tailSource.texture,tailSource.w*pixel,tailSource.h*pixel);
      fin.position.set((tailSource.center[0]-px)*pixel,(py-tailSource.center[1])*pixel,0);
      tail.add(fin);
      actor.add(tail);
      return {actor,body,tail,length};
    });

    function waveTexture(){
      const c=newCanvas(96,32),ctx=c.getContext('2d'),img=ctx.createImageData(96,32);
      for(let y=0;y<32;y++){
        for(let x=0;x<96;x++){
          const i=(y*96+x)*4;
          const light=Math.sin(Math.PI*y/31)**2*(.64+.36*Math.cos(tau*x/96));
          img.data.set([184,236,203,Math.round(255*light)],i);
        }
      }
      ctx.putImageData(img,0,0);
      const tex=canvasTex(c);
      tex.wrapS=T.RepeatWrapping;
      return tex;
    }
    function wakeGeometry(){
      const pos=[],uv=[],tri=[];
      for(let j=0;j<=38;j++){
        const u=j/38;
        for(const v of [-1,1]){
          pos.push(-0.36*u,0.039*Math.sin(Math.PI*u)-0.021*u,
              0.108*u*u+v*0.032*Math.sin(Math.PI*u));
          uv.push(u*2,(v+1)/2);
        }
        const ix=j*2;
        if(j<38) tri.push(ix,ix+1,ix+2,ix+1,ix+3,ix+2);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(tri);
      return g;
    }
    const wakeGeo=wakeGeometry();
    const wakes=school.map(()=>{
      const mesh=new T.Mesh(wakeGeo,new T.MeshBasicMaterial({map:waveTexture(),transparent:true,opacity:0,
        depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false}));
      root.add(mesh);
      return mesh;
    });
    function bubbleTexture(){
      const c=newCanvas(64,64),ctx=c.getContext('2d');
      const g=ctx.createRadialGradient(32,32,0,32,32,31);
      g.addColorStop(0,'rgba(230,250,219,0)');
      g.addColorStop(.67,'rgba(230,250,219,.05)');
      g.addColorStop(.83,'rgba(230,250,219,.76)');
      g.addColorStop(1,'rgba(230,250,219,0)');
      ctx.fillStyle=g;
      ctx.fillRect(0,0,64,64);
      return canvasTex(c);
    }
    const bubbleMap=bubbleTexture();
    const bubbles=Array.from({length:6},()=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:bubbleMap,transparent:true,depthWrite:false,opacity:0}));
      root.add(sprite);
      return sprite;
    });

    const water=newCanvas(64,128), ctx=water.getContext('2d');
    const tint=ctx.createLinearGradient(0,0,0,128);
    tint.addColorStop(0,'rgba(174,235,200,0)');
    tint.addColorStop(0.19,'rgba(150,224,191,.28)');
    tint.addColorStop(0.48,'rgba(65,177,151,.12)');
    tint.addColorStop(1,'rgba(50,163,139,0)');
    ctx.fillStyle=tint;
    ctx.fillRect(0,0,64,128);
    const surface=new T.Mesh(new T.PlaneGeometry(2.43,0.32),new T.MeshBasicMaterial({
      map:canvasTex(water),transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
    surface.position.set(0.07,0.55,0.033);
    root.add(surface);

    const spotsMap={},spots=STOPS.map((item,i)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sprite.position.set(...item.pos);
      sprite.scale.setScalar(.052);
      sprite.userData={key:item.key,sz:.052};
      spotsMap[item.key]={name:item.title,desc:item.body,tag:'找一找',act:i,cam:TOUR[i].cam,sprite};
      root.add(sprite);
      return sprite;
    });

    const ease=(t,a,b)=>{
      const v=clamp((t-a)/(b-a),0,1);
      return v*v*(3-2*v);
    };
    let activeAct=-1,startedAt=0;
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const same=activeAct===i;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(same&&!opt.force&&!opt.fresh&&now-startedAt<750) return i;
      activeAct=i;
      startedAt=now;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!opt.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1050,sceneFlyDur(SCENES[i]))});
      }
      const current=E.getActive();
      if(current?.onSceneChange) current.onSceneChange(i);
      return i;
    }

    // Samples are world paths. The south/north path really changes depth.
    function path(act,time,i){
      const t=Math.max(0,time);
      const sway=Math.sin(t*3.1+i*1.75);
      if(act===1){
        const from=[-1.10,1.07,-1.24][i];
        const to=[0.68,-0.62,0.35][i];
        const p=ease(t,0.20+i*.25,5.45+i*.20);
        const curve=Math.sin(p*Math.PI);
        const rise=[.30,.35,.29][i];
        return [lerp(from,to,p),rise+[.27,.36,.49][i]*curve+.021*sway,
          -.25+.17*curve-[.02,.10,.14][i]];
      }
      if(act===2){
        const side=[0,.16,-.12][i];
        const right=ease(t,.05+i*.14,2.90+i*.12);
        const left=ease(t,3.00+i*.12,6.08+i*.05);
        const x=lerp(lerp(-.59,.72,right),-.72,left)+side;
        const y=.60+[-.045,.11,-.14][i]+.077*Math.sin(Math.PI*right)
          -.048*Math.sin(Math.PI*left)+.023*sway;
        return [x,y,[-.12,-.23,-.09][i]+.034*Math.sin(t*1.6+i)];
      }
      const south=ease(t,.12+i*.12,2.90+i*.15);
      const north=ease(t,3.00+i*.11,6.09+i*.05);
      const near=south-north;
      const z=lerp(-.47-i*.009,-.045-i*.016,near);
      const x=lerp(lerp(-.03,.39,south),-.18,north)+[0,-.29,-.44][i]*lerp(.68,1,near);
      const y=lerp(.88,.49,near)+[-.035,.07,.105][i]+.024*sway;
      return [x,y,z];
    }

    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?1.9:Math.max(0,(now-startedAt)/1000);
      const bgReady=layers[2].p>.62;
      fill=act===0?1:1.18;
      layout();
      boatStage.visible=layers[1].p>.76;
      const rock=Math.sin(now*.00182);
      boat.position.set(.25+rock*.013,1.035+rock*.009,0);
      boat.rotation.z=rock*.014;

      school.forEach(({actor,body,tail,length},i)=>{
        const visible=act>0&&bgReady;
        actor.visible=visible;
        const wake=wakes[i];
        wake.visible=visible;
        if(!visible) return;
        const time=act===1?t%6.4:clamp(t,0,6.4);
        const p=path(act,time,i), q=path(act,time+.08,i), a=path(act,time-.08,i);
        const dx=q[0]-a[0], dz=q[2]-a[2];
        const branch=act===1?(i===1?-1:1):act===2?(time<3.10?1:-1):(time<3.12?1:-1);
        const heading=Math.abs(dx)>.005?Math.sign(dx):branch;
        const turn=act===2?Math.cos(Math.PI*ease(time,2.73+i*.13,3.24+i*.12)):heading;
        const facing=Math.sign(turn||heading)*Math.max(.21,Math.abs(turn));
        const depthTilt=act===3?.54*clamp(dz/.022,-1,1):.17*Math.sin(time*2.0+i);
        actor.rotation.set(0,depthTilt,.11*Math.sin(time*3.1+i));
        const near=act===3?clamp((p[2]+.47)/.425,0,1):0;
        const scale=length*(1+.18*near);
        actor.scale.set(scale*facing,scale,scale);
        actor.position.set(...p);
        tail.rotation.z=22*theta*Math.sin(t*tau*2.20+i*1.7);
        tail.rotation.y=.25*Math.cos(t*tau*2.20+i*1.7);
        body.material.color.setRGB(1,.96+.04*near,.93+.07*near);

        wake.position.set(p[0]-heading*length*.24,p[1]-.041,p[2]-.025);
        wake.rotation.y=(facing<0?Math.PI:0)+depthTilt;
        wake.scale.set(i===0?1:.73,1,.82);
        wake.material.map.offset.x=-time*1.8+i*.27;
        wake.material.opacity=act===1?.28:.37;
      });

      bubbles.forEach((bubble,i)=>{
        const fish=school[Math.floor(i/2)].actor;
        bubble.visible=act===1&&fish.visible;
        const p=(t*.84+i*.29)%1;
        const size=.012+.023*p;
        bubble.scale.setScalar(size);
        bubble.position.set(fish.position.x-.096-p*.065,fish.position.y+.064+p*.143,
          fish.position.z+.018);
        bubble.material.opacity=.55*Math.sin(Math.PI*p);
      });
      surface.visible=act===3&&bgReady;
      spots.forEach((sprite,i)=>{sprite.visible=bgReady&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const geometries=new Set(),materials=new Set(),textures=new Set();
        root.traverse(obj=>{
          if(obj.geometry) geometries.add(obj.geometry);
          if(!obj.material) return;
          materials.add(obj.material);
          if(obj.material.map&&obj.material.map!==dotTex) textures.add(obj.material.map);
        });
        geometries.forEach(geo=>geo.dispose());
        materials.forEach(material=>material.dispose());
        textures.forEach(texture=>texture.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const wet=ctx.createLinearGradient(0,0,0,h);
      wet.addColorStop(0,'#418c77');
      wet.addColorStop(.62,'#2b8471');
      wet.addColorStop(1,'#246f5d');
      ctx.fillStyle=wet;
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<1000;i++){
        ctx.fillStyle=i%2?'rgba(233,244,204,.034)':'rgba(12,63,45,.052)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(2,16),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('jiangnan',{
    id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build:create,makeGround
  });
})();
