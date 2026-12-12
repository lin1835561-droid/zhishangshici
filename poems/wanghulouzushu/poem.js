/* 纸上山河 · 六年级上 · 六月二十七日望湖楼醉书 */
(function(){
  const ASSETS={
  "base": "./poems/wanghulouzushu/assets/base.webp",
  "mid": "./poems/wanghulouzushu/assets/mid.webp",
  "cloud": "./poems/wanghulouzushu/assets/cloud.webp",
  "boat": "./poems/wanghulouzushu/assets/boat.webp",
  "splash": "./poems/wanghulouzushu/assets/splash.webp",
  "haze": "./poems/wanghulouzushu/assets/haze.webp",
  "ripple": "./poems/wanghulouzushu/assets/ripple.webp",
  "clear": "./poems/wanghulouzushu/assets/clear.webp"
};
  const VOICES={
  "六月二十七日望湖楼醉书。苏轼。": "./poems/wanghulouzushu/voice/title.mp3",
  "黑云翻墨未遮山": "./poems/wanghulouzushu/voice/line1.mp3",
  "白雨跳珠乱入船": "./poems/wanghulouzushu/voice/line2.mp3",
  "卷地风来忽吹散": "./poems/wanghulouzushu/voice/line3.mp3",
  "望湖楼下水如天": "./poems/wanghulouzushu/voice/line4.mp3",
  "黑云翻墨未遮山。黑云像翻倒的墨汁一样滚过来，还没有把远山全遮住。": "./poems/wanghulouzushu/voice/act1.mp3",
  "白雨跳珠乱入船。白亮的雨点急急落进船里，在船板上蹦起一串水珠。": "./poems/wanghulouzushu/voice/act2.mp3",
  "卷地风来忽吹散。一阵大风贴地扫过，很快就把乌云和雨幕吹散了。": "./poems/wanghulouzushu/voice/act3.mp3",
  "望湖楼下水如天。雨停了，望湖楼下，西湖映着天光，远远看去水天相连。": "./poems/wanghulouzushu/voice/act4.mp3",
  "注意留在云边的山头，云正卷过来，骤雨马上就到。": "./poems/wanghulouzushu/voice/tour1.mp3",
  "看雨落下和水珠弹起。跳珠说的是雨点撞上船板的样子。": "./poems/wanghulouzushu/voice/tour2.mp3",
  "草叶猛地倒向一边，接着乌云急急退开。夏日骤雨来得急，去得也快。": "./poems/wanghulouzushu/voice/tour3.mp3",
  "楼还在原处，湖平得能照见天空。对比刚才乱跳的雨珠，眼前忽然静下来。": "./poems/wanghulouzushu/voice/tour4.mp3"
};
  const INFO={
  "id": "wanghulouzushu",
  "title": "六月二十七日望湖楼醉书",
  "author": "苏轼",
  "seal": "苏",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "黑云翻墨未遮山",
    "白雨跳珠乱入船",
    "卷地风来忽吹散",
    "望湖楼下水如天"
  ]
};
  const CUES=[
  "黑云翻墨未遮山",
  "白雨跳珠乱入船",
  "卷地风来忽吹散",
  "望湖楼下水如天"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "黑云翻墨未遮山。黑云像翻倒的墨汁一样滚过来，还没有把远山全遮住。",
  "白雨跳珠乱入船。白亮的雨点急急落进船里，在船板上蹦起一串水珠。",
  "卷地风来忽吹散。一阵大风贴地扫过，很快就把乌云和雨幕吹散了。",
  "望湖楼下水如天。雨停了，望湖楼下，西湖映着天光，远远看去水天相连。"
];
  const STOPS=[
  [
    "act1",
    "乌云翻涌",
    "注意留在云边的山头，云正卷过来，骤雨马上就到。"
  ],
  [
    "act2",
    "大雨像跳珠",
    "看雨落下和水珠弹起。跳珠说的是雨点撞上船板的样子。"
  ],
  [
    "act3",
    "大风清场",
    "草叶猛地倒向一边，接着乌云急急退开。夏日骤雨来得急，去得也快。"
  ],
  [
    "act4",
    "雨后水天一色",
    "楼还在原处，湖平得能照见天空。对比刚才乱跳的雨珠，眼前忽然静下来。"
  ]
];
  const GROUND=[
  "#557879",
  "#93a8a2",
  "#344e54"
];
  const PIECES={
  "cloud": [
    16,
    56,
    496,
    440,
    256,
    252
  ],
  "boat": [
    565,
    160,
    973,
    390,
    769,
    362
  ],
  "splash": [
    1062,
    101,
    1497,
    425,
    1280,
    266
  ],
  "haze": [
    533,
    659,
    999,
    855,
    766,
    759
  ],
  "ripple": [
    1043,
    718,
    1528,
    792,
    1286,
    756
  ]
};
  const POINTS=[
  [
    -0.014,
    1.323,
    0.32
  ],
  [
    0.028,
    0.671,
    0.32
  ],
  [
    -0.048,
    1.03,
    0.32
  ],
  [
    0.247,
    0.791,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.098,yaw:-0.018,target:[0.372,1.016,-.08],dist:[6.84,5.90],noFit:true},
    {pitch:0.185,yaw:0.054,target:[0.395,0.744,-.08],dist:[6.47,5.53],noFit:true},
    {pitch:0.095,yaw:0.025,target:[0.354,0.894,-.08],dist:[6.09,5.15],noFit:true},
    {pitch:0.130,yaw:0.082,target:[0.516,0.794,-.08],dist:[5.75,4.81],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xb8cdda,keyI:.82,keyPos:[-.45,5.7,-.12],hemiSky:0xa1b9c8,hemiGnd:0x596570,hemiI:.73,fill:0x9db8c9,fillI:.49,rim:0xd8eaf4,rimI:.32}};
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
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
    function rainLines(count=162){
      const g=new T.BufferGeometry();
      const posBuffer=new T.Float32BufferAttribute(new Float32Array(count*6),3);
      g.setAttribute('position',posBuffer);
      const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcde9ec,transparent:true,depthWrite:false}));
      m.renderOrder=4;m.frustumCulled=false;stage.add(m);
      return (t,strength)=>{
        m.visible=strength>.002;
        if(!m.visible)return;
        m.material.opacity=strength;
        for(let i=0;i<count;i++){
          const phase=(i*.618033+t*.048)%1;
          const x=-1.52+phase*3.06;
          const v=((i*.382-t*(.40+(i%9)*.016))%1+1)%1;
          const y=.16+v*1.87;
          const len=.031+(i%7)*.014;
          posBuffer.setXYZ(i*2,x,y,.230);posBuffer.setXYZ(i*2+1,x-.30*len,y-len,.231);
        }
        posBuffer.needsUpdate=true;
      };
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function surface(canvasKey,holder){
      const panel=paper(canvasKey,W,H,1536);
      panel.position.set(0,H/2,.021);
      holder.add(panel);
      return panel;
    }
    function shiftWater(paths,color,w=.025){
      return paths.map(points=>trail(points,color,w));
    }
    function strokes(items,t,a){
      items.forEach((fx,i)=>fx(t-.17*i,Math.max(0,a*(.77+.23*Math.cos(i+t*3)))));
    }
    const show=surface('clear',layers[0].holder);
    show.material.transparent=true;
    show.material.depthWrite=false;
    show.renderOrder=-1;
    const vapor=model('haze',1.35,971,626,.097);
    const leftoverRipples=scraps(3,'ripple',.63,.165);
    for(const prop of [vapor,...leftoverRipples])prop.node.traverse(part=>{
      if(!part.isMesh)return;
      part.material.transparent=true;
      part.material.depthWrite=false;
    });
    const cloudBank=scraps(2,'cloud',1.69,.144);
    const barge=model('boat',.67,772,742,.191);
    const splashes=scraps(11,'splash',.126,.236);
    const wet=rainLines(118);
    const lake=waves(stage,'rgba(224,243,245,.52)');
    const sky=tint('rgba(21,37,52,.78)','rgba(41,60,69,.29)');
    const gust=shiftWater([[[358,683],[596,634],[813,599],[1126,511],[1436,475]],[[440,728],[634,682],[955,651],[1421,550]]],
      'rgba(232,239,215,.84)',.029);
    return (a,t)=>{
      const blow=ease(t,.43,2.44),fall=ease(t,.1,1.37), inrush=ease(t,.26,4.54);
      const clear=ease(t,.25,3.14);
      show.visible=a===3;
      show.material.opacity=clear;
      layers[1].mesh.visible=a<3;
      propAt(vapor,1048-112*clear,605,a===3&&clear<.94,.015,.84+.16*clear);
      vapor.node.traverse(part=>{
        if(part.isMesh)part.material.opacity=.64*(1-clear);
      });
      leftoverRipples.forEach((r,i)=>{
        const phase=(t*.38+i*.28)%1;
        propAt(r,629+i*266+phase*51,746+i%2*46,a===3,.018,.72+.34*phase);
        r.node.traverse(part=>{
          if(part.isMesh)part.material.opacity=.62*Math.sin(Math.PI*phase);
        });
      });
      cloudBank.forEach((m,i)=>propAt(m,a===2?699+i*285+1240*blow:372+i*404+(a===0?207*inrush:156),
        282+i*83-(a===2?127*blow:0),a<3&&blow<.99||a<2,.07*Math.sin(t*2+i),.88+.12*inrush));
      propAt(barge,784,758+7*Math.sin(t*3.3),a===1||a===2,.051*Math.sin(t*4));
      wet(t,(a===1?.84*fall:a===2?.72*(1-blow):0));
      splashes.forEach((m,i)=>{
        const f=(t*1.54+i*.174)%1;
        propAt(m,668+(i*53)%247+18*f,742-(33+i%3*17)*Math.sin(Math.PI*f),a===1&&f<.72,.61*f,.45+.8*f);
      });
      strokes(gust,t,a===2?Math.sin(Math.PI*blow)*.84:0);
      sky.material.opacity=a===0?.39+.44*inrush:a===1?.82:a===2?.79*(1-blow):.49*(1-clear);
      lake(t,a===1?.62:a===3?.19:.34,.22);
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

