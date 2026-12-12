/* 纸上山河 · 五年级下 · 凉州词 */
(function(){
  const ASSETS={
  "base": "./poems/liangzhouci_wzh/assets/base.webp",
  "mid": "./poems/liangzhouci_wzh/assets/mid.webp",
  "fort": "./poems/liangzhouci_wzh/assets/fort.webp",
  "flutist": "./poems/liangzhouci_wzh/assets/flutist.webp",
  "cloud": "./poems/liangzhouci_wzh/assets/cloud.webp",
  "crag": "./poems/liangzhouci_wzh/assets/crag.webp",
  "dune": "./poems/liangzhouci_wzh/assets/dune.webp"
};
  const VOICES={
  "凉州词。王之涣。": "./poems/liangzhouci_wzh/voice/title.mp3",
  "黄河远上白云间": "./poems/liangzhouci_wzh/voice/line1.mp3",
  "一片孤城万仞山": "./poems/liangzhouci_wzh/voice/line2.mp3",
  "羌笛何须怨杨柳": "./poems/liangzhouci_wzh/voice/line3.mp3",
  "春风不度玉门关": "./poems/liangzhouci_wzh/voice/line4.mp3",
  "黄河远上白云间。向远处望，黄河像一条长带，仿佛伸进了白云。": "./poems/liangzhouci_wzh/voice/act1.mp3",
  "一片孤城万仞山。一座小小的孤城守在高山之间，山越高，城越显得孤单。": "./poems/liangzhouci_wzh/voice/act2.mp3",
  "羌笛何须怨杨柳。戍边人吹起羌笛，折杨柳的曲子里藏着思乡的心情。": "./poems/liangzhouci_wzh/voice/act3.mp3",
  "春风不度玉门关。诗人写春风到不了玉门关，也让人感到边地春意难至。": "./poems/liangzhouci_wzh/voice/act4.mp3",
  "沿着河道看向天边。这是王之涣写边塞的凉州词。": "./poems/liangzhouci_wzh/voice/tour1.mp3",
  "看城和山的大小差别，山间只有这一座城。": "./poems/liangzhouci_wzh/voice/tour2.mp3",
  "从吹笛人的手看向低垂的柳条。杨柳也是曲名，让戍边人想起家乡。": "./poems/liangzhouci_wzh/voice/tour3.mp3",
  "看风到关口前停下，关内有嫩柳，关外仍是枯枝。这是诗中的边塞感受。": "./poems/liangzhouci_wzh/voice/tour4.mp3"
};
  const INFO={
  "id": "liangzhouci_wzh",
  "title": "凉州词",
  "author": "王之涣",
  "seal": "涣",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "黄河远上白云间",
    "一片孤城万仞山",
    "羌笛何须怨杨柳",
    "春风不度玉门关"
  ]
};
  const CUES=[
  "黄河远上白云间",
  "一片孤城万仞山",
  "羌笛何须怨杨柳",
  "春风不度玉门关"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "黄河远上白云间。向远处望，黄河像一条长带，仿佛伸进了白云。",
  "一片孤城万仞山。一座小小的孤城守在高山之间，山越高，城越显得孤单。",
  "羌笛何须怨杨柳。戍边人吹起羌笛，折杨柳的曲子里藏着思乡的心情。",
  "春风不度玉门关。诗人写春风到不了玉门关，也让人感到边地春意难至。"
];
  const STOPS=[
  [
    "act1",
    "黄河接白云",
    "沿着河道看向天边。这是王之涣写边塞的凉州词。"
  ],
  [
    "act2",
    "高山夹孤城",
    "看城和山的大小差别，山间只有这一座城。"
  ],
  [
    "act3",
    "羌笛寄乡愁",
    "从吹笛人的手看向低垂的柳条。杨柳也是曲名，让戍边人想起家乡。"
  ],
  [
    "act4",
    "春风止于关前",
    "看风到关口前停下，关内有嫩柳，关外仍是枯枝。这是诗中的边塞感受。"
  ]
];
  const GROUND=[
  "#8b8265",
  "#b5a487",
  "#585747"
];
  const PIECES={
  "fort": [
    16,
    84,
    505,
    455,
    260,
    444
  ],
  "flutist": [
    617,
    20,
    898,
    495,
    758,
    481
  ],
  "cloud": [
    16,
    670,
    500,
    831,
    258,
    752
  ],
  "crag": [
    533,
    548,
    1004,
    975,
    768,
    962
  ],
  "dune": [
    1053,
    680,
    1526,
    852,
    1290,
    847
  ]
};
  const POINTS=[
  [
    0.098,
    0.928,
    0.32
  ],
  [
    -0.042,
    0.918,
    0.32
  ],
  [
    -0.131,
    0.908,
    0.32
  ],
  [
    0.102,
    0.859,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.132,yaw:0.018,target:[0.434,0.851,-.08],dist:[7.09,6.15],noFit:true},
    {pitch:0.112,yaw:0.052,target:[0.357,0.847,-.08],dist:[6.68,5.74],noFit:true},
    {pitch:0.089,yaw:0.030,target:[0.307,0.843,-.08],dist:[6.36,5.42],noFit:true},
    {pitch:0.138,yaw:0.069,target:[0.436,0.822,-.08],dist:[5.97,5.03],noFit:true},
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
    function decoration(w,h,draw,parent=stage,order=1){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:painted(192,192,draw),transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
      m.renderOrder=order;
      parent.add(m);
      return m;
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
    const fort=model('fort',.77,828,635,.188);
    const person=model('flutist',.73,685,813,.24);
    const cloud=model('cloud',1.43,965,319,.175);
    const wind=Array.from({length:3},(_,i)=>trail([[417,656-40*i],[595,627-33*i],[755,593-40*i],[813,671-i*44],[654,686-i*46]],'rgba(222,230,220,.84)',.029));
    const melody=notes(6,'#eadfb6');
    return (a,t)=>{
      const u=ease(t,.33,4.77);
      propAt(fort,841,a===3?715:638,a===1||a===3,0,a===1?.77:1.5);
      propAt(cloud,937+116*u,335,a===0,-.02);
      propAt(person,721,832,a===2,.048*Math.sin(t*2.25));
      driftNotes(melody,t,a===2,792,555,1095,406);
      wind.forEach((f,i)=>f(t,a===3?.88*ease(t,.27+i*.37,1.12+i*.46)*(1-.75*ease(t,4.14,5.62)):0));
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

