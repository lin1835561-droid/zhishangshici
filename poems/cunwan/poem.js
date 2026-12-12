/* 纸上山河 · 五年级下 · 村晚 */
(function(){
  const ASSETS={
  "base": "./poems/cunwan/assets/base.webp",
  "mid": "./poems/cunwan/assets/mid.webp",
  "rider": "./poems/cunwan/assets/rider.webp",
  "flute": "./poems/cunwan/assets/flute.webp",
  "sunset": "./poems/cunwan/assets/sunset.webp",
  "reeds": "./poems/cunwan/assets/reeds.webp",
  "tail": "./poems/cunwan/assets/tail.webp",
  "buffalo": "./poems/cunwan/assets/buffalo.webp",
  "ridge": "./poems/cunwan/assets/ridge.webp"
};
  const VOICES={
  "村晚。雷震。": "./poems/cunwan/voice/title.mp3",
  "草满池塘水满陂": "./poems/cunwan/voice/line1.mp3",
  "山衔落日浸寒漪": "./poems/cunwan/voice/line2.mp3",
  "牧童归去横牛背": "./poems/cunwan/voice/line3.mp3",
  "短笛无腔信口吹": "./poems/cunwan/voice/line4.mp3",
  "草满池塘水满陂。青草长满塘岸，池水涨得几乎和岸边齐平。": "./poems/cunwan/voice/act1.mp3",
  "山衔落日浸寒漪。山像含着半轮落日，日影浸在池水里，随凉凉的水纹轻晃。": "./poems/cunwan/voice/act2.mp3",
  "牧童归去横牛背。牧童把两腿垂在牛身同一侧，横坐着，跟牛慢慢回家。": "./poems/cunwan/voice/act3.mp3",
  "短笛无腔信口吹。他拿起短笛随口吹几声，自自在在，不讲究曲调。": "./poems/cunwan/voice/act4.mp3",
  "水贴着草长，陂是池塘的岸。": "./poems/cunwan/voice/tour1.mp3",
  "先看山脊挡住太阳，再看池里的红色倒影。": "./poems/cunwan/voice/tour2.mp3",
  "看牛沿塘岸走，小牧童稳稳横坐在牛背上。": "./poems/cunwan/voice/tour3.mp3",
  "几声长、几声短，像他一路随手吹出的调子。": "./poems/cunwan/voice/tour4.mp3"
};
  const INFO={
  "id": "cunwan",
  "title": "村晚",
  "author": "雷震",
  "seal": "雷",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "草满池塘水满陂",
    "山衔落日浸寒漪",
    "牧童归去横牛背",
    "短笛无腔信口吹"
  ]
};
  const CUES=[
  "草满池塘水满陂",
  "山衔落日浸寒漪",
  "牧童归去横牛背",
  "短笛无腔信口吹"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "草满池塘水满陂。青草长满塘岸，池水涨得几乎和岸边齐平。",
  "山衔落日浸寒漪。山像含着半轮落日，日影浸在池水里，随凉凉的水纹轻晃。",
  "牧童归去横牛背。牧童把两腿垂在牛身同一侧，横坐着，跟牛慢慢回家。",
  "短笛无腔信口吹。他拿起短笛随口吹几声，自自在在，不讲究曲调。"
];
  const STOPS=[
  [
    "act1",
    "水满草也满",
    "水贴着草长，陂是池塘的岸。"
  ],
  [
    "act2",
    "半轮落日",
    "先看山脊挡住太阳，再看池里的红色倒影。"
  ],
  [
    "act3",
    "横坐牛背",
    "看牛沿塘岸走，小牧童稳稳横坐在牛背上。"
  ],
  [
    "act4",
    "随口吹短笛",
    "几声长、几声短，像他一路随手吹出的调子。"
  ]
];
  const GROUND=[
  "#6a7451",
  "#9a9367",
  "#4c5146"
];
  const PIECES={
  "rider": [
    16,
    20,
    465,
    468,
    240,
    455
  ],
  "flute": [
    525,
    20,
    975,
    468,
    750,
    455
  ],
  "sunset": [
    1081,
    49,
    1481,
    442,
    1281,
    249
  ],
  "reeds": [
    20,
    541,
    495,
    986,
    258,
    973
  ],
  "tail": [
    560,
    564,
    933,
    973,
    746,
    961
  ],
  "buffalo": [
    1032,
    580,
    1519,
    924,
    1276,
    914
  ]
};
  const POINTS=[
  [
    0.004,
    0.546,
    0.32
  ],
  [
    0.084,
    1.128,
    0.32
  ],
  [
    -0.249,
    0.61,
    0.32
  ],
  [
    0.195,
    0.783,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.143,yaw:0.035,target:[0.382,0.692,-.08],dist:[6.88,5.94],noFit:true},
    {pitch:0.083,yaw:0.013,target:[0.426,0.934,-.08],dist:[6.57,5.63],noFit:true},
    {pitch:0.113,yaw:0.065,target:[0.290,0.719,-.08],dist:[6.16,5.22],noFit:true},
    {pitch:0.128,yaw:0.086,target:[0.488,0.791,-.08],dist:[5.71,4.77],noFit:true},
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
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    const rider=model('rider',1.12,642,821,.23);
    const flute=model('flute',1.16,713,821,.232);
    const sun=model('sunset',.48,824,430,.082);
    const reed=scraps(4,'reeds',.36,.153);
    const water=waves(stage,'rgba(244,206,147,.64)');
    const red=sceneLight(818,664,.49,.85,'rgba(248,135,66,.67)');
    const occlude=tint('rgba(121,60,66,.12)');
    const notesOut=notes(4,'#fff0b5');
    const ridge=paper('ridge',W,H,1536);
    ridge.position.set(0,H/2,.033);
    layers[0].holder.add(ridge);
    layers[0].holder.add(sun.node);
    sun.node.position.z=.018;
    return (act,t)=>{
      const u=ease(t,.15,5.65);
      const x=act===2?977-317*u:910-210*u;
      const y=952-29*u-4*Math.abs(Math.sin(t*5));
      propAt(rider,x,y,act===2,.022*Math.sin(t*4.8));
      propAt(flute,x,y,act===3,.025*Math.sin(t*3.92));
      propAt(sun,824,act===0?133:150+136*u,act<2);
      ridge.visible=act<2;
      red.material.opacity=act===1?.68-.36*u:.37;
      occlude.material.opacity=.25+.51*u;
      reed.forEach((m,i)=>propAt(m,275+i*298,866-i%3*32,act<2,.06*Math.sin(t*2+i)));
      water(t,act<2?.61:.20,.08);
      driftNotes(notesOut,t,act===3,x-140,y-255,x-285,y-348);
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

