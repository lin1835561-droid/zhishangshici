/* 纸上山河 · 三年级下 · 绝句（迟日江山丽） */
(function(){
  const ASSETS={
  "base": "./poems/jueju_chiri/assets/base.webp",
  "mid": "./poems/jueju_chiri/assets/mid.webp",
  "flowers": "./poems/jueju_chiri/assets/flowers.webp",
  "swallow_body": "./poems/jueju_chiri/assets/swallow_body.webp",
  "swallow_wing": "./poems/jueju_chiri/assets/swallow_wing.webp",
  "swallow_tail": "./poems/jueju_chiri/assets/swallow_tail.webp",
  "drake_body": "./poems/jueju_chiri/assets/drake_body.webp",
  "drake_head": "./poems/jueju_chiri/assets/drake_head.webp",
  "drake_tail": "./poems/jueju_chiri/assets/drake_tail.webp",
  "hen_body": "./poems/jueju_chiri/assets/hen_body.webp",
  "hen_head": "./poems/jueju_chiri/assets/hen_head.webp",
  "hen_tail": "./poems/jueju_chiri/assets/hen_tail.webp",
  "sand": "./poems/jueju_chiri/assets/sand.webp"
};
  const VOICES={
  "绝句，迟日江山丽。杜甫。": "./poems/jueju_chiri/voice/title.mp3",
  "迟日江山丽": "./poems/jueju_chiri/voice/line1.mp3",
  "春风花草香": "./poems/jueju_chiri/voice/line2.mp3",
  "泥融飞燕子": "./poems/jueju_chiri/voice/line3.mp3",
  "沙暖睡鸳鸯": "./poems/jueju_chiri/voice/line4.mp3",
  "迟日江山丽。暖暖的春阳升起来，照亮青山和江水。": "./poems/jueju_chiri/voice/act1.mp3",
  "春风花草香。春风吹过，花草摇一摇，香气飘来啦。": "./poems/jueju_chiri/voice/act2.mp3",
  "泥融飞燕子。泥巴变软了。小燕子飞下来，衔起一口泥。": "./poems/jueju_chiri/voice/act3.mp3",
  "沙暖睡鸳鸯。沙滩晒暖了。鸳鸯挨在一起睡着啦。": "./poems/jueju_chiri/voice/act4.mp3",
  "太阳越升越高，山和江水都亮了。": "./poems/jueju_chiri/voice/tour1.mp3",
  "看花草朝同一个方向轻摇，花瓣也被吹起来了。": "./poems/jueju_chiri/voice/tour2.mp3",
  "燕子贴着岸飞，低头衔一口软泥，飞上去筑窝。": "./poems/jueju_chiri/voice/tour3.mp3",
  "两只鸳鸯在暖暖的沙滩上挨着，闭眼打盹。": "./poems/jueju_chiri/voice/tour4.mp3"
};
  const INFO={
  "id": "jueju_chiri",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "绝句（迟日江山丽）",
  "author": "杜甫",
  "seal": "杜",
  "lines": [
    "迟日江山丽",
    "春风花草香",
    "泥融飞燕子",
    "沙暖睡鸳鸯"
  ]
};
  const SAYS=[
  "迟日江山丽。暖暖的春阳升起来，照亮青山和江水。",
  "春风花草香。春风吹过，花草摇一摇，香气飘来啦。",
  "泥融飞燕子。泥巴变软了。小燕子飞下来，衔起一口泥。",
  "沙暖睡鸳鸯。沙滩晒暖了。鸳鸯挨在一起睡着啦。"
];
  const STOPS=[
  [
    "sun",
    "春阳照亮江山",
    "太阳越升越高，山和江水都亮了。"
  ],
  [
    "breeze",
    "风吹香花草",
    "看花草朝同一个方向轻摇，花瓣也被吹起来了。"
  ],
  [
    "swallow",
    "燕子衔泥",
    "燕子贴着岸飞，低头衔一口软泥，飞上去筑窝。"
  ],
  [
    "ducks",
    "鸳鸯睡暖沙",
    "两只鸳鸯在暖暖的沙滩上挨着，闭眼打盹。"
  ]
];
  const PIECES={
    swallow_body:[319, 274, 691, 421, 485, 369],
    swallow_wing:[72, 22, 618, 361, 479, 317],
    swallow_tail:[72, 319, 411, 457, 363, 370],
    drake_body:[147, 637, 686, 978, 420, 936],
    drake_head:[296, 616, 677, 862, 543, 770],
    drake_tail:[28, 741, 276, 967, 200, 845],
    hen_body:[868, 719, 1395, 978, 1192, 938],
    hen_head:[883, 651, 1199, 859, 1065, 778],
    hen_tail:[1279, 754, 1507, 959, 1373, 841],
  };
  const MID='mid',GROUND=["#a1ae89", "#809e82", "#8aa487"];
  const POINTS=[[0.25, 1.35, 0.28], [-0.77, 0.65, 0.33], [0.18, 0.56, 0.33], [0.86, 0.62, 0.33]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.85,-.08],dist:[5.66,4.8],noFit:true},
    {pitch:0.125,yaw:0,target:[0.15,0.79,-.08],dist:[5.23,4.39],noFit:true},
    {pitch:0.117,yaw:0,target:[0.27,0.76,-.08],dist:[4.83,4.02],noFit:true},
    {pitch:0.107,yaw:0,target:[0.56,0.74,-.08],dist:[4.48,3.75],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp}){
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
    function sunlight(w,h){
      const sun=decoration(w,h,ctx=>{
        const glow=ctx.createRadialGradient(96,96,3,96,96,95);
        glow.addColorStop(0,'rgba(255,244,179,1)');
        glow.addColorStop(.38,'rgba(255,232,129,.64)');
        glow.addColorStop(1,'rgba(255,235,154,0)');
        ctx.fillStyle=glow;ctx.fillRect(0,0,192,192);
        const fill=ctx.createLinearGradient(66,60,117,127);
        fill.addColorStop(0,'#fff4ad');fill.addColorStop(1,'#f6ba45');
        ctx.fillStyle=fill;ctx.strokeStyle='#ffe59c';ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(96,96,38,0,dot);ctx.fill();ctx.stroke();
      });
      return sun;
    }
    const sun=sunlight(.91,.91);
    const light=softOval(2.5,1.2,'rgba(255,225,123,.45)');
    light.position.set(.12,.86,.018);
    const reflect=waves(stage,'rgba(255,236,156,.79)');
    const blossoms=paper('flowers',W,H,1536,true);
    blossoms.position.set(0,H/2,.028);
    blossoms.renderOrder=0;
    stage.add(blossoms);
    const petals=Array.from({length:24},(_,i)=>decoration(.082,.067,ctx=>{
      ctx.fillStyle=['#fce1df','#fda6b1','#fff2c6'][i%3];
      ctx.beginPath();ctx.moveTo(45,121);ctx.bezierCurveTo(33,74,96,20,145,43);
      ctx.bezierCurveTo(186,66,119,137,45,121);ctx.fill();
      ctx.strokeStyle='rgba(162,79,72,.28)';ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(56,115);ctx.quadraticCurveTo(91,102,121,66);ctx.stroke();
    }));
    const scent=Array.from({length:2},()=>decoration(.51,.27,ctx=>{
      const g=ctx.createLinearGradient(16,0,176,0);
      g.addColorStop(0,'transparent');g.addColorStop(.4,'rgba(255,246,224,.74)');g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(6,117);
      ctx.bezierCurveTo(75,99,71,40,183,49);
      ctx.bezierCurveTo(88,28,72,78,6,117);ctx.fill();
    }));
    const mudDraw=ctx=>{
      ctx.fillStyle='#8a4e35';ctx.beginPath();
      ctx.moveTo(37,111);ctx.quadraticCurveTo(31,67,91,60);ctx.quadraticCurveTo(126,52,156,94);
      ctx.quadraticCurveTo(175,137,81,139);ctx.quadraticCurveTo(38,147,37,111);ctx.fill();
      ctx.fillStyle='#bb7750';ctx.beginPath();ctx.ellipse(86,83,34,13,-.16,0,dot);ctx.fill();
    };
    const birds=Array.from({length:3},(_,i)=>{
      const r=group(768,512,.14+i*.04);
      const unit=[.00119,.00092,.00069][i];
      const tail=joint(r,'swallow_tail',unit,485,369,-.022);
      const wing=joint(r,'swallow_wing',unit,485,369,-.017);
      joint(r,'swallow_body',unit,485,369,.005);
      const mud=decoration(.083,.065,mudDraw,r,3);
      mud.position.set(203*unit,33*unit,.014);
      const bankMud=decoration(.083,.065,mudDraw);
      return {r,wing,tail,mud,bankMud};
    });
    const sand=paper('sand',1.66,.40,740);
    place(sand,1147,784,.076);
    stage.add(sand);
    const pair=[['drake',1035,757,420,936,.00107],['hen',1285,773,1192,938,.00098]].map(
      ([key,x,y,ax,ay,unit])=>{
        const r=group(x,y,key==='drake'?.146:.167);
        const shadow=softOval(.90,.16,'rgba(118,82,26,.34)',r);
        shadow.position.set(0,-.06,-.025);
        const head=joint(r,key+'_head',unit,ax,ay,-.014);
        const tail=joint(r,key+'_tail',unit,ax,ay,-.024);
        const body=joint(r,key+'_body',unit,ax,ay,.004);
        return {r,head,tail,body};
      });
    return (act,t)=>{
      const rise=act===0?ease(t,.2,4.0):1;
      place(sun,863,lerp(448,166,rise),.042);
      sun.visible=act===0;
      light.material.opacity=act===0?.23+rise*.77:act===3?.64:.32;
      reflect(t,act===0?.28+.56*rise:act===1?.34:.15,.15);
      blossoms.rotation.z=act===1?.015*Math.sin(t*3):0;
      petals.forEach((p,i)=>{
        p.visible=act===1;
        if(!p.visible)return;
        const phase=((t*.36-i*.083)%1+1)%1;
        place(p,80+i*14+phase*830,755-i*8-phase*315+34*Math.sin(phase*8+i),.16);
        p.rotation.z=phase*5.5+i;
        p.material.opacity=Math.sin(Math.PI*phase)*.96;
      });
      scent.forEach((r,i)=>{
        r.visible=act===1;
        const u=(t*.44+i*.51)%1;
        place(r,236+u*421,710-u*202,.120);
        r.material.opacity=Math.sin(Math.PI*u)*.64;
      });
      birds.forEach(({r,wing,tail,mud,bankMud},i)=>{
        const v=clamp((t-i*.68)/4.7,0,1);
        r.visible=act===2&&t>=i*.68;
        const fromX=130+i*58,dipX=527+i*178,endX=1250+i*71;
        const mudY=775+i*46;
        const dip=v<.51?ease(v,.04,.51):1-ease(v,.51,.96);
        const x=v<.51?lerp(fromX,dipX, v/.51):lerp(dipX,endX,(v-.51)/.49);
        place(r,x,lerp(390+i*45,mudY+31,dip),.17+i*.031);
        r.rotation.z=(v<.51?-.20:.25)*Math.sin(Math.PI*v);
        const beat=t*13.2+i*.92;
        wing.rotation.x=.89*Math.sin(beat);
        wing.rotation.z=.18*Math.sin(beat);
        tail.rotation.z=.13*Math.sin(beat-.6);
        bankMud.visible=r.visible&&v<.51;
        place(bankMud,dipX+95,mudY-17,.095);
        mud.visible=v>=.51;
      });
      sand.visible=act===3;
      pair.forEach(({r,head,tail,body},i)=>{
        r.visible=act===3;
        r.scale.y=1+.012*Math.sin(t*1.86+i*.75);
        head.rotation.z=(i===0?-1:1)*.112*(.5+.5*Math.sin(t*2.45+i*.75));
        tail.rotation.z=.035*Math.sin(t*1.86+i);
        body.rotation.z=.008*Math.sin(t*1.86+i);
      });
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

