/* 纸上山河 · 四年级上 · 凉州词 */
(function(){
  const ASSETS={
  "base": "./poems/liangzhouci_wh/assets/base.webp",
  "mid": "./poems/liangzhouci_wh/assets/mid.webp",
  "drinker": "./poems/liangzhouci_wh/assets/drinker.webp",
  "musician": "./poems/liangzhouci_wh/assets/musician.webp",
  "pipa_hand": "./poems/liangzhouci_wh/assets/pipa_hand.webp",
  "reclining": "./poems/liangzhouci_wh/assets/reclining.webp",

  "companions": "./poems/liangzhouci_wh/assets/companions.webp"
};
  const VOICES={
  "凉州词。王翰。": "./poems/liangzhouci_wh/voice/title.mp3",
  "葡萄美酒夜光杯": "./poems/liangzhouci_wh/voice/line1.mp3",
  "欲饮琵琶马上催": "./poems/liangzhouci_wh/voice/line2.mp3",
  "醉卧沙场君莫笑": "./poems/liangzhouci_wh/voice/line3.mp3",
  "古来征战几人回？": "./poems/liangzhouci_wh/voice/line4.mp3",
  "葡萄美酒夜光杯。将士捧起酒杯，杯里的葡萄酒亮晶晶。": "./poems/liangzhouci_wh/voice/act1.mp3",
  "欲饮琵琶马上催。马背上的琵琶弹得急，将士举杯，趁着乐声痛快喝一回。": "./poems/liangzhouci_wh/voice/act2.mp3",
  "醉卧沙场君莫笑。哪怕我醉了躺在沙场，也请你别笑我。": "./poems/liangzhouci_wh/voice/act3.mp3",
  "古来征战几人回？自古出征的人里，有几个能平安回来呢？": "./poems/liangzhouci_wh/voice/act4.mp3",
  "夜光杯透亮亮的，里面盛着葡萄酒。将士把杯慢慢捧到面前。": "./poems/liangzhouci_wh/voice/tour1.mp3",
  "乐师骑着马，琵琶弹得又快又响。将士们跟着乐声举杯，快快痛饮。": "./poems/liangzhouci_wh/voice/tour2.mp3",
  "将士开怀饮酒，说就算醉卧沙场，也请朋友别笑。这样的豪迈里，也有说不出的悲壮。": "./poems/liangzhouci_wh/voice/tour3.mp3",
  "边塞的宴饮很热烈。举杯的人心里明白，自古有多少人出征，又有几个人回得来呢？": "./poems/liangzhouci_wh/voice/tour4.mp3"
};
  const INFO={
  "id": "liangzhouci_wh",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "凉州词",
  "author": "王翰",
  "seal": "王",
  "lines": [
    "葡萄美酒夜光杯",
    "欲饮琵琶马上催",
    "醉卧沙场君莫笑",
    "古来征战几人回？"
  ]
};
  const SAYS=[
  "葡萄美酒夜光杯。将士捧起酒杯，杯里的葡萄酒亮晶晶。",
  "欲饮琵琶马上催。马背上的琵琶弹得急，将士举杯，趁着乐声痛快喝一回。",
  "醉卧沙场君莫笑。哪怕我醉了躺在沙场，也请你别笑我。",
  "古来征战几人回？自古出征的人里，有几个能平安回来呢？"
];
  const STOPS=[
  [
    "cup",
    "将士双手捧起酒杯",
    "夜光杯透亮亮的，里面盛着葡萄酒。将士把杯慢慢捧到面前。"
  ],
  [
    "pipa",
    "马上琵琶催痛饮",
    "乐师骑着马，琵琶弹得又快又响。将士们跟着乐声举杯，快快痛饮。"
  ],
  [
    "rest",
    "醉卧沙场，君莫笑",
    "将士开怀饮酒，说就算醉卧沙场，也请朋友别笑。这样的豪迈里，也有说不出的悲壮。"
  ],
  [
    "leave",
    "征战的人，有几个能回来",
    "边塞的宴饮很热烈。举杯的人心里明白，自古有多少人出征，又有几个人回得来呢？"
  ]
];
  const PIECES={
  "drinker": [
    90,
    25,
    669,
    520,
    379,
    518
  ],
  "musician": [
    866,
    20,
    1416,
    521,
    1141,
    519
  ],
  "pipa_hand": [
    1054,
    152,
    1178,
    223,
    1103,
    179
  ],
  "reclining": [
    47,
    576,
    797,
    999,
    422,
    997
  ],
  "companions": [
    0,
    0,
    588,
    360,
    294,
    358
  ]
};
  const MID='mid',GROUND=["#a18465", "#a17d62", "#8c6c54"];
  const POINTS=[[-0.2, 0.69, 0.35], [0.45, 0.83, 0.33], [0.16, 0.49, 0.36], [0.66, 0.67, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.03,0.77,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.22,0.77,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.42,0.71,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.57,0.75,-.08],dist:[4.71,3.84],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[i],line:i,
    dur:[6.05,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
    function prop(key,unit,x,y,z=.13){
      const root=group(x,y,z);
      joint(root,key,unit,...PIECES[key].slice(4),.006);
      return root;
    }
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
    }
    function flag(x,y,w,h,color){
      const pole=new T.Group();
      place(pole,x,y,.093);stage.add(pole);
      const rod=new T.Mesh(new T.PlaneGeometry(.012,h*.74),new T.MeshBasicMaterial({color:0x755a44}));
      rod.position.y=h*.34;pole.add(rod);
      const cloth=decoration(w,h*.49,ctx=>{
        ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,28);
        ctx.bezierCurveTo(71,6,91,51,190,52);
        ctx.bezierCurveTo(134,93,175,120,190,148);
        ctx.bezierCurveTo(82,135,59,117,0,137);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(253,216,152,.36)';ctx.lineWidth=6;
        ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(75,20,114,61,184,61);ctx.stroke();
      },pole);
      cloth.position.set(w/2,h*.57,.002);
      return cloth;
    }
    function dust(count, color){
      return Array.from({length:count},()=>softOval(.36,.127,color,stage,3));
    }
    const seated=prop('drinker',.00127,530,909,.179);
    shadow(seated,.55);
    const playing=group(1176,872,.139);
    const musicAnchor=PIECES.musician.slice(4);
    const pluck=joint(playing,'pipa_hand',.00160,...musicAnchor,-.012);
    const pluckSeam=E.limitPaperSleeve(pluck,-0.105,0.105);
    joint(playing,'musician',.00160,...musicAnchor,.006);
    shadow(playing,.74);
    const asleep=prop('reclining',.00123,585,929,.181);
    shadow(asleep,.69);
    const cupGleam=softOval(.25,.23,'rgba(227,247,186,.61)',seated,3);
    cupGleam.position.set(.061,.443,.029);
    const amber=softOval(.39,.29,'rgba(255,192,117,.68)',stage,4);
    const pennant=flag(170,414,.30,.47,'#a94f35');
    const notes=[icon(.079,.099,'♪','#f4d796'),icon(.074,.091,'♪','#f4d796'),icon(.066,.085,'♪','#eccd94')];
    const companions=prop('companions',.00118,993,915,.182);
    shadow(companions,.58);
    const dusk=softOval(2.0,1.24,'rgba(45,50,76,.56)',stage,5);
    return (act,t)=>{
      const lift=act===0?ease(t,.31,2.63):1;
      const toast=act===1?.17*Math.sin(Math.PI*ease(t,.79,3.82)):0;
      const lie=act===2?ease(t,.45,2.11):1;
      seated.visible=act<=1||act===2&&lie<.49;
      place(seated,act===1?563:527,904-15*lift-13*toast,.179);
      seated.rotation.z=(act<=1?lerp(.054,-.10,lift)-toast:-.50*lie);
      const sway=act===1?Math.sin(t*11):0;
      playing.visible=act===1;
      place(playing,lerp(1288,1151,ease(t,.1,1.63)),858-8*Math.abs(sway),.147);
      playing.rotation.z=.025*sway;
      pluck.rotation.z=.105*sway;
      pluckSeam();
      asleep.visible=act===2&&lie>=.49;
      place(asleep,act===3?614:581,922,.178);
      asleep.rotation.z=act===2?lerp(.40,0,lie):.009*Math.sin(t*2);
      asleep.scale.y=.99+.016*Math.sin(t*2.3);
      cupGleam.visible=act<=1;cupGleam.material.opacity=.52+.24*Math.sin(t*2.1);
      amber.visible=act>=2;
      place(amber,act===0?609:944,act===0?743-49*lift:868,.198);
      amber.material.opacity=act===0?.49+.22*Math.sin(t*2.68):.23;
      pennant.rotation.y=.30*Math.sin(t*4.3);pennant.rotation.z=.074*Math.sin(t*4.7);
      notes.forEach((m,i)=>{
        const u=ease(t,.75+i*.61,2.50+i*.61);
        m.visible=act===1&&u>0&&u<1;
        place(m,1122-u*204-i*52,582-u*129-i*23,.250);
        m.material.opacity=Math.sin(Math.PI*u);m.rotation.z=.17*Math.sin(u*2+i);
      });
      companions.visible=act>=1;
      place(companions,act===1?833:954,act===1?908:916,.177);
      companions.scale.setScalar(act===1?.81:act===2?.94:1);
      companions.rotation.z=(act<3?.032:.010)*Math.sin(t*2.6);
      dusk.visible=act===3;
      place(dusk,1028,519,.145);
      dusk.material.opacity=.24+.24*ease(t,.78,5.63);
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

