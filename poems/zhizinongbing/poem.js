/* 纸上山河 · 五年级下 · 稚子弄冰 */
(function(){
  const ASSETS={
  "base": "./poems/zhizinongbing/assets/base.webp",
  "mid": "./poems/zhizinongbing/assets/mid.webp",
  "icekid": "./poems/zhizinongbing/assets/icekid.webp",
  "ice": "./poems/zhizinongbing/assets/ice.webp",
  "shards": "./poems/zhizinongbing/assets/shards.webp",
  "kneeler": "./poems/zhizinongbing/assets/kneeler.webp",
  "turner": "./poems/zhizinongbing/assets/turner.webp"
};
  const VOICES={
  "稚子弄冰。杨万里。": "./poems/zhizinongbing/voice/title.mp3",
  "稚子金盆脱晓冰": "./poems/zhizinongbing/voice/line1.mp3",
  "彩丝穿取当银钲": "./poems/zhizinongbing/voice/line2.mp3",
  "敲成玉磬穿林响": "./poems/zhizinongbing/voice/line3.mp3",
  "忽作玻璃碎地声": "./poems/zhizinongbing/voice/line4.mp3",
  "稚子金盆脱晓冰。冬日清早，孩子把铜盆里的整块冰倒扣脱了出来。": "./poems/zhizinongbing/voice/act1.mp3",
  "彩丝穿取当银钲。彩线穿过冰上的孔，提起来，就像一面小银锣。": "./poems/zhizinongbing/voice/act2.mp3",
  "敲成玉磬穿林响。冰轻轻一敲，清脆得像玉磬，响声传进树林。": "./poems/zhizinongbing/voice/act3.mp3",
  "忽作玻璃碎地声。冰忽然掉下去，啪地碎了，像晶亮的玉石碎落。": "./poems/zhizinongbing/voice/act4.mp3",
  "盯着盆口看，冻了一夜的冰还是完整的一大块。": "./poems/zhizinongbing/voice/tour1.mp3",
  "银钲是古代的敲击乐器。孩子提的是冰做的小锣。": "./poems/zhizinongbing/voice/tour2.mp3",
  "看小音符越过树丛。玉磬是声音的比喻，孩子敲的还是那块冰。": "./poems/zhizinongbing/voice/tour3.mp3",
  "孩子低头看碎冰。诗里的玻璃是古代一种玉石，这里用来形容冰的碎响。": "./poems/zhizinongbing/voice/tour4.mp3"
};
  const INFO={
  "id": "zhizinongbing",
  "title": "稚子弄冰",
  "author": "杨万里",
  "seal": "杨",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "稚子金盆脱晓冰",
    "彩丝穿取当银钲",
    "敲成玉磬穿林响",
    "忽作玻璃碎地声"
  ]
};
  const CUES=[
  "稚子金盆脱晓冰",
  "彩丝穿取当银钲",
  "敲成玉磬穿林响",
  "忽作玻璃碎地声"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "稚子金盆脱晓冰。冬日清早，孩子把铜盆里的整块冰倒扣脱了出来。",
  "彩丝穿取当银钲。彩线穿过冰上的孔，提起来，就像一面小银锣。",
  "敲成玉磬穿林响。冰轻轻一敲，清脆得像玉磬，响声传进树林。",
  "忽作玻璃碎地声。冰忽然掉下去，啪地碎了，像晶亮的玉石碎落。"
];
  const STOPS=[
  [
    "act1",
    "整块冰脱盆",
    "盯着盆口看，冻了一夜的冰还是完整的一大块。"
  ],
  [
    "act2",
    "提起冰锣",
    "银钲是古代的敲击乐器。孩子提的是冰做的小锣。"
  ],
  [
    "act3",
    "清音入林",
    "看小音符越过树丛。玉磬是声音的比喻，孩子敲的还是那块冰。"
  ],
  [
    "act4",
    "冰忽然碎了",
    "孩子低头看碎冰。诗里的玻璃是古代一种玉石，这里用来形容冰的碎响。"
  ]
];
  const GROUND=[
  "#8a9c9d",
  "#c8cbd0",
  "#485458"
];
  const PIECES={
  "kneeler": [0, 0, 379, 680, 193, 670],
  "icekid": [
    158,
    8,
    690,
    503,
    424,
    488
  ],
  "ice": [
    1098,
    13,
    1455,
    477,
    1276,
    250
  ],
  "shards": [
    524,
    568,
    987,
    971,
    756,
    774
  ],
  "turner": [
    29,
    44,
    707,
    493,
    368,
    480
  ]
};
  const POINTS=[
  [
    -0.307,
    0.626,
    0.32
  ],
  [
    -0.169,
    0.817,
    0.32
  ],
  [
    0.074,
    0.875,
    0.32
  ],
  [
    -0.014,
    0.596,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.214,yaw:0.018,target:[0.290,0.725,-.08],dist:[5.75,4.81],noFit:true},
    {pitch:0.168,yaw:0.048,target:[0.290,0.805,-.08],dist:[6.07,5.13],noFit:true},
    {pitch:0.128,yaw:0.066,target:[0.421,0.829,-.08],dist:[6.42,5.48],noFit:true},
    {pitch:0.238,yaw:0.037,target:[0.372,0.713,-.08],dist:[6.82,5.88],noFit:true},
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
    function hideAfter(u){return u<.998;}
    function strokePoints(points,color,width){return trail(points,color,width);}
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    const kid=model('icekid',.61,743,815,.23);
    const kneeler=model('kneeler',.43,627,849,.015);
    const turner=model('turner',.91,645,845,.231);
    const ice=model('ice',.42,752,675,.255);
    const broken=scraps(9,'shards',.16);
    const song=notes(6,'#eaf7fc');
    const handle=strokePoints([[761,475],[754,518],[758,546],[765,589]],'rgba(208,78,86,1)',.011);
    return (act,t)=>{
      const drop=ease(t,.58,1.35), thread=ease(t,.66,2.87), walk=ease(t,.24,5.39);
      const snap=ease(t,1.09,1.58);
      const x=act===2?647+248*walk:742;
      const y=act===0?746+78*drop:act===1?710-141*thread:act===2?645+15*Math.sin(t*5):598+215*snap;
      propAt(kneeler,627,849,act===3,0);
      propAt(turner,632,856,act===0,.07*drop);
      propAt(kid,x-63,838-(act===2?10*Math.abs(Math.sin(t*5)):0),act===1||act===2,.034*Math.sin(t*4));
      propAt(ice,x+22,y,act!==3||hideAfter(snap),act===0?.17*drop:.09*Math.sin(t*4));
      broken.forEach((m,i)=>propAt(m,766+(i-4)*(18+22*snap),817+10*(i%3)-60*Math.sin(snap*Math.PI)*(1+i%3*.23),act===3&&snap>.62,.9*i+.8*snap,.58+.1*(i%3)));
      driftNotes(song,t,act===2,x+34,y-36,1331,432);
      handle(t,act===1?.91*thread:0);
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

