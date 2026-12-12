/* 纸上山河 · 一年级上 · 画 */
(function(){
  const ASSETS={
  "base": "./poems/hua/assets/base.webp",
  "child_listen": "./poems/hua/assets/child_listen.webp",
  "child_raise": "./poems/hua/assets/child_raise.webp",
  "child_walk_a": "./poems/hua/assets/child_walk_a.webp",
  "child_walk_b": "./poems/hua/assets/child_walk_b.webp",
  "child_wave_high": "./poems/hua/assets/child_wave_high.webp",
  "child_wave_low": "./poems/hua/assets/child_wave_low.webp",
  "flower_bird": "./poems/hua/assets/flower_bird.webp",
  "scroll_frame": "./poems/hua/assets/scroll_frame.webp"
};
  const VOICES={
  "画。古诗。": "./poems/hua/voice/title.mp3",
  "远看山有色": "./poems/hua/voice/line1.mp3",
  "近听水无声": "./poems/hua/voice/line2.mp3",
  "春去花还在": "./poems/hua/voice/line3.mp3",
  "人来鸟不惊": "./poems/hua/voice/line4.mp3",
  "远看山有色。你站得远，也能看见青绿的山。": "./poems/hua/voice/act1.mp3",
  "近听水无声。小孩凑近听，瀑布一点声音也没有。": "./poems/hua/voice/act2.mp3",
  "春去花还在。黄叶落下来了，画里的桃花还开着。": "./poems/hua/voice/act3.mp3",
  "人来鸟不惊。小孩挥挥手，鸟没飞。原来是一幅画！": "./poems/hua/voice/act4.mp3",
  "站远一点看，青山还是绿绿的。": "./poems/hua/voice/tour1.mp3",
  "小孩把手拢到耳边，仔细听。瀑布静静的。": "./poems/hua/voice/tour2.mp3",
  "外面的黄叶落下来了。看看那枝粉粉的桃花，还开着呢。": "./poems/hua/voice/tour3.mp3",
  "小孩跟小鸟打招呼，小鸟还坐在枝头。原来山、水、花和鸟都在画里。": "./poems/hua/voice/tour4.mp3"
};
  const META={
    id:'hua',title:'画',author:'古诗',seal:'画',grade:'一年级上',gradeNum:1,
    lines:['远看山有色','近听水无声','春去花还在','人来鸟不惊'],
    pose:{pitch:.16,yaw:0,target:[0,.79,-.22],lim:[.90,.91],dist:[5.75,4.7]},
    light:{key:0xffedcf,keyI:1.46,keyPos:[-1.1,4.3,2.7],hemiSky:0xdce6df,hemiGnd:0x5e4939,
      hemiI:1.06,fill:0xcad9dc,fillI:.47,rim:0xffe7bd,rimI:.46},
    hasTour:true
  };
  const SCENES=[
    {name:'远看山有色',line:0,dur:6.4,say:'远看山有色。你站得远，也能看见青绿的山。',
      pose:{pitch:.15,yaw:0,target:[0,.79,-.22],dist:[5.60,4.65],noFit:true}},
    {name:'近听水无声',line:1,dur:6.5,say:'近听水无声。小孩凑近听，瀑布一点声音也没有。',
      pose:{pitch:.11,yaw:0,target:[-.30,.72,-.24],dist:[4.82,3.49],noFit:true}},
    {name:'春去花还在',line:2,dur:6.5,say:'春去花还在。黄叶落下来了，画里的桃花还开着。',
      pose:{pitch:.075,yaw:0,target:[.49,.94,-.31],dist:[4.20,3.02],noFit:true}},
    {name:'人来鸟不惊',line:3,dur:6.7,say:'人来鸟不惊。小孩挥挥手，鸟没飞。原来是一幅画！',
      pose:{pitch:.085,yaw:0,target:[.43,.67,-.26],dist:[3.66,2.65],noFit:true}},
  ];

  const STOPS=[
    {key:'mountain',title:'站远了，看青山',body:'站远一点看，青山还是绿绿的。',shift:-.48,pos:[-.63,1.21,-.31]},
    {key:'water',title:'凑近听，静悄悄',body:'小孩把手拢到耳边，仔细听。瀑布静静的。',shift:-.84,pos:[-.12,.86,-.31]},
    {key:'flower',title:'黄叶落了，桃花还开着',body:'外面的黄叶落下来了。看看那枝粉粉的桃花，还开着呢。',shift:-.40,pos:[.94,1.18,-.31]},
    {key:'bird',title:'小鸟怎么不飞？',body:'小孩跟小鸟打招呼，小鸟还坐在枝头。原来山、水、花和鸟都在画里。',shift:-.38,pos:[.63,.88,-.31]},
  ];
  const TOUR=STOPS.map(({key,title,body,shift},act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]+shift,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  function create(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,newCanvas,canvasTex,
      dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:hua';
    book.add(root);
    const width=2.78,height=width*2/3,referenceZ=-.54;
    const tau=Math.PI*2;

    function paper(key,w,h,res,geometry){
      return new T.Mesh(geometry||new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.34,
        transparent:false,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'flower_bird',z:-.56,delay:.075},
      {key:'scroll_frame',z:-.39,delay:.13}
    ].map(def=>{
      const mesh=paper(def.key,width,height,1440);
      mesh.name='hua:'+def.key;
      mesh.geometry.translate(0,height/2,0);
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const layer of layers){
        const k=(layer.def.z-c.z)/(referenceZ-c.z);
        layer.holder.position.x=c.x*(1-k);
        layer.holder.position.z=layer.def.z;
        layer.oy=(c.y-book.position.y)*(1-k);
        layer.holder.scale.set(k,k,1);
      }
    }

    const child=new T.Group();
    child.name='hua:child';
    child.visible=false;
    root.add(child);
    // Every frame contains the entire character, aligned to the same ground anchor.
    const poseKeys=['walk_a','walk_b','raise','listen','wave_low','wave_high'];
    const figureHeight=.75,figureWidth=figureHeight*(416/560);
    const poses=new Map(poseKeys.map(key=>{
      const mesh=paper('child_'+key,figureWidth,figureHeight,416);
      mesh.name='hua:pose:'+key;
      mesh.position.y=figureHeight*(.5-15/560);
      mesh.visible=false;
      child.add(mesh);
      return [key,mesh];
    }));
    let shownPose=null;
    function showPose(key){
      const next=poses.get(key);
      if(next===shownPose) return;
      if(shownPose) shownPose.visible=false;
      next.visible=true;
      shownPose=next;
    }

    function softDisc(stops){
      const c=newCanvas(128,128),ctx=c.getContext('2d');
      const g=ctx.createRadialGradient(64,64,0,64,64,63);
      stops.forEach(([stop,color])=>g.addColorStop(stop,color));
      ctx.fillStyle=g;
      ctx.fillRect(0,0,128,128);
      return canvasTex(c);
    }
    function softMaterial(texture,blending=T.NormalBlending){
      return new T.MeshBasicMaterial({map:texture,side:T.DoubleSide,transparent:true,
        depthWrite:false,opacity:0,toneMapped:false,blending});
    }
    const shadow=new T.Mesh(new T.PlaneGeometry(.49,.24),softMaterial(softDisc([
      [0,'rgba(61,41,29,.70)'],[.50,'rgba(67,45,33,.45)'],[1,'rgba(71,51,39,0)']
    ])));
    shadow.rotation.x=-Math.PI/2;
    shadow.visible=false;
    root.add(shadow);
    const warm=new T.Mesh(new T.PlaneGeometry(.99,.83),softMaterial(softDisc([
      [0,'rgba(255,212,119,.78)'],[.42,'rgba(255,204,105,.37)'],[1,'rgba(255,211,113,0)']
    ]),T.AdditiveBlending));
    root.add(warm);

    function leafInk(base,edge,vein){
      const c=newCanvas(100,144),x=c.getContext('2d');
      const g=x.createLinearGradient(18,123,75,24);
      g.addColorStop(0,edge);
      g.addColorStop(1,base);
      x.fillStyle=g;
      x.beginPath();
      x.moveTo(51,136);x.bezierCurveTo(43,116,8,92,15,64);
      x.bezierCurveTo(20,41,39,30,62,8);
      x.bezierCurveTo(63,32,92,51,86,78);
      x.bezierCurveTo(83,101,65,116,51,136);x.fill();
      x.strokeStyle=vein;x.lineWidth=1.8;x.beginPath();
      x.moveTo(44,141);x.quadraticCurveTo(56,99,61,28);
      for(const [a,b,c,d] of [[55,106,27,78],[58,85,28,61],[60,66,39,50],[54,108,78,82],[58,86,78,67]]){
        x.moveTo(a,b);x.lineTo(c,d);
      }
      x.stroke();
      return canvasTex(c);
    }
    const inks=[
      leafInk('#ffd66d','#c88232','#a36b31'),
      leafInk('#f5b650','#b9602e','#9b5b31'),
      leafInk('#f4ce6a','#bc883c','#a76d38')
    ];
    const leaves=Array.from({length:18},(_,i)=>{
      const size=.071+(i%5)*.012;
      const mesh=new T.Mesh(new T.PlaneGeometry(size,size*1.43),new T.MeshBasicMaterial({
        map:inks[i%inks.length],side:T.DoubleSide,alphaTest:.36,transparent:false,toneMapped:false}));
      mesh.name='hua:autumn-'+i;
      mesh.visible=false;
      root.add(mesh);
      return {mesh,delay:.06+i*.235,x:-.49+((i*57)%119)/100,z:.06+(i%7)*.072,
        life:2.60+(i%4)*.23,phase:i*2.39996};
    });

    const spotsMap={},spots=STOPS.map((item,act)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sprite.position.set(...item.pos);
      sprite.scale.setScalar(.052);
      sprite.userData={key:item.key,sz:.052};
      spotsMap[item.key]={name:item.title,desc:item.body,tag:'找一找',act,cam:TOUR[act].cam,sprite};
      root.add(sprite);
      return sprite;
    });
    const ease=(t,a,b)=>{
      const x=clamp((t-a)/(b-a),0,1);
      return x*x*(3-2*x);
    };

    let activeAct=-1,started=0;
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
      const active=E.getActive();
      if(active?.onSceneChange) active.onSceneChange(i);
      return i;
    }

    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?2.5:Math.max(0,(now-started)/1000);
      layout();
      const ready=layers[2].p>.65;
      const showing=ready&&(act===1||act===3);
      child.visible=showing;
      shadow.visible=showing;
      if(showing){
        const listen=act===1;
        const walkEnd=listen?2.00:1.88;
        const approach=ease(t,.17,walkEnd);
        const steps=ease(t,.14,.43)*(1-ease(t,walkEnd-.42,walkEnd+.04));
        const lean=listen?ease(t,1.80,2.55):0;
        let pose;
        if(t<walkEnd){
          pose=Math.floor(Math.max(0,t-.15)*3.6)%2?'walk_b':'walk_a';
        }else if(listen){
          pose='listen';
        }else if(t<2.34){
          pose='raise';
        }else{
          pose=t<5.35&&Math.floor((t-2.34)*3.8)%2?'wave_high':'wave_low';
        }
        showPose(pose);
        child.position.set(listen?lerp(-1.10,-.57,approach):lerp(-.26,.23,approach),
          .014+.011*steps*Math.abs(Math.sin(t*tau*1.8)),
          listen?lerp(.41,.22,approach):lerp(.42,.19,approach));
        child.rotation.z=-.095*lean+.018*steps*Math.sin(t*tau*1.8);

        shadow.position.set(child.position.x+.027,.024,child.position.z);
        shadow.material.opacity=.46;
      }

      warm.visible=ready&&act===0;
      const sweep=ease(t,.3,5.3);
      warm.position.set(lerp(-.87,-.29,sweep),1.11+.055*Math.sin(t*.67),-.50);
      warm.material.opacity=.19*(.66+.34*Math.sin(Math.PI*sweep));
      const reveal=act===3?ease(t,4.05,6.03):0;
      layers[2].mat.color.setRGB(1+.19*reveal,1+.14*reveal,1+.061*reveal);

      leaves.forEach(({mesh,x,z,delay,life,phase},i)=>{
        const p=(t-delay)/life;
        mesh.visible=ready&&act===2&&p>=0&&p<1;
        if(!mesh.visible) return;
        mesh.position.set(x+.33*p+.105*Math.sin(phase+p*6.4),lerp(1.80+i%3*.10,.16,p),z);
        mesh.rotation.set(.29*Math.sin(phase+p*5.2),phase+p*(5+i%3),phase*.3+p*3.9);
      });
      spots.forEach((s,i)=>{s.visible=ready&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const textures=new Set();
        root.traverse(obj=>{
          if(obj.geometry) obj.geometry.dispose();
          if(!obj.material) return;
          if(obj.material.map&&obj.material.map!==dotTex) textures.add(obj.material.map);
          obj.material.dispose();
        });
        textures.forEach(tex=>tex.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const light=ctx.createLinearGradient(0,0,0,h);
      light.addColorStop(0,'#d8bf96');
      light.addColorStop(.68,'#cbb48a');
      light.addColorStop(1,'#e0caa1');
      ctx.fillStyle=light;
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<1150;i++){
        ctx.fillStyle=i%2?'rgba(255,244,221,.09)':'rgba(91,68,38,.052)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,14),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('hua',{
    id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build:create,makeGround
  });
})();
