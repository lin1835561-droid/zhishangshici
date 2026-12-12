/* 纸上山河 · 四年级下 · 卜算子·咏梅 */
(function(){
  const ASSETS={
  "base": "./poems/busuanzi_yongmei/assets/base.webp",
  "mid": "./poems/busuanzi_yongmei/assets/mid.webp",

  "buds": "./poems/busuanzi_yongmei/assets/buds.webp",
  "open_bloom": "./poems/busuanzi_yongmei/assets/open_bloom.webp",
  "spring_flowers": "./poems/busuanzi_yongmei/assets/spring_flowers.webp",
  "petal": "./poems/busuanzi_yongmei/assets/petal.webp",

  "spring_base": "./poems/busuanzi_yongmei/assets/spring_base.webp",
  "spring_mid": "./poems/busuanzi_yongmei/assets/spring_mid.webp"
};
  const VOICES={
  "卜算子·咏梅。毛泽东。": "./poems/busuanzi_yongmei/voice/title.mp3",
  "风雨送春归": "./poems/busuanzi_yongmei/voice/line1.mp3",
  "飞雪迎春到": "./poems/busuanzi_yongmei/voice/line2.mp3",
  "已是悬崖百丈冰": "./poems/busuanzi_yongmei/voice/line3.mp3",
  "犹有花枝俏": "./poems/busuanzi_yongmei/voice/line4.mp3",
  "俏也不争春": "./poems/busuanzi_yongmei/voice/line5.mp3",
  "只把春来报": "./poems/busuanzi_yongmei/voice/line6.mp3",
  "待到山花烂漫时": "./poems/busuanzi_yongmei/voice/line7.mp3",
  "她在丛中笑": "./poems/busuanzi_yongmei/voice/line8.mp3",
  "风雨送春归，飞雪迎春到。风雨送走旧春，冬天的飞雪又带来了新春的消息。": "./poems/busuanzi_yongmei/voice/act1.mp3",
  "已是悬崖百丈冰。悬崖高高的，冰挂得又厚又长。": "./poems/busuanzi_yongmei/voice/act2.mp3",
  "犹有花枝俏。天那么冷，冰雪里还有一枝梅花开得俏丽。": "./poems/busuanzi_yongmei/voice/act3.mp3",
  "俏也不争春，只把春来报。梅花开得早，只想告诉大家，春天快到了。": "./poems/busuanzi_yongmei/voice/act4.mp3",
  "待到山花烂漫时。等到春暖，满山的花都盛开了。": "./poems/busuanzi_yongmei/voice/act5.mp3",
  "她在丛中笑。梅花也在花丛里，好像跟着大家一起笑。": "./poems/busuanzi_yongmei/voice/act6.mp3",
  "风雨把已过去的春天送走。到了严冬，飞雪里又有一年的春天在前面等着。": "./poems/busuanzi_yongmei/voice/tour1.mp3",
  "顺着高高的崖壁往下看，叠起来的长冰好像从崖上垂下来的帘子。": "./poems/busuanzi_yongmei/voice/tour2.mp3",
  "四周还是冰雪，崖边的梅苞却一朵一朵张开了。": "./poems/busuanzi_yongmei/voice/tour3.mp3",
  "梅花开在前面，像在替春天捎话。其他花也快开了。": "./poems/busuanzi_yongmei/voice/tour4.mp3",
  "冰雪退去，山坡绿起来。一簇簇春花由近到远开满山坡。": "./poems/busuanzi_yongmei/voice/tour5.mp3",
  "回头找找，早开的梅花也在花丛里。大家一起开，它也像在笑。": "./poems/busuanzi_yongmei/voice/tour6.mp3"
};
  const INFO={
  "id": "busuanzi_yongmei",
  "title": "卜算子·咏梅",
  "author": "毛泽东",
  "seal": "毛",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "风雨送春归",
    "飞雪迎春到",
    "已是悬崖百丈冰",
    "犹有花枝俏",
    "俏也不争春",
    "只把春来报",
    "待到山花烂漫时",
    "她在丛中笑"
  ]
};
  const CUES=[
  "风雨送春归，飞雪迎春到",
  "已是悬崖百丈冰",
  "犹有花枝俏",
  "俏也不争春，只把春来报",
  "待到山花烂漫时",
  "她在丛中笑"
];
  const LINE_INDEX=[
  0,
  2,
  3,
  4,
  6,
  7
];
  const SAYS=[
  "风雨送春归，飞雪迎春到。风雨送走旧春，冬天的飞雪又带来了新春的消息。",
  "已是悬崖百丈冰。悬崖高高的，冰挂得又厚又长。",
  "犹有花枝俏。天那么冷，冰雪里还有一枝梅花开得俏丽。",
  "俏也不争春，只把春来报。梅花开得早，只想告诉大家，春天快到了。",
  "待到山花烂漫时。等到春暖，满山的花都盛开了。",
  "她在丛中笑。梅花也在花丛里，好像跟着大家一起笑。"
];
  const STOPS=[
  [
    "rain-snow",
    "风雨送春，飞雪迎春",
    "风雨把已过去的春天送走。到了严冬，飞雪里又有一年的春天在前面等着。"
  ],
  [
    "cliff",
    "悬崖挂着厚冰",
    "顺着高高的崖壁往下看，叠起来的长冰好像从崖上垂下来的帘子。"
  ],
  [
    "blossom",
    "冰雪里有一点红",
    "四周还是冰雪，崖边的梅苞却一朵一朵张开了。"
  ],
  [
    "announce",
    "梅花在报春",
    "梅花开在前面，像在替春天捎话。其他花也快开了。"
  ],
  [
    "spring",
    "满山的花开了",
    "冰雪退去，山坡绿起来。一簇簇春花由近到远开满山坡。"
  ],
  [
    "together",
    "梅花在花丛里笑",
    "回头找找，早开的梅花也在花丛里。大家一起开，它也像在笑。"
  ]
];
  const GROUND=[
  "#7c95a4",
  "#65858e",
  "#647f72"
];
  const PIECES={
  "petal": [
    656,
    679,
    867,
    855,
    762,
    774
  ],
  "buds": [
    644,
    99,
    906,
    434,
    775,
    404
  ],
  "open_bloom": [
    1085,
    75,
    1485,
    445,
    1285,
    271
  ],
  "spring_flowers": [
    14,
    562,
    500,
    961,
    252,
    933
  ],
};
  const POINTS=[
    [.23,1.27,.34],[-.51,.86,.34],[-.20,1.18,.34],[-.06,1.12,.34],[.69,.57,.34],[.25,.67,.34]
  ];
  const MID='mid';
  const VIEWS=[
    {pitch:.159,yaw:.03,target:[.37,.90,-.08],dist:[6.40,5.63],noFit:true},
    {pitch:.082,yaw:-.035,target:[.23,1.02,-.08],dist:[6.01,5.27],noFit:true},
    {pitch:.117,yaw:-.018,target:[.36,1.00,-.08],dist:[5.61,4.91],noFit:true},
    {pitch:.136,yaw:.022,target:[.47,.94,-.08],dist:[5.24,4.56],noFit:true},
    {pitch:.19,yaw:.038,target:[.60,.85,-.08],dist:[4.92,4.26],noFit:true},
    {pitch:.15,yaw:.012,target:[.49,.91,-.08],dist:[4.61,3.98],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,ease,lerp}){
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
    function paperField(count, color, size){
      const m=new T.Mesh(new T.PlaneGeometry(size,size),
        new T.MeshBasicMaterial({color,transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide}));
      const obj=new T.InstancedMesh(m.geometry,m.material,count);
      obj.frustumCulled=false;
      stage.add(obj);
      const dummy=new T.Object3D();
      return (t,strength,wind=.12)=>{
        obj.visible=strength>.002;
        if(!obj.visible)return;
        obj.material.opacity=strength;
        for(let i=0;i<count;i++){
          const h=((i*.382-t*(.13+.014*(i%5)))%1+1)%1;
          const u=(i*.618+t*wind)%1;
          dummy.position.set((u-.5)*3.08,h*2.06,.09+.018*(i%13));
          dummy.rotation.set(t*2.1+i,.2,t*1.7+i);
          dummy.scale.setScalar(.52+.17*(i%6));dummy.updateMatrix();
          obj.setMatrixAt(i,dummy.matrix);
        }
        obj.instanceMatrix.needsUpdate=true;
      };
    }
    function gradeWash(color){
      const p=decoration(W*1.01,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,9);
      p.position.set(0,H/2,.29);
      return p;
    }
    const thawedLayers=['spring_base','spring_mid'].map((key,i)=>{
      const mesh=paper(key,W,H,1536,true);
      mesh.position.set(0,H/2,.012);
      layers[i].holder.add(mesh);
      return mesh;
    });
    // Blossom sprites share the photograph's own coordinate plane.
    // The continuous trunk and granite ledge are both in the background artwork.
    const bloomPlane=new T.Group();
    bloomPlane.position.y=-H/2;
    layers[0].mesh.add(bloomPlane);
    const buds=model('buds',.14,528,158,.025);
    bloomPlane.add(buds.node);
    const positions=[[456,104],[496,86],[551,65],[573,43],[746,150],
      [793,138],[853,122],[936,214],[980,204],[1036,180],[1041,271],[944,281]];
    const red=positions.map(([x,y],i)=>{
      const flower=model('open_bloom',.067+.012*(i%3),x,y,.027);
      bloomPlane.add(flower.node);
      return flower;
    });
    const mountainFlowers=[[1241,609,.23],[1108,654,.27],[985,701,.32],
      [1288,747,.35],[875,753,.37],[1084,820,.43],[1380,844,.42],
      [755,883,.49],[950,931,.56],[1196,954,.61]].map(([x,y,w],i)=>
        ({x,y,flower:model('spring_flowers',w,x,y,.13+i*.013)}));
    const springPetals=Array.from({length:8},(_,i)=>model('petal',.044+i*.005,814,575,.239));
    const rain=rainLines(124),snow=paperField(125,0xf5f7fa,.021);
    const frost=gradeWash('rgba(48,78,109,.55)');
    const warmth=gradeWash('rgba(255,215,146,.50)');
    const dawn=softOval(1.80,1.09,'rgba(255,213,126,.59)',stage,5);
    return (act,t)=>{
      const snowArrival=ease(t,2.5,4.1);
      const spring=ease(t,.25,3.26);
      const thaw=act===0?1-snowArrival:act===5?1:act===4?spring:0;
      thawedLayers.forEach(layer=>{
        layer.visible=thaw>.001;
        layer.material.opacity=thaw;
      });
      frost.material.opacity=act===0?.41:act<4?.65:act===4?.44*(1-spring):0;
      warmth.material.opacity=act===0?.37*(1-snowArrival):act===3?.26*spring:act===4?.41*spring:act===5?.41:0;
      rain(t,act===0?.59*(1-ease(t,1.7,3.0)):0);
      snow(t,act===0?.73*snowArrival:act<=2?.69:act===3?.47*(1-spring):act===4?.24*(1-spring):0,.061);
      const sway=.025*Math.sin(t*2.3)*(act<4?1:.46);
      const opening=act===2?ease(t,.64,2.1):act>2?1:0;
      propAt(buds,528,158,act===1||act===2&&opening<.94,sway,.94-.35*opening);
      red.forEach((b,i)=>{
        const [x,y]=positions[i];
        const open=act===2?ease(t,.56+i*.27,1.86+i*.29):act>2?1:0;
        propAt(b,x,y,open>.01,sway*(4+i),lerp(.26,1,open));
      });
      mountainFlowers.forEach(({x,y,flower},i)=>{
        const unfold=act===4?ease(t,2.67-i*.21,4.72-i*.24):act===5?1:0;
        propAt(flower,x,y,unfold>.02,.04*Math.sin(t*2.4+i*.9),lerp(.24,1,unfold));
      });
      dawn.visible=act>=3;
      dawn.material.opacity=act===3?.27*spring:act>=4?.27:0;
      place(dawn,1122,418,.11);
      springPetals.forEach((b,i)=>{
        const u=(t*.21+i*.147)%1;
        propAt(b,772+i*66+108*u,402+89*(i%3)+309*u,act>=4&&u>.06,u*5.22+i);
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

