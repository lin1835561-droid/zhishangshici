/* 纸上山河 · 五年级上 · 渔歌子 */
(function(){
  const ASSETS={
  "base": "./poems/yugezi/assets/base.webp",
  "mid": "./poems/yugezi/assets/mid.webp",
  "egret": "./poems/yugezi/assets/egret.webp",
  "perch": "./poems/yugezi/assets/perch.webp",
  "fisherman": "./poems/yugezi/assets/fisherman.webp",
  "splash": "./poems/yugezi/assets/splash.webp"
};
  const VOICES={
  "渔歌子。张志和。": "./poems/yugezi/voice/title.mp3",
  "西塞山前白鹭飞": "./poems/yugezi/voice/line1.mp3",
  "桃花流水鳜鱼肥": "./poems/yugezi/voice/line2.mp3",
  "青箬笠": "./poems/yugezi/voice/line3.mp3",
  "绿蓑衣": "./poems/yugezi/voice/line4.mp3",
  "斜风细雨不须归": "./poems/yugezi/voice/line5.mp3",
  "西塞山前白鹭飞。西塞山前，几只白鹭飞过江水。": "./poems/yugezi/voice/act1.mp3",
  "桃花流水鳜鱼肥。溪边桃花开着，春水里鱼长得肥，一条鳜鱼跳出了水面。": "./poems/yugezi/voice/act2.mp3",
  "青箬笠，绿蓑衣。渔人戴着青斗笠，披着绿色的蓑衣，手里拿着钓竿。": "./poems/yugezi/voice/act3.mp3",
  "斜风细雨不须归。细雨随风斜落，渔人钓得自在，还不想回去。": "./poems/yugezi/voice/act4.mp3",
  "西塞在这里是山名。白鹭从春水上掠过，留给后面的渔景一片开阔。": "./poems/yugezi/voice/tour1.mp3",
  "鳜鱼就是桂鱼。看鱼跳起来，再落回流动的春水里。": "./poems/yugezi/voice/tour2.mp3",
  "箬笠是用竹叶之类材料做的斗笠，蓑衣是草做的雨衣。渔人就这样坐在小船上。": "./poems/yugezi/voice/tour3.mp3",
  "风斜雨细。船没有急着靠岸。渔人在这样的春景里心情闲适，所以说不须归。": "./poems/yugezi/voice/tour4.mp3"
};
  const INFO={
  "id": "yugezi",
  "title": "渔歌子",
  "author": "张志和",
  "seal": "张",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "西塞山前白鹭飞",
    "桃花流水鳜鱼肥",
    "青箬笠",
    "绿蓑衣",
    "斜风细雨不须归"
  ]
};
  const CUES=[
  "西塞山前白鹭飞",
  "桃花流水鳜鱼肥",
  "青箬笠，绿蓑衣",
  "斜风细雨不须归"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  4
];
  const SAYS=[
  "西塞山前白鹭飞。西塞山前，几只白鹭飞过江水。",
  "桃花流水鳜鱼肥。溪边桃花开着，春水里鱼长得肥，一条鳜鱼跳出了水面。",
  "青箬笠，绿蓑衣。渔人戴着青斗笠，披着绿色的蓑衣，手里拿着钓竿。",
  "斜风细雨不须归。细雨随风斜落，渔人钓得自在，还不想回去。"
];
  const STOPS=[
  [
    "act1",
    "白鹭掠过山前",
    "西塞在这里是山名。白鹭从春水上掠过，留给后面的渔景一片开阔。"
  ],
  [
    "act2",
    "鳜鱼跃出又落回水里",
    "鳜鱼就是桂鱼。看鱼跳起来，再落回流动的春水里。"
  ],
  [
    "act3",
    "斗笠、蓑衣和手里的竿",
    "箬笠是用竹叶之类材料做的斗笠，蓑衣是草做的雨衣。渔人就这样坐在小船上。"
  ],
  [
    "act4",
    "雨丝斜下，渔人继续钓",
    "风斜雨细。船没有急着靠岸。渔人在这样的春景里心情闲适，所以说不须归。"
  ]
];
  const GROUND=[
  "#85a28a",
  "#678e80",
  "#527768"
];
  const PIECES={
  "egret": [
    28,
    39,
    512,
    455,
    270,
    443
  ],
  "perch": [
    1050,
    62,
    1494,
    424,
    1272,
    247
  ],
  "fisherman": [
    0,
    0,
    436,
    244,
    209,
    240
  ],
  "splash": [
    1024,
    614,
    1526,
    906,
    1275,
    763
  ]
};
  const POINTS=[
  [
    0.207,
    1.13,
    0.32
  ],
  [
    0.381,
    0.53,
    0.32
  ],
  [
    0.108,
    0.524,
    0.32
  ],
  [
    0.54,
    0.624,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.090,yaw:0.040,target:[0.490,0.935,-.08],dist:[7.31,6.37],noFit:true},
    {pitch:0.127,yaw:0.040,target:[0.590,0.685,-.08],dist:[6.35,5.41],noFit:true},
    {pitch:0.147,yaw:0.000,target:[0.180,0.660,-.08],dist:[5.53,4.59],noFit:true},
    {pitch:0.133,yaw:0.020,target:[0.280,0.670,-.08],dist:[4.74,3.80],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,lerp}){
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
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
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
    const birds=Array.from({length:3},(_,i)=>model('egret',.30-i*.032,456,471,.154+i*.018));
    const perch=model('perch',.35,1035,809,.211);
    const fisherman=model('fisherman',1.11,791,855,.183);
    const splash=model('splash',.45,1121,822,.20);
    const rain=rainLines(77);
    const wake=waves(stage,'rgba(198,240,212,.51)');
    return (a,t)=>{
      birds.forEach((m,i)=>{
        const u=ease(t,.15,5.36);
        const x=lerp(452,1769,u)-151*i;
        propAt(m,x,523-67*i-116*u+12*Math.sin(t*3.6+i),a===0&&x<1540,.085*Math.sin(t*4.3+i));
        if(m.node.visible) m.node.scale.y*=.86+.14*Math.cos(t*9+i);
      });
      const u=ease(t,.52,3.58),arc=Math.sin(Math.PI*u);
      propAt(perch,874+257*u,815-227*arc,a===1&&u>.02&&u<.99,.32-.85*u);
      propAt(splash,1125,806,a===1&&u>.76,.02,.59+.39*ease(t,2.85,4.29));
      propAt(fisherman,821+25*ease(t,.21,5.86),864+7*Math.sin(t*2.5),a>=2,.025*Math.sin(t*2.5));
      rain(t,a===3?.41*ease(t,.28,1.43):0);wake(t,a===2?.20:.29,.38);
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

