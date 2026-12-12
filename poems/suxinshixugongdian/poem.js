/* 纸上山河 · 四年级下 · 宿新市徐公店 */
(function(){
  const ASSETS={
  "base": "./poems/suxinshixugongdian/assets/base.webp",
  "mid": "./poems/suxinshixugongdian/assets/mid.webp",
  "running": "./poems/suxinshixugongdian/assets/running.webp",
  "crouch": "./poems/suxinshixugongdian/assets/crouch.webp",
  "butterfly": "./poems/suxinshixugongdian/assets/butterfly.webp",
  "blossoms": "./poems/suxinshixugongdian/assets/blossoms.webp",

  "fence": "./poems/suxinshixugongdian/assets/fence.webp",
  "crouch_joint": "./poems/suxinshixugongdian/assets/crouch_joint.webp",
  "butterfly_joint": "./poems/suxinshixugongdian/assets/butterfly_joint.webp"
};
  const VOICES={
  "宿新市徐公店。杨万里。": "./poems/suxinshixugongdian/voice/title.mp3",
  "篱落疏疏一径深": "./poems/suxinshixugongdian/voice/line1.mp3",
  "树头新绿未成阴": "./poems/suxinshixugongdian/voice/line2.mp3",
  "儿童急走追黄蝶": "./poems/suxinshixugongdian/voice/line3.mp3",
  "飞入菜花无处寻": "./poems/suxinshixugongdian/voice/line4.mp3",
  "篱落疏疏一径深。稀稀的篱笆边，小路一直伸到远处。": "./poems/suxinshixugongdian/voice/act1.mp3",
  "树头新绿未成阴。树叶才长出来，太阳还能照在地上。": "./poems/suxinshixugongdian/voice/act2.mp3",
  "儿童急走追黄蝶。小朋友飞快地跑，伸手追前面的黄蝴蝶。": "./poems/suxinshixugongdian/voice/act3.mp3",
  "飞入菜花无处寻。黄蝴蝶钻进黄菜花，小朋友蹲下也找不到。": "./poems/suxinshixugongdian/voice/act4.mp3",
  "竹篱空隙里能看见田。顺着小路可以看到远处的小店。": "./poems/suxinshixugongdian/voice/tour1.mp3",
  "新叶只有几片，太阳从缝里漏下来，落在小路上。": "./poems/suxinshixugongdian/voice/tour2.mp3",
  "黄蝴蝶飞得忽高忽低，小朋友沿着小路伸手去追。": "./poems/suxinshixugongdian/voice/tour3.mp3",
  "他把菜花轻轻拨开。黄色花瓣里，到底哪一片才是蝴蝶呢？": "./poems/suxinshixugongdian/voice/tour4.mp3"
};
  const INFO={
  "id": "suxinshixugongdian",
  "title": "宿新市徐公店",
  "author": "杨万里",
  "seal": "杨",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "篱落疏疏一径深",
    "树头新绿未成阴",
    "儿童急走追黄蝶",
    "飞入菜花无处寻"
  ]
};
  const CUES=[
  "篱落疏疏一径深",
  "树头新绿未成阴",
  "儿童急走追黄蝶",
  "飞入菜花无处寻"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "篱落疏疏一径深。稀稀的篱笆边，小路一直伸到远处。",
  "树头新绿未成阴。树叶才长出来，太阳还能照在地上。",
  "儿童急走追黄蝶。小朋友飞快地跑，伸手追前面的黄蝴蝶。",
  "飞入菜花无处寻。黄蝴蝶钻进黄菜花，小朋友蹲下也找不到。"
];
  const STOPS=[
  [
    "act0",
    "小路通到哪里",
    "竹篱空隙里能看见田。顺着小路可以看到远处的小店。"
  ],
  [
    "act1",
    "为什么还有太阳光",
    "新叶只有几片，太阳从缝里漏下来，落在小路上。"
  ],
  [
    "act2",
    "跑起来追蝴蝶",
    "黄蝴蝶飞得忽高忽低，小朋友沿着小路伸手去追。"
  ],
  [
    "act3",
    "蝴蝶躲进同色花里",
    "他把菜花轻轻拨开。黄色花瓣里，到底哪一片才是蝴蝶呢？"
  ]
];
  const GROUND=[
  "#aaad69",
  "#858c5c",
  "#677750"
];
  const PIECES={
  "running": [
    31,
    35,
    490,
    474,
    260,
    456
  ],
  "crouch": [
    571,
    82,
    972,
    451,
    771,
    436
  ],
  "crouch_joint": [
    758,
    210,
    972,
    355,
    809,
    271
  ],
  "butterfly": [
    1075,
    136,
    1496,
    398,
    1285,
    272
  ],
  "butterfly_joint": [
    1271,
    136,
    1496,
    381,
    1290,
    266
  ],
  "blossoms": [
    40,
    561,
    471,
    965,
    255,
    948
  ],
  "fence": [
    1069,
    555,
    1481,
    965,
    1275,
    948
  ]
};
  const POINTS=[
  [
    -0.104,
    0.552,
    0.34
  ],
  [
    -0.472,
    0.743,
    0.34
  ],
  [
    0.341,
    0.566,
    0.34
  ],
  [
    0.632,
    0.626,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.224,0.764,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.233,0.840,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.482,0.771,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.640,0.794,-.08],dist:[5.08,4.20],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:CUES[i],line:LINE_INDEX[i],
    dur:6.55,say:SAYS[i],pose}));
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
      const t=STILL?3.9:Math.max(0,(now-(seen??started))/1000);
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
function makeActors({T,stage,paper,painted,ease,lerp,E}){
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
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
    }
    function model(key,width,x,y,z=.12){
      const bounds=PIECES[key];
      const unit=width/(bounds[2]-bounds[0]);
      const anchor=bounds.slice(4);
      const node=group(x,y,z);
      const part=PIECES[key+'_joint'];
      const hinge=part?joint(node,key+'_joint',unit,...anchor,-.012):null;
      joint(node,key,unit,...anchor,.006);
      return {node,hinge};
    }
    function propAt(obj,x,y,on=true,angle=0,zoom=1){
      obj.node.visible=on;
      if(!on)return;
      place(obj.node,x,y);
      obj.node.rotation.z=angle;
      obj.node.scale.setScalar(zoom);
    }
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
    }
    const running=model('running',.52,500,870,.21);
    const crouch=model('crouch',.55,950,870,.21);
    const crouchSeam=E.limitPaperSleeve(crouch.hinge,-0.16,0.16);
    const flutter=model('butterfly',.155,808,615,.19);
    const flowers=Array.from({length:4},(_,i)=>model('blossoms',.49,1080+i*116,876+(i%2)*70,.245+i*.016));
    const dapple=Array.from({length:6},(_,i)=>softOval(.18+i*.018,.11,'rgba(255,240,171,.67)'));
    shadow(running.node,.32);shadow(crouch.node,.31);
    return (a,t)=>{
      dapple.forEach((p,i)=>{
        p.visible=a===1;
        p.material.opacity=.37+.20*Math.sin(t*2+i*.7);
        place(p,440+i*71,643+i*31,.079);
      });
      const r=ease(t,.24,5.3),f=ease(t,.08,1.44),find=ease(t,1.17,2.18);
      propAt(running,a===2?lerp(325,1035,r):1035,a===2?874-90*r-14*Math.abs(Math.sin(t*15)):784,
        a===2||a===3&&find<.5,a===2?-.105+.05*Math.sin(t*14):-.11*find,.82+.18*r);
      propAt(crouch,1080,821,a===3&&find>=.5,.060*Math.sin(t*6.8)*find);
      const reach=a===3?ease(t,1.35,2.06)*(1-ease(t,4.35,5.63)):0;
      crouch.hinge.visible=reach>.24;
      crouch.hinge.rotation.z=.065*Math.sin(t*7.2)*reach;
      crouchSeam();
      const bx=a===3?lerp(1084,1289,f):lerp(547,1124,r);
      propAt(flutter,bx,581+91*f*(a===3)+39*Math.sin(t*6),a===2||a===3&&f<.82,.21*Math.cos(t*6));
      flap(flutter,t*22);
      flowers.forEach((p,i)=>propAt(p,1081+i*131,858+(i%2)*62,a>=1,
        .043*Math.sin(t*2.14+i)+(a===3&&i<2?.16*Math.sin(t*6.8)*find:0)));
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

