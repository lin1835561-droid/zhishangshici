/* 纸上山河 · 四年级下 · 蜂 */
(function(){
  const ASSETS={
  "base": "./poems/feng_luoyin/assets/base.webp",
  "mid": "./poems/feng_luoyin/assets/mid.webp",
  "bee": "./poems/feng_luoyin/assets/bee.webp",
  "hive": "./poems/feng_luoyin/assets/hive.webp",
  "meadow": "./poems/feng_luoyin/assets/meadow.webp",
  "honey": "./poems/feng_luoyin/assets/honey.webp",
  "flower": "./poems/feng_luoyin/assets/flower.webp",
  "bee_joint": "./poems/feng_luoyin/assets/bee_joint.webp",
  "harvest": "./poems/feng_luoyin/assets/harvest.webp"
};
  const VOICES={
  "蜂。罗隐。": "./poems/feng_luoyin/voice/title.mp3",
  "不论平地与山尖": "./poems/feng_luoyin/voice/line1.mp3",
  "无限风光尽被占": "./poems/feng_luoyin/voice/line2.mp3",
  "采得百花成蜜后": "./poems/feng_luoyin/voice/line3.mp3",
  "为谁辛苦为谁甜？": "./poems/feng_luoyin/voice/line4.mp3",
  "不论平地与山尖。平地有蜜蜂，山尖的花上也有。": "./poems/feng_luoyin/voice/act1.mp3",
  "无限风光尽被占。平地和山尖的繁花，到处都有蜜蜂在忙着采蜜。": "./poems/feng_luoyin/voice/act2.mp3",
  "采得百花成蜜后。蜜蜂带着花粉回巢，巢口滴出蜜。": "./poems/feng_luoyin/voice/act3.mp3",
  "为谁辛苦为谁甜？蜜蜂辛辛苦苦酿出甜蜜，自己却享受不到。到底是在为谁辛苦、为谁酿甜呢？": "./poems/feng_luoyin/voice/act4.mp3",
  "低处花间飞过一只，高高的山坡还有好几只。": "./poems/feng_luoyin/voice/tour1.mp3",
  "蜂落下歇一歇，头凑进花里，再换一朵。": "./poems/feng_luoyin/voice/tour2.mp3",
  "蜜蜂进了巢，小巢门下慢慢亮出一滴金色的蜜。": "./poems/feng_luoyin/voice/tour3.mp3",
  "人取走了蜂蜜，蜜蜂又飞向远处的花丛，继续辛勤采蜜。诗人在问，谁在辛苦，谁得了甜？": "./poems/feng_luoyin/voice/tour4.mp3"
};
  const INFO={
  "id": "feng_luoyin",
  "title": "蜂",
  "author": "罗隐",
  "seal": "罗",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "不论平地与山尖",
    "无限风光尽被占",
    "采得百花成蜜后",
    "为谁辛苦为谁甜？"
  ]
};
  const CUES=[
  "不论平地与山尖",
  "无限风光尽被占",
  "采得百花成蜜后",
  "为谁辛苦为谁甜？"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "不论平地与山尖。平地有蜜蜂，山尖的花上也有。",
  "无限风光尽被占。平地和山尖的繁花，到处都有蜜蜂在忙着采蜜。",
  "采得百花成蜜后。蜜蜂带着花粉回巢，巢口滴出蜜。",
  "为谁辛苦为谁甜？蜜蜂辛辛苦苦酿出甜蜜，自己却享受不到。到底是在为谁辛苦、为谁酿甜呢？"
];
  const STOPS=[
  [
    "act0",
    "两处都找得到蜂",
    "低处花间飞过一只，高高的山坡还有好几只。"
  ],
  [
    "act1",
    "蜜蜂忙着采蜜",
    "蜂落下歇一歇，头凑进花里，再换一朵。"
  ],
  [
    "act2",
    "看它怎么回家",
    "蜜蜂进了巢，小巢门下慢慢亮出一滴金色的蜜。"
  ],
  [
    "act3",
    "谁在辛苦，谁得了甜",
    "人取走了蜂蜜，蜜蜂又飞向远处的花丛，继续辛勤采蜜。诗人在问，谁在辛苦，谁得了甜？"
  ]
];
  const GROUND=[
  "#86a65f",
  "#729557",
  "#52784c"
];
  const PIECES={
  "bee": [
    38,
    80,
    497,
    446,
    267,
    270
  ],
  "bee_joint": [
    38,
    80,
    262,
    293,
    261,
    230
  ],
  "hive": [
    572,
    41,
    951,
    474,
    761,
    456
  ],
  "meadow": [
    72,
    547,
    446,
    976,
    259,
    958
  ],
  "honey": [
    658,
    589,
    868,
    923,
    763,
    762
  ],
  "flower": [
    1106,
    562,
    1463,
    984,
    1284,
    967
  ],
  "harvest": [
    55,
    5,
    1474,
    1018,
    764,
    998
  ]
};
  const POINTS=[
  [
    0.406,
    1.0,
    0.34
  ],
  [
    -0.175,
    0.616,
    0.34
  ],
  [
    0.819,
    0.908,
    0.34
  ],
  [
    0.225,
    0.442,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.445,0.943,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.233,0.791,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.688,0.907,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.465,0.721,-.08],dist:[5.08,4.20],noFit:true},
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
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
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
    const bees=Array.from({length:6},(_,i)=>model('bee',.213-i*.014,620,650,.18+i*.009));
    const flowers=Array.from({length:3},(_,i)=>model('flower',.23,520+i*212,788,.138+i*.009));
    const hive=model('hive',.30,1290,364,.013);
    const drop=model('honey',.096,1192,644,.23);
    const harvest=model('harvest',.99,1302,863,.211);
    shadow(harvest.node,.78,.37);
    const glow=softOval(.24,.30,'rgba(255,195,69,.83)');
    return (a,t)=>{
      const arrive=ease(t,.16,3.23);
      propAt(hive,1290,364,a===2,0);
      propAt(drop,1225,611+42*ease(t,3.0,4.71),a===2&&t>2.9,0,.46+ease(t,3.0,4.1)*.54);
      glow.visible=a===2&&t>2.9;glow.material.opacity=.37;
      place(glow,1225,628,.218);
      propAt(harvest,1148,928,a===3,0,.82);
      flowers.forEach((p,i)=>propAt(p,612+i*245,958-i*78,a<=1,0,.78));
      bees.forEach((p,i)=>{
        const close=i<3,x0=close?389+i*212:917+(i-3)*123,y0=close?669-i*24:481-(i-3)*18;
        const nectar=ease(t,.56+i*.28,1.9+i*.25);
        const motion=1-(a===1?nectar:0);
        const depart=ease(t,.16+i*.21,3.33+i*.24);
        const x=a===2?lerp(x0,1220,arrive):a===3?lerp(1100+i*28,473+i*91,depart)+32*Math.sin(t*5.5+i*1.9)*depart:x0+93*Math.sin(t*4.1+i)*motion;
        const y=a===2?lerp(y0,543,arrive):a===3?lerp(560-i*49,377+(i%3)*66,depart)+31*Math.cos(t*5.3+i*2.1)*depart:y0+56*Math.cos(t*4+i)*motion+nectar*(a===1?54:0);
        propAt(p,x,y,a<2||(a===2?i<3&&arrive<1:i<5),a===1?-.39*nectar:.12*Math.cos(t*5+i),a===3?.57:close?1:.73);
        p.node.scale.x*=a===3?-1:1;
        flap(p,t*44+i,.35+.65*motion);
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

