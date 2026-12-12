/* 纸上山河 · 四年级上 · 嫦娥 */
(function(){
  const ASSETS={
  "base": "./poems/chang_e/assets/base.webp",
  "mid": "./poems/chang_e/assets/mid.webp",
  "holding": "./poems/chang_e/assets/holding.webp",
  "potion": "./poems/chang_e/assets/potion.webp",
  "heart": "./poems/chang_e/assets/heart.webp",

};
  const VOICES={
  "嫦娥。李商隐。": "./poems/chang_e/voice/title.mp3",
  "云母屏风烛影深": "./poems/chang_e/voice/line1.mp3",
  "长河渐落晓星沉": "./poems/chang_e/voice/line2.mp3",
  "嫦娥应悔偷灵药": "./poems/chang_e/voice/line3.mp3",
  "碧海青天夜夜心": "./poems/chang_e/voice/line4.mp3",
  "云母屏风烛影深。蜡烛轻轻晃，屏风上的影子拉长了。": "./poems/chang_e/voice/act1.mp3",
  "长河渐落晓星沉。天快亮了，天河和星星慢慢沉下去。": "./poems/chang_e/voice/act2.mp3",
  "嫦娥应悔偷灵药。嫦娥捧起空药瓶，越看越后悔。": "./poems/chang_e/voice/act3.mp3",
  "碧海青天夜夜心。嫦娥在月宫，望着像碧海一般辽阔冰冷的夜空，夜夜思念人间。": "./poems/chang_e/voice/act4.mp3",
  "烛火晃的时候，嫦娥的影子在屏风上跟着拉长。": "./poems/chang_e/voice/tour1.mp3",
  "窗外天河慢慢落下，星星也一颗颗沉下去。": "./poems/chang_e/voice/tour2.mp3",
  "嫦娥把空药瓶举起来看看，又放低了。她想起了从前。": "./poems/chang_e/voice/tour3.mp3",
  "嫦娥住在月宫。望着碧海一样辽阔冰冷的夜空，她一夜又一夜地思念人间。": "./poems/chang_e/voice/tour4.mp3"
};
  const INFO={
  "id": "chang_e",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "嫦娥",
  "author": "李商隐",
  "seal": "李",
  "lines": [
    "云母屏风烛影深",
    "长河渐落晓星沉",
    "嫦娥应悔偷灵药",
    "碧海青天夜夜心"
  ]
};
  const SAYS=[
  "云母屏风烛影深。蜡烛轻轻晃，屏风上的影子拉长了。",
  "长河渐落晓星沉。天快亮了，天河和星星慢慢沉下去。",
  "嫦娥应悔偷灵药。嫦娥捧起空药瓶，越看越后悔。",
  "碧海青天夜夜心。嫦娥在月宫，望着像碧海一般辽阔冰冷的夜空，夜夜思念人间。"
];
  const STOPS=[
  [
    "candle",
    "屏风上的影子",
    "烛火晃的时候，嫦娥的影子在屏风上跟着拉长。"
  ],
  [
    "stars",
    "天快亮了",
    "窗外天河慢慢落下，星星也一颗颗沉下去。"
  ],
  [
    "potion",
    "空药瓶还在手里",
    "嫦娥把空药瓶举起来看看，又放低了。她想起了从前。"
  ],
  [
    "night",
    "在月宫，夜夜想念人间",
    "嫦娥住在月宫。望着碧海一样辽阔冰冷的夜空，她一夜又一夜地思念人间。"
  ]
];
  const PIECES={
    holding:[202, 9, 555, 495, 378, 493],
    potion:[955, 12, 1260, 497, 1107, 495],
    heart:[198, 515, 507, 1009, 352, 1007],
  };
  const MID='mid',GROUND=["#637689", "#4e627f", "#394a64"];
  const POINTS=[[-0.59, 0.65, 0.35], [0.72, 1.12, 0.32], [-0.08, 0.84, 0.36], [0.72, 0.85, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.02,0.79,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.28,0.81,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.46,0.78,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.58,0.8,-.08],dist:[4.71,3.84],noFit:true},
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
    const flame=softOval(.44,.57,'rgba(255,172,68,.74)',stage,3);
    const person=group(657,920,.197);
    const first=joint(person,'holding',.00097,...PIECES.holding.slice(4),.003);
    const bottle=joint(person,'potion',.00097,...PIECES.potion.slice(4),.007);
    const heart=joint(person,'heart',.00097,...PIECES.heart.slice(4),.010);
    shadow(person,.29);
    const [l,t,r,b]=PIECES.holding;
    const silhouette=paper('holding',(r-l)*.00092,(b-t)*.00102,725,true);
    silhouette.material.color.set(0x262432);
    silhouette.renderOrder=1;stage.add(silhouette);
    const starTrail=decoration(1.22,.35,ctx=>{
      const g=ctx.createLinearGradient(5,0,186,0);
      g.addColorStop(0,'rgba(165,195,227,0)');g.addColorStop(.45,'rgba(189,219,249,.50)');g.addColorStop(1,'rgba(153,196,229,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,113);
      ctx.bezierCurveTo(53,91,107,43,192,51);ctx.bezierCurveTo(138,83,71,118,0,145);
      ctx.closePath();ctx.fill();
    });
    const stars=Array.from({length:11},(_,i)=>softOval(.023+i%3*.013,.024+i%3*.013,'rgba(228,240,252,.93)'));
    return (act,t)=>{
      const night=act===1?ease(t,.17,4.43):0;
      const regret=act===2?ease(t,.45,2.18)-.68*ease(t,2.72,4.99):0;
      place(flame,329,721+4*Math.sin(t*6.2),.167);
      flame.material.opacity=(1-.48*night)*(act===0?.88:.53)+.08*Math.sin(t*7);
      silhouette.visible=act===0;
      place(silhouette,392+11*Math.sin(t*3),562,.105);
      silhouette.scale.set(.91+.12*Math.sin(t*2.7),1.06+.18*Math.sin(t*2.7),1);
      silhouette.rotation.z=-.129+.047*Math.sin(t*3);silhouette.material.opacity=.37+.069*Math.sin(t*3.1);
      place(person,act===3?1052:act===2?695:650,act===3?870:919,.192);
      person.rotation.z=act===2?.05*regret:act===3?.018*Math.sin(t*1.7):-.035;
      first.visible=act<2;bottle.visible=act===2;heart.visible=act===3;
      bottle.position.y=.052*regret;
      heart.position.y=.008*Math.sin(t*1.75);
      place(starTrail,1200,248+night*201,.128);
      starTrail.visible=act===1;starTrail.material.opacity=.61*(1-.53*night);
      stars.forEach((m,i)=>{
        m.visible=act===1||act===3;
        place(m,866+(i*91)%526,134+(i*49)%320+night*155,.138);
        m.material.opacity=act===1?.81*(1-night)*(.56+.44*Math.sin(t*3+i)):.37+.16*Math.sin(t*1.5+i);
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

