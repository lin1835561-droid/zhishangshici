/* 纸上山河 · 五年级上 · 蝉 */
(function(){
  const ASSETS={
  "base": "./poems/chan/assets/base.webp",
  "mid": "./poems/chan/assets/mid.webp",
  "cicada": "./poems/chan/assets/cicada.webp",
  "leaf": "./poems/chan/assets/leaf.webp",
  "dew": "./poems/chan/assets/dew.webp"
};
  const VOICES={
  "蝉。虞世南。": "./poems/chan/voice/title.mp3",
  "垂緌饮清露": "./poems/chan/voice/line1.mp3",
  "流响出疏桐": "./poems/chan/voice/line2.mp3",
  "居高声自远": "./poems/chan/voice/line3.mp3",
  "非是藉秋风": "./poems/chan/voice/line4.mp3",
  "垂緌饮清露。蝉头上垂下的细须，像古人官帽的帽带。诗人让它饮清露，借它写高洁的品格。": "./poems/chan/voice/act1.mp3",
  "流响出疏桐。蝉的叫声越过稀疏的桐叶，传了出去。": "./poems/chan/voice/act2.mp3",
  "居高声自远。蝉停在高高的枝头，声音自己响到了远处。": "./poems/chan/voice/act3.mp3",
  "非是藉秋风。秋风吹斜了叶子，蝉的声音自己传远，不靠秋风送。": "./poems/chan/voice/act4.mp3",
  "垂緌是垂下来的官帽帽带。蝉头上的细须像这条帽带，饮的是清露。虞世南借这只蝉写不随俗的高洁品格。": "./poems/chan/voice/tour1.mp3",
  "疏桐是枝叶稀疏的梧桐。循着蝉鸣从枝头望出去，树叶挡不住这一声接一声的长鸣。": "./poems/chan/voice/tour2.mp3",
  "诗人借蝉讲品格。人有高尚的品格，自然会得到敬重。": "./poems/chan/voice/tour3.mp3",
  "有风时树叶斜向一边，蝉鸣仍向远处传。这也在说，品格高洁的人凭自己的品行赢得敬重。": "./poems/chan/voice/tour4.mp3"
};
  const INFO={
  "id": "chan",
  "title": "蝉",
  "author": "虞世南",
  "seal": "虞",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "垂緌饮清露",
    "流响出疏桐",
    "居高声自远",
    "非是藉秋风"
  ]
};
  const CUES=[
  "垂緌饮清露",
  "流响出疏桐",
  "居高声自远",
  "非是藉秋风"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "垂緌饮清露。蝉头上垂下的细须，像古人官帽的帽带。诗人让它饮清露，借它写高洁的品格。",
  "流响出疏桐。蝉的叫声越过稀疏的桐叶，传了出去。",
  "居高声自远。蝉停在高高的枝头，声音自己响到了远处。",
  "非是藉秋风。秋风吹斜了叶子，蝉的声音自己传远，不靠秋风送。"
];
  const STOPS=[
  [
    "act1",
    "枝头的蝉与露珠",
    "垂緌是垂下来的官帽帽带。蝉头上的细须像这条帽带，饮的是清露。虞世南借这只蝉写不随俗的高洁品格。"
  ],
  [
    "act2",
    "叫声穿过几片桐叶",
    "疏桐是枝叶稀疏的梧桐。循着蝉鸣从枝头望出去，树叶挡不住这一声接一声的长鸣。"
  ],
  [
    "act3",
    "高枝上的声音传远了",
    "诗人借蝉讲品格。人有高尚的品格，自然会得到敬重。"
  ],
  [
    "act4",
    "风吹叶，蝉声自己走远",
    "有风时树叶斜向一边，蝉鸣仍向远处传。这也在说，品格高洁的人凭自己的品行赢得敬重。"
  ]
];
  const GROUND=[
  "#8a9f64",
  "#738852",
  "#586d46"
];
  const PIECES={
  "cicada": [
    18,
    184,
    494,
    403,
    266,
    342
  ],
  "leaf": [
    44,
    611,
    512,
    925,
    278,
    771
  ],
  "dew": [
    1024,
    629,
    1356,
    872,
    1190,
    753
  ]
};
  const POINTS=[
  [
    -0.06,
    1.052,
    0.32
  ],
  [
    0.311,
    1.052,
    0.32
  ],
  [
    0.504,
    1.12,
    0.32
  ],
  [
    0.731,
    1.02,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.095,yaw:0.000,target:[0.140,1.160,-.08],dist:[6.79,5.82],noFit:true},
    {pitch:0.090,yaw:0.020,target:[0.330,1.270,-.08],dist:[5.91,4.92],noFit:true},
    {pitch:0.075,yaw:0.020,target:[0.180,1.320,-.08],dist:[5.18,4.22],noFit:true},
    {pitch:0.090,yaw:0.030,target:[0.340,1.240,-.08],dist:[4.52,3.58],noFit:true},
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
    const bug=model('cicada',.51,790,466,.062);
    const droplet=model('dew',.104,825,541,.238);
    const fallen=Array.from({length:7},(_,i)=>model('leaf',.09+i*.008,1172,347,.241+i*.006));
    const song=notes(6,'#f9e5a0');
    const sun=sceneLight(745,494,.59,.52,'rgba(251,232,153,.48)');
    return (a,t)=>{
      const sip=a===0?ease(t,.38,2.03)-.72*ease(t,4.00,5.21):0;
      const gust=a===3?ease(t,.22,1.13)*(1-.72*ease(t,3.9,5.1)):0;
      propAt(bug,790,466,true,-.030*sip+.005*Math.sin(t*2.4));
      propAt(droplet,907,440,a===0,0,1-.55*ease(t,2.09,4.44));
      sun.material.opacity=a===0?.28:0;
      fallen.forEach((m,i)=>{
        const u=(t*.23+i*.143)%1;
        propAt(m,858+i*38-394*u,448+i%3*49+175*u,a===3&&gust>.19,5.9*u+i);
      });
      driftNotes(song,t,a>0,823,365,a<2?1174:1421,a<2?285:250);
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

