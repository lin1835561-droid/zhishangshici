/* 纸上山河 · 六年级下 · 清平乐（春归何处） */
(function(){
  const ASSETS={
  "base": "./poems/qingpingyue_chunguihechu/assets/base.webp",
  "mid": "./poems/qingpingyue_chunguihechu/assets/mid.webp",
  "seek": "./poems/qingpingyue_chunguihechu/assets/seek.webp",
  "call": "./poems/qingpingyue_chunguihechu/assets/call.webp",
  "ask": "./poems/qingpingyue_chunguihechu/assets/ask.webp",
  "oriole": "./poems/qingpingyue_chunguihechu/assets/oriole.webp"
};
  const VOICES={
  "清平乐（春归何处）。黄庭坚。": "./poems/qingpingyue_chunguihechu/voice/title.mp3",
  "春归何处": "./poems/qingpingyue_chunguihechu/voice/line1.mp3",
  "寂寞无行路": "./poems/qingpingyue_chunguihechu/voice/line2.mp3",
  "若有人知春去处": "./poems/qingpingyue_chunguihechu/voice/line3.mp3",
  "唤取归来同住": "./poems/qingpingyue_chunguihechu/voice/line4.mp3",
  "春无踪迹谁知": "./poems/qingpingyue_chunguihechu/voice/line5.mp3",
  "除非问取黄鹂": "./poems/qingpingyue_chunguihechu/voice/line6.mp3",
  "百啭无人能解": "./poems/qingpingyue_chunguihechu/voice/line7.mp3",
  "因风飞过蔷薇": "./poems/qingpingyue_chunguihechu/voice/line8.mp3",
  "春归何处？寂寞无行路。春日花事将尽，词人在园里左右找，路上空空，没有春的去向。": "./poems/qingpingyue_chunguihechu/voice/act1.mp3",
  "若有人知春去处，唤取归来同住。他仿佛想托人把春叫回来，留在身边。": "./poems/qingpingyue_chunguihechu/voice/act2.mp3",
  "春无踪迹谁知？除非问取黄鹂。既然找不见，只得问枝上的黄鹂。": "./poems/qingpingyue_chunguihechu/voice/act3.mp3",
  "百啭无人能解，因风飞过蔷薇。黄鹂婉转地叫了好一阵，谁也听不懂。它顺着风飞过蔷薇花丛，词人还是没问到春天去了哪里。": "./poems/qingpingyue_chunguihechu/voice/act4.mp3",
  "园中找不到春。春日花事将尽，词人在园里左右找，路上空空，没有春的去向。": "./poems/qingpingyue_chunguihechu/voice/tour1.mp3",
  "他仿佛想托人把春叫回来，留在身边。空园里没有应答。": "./poems/qingpingyue_chunguihechu/voice/tour2.mp3",
  "既然找不见，只得问枝上的黄鹂。词人像和一只懂春的鸟说话。": "./poems/qingpingyue_chunguihechu/voice/tour3.mp3",
  "黄鹂唱得婉转，人却听不懂。风一来，它就顺风飞过蔷薇。鸟飞走了，春天的去向仍没有答案。": "./poems/qingpingyue_chunguihechu/voice/tour4.mp3"
};
  const INFO={
  "id": "qingpingyue_chunguihechu",
  "title": "清平乐（春归何处）",
  "author": "黄庭坚",
  "seal": "庭",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "春归何处",
    "寂寞无行路",
    "若有人知春去处",
    "唤取归来同住",
    "春无踪迹谁知",
    "除非问取黄鹂",
    "百啭无人能解",
    "因风飞过蔷薇"
  ]
};
  const CUES=[
  "春归何处？寂寞无行路",
  "若有人知春去处，唤取归来同住",
  "春无踪迹谁知？除非问取黄鹂",
  "百啭无人能解，因风飞过蔷薇"
];
  const LINE_INDEX=[
  0,
  2,
  4,
  6
];
  const SAYS=[
  "春归何处？寂寞无行路。春日花事将尽，词人在园里左右找，路上空空，没有春的去向。",
  "若有人知春去处，唤取归来同住。他仿佛想托人把春叫回来，留在身边。",
  "春无踪迹谁知？除非问取黄鹂。既然找不见，只得问枝上的黄鹂。",
  "百啭无人能解，因风飞过蔷薇。黄鹂婉转地叫了好一阵，谁也听不懂。它顺着风飞过蔷薇花丛，词人还是没问到春天去了哪里。"
];
  const STOPS=[
  [
    "act1",
    "园中找不到春",
    "园中找不到春。春日花事将尽，词人在园里左右找，路上空空，没有春的去向。"
  ],
  [
    "act2",
    "唤春回来同住",
    "他仿佛想托人把春叫回来，留在身边。空园里没有应答。"
  ],
  [
    "act3",
    "抬头问枝上黄鹂",
    "既然找不见，只得问枝上的黄鹂。词人像和一只懂春的鸟说话。"
  ],
  [
    "act4",
    "黄鹂随风飞过蔷薇",
    "黄鹂唱得婉转，人却听不懂。风一来，它就顺风飞过蔷薇。鸟飞走了，春天的去向仍没有答案。"
  ]
];
  const GROUND=[
  "#77816b",
  "#a6a183",
  "#4f5548"
];
  const PIECES={
  "seek": [
    86,
    21,
    361,
    499,
    224,
    485
  ],
  "call": [
    625,
    21,
    882,
    497,
    754,
    483
  ],
  "ask": [
    1057,
    9,
    1481,
    501,
    1269,
    486
  ],
  "oriole": [0, 0, 103, 102, 51, 51]
};
  const POINTS=[
  [
    -0.199,
    0.705,
    0.32
  ],
  [
    -0.086,
    0.707,
    0.32
  ],
  [
    0.102,
    0.966,
    0.32
  ],
  [
    0.299,
    0.908,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.220,yaw:-0.045,target:[0.280,0.700,-.08],dist:[7.34,6.42],noFit:true},
    {pitch:0.140,yaw:-0.030,target:[0.330,0.760,-.08],dist:[6.96,6.05],noFit:true},
    {pitch:0.090,yaw:0.065,target:[0.560,0.990,-.08],dist:[6.25,5.41],noFit:true},
    {pitch:0.125,yaw:0.110,target:[0.770,0.970,-.08],dist:[5.79,4.99],noFit:true},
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
      const pose=SCENES[i].pose;
      fitCamera(pose);
      if(pose.yaw){
        const shift=pose.yaw*pose.dist[1];
        const target=baseTarget.clone();
        const position=camera.position.clone();
        position.x+=shift;
        applyPose(position,target);
      }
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
  function makeActors({T,stage,paper,painted,ease,lerp}){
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function fingeredWing(key,wingKey,width,x,y,z){
      const body=model(key,width,x,y,z);
      const [l,t,r,b,px,py]=PIECES[wingKey];
      const length=width*.64;
      const vane=paper(wingKey,length,length*(b-t)/(r-l),512,true);
      const neck=new T.Group();
      neck.position.set(-width*.04,width*.11,-.025);
      vane.position.x=-length*.18;
      neck.add(vane);
      body.node.add(neck);
      body.hinge=neck;
      return body;
    }
    function notes(count,color='#f3d9a2'){
      return Array.from({length:count},(_,i)=>icon(.077+.009*(i%3),.098,'♪',color));
    }
    function driftNotes(markers,t,active,x0,y0,x1,y1,reverse=false){
      markers.forEach((m,i)=>{
        const u=((t*.31+i*.21)%1+1)%1;
        m.visible=active;
        if(!active)return;
        m.material.opacity=.93*Math.sin(Math.PI*u);
        place(m,lerp(x0,x1,u),lerp(y0,y1,u)+18*Math.sin(u*3.8+i),.25+i*.008);
        m.scale.setScalar(reverse?.64+.43*u:1.17-.64*u);
        m.rotation.z=.20*Math.sin(u*5+i);
      });
    }
    function hideAfter(u){return u<.998;}
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    const look=model('seek',.57,719,866,.225),voice=model('call',.60,734,866,.225);
    const question=model('ask',.60,759,873,.225),bird=model('oriole',.15,940,533,.046);
    const notesOut=notes(6,'#f1e9a7'),glow=bLight(926,577,'rgba(247,214,145,.38)',1.05,.82);
    return(a,t)=>{
      const u=ease(t,.32,5.39),fly=ease(t,2.17,5.63);
      propAt(look,a===3?687:620+128*u,873,a===0||a===3,.06*Math.sin(t*2.58)*(1-.68*u));
      propAt(voice,740,864,a===1,-.07*Math.sin(t*4.2)*(.71-.40*u));
      propAt(question,756,869,a===2,-.126*u+.019*Math.sin(t*2.63));
      propAt(bird,a===3?924+493*fly:946,a===3?536-221*fly-50*Math.sin(Math.PI*fly):529,a>=2&&hideAfter(fly),.16*fly);
      if(a===3)bird.node.scale.x*=-1;
      driftNotes(notesOut,t,a===3&&fly<.77,940+171*fly,498-73*fly,1151+100*fly,385-73*fly);
      glow.material.opacity=a===1?.29*u:.20;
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

