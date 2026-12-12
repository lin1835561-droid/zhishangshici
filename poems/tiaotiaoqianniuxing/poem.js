/* 纸上山河 · 六年级下 · 迢迢牵牛星 */
(function(){
  const ASSETS={
  "base": "./poems/tiaotiaoqianniuxing/assets/base.webp",
  "mid": "./poems/tiaotiaoqianniuxing/assets/mid.webp",
  "loom": "./poems/tiaotiaoqianniuxing/assets/loom.webp",
  "weep": "./poems/tiaotiaoqianniuxing/assets/weep.webp",
  "herder": "./poems/tiaotiaoqianniuxing/assets/herder.webp",
  "weaver": "./poems/tiaotiaoqianniuxing/assets/weaver.webp",
  "shuttle": "./poems/tiaotiaoqianniuxing/assets/shuttle.webp"
};
  const VOICES={
  "迢迢牵牛星。佚名。": "./poems/tiaotiaoqianniuxing/voice/title.mp3",
  "迢迢牵牛星": "./poems/tiaotiaoqianniuxing/voice/line1.mp3",
  "皎皎河汉女": "./poems/tiaotiaoqianniuxing/voice/line2.mp3",
  "纤纤擢素手": "./poems/tiaotiaoqianniuxing/voice/line3.mp3",
  "札札弄机杼": "./poems/tiaotiaoqianniuxing/voice/line4.mp3",
  "终日不成章": "./poems/tiaotiaoqianniuxing/voice/line5.mp3",
  "泣涕零如雨": "./poems/tiaotiaoqianniuxing/voice/line6.mp3",
  "河汉清且浅": "./poems/tiaotiaoqianniuxing/voice/line7.mp3",
  "相去复几许": "./poems/tiaotiaoqianniuxing/voice/line8.mp3",
  "盈盈一水间": "./poems/tiaotiaoqianniuxing/voice/line9.mp3",
  "脉脉不得语": "./poems/tiaotiaoqianniuxing/voice/line10.mp3",
  "迢迢牵牛星，皎皎河汉女。牵牛星远远亮着，织女星在银河另一侧，皎洁明亮。": "./poems/tiaotiaoqianniuxing/voice/act1.mp3",
  "纤纤擢素手，札札弄机杼。织女伸出白净的双手织布，梭子在木机间来来回回，发出札札声。": "./poems/tiaotiaoqianniuxing/voice/act2.mp3",
  "终日不成章，泣涕零如雨。她一天都没能织成一匹布，停下来落泪。": "./poems/tiaotiaoqianniuxing/voice/act3.mp3",
  "河汉清且浅，相去复几许。银河水清而浅，两岸看起来相隔不远。": "./poems/tiaotiaoqianniuxing/voice/act4.mp3",
  "盈盈一水间，脉脉不得语。他们隔着一道盈盈的水，含情相望，想开口，却不能在一起说话。": "./poems/tiaotiaoqianniuxing/voice/act5.mp3",
  "牵牛星远远亮着，织女星在银河另一侧，皎洁明亮。诗把星星写成传说里的两个人。": "./poems/tiaotiaoqianniuxing/voice/tour1.mp3",
  "织女拨机梭。织女伸出白净的双手织布，梭子在木机间来来回回，发出札札声。": "./poems/tiaotiaoqianniuxing/voice/tour2.mp3",
  "她一天都没能织成一匹布，停下来落泪。因为望着对岸的牵牛，心里实在想念。": "./poems/tiaotiaoqianniuxing/voice/tour3.mp3",
  "银河水清而浅，两岸看起来相隔不远。偏偏这点水就阻住了两个人。": "./poems/tiaotiaoqianniuxing/voice/tour4.mp3",
  "隔水说不出话。他们隔着一道盈盈的水，含情相望，想开口，却不能在一起说话。": "./poems/tiaotiaoqianniuxing/voice/tour5.mp3"
};
  const INFO={
  "id": "tiaotiaoqianniuxing",
  "title": "迢迢牵牛星",
  "author": "佚名",
  "seal": "汉",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "迢迢牵牛星",
    "皎皎河汉女",
    "纤纤擢素手",
    "札札弄机杼",
    "终日不成章",
    "泣涕零如雨",
    "河汉清且浅",
    "相去复几许",
    "盈盈一水间",
    "脉脉不得语"
  ]
};
  const CUES=[
  "迢迢牵牛星，皎皎河汉女",
  "纤纤擢素手，札札弄机杼",
  "终日不成章，泣涕零如雨",
  "河汉清且浅，相去复几许",
  "盈盈一水间，脉脉不得语"
];
  const LINE_INDEX=[
  0,
  2,
  4,
  6,
  8
];
  const SAYS=[
  "迢迢牵牛星，皎皎河汉女。牵牛星远远亮着，织女星在银河另一侧，皎洁明亮。",
  "纤纤擢素手，札札弄机杼。织女伸出白净的双手织布，梭子在木机间来来回回，发出札札声。",
  "终日不成章，泣涕零如雨。她一天都没能织成一匹布，停下来落泪。",
  "河汉清且浅，相去复几许。银河水清而浅，两岸看起来相隔不远。",
  "盈盈一水间，脉脉不得语。他们隔着一道盈盈的水，含情相望，想开口，却不能在一起说话。"
];
  const STOPS=[
  [
    "act1",
    "两星隔银河",
    "牵牛星远远亮着，织女星在银河另一侧，皎洁明亮。诗把星星写成传说里的两个人。"
  ],
  [
    "act2",
    "织女拨机梭",
    "织女拨机梭。织女伸出白净的双手织布，梭子在木机间来来回回，发出札札声。"
  ],
  [
    "act3",
    "泪落织机旁",
    "她一天都没能织成一匹布，停下来落泪。因为望着对岸的牵牛，心里实在想念。"
  ],
  [
    "act4",
    "水清岸不远",
    "银河水清而浅，两岸看起来相隔不远。偏偏这点水就阻住了两个人。"
  ],
  [
    "act5",
    "隔水说不出话",
    "隔水说不出话。他们隔着一道盈盈的水，含情相望，想开口，却不能在一起说话。"
  ]
];
  const GROUND=[
  "#35485d",
  "#697488",
  "#2d334b"
];
  const PIECES={
  "loom": [
    5,
    17,
    500,
    494,
    252,
    480
  ],
  "weep": [
    538,
    23,
    997,
    493,
    768,
    479
  ],
  "herder": [
    229,
    532,
    494,
    969,
    361,
    957
  ],
  "weaver": [
    17,
    519,
    485,
    1010,
    251,
    995
  ],
  "shuttle": [
    548,
    644,
    988,
    879,
    768,
    764
  ],
  "star": [
    1113,
    597,
    1452,
    912,
    1282,
    758
  ]
};
  const POINTS=[
  [
    0.108,
    1.199,
    0.32
  ],
  [
    -0.263,
    0.606,
    0.32
  ],
  [
    -0.181,
    0.711,
    0.32
  ],
  [
    0.092,
    0.815,
    0.32
  ],
  [
    0.106,
    0.944,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.090,yaw:0.015,target:[0.370,1.050,-.08],dist:[7.75,6.65],noFit:true},
    {pitch:0.190,yaw:-0.076,target:[0.200,0.610,-.08],dist:[6.78,5.88],noFit:true},
    {pitch:0.120,yaw:-0.045,target:[0.170,0.720,-.08],dist:[6.33,5.50],noFit:true},
    {pitch:0.190,yaw:0.060,target:[0.460,0.880,-.08],dist:[5.94,5.19],noFit:true},
    {pitch:0.100,yaw:0.025,target:[0.430,0.970,-.08],dist:[5.57,4.92],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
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
    function dotRain(n,color,w=.022,h=.060){
      return Array.from({length:n},()=>decoration(w,h,ctx=>{
        ctx.strokeStyle=color;ctx.lineWidth=13;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(158,23);ctx.lineTo(43,166);ctx.stroke();
      },stage,12));
    }


    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    const work=model('loom',1.02,650,849,.218),sad=model('weep',.55,653,845,.221);
    const boy=model('herder',.34,1065,828,.211),girl=model('weaver',.53,545,840,.222),shuttle=model('shuttle',.22,664,706,.243);
    const notesOut=notes(5,'#eee7cd'), river=waves(stage,'rgba(153,220,255,.67)');
    const tears=dotRain(8,'rgba(180,230,255,.92)',.036,.073);
    const sideA=bLight(486,234,'rgba(214,236,250,.92)',.081,.075),sideB=bLight(1050,219,'rgba(249,226,199,.94)',.082,.079);
    return (a,t)=>{
      const u=ease(t,.37,5.60),pause=ease(t,1.47,3.48);
      sideA.material.opacity=a===0?.60+.35*Math.sin(t*1.9):0;sideB.material.opacity=a===0?.71+.29*Math.sin(t*1.7+1):0;
      propAt(work,635,847,a===1||a===2&&pause<.49,.026*Math.sin(t*6)*(.9-.75*pause));
      propAt(sad,649,854,a===2&&pause>=.49,-.08*pause);
      propAt(shuttle,662+140*Math.sin(t*6.9),751-12*Math.cos(t*6.9),a===1,.10*Math.sin(t*5.6));
      propAt(boy,1318-14*u,566,a>=3,.011*Math.sin(t*1.35));
      propAt(girl,430+39*u,826,a>=3,-.043+.031*Math.sin(t*1.58));
      tears.forEach((m,i)=>{const f=(t*.55+i*.14)%1;m.visible=a===2&&pause>.47;place(m,673+(i%2)*16,688+127*f,.279);m.material.opacity=.81*(1-f);});
      driftNotes(notesOut,t,a===1,748,663,932,491);
      river(t,a===0?.64:a>=3?.64:.26,.23);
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

