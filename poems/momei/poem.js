/* 纸上山河 · 四年级下 · 墨梅 */
(function(){
  const ASSETS={
  "base": "./poems/momei/assets/base.webp",
  "mid": "./poems/momei/assets/mid.webp",
  "inkbranch": "./poems/momei/assets/inkbranch.webp",

  "visitors": "./poems/momei/assets/visitors.webp",
  "sparrow": "./poems/momei/assets/sparrow.webp",
  "bloom": "./poems/momei/assets/bloom.webp",
  "stone": "./poems/momei/assets/stone.webp"
};
  const VOICES={
  "墨梅。王冕。": "./poems/momei/voice/title.mp3",
  "我家洗砚池头树": "./poems/momei/voice/line1.mp3",
  "朵朵花开淡墨痕": "./poems/momei/voice/line2.mp3",
  "不要人夸好颜色": "./poems/momei/voice/line3.mp3",
  "只留清气满乾坤": "./poems/momei/voice/line4.mp3",
  "我家洗砚池头树。洗砚台的小池边，长着一株梅树。": "./poems/momei/voice/act1.mp3",
  "朵朵花开淡墨痕。梅花像用淡墨点出来，一朵朵浅浅的。": "./poems/momei/voice/act2.mp3",
  "不要人夸好颜色。有人在夸鲜艳的花，墨梅还静静开在池边。": "./poems/momei/voice/act3.mp3",
  "只留清气满乾坤。小鸟飞来凑近墨梅，清香仿佛到了四面八方。": "./poems/momei/voice/act4.mp3",
  "池边放着砚台，洗砚的水带一点墨色，就在梅树脚边。": "./poems/momei/voice/tour1.mp3",
  "枝上细小的花瓣透出浅灰色，像笔尖轻轻点过。": "./poems/momei/voice/tour2.mp3",
  "两个人指着亮红的花，池边淡淡的梅花也照样在开。": "./poems/momei/voice/tour3.mp3",
  "小鸟飞到淡梅旁低下头。花颜色很淡，留下的清香却能飘得很远。": "./poems/momei/voice/tour4.mp3"
};
  const INFO={
  "id": "momei",
  "title": "墨梅",
  "author": "王冕",
  "seal": "王",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "我家洗砚池头树",
    "朵朵花开淡墨痕",
    "不要人夸好颜色",
    "只留清气满乾坤"
  ]
};
  const CUES=[
  "我家洗砚池头树",
  "朵朵花开淡墨痕",
  "不要人夸好颜色",
  "只留清气满乾坤"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "我家洗砚池头树。洗砚台的小池边，长着一株梅树。",
  "朵朵花开淡墨痕。梅花像用淡墨点出来，一朵朵浅浅的。",
  "不要人夸好颜色。有人在夸鲜艳的花，墨梅还静静开在池边。",
  "只留清气满乾坤。小鸟飞来凑近墨梅，清香仿佛到了四面八方。"
];
  const STOPS=[
  [
    "act0",
    "小池是拿来做什么的",
    "池边放着砚台，洗砚的水带一点墨色，就在梅树脚边。"
  ],
  [
    "act1",
    "看淡墨画出来的花",
    "枝上细小的花瓣透出浅灰色，像笔尖轻轻点过。"
  ],
  [
    "act2",
    "两边的花有什么不同",
    "两个人指着亮红的花，池边淡淡的梅花也照样在开。"
  ],
  [
    "act3",
    "小鸟闻到了什么",
    "小鸟飞到淡梅旁低下头。花颜色很淡，留下的清香却能飘得很远。"
  ]
];
  const GROUND=[
  "#8e9990",
  "#707e75",
  "#556860"
];
  const PIECES={
  "inkbranch": [
    28,
    63,
    487,
    473,
    252,
    440
  ],
  "visitors": [
    1075,
    64,
    1503,
    480,
    1289,
    463
  ],
  "sparrow": [
    76,
    636,
    489,
    927,
    282,
    787
  ],
  "bloom": [
    573,
    583,
    950,
    941,
    761,
    926
  ],
  "stone": [
    1053,
    622,
    1492,
    922,
    1272,
    916
  ]
};
  const POINTS=[
  [
    -0.295,
    0.474,
    0.34
  ],
  [
    -0.351,
    1.132,
    0.34
  ],
  [
    0.6,
    0.57,
    0.34
  ],
  [
    -0.209,
    0.972,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.200,0.733,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.233,0.996,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.594,0.772,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.299,0.932,-.08],dist:[5.08,4.20],noFit:true},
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
    for(const {mat} of layers.slice(0,2)){
      mat.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', `
          #include <map_fragment>
          float scarlet = smoothstep(0.045, 0.20, diffuseColor.r - max(diffuseColor.g, diffuseColor.b));
          float value = dot(diffuseColor.rgb, vec3(0.2126,0.7152,0.0722));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(value*1.055,value*1.01,value*0.94), scarlet*0.78);
        `);
      };
    }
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
    const tree=model('inkbranch',1.55,590,841,.155);
    const blossom=model('bloom',.20,586,498,.185);
    const visitors=model('visitors',.63,1055,882,.213);
    const bird=model('sparrow',.27,803,528,.215);
    const stone=model('stone',.27,487,898,.12);
    const wash=softOval(.74,.32,'rgba(210,220,205,.48)',stage,5);
    const wake=waves(stage,'rgba(206,223,222,.48)');
    return (a,t)=>{
      propAt(tree,576,843,true,.02*Math.sin(t*2.3),a===1?1.05:1);
      propAt(stone,476,875,true);
      propAt(blossom,623,456,a===1,.033*Math.sin(t*3),.75+.25*ease(t,.28,2.2));
      propAt(visitors,1114,889,a===2,.054*Math.sin(t*5.1));
      if(visitors.hinge)visitors.hinge.rotation.z=.15*Math.sin(t*4.9);
      const arrive=ease(t,.24,2.83),dip=ease(t,3.03,4.14);
      propAt(bird,lerp(1320,790,arrive),lerp(390,531,arrive),a===3,.44*dip);
      flap(bird,t*21,1-arrive);
      wash.visible=a===3&&t>3.05;wash.material.opacity=.24*dip;
      wash.scale.set(1+2.4*dip,1+2.5*dip,1);
      place(wash,680,554,.188);
      wake(t,a===0?.20:.07,-.45);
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

