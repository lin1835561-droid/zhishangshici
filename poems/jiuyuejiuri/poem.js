/* 纸上山河 · 三年级下 · 九月九日忆山东兄弟 */
(function(){
  const ASSETS={
  "base": "./poems/jiuyuejiuri/assets/base.webp",
  "mid": "./poems/jiuyuejiuri/assets/mid.webp",
  "mountain": "./poems/jiuyuejiuri/assets/mountain.webp",
  "poet": "./poems/jiuyuejiuri/assets/poet.webp",
  "climber": "./poems/jiuyuejiuri/assets/climber.webp",
  "brother_a": "./poems/jiuyuejiuri/assets/brother_a.webp",
  "brother_b": "./poems/jiuyuejiuri/assets/brother_b.webp",
  "lantern": "./poems/jiuyuejiuri/assets/lantern.webp",
  "summit": "./poems/jiuyuejiuri/assets/summit.webp",
  "poet_holding": "./poems/jiuyuejiuri/assets/poet_holding.webp",
  "festival_pair": "./poems/jiuyuejiuri/assets/festival_pair.webp",
  "family_memory": "./poems/jiuyuejiuri/assets/family_memory.webp"
};
  const VOICES={
  "九月九日忆山东兄弟。王维。": "./poems/jiuyuejiuri/voice/title.mp3",
  "独在异乡为异客": "./poems/jiuyuejiuri/voice/line1.mp3",
  "每逢佳节倍思亲": "./poems/jiuyuejiuri/voice/line2.mp3",
  "遥知兄弟登高处": "./poems/jiuyuejiuri/voice/line3.mp3",
  "遍插茱萸少一人": "./poems/jiuyuejiuri/voice/line4.mp3",
  "独在异乡为异客。在陌生的地方，只有诗人一个人。": "./poems/jiuyuejiuri/voice/act1.mp3",
  "每逢佳节倍思亲。别人牵着手回家，他也好想和家人在一起。": "./poems/jiuyuejiuri/voice/act2.mp3",
  "遥知兄弟登高处。他想，兄弟们正在排队往山上走。": "./poems/jiuyuejiuri/voice/act3.mp3",
  "遍插茱萸少一人。大家戴着茱萸站在一起，就差他一个。": "./poems/jiuyuejiuri/voice/act4.mp3",
  "陌生院子里只有他一个人，远处也没有他的家人。": "./poems/jiuyuejiuri/voice/tour1.mp3",
  "过节了，街坊牵着家人的手回家。诗人把布袋贴在胸前，想起一家人围着桌子吃饭。": "./poems/jiuyuejiuri/voice/tour2.mp3",
  "看思念的云朵里：家里的兄弟排成一队，一步步上山。": "./poems/jiuyuejiuri/voice/tour3.mp3",
  "大家的头上都戴着红红的茱萸，手牵手站成排。这个空位就是留给远方的他。": "./poems/jiuyuejiuri/voice/tour4.mp3"
};
  const INFO={
  "id": "jiuyuejiuri",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "九月九日忆山东兄弟",
  "author": "王维",
  "seal": "王",
  "lines": [
    "独在异乡为异客",
    "每逢佳节倍思亲",
    "遥知兄弟登高处",
    "遍插茱萸少一人"
  ]
};
  const SAYS=[
  "独在异乡为异客。在陌生的地方，只有诗人一个人。",
  "每逢佳节倍思亲。别人牵着手回家，他也好想和家人在一起。",
  "遥知兄弟登高处。他想，兄弟们正在排队往山上走。",
  "遍插茱萸少一人。大家戴着茱萸站在一起，就差他一个。"
];
  const STOPS=[
  [
    "alone",
    "一个人在外地",
    "陌生院子里只有他一个人，远处也没有他的家人。"
  ],
  [
    "think",
    "过节更想家",
    "过节了，街坊牵着家人的手回家。诗人把布袋贴在胸前，想起一家人围着桌子吃饭。"
  ],
  [
    "climb",
    "兄弟们去登高",
    "看思念的云朵里：家里的兄弟排成一队，一步步上山。"
  ],
  [
    "missing",
    "家人给他留了位置",
    "大家的头上都戴着红红的茱萸，手牵手站成排。这个空位就是留给远方的他。"
  ]
];
  const LINE_ORDER=[
  0,
  1,
  2,
  3
];
  const PIECES={
    poet:[275, 18, 549, 485, 412, 482],
    climber:[863, 25, 1255, 481, 1059, 478],
    brother_a:[216, 513, 646, 1000, 431, 997],
    brother_b:[841, 515, 1276, 1000, 1058, 997],
    lantern:[934, 524, 1241, 1007, 1086, 528],
    poet_holding:[100, 88, 430, 910, 265, 908],
    festival_pair:[647, 97, 1456, 917, 1051, 915],
  };
  const MID='mid',GROUND=["#9c8f79", "#8b8e8d", "#777d92"];
  const POINTS=[[-0.38, 0.65, 0.34], [-.31,.80,.31], [0.68, 1.16, 0.32], [0.92, 0.73, 0.38]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.82,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.27,0.79,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.43,0.83,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.58,0.82,-.08],dist:[4.63,3.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[LINE_ORDER[i]],line:LINE_ORDER[i],
    dur:[6.15,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp}){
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
    const traveler=group(520,902,.21);
    const standing=joint(traveler,'poet',.00118,...PIECES.poet.slice(4),0);
    const holding=joint(traveler,'poet_holding',.00099,...PIECES.poet_holding.slice(4),0);
    const neighbors=group(715,963,.143);
    const pair=joint(neighbors,'festival_pair',.00080,...PIECES.festival_pair.slice(4),.008).children[0];
    pair.material.transparent=true;
    pair.material.depthWrite=false;
    pair.renderOrder=3;
    const pairShadow=softOval(.51,.079,'rgba(41,32,24,.47)',neighbors,0);
    pairShadow.position.set(0,-.013,-.015);
    const pathGlow=softOval(.46,.31,'rgba(255,192,86,.54)',neighbors,3);
    pathGlow.position.set(.282,.27,-.005);
    const warm=softOval(.82,.83,'rgba(255,184,82,.62)');
    const lanterns=[group(80,486,.119),group(238,625,.121),group(1319,570,.123)].map((mount,i)=>{
      joint(mount,'lantern',.00054,...PIECES.lantern.slice(4),0);
      const g=softOval(.36,.36,'rgba(251,175,71,.48)',mount,2);g.position.set(0,-.07,.013);
      return mount;
    });
    const bits=Array.from({length:19},(_,i)=>paperPetal(.062+(i%4)*.014,['#da743a','#ffc764','#b9563c'][i%3]));
    const thought=group(989,507,.141);
    const scene=paper('mountain',1.92,1.44,1024,true);
    scene.renderOrder=1;thought.add(scene);
    const family=paper('family_memory',2.12,1.45,1080,true);
    family.renderOrder=2;thought.add(family);
    const summit=paper('summit',1.92,1.44,1024,true);
    summit.renderOrder=1;thought.add(summit);
    const hike=[[414,955],[562,926],[752,846],[591,793],[712,743],[876,664],[733,597],[926,521],[1020,486]];
    function trail(u){
      const n=Math.min(hike.length-2,Math.floor(u*(hike.length-1)));
      const f=u*(hike.length-1)-n;
      return hike[n].map((a,i)=>lerp(a,hike[n+1][i],f));
    }
    const wisps=[softOval(.09,.09,'rgba(252,226,162,.89)'),softOval(.17,.13,'rgba(252,226,162,.78)')];
    const climbers=Array.from({length:3},(_,i)=>{
      const r=new T.Group();thought.add(r);
      const s=[.00053,.00049,.00046][i];
      joint(r,'climber',s,...PIECES.climber.slice(4),.035+i*.01);
      return r;
    });
    const lineup=['brother_a','brother_b','brother_a'].map((key,i)=>{
      const r=new T.Group();thought.add(r);
      r.position.set(-.54+i*.339,-.064,.05+i*.006);
      joint(r,key,.00069,...PIECES[key].slice(4),0);
      return r;
    });
    const empty=decoration(.238,.42,ctx=>{
      ctx.strokeStyle='rgba(252,240,184,.98)';ctx.lineWidth=7;ctx.setLineDash([12,10]);
      ctx.beginPath();ctx.roundRect(19,8,153,174,29);ctx.stroke();
    },thought,6);
    empty.position.set(.50,.14,.062);
    return (act,t)=>{
      traveler.visible=true;
      const together=act===1;
      const embrace=together?ease(t,1.06,1.96):0;
      standing.scale.setScalar(together?1.46:1);
      standing.visible=!together||embrace<.35;
      holding.visible=together&&embrace>=.35;
      traveler.rotation.z=together?-.076*embrace:.012*Math.sin(t*2.1);
      traveler.scale.setScalar(act>1?.80:together?1.07:1);
      place(traveler,act>1?362:together?463:534,act>1?899:together?949:906,.211);

      const home=ease(t,.28,3.27);
      const doorway=1-ease(t,2.45,3.16);
      neighbors.visible=together&&doorway>.005;
      pair.material.opacity=doorway;
      pairShadow.material.opacity=.68*doorway;
      const stride=(1-ease(t,2.54,3.16))*Math.sin(t*8.2);
      place(neighbors,lerp(704,1282,home),lerp(989,868,home)-6*Math.abs(stride),.175-.093*home);
      neighbors.scale.setScalar(lerp(1,.70,home));
      neighbors.rotation.z=.043*stride;
      pathGlow.material.opacity=doorway*(.46+.21*Math.sin(t*6.3));
      place(warm,227,640,.124);
      warm.material.opacity=act===0?.13:act===1?.71:.58;
      lanterns.forEach((r,i)=>{
        r.visible=act>=1;r.rotation.z=.08*Math.sin(t*2.4+i);
      });
      bits.forEach((b,i)=>{
        const u=((t*.31+i*.083)%1+1)%1;
        b.visible=act===1;
        place(b,68+i*39+u*520,202+u*600+57*Math.cos(i*7),.220);
        b.rotation.z=4*u+i;
        b.material.opacity=Math.sin(Math.PI*u);
      });
      const show=act===0?0:together?ease(t,1.68,3.48):1;
      thought.visible=show>.008;
      thought.scale.setScalar(lerp(together?.70:.37,.92,show));
      place(thought,together?1041:1039,together?482:511,.150);
      family.visible=together;family.material.opacity=show;
      scene.visible=act===2;scene.material.opacity=1;
      summit.visible=act===3;
      wisps.forEach((p,i)=>{
        p.visible=show>.001;
        place(p,together?579+i*77:570+i*82,together?633-i*65:530-i*71,.193);
        p.material.opacity=.81*show;
      });
      climbers.forEach((r,i)=>{
        const u=clamp((t-.72*i)/5.46,0,1);
        r.visible=act===2;
        const [x,y]=trail(u);
        r.position.set((x/1254-.5)*1.92,(.5-(y-156)/907)*1.44+.011*Math.abs(Math.sin(t*10+i)),.107+i*.012);
        r.rotation.z=.047*Math.sin(t*9+i);
        r.scale.setScalar(lerp(1,.82,u));
      });
      lineup.forEach((r,i)=>{
        r.visible=act===3;
        r.position.y=-.059+.008*Math.sin(t*2.3+i*.84);
      });
      empty.visible=act===3&&t>.6;
      empty.material.opacity=ease(t,.60,1.63)*(.67+.27*(.5+.5*Math.sin(t*3.5)));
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

