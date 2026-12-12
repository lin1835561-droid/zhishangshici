/* 纸上山河 · 三年级下 · 大林寺桃花 */
(function(){
  const ASSETS={
  "base": "./poems/dalinsi/assets/base.webp",
  "foothill": "./poems/dalinsi/assets/foothill.webp",
  "mid": "./poems/dalinsi/assets/mid.webp",
  "seeker": "./poems/dalinsi/assets/seeker.webp",
  "surprised": "./poems/dalinsi/assets/surprised.webp",


};
  const VOICES={
  "大林寺桃花。白居易。": "./poems/dalinsi/voice/title.mp3",
  "人间四月芳菲尽": "./poems/dalinsi/voice/line1.mp3",
  "山寺桃花始盛开": "./poems/dalinsi/voice/line2.mp3",
  "长恨春归无觅处": "./poems/dalinsi/voice/line3.mp3",
  "不知转入此中来": "./poems/dalinsi/voice/line4.mp3",
  "人间四月芳菲尽。山下的花谢了，树上只剩绿叶。": "./poems/dalinsi/voice/act1.mp3",
  "山寺桃花始盛开。到了高高的山寺，桃花才刚刚开。": "./poems/dalinsi/voice/act2.mp3",
  "长恨春归无觅处。诗人左右找，春天去哪儿了呢？": "./poems/dalinsi/voice/act3.mp3",
  "不知转入此中来。啊，春天走到山上，藏在桃花里啦。": "./poems/dalinsi/voice/act4.mp3",
  "山下已经暖了好一阵，枝头的花瓣一片片落光，只留下绿叶。": "./poems/dalinsi/voice/tour1.mp3",
  "沿石阶往上看，高处的寺门边，这些桃花才刚打开。": "./poems/dalinsi/voice/tour2.mp3",
  "诗人站在山路上左看右看，怎么找不到春天呢？": "./poems/dalinsi/voice/tour3.mp3",
  "山寺墙边花瓣围着桃枝飞。诗人发现桃花，惊喜地张开两只手。": "./poems/dalinsi/voice/tour4.mp3"
};
  const INFO={
  "id": "dalinsi",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "大林寺桃花",
  "author": "白居易",
  "seal": "白",
  "lines": [
    "人间四月芳菲尽",
    "山寺桃花始盛开",
    "长恨春归无觅处",
    "不知转入此中来"
  ]
};
  const SAYS=[
  "人间四月芳菲尽。山下的花谢了，树上只剩绿叶。",
  "山寺桃花始盛开。到了高高的山寺，桃花才刚刚开。",
  "长恨春归无觅处。诗人左右找，春天去哪儿了呢？",
  "不知转入此中来。啊，春天走到山上，藏在桃花里啦。"
];
  const STOPS=[
  [
    "fall",
    "山下只剩绿叶",
    "山下已经暖了好一阵，枝头的花瓣一片片落光，只留下绿叶。"
  ],
  [
    "open",
    "山寺外桃花刚开",
    "沿石阶往上看，高处的寺门边，这些桃花才刚打开。"
  ],
  [
    "look",
    "诗人在找春天",
    "诗人站在山路上左看右看，怎么找不到春天呢？"
  ],
  [
    "find",
    "春天原来在山上",
    "山寺墙边花瓣围着桃枝飞。诗人发现桃花，惊喜地张开两只手。"
  ]
];
  const LINE_ORDER=[
  0,
  1,
  2,
  3
];
  const PIECES={
    seeker:[189, 15, 538, 527, 363, 524],
    surprised:[849, 15, 1401, 533, 1125, 530],
    bud:[138, 536, 568, 981, 353, 978],
    flower:[801, 532, 1382, 954, 1091, 951],
  };
  const MID='mid',GROUND=["#9eaa83", "#96997e", "#a6997b"];
  const POINTS=[[-0.63, 0.45, 0.33], [0.82, 1.28, 0.34], [0.22, 0.74, 0.34], [0.81, 1.08, 0.35]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.77,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.25,0.83,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.44,0.79,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.58,0.82,-.08],dist:[4.63,3.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[LINE_ORDER[i]],line:LINE_ORDER[i],
    dur:[6.15,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
    const foothill=paper('foothill',W,H,1536);
    foothill.position.z=.011;
    layers[0].mesh.add(foothill);
    layers[1].mesh.visible=false;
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
      foothill.visible=act===0;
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,clamp,lerp}){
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
    function icon(w,h,text,color,parent=stage,order=6){
      return decoration(w,h,ctx=>{
        ctx.font='600 125px "Microsoft YaHei", sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=color;
        ctx.strokeStyle='rgba(69,52,33,.42)';ctx.lineWidth=4;
        ctx.strokeText(text,96,103);ctx.fillText(text,96,103);
      },parent,order);
    }
    function paperPetal(w,color){
      return decoration(w,w*.78,ctx=>{
        ctx.fillStyle=color;ctx.beginPath();
        ctx.moveTo(20,115);ctx.bezierCurveTo(39,47,109,27,163,52);
        ctx.bezierCurveTo(174,106,93,151,20,115);ctx.fill();
        ctx.strokeStyle='rgba(109,68,38,.25)';ctx.lineWidth=3;
        ctx.beginPath();ctx.moveTo(30,111);ctx.quadraticCurveTo(73,92,131,64);ctx.stroke();
      });
    }
    const pieces=Array.from({length:30},(_,i)=>paperPetal(.053+(i%5)*.011,['#fb97b5','#ffcad6','#fff1d8'][i%3]));
    const pathPlane=new T.Group();
    pathPlane.position.y=-H/2;
    layers[0].mesh.add(pathPlane);
    const seeker=group(680,905,.031,pathPlane);
    const cheer=group(772,739,.031,pathPlane);
    joint(seeker,'seeker',.00093,...PIECES.seeker.slice(4),.007);
    joint(cheer,'surprised',.00093,...PIECES.surprised.slice(4),.007);
    const curious=icon(.166,.21,'？','#ffecba');
    const pinkGlow=softOval(1.08,.64,'rgba(255,187,170,.64)',stage,5);
    const spring=decoration(.179,.179,ctx=>{
      const sun=ctx.createRadialGradient(96,96,4,96,96,90);
      sun.addColorStop(0,'#ffe39c');sun.addColorStop(.6,'#ffc675');sun.addColorStop(1,'transparent');
      ctx.fillStyle=sun;ctx.fillRect(0,0,192,192);
      ctx.strokeStyle='#a2684d';ctx.lineWidth=6;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(72,83,11,Math.PI,2*Math.PI);ctx.stroke();
      ctx.beginPath();ctx.arc(119,83,11,Math.PI,2*Math.PI);ctx.stroke();
      ctx.beginPath();ctx.arc(96,99,22,.23,Math.PI-.23);ctx.stroke();
    },stage,6);
    return (act,t)=>{
      pieces.forEach((p,i)=>{
        const u=(t*.29+i*.088)%1;
        p.visible=act===0||act===3;
        if(act===0){
          place(p,51+i*23+64*Math.sin(u*5+i)+u*160,657+u*337,.171);
        }else{
          const f=ease(t,.22,4.11),a=u*dot+i*.31,arc=1-.68*f;
          place(p,lerp(872,1228,f)+arc*(175+i%7*12)*Math.cos(a),lerp(520,264,f)+arc*109*Math.sin(a),.237);
        }
        p.rotation.z=i+u*6.12;p.material.opacity=Math.sin(Math.PI*u);
      });
      seeker.visible=act===2||(act===3&&t<2.73);
      const look=act===2?ease(t,.24,4.55):1;
      place(seeker,lerp(666,772,look),lerp(919,739,look),.031);
      seeker.rotation.z=.022*Math.sin(t*3.4);
      cheer.visible=act===3&&t>=2.73;
      place(cheer,772+112*ease(t,2.73,4.6),739-85*ease(t,2.73,4.6),.031);
      cheer.rotation.z=.018*Math.sin(t*4);
      const question=act===2?ease(t,.25,1.5):0;
      curious.visible=question>.003;curious.material.opacity=question;
      place(curious,822+look*144,lerp(472,365,look)-10*Math.sin(t*3),.236);
      const lit=act===3?ease(t,2.15,4.20):0;
      pinkGlow.visible=lit>.01;pinkGlow.material.opacity=.67*lit;
      place(pinkGlow,1270,293,.145);
      spring.material.opacity=lit;spring.visible=lit>.003;
      place(spring,1281,279+9*Math.sin(t*3),.237);
      spring.scale.setScalar(.77+.23*lit);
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

