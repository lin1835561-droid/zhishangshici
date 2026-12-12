/* 纸上山河 · 五年级上 · 己亥杂诗 */
(function(){
  const ASSETS={
  "base": "./poems/jihazaishi/assets/base.webp",
  "mid": "./poems/jihazaishi/assets/mid.webp",
  "horses": "./poems/jihazaishi/assets/horses.webp",
  "heaven": "./poems/jihazaishi/assets/heaven.webp",
  "scholar": "./poems/jihazaishi/assets/scholar.webp",
  "artisan": "./poems/jihazaishi/assets/artisan.webp",
  "attendant": "./poems/jihazaishi/assets/attendant.webp",
  "cloud": "./poems/jihazaishi/assets/cloud.webp",
  "nine_provinces": "./poems/jihazaishi/assets/nine_provinces.webp"
};
  const VOICES={
  "己亥杂诗。龚自珍。": "./poems/jihazaishi/voice/title.mp3",
  "九州生气恃风雷": "./poems/jihazaishi/voice/line1.mp3",
  "万马齐喑究可哀": "./poems/jihazaishi/voice/line2.mp3",
  "我劝天公重抖擞": "./poems/jihazaishi/voice/line3.mp3",
  "不拘一格降人材": "./poems/jihazaishi/voice/line4.mp3",
  "九州生气恃风雷。要让天下恢复生气，需要像风雷一样有力的变革。": "./poems/jihazaishi/voice/act1.mp3",
  "万马齐喑究可哀。万马都一声不吭，好比有本领有想法的人都受压抑，叫人痛心。": "./poems/jihazaishi/voice/act2.mp3",
  "我劝天公重抖擞。诗人盼老天重新振作起来，打开沉闷的局面。": "./poems/jihazaishi/voice/act3.mp3",
  "不拘一格降人材。愿不同出身、不同本领的人都能有机会施展才干。": "./poems/jihazaishi/voice/act4.mp3",
  "恃是依靠。风雷是比喻，指能够打破沉闷局面的变革。": "./poems/jihazaishi/voice/tour1.mp3",
  "喑是不出声。诗人借万马不鸣，说当时有本领的人难以说话、难以施展。": "./poems/jihazaishi/voice/tour2.mp3",
  "“重”读“重新”的“重”。抖擞就是振作起来。诗人向天公说出自己的愿望，希望大家重新振作。": "./poems/jihazaishi/voice/tour3.mp3",
  "人材是教材里的写法。不拘一格，就是别拿同一种标准把有本领的人都挡在外面。": "./poems/jihazaishi/voice/tour4.mp3"
};
  const INFO={
  "id": "jihazaishi",
  "title": "己亥杂诗",
  "author": "龚自珍",
  "seal": "龚",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "九州生气恃风雷",
    "万马齐喑究可哀",
    "我劝天公重抖擞",
    "不拘一格降人材"
  ]
};
  const CUES=[
  "九州生气恃风雷",
  "万马齐喑究可哀",
  "我劝天公重抖擞",
  "不拘一格降人材"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "九州生气恃风雷。要让天下恢复生气，需要像风雷一样有力的变革。",
  "万马齐喑究可哀。万马都一声不吭，好比有本领有想法的人都受压抑，叫人痛心。",
  "我劝天公重抖擞。诗人盼老天重新振作起来，打开沉闷的局面。",
  "不拘一格降人材。愿不同出身、不同本领的人都能有机会施展才干。"
];
  const STOPS=[
  [
    "act1",
    "阴云里的一道风雷",
    "恃是依靠。风雷是比喻，指能够打破沉闷局面的变革。"
  ],
  [
    "act2",
    "众马默默站着",
    "喑是不出声。诗人借万马不鸣，说当时有本领的人难以说话、难以施展。"
  ],
  [
    "act3",
    "云中振袖，云层打开",
    "“重”读“重新”的“重”。抖擞就是振作起来。诗人向天公说出自己的愿望，希望大家重新振作。"
  ],
  [
    "act4",
    "不同本领的人走到一起",
    "人材是教材里的写法。不拘一格，就是别拿同一种标准把有本领的人都挡在外面。"
  ]
];
  const GROUND=[
  "#87938f",
  "#63787f",
  "#455a6b"
];
  const PIECES={
  "horses": [
    11,
    136,
    508,
    401,
    260,
    393
  ],
  "heaven": [
    551,
    30,
    981,
    479,
    766,
    466
  ],
  "scholar": [
    1165,
    15,
    1390,
    489,
    1278,
    475
  ],
  "artisan": [
    154,
    519,
    381,
    1007,
    268,
    992
  ],
  "attendant": [
    654,
    520,
    1024,
    1007,
    839,
    992
  ],
  "cloud": [
    1024,
    572,
    1531,
    941,
    1278,
    760
  ],
  "nine_provinces": [
    10,
    74,
    897,
    542,
    453,
    535
  ]
};
  const POINTS=[
  [
    0.032,
    1.062,
    0.32
  ],
  [
    0.149,
    0.566,
    0.32
  ],
  [
    0.147,
    1.213,
    0.32
  ],
  [
    0.251,
    0.524,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.125,yaw:0.032,target:[0.398,0.907,-.08],dist:[7.5,6.56],noFit:true},
    {pitch:0.187,yaw:-0.021,target:[0.463,0.700,-.08],dist:[6.4,5.46],noFit:true},
    {pitch:0.096,yaw:0.041,target:[0.461,0.970,-.08],dist:[5.51,4.57],noFit:true},
    {pitch:0.148,yaw:0.051,target:[0.519,0.683,-.08],dist:[4.69,3.75],noFit:true},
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
    const clouds=Array.from({length:3},(_,i)=>model('cloud',1.31+i*.22,331+i*431,368,.147+i*.008));
    const land=model('nine_provinces',1.90,748,881,.184);
    const horses=[model('horses',.98,460,836,.18),model('horses',.77,980,798,.169)];
    const sovereign=model('heaven',1.04,778,677,.22);
    const people=['scholar','artisan','attendant'].map((k,i)=>model(k,.38+i*.035,590+i*230,806,.231+i*.008));
    const stroke=trail([[861,154],[836,253],[875,263],[798,398],[828,412],[728,561]],'rgba(255,236,169,.98)',.025);
    const flash=sceneLight(781,440,1.9,1.43,'rgba(255,230,155,.54)');
    const dark=tint('rgba(24,33,54,.57)');
    return (a,t)=>{
      const strike=a===0?Math.pow(Math.max(0,Math.sin((t-.24)*2.8)),15):0;
      const clear=a===2?ease(t,1.02,3.72):a===3?1:0;
      clouds.forEach((m,i)=>propAt(m,321+i*431+((i-1)*290)*clear,
        364-i%2*46-88*clear+14*Math.sin(t+i),a!==1,.03*Math.sin(t*2+i)));
      propAt(land,778,886-9*strike,a===0,.020*strike);
      stroke(t,a===0?.21+strike*.69:0);flash.material.opacity=a===0?.6*strike:a>=2?.46*clear:0;
      horses.forEach((m,i)=>propAt(m,490+i*532,827-i*55,a===1,.007*Math.sin(t*2+i)));
      propAt(sovereign,754,710-55*clear,a===2&&t>.45,
        .062*Math.sin(Math.PI*clear),.77+.23*clear);
      people.forEach((m,i)=>{
        const u=ease(t,.36+i*.53,3.85+i*.48);
        propAt(m,lerp(486+i*251,592+i*243,u),lerp(865-i*12,904-i*24,u)-
          5*Math.abs(Math.sin(t*8.2+i))*(1-u),a===3&&u>.03,.014*Math.sin(t*6)*(1-u),.64+.36*u);
      });
      dark.material.opacity=a===1?.63:a===0?.52:a===2?.51-.31*clear:.15;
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

