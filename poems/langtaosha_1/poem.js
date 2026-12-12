/* 纸上山河 · 六年级上 · 浪淘沙（其一） */
(function(){
  const ASSETS={
  "river_to_stars": "./poems/langtaosha_1/assets/rebuild/river_to_stars.webp",
  "base": "./poems/langtaosha_1/assets/base.webp",
  "mid": "./poems/langtaosha_1/assets/mid.webp",
  "couple": "./poems/langtaosha_1/assets/couple.webp",
  "heaven": "./poems/langtaosha_1/assets/heaven.webp"
};
  const VOICES={
  "浪淘沙（其一）。刘禹锡。": "./poems/langtaosha_1/voice/title.mp3",
  "九曲黄河万里沙": "./poems/langtaosha_1/voice/line1.mp3",
  "浪淘风簸自天涯": "./poems/langtaosha_1/voice/line2.mp3",
  "如今直上银河去": "./poems/langtaosha_1/voice/line3.mp3",
  "同到牵牛织女家": "./poems/langtaosha_1/voice/line4.mp3",
  "九曲黄河万里沙。弯弯曲曲的黄河从远处奔来，河水里裹着黄沙。": "./poems/langtaosha_1/voice/act1.mp3",
  "浪淘风簸自天涯。风浪把河里的泥沙卷起来，再抛下去，好像一直从天边滚来。": "./poems/langtaosha_1/voice/act2.mp3",
  "如今直上银河去。诗人想象，顺着黄河一直向上，就能跟着水到天上的银河。": "./poems/langtaosha_1/voice/act3.mp3",
  "同到牵牛织女家。顺着这条天河，还能一同走到传说里牛郎和织女的家门口。": "./poems/langtaosha_1/voice/act4.mp3",
  "沿水道望到远处。九曲写河多弯，万里沙写它又长又多沙。": "./poems/langtaosha_1/voice/tour1.mp3",
  "盯住卷起再落下的浪尖。簸说的是风浪使泥沙上下颠荡。": "./poems/langtaosha_1/voice/tour2.mp3",
  "看银亮的光带从黄河水面抬起来，接上天空。这是诗人的大胆想象。": "./poems/langtaosha_1/voice/tour3.mp3",
  "牵牛就是牛郎。诗人想象借黄河直上银河，再到两位神话人物家。": "./poems/langtaosha_1/voice/tour4.mp3"
};
  const INFO={
  "id": "langtaosha_1",
  "title": "浪淘沙（其一）",
  "author": "刘禹锡",
  "seal": "刘",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "九曲黄河万里沙",
    "浪淘风簸自天涯",
    "如今直上银河去",
    "同到牵牛织女家"
  ]
};
  const CUES=[
  "九曲黄河万里沙",
  "浪淘风簸自天涯",
  "如今直上银河去",
  "同到牵牛织女家"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "九曲黄河万里沙。弯弯曲曲的黄河从远处奔来，河水里裹着黄沙。",
  "浪淘风簸自天涯。风浪把河里的泥沙卷起来，再抛下去，好像一直从天边滚来。",
  "如今直上银河去。诗人想象，顺着黄河一直向上，就能跟着水到天上的银河。",
  "同到牵牛织女家。顺着这条天河，还能一同走到传说里牛郎和织女的家门口。"
];
  const STOPS=[
  [
    "act1",
    "弯弯的黄河",
    "沿水道望到远处。九曲写河多弯，万里沙写它又长又多沙。"
  ],
  [
    "act2",
    "大浪翻淘黄沙",
    "盯住卷起再落下的浪尖。簸说的是风浪使泥沙上下颠荡。"
  ],
  [
    "act3",
    "河光升入星河",
    "看银亮的光带从黄河水面抬起来，接上天空。这是诗人的大胆想象。"
  ],
  [
    "act4",
    "星河通向人家",
    "牵牛就是牛郎。诗人想象借黄河直上银河，再到两位神话人物家。"
  ]
];
  const GROUND=[
  "#7b703f",
  "#a3935d",
  "#424b5e"
];
  const PIECES={
  "wave": [
    17,
    128,
    500,
    407,
    258,
    399
  ],
  "spray": [
    552,
    92,
    975,
    419,
    764,
    259
  ],
  "couple": [
    22,
    578,
    501,
    959,
    262,
    948
  ],
  "stream": [
    542,
    550,
    1002,
    972,
    772,
    761
  ],
  "stars": [
    1076,
    567,
    1489,
    942,
    1282,
    931
  ]
};
  const POINTS=[
  [
    0.193,
    0.679,
    0.32
  ],
  [
    0.038,
    0.608,
    0.32
  ],
  [
    0.151,
    1.144,
    0.32
  ],
  [
    0.275,
    0.934,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.254,yaw:0.048,target:[0.487,0.748,-.08],dist:[7.06,6.12],noFit:true},
    {pitch:0.186,yaw:0.025,target:[0.401,0.718,-.08],dist:[6.71,5.77],noFit:true},
    {pitch:0.078,yaw:0.067,target:[0.464,0.941,-.08],dist:[6.33,5.39],noFit:true},
    {pitch:0.116,yaw:0.089,target:[0.532,0.854,-.08],dist:[5.94,5.00],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xe8cee0,keyI:.95,keyPos:[-1.75,3.7,1.5],hemiSky:0xb9c9e9,hemiGnd:0x706278,hemiI:.81,fill:0xd1dbf2,fillI:.40,rim:0xffdc9a,rimI:.54}};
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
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
    function surface(canvasKey,holder){
      const panel=paper(canvasKey,W,H,1536);
      panel.position.set(0,H/2,.021);
      holder.add(panel);
      return panel;
    }
    function shiftWater(paths,color,w=.025){
      return paths.map(points=>trail(points,color,w));
    }
    function strokes(items,t,a){
      items.forEach((fx,i)=>fx(t-.17*i,Math.max(0,a*(.77+.23*Math.cos(i+t*3)))));
    }
    const sky=surface('heaven',layers[0].holder);
    const imagined=surface('river_to_stars',layers[0].holder);
    const water=shiftWater([[[1289,930],[1074,821],[1055,717],[1200,605],[1131,502],[845,391]],
      [[1120,955],[1004,848],[998,768],[1167,603],[1095,516],[872,411]]],
      'rgba(243,209,113,.93)',.048);
    const couple=model('couple',.41,1134,813,.232);
    return (a,t)=>{
      const u=ease(t,.27,4.75);
      imagined.visible=a===2;
      sky.visible=a===3;
      layers[1].mesh.visible=a<2;
      strokes(water,t,a===0?.53:a===1?.88:0);
      propAt(couple,1116+20*u,822,a===3,0,1);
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

