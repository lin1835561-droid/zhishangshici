/* 纸上山河 · 六年级下 · 早春呈水部张十八员外 */
(function(){
  const ASSETS={
  "base": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/base.webp",
  "mid": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/mid.webp",
  "umbrella": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/umbrella.webp",
  "grass": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/grass.webp",
  "paving": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/paving.webp",
  "welcome": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/welcome.webp",
  "haze": "./poems/zaochunchengshuibuzhangshibayuanwai/assets/haze.webp"
};
  const VOICES={
  "早春呈水部张十八员外。韩愈。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/title.mp3",
  "天街小雨润如酥": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/line1.mp3",
  "草色遥看近却无": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/line2.mp3",
  "最是一年春好处": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/line3.mp3",
  "绝胜烟柳满皇都": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/line4.mp3",
  "天街小雨润如酥。京城大街上飘着小雨，石板像有一层润润的光。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/act1.mp3",
  "草色遥看近却无。远看草地，好像有一层浅绿。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/act2.mp3",
  "最是一年春好处。诗人喜欢的就是这刚刚出现的一点春意。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/act3.mp3",
  "绝胜烟柳满皇都。满城柳树长盛也美，诗人更喜欢早春的细雨和若有若无的新草色。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/act4.mp3",
  "京城大街上飘着小雨，石板像有一层润润的光。酥用来形容细雨的温润。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/tour1.mp3",
  "远看草地，好像有一层浅绿。走近才看清，是几茎刚长出来的嫩芽，稀稀落落。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/tour2.mp3",
  "诗人喜欢的就是这刚刚出现的一点春意。小雨、浅草，都带着万物将长的新鲜。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/tour3.mp3",
  "浅春胜过满城绿。满城柳树长盛也美，诗人更喜欢早春的细雨和若有若无的新草色。": "./poems/zaochunchengshuibuzhangshibayuanwai/voice/tour4.mp3"
};
  const INFO={
  "id": "zaochunchengshuibuzhangshibayuanwai",
  "title": "早春呈水部张十八员外",
  "author": "韩愈",
  "seal": "韩",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "天街小雨润如酥",
    "草色遥看近却无",
    "最是一年春好处",
    "绝胜烟柳满皇都"
  ]
};
  const CUES=[
  "天街小雨润如酥",
  "草色遥看近却无",
  "最是一年春好处",
  "绝胜烟柳满皇都"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "天街小雨润如酥。京城大街上飘着小雨，石板像有一层润润的光。",
  "草色遥看近却无。远看草地，好像有一层浅绿。",
  "最是一年春好处。诗人喜欢的就是这刚刚出现的一点春意。",
  "绝胜烟柳满皇都。满城柳树长盛也美，诗人更喜欢早春的细雨和若有若无的新草色。"
];
  const STOPS=[
  [
    "act1",
    "京城小雨润石路",
    "京城大街上飘着小雨，石板像有一层润润的光。酥用来形容细雨的温润。"
  ],
  [
    "act2",
    "远见淡绿，近看稀芽",
    "远看草地，好像有一层浅绿。走近才看清，是几茎刚长出来的嫩芽，稀稀落落。"
  ],
  [
    "act3",
    "最可爱的早春",
    "诗人喜欢的就是这刚刚出现的一点春意。小雨、浅草，都带着万物将长的新鲜。"
  ],
  [
    "act4",
    "浅春胜过满城绿",
    "浅春胜过满城绿。满城柳树长盛也美，诗人更喜欢早春的细雨和若有若无的新草色。"
  ]
];
  const GROUND=[
  "#7a8d7d",
  "#a0a493",
  "#5a6564"
];
  const PIECES={
  "umbrella": [
    113,
    16,
    448,
    494,
    280,
    480
  ],
  "grass": [
    0,
    0,
    650,
    357,
    325,
    346
  ],
  "paving": [
    11,
    632,
    505,
    928,
    258,
    919
  ],
  "welcome": [
    594,
    526,
    928,
    1008,
    761,
    994
  ],
  "haze": [
    1045,
    537,
    1503,
    976,
    1274,
    761
  ]
};
  const POINTS=[
  [
    -0.207,
    0.54,
    0.32
  ],
  [
    0.131,
    0.663,
    0.32
  ],
  [
    -0.062,
    0.757,
    0.32
  ],
  [
    0.285,
    1.03,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.220,yaw:-0.035,target:[0.350,0.800,-.08],dist:[7.45,6.56],noFit:true},
    {pitch:0.290,yaw:-0.060,target:[0.300,0.570,-.08],dist:[6.64,5.64],noFit:true},
    {pitch:0.130,yaw:0.018,target:[0.370,0.800,-.08],dist:[6.10,5.32],noFit:true},
    {pitch:0.100,yaw:0.044,target:[0.530,0.930,-.08],dist:[5.75,5.01],noFit:true},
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
    function rainLines(count=162){
      const g=new T.BufferGeometry();
      const posBuffer=new T.Float32BufferAttribute(new Float32Array(count*6),3);
      g.setAttribute('position',posBuffer);
      const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcde9ec,transparent:true,depthWrite:false}));
      m.renderOrder=4;m.frustumCulled=false;stage.add(m);
      return (t,strength)=>{
        m.visible=strength>.002;
        if(!m.visible)return;
        m.material.opacity=strength;
        for(let i=0;i<count;i++){
          const phase=(i*.618033+t*.048)%1;
          const x=-1.52+phase*3.06;
          const v=((i*.382-t*(.40+(i%9)*.016))%1+1)%1;
          const y=.16+v*1.87;
          const len=.031+(i%7)*.014;
          posBuffer.setXYZ(i*2,x,y,.230);posBuffer.setXYZ(i*2+1,x-.30*len,y-len,.231);
        }
        posBuffer.needsUpdate=true;
      };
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function trail(path,color,width=.04){
      const material=new T.MeshBasicMaterial({map:painted(128,30,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,30);
        g.addColorStop(0,'transparent');g.addColorStop(.50,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,128,30);
      }),transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false});
      const n=36,g=new T.BufferGeometry(),positions=new T.Float32BufferAttribute(new Float32Array((n+1)*6),3);
      const idx=[],uv=[];
      for(let i=0;i<=n;i++){
        uv.push(i/n,0,i/n,1);
        if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      g.setAttribute('position',positions);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      const mesh=new T.Mesh(g,material);mesh.frustumCulled=false;stage.add(mesh);
      return (t,amount=.8)=>{
        mesh.visible=amount>.001;if(!mesh.visible)return;
        material.opacity=amount*(.82+.14*Math.sin(t*2.2));
        for(let i=0;i<=n;i++){
          const u=i/n,nx=u*(path.length-1),j=Math.min(path.length-2,Math.floor(nx)),v=nx-j;
          const a=path[j],b=path[j+1];
          const [x,y]=pos(lerp(a[0],b[0],v),lerp(a[1],b[1],v));
          const thick=width*Math.sin(Math.PI*u)*(.78+.23*Math.sin(u*21-t*5));
          positions.setXYZ(i*2,x,y-thick,.154);
          positions.setXYZ(i*2+1,x,y+thick,.155);
        }
        positions.needsUpdate=true;
      };
    }
    function fleet(key,n,w,z=.22){
      return Array.from({length:n},(_,i)=>model(key,w*(1+i%3*.11),768,680,z+i*.0007));
    }
    function quiet(m,opacity){
      m.node.traverse(o=>{
        if(o.material){
          o.material.transparent=true;
          o.material.alphaTest=.035;
          o.material.depthWrite=false;
          o.material.opacity=opacity;
        }
      });
    }
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    function beam(path,c,w=.04){
      return trail(path,c,w);
    }
    const walking=model('umbrella',.54,678,870,.21),poet=model('welcome',.58,731,880,.221);
    const sprouts=fleet('grass',6,.115,.225);
    const mist=model('haze',1.78,979,540,.116);
    quiet(mist,.12);
    const rain=rainLines(30),farTint=bLight(870,710,'rgba(165,214,101,.57)',1.66,.43);
    const sunshine=bLight(644,645,'rgba(250,219,157,.78)',1.82,1.01);
    const road=beam([[419,879],[595,789],[747,744],[982,624],[1187,550]],'rgba(197,230,226,.71)',.032);
    return(a,t)=>{
      const u=ease(t,.28,5.79),near=ease(t,.62,3.48);
      propAt(walking,462+363*u,889-119*u-7*Math.abs(Math.sin(t*7)),a===0,.043*Math.sin(t*4.68),.97-.22*u);
      rain(t,a===0?.24:a===3?.07:0);road(t,a===0?.15+.20*u:.10);
      propAt(mist,887+118*u,481,a===0||a===3,-.012,.94+.08*u);
      mist.node.scale.y*=.61;
      farTint.material.opacity=a===1?.92*(1-near):0;
      sprouts.forEach((m,i)=>propAt(m,485+i*121,849+i%3*22,a===1&&near>.27||a>=2,.046*Math.sin(t*1.9+i),a===1?.46+.24*near:.70));
      propAt(poet,a===3?758:719,a===3?792:868,a>=2,-.045*u+.014*Math.sin(t*2.41),a===3?.81:1);
      sunshine.material.opacity=a===2?.64*u:a===3?.69+.14*u:0;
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

