/* 纸上山河 · 五年级下 · 黄鹤楼送孟浩然之广陵 */
(function(){
  const ASSETS={
  "base": "./poems/huanghelousongmenghaoran/assets/yangtze_sky.webp",
  "mid": "./poems/huanghelousongmenghaoran/assets/yangtze_river.webp",
  "shore": "./poems/huanghelousongmenghaoran/assets/yellow_crane_bank.webp",
  "li_farewell": "./poems/huanghelousongmenghaoran/assets/li_farewell.webp",
  "li_watch": "./poems/huanghelousongmenghaoran/assets/li_watch.webp",
  "meng_farewell": "./poems/huanghelousongmenghaoran/assets/meng_farewell.webp",
  "meng_aboard": "./poems/huanghelousongmenghaoran/assets/meng_aboard.webp",
  "sail": "./poems/huanghelousongmenghaoran/assets/sail.webp"
};
  const VOICES={
  "黄鹤楼送孟浩然之广陵。李白。": "./poems/huanghelousongmenghaoran/voice/title.mp3",
  "故人西辞黄鹤楼": "./poems/huanghelousongmenghaoran/voice/line1.mp3",
  "烟花三月下扬州": "./poems/huanghelousongmenghaoran/voice/line2.mp3",
  "孤帆远影碧空尽": "./poems/huanghelousongmenghaoran/voice/line3.mp3",
  "唯见长江天际流": "./poems/huanghelousongmenghaoran/voice/line4.mp3",
  "故人西辞黄鹤楼。老朋友孟浩然要出发了，李白在黄鹤楼下的江边送他。": "./poems/huanghelousongmenghaoran/voice/act1_farewell.mp3",
  "烟花三月下扬州。花开如烟的暮春，孟浩然登船，顺着长江东下扬州。": "./poems/huanghelousongmenghaoran/voice/act2.mp3",
  "孤帆远影碧空尽。一片帆越去越远，缩成一个小点，最后在江天相接的地方消失。": "./poems/huanghelousongmenghaoran/voice/act3.mp3",
  "唯见长江天际流。朋友的船已经看不见了，李白还站在楼边，只见长江向天边流去。": "./poems/huanghelousongmenghaoran/voice/act4.mp3",
  "看清两个人。李白留下，孟浩然往江边走。": "./poems/huanghelousongmenghaoran/voice/tour1.mp3",
  "广陵就是扬州。烟花指春天的花和薄雾。看，孟浩然坐的那条船正顺着长江远去。": "./poems/huanghelousongmenghaoran/voice/tour2_farewell.mp3",
  "李白的目光只盯着朋友那一面帆，看它渐渐变小，直到看不见。": "./poems/huanghelousongmenghaoran/voice/tour3.mp3",
  "岸边的人还在原地，江水仍向远方流，像他的目光还追着朋友。": "./poems/huanghelousongmenghaoran/voice/tour4.mp3"
};
  const INFO={
  "id": "huanghelousongmenghaoran",
  "title": "黄鹤楼送孟浩然之广陵",
  "author": "李白",
  "seal": "白",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "故人西辞黄鹤楼",
    "烟花三月下扬州",
    "孤帆远影碧空尽",
    "唯见长江天际流"
  ]
};
  const CUES=[
  "故人西辞黄鹤楼",
  "烟花三月下扬州",
  "孤帆远影碧空尽",
  "唯见长江天际流"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "故人西辞黄鹤楼。老朋友孟浩然要出发了，李白在黄鹤楼下的江边送他。",
  "烟花三月下扬州。花开如烟的暮春，孟浩然登船，顺着长江东下扬州。",
  "孤帆远影碧空尽。一片帆越去越远，缩成一个小点，最后在江天相接的地方消失。",
  "唯见长江天际流。朋友的船已经看不见了，李白还站在楼边，只见长江向天边流去。"
];
  const STOPS=[
  [
    "act1",
    "楼前送别",
    "看清两个人。李白留下，孟浩然往江边走。"
  ],
  [
    "act2",
    "春日登船",
    "广陵就是扬州。烟花指春天的花和薄雾。看，孟浩然坐的那条船正顺着长江远去。"
  ],
  [
    "act3",
    "帆影远去",
    "李白的目光只盯着朋友那一面帆，看它渐渐变小，直到看不见。"
  ],
  [
    "act4",
    "人留江边",
    "岸边的人还在原地，江水仍向远方流，像他的目光还追着朋友。"
  ]
];
  const GROUND=[
  "#648574",
  "#a1b29b",
  "#435e59"
];
  const POINTS=[
    [-.92,.52,.18],
    [-.42,.33,.18],
    [.66,1.07,.18],
    [.52,.55,.18]
  ];
  const VIEWS=[
    {pitch:0.109,yaw:0.035,target:[0.290,0.773,-.08],dist:[5.87,4.93],noFit:true},
    {pitch:0.144,yaw:0.035,target:[0.329,0.758,-.08],dist:[6.25,5.31],noFit:true},
    {pitch:0.092,yaw:0.073,target:[0.423,0.866,-.08],dist:[6.72,5.78],noFit:true},
    {pitch:0.121,yaw:0.044,target:[0.428,0.835,-.08],dist:[7.20,6.26],noFit:true},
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
  const W=3.45,H=W*2/3,REF=-.55;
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
      {key:'base',z:-.78,delay:.013},{key:'mid',z:-.61,delay:.06},
      {key:'shore',z:-.46,delay:.088},{key:'stage',z:-.40,delay:.105}
    ].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='stage'?new T.Group():paper(def.key,W,H,1536,def.key!=='base');
      if(def.key==='stage')mesh.material=new T.MeshBasicMaterial();
      else mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const stage=layers[3].mesh;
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
          const flow=(t*.39+index*.137)%1;
          m.material.opacity=opacity*Math.sin(Math.PI*flow)*(.59+.24*Math.sin(t*2.1-index*.9));
          for(let i=0;i<=n;i++){
            const u=i/n,edge=Math.sin(Math.PI*u);
            const cx=x+.49+.30*flow+(u-.5)*(.30+flow*.47);
            const cy=.37+flow*.80+.016*edge*Math.sin(t*2.6+u*12-index);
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
    const animate=makeActors({T,stage,paper,waves,ease,lerp,E});
    function update(now){
      layout();
      const act=Math.max(0,actIndex),ready=layers[3].p>.68;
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
  function makeActors({T,stage,paper,waves,ease,lerp,E}){
    const x=u=>W*(u-.5),y=v=>H*(1-v);
    function at(node,u,v,z){node.position.set(x(u),y(v),z);}
    function sprite(key,size,parent,centerY=.42){
      const mesh=paper(key,size,size,800);
      mesh.position.y=size*centerY;
      parent.add(mesh);
      return mesh;
    }
    const li=new T.Group(),meng=new T.Group(),boat=new T.Group();
    stage.add(li,meng,boat);
    const farewell=sprite('li_farewell',.63,li);
    const watching=sprite('li_watch',.63,li);
    const liPose=E.wholePaperPose(farewell,watching);
    sprite('meng_farewell',.65,meng);
    const sail=paper('sail',.65,.65*365/452,780);
    sail.position.y=.65/452*(413-(77+442)/2);
    boat.add(sail);
    const aboard=sprite('meng_aboard',.168,boat);
    aboard.position.set(-.270,.112,-.018);
    const water=waves(stage,'rgba(218,245,224,.56)');
    const mooring=[.395,.877,1];
    const reach=[.595,.702,.63];
    const horizon=[.663,.514,.019];

    return (act,t)=>{
      at(li,.163,.835,.017);
      liPose(act===0?0:1);
      const leave=act===0?ease(t,3.05,6.26):1;
      meng.visible=act===0;
      at(meng,lerp(.243,.309,leave),lerp(.834,.819,leave),.020);
      meng.rotation.z=.015*Math.sin(t*5.5)*Math.sin(Math.PI*leave);

      const travel=act===1?ease(t,.14,6.35):act===2?ease(t,.10,6.12):0;
      const from=act===2?reach:mooring,to=act===2?horizon:reach;
      const u=lerp(from[0],to[0],travel),v=lerp(from[1],to[1],travel);
      const size=lerp(from[2],to[2],travel);
      at(boat,u,v+.004*size*Math.sin(t*3.0),.012-.30*(1-size));
      boat.scale.setScalar(size);
      boat.rotation.z=.014*size*Math.sin(t*2.4);
      boat.visible=act<3&&(act!==2||travel<.995);
      aboard.visible=act===1||(act===2&&travel<.54);
      water(t,act===3?.57:.35,.18);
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

