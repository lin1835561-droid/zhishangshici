/* 纸上山河 · 三年级上 · 采莲曲 */
(function(){
  const ASSETS={
  "base": "./poems/cailianqu/assets/base.webp",
  "mid": "./poems/cailianqu/assets/mid.webp",
  "boat": "./poems/cailianqu/assets/boat.webp",
  "oar": "./poems/cailianqu/assets/oar.webp",
  "leaf": "./poems/cailianqu/assets/leaf.webp",
  "leaf_alt": "./poems/cailianqu/assets/leaf_alt.webp",
  "stem": "./poems/cailianqu/assets/stem.webp",
  "petal": "./poems/cailianqu/assets/petal.webp",
  "heart": "./poems/cailianqu/assets/heart.webp"
};
  const VOICES={
  "采莲曲。王昌龄。": "./poems/cailianqu/voice/title.mp3",
  "荷叶罗裙一色裁": "./poems/cailianqu/voice/line1.mp3",
  "芙蓉向脸两边开": "./poems/cailianqu/voice/line2.mp3",
  "乱入池中看不见": "./poems/cailianqu/voice/line3.mp3",
  "闻歌始觉有人来": "./poems/cailianqu/voice/line4.mp3",
  "荷叶罗裙一色裁。采莲姑娘划船来了，绿裙子和荷叶一样绿。": "./poems/cailianqu/voice/act1.mp3",
  "芙蓉向脸两边开。两朵粉荷花开在她的脸旁，花和笑脸一样红。": "./poems/cailianqu/voice/act2.mp3",
  "乱入池中看不见。小船划进荷叶深处，姑娘藏得看不见啦。": "./poems/cailianqu/voice/act3.mp3",
  "闻歌始觉有人来。听到荷花丛里传出歌声，才知道有人来了。": "./poems/cailianqu/voice/act4.mp3",
  "看小船上的姑娘。她划着桨，绿裙子像旁边那几片荷叶。": "./poems/cailianqu/voice/tour1.mp3",
  "粉红荷花从左右两边张开，照着姑娘红扑扑的笑脸。": "./poems/cailianqu/voice/tour2.mp3",
  "小船划进高高的荷叶里，先看不见裙子，接着连头都藏起来了。": "./poems/cailianqu/voice/tour3.mp3",
  "荷叶轻轻动了。歌声从荷花丛里飘出来，原来姑娘在那里呀。": "./poems/cailianqu/voice/tour4.mp3"
};
  const INFO={
  "id": "cailianqu",
  "grade": "三年级上",
  "gradeNum": 3,
  "title": "采莲曲",
  "author": "王昌龄",
  "seal": "王",
  "lines": [
    "荷叶罗裙一色裁",
    "芙蓉向脸两边开",
    "乱入池中看不见",
    "闻歌始觉有人来"
  ]
};
  const SAYS=[
  "荷叶罗裙一色裁。采莲姑娘划船来了，绿裙子和荷叶一样绿。",
  "芙蓉向脸两边开。两朵粉荷花开在她的脸旁，花和笑脸一样红。",
  "乱入池中看不见。小船划进荷叶深处，姑娘藏得看不见啦。",
  "闻歌始觉有人来。听到荷花丛里传出歌声，才知道有人来了。"
];
  const STOPS=[
  [
    "row",
    "裙子和荷叶一样绿",
    "看小船上的姑娘。她划着桨，绿裙子像旁边那几片荷叶。"
  ],
  [
    "flowers",
    "笑脸两旁开了荷花",
    "粉红荷花从左右两边张开，照着姑娘红扑扑的笑脸。"
  ],
  [
    "hide",
    "船钻进荷叶里",
    "小船划进高高的荷叶里，先看不见裙子，接着连头都藏起来了。"
  ],
  [
    "song",
    "歌声从荷花里飘出来",
    "荷叶轻轻动了。歌声从荷花丛里飘出来，原来姑娘在那里呀。"
  ]
];
  const MID='mid',GROUND=['#87a879', '#6eaa90', '#6e9c92'];
  const POINTS=[[-0.25, 0.75, 0.24], [0.23, 0.95, 0.3], [0.45, 0.77, 0.3], [0.51, 1.15, 0.32]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.82,-.08],dist:[5.65,4.77],noFit:true},
    {pitch:0.121,yaw:0,target:[0.3,0.79,-.08],dist:[5.19,4.32],noFit:true},
    {pitch:0.112,yaw:0,target:[0.47,0.76,-.08],dist:[4.82,3.94],noFit:true},
    {pitch:0.103,yaw:0,target:[0.57,0.73,-.08],dist:[4.48,3.66],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,lerp}){
    const boat=new T.Group();
    boat.name='lotus-picker-boat';stage.add(boat);
    const body=paper('boat',.92,.80,1000);
    body.geometry.translate(0,.365,0);boat.add(body);
    const oarJoint=new T.Group();
    oarJoint.name='oar-joint';oarJoint.position.set(.226,.562,-.012);
    boat.add(oarJoint);
    const oar=paper('oar',.49,.745,670);
    oar.geometry.translate(.215,-.344,0);oarJoint.add(oar);
    const water=waves(stage,'rgba(213,246,195,.51)');
    const patches=[
      [-1.19,.47,.50],[-.81,.43,.39],[-.56,.38,.43],[-.21,.37,.30],[.14,.41,.58],
      [.49,.45,.69],[.87,.46,.60],[1.16,.41,.65],[1.28,.60,.49],[-1.22,.67,.38],
      [.63,.30,.48],[.60,.22,.41],[.72,.25,.33],[.64,.67,.43],[.90,.62,.51],[-.92,.65,.34]
    ];
    const lotuses=patches.map(([x,y,w],i)=>{
      const root=new T.Group();root.name='standing-lotus';root.position.set(x,y,.235+(i%4)*.023);stage.add(root);
      const h=.14+w*.44,stem=paper('stem',w*.06,h,84);
      stem.position.set(0,h*.50,.010);root.add(stem);
      const leafJoint=new T.Group();
      leafJoint.position.set(0,h-.012,-.006);root.add(leafJoint);
      const leaf=paper(i%3?'leaf':'leaf_alt',w,w*.62,560);
      leaf.position.y=w*.100;leafJoint.add(leaf);
      return {root,leafJoint,i};
    });
    const flowers=[
      [-.91,.44,.34],[-.44,.54,.34],[.26,.54,.43],[.82,.53,.43],[1.14,.59,.33]
    ].map(([x,y,w],i)=>{
      const f=new T.Group();f.name='petal-hinge';
      f.position.set(x,y,.295+(i%2)*.038);stage.add(f);
      const stem=paper('stem',.023,w*.91,92);
      stem.position.set(0,w*.43,0);f.add(stem);
      const heart=paper('heart',w*.43,w*.26,410);
      heart.position.set(0,w*.89,.023);f.add(heart);
      const blades=[-.97,.97,-.55,.55,0].map((angle,j)=>{
        const swing=new T.Group();
        swing.position.set(0,w*.79,-.012-j*.002);f.add(swing);
        const m=paper('petal',w*.27,w*.50,440);
        m.geometry.translate(0,w*.225,0);swing.add(m);
        return {swing,angle};
      });
      return {f,blades,i};
    });
    const faceFlowers=[-1,1].map(sign=>{
      const plant=new T.Group();plant.name='face-side-flower';stage.add(plant);
      const heart=paper('heart',.114,.068,350);
      heart.position.set(0,.014,.023);plant.add(heart);
      const wings=[-1,-.5,0,.5,1].map((angle,j)=>{
        const swing=new T.Group();swing.position.z=-.004-j*.002;plant.add(swing);
        const m=paper('petal',.065,.125,360);
        m.geometry.translate(0,.053,0);swing.add(m);
        return {swing,angle};
      });
      return {plant,wings,sign};
    });
    const song=painted(128,128,ctx=>{
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 94px "Segoe UI Symbol",serif';
      ctx.lineWidth=8;ctx.strokeStyle='#fff3ce';ctx.fillStyle='#b7652d';
      ctx.strokeText('♪',65,71);ctx.fillText('♪',65,71);
    });
    const notes=Array.from({length:7},()=>{
      const p=new T.Sprite(new T.SpriteMaterial({map:song,transparent:true,depthWrite:false}));
      stage.add(p);return p;
    });
    return (act,t)=>{
      const arrive=act===0?ease(t,.19,4.49):1;
      const hide=act===2?ease(t,.39,4.35):act===3?1:0;
      const reveal=act===3?ease(t,3.30,5.43):0;
      boat.position.set(act===0?lerp(-1.24,-.30,arrive):lerp(-.30,.58,hide)+reveal*.36,
        .38+.028*Math.sin(t*2.59)-.047*hide,.285-.26*hide+.211*reveal);
      boat.rotation.z=.029*Math.sin(t*2.37);
      boat.scale.setScalar(1-.29*hide+.12*reveal);
      oarJoint.rotation.z=.15+.43*Math.sin(t*3.35);
      water(t,act===0?.63:act===2?.42:.25,.04);
      for(const {leafJoint,i} of lotuses){
        leafJoint.rotation.z=.055*Math.sin(t*2.12+i*.78);
        leafJoint.rotation.y=.090*Math.sin(t*1.77+i*.91);
      }
      for(const {f,blades,i} of flowers){
        f.rotation.z=.031*Math.sin(t*2.05+i);
        for(const {swing,angle} of blades)swing.rotation.z=angle*(.93+.07*Math.sin(t+i));
      }
      for(const {plant,wings,sign} of faceFlowers){
        const bloom=act===1?ease(t,.56,2.93):0;
        plant.visible=act===1;
        plant.position.set(boat.position.x+.085+sign*(.286+.039*bloom),boat.position.y+.637,.39);
        plant.scale.setScalar(.63+.37*bloom);
        for(const {swing,angle} of wings)swing.rotation.z=angle*(.16+.89*bloom);
      }
      for(let i=0;i<notes.length;i++){
        const p=notes[i],age=t-.38-i*.35;
        const k=((age%2.07)+2.07)%2.07/2.07;
        p.visible=act===3&&age>0;
        p.material.opacity=ease(k,0,.12)*(1-ease(k,.58,1));
        p.position.set(.63+.31*k+.07*Math.sin(k*8+i),.86+.58*k,.35);
        p.scale.setScalar(.085+(i%3)*.019);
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

