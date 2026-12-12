/* 纸上山河 · 四年级上 · 别董大 */
(function(){
  const ASSETS={
  "base": "./poems/biedongda/assets/base.webp",
  "mid": "./poems/biedongda/assets/mid.webp",
  "sender": "./poems/biedongda/assets/sender.webp",
  "traveler": "./poems/biedongda/assets/traveler.webp",
  "traveler_wave": "./poems/biedongda/assets/traveler_wave.webp",
  "goose_body": "./poems/biedongda/assets/goose_body.webp",
  "goose_wing": "./poems/biedongda/assets/goose_wing.webp"
};
  const VOICES={
  "别董大。高适。": "./poems/biedongda/voice/title.mp3",
  "千里黄云白日曛": "./poems/biedongda/voice/line1.mp3",
  "北风吹雁雪纷纷": "./poems/biedongda/voice/line2.mp3",
  "莫愁前路无知己": "./poems/biedongda/voice/line3.mp3",
  "天下谁人不识君？": "./poems/biedongda/voice/line4.mp3",
  "千里黄云白日曛。黄云铺满天空，太阳昏昏的。": "./poems/biedongda/voice/act1.mp3",
  "北风吹雁雪纷纷。北风吹过，大雁飞斜了，雪也落了下来。": "./poems/biedongda/voice/act2.mp3",
  "莫愁前路无知己。高适劝董大别担心，往前走，也会遇到懂你的好朋友。": "./poems/biedongda/voice/act3.mp3",
  "天下谁人不识君？高适豪迈地夸董大，你这么有才华，天下有谁不认识你呢？": "./poems/biedongda/voice/act4.mp3",
  "黄灰云从远处飘过，太阳有点昏暗，路还向远方伸。": "./poems/biedongda/voice/tour1.mp3",
  "几只大雁一前一后飞过，雪被北风吹得斜斜的。": "./poems/biedongda/voice/tour2.mp3",
  "他们面对面停下。高适抬手作别，董大也抬手回应他。": "./poems/biedongda/voice/tour3.mp3",
  "高适宽慰董大，别担心前路没有知心朋友。你这么有才华，天下有谁不认识你呢？": "./poems/biedongda/voice/tour4.mp3"
};
  const INFO={
  "id": "biedongda",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "别董大",
  "author": "高适",
  "seal": "高",
  "lines": [
    "千里黄云白日曛",
    "北风吹雁雪纷纷",
    "莫愁前路无知己",
    "天下谁人不识君？"
  ]
};
  const SAYS=[
  "千里黄云白日曛。黄云铺满天空，太阳昏昏的。",
  "北风吹雁雪纷纷。北风吹过，大雁飞斜了，雪也落了下来。",
  "莫愁前路无知己。高适劝董大别担心，往前走，也会遇到懂你的好朋友。",
  "天下谁人不识君？高适豪迈地夸董大，你这么有才华，天下有谁不认识你呢？"
];
  const STOPS=[
  [
    "cloud",
    "黄云挡住了太阳",
    "黄灰云从远处飘过，太阳有点昏暗，路还向远方伸。"
  ],
  [
    "snow",
    "风吹着大雁和雪",
    "几只大雁一前一后飞过，雪被北风吹得斜斜的。"
  ],
  [
    "farewell",
    "高适抬手送朋友",
    "他们面对面停下。高适抬手作别，董大也抬手回应他。"
  ],
  [
    "wave",
    "天下有谁不认识你",
    "高适宽慰董大，别担心前路没有知心朋友。你这么有才华，天下有谁不认识你呢？"
  ]
];
  const PIECES={
    sender:[125, 14, 510, 553, 317, 551],
    traveler:[941, 32, 1330, 564, 1135, 562],
    traveler_wave:[973, 36, 1161, 228, 1124, 162],
    goose_body:[144, 768, 634, 936, 402, 856],
    goose_wing:[147, 553, 450, 898, 335, 819],
  };
  const MID='mid',GROUND=["#aa9e88", "#a6937d", "#8a8073"];
  const POINTS=[[-0.33, 1.24, 0.35], [0.45, 1.12, 0.32], [0.12, 0.66, 0.36], [0.83, 0.62, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.03,0.81,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.21,0.83,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.39,0.73,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.51,0.72,-.08],dist:[4.71,3.84],noFit:true},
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
    function prop(key,unit,x,y,z=.13){
      const root=group(x,y,z);
      joint(root,key,unit,...PIECES[key].slice(4),.006);
      return root;
    }
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
    }
    function disc(w,inside,outside){
      return decoration(w,w,ctx=>{
        const glow=ctx.createRadialGradient(96,96,30,96,96,96);
        glow.addColorStop(0,inside);glow.addColorStop(.40,inside);glow.addColorStop(1,'transparent');
        ctx.fillStyle=glow;ctx.fillRect(0,0,192,192);
        const fill=ctx.createLinearGradient(64,59,126,133);
        fill.addColorStop(0,inside);fill.addColorStop(1,outside);
        ctx.fillStyle=fill;ctx.beginPath();ctx.arc(96,96,47,0,Math.PI*2);ctx.fill();
      });
    }
    const sun=disc(.53,'#e9d7b7','#c6ad83');
    const cloud=softOval(1.95,.59,'rgba(183,147,85,.61)');
    const sender=prop('sender',.00107,472,929,.183);
    shadow(sender,.31);
    const friend=group(743,909,.151);
    const anchor=PIECES.traveler.slice(4);
    const wave=joint(friend,'traveler_wave',.00105,...anchor,-.017);
    joint(friend,'traveler',.00105,...anchor,.005);
    shadow(friend,.33);
    const geese=Array.from({length:5},(_,i)=>{
      const r=group(768,512,.14+i*.02);
      const s=.00104-i*.00012;
      const anchor=PIECES.goose_body.slice(4);
      const wing=joint(r,'goose_wing',s,...anchor,-.016);
      joint(r,'goose_body',s,...anchor,.008);
      return {r,wing};
    });
    const flakes=Array.from({length:37},(_,i)=>softOval(.019+i%4*.009,.022+i%4*.007,'rgba(239,241,230,.85)'));
    return (act,t)=>{
      const haze=act===0?ease(t,.21,4.51):1;
      place(sun,412,208,.086);sun.material.opacity=lerp(.82,.38,haze);
      place(cloud,lerp(593,392,ease(t,.14,4.78)),205,.106);cloud.material.opacity=.42+.39*haze;
      flakes.forEach((m,i)=>{
        const u=(t*.21+i*.372)%1;
        m.visible=act>0;
        place(m,((i*127+u*391)%1619)-46,136+u*853,.213);
        m.material.opacity=Math.sin(Math.PI*u)*(act===1?.75:.33);
      });
      geese.forEach(({r,wing},i)=>{
        const u=ease(t,.13+i*.34,4.95+i*.31);
        r.visible=act===1;
        place(r,123+i*77+u*1148,407-i*22-u*192+25*Math.sin(u*9+i),.155+i*.015);
        r.rotation.z=.11+.083*Math.sin(t*3.13+i);
        const beat=Math.sin(t*9.2+i*.81);
        wing.rotation.x=beat*.94;wing.rotation.z=beat*.25;
      });
      sender.visible=friend.visible=act>=2;
      const meet=act===2?ease(t,.22,1.82):1;
      const go=act===3?ease(t,.32,5.66):0;
      place(sender,473,931,.178);
      sender.rotation.z=act===2?-.094*meet+.022*Math.sin(t*3):-.065;
      place(friend,act===3?lerp(749,1280,go):lerp(823,749,meet),
        act===3?lerp(909,655,go)-8*Math.abs(Math.sin(t*6.71)):909,.152-.033*go);
      friend.scale.setScalar(lerp(1,.39,go));
      friend.rotation.y=act===2?.55*(1-meet):.33*Math.sin(Math.PI*go);
      friend.rotation.z=act===3?.068*Math.sin(t*7.4):.071*meet;
      wave.rotation.z=.20*Math.sin(t*5.9)*(act===2?meet:.55+go*.45);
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

