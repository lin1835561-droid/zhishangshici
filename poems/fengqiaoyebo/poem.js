/* 纸上山河 · 五年级上 · 枫桥夜泊 */
(function(){
  const ASSETS={
  "base": "./poems/fengqiaoyebo/assets/base.webp",
  "mid": "./poems/fengqiaoyebo/assets/mid.webp",
  "crow": "./poems/fengqiaoyebo/assets/crow.webp",
  "moon": "./poems/fengqiaoyebo/assets/moon.webp",
  "boat": "./poems/fengqiaoyebo/assets/boat.webp",
  "seated": "./poems/fengqiaoyebo/assets/seated.webp",
  "resting": "./poems/fengqiaoyebo/assets/resting.webp",
  "bell": "./poems/fengqiaoyebo/assets/bell.webp"
};
  const VOICES={
  "枫桥夜泊。张继。": "./poems/fengqiaoyebo/voice/title.mp3",
  "月落乌啼霜满天": "./poems/fengqiaoyebo/voice/line1.mp3",
  "江枫渔火对愁眠": "./poems/fengqiaoyebo/voice/line2.mp3",
  "姑苏城外寒山寺": "./poems/fengqiaoyebo/voice/line3.mp3",
  "夜半钟声到客船": "./poems/fengqiaoyebo/voice/line4.mp3",
  "月落乌啼霜满天。月亮落向天边，乌鸦叫了几声，江上寒气很重。": "./poems/fengqiaoyebo/voice/act1.mp3",
  "江枫渔火对愁眠。岸边枫树和水上渔火对着客船，旅人心里有愁，怎么也睡不着。": "./poems/fengqiaoyebo/voice/act2.mp3",
  "姑苏城外寒山寺。姑苏城外，有一座静静的寒山寺。": "./poems/fengqiaoyebo/voice/act3.mp3",
  "夜半钟声到客船。寒山寺传来半夜的钟声，客船上的旅人听见，坐起身来朝寺的方向望去。": "./poems/fengqiaoyebo/voice/act4.mp3",
  "霜满天写深秋夜晚到处是寒意。冷色的霜光照着夜江。": "./poems/fengqiaoyebo/voice/tour1.mp3",
  "泊是停船。船停在江边，旅人翻了个身，仍对着远处的渔火。": "./poems/fengqiaoyebo/voice/tour2.mp3",
  "姑苏是苏州。寒山寺在城外，从客船看过去，寺和远处城影分得开。": "./poems/fengqiaoyebo/voice/tour3.mp3",
  "顺着小音符，从寺一直看到客船。画里是夜半的钟声，旅人听见，抬起头。": "./poems/fengqiaoyebo/voice/tour4.mp3"
};
  const INFO={
  "id": "fengqiaoyebo",
  "title": "枫桥夜泊",
  "author": "张继",
  "seal": "张",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "月落乌啼霜满天",
    "江枫渔火对愁眠",
    "姑苏城外寒山寺",
    "夜半钟声到客船"
  ]
};
  const CUES=[
  "月落乌啼霜满天",
  "江枫渔火对愁眠",
  "姑苏城外寒山寺",
  "夜半钟声到客船"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "月落乌啼霜满天。月亮落向天边，乌鸦叫了几声，江上寒气很重。",
  "江枫渔火对愁眠。岸边枫树和水上渔火对着客船，旅人心里有愁，怎么也睡不着。",
  "姑苏城外寒山寺。姑苏城外，有一座静静的寒山寺。",
  "夜半钟声到客船。寒山寺传来半夜的钟声，客船上的旅人听见，坐起身来朝寺的方向望去。"
];
  const STOPS=[
  [
    "act1",
    "低月和枝头乌鸦",
    "霜满天写深秋夜晚到处是寒意。冷色的霜光照着夜江。"
  ],
  [
    "act2",
    "翻身看渔火的旅人",
    "泊是停船。船停在江边，旅人翻了个身，仍对着远处的渔火。"
  ],
  [
    "act3",
    "城影外那座寺",
    "姑苏是苏州。寒山寺在城外，从客船看过去，寺和远处城影分得开。"
  ],
  [
    "act4",
    "寺钟响，旅人抬头听",
    "顺着小音符，从寺一直看到客船。画里是夜半的钟声，旅人听见，抬起头。"
  ]
];
  const GROUND=[
  "#62768b",
  "#475c76",
  "#374a64"
];
  const PIECES={
  "crow": [
    36,
    74,
    486,
    445,
    261,
    434
  ],
  "moon": [
    590,
    87,
    1024,
    414,
    807,
    254
  ],
  "boat": [
    0,
    0,
    476,
    190,
    238,
    186
  ],
  "seated": [
    0,
    0,
    886,
    1219,
    470,
    1158
  ],
  "resting": [
    512,
    613,
    1020,
    935,
    771,
    900
  ],
  "bell": [
    1037,
    512,
    1513,
    965,
    1275,
    924
  ]
};
  const POINTS=[
  [
    -0.09,
    1.0,
    0.32
  ],
  [
    0.078,
    0.498,
    0.32
  ],
  [
    0.755,
    0.948,
    0.32
  ],
  [
    0.5,
    0.747,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.090,yaw:-0.025,target:[0.330,0.940,-.08],dist:[7.18,6.24],noFit:true},
    {pitch:0.160,yaw:0.000,target:[-0.140,0.630,-.08],dist:[6.12,5.18],noFit:true},
    {pitch:0.100,yaw:0.025,target:[0.800,0.960,-.08],dist:[5.45,4.51],noFit:true},
    {pitch:0.130,yaw:0.010,target:[0.220,0.780,-.08],dist:[4.71,3.77],noFit:true},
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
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
    const crow=model('crow',.29,473,478,.161);
    const moon=model('moon',.33,777,370,.128);
    const boat=model('boat',1.33,680,869,.168);
    const traveler=model('resting',.36,600,805,.213);
    const sitting=model('seated',.25,610,814,.215);
    for(const prop of [boat,traveler,sitting]) prop.node.traverse(o=>{
      if(o.isMesh) o.material.color.setHex(prop===boat?0xb7af9f:0xd4cdc0);
    });
    const call=notes(4,'#d2e2ea');
    const glow1=sceneLight(905,791,.42,.37,'rgba(255,161,76,.62)');
    const glow2=sceneLight(1213,757,.35,.27,'rgba(255,171,94,.60)');
    const wake=waves(stage,'rgba(170,218,231,.44)');
    return (a,t)=>{
      const fall=ease(t,.25,4.71);
      propAt(moon,771,351+178*fall,a===0&&fall<.90,0,.98-.18*fall);
      propAt(crow,483,446,a===0,.063*Math.sin(t*8));
      const bob=3*Math.sin(t*1.9);
      propAt(boat,680,869+bob,true,.005*Math.sin(t*1.9));
      const rouse=ease(t,.92,2.42);
      propAt(traveler,679,809+bob,a!==3||rouse<.47,.022*rouse);
      propAt(sitting,703,815+bob,a===3&&rouse>=.47,.012*(1-rouse));
      driftNotes(call,t,a===0||a===3,a===0?488:1100,a===0?392:525,
        a===0?759:614,a===0?312:770,a===3);
      glow1.material.opacity=.70+.22*Math.sin(t*4.9);
      glow2.material.opacity=.62+.21*Math.sin(t*4.3+.9);
      wake(t,.17,.37);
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

