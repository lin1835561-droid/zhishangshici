/* 纸上山河 · 五年级上 · 观书有感（其二） */
(function(){
  const ASSETS={
  "base": "./poems/guanshuyougan_2/assets/base.webp",
  "mid": "./poems/guanshuyougan_2/assets/mid.webp",
  "ship": "./poems/guanshuyougan_2/assets/ship.webp",
  "pushers": "./poems/guanshuyougan_2/assets/pushers.webp",
  "reeds": "./poems/guanshuyougan_2/assets/reeds.webp",
  "stake": "./poems/guanshuyougan_2/assets/stake.webp",
  "rock": "./poems/guanshuyougan_2/assets/rock.webp",
  "ripple": "./poems/guanshuyougan_2/assets/ripple.webp"
};
  const VOICES={
  "观书有感（其二）。朱熹。": "./poems/guanshuyougan_2/voice/title.mp3",
  "昨夜江边春水生": "./poems/guanshuyougan_2/voice/line1.mp3",
  "蒙冲巨舰一毛轻": "./poems/guanshuyougan_2/voice/line2.mp3",
  "向来枉费推移力": "./poems/guanshuyougan_2/voice/line3.mp3",
  "此日中流自在行": "./poems/guanshuyougan_2/voice/line4.mp3",
  "昨夜江边春水生。昨夜江边春水涨了，岸边的草被水淹了一截。": "./poems/guanshuyougan_2/voice/act1.mp3",
  "蒙冲巨舰一毛轻。大船浮起来，走得像一根羽毛一样轻快。": "./poems/guanshuyougan_2/voice/act2.mp3",
  "向来枉费推移力。回想从前，水浅时大家使劲推，船也很难挪动。": "./poems/guanshuyougan_2/voice/act3.mp3",
  "此日中流自在行。今天水够深了，大船不用人推，就在江心从容前行。": "./poems/guanshuyougan_2/voice/act4.mp3",
  "水位慢慢爬高。这里写的是春天江水上涨，涨出的深水足以托起大船。": "./poems/guanshuyougan_2/voice/tour1.mp3",
  "蒙冲是一类古代战船。一毛轻是比喻，形容巨船水涨后行得轻快。": "./poems/guanshuyougan_2/voice/tour2.mp3",
  "看人用双手一次又一次推船，船只挪了一点。枉费就是说用力却白费。": "./poems/guanshuyougan_2/voice/tour3.mp3",
  "水深了，巨船自然行得动。朱熹借这个变化告诉人，读书的工夫积累够了，难处会变得从容。": "./poems/guanshuyougan_2/voice/tour4.mp3"
};
  const INFO={
  "id": "guanshuyougan_2",
  "title": "观书有感（其二）",
  "author": "朱熹",
  "seal": "朱",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "昨夜江边春水生",
    "蒙冲巨舰一毛轻",
    "向来枉费推移力",
    "此日中流自在行"
  ]
};
  const CUES=[
  "昨夜江边春水生",
  "蒙冲巨舰一毛轻",
  "向来枉费推移力",
  "此日中流自在行"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "昨夜江边春水生。昨夜江边春水涨了，岸边的草被水淹了一截。",
  "蒙冲巨舰一毛轻。大船浮起来，走得像一根羽毛一样轻快。",
  "向来枉费推移力。回想从前，水浅时大家使劲推，船也很难挪动。",
  "此日中流自在行。今天水够深了，大船不用人推，就在江心从容前行。"
];
  const STOPS=[
  [
    "act1",
    "看木桩和岸草上的水位",
    "水位慢慢爬高。这里写的是春天江水上涨，涨出的深水足以托起大船。"
  ],
  [
    "act2",
    "看大船怎样浮起来",
    "蒙冲是一类古代战船。一毛轻是比喻，形容巨船水涨后行得轻快。"
  ],
  [
    "act3",
    "回想众人推不动的旧情形",
    "看人用双手一次又一次推船，船只挪了一点。枉费就是说用力却白费。"
  ],
  [
    "act4",
    "拉远看船进入江心",
    "水深了，巨船自然行得动。朱熹借这个变化告诉人，读书的工夫积累够了，难处会变得从容。"
  ]
];
  const GROUND=[
  "#7a9894",
  "#62877f",
  "#4a726d"
];
  const PIECES={
  "ship": [
    12,
    118,
    512,
    395,
    247,
    365
  ],
  "pushers": [
    0,
    0,
    444,
    264,
    222,
    259
  ],
  "reeds": [
    1041,
    197,
    1515,
    418,
    1278,
    411
  ],
  "stake": [
    156,
    556,
    359,
    964,
    258,
    952
  ],
  "rock": [
    548,
    731,
    989,
    831,
    768,
    828
  ],
  "ripple": [
    1040,
    709,
    1515,
    843,
    1278,
    777
  ]
};
  const POINTS=[
  [
    -0.245,
    0.424,
    0.32
  ],
  [
    0.09,
    0.791,
    0.32
  ],
  [
    -0.062,
    0.452,
    0.32
  ],
  [
    0.641,
    0.711,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.170,yaw:0.020,target:[0.270,0.800,-.08],dist:[7.13,6.17],noFit:true},
    {pitch:0.120,yaw:0.010,target:[0.290,0.690,-.08],dist:[6.12,5.23],noFit:true},
    {pitch:0.170,yaw:-0.020,target:[-0.180,0.600,-.08],dist:[5.30,4.44],noFit:true},
    {pitch:0.130,yaw:0.035,target:[0.550,0.780,-.08],dist:[4.58,3.83],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,lerp}){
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
    const ship=model('ship',1.69,676,843,.026);
    const waterline=decoration(1.88,.14,ctx=>{
      const fade=ctx.createLinearGradient(0,0,0,192);
      fade.addColorStop(0,'transparent');
      fade.addColorStop(.32,'rgba(143,189,173,.68)');
      fade.addColorStop(.52,'rgba(66,133,118,.85)');
      fade.addColorStop(1,'transparent');
      ctx.fillStyle=fade;
      ctx.fillRect(5,0,182,192);
      ctx.globalCompositeOperation='destination-in';
      const ends=ctx.createLinearGradient(0,0,192,0);
      ends.addColorStop(0,'transparent');
      ends.addColorStop(.10,'#fff');
      ends.addColorStop(.86,'#fff');
      ends.addColorStop(1,'transparent');
      ctx.fillStyle=ends;
      ctx.fillRect(0,0,192,192);
      ctx.globalCompositeOperation='source-over';
      ctx.lineCap='round';
      ctx.strokeStyle='rgba(175,217,201,.57)';
      ctx.lineWidth=3;
      [[18,82,80,81],[95,81,154,80],[147,110,176,109],[6,118,53,116]].forEach(([x1,y1,x2,y2])=>{
        ctx.beginPath();
        ctx.moveTo(x1,y1);
        ctx.lineTo(x2,y2);
        ctx.stroke();
      });
    },ship.node,3);
    waterline.position.set(.035,-.071,.019);
    const pullers=model('pushers',.63,405,911,.21);
    const stake=model('stake',.11,531,858,.203);
    const grasses=Array.from({length:3},(_,i)=>model('reeds',.24,371+i*138,911-i*32,.181));
    const rim=trail([[251,895],[414,880],[604,866],[853,895],[1045,868],[1320,871]],'rgba(159,231,221,.78)',.023);
    const flood=softOval(2.45,.64,'rgba(77,162,151,.72)',stage,1);
    flood.rotation.z=.019;
    const night=tint('rgba(22,37,70,.94)','rgba(24,47,71,.74)');
    const dawn=sceneLight(1043,528,1.58,1.13,'rgba(250,208,133,.49)');
    const memory=tint('rgba(171,114,65,.59)','rgba(111,76,56,.42)');
    const bow=waves(stage,'rgba(180,227,219,.65)');
    return (a,t)=>{
      const rise=a===0?ease(t,.29,4.9):a===1?ease(t,.29,3.13):a===2?0:1;
      const glide=a===3?ease(t,.15,5.67):a===1?.23*ease(t,1.16,5.60):0;
      const shove=a===2?(1+Math.sin(t*6.5))/2:0;
      night.material.opacity=a===0?.94:0;
      memory.material.opacity=a===2?.54:0;
      dawn.material.opacity=a===1||a===3?.48:0;
      propAt(stake,512,866,a<3);
      grasses.forEach((m,i)=>propAt(m,364+i*147,901-34*i,true,.044*Math.sin(t*2+i),
        a===2?1:.90-.22*rise));
      flood.material.opacity=a===0?.28+.68*rise:a===2?.09:.90;
      place(flood,698,1033-131*rise,.208);
      const y=a===0?859:a===1?820-67*rise:a===2?866:544-95*glide;
      propAt(ship, a===3?841+221*glide:a===1?700+405*glide:700,y+6*Math.sin(t*3.3)*rise,
        true,.009*Math.sin(t*2.16)*rise,a===3?.68-.22*glide:1-.27*glide);
      waterline.visible=a===3;
      ship.node.traverse(o=>{
        if(o.isMesh&&o!==waterline) o.material.color.setHex(a===0?0x9daac1:a===2?0xe2c7a2:0xffffff);
      });
      propAt(pullers,195,902,a===2,0,1);
      if(a===2) pullers.node.scale.y=1+.013*shove;
      rim(t,a===0?.58*rise:a===1?.32:0);
      bow(t,a===2?.06:a===3?.36:.22,glide*.61);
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

