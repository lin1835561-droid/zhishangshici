/* 纸上山河 · 六年级上 · 宿建德江 */
(function(){
  const ASSETS={
  "base": "./poems/sujiandejiang/assets/base.webp",
  "mid": "./poems/sujiandejiang/assets/mid.webp",
  "boat": "./poems/sujiandejiang/assets/boat.webp",
  "sad": "./poems/sujiandejiang/assets/sad.webp",
  "pointing": "./poems/sujiandejiang/assets/pointing.webp",
  "mist": "./poems/sujiandejiang/assets/mist.webp",
  "moon": "./poems/sujiandejiang/assets/moon.webp",
  "rope": "./poems/sujiandejiang/assets/rope.webp"
};
  const VOICES={
  "宿建德江。孟浩然。": "./poems/sujiandejiang/voice/title.mp3",
  "移舟泊烟渚": "./poems/sujiandejiang/voice/line1.mp3",
  "日暮客愁新": "./poems/sujiandejiang/voice/line2.mp3",
  "野旷天低树": "./poems/sujiandejiang/voice/line3.mp3",
  "江清月近人": "./poems/sujiandejiang/voice/line4.mp3",
  "移舟泊烟渚。小船慢慢靠向烟雾笼罩的江中沙洲，到了岸边停下来。": "./poems/sujiandejiang/voice/act1.mp3",
  "日暮客愁新。太阳下山了，独坐船头的旅人，又添了思念家乡的愁绪。": "./poems/sujiandejiang/voice/act2.mp3",
  "野旷天低树。远处的野地空旷，天边看起来比远处的树梢还低。": "./poems/sujiandejiang/voice/act3.mp3",
  "江清月近人。江水清清，映出一轮月亮。月影在船边，好像离人很近。": "./poems/sujiandejiang/voice/act4.mp3",
  "渚是水中的小块陆地。傍晚薄雾弥漫，小船在这里过夜。": "./poems/sujiandejiang/voice/tour1.mp3",
  "天色一点点暗下去。船停了，旅人望着暮色，想起了家。": "./poems/sujiandejiang/voice/tour2.mp3",
  "把目光放到最远的一排小树。地势平旷，所以天看起来格外低。": "./poems/sujiandejiang/voice/tour3.mp3",
  "船边近的是水里的倒影。空旷的江上，仿佛只有这一轮明月还陪着旅人。": "./poems/sujiandejiang/voice/tour4.mp3"
};
  const INFO={
  "id": "sujiandejiang",
  "title": "宿建德江",
  "author": "孟浩然",
  "seal": "孟",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "移舟泊烟渚",
    "日暮客愁新",
    "野旷天低树",
    "江清月近人"
  ]
};
  const CUES=[
  "移舟泊烟渚",
  "日暮客愁新",
  "野旷天低树",
  "江清月近人"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "移舟泊烟渚。小船慢慢靠向烟雾笼罩的江中沙洲，到了岸边停下来。",
  "日暮客愁新。太阳下山了，独坐船头的旅人，又添了思念家乡的愁绪。",
  "野旷天低树。远处的野地空旷，天边看起来比远处的树梢还低。",
  "江清月近人。江水清清，映出一轮月亮。月影在船边，好像离人很近。"
];
  const STOPS=[
  [
    "act1",
    "船靠小洲",
    "渚是水中的小块陆地。傍晚薄雾弥漫，小船在这里过夜。"
  ],
  [
    "act2",
    "天暮添愁",
    "天色一点点暗下去。船停了，旅人望着暮色，想起了家。"
  ],
  [
    "act3",
    "旷野接远天",
    "把目光放到最远的一排小树。地势平旷，所以天看起来格外低。"
  ],
  [
    "act4",
    "月影在船边",
    "船边近的是水里的倒影。空旷的江上，仿佛只有这一轮明月还陪着旅人。"
  ]
];
  const GROUND=[
  "#405668",
  "#697d8c",
  "#2a3b50"
];
  const PIECES={
  "boat": [
    36,
    167,
    478,
    374,
    257,
    349
  ],
  "sad": [
    550,
    46,
    946,
    471,
    748,
    458
  ],
  "pointing": [
    1056,
    50,
    1499,
    469,
    1278,
    456
  ],
  "mist": [
    46,
    665,
    477,
    849,
    262,
    759
  ],
  "moon": [
    581,
    571,
    951,
    945,
    766,
    758
  ],
  "rope": [
    1127,
    666,
    1423,
    890,
    1275,
    883
  ]
};
  const POINTS=[
  [
    -0.195,
    0.588,
    0.32
  ],
  [
    -0.187,
    0.695,
    0.32
  ],
  [
    0.187,
    1.1,
    0.32
  ],
  [
    0.078,
    0.526,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.122,yaw:0.032,target:[0.290,0.710,-.08],dist:[6.00,5.06],noFit:true},
    {pitch:0.100,yaw:0.061,target:[0.290,0.754,-.08],dist:[6.35,5.41],noFit:true},
    {pitch:0.086,yaw:-0.026,target:[0.483,0.923,-.08],dist:[6.76,5.82],noFit:true},
    {pitch:0.155,yaw:0.075,target:[0.423,0.684,-.08],dist:[7.18,6.24],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xb6dce7,keyI:.69,keyPos:[2.6,4.7,-.65],hemiSky:0xa3c8d9,hemiGnd:0x414f66,hemiI:.79,fill:0x7facc5,fillI:.28,rim:0xd8ecf2,rimI:.38}};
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function contourRipple(cx,cy,w,h,color){
      const ring=decoration(w,h,ctx=>{
        ctx.strokeStyle=color;ctx.lineWidth=6;
        ctx.beginPath();ctx.ellipse(96,96,84,47,0,0,Math.PI*2);ctx.stroke();
        ctx.globalAlpha=.28;ctx.lineWidth=14;
        ctx.beginPath();ctx.ellipse(96,96,84,47,0,0,Math.PI*2);ctx.stroke();
      },stage,5);
      place(ring,cx,cy,.245);
      return ring;
    }
    const craft=model('boat',.88,708,829,.159);
    const pr=model('sad',.34,681,798,.165);
    const watch=model('pointing',.385,680,795,.166);
    const moon=model('moon',.36,978,323,.125);
    const reflection=sceneLight(831,841,.40,.24,'rgba(236,245,213,.94)');
    const glints=Array.from({length:6},(_,i)=>sceneLight(850,822+i*11,.06+i*.016,.02,'rgba(231,243,219,.74)'));
    const hullWake=contourRipple(597,758,.72,.088,'rgba(175,222,229,.48)');
    const fog=scraps(3,'mist',1.02,.13);
    for(const puff of fog){
      puff.node.traverse(o=>{
        if(o.material){
          o.material.transparent=true;
          o.material.depthWrite=false;
          o.material.alphaTest=.05;
          o.material.opacity=.33;
          o.material.color.setHex(0xb1c3d8);
        }
      });
    }
    const shoreRope=model('rope',.17,587,806,.179);
    const dusk=tint('rgba(35,51,99,.63)','rgba(27,43,66,.22)');
    const wake=waves(stage,'rgba(203,228,230,.46)');
    return (a,t)=>{
      const land=ease(t,.31,4.46), arrive=a===0?land:1, moonup=ease(t,.31,3.47);
      const x=lerp(1016,581,arrive),y=800-73*arrive+4*Math.sin(t*1.8);
      propAt(craft,x,y,a!==2,-.01+.032*Math.sin(t*2.4)*(1-.72*arrive),a===1?1.06:1);
      propAt(pr,x+112,y-36,a===1,.066*Math.sin(t*1.63)-.113*ease(t,.45,2.51));
      propAt(watch,x+108,y-43,a===3,-.076*moonup+.008*Math.sin(t*1.6));
      propAt(shoreRope,416,688-7*land,a===0&&land>.81,-.19*land,.86+land*.13);
      propAt(moon,974,309,a===3);
      reflection.material.opacity=a===3?.28:0;
      place(reflection,897,791,.207);
      glints.forEach((mark,i)=>{
        place(mark,881+i*4+5*Math.sin(t*2+i),766+i*13,.214);
        mark.material.opacity=a===3?.36+.25*Math.sin(t*2.3+i*.78):0;
      });
      hullWake.visible=a!==2;
      hullWake.material.opacity=.28+.10*Math.sin(t*2.2);
      place(hullWake,x,y+5,.186);
      fog.forEach((m,i)=>propAt(m,487+i*232+42*Math.sin(t*.44+i),621+i%2*49,a<2||a===2&&i===0,.021*Math.sin(t*1.1+i)));
      dusk.material.opacity=[.35,.81,.57,.69][a];wake(t,a===0?.32*(1-arrive):a===3?.21:.12,.23);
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

