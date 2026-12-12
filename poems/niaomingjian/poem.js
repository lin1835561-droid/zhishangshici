/* 纸上山河 · 五年级下 · 鸟鸣涧 */
(function(){
  const ASSETS={
  "base": "./poems/niaomingjian/assets/base.webp",
  "mid": "./poems/niaomingjian/assets/mid.webp",
  "blossom": "./poems/niaomingjian/assets/blossom.webp",
  "moon": "./poems/niaomingjian/assets/moon.webp",
  "bird": "./poems/niaomingjian/assets/bird.webp",
  "wing": "./poems/niaomingjian/assets/wing.webp",
  "sing": "./poems/niaomingjian/assets/sing.webp",
};
  const VOICES={
  "鸟鸣涧。王维。": "./poems/niaomingjian/voice/title.mp3",
  "人闲桂花落": "./poems/niaomingjian/voice/line1.mp3",
  "夜静春山空": "./poems/niaomingjian/voice/line2.mp3",
  "月出惊山鸟": "./poems/niaomingjian/voice/line3.mp3",
  "时鸣春涧中": "./poems/niaomingjian/voice/line4.mp3",
  "人闲桂花落。四下安静，连细小的桂花一片片掉下来都能留意到。": "./poems/niaomingjian/voice/act1.mp3",
  "夜静春山空。夜里的春山空阔而安静，只有山和溪涧。": "./poems/niaomingjian/voice/act2.mp3",
  "月出惊山鸟。月亮出山，清光一照，枝头小鸟突然振了振翅。": "./poems/niaomingjian/voice/act3.mp3",
  "时鸣春涧中。鸟飞过春涧，隔一会儿叫一声，山谷显得更静了。": "./poems/niaomingjian/voice/act4.mp3",
  "先看枝梢，再看轻轻落下的小花。人心安闲，才留意得到这点动静。": "./poems/niaomingjian/voice/tour1.mp3",
  "放眼看整座山谷，山还在，空是寂静空阔。": "./poems/niaomingjian/voice/tour2.mp3",
  "先看月亮露出来，再看哪只鸟被照醒。": "./poems/niaomingjian/voice/tour3.mp3",
  "看鸟鸣轻轻落到水边，每两声之间留着一段寂静。": "./poems/niaomingjian/voice/tour4.mp3"
};
  const INFO={
  "id": "niaomingjian",
  "title": "鸟鸣涧",
  "author": "王维",
  "seal": "维",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "人闲桂花落",
    "夜静春山空",
    "月出惊山鸟",
    "时鸣春涧中"
  ]
};
  const CUES=[
  "人闲桂花落",
  "夜静春山空",
  "月出惊山鸟",
  "时鸣春涧中"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "人闲桂花落。四下安静，连细小的桂花一片片掉下来都能留意到。",
  "夜静春山空。夜里的春山空阔而安静，只有山和溪涧。",
  "月出惊山鸟。月亮出山，清光一照，枝头小鸟突然振了振翅。",
  "时鸣春涧中。鸟飞过春涧，隔一会儿叫一声，山谷显得更静了。"
];
  const STOPS=[
  [
    "act1",
    "桂花悄悄落",
    "先看枝梢，再看轻轻落下的小花。人心安闲，才留意得到这点动静。"
  ],
  [
    "act2",
    "空山静夜",
    "放眼看整座山谷，山还在，空是寂静空阔。"
  ],
  [
    "act3",
    "月出惊鸟",
    "先看月亮露出来，再看哪只鸟被照醒。"
  ],
  [
    "act4",
    "时而一声鸟鸣",
    "看鸟鸣轻轻落到水边，每两声之间留着一段寂静。"
  ]
];
  const GROUND=[
  "#344659",
  "#4c6275",
  "#222d45"
];
  const PIECES={
  "blossom": [
    0,
    0,
    185,
    167,
    100,
    85
  ],
  "moon": [
    566,
    52,
    964,
    450,
    765,
    251
  ],
  "bird": [
    1066,
    65,
    1465,
    460,
    1266,
    448
  ],
  "wing": [
    47,
    621,
    469,
    907,
    364,
    755
  ],
  "sing": [
    553,
    552,
    967,
    973,
    760,
    960
  ],
};
  const POINTS=[
  [
    -0.436,
    1.066,
    0.32
  ],
  [
    0.014,
    0.992,
    0.32
  ],
  [
    0.062,
    1.155,
    0.32
  ],
  [
    0.102,
    0.898,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.084,yaw:0.016,target:[0.290,0.909,-.08],dist:[5.75,4.81],noFit:true},
    {pitch:0.101,yaw:-0.019,target:[0.388,0.878,-.08],dist:[6.13,5.19],noFit:true},
    {pitch:0.069,yaw:0.049,target:[0.414,0.946,-.08],dist:[6.50,5.56],noFit:true},
    {pitch:0.138,yaw:0.061,target:[0.436,0.839,-.08],dist:[6.90,5.96],noFit:true},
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
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
    }
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function fingeredWing(key,wingKey,width,x,y,z){
      const body=model(key,width,x,y,z);
      const [l,t,r,b,px,py]=PIECES[wingKey];
      const length=width*.64;
      const vane=paper(wingKey,length,length*(b-t)/(r-l),512,true);
      const neck=new T.Group();
      neck.position.set(-width*.04,width*.11,-.025);
      vane.position.x=-length*.18;
      neck.add(vane);
      body.node.add(neck);
      body.hinge=neck;
      return body;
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    const loose=scraps(8,'blossom',.062,.228);
    const moon=model('moon',.46,838,379,.087);
    const bird=fingeredWing('bird','wing',.31,651,401,.241);
    const singer=fingeredWing('sing','wing',.34,781,458,.232);
    const glow=sceneLight(846,334,1.73,1.31,'rgba(192,220,252,.47)');
    const ripple=waves(stage,'rgba(215,236,252,.47)');
    const melody=notes(4,'#dcecff');
    return (a,t)=>{
      const u=ease(t,1.14,4.01),flit=ease(t,2.18,4.21);
      loose.forEach((m,i)=>{
        const born=[[158,137],[303,171],[230,270],[315,366]][i%4];
        const timing=(t-i*.31)/3.25;
        const u=timing%1;
        propAt(m,born[0]+52*u+28*Math.sin(u*5+i),born[1]+u*335,
          a===0&&timing>0&&u<.91,.23+i*.15+u*2,.54+.10*(i%3));
      });
      propAt(moon,838,449-125*u,a>=2);
      glow.material.opacity=a>=2?.65*u:0;
      propAt(bird,638+90*flit,442-75*Math.sin(flit*Math.PI*.83),a===2,.16*flit);
      flap(bird,t*16,.05+.54*Math.sin(flit*Math.PI));
      const x=693+223*u,burst=Math.pow(Math.max(0,Math.sin(2.29*t)),3);
      propAt(singer,x,539-77*Math.sin(u*2.7),a===3,.07*Math.sin(t*2));
      flap(singer,t*14,.37+.13*burst);
      driftNotes(melody,t,a===3&&burst>.09,x+61,474,x+163,624);
      ripple(t,a===3?.42*burst:0,.38);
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

