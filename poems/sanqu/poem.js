/* 纸上山河 · 三年级下 · 三衢道中 */
(function(){
  const ASSETS={
  "base": "./poems/sanqu/assets/base.webp",
  "mid": "./poems/sanqu/assets/mid.webp",
  "plum": "./poems/sanqu/assets/plum.webp",
  "skiff": "./poems/sanqu/assets/skiff.webp",
  "rowing_body": "./poems/sanqu/assets/rowing_body.webp",
  "rowing_paddle": "./poems/sanqu/assets/rowing_paddle.webp",
  "walker_body": "./poems/sanqu/assets/walker_body.webp",
  "walker_arm": "./poems/sanqu/assets/walker_arm.webp",
  "walker_legs": "./poems/sanqu/assets/walker_legs.webp",
  "oriole_body": "./poems/sanqu/assets/oriole_body.webp",
  "oriole_head": "./poems/sanqu/assets/oriole_head.webp",
  "oriole_wing": "./poems/sanqu/assets/oriole_wing.webp",
  "walker_leg_back": "./poems/sanqu/assets/walker_leg_back.webp"
};
  const VOICES={
  "三衢道中。曾几。": "./poems/sanqu/voice/title.mp3",
  "梅子黄时日日晴": "./poems/sanqu/voice/line1.mp3",
  "小溪泛尽却山行": "./poems/sanqu/voice/line2.mp3",
  "绿阴不减来时路": "./poems/sanqu/voice/line3.mp3",
  "添得黄鹂四五声": "./poems/sanqu/voice/line4.mp3",
  "梅子黄时日日晴。梅子黄了。每天都是好晴天。": "./poems/sanqu/voice/act1.mp3",
  "小溪泛尽却山行。船到溪头靠岸，诗人下船走山路。": "./poems/sanqu/voice/act2.mp3",
  "绿阴不减来时路。走在路上，树荫还是一样浓。": "./poems/sanqu/voice/act3.mp3",
  "添得黄鹂四五声。几只黄鹂探出头，唱了四五声。": "./poems/sanqu/voice/act4.mp3",
  "天气晴朗，这枝上的梅子已经黄了。": "./poems/sanqu/voice/tour1.mp3",
  "沿小溪划到头，上岸以后，顺着弯弯的山路接着走。": "./poems/sanqu/voice/tour2.mp3",
  "树枝伸过了山路。走到哪儿，哪儿都有凉凉的树荫。": "./poems/sanqu/voice/tour3.mp3",
  "黄鹂从绿叶里探出头，一声接着一声地唱。": "./poems/sanqu/voice/tour4.mp3"
};
  const INFO={
  "id": "sanqu",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "三衢道中",
  "author": "曾几",
  "seal": "曾",
  "lines": [
    "梅子黄时日日晴",
    "小溪泛尽却山行",
    "绿阴不减来时路",
    "添得黄鹂四五声"
  ]
};
  const SAYS=[
  "梅子黄时日日晴。梅子黄了。每天都是好晴天。",
  "小溪泛尽却山行。船到溪头靠岸，诗人下船走山路。",
  "绿阴不减来时路。走在路上，树荫还是一样浓。",
  "添得黄鹂四五声。几只黄鹂探出头，唱了四五声。"
];
  const STOPS=[
  [
    "plum",
    "晴天黄梅挂满枝",
    "天气晴朗，这枝上的梅子已经黄了。"
  ],
  [
    "walk",
    "船靠岸，再走山路",
    "沿小溪划到头，上岸以后，顺着弯弯的山路接着走。"
  ],
  [
    "shade",
    "一路都是绿树荫",
    "树枝伸过了山路。走到哪儿，哪儿都有凉凉的树荫。"
  ],
  [
    "oriole",
    "绿叶里添了鸟声",
    "黄鹂从绿叶里探出头，一声接着一声地唱。"
  ]
];
  const PIECES={
    skiff:[42, 327, 766, 504, 415, 470],
    rowing_body:[160, 58, 570, 406, 415, 470],
    rowing_paddle:[300, 220, 518, 546, 460, 315],
    walker_body:[941, 17, 1302, 463, 1120, 515],
    walker_arm:[1137, 150, 1318, 324, 1178, 207],
    walker_legs:[1156, 389, 1304, 522, 1196, 437],
    walker_leg_back:[957, 393, 1136, 525, 1064, 448],
    oriole_body:[96, 672, 539, 970, 372, 954],
    oriole_head:[416, 596, 638, 745, 490, 683],
    oriole_wing:[162, 688, 506, 903, 409, 744],
    plum:[746, 555, 1489, 984, 783, 937],
  };
  const MID='mid',GROUND=["#94a87d", "#83a585", "#70a294"];
  const POINTS=[[-0.49, 1.35, 0.36], [0.13, 0.6, 0.27], [0.74, 0.77, 0.34], [0.78, 1.31, 0.34]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.05,0.88,-.08],dist:[5.66,4.8],noFit:true},
    {pitch:0.125,yaw:0,target:[0.18,0.73,-.08],dist:[5.23,4.39],noFit:true},
    {pitch:0.117,yaw:0,target:[0.49,0.76,-.08],dist:[4.83,4.02],noFit:true},
    {pitch:0.107,yaw:0,target:[0.49,0.8,-.08],dist:[4.48,3.75],noFit:true},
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
    function paper(key,w,h,res,soft=false){
      if(!maps.has(key))maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:maps.get(key),alphaTest:soft?.035:.43,transparent:soft,depthWrite:!soft,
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
    function waves(parent,color){
      const tex=painted(256,64,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,64);
        g.addColorStop(0,'transparent');g.addColorStop(.48,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,256,64);
        ctx.globalCompositeOperation='destination-in';
        const h=ctx.createLinearGradient(0,0,256,0);
        h.addColorStop(0,'transparent');h.addColorStop(.23,'black');
        h.addColorStop(.73,'black');h.addColorStop(1,'transparent');
        ctx.fillStyle=h;ctx.fillRect(0,0,256,64);
      });
      const marks=Array.from({length:8},(_,index)=>{
        const g=new T.BufferGeometry(),n=36;
        const pos=new T.BufferAttribute(new Float32Array((n+1)*6),3);
        const uv=[],idx=[];
        for(let i=0;i<=n;i++){
          uv.push(i/n,0,i/n,1);
          if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
        }
        g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
        const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,transparent:true,
          opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
        m.name='water-ripple';m.frustumCulled=false;parent.add(m);
        return {m,n,pos,index};
      });
      return (t,opacity,x=0)=>{
        for(const {m,n,pos,index} of marks){
          m.visible=opacity>.001;
          if(!m.visible)continue;
          m.material.opacity=opacity*(.56+.29*Math.sin(t*2.1-index*.9));
          for(let i=0;i<=n;i++){
            const u=i/n,edge=Math.sin(Math.PI*u);
            const cx=x+(u-.5)*(1.60+index*.12)+.22*Math.sin(t*.72-index*.44);
            const cy=.88-index*.062+.016*edge*Math.sin(t*2.6+u*12-index);
            const width=(.011+index*.0014)*edge;
            const z=-.046+index*.009+edge*.025;
            pos.setXYZ(i*2,cx,cy-width,z);pos.setXYZ(i*2+1,cx,cy+width,z);
          }
          pos.needsUpdate=true;
        }
      };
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
    const animate=makeActors({T,root,stage,layers,paper,painted,waves,ease,clamp,lerp,E});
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
        const tex=new Set(),mat=new Set(),geo=new Set();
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp,E}){
    const dot=2*Math.PI;
    const pos=(x,y)=>[W*(x/1536-.5),H*(1-y/1024)];
    const group=(x=768,y=512,z=.10,parent=stage)=>{
      const o=new T.Group();
      o.position.set(...pos(x,y),z);
      parent.add(o);
      return o;
    };
    function place(o,x,y,z=o.position.z){o.position.set(...pos(x,y),z);}
    function joint(root,key,units,ax,ay,z=0) {
      const [l,t,r,b,px,py]=PIECES[key];
      const pivot=new T.Group();
      pivot.position.set((px-ax)*units,(ay-py)*units,z);
      const image=paper(key,(r-l)*units,(b-t)*units,700);
      image.position.set(((l+r)/2-px)*units,(py-(t+b)/2)*units,0);
      pivot.add(image);
      root.add(pivot);
      return pivot;
    }
    function decoration(w,h,draw,parent=stage,order=1){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:painted(192,192,draw),transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
      m.renderOrder=order;
      parent.add(m);
      return m;
    }
    function softOval(w,h,color,parent=stage,order=1){
      return decoration(w,h,ctx=>{
        const gradient=ctx.createRadialGradient(96,96,0,96,96,92);
        gradient.addColorStop(0,color);
        gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,192,192);
      },parent,order);
    }
    function sunlight(w,h){
      const sun=decoration(w,h,ctx=>{
        const glow=ctx.createRadialGradient(96,96,3,96,96,95);
        glow.addColorStop(0,'rgba(255,244,179,1)');
        glow.addColorStop(.38,'rgba(255,232,129,.64)');
        glow.addColorStop(1,'rgba(255,235,154,0)');
        ctx.fillStyle=glow;ctx.fillRect(0,0,192,192);
        const fill=ctx.createLinearGradient(66,60,117,127);
        fill.addColorStop(0,'#fff4ad');fill.addColorStop(1,'#f6ba45');
        ctx.fillStyle=fill;ctx.strokeStyle='#ffe59c';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(96,96,38,0,dot);ctx.fill();ctx.stroke();
      });
      return sun;
    }
    const sun=sunlight(.84,.84);
    place(sun,461,152,.04);
    const gold=softOval(1.60,.84,'rgba(255,222,126,.38)');
    place(gold,640,355,.017);
    const bough=group(94,495,.130);
    joint(bough,'plum',.00127,783,937,.025);
    const wakes=waves(stage,'rgba(223,251,188,.60)');
    const boat=group(768,512,.10);
    joint(boat,'skiff',.00104,415,470,.011);
    const rower=joint(boat,'rowing_body',.00104,415,470,.020);
    const paddle=joint(boat,'rowing_paddle',.00104,415,470,.024);
    const hiker=group(768,512,.16);
    const furLeg=joint(hiker,'walker_leg_back',.00090,1120,515,-.020);
    const nearLeg=joint(hiker,'walker_legs',.00090,1120,515,-.015);
    const arm=joint(hiker,'walker_arm',.00090,1120,515,-.010);
    const armSeam=E.limitPaperSleeve(arm,-0.12,0.12);
    joint(hiker,'walker_body',.00090,1120,515,.004);
    const canopy=paper('mid',W,H,1536,true);
    canopy.position.set(0,H/2,.068);
    stage.add(canopy);
    const dapple=Array.from({length:10},(_,i)=>softOval(.13+i*.008,.073,'rgba(255,238,154,.74)'));
    const birds=[[1091,427,.00068],[1377,477,.00061],[951,496,.00052]].map(([x,y,s],i)=>{
      const r=group(x,y,.12+i*.023);
      const wing=joint(r,'oriole_wing',s,372,954,-.019);
      const head=joint(r,'oriole_head',s,372,954,-.012);
      joint(r,'oriole_body',s,372,954,.006);
      if(i===1)r.scale.x=-1;
      return {r,head,wing,x,y,s};
    });
    const notes=Array.from({length:5},(_,i)=>decoration(.12,.145,ctx=>{
      ctx.fillStyle=i%2===0?'#ffe7a3':'#fcf2c2';
      ctx.strokeStyle='#8e622c';ctx.lineWidth=4;
      ctx.beginPath();ctx.ellipse(69,123,25,16,-.38,0,dot);ctx.fill();ctx.stroke();
      ctx.lineWidth=9;ctx.strokeStyle=ctx.fillStyle;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(89,120);ctx.lineTo(89,49);ctx.quadraticCurveTo(108,62,139,76);ctx.stroke();
    }));
    const order=[0,1,0,2,1];
    return (act,t)=>{
      sun.visible=act===0;
      gold.material.opacity=(act===0?.92:act===2?.33:.36)+.08*Math.sin(t*1.4);
      bough.visible=act===0;
      bough.rotation.z=.061*Math.sin(t*2.5-.6);
      wakes(t,act===1?.54:.22,-.67);
      canopy.visible=act===2||act===3;
      canopy.rotation.z=.010*Math.sin(t*2.2);
      const approach=ease(t,.1,2.25);
      boat.visible=act===1;
      place(boat,lerp(218,663,approach),lerp(891,798,approach),.102+.08*(1-approach));
      boat.scale.setScalar(lerp(1.16,.85,approach));
      boat.rotation.z=(.04*Math.sin(t*5)+.025)*Math.max(.18,1-approach);
      rower.visible=paddle.visible=t<2.63;
      rower.rotation.z=-.034*Math.sin(t*4.8);
      paddle.rotation.z=.095*Math.sin(t*6.0)*Math.max(.11,1-approach);
      let step=0;
      hiker.visible=(act===1&&t>=2.63)||act===2;
      if(hiker.visible){
        step=act===1?ease(t,2.60,6.29):ease(t,.18,6.08);
        const landing=act===1?lerp(679,1117,step):lerp(1117,1315,step);
        const trail=act===1?lerp(780,660,step):lerp(660,504,step);
        const easeIn=act===1?ease(t,2.63,3.22):1;
        const beat=t*10.6;
        place(hiker,landing,trail-8*Math.abs(Math.sin(beat))*easeIn,.183-step*.055);
        hiker.scale.setScalar(lerp(act===1?.92:.69,act===1?.69:.44,step));
        hiker.rotation.z=-.045*Math.sin(beat*.5)*easeIn;
        nearLeg.rotation.z=.25*Math.sin(beat)*easeIn;
        furLeg.rotation.z=-.24*Math.sin(beat)*easeIn;
        arm.rotation.z=-.12*Math.sin(beat)*easeIn;
        armSeam();
      }
      dapple.forEach((p,i)=>{
        p.visible=act===2;
        place(p,874+i*44+14*Math.sin(t+i),708-i*23+19*Math.cos(i*4.59),.091);
        p.rotation.z=.33+i*.64;
        p.material.opacity=.12+.46*(.5+.5*Math.sin(t*1.7+i));
      });
      birds.forEach(({r,head,wing,x,y},i)=>{
        r.visible=act===3;
        const entry=ease(t,.24+i*.48,1.23+i*.40);
        const singing=order.some((j,k)=>j===i&&t>=1.28+k*.68&&t<1.86+k*.68);
        place(r,x-44*(1-entry),y-134*(1-entry)+3*Math.sin(t*5+i),r.position.z);
        r.scale.y=Math.max(.001,entry);
        head.rotation.z=(singing?.13*Math.sin(t*19):.025*Math.sin(t*3+i));
        wing.rotation.z=(singing?.065*Math.sin(t*15):.02*Math.sin(t*4+i));
      });
      notes.forEach((n,i)=>{
        const u=clamp((t-1.28-i*.68)/1.87,0,1);
        n.visible=act===3&&u>0&&u<1;
        const bird=birds[order[i]];
        const direction=order[i]===1?-1:1;
        place(n,bird.x+direction*(87+u*114),Math.max(275,bird.y-108-u*112),.218);
        n.rotation.z=.17*Math.sin(i+u*4);
        n.material.opacity=Math.sin(Math.PI*u)*.96;
      });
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

