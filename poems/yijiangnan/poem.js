/* 纸上山河 · 三年级下 · 忆江南 */
(function(){
  const ASSETS={
  "base": "./poems/yijiangnan/assets/base.webp",
  "village": "./poems/yijiangnan/assets/village.webp",

  "bloom": "./poems/yijiangnan/assets/bloom.webp"
};
  const VOICES={
  "忆江南。白居易。": "./poems/yijiangnan/voice/title.mp3",
  "江南好": "./poems/yijiangnan/voice/line1.mp3",
  "风景旧曾谙": "./poems/yijiangnan/voice/line2.mp3",
  "日出江花红胜火": "./poems/yijiangnan/voice/line3.mp3",
  "春来江水绿如蓝": "./poems/yijiangnan/voice/line4.mp3",
  "能不忆江南？": "./poems/yijiangnan/voice/line5.mp3",
  "江南好，风景旧曾谙。小桥、白墙、柳树，是我熟悉的江南。": "./poems/yijiangnan/voice/act1.mp3",
  "日出江花红胜火。太阳一出来，江边的花儿红得像火。": "./poems/yijiangnan/voice/act2.mp3",
  "春来江水绿如蓝。风一吹，江水一层层泛起碧绿的波。": "./poems/yijiangnan/voice/act3.mp3",
  "能不忆江南？这么美的江南，怎能不想念呢？": "./poems/yijiangnan/voice/act4.mp3",
  "小桥、白墙和垂柳，一层层站起来啦。": "./poems/yijiangnan/voice/tour1.mp3",
  "太阳红红的，一照到江边，红花就像小火苗一样亮。": "./poems/yijiangnan/voice/tour2.mp3",
  "春天的江水像蓝草一样碧绿。风一吹，碧绿的水波一层层荡开。": "./poems/yijiangnan/voice/tour3.mp3",
  "再远远看一眼，红花和绿水都在。离开了也会想起这里。": "./poems/yijiangnan/voice/tour4.mp3"
};
  const INFO={
  "id": "yijiangnan",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "忆江南",
  "author": "白居易",
  "seal": "白",
  "lines": [
    "江南好",
    "风景旧曾谙",
    "日出江花红胜火",
    "春来江水绿如蓝",
    "能不忆江南？"
  ]
};
  const SAYS=[
  "江南好，风景旧曾谙。小桥、白墙、柳树，是我熟悉的江南。",
  "日出江花红胜火。太阳一出来，江边的花儿红得像火。",
  "春来江水绿如蓝。风一吹，江水一层层泛起碧绿的波。",
  "能不忆江南？这么美的江南，怎能不想念呢？"
];
  const STOPS=[
  [
    "village",
    "翻开熟悉的江南",
    "小桥、白墙和垂柳，一层层站起来啦。"
  ],
  [
    "sun",
    "太阳照红了江花",
    "太阳红红的，一照到江边，红花就像小火苗一样亮。"
  ],
  [
    "river",
    "看碧绿的春水",
    "春天的江水像蓝草一样碧绿。风一吹，碧绿的水波一层层荡开。"
  ],
  [
    "remember",
    "把江南记在心里",
    "再远远看一眼，红花和绿水都在。离开了也会想起这里。"
  ]
];
  const LINE_ORDER=[
  0,
  2,
  3,
  4
];
  const PIECES={
    bloom:[57, 27, 668, 601, 362, 598],
  };
  const MID='village',GROUND=["#9daa7b", "#75a292", "#61998e"];
  const POINTS=[[0.26, 1.02, 0.33], [0.32, 1.34, 0.34], [0.3, 0.5, 0.32], [0.5, 0.67, 0.37]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.86,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.23,0.82,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.38,0.74,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.51,0.74,-.08],dist:[4.63,3.78],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,clamp,lerp}){
    const dot=2*Math.PI;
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
    function warmSun(w){
      const m=decoration(w,w,ctx=>{
        const spread=ctx.createRadialGradient(96,96,5,96,96,94);
        spread.addColorStop(0,'rgba(250,149,66,1)');
        spread.addColorStop(.4,'rgba(253,162,65,.73)');
        spread.addColorStop(1,'rgba(255,202,95,0)');
        ctx.fillStyle=spread;ctx.fillRect(0,0,192,192);
        const disc=ctx.createLinearGradient(66,55,131,137);
        disc.addColorStop(0,'#fff18c');disc.addColorStop(.44,'#ffa643');disc.addColorStop(1,'#e15932');
        ctx.fillStyle=disc;ctx.strokeStyle='#ffc476';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(96,96,42,0,dot);ctx.fill();ctx.stroke();
      });
      return m;
    }
    const houses=layers[1].mesh;
    const sunrise=warmSun(1.04);
    const colorWash=softOval(2.1,.59,'rgba(255,188,81,.58)');
    place(colorWash,570,697,.076);
    const river=waves(stage,'rgba(131,250,220,.87)');
    const blooms=[[62,974,.00114],[279,948,.00105],[472,985,.00079],[573,958,.00061]].map(([x,y,s],i)=>{
      const g=group(x,y,.109+i*.014);
      joint(g,'bloom',s,...PIECES.bloom.slice(4),.004);
      return g;
    });
    const scrim=decoration(W,H,ctx=>{ctx.fillStyle='rgba(33,65,64,.79)';ctx.fillRect(0,0,192,192);});
    scrim.position.set(0,H/2,.129);
    const memory=new T.Group();stage.add(memory);
    const memoryTint=softOval(2.7,1.9,'rgba(255,210,110,.4)',memory);
    memoryTint.position.set(0,0,-.02);
    const album=decoration(2.27,1.56,ctx=>{
      ctx.fillStyle='#c29354';ctx.beginPath();ctx.roundRect(0,0,192,192,9);ctx.fill();
      ctx.fillStyle='#f8e8bd';ctx.beginPath();ctx.roundRect(3,4,186,185,7);ctx.fill();
      ctx.strokeStyle='#dabe85';ctx.lineWidth=1.4;ctx.stroke();
    },memory);
    album.position.z=-.009;
    const landscape=paper('base',2.12,1.41,1536);memory.add(landscape);
    const sparks=Array.from({length:12},()=>softOval(.085,.085,'rgba(255,230,151,.92)',memory,6));
    return (act,t)=>{
      const open=act===0?ease(t,.1,2.7):1;
      const backdrop=layers[0].mesh;
      backdrop.scale.y=act===0?lerp(.45,1,ease(t,.08,1.88)):1;
      backdrop.position.y=H*backdrop.scale.y/2;
      houses.scale.y=lerp(.32,1,open);houses.position.y=H*houses.scale.y/2;
      scrim.visible=act===3;scrim.material.opacity=ease(t,.17,2.13)*.58;
      const sun=act===1?ease(t,.07,3.7):1;
      place(sunrise,881,lerp(620,177,sun),.030);
      sunrise.visible=act===1;sunrise.material.opacity=lerp(.38,1,sun);
      colorWash.visible=act===1;colorWash.material.opacity=sun;
      blooms.forEach((g,i)=>{
        g.visible=act!==3;
        const u=act===1?ease(t,.32+i*.49,1.55+i*.49):1;
        g.scale.set(.55+.45*u,.36+.64*u,1);
        g.rotation.z=.045*Math.sin(t*2.14+i);
      });
      river(t,act===2?.35+.65*ease(t,.12,4.1):act===1?.41:act===0?.23:0,.18);
      memory.visible=act===3;
      if(memory.visible){
        const u=ease(t,.17,2.48);
        place(memory,899,615,.22);
        memory.scale.setScalar(lerp(1.20,.827,u));
        album.material.opacity=u;memoryTint.material.opacity=.79*u;
        sparks.forEach((p,i)=>{
          const a=t*.31+i*dot/sparks.length;
          p.position.set(1.22*Math.cos(a),.83*Math.sin(a),.016);
          p.material.opacity=u*(.24+.37*(.5+.5*Math.sin(t*2+i)));
        });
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

