/* 纸上山河 · 五年级下 · 秋夜将晓出篱门迎凉有感 */
(function(){
  const ASSETS={
  "base": "./poems/qiuyejiangxiao/assets/base.webp",
  "mid": "./poems/qiuyejiangxiao/assets/mid.webp",
  "luyou": "./poems/qiuyejiangxiao/assets/luyou.webp",
  "peak": "./poems/qiuyejiangxiao/assets/peak.webp",
  "villagers": "./poems/qiuyejiangxiao/assets/villagers.webp",
  "cloud": "./poems/qiuyejiangxiao/assets/cloud.webp",
  "sun": "./poems/qiuyejiangxiao/assets/sun.webp"
};
  const VOICES={
  "秋夜将晓出篱门迎凉有感。陆游。": "./poems/qiuyejiangxiao/voice/title.mp3",
  "三万里河东入海": "./poems/qiuyejiangxiao/voice/line1.mp3",
  "五千仞岳上摩天": "./poems/qiuyejiangxiao/voice/line2.mp3",
  "遗民泪尽胡尘里": "./poems/qiuyejiangxiao/voice/line3.mp3",
  "南望王师又一年": "./poems/qiuyejiangxiao/voice/line4.mp3",
  "三万里河东入海。天将亮，陆游出篱门，心里想到北方的黄河一路向东奔流入海。": "./poems/qiuyejiangxiao/voice/act1.mp3",
  "五千仞岳上摩天。北方的高山直插云里，像要碰到天空。": "./poems/qiuyejiangxiao/voice/act2.mp3",
  "遗民泪尽胡尘里。中原失陷后，留下的人们在战乱中受苦，眼泪都快流干了。": "./poems/qiuyejiangxiao/voice/act3.mp3",
  "南望王师又一年。百姓朝南盼南宋朝廷派兵收复故土，一年过去，还没等到。": "./poems/qiuyejiangxiao/voice/act4.mp3",
  "篱门在眼前，黄河是诗人心中想到的北方失地。看河水一路东流。": "./poems/qiuyejiangxiao/voice/tour1.mp3",
  "画上仰望的是华山般高峻的北方山岳，和黄河一起让人想到失去的河山。": "./poems/qiuyejiangxiao/voice/tour2.mp3",
  "遗民是陷落地区的百姓，胡尘写外族骑兵带来的战乱。": "./poems/qiuyejiangxiao/voice/tour3.mp3",
  "顺着他们的目光望过去，南边仍空空的。秋叶落下，又过了一年。": "./poems/qiuyejiangxiao/voice/tour4.mp3"
};
  const INFO={
  "id": "qiuyejiangxiao",
  "title": "秋夜将晓出篱门迎凉有感",
  "author": "陆游",
  "seal": "陆",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "三万里河东入海",
    "五千仞岳上摩天",
    "遗民泪尽胡尘里",
    "南望王师又一年"
  ]
};
  const CUES=[
  "三万里河东入海",
  "五千仞岳上摩天",
  "遗民泪尽胡尘里",
  "南望王师又一年"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "三万里河东入海。天将亮，陆游出篱门，心里想到北方的黄河一路向东奔流入海。",
  "五千仞岳上摩天。北方的高山直插云里，像要碰到天空。",
  "遗民泪尽胡尘里。中原失陷后，留下的人们在战乱中受苦，眼泪都快流干了。",
  "南望王师又一年。百姓朝南盼南宋朝廷派兵收复故土，一年过去，还没等到。"
];
  const STOPS=[
  [
    "act1",
    "篱外遥想黄河",
    "篱门在眼前，黄河是诗人心中想到的北方失地。看河水一路东流。"
  ],
  [
    "act2",
    "高峰摩天",
    "画上仰望的是华山般高峻的北方山岳，和黄河一起让人想到失去的河山。"
  ],
  [
    "act3",
    "风尘里拭泪",
    "遗民是陷落地区的百姓，胡尘写外族骑兵带来的战乱。"
  ],
  [
    "act4",
    "年年向南盼",
    "顺着他们的目光望过去，南边仍空空的。秋叶落下，又过了一年。"
  ]
];
  const GROUND=[
  "#625846",
  "#988567",
  "#444741"
];
  const PIECES={
  "luyou": [
    0,
    0,
    263,
    464,
    132,
    457
  ],
  "peak": [
    527,
    33,
    1009,
    486,
    768,
    472
  ],
  "villagers": [0, 0, 750, 728, 375, 723],
  "cloud": [
    527,
    561,
    1011,
    957,
    769,
    763
  ],
  "sun": [
    1029,
    589,
    1530,
    941,
    1280,
    930
  ]
};
  const POINTS=[
  [
    -0.002,
    0.815,
    0.32
  ],
  [
    0.197,
    1.287,
    0.32
  ],
  [
    -0.06,
    0.747,
    0.32
  ],
  [
    0.072,
    0.743,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.126,yaw:0.008,target:[0.379,0.804,-.08],dist:[7.02,6.08],noFit:true},
    {pitch:0.068,yaw:0.059,target:[0.489,1.001,-.08],dist:[6.70,5.76],noFit:true},
    {pitch:0.143,yaw:0.021,target:[0.347,0.776,-.08],dist:[6.33,5.39],noFit:true},
    {pitch:0.116,yaw:0.072,target:[0.420,0.774,-.08],dist:[6.02,5.08],noFit:true},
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
    function softOval(w,h,color,parent=stage,order=1){
      return decoration(w,h,ctx=>{
        const gradient=ctx.createRadialGradient(96,96,0,96,96,92);
        gradient.addColorStop(0,color);
        gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,192,192);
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    const poet=model('luyou',.32,486,902,.008);
    const peak=model('peak',1.19,935,544,.135);
    const villagers=model('villagers',.385,716,974,.010);
    const mist=scraps(3,'cloud',.83,.17);
    const sun=sceneLight(951,307,1.6,.98,'rgba(244,166,110,.58)');
    const leaf=paperPetal(.079,'#ca943f');
    const battleDust=trail([[490,716],[657,736],[843,688],[966,680],[1122,709]],'rgba(188,143,98,.86)',.071);
    return (a,t)=>{
      const u=ease(t,.25,5.2), open=ease(t,.65,2.43);
      propAt(poet,495+39*u,958-8*u,a===0||a===3,0);
      propAt(peak,930,554,a===1,-.005,.73+.27*u);
      propAt(villagers,716,974,a>=2,0);
      sun.material.opacity=a===1?.29:.53;
      mist.forEach((o,i)=>propAt(o,669+i*247+52*Math.sin(.34*t+i),428+i%2*72,a===1,.025));
      battleDust(t,a===2?.73:0);
      leaf.visible=a===3; place(leaf,1012-92*u+23*Math.sin(t*2),510+290*u,.247); leaf.rotation.z=6*u;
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

