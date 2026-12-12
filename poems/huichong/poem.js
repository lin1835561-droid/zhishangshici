/* 纸上山河 · 三年级下 · 惠崇春江晚景 */
(function(){
  const ASSETS={
  "base": "./poems/huichong/assets/base.webp",
  "mid": "./poems/huichong/assets/mid.webp",
  "peach_branch": "./poems/huichong/assets/peach_branch.webp",
  "peach_blossom": "./poems/huichong/assets/peach_blossom.webp",
  "seedling": "./poems/huichong/assets/seedling.webp",
  "duck_body": "./poems/huichong/assets/duck_body.webp",
  "duck_head": "./poems/huichong/assets/duck_head.webp",
  "duck_wing": "./poems/huichong/assets/duck_wing.webp",
  "puffer_body": "./poems/huichong/assets/puffer_body.webp",
  "puffer_tail": "./poems/huichong/assets/puffer_tail.webp",
  "peach_blossom_b": "./poems/huichong/assets/peach_blossom_b.webp",
  "peach_blossom_c": "./poems/huichong/assets/peach_blossom_c.webp",
  "duck_foot_l": "./poems/huichong/assets/duck_foot_l.webp",
  "duck_foot_r": "./poems/huichong/assets/duck_foot_r.webp"
};
  const VOICES={
  "惠崇春江晚景。苏轼。": "./poems/huichong/voice/title.mp3",
  "竹外桃花三两枝": "./poems/huichong/voice/line1.mp3",
  "春江水暖鸭先知": "./poems/huichong/voice/line2.mp3",
  "蒌蒿满地芦芽短": "./poems/huichong/voice/line3.mp3",
  "正是河豚欲上时": "./poems/huichong/voice/line4.mp3",
  "竹外桃花三两枝。绿竹外头，粉红的桃花一朵朵开了。": "./poems/huichong/voice/act1.mp3",
  "春江水暖鸭先知。春水暖了，小鸭跳下水，脚蹼划呀划。": "./poems/huichong/voice/act2.mp3",
  "蒌蒿满地芦芽短。地上满是蒌蒿，短短的芦芽冒出来。": "./poems/huichong/voice/act3.mp3",
  "正是河豚欲上时。圆圆的河豚摇着尾巴，往上游去了。": "./poems/huichong/voice/act4.mp3",
  "从竹林边探出来的是桃枝。看，花苞一朵朵打开啦。": "./poems/huichong/voice/tour1.mp3",
  "小鸭跳进暖暖的水里，蹬着两只脚蹼游走了。": "./poems/huichong/voice/tour2.mp3",
  "一大片低低的蒌蒿中，冒出几根尖尖的嫩芦芽。": "./poems/huichong/voice/tour3.mp3",
  "顺着纹路看，水往下游流。圆滚滚的河豚摆着尾巴，往相反的方向游。": "./poems/huichong/voice/tour4.mp3"
};
  const INFO={
  "id": "huichong",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "惠崇春江晚景",
  "author": "苏轼",
  "seal": "苏",
  "lines": [
    "竹外桃花三两枝",
    "春江水暖鸭先知",
    "蒌蒿满地芦芽短",
    "正是河豚欲上时"
  ]
};
  const SAYS=[
  "竹外桃花三两枝。绿竹外头，粉红的桃花一朵朵开了。",
  "春江水暖鸭先知。春水暖了，小鸭跳下水，脚蹼划呀划。",
  "蒌蒿满地芦芽短。地上满是蒌蒿，短短的芦芽冒出来。",
  "正是河豚欲上时。圆圆的河豚摇着尾巴，往上游去了。"
];
  const STOPS=[
  [
    "peach",
    "竹外开桃花",
    "从竹林边探出来的是桃枝。看，花苞一朵朵打开啦。"
  ],
  [
    "duck",
    "小鸭先下水",
    "小鸭跳进暖暖的水里，蹬着两只脚蹼游走了。"
  ],
  [
    "shoot",
    "芦芽冒出地面",
    "一大片低低的蒌蒿中，冒出几根尖尖的嫩芦芽。"
  ],
  [
    "fish",
    "河豚逆流游",
    "顺着纹路看，水往下游流。圆滚滚的河豚摆着尾巴，往相反的方向游。"
  ]
];
  const PIECES={
    duck_body:[132, 220, 537, 430, 378, 418],
    duck_head:[301, 27, 609, 282, 431, 226],
    duck_wing:[152, 140, 423, 362, 330, 249],
    duck_foot_l:[180, 385, 298, 509, 241, 419],
    duck_foot_r:[398, 390, 548, 497, 428, 419],
    puffer_body:[991, 94, 1410, 436, 1190, 271],
    puffer_tail:[861, 151, 1067, 374, 1024, 265],
    peach_branch:[66, 552, 679, 990, 114, 965],
    peach_blossom:[173, 564, 495, 789, 348, 702],
    peach_blossom_b:[72, 709, 275, 912, 176, 812],
    peach_blossom_c:[468, 686, 654, 878, 556, 791],
    seedling:[991, 541, 1301, 916, 1121, 911],
  };
  const MID='mid',GROUND=["#9f9d72", "#94a584", "#77a797"];
  const POINTS=[[-0.58, 1.43, 0.33], [0.63, 0.87, 0.33], [-0.44, 0.47, 0.33], [0.52, 0.68, 0.33]];
  const VIEWS=[
    {pitch:0.134,yaw:0,target:[0.03,0.87,-.08],dist:[5.66,4.8],noFit:true},
    {pitch:0.125,yaw:0,target:[0.2,0.79,-.08],dist:[5.23,4.39],noFit:true},
    {pitch:0.117,yaw:0,target:[0.31,0.72,-.08],dist:[4.83,4.02],noFit:true},
    {pitch:0.107,yaw:0,target:[0.44,0.79,-.08],dist:[4.48,3.75],noFit:true},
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp}){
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
    const current=waves(stage,'rgba(214,249,203,.70)');
    const warm=softOval(1.34,.54,'rgba(255,225,139,.42)');
    place(warm,960,570,.035);
    const branches=[group(210,523,.12),group(204,399,.080),group(330,326,.073)];
    const opening=branches.map((branch,i)=>{
      const unit=[.00138,.00100,.00074][i];
      joint(branch,'peach_branch',unit,114,965,0);
      return ['peach_blossom','peach_blossom_b','peach_blossom_c'].map(key=>
        joint(branch,key,unit,114,965,.02));
    });
    const ducks=Array.from({length:2},(_,i)=>{
      const r=group(768,512,.13+i*.022);
      const unit=i===0?.00139:.00118;
      const footL=joint(r,'duck_foot_l',unit,378,418,-.026);
      const footR=joint(r,'duck_foot_r',unit,378,418,-.021);
      const wing=joint(r,'duck_wing',unit,378,418,-.014);
      const head=joint(r,'duck_head',unit,378,418,-.010);
      joint(r,'duck_body',unit,378,418,.004);
      const ripple=softOval(.42,.09,'rgba(218,249,214,.83)',r);
      ripple.position.set(-.075,-.033,-.06);
      return {r,head,footL,footR,wing,ripple};
    });
    const shoots=[[277,786],[356,847],[468,788],[508,885],[672,862],[740,900],[800,790],[938,913],[1013,946],[333,701]].map(
      ([x,y],i)=>{
        const r=group(x,y,.090+i*.002);
        joint(r,'seedling',.00037+(i%3)*.000056,1121,911,.008);
        return r;
      });
    const fish=Array.from({length:3},(_,i)=>{
      const r=group(768,512,.14+i*.022);
      const unit=[.00101,.00081,.00070][i];
      const tail=joint(r,'puffer_tail',unit,1190,271,-.017);
      joint(r,'puffer_body',unit,1190,271,.006);
      r.traverse(o=>{if(o.isMesh)o.material.color.setRGB(.84,.97,.84);});
      return {r,tail};
    });
    const waterGlass=softOval(2.1,.63,'rgba(103,216,189,.36)',stage,4);
    place(waterGlass,1086,710,.25);
    const drift=Array.from({length:4},(_,i)=>{
      const mesh=decoration(.63+i*.09,.085,ctx=>{
        const gradient=ctx.createLinearGradient(0,0,192,0);
        gradient.addColorStop(0,'transparent');gradient.addColorStop(.29,'rgba(192,240,218,.54)');
        gradient.addColorStop(.74,'rgba(192,240,218,.34)');gradient.addColorStop(1,'transparent');
        ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(0,92);
        ctx.bezierCurveTo(57,42,118,121,187,91);ctx.bezierCurveTo(133,138,54,61,0,104);ctx.fill();
      },stage,4);
      return mesh;
    });
    return (act,t)=>{
      current(t,act===1?.55:act===3?.44:.15,.38);
      warm.material.opacity=act===1?.59+.14*Math.sin(t*1.5):.26;
      opening.forEach((flowers,i)=>{
        branches[i].rotation.z=.025*Math.sin(t*1.9+i);
        flowers.forEach((petal,j)=>{
          const start=.5+i*.34+j*.77;
          const amount=act===0?ease(t,start,start+1.05):1;
          petal.scale.setScalar(lerp(.19,1,amount));
          petal.rotation.z=(1-amount)*.34;
        });
      });
      ducks.forEach(({r,head,footL,footR,wing,ripple},i)=>{
        r.visible=act===1;
        if(!r.visible)return;
        const u=Math.max(0,t-i*.61);
        const approach=ease(u,.13,1.11);
        const plunge=ease(u,1.11,1.81);
        const swim=ease(u,1.81,5.97);
        const y=lerp(619-i*46,650-i*74,plunge)-75*Math.sin(Math.PI*plunge)+8*Math.sin(u*5)*plunge;
        place(r,lerp(490-i*48,645-i*42,approach)+(210-i*56)*plunge+(467-i*42)*swim,y-i*16,.13+i*.032);
        const kick=Math.sin(u*(plunge>.95?11.0:8.1)+i*1.2);
        footL.rotation.z=.53*kick;footR.rotation.z=-.52*kick;
        head.rotation.z=.16*Math.sin(u*4.2+i);
        head.rotation.y=.15*Math.cos(u*3.3+i);
        wing.rotation.z=.082*Math.sin(u*6.1);
        r.rotation.z=.12*Math.sin(Math.PI*plunge);
        ripple.material.opacity=plunge*(.57+.24*Math.cos(u*5.8));
      });
      shoots.forEach((shoot,i)=>{
        shoot.visible=act===2;
        const begin=.23+i*.32;
        const growth=ease(t,begin,begin+.9);
        shoot.scale.y=Math.max(.001,growth);
        shoot.rotation.z=.11*Math.sin(t*2.6+i)*growth;
      });
      waterGlass.visible=act===3;
      drift.forEach((mark,i)=>{
        mark.visible=act===3;
        const u=(t*.31+i*.22)%1;
        place(mark,791+u*691,575+i*62+u*104,.259);
        mark.material.opacity=Math.sin(Math.PI*u);
      });
      fish.forEach(({r,tail},i)=>{
        r.visible=act===3;
        const u=ease(t,.10+i*.33,5.96+i*.18);
        place(r,1455-i*113-u*(380-i*32),602+i*84-u*(91+i*21)+15*Math.sin(t*2.55+i),.18+i*.021);
        r.scale.x=-1;
        r.rotation.z=.087*Math.sin(t*2.55+i);
        tail.rotation.y=.42*Math.sin(t*10+i*2);
        tail.rotation.z=.10*Math.sin(t*10+i*2);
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

