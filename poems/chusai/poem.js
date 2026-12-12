/* 纸上山河 · 四年级上 · 出塞 */
(function(){
  const ASSETS={
  "base": "./poems/chusai/assets/base.webp",
  "mid": "./poems/chusai/assets/mid.webp",
  "soldier": "./poems/chusai/assets/soldier.webp",
  "waiting": "./poems/chusai/assets/waiting.webp",
  "commander": "./poems/chusai/assets/commander.webp",
  "horse": "./poems/chusai/assets/horse.webp",
  "horse_neck": "./poems/chusai/assets/horse_neck.webp"
};
  const VOICES={
  "出塞。王昌龄。": "./poems/chusai/voice/title.mp3",
  "秦时明月汉时关": "./poems/chusai/voice/line1.mp3",
  "万里长征人未还": "./poems/chusai/voice/line2.mp3",
  "但使龙城飞将在": "./poems/chusai/voice/line3.mp3",
  "不教胡马度阴山": "./poems/chusai/voice/line4.mp3",
  "秦时明月汉时关。一轮明月，照着古老的边关。": "./poems/chusai/voice/act1.mp3",
  "万里长征人未还。无数戍边将士远赴万里边疆，至今未归。": "./poems/chusai/voice/act2.mp3",
  "但使龙城飞将在。要是守边的飞将军还在就好了。": "./poems/chusai/voice/act3.mp3",
  "不教胡马度阴山。飞将军守住山口，绝不让胡人骑兵越过阴山。": "./poems/chusai/voice/act4.mp3",
  "月亮高高挂着，关城立在大漠里，风吹动城头的旗。": "./poems/chusai/voice/tour1.mp3",
  "许多将士去了遥远的边疆，还没有回来。关城边的人望着远路等他们。": "./poems/chusai/voice/tour2.mp3",
  "看，将军骑马来到关城前，收住缰绳停下来。": "./poems/chusai/voice/tour3.mp3",
  "来犯的胡人骑兵在阴山山口遇阻，只好调转马头退去。": "./poems/chusai/voice/tour4.mp3"
};
  const INFO={
  "id": "chusai",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "出塞",
  "author": "王昌龄",
  "seal": "王",
  "lines": [
    "秦时明月汉时关",
    "万里长征人未还",
    "但使龙城飞将在",
    "不教胡马度阴山"
  ]
};
  const SAYS=[
  "秦时明月汉时关。一轮明月，照着古老的边关。",
  "万里长征人未还。无数戍边将士远赴万里边疆，至今未归。",
  "但使龙城飞将在。要是守边的飞将军还在就好了。",
  "不教胡马度阴山。飞将军守住山口，绝不让胡人骑兵越过阴山。"
];
  const STOPS=[
  [
    "pass",
    "明月照着古老边关",
    "月亮高高挂着，关城立在大漠里，风吹动城头的旗。"
  ],
  [
    "far",
    "出征的人还没有回来",
    "许多将士去了遥远的边疆，还没有回来。关城边的人望着远路等他们。"
  ],
  [
    "general",
    "骑马的将军守在城前",
    "看，将军骑马来到关城前，收住缰绳停下来。"
  ],
  [
    "turn",
    "到了山口就得掉头",
    "来犯的胡人骑兵在阴山山口遇阻，只好调转马头退去。"
  ]
];
  const PIECES={
    soldier:[327, 14, 537, 432, 432, 430],
    waiting:[1008, 21, 1155, 436, 1081, 434],
    commander:[59, 451, 683, 975, 371, 973],
    horse:[43, 6, 651, 435, 335, 431],
    horse_neck:[41, 98, 232, 251, 193, 208],
  };
  const MID='mid',GROUND=["#a68564", "#927c68", "#8a7466"];
  const POINTS=[[-0.37, 1.13, 0.35], [0.67, 0.59, 0.32], [0.17, 0.79, 0.36], [0.74, 0.64, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.03,0.79,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.19,0.73,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.39,0.75,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.51,0.76,-.08],dist:[4.71,3.84],noFit:true},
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
  function makeActors({T,stage,paper,painted,ease,clamp,lerp}){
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
    function prop(key,unit,x,y,z=.13){
      const root=group(x,y,z);
      joint(root,key,unit,...PIECES[key].slice(4),.006);
      return root;
    }
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
    }
    function disc(w,inside,outside){
      return decoration(w,w,ctx=>{
        const glow=ctx.createRadialGradient(96,96,30,96,96,96);
        glow.addColorStop(0,inside);glow.addColorStop(.40,inside);glow.addColorStop(1,'transparent');
        ctx.fillStyle=glow;ctx.fillRect(0,0,192,192);
        const fill=ctx.createLinearGradient(64,59,126,133);
        fill.addColorStop(0,inside);fill.addColorStop(1,outside);
        ctx.fillStyle=fill;ctx.beginPath();ctx.arc(96,96,47,0,Math.PI*2);ctx.fill();
      });
    }
    function flag(x,y,w,h,color){
      const pole=new T.Group();
      place(pole,x,y,.093);stage.add(pole);
      const rod=new T.Mesh(new T.PlaneGeometry(.012,h*.74),new T.MeshBasicMaterial({color:0x755a44}));
      rod.position.y=h*.34;pole.add(rod);
      const cloth=decoration(w,h*.49,ctx=>{
        ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,28);
        ctx.bezierCurveTo(71,6,91,51,190,52);
        ctx.bezierCurveTo(134,93,175,120,190,148);
        ctx.bezierCurveTo(82,135,59,117,0,137);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(253,216,152,.36)';ctx.lineWidth=6;
        ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(75,20,114,61,184,61);ctx.stroke();
      },pole);
      cloth.position.set(w/2,h*.57,.002);
      return cloth;
    }
    function dust(count, color){
      return Array.from({length:count},()=>softOval(.36,.127,color,stage,3));
    }
    const moon=disc(.63,'#f6f2df','#bcc9ce');place(moon,993,184,.048);
    const pennant=flag(427,509,.25,.37,'#995739');
    const soldier=prop('soldier',.00064,713,776,.126);
    const waiting=prop('waiting',.00049,407,689,.102);
    shadow(soldier,.18);shadow(waiting,.13);
    const commander=prop('commander',.00108,674,793,.172);
    shadow(commander,.55);
    const runners=Array.from({length:3},(_,i)=>{
      const h=group(1250,732,.166+i*.012);
      const unit=.00068-i*.00011;
      const anchor=PIECES.horse.slice(4);
      const neck=joint(h,'horse_neck',unit,...anchor,-.016);
      joint(h,'horse',unit,...anchor,.008);
      shadow(h,.36);
      return {h,neck};
    });
    const puffs=dust(7,'rgba(203,165,119,.49)');
    return (act,t)=>{
      moon.material.opacity=.76+.18*ease(t,.21,2.73);
      pennant.rotation.y=.27*Math.sin(t*4.86);pennant.rotation.z=.074*Math.sin(t*5.39);
      soldier.visible=waiting.visible=act===1;
      const hike=ease(t,.37,5.51);
      place(soldier,lerp(639,1299,hike),lerp(815,642,hike)-7*Math.abs(Math.sin(t*8.5)),.150-.032*hike);
      soldier.scale.setScalar(lerp(1,.47,hike));soldier.rotation.z=.062*Math.sin(t*7.1)*(1-hike);
      waiting.rotation.z=.025*Math.sin(t*2.7);
      commander.visible=act>=2;
      const arrive=act===2?ease(t,.20,2.89):1;
      place(commander,lerp(145,699,arrive),lerp(848,781,arrive)-15*Math.abs(Math.sin(t*10.2))*(1-arrive),.168);
      commander.rotation.z=.078*Math.sin(t*9)*(1-arrive)+.10*Math.sin(arrive*Math.PI)*(act===2?1:0);
      runners.forEach(({h:horse,neck},i)=>{
        const approach=ease(t,.18+i*.31,2.49+i*.28),turn=ease(t,2.48+i*.28,3.09+i*.24);
        const back=ease(t,3.09+i*.24,5.89+i*.2);
        horse.visible=act===3;
        const x=lerp(1500+i*32,951+i*81,approach)+(440+i*38)*back;
        const gait=(1-approach)+back;
        place(horse,x,741+i*47-10*Math.abs(Math.sin(t*12.4+i))*gait,.164+i*.014);
        neck.rotation.z=.077*Math.sin(t*11.2+i)*gait;
        horse.rotation.y=turn*Math.PI;horse.rotation.z=.12*Math.sin(t*11+i)*gait;
      });
      puffs.forEach((m,i)=>{
        const phase=(t*.62+i*.21)%1;
        m.visible=act===2||act===3;
        place(m,(act===2?475:918)+phase*375+i*16,815+i*8-phase*16,.120);
        m.material.opacity=Math.sin(phase*Math.PI)*(act===2?1-arrive:.55);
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

