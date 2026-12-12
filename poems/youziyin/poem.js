/* 纸上山河 · 五年级下 · 游子吟 */
(function(){
  const ASSETS={
  "base": "./poems/youziyin/assets/base.webp",
  "mid": "./poems/youziyin/assets/mid.webp",
  "mother": "./poems/youziyin/assets/mother.webp",
  "son": "./poems/youziyin/assets/son.webp",
  "sew": "./poems/youziyin/assets/sew.webp",
  "robe": "./poems/youziyin/assets/robe.webp",
  "grass": "./poems/youziyin/assets/grass.webp",
  "glow": "./poems/youziyin/assets/glow.webp",
  "doorroom": "./poems/youziyin/assets/doorroom.webp"
};
  const VOICES={
  "游子吟。孟郊。": "./poems/youziyin/voice/title.mp3",
  "慈母手中线": "./poems/youziyin/voice/line1.mp3",
  "游子身上衣": "./poems/youziyin/voice/line2.mp3",
  "临行密密缝": "./poems/youziyin/voice/line3.mp3",
  "意恐迟迟归": "./poems/youziyin/voice/line4.mp3",
  "谁言寸草心": "./poems/youziyin/voice/line5.mp3",
  "报得三春晖": "./poems/youziyin/voice/line6.mp3",
  "慈母手中线。母亲把线从针孔里引出来，轻轻拉直。": "./poems/youziyin/voice/act1.mp3",
  "游子身上衣。这件衣裳，是留给将出远门的儿子穿的。": "./poems/youziyin/voice/act2.mp3",
  "临行密密缝。儿子快出门了，母亲低头一针挨一针缝得很密。": "./poems/youziyin/voice/act3.mp3",
  "意恐迟迟归。她又多补几针，抬头望一眼门外，怕儿子很久才能回来。": "./poems/youziyin/voice/act4.mp3",
  "谁言寸草心。门前一丛小草，像儿女那一点想报答母亲的心意。": "./poems/youziyin/voice/act5.mp3",
  "报得三春晖。春日的阳光照着小草，也照着送儿子出门的母亲。母亲的恩情像春光一样深厚。": "./poems/youziyin/voice/act6.mp3",
  "看两只手之间那道细细的线，接下来要用它缝衣。": "./poems/youziyin/voice/tour1.mp3",
  "母亲比量衣料，儿子就在她身边。": "./poems/youziyin/voice/tour2.mp3",
  "每落一次针，就多一个针脚。她希望衣裳一路都耐穿。": "./poems/youziyin/voice/tour3.mp3",
  "看母亲加缝，再看看空空的路。她已在惦记什么时候能再见儿子。": "./poems/youziyin/voice/tour4.mp3",
  "小草小小的，承受的阳光却那么多。": "./poems/youziyin/voice/tour5.mp3",
  "母亲留在门里，儿子渐渐走远。小草报答不尽春光，儿女也难以报尽母亲的爱。": "./poems/youziyin/voice/tour6.mp3"
};
  const INFO={
  "id": "youziyin",
  "title": "游子吟",
  "author": "孟郊",
  "seal": "孟",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "慈母手中线",
    "游子身上衣",
    "临行密密缝",
    "意恐迟迟归",
    "谁言寸草心",
    "报得三春晖"
  ]
};
  const CUES=[
  "慈母手中线",
  "游子身上衣",
  "临行密密缝",
  "意恐迟迟归",
  "谁言寸草心",
  "报得三春晖"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3,
  4,
  5
];
  const SAYS=[
  "慈母手中线。母亲把线从针孔里引出来，轻轻拉直。",
  "游子身上衣。这件衣裳，是留给将出远门的儿子穿的。",
  "临行密密缝。儿子快出门了，母亲低头一针挨一针缝得很密。",
  "意恐迟迟归。她又多补几针，抬头望一眼门外，怕儿子很久才能回来。",
  "谁言寸草心。门前一丛小草，像儿女那一点想报答母亲的心意。",
  "报得三春晖。春日的阳光照着小草，也照着送儿子出门的母亲。母亲的恩情像春光一样深厚。"
];
  const STOPS=[
  [
    "act1",
    "母亲手里的线",
    "看两只手之间那道细细的线，接下来要用它缝衣。"
  ],
  [
    "act2",
    "给儿子做衣",
    "母亲比量衣料，儿子就在她身边。"
  ],
  [
    "act3",
    "密密的针脚",
    "每落一次针，就多一个针脚。她希望衣裳一路都耐穿。"
  ],
  [
    "act4",
    "怕他久不归",
    "看母亲加缝，再看看空空的路。她已在惦记什么时候能再见儿子。"
  ],
  [
    "act5",
    "一寸小草",
    "小草小小的，承受的阳光却那么多。"
  ],
  [
    "act6",
    "春光与目送",
    "母亲留在门里，儿子渐渐走远。小草报答不尽春光，儿女也难以报尽母亲的爱。"
  ]
];
  const GROUND=[
  "#766b4e",
  "#a58b62",
  "#4a4638"
];
  const PIECES={
  "mother": [
    84,
    18,
    461,
    500,
    272,
    486
  ],
  "son": [
    631,
    10,
    894,
    504,
    762,
    489
  ],
  "sew": [
    1043,
    19,
    1512,
    502,
    1278,
    488
  ],
  "robe": [
    46,
    572,
    460,
    970,
    253,
    958
  ],
  "grass": [
    549,
    594,
    980,
    945,
    764,
    934
  ],
  "glow": [
    1094,
    592,
    1456,
    951,
    1275,
    940
  ]
};
  const POINTS=[
  [
    -0.341,
    0.675,
    0.32
  ],
  [
    0.054,
    0.727,
    0.32
  ],
  [
    -0.275,
    0.624,
    0.32
  ],
  [
    0.024,
    0.849,
    0.32
  ],
  [
    -0.377,
    0.371,
    0.32
  ],
  [
    0.056,
    0.729,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.178,yaw:0.029,target:[0.290,0.746,-.08],dist:[5.66,4.72],noFit:true},
    {pitch:0.116,yaw:0.055,target:[0.410,0.768,-.08],dist:[5.93,4.99],noFit:true},
    {pitch:0.212,yaw:0.041,target:[0.290,0.724,-.08],dist:[6.22,5.28],noFit:true},
    {pitch:0.117,yaw:0.072,target:[0.393,0.818,-.08],dist:[6.53,5.59],noFit:true},
    {pitch:0.255,yaw:0.087,target:[0.614,0.731,-.08],dist:[6.88,5.94],noFit:true},
    {pitch:0.155,yaw:0.029,target:[0.411,0.768,-.08],dist:[7.23,6.29],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp}){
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
    function layerPicture(key,holder,depth=.025){
      const mesh=paper(key,W,H,1536,true);
      mesh.position.set(0,H/2,depth);
      holder.add(mesh);
      return mesh;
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
    function strokePoints(points,color,width){return trail(points,color,width);}
    const room=layerPicture('doorroom',layers[0].holder);
    const mother=model('mother',.82,587,840,.215);
    const son=model('son',.63,891,857,.218);
    const sew=model('sew',.85,606,852,.222);
    const robe=model('robe',.53,764,781,.254);
    const grass=model('grass',.23,1035,687,.068);
    const sun=sceneLight(794,559,2.06,1.48,'rgba(255,197,91,.72)');
    const thread=strokePoints([[528,649],[580,660],[609,669],[661,681]],'rgba(248,223,168,1)',.008);
    const stitch=Array.from({length:9},(_,i)=>strokePoints([[664+i*10,719+i*.54],[671+i*10,720+i*.54]],'#dfbb83',.008));
    const shine=sceneLight(1033,673,.37,.31,'rgba(250,215,121,.79)');
    return (a,t)=>{
      room.visible=a>=4; layers[1].mesh.visible=a<4;
      const pull=ease(t,.28,2.79),turn=ease(t,2.16,3.65),depart=ease(t,.52,5.72);
      propAt(mother,a===5?570:588,844,a===0||a===1||a===5,a===0?.055*(1-pull):0);
      propAt(sew,604,855,a===2||a===3,-.026+.048*Math.sin(t*4.6)*(1-turn)+.076*turn);
      propAt(robe,766,783,a===1||a===2||a===3,.026*Math.sin(t*3.9)*(1-turn));
      propAt(son,890+182*(a===5?depart:0),851-57*(a===5?depart:0),a===1||a===5,.015*Math.sin(t*7),a===5?1-.45*depart:1);
      propAt(grass,1027,681,a>=4,.023*Math.sin(t*2.7),.92+.08*pull);
      thread(t,a===0?.92*pull:0);
      stitch.forEach((p,i)=>p(t,(a===2||a===3)?.93*ease(t,.35+i*.35,.67+i*.35):0));
      sun.material.opacity=a===5?.52*pull:.15;
      shine.material.opacity=a>=4?.64*pull:0;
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

