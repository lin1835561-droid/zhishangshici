/* 纸上山河 · 六年级下 · 送元二使安西 */
(function(){
  const ASSETS={
  "yangguan_ridge": "./poems/songyuanershianxi/assets/yangguan_ridge.webp",
  "yangguan": "./poems/songyuanershianxi/assets/yangguan.webp",
  "base": "./poems/songyuanershianxi/assets/base.webp",
  "mid": "./poems/songyuanershianxi/assets/mid.webp",
  "toast": "./poems/songyuanershianxi/assets/toast.webp",
  "stay": "./poems/songyuanershianxi/assets/stay.webp",
  "rider": "./poems/songyuanershianxi/assets/rider.webp",
  "mist": "./poems/songyuanershianxi/assets/mist.webp"
};
  const VOICES={
  "送元二使安西。王维。": "./poems/songyuanershianxi/voice/title.mp3",
  "渭城朝雨浥轻尘": "./poems/songyuanershianxi/voice/line1.mp3",
  "客舍青青柳色新": "./poems/songyuanershianxi/voice/line2.mp3",
  "劝君更尽一杯酒": "./poems/songyuanershianxi/voice/line3.mp3",
  "西出阳关无故人": "./poems/songyuanershianxi/voice/line4.mp3",
  "渭城朝雨浥轻尘。渭城下了早雨，细雨润湿轻尘，路面透着清亮的湿光。": "./poems/songyuanershianxi/voice/act1.mp3",
  "客舍青青柳色新。旅店墙外，柳叶被雨洗得青绿。": "./poems/songyuanershianxi/voice/act2.mp3",
  "劝君更尽一杯酒。王维捧杯劝朋友再喝一杯。": "./poems/songyuanershianxi/voice/act3.mp3",
  "西出阳关无故人。友人向西渐远，王维留在原地目送。": "./poems/songyuanershianxi/voice/act4.mp3",
  "朝雨洗路尘。渭城下了早雨，细雨润湿轻尘，路面透着清亮的湿光。": "./poems/songyuanershianxi/voice/tour1.mp3",
  "旅店墙外，柳叶被雨洗得青绿。友人将从这间客舍启程。": "./poems/songyuanershianxi/voice/tour2.mp3",
  "王维捧杯劝朋友再喝一杯。临别时还能多留一会儿，多说一句。": "./poems/songyuanershianxi/voice/tour3.mp3",
  "友人向西渐远，王维留在原地目送。出了阳关，旅途中就很难再碰见老朋友了。": "./poems/songyuanershianxi/voice/tour4.mp3"
};
  const INFO={
  "id": "songyuanershianxi",
  "title": "送元二使安西",
  "author": "王维",
  "seal": "维",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "渭城朝雨浥轻尘",
    "客舍青青柳色新",
    "劝君更尽一杯酒",
    "西出阳关无故人"
  ]
};
  const CUES=[
  "渭城朝雨浥轻尘",
  "客舍青青柳色新",
  "劝君更尽一杯酒",
  "西出阳关无故人"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "渭城朝雨浥轻尘。渭城下了早雨，细雨润湿轻尘，路面透着清亮的湿光。",
  "客舍青青柳色新。旅店墙外，柳叶被雨洗得青绿。",
  "劝君更尽一杯酒。王维捧杯劝朋友再喝一杯。",
  "西出阳关无故人。友人向西渐远，王维留在原地目送。"
];
  const STOPS=[
  [
    "act1",
    "朝雨洗路尘",
    "朝雨洗路尘。渭城下了早雨，细雨润湿轻尘，路面透着清亮的湿光。"
  ],
  [
    "act2",
    "客舍旁柳色新",
    "旅店墙外，柳叶被雨洗得青绿。友人将从这间客舍启程。"
  ],
  [
    "act3",
    "再饮一杯送别",
    "王维捧杯劝朋友再喝一杯。临别时还能多留一会儿，多说一句。"
  ],
  [
    "act4",
    "西去阳关",
    "友人向西渐远，王维留在原地目送。出了阳关，旅途中就很难再碰见老朋友了。"
  ]
];
  const GROUND=[
  "#6a7c61",
  "#9ba692",
  "#454f52"
];
  const PIECES={
  "toast": [0, 0, 680, 604, 340, 592],
  "stay": [
    1195,
    27,
    1383,
    488,
    1289,
    474
  ],
  "rider": [
    34,
    539,
    481,
    988,
    258,
    975
  ],
  "mist": [
    1040,
    555,
    1526,
    977,
    1283,
    770
  ]
};
  const POINTS=[
  [
    -0.056,
    0.558,
    0.32
  ],
  [
    0.078,
    0.926,
    0.32
  ],
  [
    -0.024,
    0.665,
    0.32
  ],
  [
    -0.169,
    0.873,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.210,yaw:-0.080,target:[0.190,0.750,-.08],dist:[7.49,6.61],noFit:true},
    {pitch:0.110,yaw:0.080,target:[0.670,0.960,-.08],dist:[7.16,6.32],noFit:true},
    {pitch:0.230,yaw:-0.028,target:[0.390,0.590,-.08],dist:[6.79,6.02],noFit:true},
    {pitch:0.120,yaw:-0.095,target:[.10,1.02,-.08],dist:[6.35,5.73],noFit:true},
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
    function softOval(w,h,color,parent=stage,order=1){
      return decoration(w,h,ctx=>{
        const gradient=ctx.createRadialGradient(96,96,0,96,96,92);
        gradient.addColorStop(0,color);
        gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,192,192);
      },parent,order);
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function hideAfter(u){return u<.998;}
    function fleet(key,n,w,z=.22){
      return Array.from({length:n},(_,i)=>model(key,w*(1+i%3*.11),768,680,z+i*.0007));
    }
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    const meeting=model('toast',.64,681,866,.01);
    const friend=model('stay',.52,877,856,.227), rider=model('rider',.40,935,922,.011);
    const pass=paper('yangguan',W,H,1536,false);
    pass.position.set(0,H/2,0.018);
    layers[0].holder.add(pass);
    const ridge=paper('yangguan_ridge',W,H,1536,true);
    ridge.position.set(0,H/2,0.008);
    stage.add(ridge);
    const lluvia=rainLines(63), river=waves(stage,'rgba(197,227,205,.50)');
    const mist=model('mist',1.55,647,532,.114);
    mist.node.traverse(part=>{
      if(!part.isMesh)return;
      part.material.transparent=true;part.material.depthWrite=false;part.material.alphaTest=.025;
      part.material.opacity=.26;
    });
    const shine=bLight(847,688,'rgba(255,225,151,.51)',1.54,.83);
    return(a,t)=>{
      const u=ease(t,.28,5.55),sway=Math.sin(t*2.3);
      lluvia(t,a===0?.53*(1-.63*u):a===1?.13:0);
      propAt(mist,569+154*u,506,a<2,0,.89+.09*u);
      propAt(meeting,681,866,a===2,0);
      propAt(friend,a===1?1066:893,a===1?844:866,a===1,.01,.64);
      propAt(rider,u<.52?lerp(945,716,u/.52):lerp(716,505,(u-.52)/.48),923-449*u,a===3&&hideAfter(u),0,1-.78*u);
      pass.visible=a===3;
      ridge.visible=a===3;
      layers[1].mesh.visible=a!==3;
      shine.material.opacity=a===2?.49+.19*u:a===1?.54*u:0;
      river(t,a===0?.12:0,.28);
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

