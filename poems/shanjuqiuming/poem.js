/* 纸上山河 · 五年级上 · 山居秋暝 */
(function(){
  const ASSETS={
  "base": "./poems/shanjuqiuming/assets/base.webp",
  "mid": "./poems/shanjuqiuming/assets/mid.webp",
  "moon": "./poems/shanjuqiuming/assets/moon.webp",
  "washer": "./poems/shanjuqiuming/assets/washer.webp",
  "boat": "./poems/shanjuqiuming/assets/boat.webp",
  "lotus": "./poems/shanjuqiuming/assets/lotus.webp",
  "sage": "./poems/shanjuqiuming/assets/sage.webp"
};
  const VOICES={
  "山居秋暝。王维。": "./poems/shanjuqiuming/voice/title.mp3",
  "空山新雨后": "./poems/shanjuqiuming/voice/line1.mp3",
  "天气晚来秋": "./poems/shanjuqiuming/voice/line2.mp3",
  "明月松间照": "./poems/shanjuqiuming/voice/line3.mp3",
  "清泉石上流": "./poems/shanjuqiuming/voice/line4.mp3",
  "竹喧归浣女": "./poems/shanjuqiuming/voice/line5.mp3",
  "莲动下渔舟": "./poems/shanjuqiuming/voice/line6.mp3",
  "随意春芳歇": "./poems/shanjuqiuming/voice/line7.mp3",
  "王孙自可留": "./poems/shanjuqiuming/voice/line8.mp3",
  "空山新雨后。山里刚下过一场雨，石头和地面还湿亮着。": "./poems/shanjuqiuming/voice/act1.mp3",
  "天气晚来秋。天慢慢晚了，雨后的秋山更凉、更静。": "./poems/shanjuqiuming/voice/act2.mp3",
  "明月松间照。明亮的月光从松枝间照下来。": "./poems/shanjuqiuming/voice/act3.mp3",
  "清泉石上流。一股清泉贴着石头轻轻流过去。": "./poems/shanjuqiuming/voice/act4.mp3",
  "竹喧归浣女，莲动下渔舟。竹林响，洗衣女子回来了。荷叶一动，渔舟滑了过去。这点动静让秋夜显得更安静了。": "./poems/shanjuqiuming/voice/act5.mp3",
  "随意春芳歇，王孙自可留。任凭春花早已谢去，这片秋山仍然美，诗人愿意留下。": "./poems/shanjuqiuming/voice/act6.mp3",
  "空山写的是清幽少人的山谷。看石头上的湿光，雨才停。": "./poems/shanjuqiuming/voice/tour1.mp3",
  "暝是傍晚。晚来秋写傍晚时格外能感到秋意。": "./poems/shanjuqiuming/voice/tour2.mp3",
  "看月亮从针叶间显出，几缕月光落在湿石上。这里还是户外的山谷。": "./poems/shanjuqiuming/voice/tour3.mp3",
  "泉水细而清，从岩石间绕过去。诗人把安静山中的小小动静写得很清楚。": "./poems/shanjuqiuming/voice/tour4.mp3",
  "浣女是洗衣的女子。竹林一响，才知道她们回来了。荷叶一动，才发现船过去了。用这几处动静衬出山里的安静，叫以动衬静。": "./poems/shanjuqiuming/voice/tour5.mp3",
  "春芳歇是春花已谢，王孙是诗人指自己。这里化用古典，意思是秋山同样值得留住。": "./poems/shanjuqiuming/voice/tour6.mp3"
};
  const INFO={
  "id": "shanjuqiuming",
  "title": "山居秋暝",
  "author": "王维",
  "seal": "王",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "空山新雨后",
    "天气晚来秋",
    "明月松间照",
    "清泉石上流",
    "竹喧归浣女",
    "莲动下渔舟",
    "随意春芳歇",
    "王孙自可留"
  ]
};
  const CUES=[
  "空山新雨后",
  "天气晚来秋",
  "明月松间照",
  "清泉石上流",
  "竹喧归浣女，莲动下渔舟",
  "随意春芳歇，王孙自可留"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3,
  4,
  6
];
  const SAYS=[
  "空山新雨后。山里刚下过一场雨，石头和地面还湿亮着。",
  "天气晚来秋。天慢慢晚了，雨后的秋山更凉、更静。",
  "明月松间照。明亮的月光从松枝间照下来。",
  "清泉石上流。一股清泉贴着石头轻轻流过去。",
  "竹喧归浣女，莲动下渔舟。竹林响，洗衣女子回来了。荷叶一动，渔舟滑了过去。这点动静让秋夜显得更安静了。",
  "随意春芳歇，王孙自可留。任凭春花早已谢去，这片秋山仍然美，诗人愿意留下。"
];
  const STOPS=[
  [
    "act1",
    "雨后的湿石小径",
    "空山写的是清幽少人的山谷。看石头上的湿光，雨才停。"
  ],
  [
    "act2",
    "山谷从亮处转到暮蓝",
    "暝是傍晚。晚来秋写傍晚时格外能感到秋意。"
  ],
  [
    "act3",
    "松针间漏下来的月光",
    "看月亮从针叶间显出，几缕月光落在湿石上。这里还是户外的山谷。"
  ],
  [
    "act4",
    "泉水顺着石面走",
    "泉水细而清，从岩石间绕过去。诗人把安静山中的小小动静写得很清楚。"
  ],
  [
    "act5",
    "先看归人，再沿水找船",
    "浣女是洗衣的女子。竹林一响，才知道她们回来了。荷叶一动，才发现船过去了。用这几处动静衬出山里的安静，叫以动衬静。"
  ],
  [
    "act6",
    "亭边停坐的人",
    "春芳歇是春花已谢，王孙是诗人指自己。这里化用古典，意思是秋山同样值得留住。"
  ]
];
  const GROUND=[
  "#6f9390",
  "#608184",
  "#435f72"
];
  const PIECES={
  "moon": [
    90,
    79,
    444,
    430,
    267,
    258
  ],
  "washer": [
    599,
    26,
    1024,
    482,
    812,
    468
  ],
  "boat": [
    1024,
    166,
    1517,
    361,
    1270,
    338
  ],
  "lotus": [
    54,
    652,
    483,
    910,
    268,
    784
  ],
  "sage": [
    1038,
    530,
    1494,
    968,
    1266,
    955
  ]
};
  const POINTS=[
  [
    -0.279,
    0.492,
    0.32
  ],
  [
    -0.129,
    1.275,
    0.32
  ],
  [
    -0.153,
    1.179,
    0.32
  ],
  [
    0.048,
    0.659,
    0.32
  ],
  [
    0.556,
    0.636,
    0.32
  ],
  [
    0.432,
    0.418,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.168,yaw:0.021,target:[0.290,0.670,-.08],dist:[7.51,6.57],noFit:true},
    {pitch:0.108,yaw:-0.025,target:[0.310,1.000,-.08],dist:[6.73,5.79],noFit:true},
    {pitch:0.075,yaw:0.018,target:[0.290,0.956,-.08],dist:[6.13,5.19],noFit:true},
    {pitch:0.162,yaw:0.037,target:[0.410,0.739,-.08],dist:[5.58,4.64],noFit:true},
    {pitch:0.120,yaw:0.000,target:[0.840,0.840,-.08],dist:[5.04,4.09],noFit:true},
    {pitch:0.160,yaw:0.000,target:[-0.720,0.610,-.08],dist:[4.46,3.53],noFit:true},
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
    const moon=model('moon',.36,730,378,.114);
    const washer=model('washer',.27,435,628,.008);
    const boat=model('boat',.77,1195,752,.012);
    const lotus=Array.from({length:4},(_,i)=>model('lotus',.27+i*.03,784+i*127,850,.200+i*.015));
    const sage=model('sage',.47,965,896,.21);
    const rays=sceneLight(727,641,.94,1.34,'rgba(226,242,218,.52)');
    const twilight=tint('rgba(30,57,108,.79)','rgba(30,58,88,.43)');
    const creek=trail([[591,597],[699,630],[766,668],[859,713],[969,737],[1089,806]],'rgba(226,251,237,.9)',.035);
    const wake=waves(stage,'rgba(174,225,221,.48)');
    return (a,t)=>{
      const blue=a===1?ease(t,.3,4.67):a>1?1:0;
      twilight.material.opacity=.57*blue;
      const rises=ease(t,.21,3.83);
      propAt(moon,725,a===2?486-127*rises:360,a>=2,0);
      rays.visible=a>=2;rays.material.opacity=(a===2?.58:.29)*rises;
      rays.rotation.z=-.29;
      const home=ease(t,.36,4.3), row=ease(t,1.52,5.8);
      propAt(washer,lerp(1355,1105,home),lerp(569,600,home),a===4,0,.78+.22*home);
      propAt(boat,lerp(1350,1085,row),lerp(934,879,row),a===4,.006*Math.sin(t*3),.96-.16*row);
      lotus.forEach((m,i)=>{
        const contact=1-Math.min(1,Math.abs(row-(3-i)*.22)*4);
        propAt(m,1280+i*37+8*contact,817+i*30,a===4,.11*contact,.37);
      });
      propAt(sage,385,858,a===5,.038*Math.sin(Math.PI*ease(t,.2,2.77)),.91+.09*ease(t,.2,2.77));
      creek(t,a===3?.87:a===0?.33:.24);wake(t,a===4?.26:.15,.46);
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

