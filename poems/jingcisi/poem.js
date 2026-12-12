/* 纸上山河 · 二年级下 · 晓出净慈寺送林子方 */
(function(){
  const ASSETS={
  "base": "./poems/jingcisi/assets/base.webp",
  "shore": "./poems/jingcisi/assets/shore.webp",
  "leaf": "./poems/jingcisi/assets/leaf.webp",
  "leaf_alt": "./poems/jingcisi/assets/leaf_alt.webp",
  "stem": "./poems/jingcisi/assets/stem.webp",
  "petal": "./poems/jingcisi/assets/petal.webp",
  "heart": "./poems/jingcisi/assets/heart.webp"
};
  const VOICES={
  "晓出净慈寺送林子方。杨万里。": "./poems/jingcisi/voice/title.mp3",
  "毕竟西湖六月中": "./poems/jingcisi/voice/line1.mp3",
  "风光不与四时同": "./poems/jingcisi/voice/line2.mp3",
  "接天莲叶无穷碧": "./poems/jingcisi/voice/line3.mp3",
  "映日荷花别样红": "./poems/jingcisi/voice/line4.mp3",
  "毕竟西湖六月中。六月清晨，太阳从西湖上升起来，湖面亮了。": "./poems/jingcisi/voice/act1.mp3",
  "风光不与四时同。沿着湖岸看过去，有雷峰塔、绿柳和金绿色的水波。": "./poems/jingcisi/voice/act2.mp3",
  "接天莲叶无穷碧。大荷叶一层接一层，从脚边铺到了天边。": "./poems/jingcisi/voice/act3.mp3",
  "映日荷花别样红。太阳一照，粉红荷花一朵朵张开，在绿叶里好红呀！": "./poems/jingcisi/voice/act4.mp3",
  "看，太阳从岸边升起来了。净慈寺的屋檐在远处，西湖的水波亮起来了。": "./poems/jingcisi/voice/tour1.mp3",
  "顺着湖岸看过去，有高高的雷峰塔，也有垂下来的绿柳。水波映着太阳和绿树。": "./poems/jingcisi/voice/tour2.mp3",
  "圆圆的荷叶从水面上探出来，一层接着一层。你能找到最远的那一排吗？": "./poems/jingcisi/voice/tour3.mp3",
  "看花瓣从中间一片片张开，露出黄黄的花心。绿叶里的粉红荷花特别亮。": "./poems/jingcisi/voice/tour4.mp3"
};
  const INFO={
  "id": "jingcisi",
  "grade": "二年级下",
  "gradeNum": 2,
  "title": "晓出净慈寺送林子方",
  "author": "杨万里",
  "seal": "杨",
  "lines": [
    "毕竟西湖六月中",
    "风光不与四时同",
    "接天莲叶无穷碧",
    "映日荷花别样红"
  ]
};
  const SAYS=[
  "毕竟西湖六月中。六月清晨，太阳从西湖上升起来，湖面亮了。",
  "风光不与四时同。沿着湖岸看过去，有雷峰塔、绿柳和金绿色的水波。",
  "接天莲叶无穷碧。大荷叶一层接一层，从脚边铺到了天边。",
  "映日荷花别样红。太阳一照，粉红荷花一朵朵张开，在绿叶里好红呀！"
];
  const STOPS=[
  [
    "dawn",
    "六月的一大早",
    "看，太阳从岸边升起来了。净慈寺的屋檐在远处，西湖的水波亮起来了。"
  ],
  [
    "shore",
    "看看夏天的西湖",
    "顺着湖岸看过去，有高高的雷峰塔，也有垂下来的绿柳。水波映着太阳和绿树。"
  ],
  [
    "leaves",
    "荷叶一直铺到天边",
    "圆圆的荷叶从水面上探出来，一层接着一层。你能找到最远的那一排吗？"
  ],
  [
    "bloom",
    "阳光照红荷花",
    "看花瓣从中间一片片张开，露出黄黄的花心。绿叶里的粉红荷花特别亮。"
  ]
];
  const MID='shore',GROUND=['#afbf80','#78a98f','#6b9e98'];
  const POINTS=[[.62,1.25,.06],[-.57,1.22,.09],[-.32,.83,.25],[.28,.89,.27]];
  const VIEWS=[
    {pitch:.132,yaw:0,target:[.03,.82,-.12],dist:[5.65,4.77],noFit:true},
    {pitch:.123,yaw:0,target:[.34,.88,-.09],dist:[5.23,4.30],noFit:true},
    {pitch:.118,yaw:0,target:[.51,.74,-.08],dist:[4.81,3.86],noFit:true},
    {pitch:.101,yaw:0,target:[.60,.71,-.07],dist:[4.47,3.56],noFit:true}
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
    const dawn=painted(288,288,ctx=>{
      const g=ctx.createRadialGradient(144,144,28,144,144,143);
      g.addColorStop(0,'#fff1b2');g.addColorStop(.46,'#ffce77');
      g.addColorStop(.475,'#fac370');g.addColorStop(.49,'rgba(251,203,123,.44)');
      g.addColorStop(1,'rgba(255,223,149,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,288,288);
    });
    const sun=new T.Mesh(new T.PlaneGeometry(.67,.67),new T.MeshBasicMaterial({
      map:dawn,transparent:true,depthWrite:false,toneMapped:false}));
    sun.name='rising-sun';sun.position.set(.47,1.33,.018);layers[0].mesh.parent.add(sun);
    const shimmer=waves(stage,'rgba(255,221,120,.68)');
    const foliage=[];
    for(let row=0;row<5;row++){
      const count=8-row;
      for(let i=0;i<count;i++){
        const phase=i*1.87+row*2.56;
        const x=-1.28+(i+.21*(row%2))*2.54/(count-.65)+Math.sin(phase)*.074;
        const y=1.01-row*.141+.035*Math.sin(phase*.87);
        const size=(.18+row*.102)*(.86+.27*Math.sin(phase*.57));
        const stand=new T.Group();
        stand.position.set(x,y,-.085+row*.059+i*.001);
        stage.add(stand);
        const h=.09+row*.043;
        const stem=paper('stem',.013+row*.004,h,76);
        stem.material.color.setHex(0x8eb477);
        stem.position.set(0,h/2,-.036);
        stand.add(stem);
        const joint=new T.Group();
        joint.name='leaf-joint';joint.position.set(0,h-.017,.036);stand.add(joint);
        const leaf=paper('leaf_alt',size,size*(.49+.045*(i%3)),625);
        leaf.scale.x=i%2?-1:1;
        leaf.position.set(0,size*.080,0);joint.add(leaf);
        leaf.material.color.setHex([0xc4efb5,0xfffdeb,0xcceaa8,0xefffc4][(i+row)%4]);
        foliage.push({stand,joint,phase,row,i});
      }
    }
    const flowers=[
      [-.82,.45,.27,.39,1],[-.33,.37,.32,.52,2],[.21,.43,.29,.49,0],
      [.68,.39,.40,.54,3],[1.14,.53,.28,.37,4],[.23,.71,.12,.28,5],[-.46,.72,.10,.27,6]
    ].map(([x,y,z,size,index])=>{
      const stalk=new T.Group();
      stalk.name='flower';stalk.position.set(x,y,z);stage.add(stalk);
      const stemH=size*.61;
      const stem=paper('stem',size*.095,stemH,76);
      stem.position.set(0,stemH/2,0);stalk.add(stem);
      const cradle=new T.Group();
      cradle.position.set(0,stemH-.022,.021);stalk.add(cradle);
      const core=paper('heart',size*.44,size*.25,460);
      core.position.set(0,size*.095,.055);cradle.add(core);
      const petals=[[-1.17,.93,-.024],[1.17,.93,-.022],[-.70,1.03,-.016],
        [.70,1.03,-.014],[-.37,1.10,-.031],[.35,1.14,-.032],[0,1.20,-.042]].map(([theta,factor,back],n)=>{
        const joint=new T.Group();joint.name='petal-joint';
        joint.position.set((n%2?.011:-.011)*size,size*.025,back);
        cradle.add(joint);
        const h=size*.55*factor;
        const m=paper('petal',size*.26*factor,h,490);
        m.geometry.translate(0,h*.43,0);joint.add(m);
        m.material.color.setHex([0xfce8da,0xffd8df,0xfff0e0,0xffcecf,0xfff0eb,0xf9c9d5,0xffe6db][n]);
        return {joint,theta,n};
      });
      return {stalk,cradle,core,petals,index};
    });
    return (act,t)=>{
      const sweep=act===1?lerp(.137,-.114,ease(t,.20,4.62)):0;
      layers[0].mesh.position.x=sweep;
      layers[1].mesh.position.x=sweep*1.15;
      sun.position.x=.47+sweep;
      sun.position.y=act===0?lerp(1.02,1.57,ease(t,.30,3.55)):1.57;
      sun.material.opacity=act===0?lerp(.55,1,ease(t,.30,2.3)):.90;
      shimmer(t,[.57,.98,.47,.59][act],act===1?-.22+sweep:.13);
      for(const {stand,joint,phase,row,i} of foliage){
        const turn=act===2?ease(t,.25+row*.66+i*.045,1.53+row*.67+i*.045):1;
        stand.visible=act>=2||row<2||(act===1&&row<3&&i%2===0);
        stand.scale.set(lerp(.50,1,turn),lerp(.035,1,turn),1);
        joint.rotation.x=(1-turn)*.39+.10*Math.sin(t*2.04+phase);
        joint.rotation.y=.12*Math.sin(t*1.64+phase);
        joint.rotation.z=.045*Math.sin(t*1.9+phase);
      }
      for(const {stalk,cradle,core,petals,index} of flowers){
        const begin=.28+index*.47;
        const open=ease(t,begin,begin+1.47);
        stalk.visible=act===3;
        stalk.rotation.z=.026*Math.sin(t*1.74+index);
        cradle.scale.setScalar(.88+.12*open);
        core.scale.setScalar(.54+.46*open);
        core.material.color.setRGB(1,.82+.18*open,.64+.36*open);
        for(const {joint,theta,n} of petals){
          joint.rotation.z=theta*(.15+open*.85)+.026*open*Math.sin(t*2.1+n);
          joint.rotation.x=(1-open)*(.23+(n%2)*.25);
        }
      }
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

