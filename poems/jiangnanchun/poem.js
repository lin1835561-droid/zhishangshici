/* 纸上山河 · 六年级上 · 江南春 */
(function(){
  const ASSETS={
  "base": "./poems/jiangnanchun/assets/base.webp",
  "mid": "./poems/jiangnanchun/assets/mid.webp",
  "oriole": "./poems/jiangnanchun/assets/oriole.webp",
  "flag": "./poems/jiangnanchun/assets/flag.webp",
  "jiangtemples_distance": "./poems/jiangnanchun/assets/rebuild/jiangtemples_distance.webp",
  "jiangtemples_terrain": "./poems/jiangnanchun/assets/rebuild/jiangtemples_terrain.webp",
  "jiangtemples_near": "./poems/jiangnanchun/assets/rebuild/jiangtemples_near.webp"
};
  const VOICES={
  "江南春。杜牧。": "./poems/jiangnanchun/voice/title.mp3",
  "千里莺啼绿映红": "./poems/jiangnanchun/voice/line1.mp3",
  "水村山郭酒旗风": "./poems/jiangnanchun/voice/line2.mp3",
  "南朝四百八十寺": "./poems/jiangnanchun/voice/line3.mp3",
  "多少楼台烟雨中": "./poems/jiangnanchun/voice/line4.mp3",
  "千里莺啼绿映红。广阔的江南春色里，黄莺啼叫，碧绿的叶子衬着红花。": "./poems/jiangnanchun/voice/act1.mp3",
  "水村山郭酒旗风。有的村子靠水，有的城镇依山，一面酒家的旗子迎风飘动。": "./poems/jiangnanchun/voice/act2.mp3",
  "南朝四百八十寺。远处一座又一座佛寺显现，那是南朝时留下的寺院。": "./poems/jiangnanchun/voice/act3.mp3",
  "多少楼台烟雨中。烟雾似的细雨飘来，远处的佛寺楼台渐渐变得朦胧。": "./poems/jiangnanchun/voice/act4.mp3",
  "看枝间扑翅的小黄莺，再看满眼红花绿叶。千里写的是江南春色之广。": "./poems/jiangnanchun/voice/tour1.mp3",
  "顺着水找村庄，再抬眼找山边的城。风把酒家招揽客人的旗帘吹起来。": "./poems/jiangnanchun/voice/tour2.mp3",
  "南朝曾修建许多佛寺。四百八十形容数量多，诗人春日看景也想起了往事。": "./poems/jiangnanchun/voice/tour3.mp3",
  "楼台没有消失，远看只剩轮廓。烟雨把眼前的春色和留下来的历史连在一起。": "./poems/jiangnanchun/voice/tour4.mp3"
};
  const INFO={
  "id": "jiangnanchun",
  "title": "江南春",
  "author": "杜牧",
  "seal": "杜",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "千里莺啼绿映红",
    "水村山郭酒旗风",
    "南朝四百八十寺",
    "多少楼台烟雨中"
  ]
};
  const CUES=[
  "千里莺啼绿映红",
  "水村山郭酒旗风",
  "南朝四百八十寺",
  "多少楼台烟雨中"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "千里莺啼绿映红。广阔的江南春色里，黄莺啼叫，碧绿的叶子衬着红花。",
  "水村山郭酒旗风。有的村子靠水，有的城镇依山，一面酒家的旗子迎风飘动。",
  "南朝四百八十寺。远处一座又一座佛寺显现，那是南朝时留下的寺院。",
  "多少楼台烟雨中。烟雾似的细雨飘来，远处的佛寺楼台渐渐变得朦胧。"
];
  const STOPS=[
  [
    "act1",
    "莺声在红花绿叶间",
    "看枝间扑翅的小黄莺，再看满眼红花绿叶。千里写的是江南春色之广。"
  ],
  [
    "act2",
    "酒旗迎风飘",
    "顺着水找村庄，再抬眼找山边的城。风把酒家招揽客人的旗帘吹起来。"
  ],
  [
    "act3",
    "远处寺院渐显",
    "南朝曾修建许多佛寺。四百八十形容数量多，诗人春日看景也想起了往事。"
  ],
  [
    "act4",
    "古寺楼台入烟雨",
    "楼台没有消失，远看只剩轮廓。烟雨把眼前的春色和留下来的历史连在一起。"
  ]
];
  const GROUND=[
  "#638754",
  "#9fb587",
  "#415c56"
];
  const PIECES={
  "oriole": [0, 0, 103, 102, 51, 51],
  "flag": [
    1138,
    38,
    1498,
    480,
    1318,
    467
  ],
  "temple": [
    22,
    612,
    494,
    963,
    258,
    952
  ],
  "pagoda": [
    536,
    523,
    996,
    972,
    766,
    959
  ]
};
  const POINTS=[
  [
    -0.321,
    1.092,
    0.32
  ],
  [
    0.05,
    0.847,
    0.32
  ],
  [
    0.229,
    1.114,
    0.32
  ],
  [
    0.341,
    1.042,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.131,yaw:0.033,target:[0.290,0.920,-.08],dist:[5.71,4.77],noFit:true},
    {pitch:0.154,yaw:0.065,target:[0.408,0.817,-.08],dist:[6.05,5.11],noFit:true},
    {pitch:0.087,yaw:0.018,target:[0.506,0.929,-.08],dist:[6.42,5.48],noFit:true},
    {pitch:0.092,yaw:0.046,target:[0.568,0.899,-.08],dist:[6.83,5.89],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xf0eddf,keyI:1.04,keyPos:[-1.7,4.25,2.1],hemiSky:0xd0e4eb,hemiGnd:0x74836b,hemiI:.98,fill:0xc2dfe0,fillI:.41,rim:0xffeed6,rimI:.37}};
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
      const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcde9ec,transparent:true,depthWrite:false}));
      m.renderOrder=4;m.frustumCulled=false;stage.add(m);
      return (t,strength)=>{
        m.visible=strength>.002;
        if(!m.visible)return;
        m.material.opacity=strength;
        for(let i=0;i<count;i++){
          const phase=(i*.618033+t*.048)%1;
          const x=W*(.045+.910*phase-.5);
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
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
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
    function fingeredWing(key,wingKey,width,x,y,z){
      const body=model(key,width,x,y,z);
      const [l,t,r,b,px,py]=PIECES[wingKey];
      const length=width*.64;
      const vane=paper(wingKey,length,length*(b-t)/(r-l),512,true);
      const neck=new T.Group();
      neck.position.set(-width*.04,width*.11,-.025);
      vane.position.x=-length*.18;
      neck.add(vane);
      body.node.add(neck);
      body.hinge=neck;
      return body;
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function shiftWater(paths,color,w=.025){
      return paths.map(points=>trail(points,color,w));
    }
    function strokes(items,t,a){
      items.forEach((fx,i)=>fx(t-.17*i,Math.max(0,a*(.77+.23*Math.cos(i+t*3)))));
    }
    const templeLandscape=[
      ["jiangtemples_distance",0,0.599306,0.223959,0.801389,0.447917],
      ["jiangtemples_terrain",1,0.515278,0.5,0.969444,1.0],
      ["jiangtemples_near",2,0.269097,0.5,0.538194,1.0],
    ].map(([key,depth,x,y,w,h])=>{
      const panel=paper(key,W*w,H*h,1440,depth>0);
      panel.position.set(W*(x-.5),H*(1-y),.01);
      (depth===2?stage:layers[depth].holder).add(panel);
      panel.visible=false;
      return panel;
    });
    const oriole=model('oriole',.152,596,370,.033);
    const flags=model('flag',.103,1272,606,.015);
    const birdsong=notes(5,'#fff1b0');
    const rain=rainLines(64);
    const mistLines=shiftWater([[[340,567],[521,543],[712,526],[881,492],[1130,459]],[[443,638],[662,599],[786,566],[1021,546],[1222,582]]],
      'rgba(224,239,238,.65)',.09);
    return (a,t)=>{
      const u=ease(t,.32,4.97);
      const atTemples=a>=2;
      layers[0].mesh.visible=!atTemples;
      layers[1].mesh.visible=!atTemples;
      templeLandscape.forEach(panel=>{panel.visible=atTemples;});
      propAt(oriole,392+392*u,352-65*u-57*Math.sin(Math.PI*u),a===0,.14*Math.sin(t*5));
      propAt(flags,1272,606,a===1,0);
      driftNotes(birdsong,t,a===0,630,428,997,342);
      rain(t,a===3?.41*u:0);
      strokes(mistLines,t,a===3?.41*u:0);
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

