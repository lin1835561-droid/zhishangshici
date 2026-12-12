/* 纸上山河 · 四年级下 · 独坐敬亭山 */
(function(){
  const ASSETS={
  "base": "./poems/duzuojingtingshan/assets/base.webp",
  "mid": "./poems/duzuojingtingshan/assets/mid.webp",
  "poet": "./poems/duzuojingtingshan/assets/poet.webp",
  "bird": "./poems/duzuojingtingshan/assets/bird.webp",
  "cloud": "./poems/duzuojingtingshan/assets/cloud.webp",
  "wingdown": "./poems/duzuojingtingshan/assets/wingdown.webp",
  "rock": "./poems/duzuojingtingshan/assets/rock.webp",
  "twig": "./poems/duzuojingtingshan/assets/twig.webp",
  "bird_joint": "./poems/duzuojingtingshan/assets/bird_joint.webp"
};
  const VOICES={
  "独坐敬亭山。李白。": "./poems/duzuojingtingshan/voice/title.mp3",
  "众鸟高飞尽": "./poems/duzuojingtingshan/voice/line1.mp3",
  "孤云独去闲": "./poems/duzuojingtingshan/voice/line2.mp3",
  "相看两不厌": "./poems/duzuojingtingshan/voice/line3.mp3",
  "只有敬亭山": "./poems/duzuojingtingshan/voice/line4.mp3",
  "众鸟高飞尽。一群小鸟越飞越高，最后全飞出了画面。": "./poems/duzuojingtingshan/voice/act1.mp3",
  "孤云独去闲。天上那一片云，慢悠悠地飘走了。": "./poems/duzuojingtingshan/voice/act2.mp3",
  "相看两不厌。李白抬头看山，坐了许久也看不够。": "./poems/duzuojingtingshan/voice/act3.mp3",
  "只有敬亭山。鸟和云都走了，只剩下李白和敬亭山。": "./poems/duzuojingtingshan/voice/act4.mp3",
  "看看最后一只鸟飞到哪里。天空里慢慢一只鸟都没有了。": "./poems/duzuojingtingshan/voice/tour1.mp3",
  "天空只有这片云，慢慢横着飘，山还在老地方。": "./poems/duzuojingtingshan/voice/tour2.mp3",
  "他坐在石头上，脸朝着敬亭山，抬起头静静地看。": "./poems/duzuojingtingshan/voice/tour3.mp3",
  "四周空下来了，人没走，山也没动。": "./poems/duzuojingtingshan/voice/tour4.mp3"
};
  const INFO={
  "id": "duzuojingtingshan",
  "title": "独坐敬亭山",
  "author": "李白",
  "seal": "白",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "众鸟高飞尽",
    "孤云独去闲",
    "相看两不厌",
    "只有敬亭山"
  ]
};
  const CUES=[
  "众鸟高飞尽",
  "孤云独去闲",
  "相看两不厌",
  "只有敬亭山"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "众鸟高飞尽。一群小鸟越飞越高，最后全飞出了画面。",
  "孤云独去闲。天上那一片云，慢悠悠地飘走了。",
  "相看两不厌。李白抬头看山，坐了许久也看不够。",
  "只有敬亭山。鸟和云都走了，只剩下李白和敬亭山。"
];
  const STOPS=[
  [
    "act0",
    "鸟儿一只只飞走",
    "看看最后一只鸟飞到哪里。天空里慢慢一只鸟都没有了。"
  ],
  [
    "act1",
    "最后一片云",
    "天空只有这片云，慢慢横着飘，山还在老地方。"
  ],
  [
    "act2",
    "小小的人，大大的山",
    "他坐在石头上，脸朝着敬亭山，抬起头静静地看。"
  ],
  [
    "act3",
    "只剩他和这一座山",
    "四周空下来了，人没走，山也没动。"
  ]
];
  const GROUND=[
  "#8d9a87",
  "#708b80",
  "#526e65"
];
  const PIECES={
  "poet": [
    46,
    84,
    490,
    456,
    268,
    441
  ],
  "bird": [
    623,
    75,
    914,
    436,
    768,
    262
  ],
  "bird_joint": [
    623,
    78,
    836,
    339,
    804,
    297
  ],
  "cloud": [
    1069,
    176,
    1491,
    343,
    1280,
    262
  ],
  "wingdown": [
    72,
    668,
    437,
    914,
    254,
    795
  ],
  "rock": [
    555,
    664,
    972,
    875,
    763,
    866
  ],
  "twig": [
    1105,
    573,
    1476,
    947,
    1290,
    932
  ]
};
  const POINTS=[
  [
    0.014,
    1.416,
    0.34
  ],
  [
    0.416,
    1.213,
    0.34
  ],
  [
    -0.277,
    0.436,
    0.34
  ],
  [
    0.299,
    0.875,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.275,1.111,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.482,1.030,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.266,0.718,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.498,0.894,-.08],dist:[5.08,4.20],noFit:true},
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
    const birds=Array.from({length:7},(_,i)=>model('bird',.142-i*.012,450,445,.11+i*.008));
    const cloud=model('cloud',.81,1104,290,.061);
    const rock=model('rock',.70,551,928,.116);
    const poet=model('poet',.50,565,871,.163);
    return (a,t)=>{
      const u=ease(t,.20,5.3);
      propAt(cloud,lerp(711,1830,a===1?u:0),a===1?325:306,a===0||a===1&&u<1,.005);
      birds.forEach((p,i)=>{
        const v=ease(t,.10+i*.22,3.49+i*.4);
        propAt(p,lerp(450+i*93,1260+i*112,v),lerp(428-i*17,-143-i*21,v)+14*Math.sin(t*8+i),
          a===0&&v<1,.18+.12*Math.sin(t*7+i),1-v*.56);
        flap(p,t*20+i);
      });
      propAt(rock,530,954,true);
      const lift=a===2?ease(t,.23,2.5):1;
      propAt(poet,530,883,a>=2,.08*lift);
      if(poet.hinge)poet.hinge.rotation.z=.21*lift;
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

