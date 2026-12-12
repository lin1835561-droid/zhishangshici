/* 纸上山河 · 五年级下 · 闻官军收河南河北 */
(function(){
  const ASSETS={
  "base": "./poems/wenguanjunshouhenanhebei/assets/base.webp",
  "mid": "./poems/wenguanjunshouhenanhebei/assets/mid.webp",
  "letter": "./poems/wenguanjunshouhenanhebei/assets/letter.webp",
  "scrollpoet": "./poems/wenguanjunshouhenanhebei/assets/scrollpoet.webp",
  "family": "./poems/wenguanjunshouhenanhebei/assets/family.webp",
  "cup": "./poems/wenguanjunshouhenanhebei/assets/cup.webp",
  "boat": "./poems/wenguanjunshouhenanhebei/assets/boat.webp",
  "room": "./poems/wenguanjunshouhenanhebei/assets/room.webp"
};
  const VOICES={
  "闻官军收河南河北。杜甫。": "./poems/wenguanjunshouhenanhebei/voice/title.mp3",
  "剑外忽传收蓟北": "./poems/wenguanjunshouhenanhebei/voice/line1.mp3",
  "初闻涕泪满衣裳": "./poems/wenguanjunshouhenanhebei/voice/line2.mp3",
  "却看妻子愁何在": "./poems/wenguanjunshouhenanhebei/voice/line3.mp3",
  "漫卷诗书喜欲狂": "./poems/wenguanjunshouhenanhebei/voice/line4.mp3",
  "白日放歌须纵酒": "./poems/wenguanjunshouhenanhebei/voice/line5.mp3",
  "青春作伴好还乡": "./poems/wenguanjunshouhenanhebei/voice/line6.mp3",
  "即从巴峡穿巫峡": "./poems/wenguanjunshouhenanhebei/voice/line7.mp3",
  "便下襄阳向洛阳": "./poems/wenguanjunshouhenanhebei/voice/line8.mp3",
  "剑外忽传收蓟北。身在蜀地的杜甫突然接到消息，官军收复了蓟北。": "./poems/wenguanjunshouhenanhebei/voice/act1.mp3",
  "初闻涕泪满衣裳。杜甫喜得流泪，泪水把衣襟都打湿了。": "./poems/wenguanjunshouhenanhebei/voice/act2.mp3",
  "却看妻子愁何在。转头看看妻子和孩子，一家人的愁容都散了。": "./poems/wenguanjunshouhenanhebei/voice/act3.mp3",
  "漫卷诗书喜欲狂。他高兴极了，顾不上整理，随手把诗书卷起来。": "./poems/wenguanjunshouhenanhebei/voice/act4.mp3",
  "白日放歌须纵酒，青春作伴好还乡。白日里举杯放声唱歌，想趁着明媚春光和家人一起回故乡。": "./poems/wenguanjunshouhenanhebei/voice/act5.mp3",
  "即从巴峡穿巫峡，便下襄阳向洛阳。他已在心里走过一遍，从巴峡过巫峡，再经襄阳奔向洛阳。": "./poems/wenguanjunshouhenanhebei/voice/act6.mp3",
  "看递进屋的消息和诗人的反应。战乱将平，终于有望回家了。": "./poems/wenguanjunshouhenanhebei/voice/tour1.mp3",
  "他是笑着流泪的。这是等了很久才等到的好消息。": "./poems/wenguanjunshouhenanhebei/voice/tour2.mp3",
  "古诗里的妻子，在这里指妻和儿女。全家人都为能还乡而高兴。": "./poems/wenguanjunshouhenanhebei/voice/tour3.mp3",
  "看书卷一收，诗人恨不得马上出发。": "./poems/wenguanjunshouhenanhebei/voice/tour4.mp3",
  "这里的青春说的是春天。举杯放歌、收拾行装，都因为回家有望。": "./poems/wenguanjunshouhenanhebei/voice/tour5.mp3",
  "顺着图上的四处地名走一遍。这是杜甫听到好消息后想象的还乡路。": "./poems/wenguanjunshouhenanhebei/voice/tour6.mp3"
};
  const INFO={
  "id": "wenguanjunshouhenanhebei",
  "title": "闻官军收河南河北",
  "author": "杜甫",
  "seal": "杜",
  "grade": "五年级下",
  "gradeNum": 5,
  "lines": [
    "剑外忽传收蓟北",
    "初闻涕泪满衣裳",
    "却看妻子愁何在",
    "漫卷诗书喜欲狂",
    "白日放歌须纵酒",
    "青春作伴好还乡",
    "即从巴峡穿巫峡",
    "便下襄阳向洛阳"
  ]
};
  const CUES=[
  "剑外忽传收蓟北",
  "初闻涕泪满衣裳",
  "却看妻子愁何在",
  "漫卷诗书喜欲狂",
  "白日放歌须纵酒，青春作伴好还乡",
  "即从巴峡穿巫峡，便下襄阳向洛阳"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3,
  4,
  6
];
  const SAYS=[
  "剑外忽传收蓟北。身在蜀地的杜甫突然接到消息，官军收复了蓟北。",
  "初闻涕泪满衣裳。杜甫喜得流泪，泪水把衣襟都打湿了。",
  "却看妻子愁何在。转头看看妻子和孩子，一家人的愁容都散了。",
  "漫卷诗书喜欲狂。他高兴极了，顾不上整理，随手把诗书卷起来。",
  "白日放歌须纵酒，青春作伴好还乡。白日里举杯放声唱歌，想趁着明媚春光和家人一起回故乡。",
  "即从巴峡穿巫峡，便下襄阳向洛阳。他已在心里走过一遍，从巴峡过巫峡，再经襄阳奔向洛阳。"
];
  const STOPS=[
  [
    "act1",
    "捷报传来",
    "看递进屋的消息和诗人的反应。战乱将平，终于有望回家了。"
  ],
  [
    "act2",
    "喜极而泣",
    "他是笑着流泪的。这是等了很久才等到的好消息。"
  ],
  [
    "act3",
    "一家愁消",
    "古诗里的妻子，在这里指妻和儿女。全家人都为能还乡而高兴。"
  ],
  [
    "act4",
    "欢喜卷诗书",
    "看书卷一收，诗人恨不得马上出发。"
  ],
  [
    "act5",
    "趁春光还乡",
    "这里的青春说的是春天。举杯放歌、收拾行装，都因为回家有望。"
  ],
  [
    "act6",
    "想象中的归途",
    "顺着图上的四处地名走一遍。这是杜甫听到好消息后想象的还乡路。"
  ]
];
  const GROUND=[
  "#8b6848",
  "#c6a277",
  "#5a453a"
];
  const PIECES={
  "letter": [0, 0, 248, 640, 124, 635],
  "scrollpoet": [0, 0, 256, 640, 128, 635],
  "family": [0, 0, 518, 640, 259, 635],
  "cup": [0, 0, 391, 640, 195, 635],
  "boat": [
    1059,
    553,
    1520,
    962,
    1290,
    913
  ]
};
  const POINTS=[
  [
    -0.321,
    0.785,
    0.32
  ],
  [
    -0.265,
    0.835,
    0.32
  ],
  [
    0.066,
    0.833,
    0.32
  ],
  [
    -0.104,
    0.769,
    0.32
  ],
  [
    -0.054,
    0.807,
    0.32
  ],
  [
    0.072,
    0.914,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.153,yaw:0.054,target:[0.290,0.792,-.08],dist:[5.55,4.61],noFit:true},
    {pitch:0.119,yaw:0.062,target:[0.290,0.812,-.08],dist:[5.80,4.86],noFit:true},
    {pitch:0.167,yaw:0.078,target:[0.416,0.812,-.08],dist:[6.06,5.12],noFit:true},
    {pitch:0.137,yaw:0.044,target:[0.323,0.785,-.08],dist:[6.35,5.41],noFit:true},
    {pitch:0.109,yaw:0.022,target:[0.350,0.801,-.08],dist:[6.66,5.72],noFit:true},
    {pitch:0.263,yaw:0.041,target:[0.420,0.846,-.08],dist:[7.00,6.06],noFit:true},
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
    function layerPicture(key,holder,depth=.025){
      const mesh=paper(key,W,H,1536,true);
      mesh.position.set(0,H/2,depth);
      holder.add(mesh);
      return mesh;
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
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function sign(label,color='#f7e9bf',ink='#293a3f'){
      return decoration(.39,.145,ctx=>{
        ctx.fillStyle=color;ctx.fillRect(3,54,186,84);
        ctx.fillStyle=ink;ctx.font='bold 72px SimSun, serif';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(label,96,100,166);
      },stage,18);
    }
    function dotRain(n,color,w=.022,h=.060){
      return Array.from({length:n},()=>decoration(w,h,ctx=>{
        ctx.strokeStyle=color;ctx.lineWidth=13;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(158,23);ctx.lineTo(43,166);ctx.stroke();
      },stage,12));
    }
    const room=layerPicture('room',layers[0].holder);
    const poet=model('letter',.375,673,855,.011);
    const scrollPoet=model('scrollpoet',.359,689,855,.011);
    const family=model('family',.743,803,859,.012);
    const cup=model('cup',.482,680,855,.011);
    const boat=model('boat',.49,1330,891,.232);
    const route=[[1350,891],[984,735],[1083,588],[1137,521]];
    const names=['巴峡','巫峡','襄阳','洛阳'].map(v=>sign(v));
    const wake=trail(route,'rgba(149,229,218,.93)',.035);
    const light=sceneLight(832,568,1.74,1.28,'rgba(255,203,125,.65)');
    return (a,t)=>{
      room.visible=a!==5; layers[1].mesh.visible=a===5;
      const u=ease(t,.26,4.75), f=Math.min(2.999,3*u), j=Math.floor(f),v=f-j;
      propAt(poet,673,855,a<=1,0);
      propAt(family,803,859,a===2,0);
      propAt(scrollPoet,696,855,a===3,0);
      propAt(cup,680,855,a===4,0);
      names.forEach((o,i)=>{place(o,route[i][0]+(i%2?145:-142),route[i][1]+35,.27);o.visible=a===5; o.material.opacity=i<=f+.12?1:.49;});
      const [x0,y0]=route[j], [x1,y1]=route[j+1];
      propAt(boat,lerp(x0,x1,v),lerp(y0,y1,v),a===5,.031*Math.sin(t*3),1-.44*u);
      wake(t,a===5?.80:0);
      light.material.opacity=a===5?.37:.53;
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

