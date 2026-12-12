/* 纸上山河 · 六年级下 · 卜算子·送鲍浩然之浙东 */
(function(){
  const ASSETS={
  "base": "./poems/busuanzi_songbaohaoran/assets/base.webp",
  "mid": "./poems/busuanzi_songbaohaoran/assets/mid.webp",
  "friends": "./poems/busuanzi_songbaohaoran/assets/friends.webp",
  "traveler": "./poems/busuanzi_songbaohaoran/assets/traveler.webp",
  "sail": "./poems/busuanzi_songbaohaoran/assets/sail.webp",
  "petal": "./poems/busuanzi_songbaohaoran/assets/petal.webp",
  "farewell": "./poems/busuanzi_songbaohaoran/assets/farewell.webp",
  "jiangnan": "./poems/busuanzi_songbaohaoran/assets/jiangnan.webp"
};
  const VOICES={
  "卜算子·送鲍浩然之浙东。王观。": "./poems/busuanzi_songbaohaoran/voice/title.mp3",
  "水是眼波横": "./poems/busuanzi_songbaohaoran/voice/line1.mp3",
  "山是眉峰聚": "./poems/busuanzi_songbaohaoran/voice/line2.mp3",
  "欲问行人去那边": "./poems/busuanzi_songbaohaoran/voice/line3.mp3",
  "眉眼盈盈处": "./poems/busuanzi_songbaohaoran/voice/line4.mp3",
  "才始送春归": "./poems/busuanzi_songbaohaoran/voice/line5.mp3",
  "又送君归去": "./poems/busuanzi_songbaohaoran/voice/line6.mp3",
  "若到江南赶上春": "./poems/busuanzi_songbaohaoran/voice/line7.mp3",
  "千万和春住": "./poems/busuanzi_songbaohaoran/voice/line8.mp3",
  "水是眼波横。江水的光从眼前柔柔横过。": "./poems/busuanzi_songbaohaoran/voice/act1.mp3",
  "山是眉峰聚。远处两边山峰拢在一起，像微微聚起的眉。": "./poems/busuanzi_songbaohaoran/voice/act2.mp3",
  "欲问行人去那边？眉眼盈盈处。送行的人问，朋友要到哪里？他去的浙东，就在这样眉目秀丽的山水之间。": "./poems/busuanzi_songbaohaoran/voice/act3.mp3",
  "才始送春归，又送君归去。刚送走春天，又送朋友启程。": "./poems/busuanzi_songbaohaoran/voice/act4.mp3",
  "若到江南赶上春，千万和春住。若到江南还赶得上春天，愿你和这份好春光多相处些时候。": "./poems/busuanzi_songbaohaoran/voice/act5.mp3",
  "江水的光从眼前柔柔横过。词人说那流动的光，像人的眼波。": "./poems/busuanzi_songbaohaoran/voice/tour1.mp3",
  "远处两边山峰拢在一起，像微微聚起的眉。看到的仍是江南的山形。": "./poems/busuanzi_songbaohaoran/voice/tour2.mp3",
  "朋友要往山水间去。送行的人问，朋友要到哪里？他去的浙东，就在这样眉目秀丽的山水之间。": "./poems/busuanzi_songbaohaoran/voice/tour3.mp3",
  "刚送走春天，又送朋友启程。花瓣向远处飘去，朋友也慢慢离开岸边。": "./poems/busuanzi_songbaohaoran/voice/tour4.mp3",
  "若到江南还赶得上春天，愿你和这份好春光多相处些时候。这是词人心里的祝愿。": "./poems/busuanzi_songbaohaoran/voice/tour5.mp3"
};
  const INFO={
  "id": "busuanzi_songbaohaoran",
  "title": "卜算子·送鲍浩然之浙东",
  "author": "王观",
  "seal": "观",
  "grade": "六年级下",
  "gradeNum": 6,
  "lines": [
    "水是眼波横",
    "山是眉峰聚",
    "欲问行人去那边",
    "眉眼盈盈处",
    "才始送春归",
    "又送君归去",
    "若到江南赶上春",
    "千万和春住"
  ]
};
  const CUES=[
  "水是眼波横",
  "山是眉峰聚",
  "欲问行人去那边？眉眼盈盈处",
  "才始送春归，又送君归去",
  "若到江南赶上春，千万和春住"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  4,
  6
];
  const SAYS=[
  "水是眼波横。江水的光从眼前柔柔横过。",
  "山是眉峰聚。远处两边山峰拢在一起，像微微聚起的眉。",
  "欲问行人去那边？眉眼盈盈处。送行的人问，朋友要到哪里？他去的浙东，就在这样眉目秀丽的山水之间。",
  "才始送春归，又送君归去。刚送走春天，又送朋友启程。",
  "若到江南赶上春，千万和春住。若到江南还赶得上春天，愿你和这份好春光多相处些时候。"
];
  const STOPS=[
  [
    "act1",
    "水波像眼神流转",
    "江水的光从眼前柔柔横过。词人说那流动的光，像人的眼波。"
  ],
  [
    "act2",
    "山峰像微拢的眉",
    "远处两边山峰拢在一起，像微微聚起的眉。看到的仍是江南的山形。"
  ],
  [
    "act3",
    "朋友要往山水间去",
    "朋友要往山水间去。送行的人问，朋友要到哪里？他去的浙东，就在这样眉目秀丽的山水之间。"
  ],
  [
    "act4",
    "送春也送友人",
    "刚送走春天，又送朋友启程。花瓣向远处飘去，朋友也慢慢离开岸边。"
  ],
  [
    "act5",
    "愿友人留住春光",
    "若到江南还赶得上春天，愿你和这份好春光多相处些时候。这是词人心里的祝愿。"
  ]
];
  const GROUND=[
  "#739482",
  "#a1b88e",
  "#455c59"
];
  const PIECES={
  "friends": [
    28,
    48,
    471,
    484,
    250,
    471
  ],
  "traveler": [
    606,
    0,
    1012,
    479,
    809,
    465
  ],
  "sail": [
    1072,
    55,
    1498,
    438,
    1302,
    407
  ],
  "petal": [
    596,
    592,
    936,
    924,
    766,
    761
  ],
  "farewell": [
    1142,
    531,
    1375,
    976,
    1258,
    963
  ]
};
  const POINTS=[
  [
    0.114,
    0.556,
    0.32
  ],
  [
    0.161,
    1.132,
    0.32
  ],
  [
    -0.062,
    0.655,
    0.32
  ],
  [
    0.187,
    0.667,
    0.32
  ],
  [
    0.237,
    0.771,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.245,yaw:-0.055,target:[0.290,0.740,-.08],dist:[7.54,6.56],noFit:true},
    {pitch:0.090,yaw:-0.013,target:[0.350,1.070,-.08],dist:[7.14,6.23],noFit:true},
    {pitch:0.155,yaw:-0.072,target:[0.270,0.670,-.08],dist:[6.48,5.60],noFit:true},
    {pitch:0.120,yaw:0.090,target:[0.560,0.800,-.08],dist:[6.03,5.34],noFit:true},
    {pitch:0.130,yaw:0.030,target:[0.550,0.850,-.08],dist:[5.66,4.92],noFit:true},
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
    function surface(canvasKey,holder){
      const panel=paper(canvasKey,W,H,1536);
      panel.position.set(0,H/2,.021);
      holder.add(panel);
      return panel;
    }
    function fleet(key,n,w,z=.22){
      return Array.from({length:n},(_,i)=>model(key,w*(1+i%3*.11),768,680,z+i*.0007));
    }
    function shimmer(parts,t,visible,origin,span,tilt=0,pace=.24){
      parts.forEach((m,i)=>{
        const u=(t*pace+i*.173)%1;
        const w=Math.sin(u*Math.PI);
        propAt(m,origin[0]+span[0]*u+i%4*41,origin[1]+span[1]*u+(i*23)%95-29*w,visible,
          tilt+u*2.9+i*.23,.52+.41*w);
      });
    }
    function bLight(x,y,c,width=.75,height=.58){
      return sceneLight(x,y,width,height,c);
    }
    function gloss(columns,a,t){
      columns.forEach((o,i)=>o(t-i*.35,a*(.81+.19*Math.sin(t*2.8+i))));
    }
    function beam(path,c,w=.04){
      return trail(path,c,w);
    }
    function portal(panel,on){
      panel.visible=on;
      layers[1].mesh.visible=!on;
    }
    const vision=surface('jiangnan',layers[0].holder),friends=model('friends',.29,461,750,.011);
    const wander=model('traveler',.66,765,849,.227),sail=model('sail',.64,861,762,.205),stayer=model('farewell',.154,487,821,.009);
    const petals=fleet('petal',9,.09,.235);
    const water=waves(stage,'rgba(200,235,211,.58)');
    const eyeLines=[beam([[458,747],[659,700],[804,678],[1037,688],[1297,741]],'rgba(190,230,208,.84)',.029),
      beam([[444,802],[675,742],[875,734],[1142,742],[1380,780]],'rgba(217,239,217,.67)',.031)];
    const browLight=bLight(852,429,'rgba(213,235,164,.64)',2.06,.67);
    return(a,t)=>{
      const u=ease(t,.25,5.6);
      portal(vision,a===4);
      water(t,a===0?.62:a===3?.43:.21,.33);gloss(eyeLines,a===0?.82:0,t);
      browLight.material.opacity=a===1?.18*u:0;
      propAt(friends,461,750,a<3,0);
      propAt(stayer,463,756,a===3,0);
      propAt(sail,775+374*u,776-216*u,a===3,.044*Math.sin(t*2.92),.93-.64*u);
      propAt(wander,703+101*u,868-41*u,a===4,-.073*u);
      shimmer(petals,t,a>=3,[443,422],[635,304],-.31,.24);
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

