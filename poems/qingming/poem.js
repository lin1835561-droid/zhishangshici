/* 纸上山河 · 三年级下 · 清明 */
(function(){
  const ASSETS={
  "base": "./poems/qingming/assets/base.webp",
  "mid": "./poems/qingming/assets/mid.webp",
  "flag": "./poems/qingming/assets/flag.webp",
  "traveler_rest": "./poems/qingming/assets/traveler_rest.webp",
  "traveler_act": "./poems/qingming/assets/traveler_act.webp",
  "buffalo_rest": "./poems/qingming/assets/buffalo_rest.webp",
  "buffalo_act": "./poems/qingming/assets/buffalo_act.webp"
};
  const VOICES={
  "清明。杜牧。": "./poems/qingming/voice/title.mp3",
  "清明时节雨纷纷": "./poems/qingming/voice/line1.mp3",
  "路上行人欲断魂": "./poems/qingming/voice/line2.mp3",
  "借问酒家何处有？": "./poems/qingming/voice/line3.mp3",
  "牧童遥指杏花村": "./poems/qingming/voice/line4.mp3",
  "清明时节雨纷纷。细雨斜斜地落下来，石路湿了。": "./poems/qingming/voice/act1.mp3",
  "路上行人欲断魂。有人撑着伞，一个人低头慢慢走。": "./poems/qingming/voice/act2.mp3",
  "借问酒家何处有？他停下来问：哪里有酒家？": "./poems/qingming/voice/act3.mp3",
  "牧童遥指杏花村。牧童朝杏花深处一指，那里有面酒旗。": "./poems/qingming/voice/act4.mp3",
  "细细的春雨落到石路上，远远的山也雾蒙蒙的。": "./poems/qingming/voice/tour1.mp3",
  "行人低着头踩过水洼，身边一个同伴也没有。": "./poems/qingming/voice/tour2.mp3",
  "他向骑牛的孩子招招手，想问酒家在哪儿。": "./poems/qingming/voice/tour3.mp3",
  "顺着牧童的手往远处看，杏花里有一面写着酒的小旗。": "./poems/qingming/voice/tour4.mp3"
};
  const INFO={
  "id": "qingming",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "清明",
  "author": "杜牧",
  "seal": "杜",
  "lines": [
    "清明时节雨纷纷",
    "路上行人欲断魂",
    "借问酒家何处有？",
    "牧童遥指杏花村"
  ]
};
  const SAYS=[
  "清明时节雨纷纷。细雨斜斜地落下来，石路湿了。",
  "路上行人欲断魂。有人撑着伞，一个人低头慢慢走。",
  "借问酒家何处有？他停下来问：哪里有酒家？",
  "牧童遥指杏花村。牧童朝杏花深处一指，那里有面酒旗。"
];
  const STOPS=[
  [
    "rain",
    "清明下春雨",
    "细细的春雨落到石路上，远远的山也雾蒙蒙的。"
  ],
  [
    "traveler",
    "撑伞的行人",
    "行人低着头踩过水洼，身边一个同伴也没有。"
  ],
  [
    "question",
    "停下来问路",
    "他向骑牛的孩子招招手，想问酒家在哪儿。"
  ],
  [
    "point",
    "手指那边的杏花村",
    "顺着牧童的手往远处看，杏花里有一面写着酒的小旗。"
  ]
];
  const LINE_ORDER=[
  0,
  1,
  2,
  3
];
  const PIECES={
    traveler:[34, 22, 630, 935, 239, 982],
    traveler_hand:[330, 495, 427, 707, 367, 550],
    traveler_leg_back:[47, 855, 193, 991, 99, 902],
    traveler_leg_front:[276, 886, 416, 990, 327, 926],
    buffalo:[713, 130, 1512, 981, 1094, 969],
    boy_arm:[1086, 178, 1351, 347, 1136, 278],
    buffalo_tail:[682, 493, 841, 852, 807, 527],
    flag:[52, 13, 315, 331, 60, 48],
  };
  const MID='mid',GROUND=["#8c989c", "#74848c", "#657680"];
  const POINTS=[[.27,1.37,.33],[-.43,.49,.30],[.14,.79,.36],[.93,.91,.35]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.82,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.16,0.74,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.4,0.78,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.56,0.8,-.08],dist:[4.63,3.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xdfeaf0,keyI:.86,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x66777e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xf1e3ca,rimI:.22}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[LINE_ORDER[i]],line:LINE_ORDER[i],
    dur:[6.15,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
  function makeActors({T,stage,paper,painted,ease,lerp,E}){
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
    function rainLines(count=162){
      const g=new T.BufferGeometry();
      const posBuffer=new T.Float32BufferAttribute(new Float32Array(count*6),3);
      g.setAttribute('position',posBuffer);
      const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xd6e2e8,transparent:true,depthWrite:false}));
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
          const len=.020+(i%7)*.010;
          posBuffer.setXYZ(i*2,x,y,.230);posBuffer.setXYZ(i*2+1,x-.30*len,y-len,.231);
        }
        posBuffer.needsUpdate=true;
      };
    }
    const rain=rainLines(190);
    const fog=softOval(2.82,.66,'rgba(189,210,219,.59)');
    place(fog,902,316,.035);
    const gateLamp=softOval(.51,.39,'rgba(242,196,126,.66)',stage,3);
    place(gateLamp,1323,382,.129);
    const traveler=group(440,909,.18);
    const restPose=paper('traveler_rest',1.20,1.20,840);
    const actionPose=paper('traveler_act',1.20,1.20,840);
    restPose.position.set(0,1.20*0.4,.015);
    actionPose.position.copy(restPose.position);
    traveler.add(restPose,actionPose);
    const pose=E.wholePaperPose(restPose,actionPose);
    const footShadow=softOval(.48,.104,'rgba(29,43,52,.49)');
    const cow=group(913,762,.17);
    const quietRider=paper('buffalo_rest',.955,.955,840);
    const pointingRider=paper('buffalo_act',.955,.955,840);
    quietRider.position.set(0,.955*0.4,.015);
    pointingRider.position.copy(quietRider.position);
    cow.add(quietRider,pointingRider);
    const riderPose=E.wholePaperPose(quietRider,pointingRider);
    const hoofShadow=softOval(.62,.103,'rgba(28,41,46,.42)');
    place(hoofShadow,913,765,.118);
    const sign=group(1349,343,.186);
    joint(sign,'flag',.00044,...PIECES.flag.slice(4),.011);
    const ask=icon(.122,.148,'？','#b5c1c5');
    const puddles=Array.from({length:7},()=>decoration(.124,.052,ctx=>{
      ctx.strokeStyle='rgba(206,226,232,.69)';
      ctx.lineWidth=5;
      ctx.beginPath();ctx.ellipse(96,96,65,31,0,0,Math.PI*2);ctx.stroke();
    }));
    return (act,t)=>{
      const reveal=act===3?ease(t,.83,2.72):0;
      rain(t,act===0?.57:act===1?.50:act===2?.44:.36);
      fog.material.opacity=act===0?.71:act===1?.58:act===2?.54:.48;
      fog.position.x=.25+.18*Math.sin(t*.64);
      gateLamp.visible=reveal>.002;gateLamp.material.opacity=.64*reveal;

      traveler.visible=footShadow.visible=act>0;
      const progress=act===1?ease(t,.20,5.55):1;
      const walking=act===1?(1-ease(t,4.72,5.53)):0;
      const pace=Math.sin(t*5.4)*walking;
      const x=lerp(203,510,progress),y=lerp(945,858,progress);
      place(traveler,x,y-4*Math.abs(pace),.183);
      place(footShadow,x,y+10,.121);
      traveler.rotation.z=-.043+.016*pace;
      const question=act===2?ease(t,.67,1.56)*(1-ease(t,3.82,5.42)):0;
      pose(question);

      cow.visible=hoofShadow.visible=act>=2;
      const gesture=act===3?ease(t,.36,1.24)*(1-ease(t,4.14,5.31)):0;
      riderPose(gesture);
      cow.rotation.z=.005*Math.sin(t*2.05);

      sign.visible=reveal>.02;
      sign.scale.setScalar(.84+.16*reveal);
      sign.rotation.z=.045*Math.sin(t*3.4);
      sign.rotation.y=.16*Math.sin(t*4.2);
      const hint=act===2?ease(t,.94,1.49)*(1-ease(t,2.94,4.40)):0;
      ask.visible=hint>.01;ask.material.opacity=hint*.60;
      place(ask,547,lerp(378,344,hint),.241);

      puddles.forEach((m,i)=>{
        const u=(t*.68+i*.224)%1;
        place(m,246+i*124,965-i*49,.096);
        m.scale.setScalar(.39+u*.8);
        m.material.opacity=Math.sin(Math.PI*u)*.47;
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

