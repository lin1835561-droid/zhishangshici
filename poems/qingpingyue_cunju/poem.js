/* 纸上山河 · 四年级下 · 清平乐·村居 */
(function(){
  const ASSETS={
  "bean_bank": "./poems/qingpingyue_cunju/assets/bean_bank.webp",
  "base": "./poems/qingpingyue_cunju/assets/base.webp",
  "mid": "./poems/qingpingyue_cunju/assets/mid.webp",
  "elders": "./poems/qingpingyue_cunju/assets/elders.webp",
  "hoe": "./poems/qingpingyue_cunju/assets/hoe.webp",
  "weave": "./poems/qingpingyue_cunju/assets/weave.webp",
  "lotusboy": "./poems/qingpingyue_cunju/assets/lotusboy_full.webp",
  "pod": "./poems/qingpingyue_cunju/assets/pod.webp",
  "coop": "./poems/qingpingyue_cunju/assets/coop.webp",
  "hoe_joint": "./poems/qingpingyue_cunju/assets/hoe_joint.webp"
};
  const VOICES={
  "清平乐·村居。辛弃疾。": "./poems/qingpingyue_cunju/voice/title.mp3",
  "茅檐低小": "./poems/qingpingyue_cunju/voice/line1.mp3",
  "溪上青青草": "./poems/qingpingyue_cunju/voice/line2.mp3",
  "醉里吴音相媚好": "./poems/qingpingyue_cunju/voice/line3.mp3",
  "白发谁家翁媪？": "./poems/qingpingyue_cunju/voice/line4.mp3",
  "大儿锄豆溪东": "./poems/qingpingyue_cunju/voice/line5.mp3",
  "中儿正织鸡笼": "./poems/qingpingyue_cunju/voice/line6.mp3",
  "最喜小儿亡赖": "./poems/qingpingyue_cunju/voice/line7.mp3",
  "溪头卧剥莲蓬": "./poems/qingpingyue_cunju/voice/line8.mp3",
  "茅檐低小，溪上青青草。低低的茅屋外，溪边长满了青草。": "./poems/qingpingyue_cunju/voice/act1.mp3",
  "醉里吴音相媚好，白发谁家翁媪？两位白发老人坐在檐下，笑着说家乡话。": "./poems/qingpingyue_cunju/voice/act2.mp3",
  "大儿锄豆溪东。大儿子在溪东一下一下锄豆地。": "./poems/qingpingyue_cunju/voice/act3.mp3",
  "中儿正织鸡笼。二儿子坐在屋旁，拿竹篾编鸡笼。": "./poems/qingpingyue_cunju/voice/act4.mp3",
  "最喜小儿亡赖。小儿子趴在溪边，还俏皮地晃晃脚。": "./poems/qingpingyue_cunju/voice/act5.mp3",
  "溪头卧剥莲蓬。他两手捧着莲蓬，一颗一颗剥莲子。": "./poems/qingpingyue_cunju/voice/act6.mp3",
  "草做的屋檐垂得很低，溪边一片青青的。": "./poems/qingpingyue_cunju/voice/tour1.mp3",
  "一个抬手比划，一个笑着搭话，这是白头老两口在聊天。": "./poems/qingpingyue_cunju/voice/tour2.mp3",
  "他两手握紧锄柄，抬起来，再落到豆苗旁边。": "./poems/qingpingyue_cunju/voice/tour3.mp3",
  "竹片一上一下穿进去，鸡笼慢慢有了圆圆的样子。": "./poems/qingpingyue_cunju/voice/tour4.mp3",
  "他趴得舒舒服服，双脚还在轻轻晃。": "./poems/qingpingyue_cunju/voice/tour5.mp3",
  "小儿子把莲蓬扒开，里面掉出几颗圆滚滚的莲子。": "./poems/qingpingyue_cunju/voice/tour6.mp3"
};
  const INFO={
  "id": "qingpingyue_cunju",
  "title": "清平乐·村居",
  "author": "辛弃疾",
  "seal": "辛",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "茅檐低小",
    "溪上青青草",
    "醉里吴音相媚好",
    "白发谁家翁媪？",
    "大儿锄豆溪东",
    "中儿正织鸡笼",
    "最喜小儿亡赖",
    "溪头卧剥莲蓬"
  ]
};
  const CUES=[
  "茅檐低小，溪上青青草",
  "醉里吴音相媚好，白发谁家翁媪？",
  "大儿锄豆溪东",
  "中儿正织鸡笼",
  "最喜小儿亡赖",
  "溪头卧剥莲蓬"
];
  const LINE_INDEX=[
  0,
  2,
  4,
  5,
  6,
  7
];
  const SAYS=[
  "茅檐低小，溪上青青草。低低的茅屋外，溪边长满了青草。",
  "醉里吴音相媚好，白发谁家翁媪？两位白发老人坐在檐下，笑着说家乡话。",
  "大儿锄豆溪东。大儿子在溪东一下一下锄豆地。",
  "中儿正织鸡笼。二儿子坐在屋旁，拿竹篾编鸡笼。",
  "最喜小儿亡赖。小儿子趴在溪边，还俏皮地晃晃脚。",
  "溪头卧剥莲蓬。他两手捧着莲蓬，一颗一颗剥莲子。"
];
  const STOPS=[
  [
    "act0",
    "走到矮茅屋前",
    "草做的屋檐垂得很低，溪边一片青青的。"
  ],
  [
    "act1",
    "檐下的爷爷奶奶",
    "一个抬手比划，一个笑着搭话，这是白头老两口在聊天。"
  ],
  [
    "act2",
    "谁在给豆苗松土",
    "他两手握紧锄柄，抬起来，再落到豆苗旁边。"
  ],
  [
    "act3",
    "看看鸡笼是怎么编的",
    "竹片一上一下穿进去，鸡笼慢慢有了圆圆的样子。"
  ],
  [
    "act4",
    "最小的孩子在哪里",
    "他趴得舒舒服服，双脚还在轻轻晃。"
  ],
  [
    "act5",
    "莲蓬里有什么",
    "小儿子把莲蓬扒开，里面掉出几颗圆滚滚的莲子。"
  ]
];
  const GROUND=[
  "#8b9d66",
  "#738b60",
  "#476951"
];
  const PIECES={
  "elders": [
    10,
    77,
    504,
    479,
    257,
    462
  ],
  "hoe": [
    566,
    17,
    949,
    496,
    757,
    476
  ],
  "hoe_joint": [
    722,
    215,
    949,
    496,
    753,
    282
  ],
  "weave": [
    1099,
    53,
    1485,
    485,
    1292,
    467
  ],
  "lotusboy": [
    22,
    613,
    474,
    946,
    248,
    932
  ],
  "pod": [
    582,
    585,
    902,
    959,
    742,
    944
  ],
  "coop": [
    1066,
    570,
    1490,
    963,
    1278,
    947
  ]
};
  const POINTS=[
  [
    -0.542,
    0.649,
    0.34
  ],
  [
    -0.345,
    0.556,
    0.34
  ],
  [
    0.817,
    0.514,
    0.34
  ],
  [
    0.054,
    0.426,
    0.34
  ],
  [
    0.552,
    0.384,
    0.34
  ],
  [
    0.582,
    0.406,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.200,0.804,-.08],dist:[6.35,5.47],noFit:true},
    {pitch:0.122,yaw:0,target:[0.233,0.766,-.08],dist:[6.06,5.18],noFit:true},
    {pitch:0.115,yaw:0,target:[0.823,0.664,-.08],dist:[5.77,4.89],noFit:true},
    {pitch:0.108,yaw:0,target:[0.392,0.714,-.08],dist:[5.49,4.61],noFit:true},
    {pitch:0.101,yaw:0,target:[0.640,0.698,-.08],dist:[5.23,4.35],noFit:true},
    {pitch:0.094,yaw:0,target:[0.685,0.706,-.08],dist:[4.98,4.10],noFit:true},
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
function makeActors({T,stage,paper,painted,waves,ease,lerp,E}){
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
    function dust(count, color){
      return Array.from({length:count},()=>softOval(.36,.127,color,stage,3));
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
    const couple=model('elders',.82,501,784,.15);
    const beanBed=paper('bean_bank',.54,.54*238/960,960,true);
    place(beanBed,1398,933,.173);
    stage.add(beanBed);
    const soilContact=softOval(.30,.045,'rgba(89,62,38,.51)',stage,2);
    place(soilContact,1376,945,.182);
    const hoe=model('hoe',.47,1376,944,.19);
    const hoeSeam=E.limitPaperSleeve(hoe.hinge,-0.2,0.22);
    const weaver=model('weave',.60,701,846,.19);
    const kid=model('lotusboy',.68,952,910,.23);
    const feet=kid.node.children[0].children[0];
    const footPaper=feet.geometry.parameters;
    feet.geometry.dispose();
    feet.geometry=new T.PlaneGeometry(footPaper.width,footPaper.height,32,24);
    const footVertices=feet.geometry.attributes.position;
    const footRest=footVertices.array.slice();
    const pod=model('pod',.22,1044,872,.256);
    const coop=model('coop',.34,803,855,.205);
    const bits=dust(6,'rgba(158,111,66,.68)');
    const seed=Array.from({length:4},()=>decoration(.043,.04,ctx=>{
      ctx.fillStyle='#ede7a8';ctx.beginPath();ctx.ellipse(96,96,62,46,.31,0,Math.PI*2);ctx.fill();
    }));
    const wake=waves(stage,'rgba(199,230,213,.49)');
    return (a,t)=>{
      propAt(couple,526,783,a===1||a===2,.027*Math.sin(t*3.3),a===2?.88:1);
      if(couple.hinge)couple.hinge.rotation.z=.12*Math.sin(t*4.6);
      const strike=(1-Math.cos((t+.2)*5.2))/2;
      beanBed.visible=soilContact.visible=a===2;
      propAt(hoe,1376,944,a===2,-.006+.012*strike);
      hoe.hinge.rotation.z=.20-.30*strike;
      hoeSeam();
      bits.forEach((m,i)=>{
        m.visible=a===2;
        m.material.opacity=.54*Math.pow(strike,2);
        place(m,1459+i*7,947-strike*20+(i%2)*8,.200);
      });
      propAt(weaver,708,850,a===3,.024*Math.sin(t*5.8));
      if(weaver.hinge)weaver.hinge.rotation.z=.15*Math.sin(t*8.4);
      const woven=ease(t,1,4.43);
      propAt(coop,832,857,a===3&&woven>.1,0,lerp(.44,1,woven));
      propAt(kid,907,840,a>=4,.014*Math.sin(t*4.8));
      if(kid.node.visible){
        const swing=(a===4?.021:.010)*Math.sin(t*7.4);
        for(let i=0;i<footVertices.count;i++){
          const x=footRest[3*i],y=footRest[3*i+1];
          const toe=ease(y,-.015,.101)*(1-ease(x,-.115,-.055));
          footVertices.setXYZ(i,x+swing*toe,y+.18*swing*toe,0);
        }
        footVertices.needsUpdate=true;
      }
      propAt(pod,1013,787,a===5,.11*Math.sin(t*5));
      seed.forEach((s,i)=>{
        const u=ease(t,.8+i*.63,1.52+i*.63);
        s.visible=a===5&&u>.01;
        place(s,1021+(29+i*24)*u,791-52*Math.sin(u*Math.PI)+43*u,.272);
        s.rotation.z=.89*u;
      });
      wake(t,a>=4?.24:.19,.12);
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

