/* 纸上山河 · 四年级上 · 鹿柴 */
(function(){
  const ASSETS={
  "base": "./poems/luchai/assets/base.webp",
  "mid": "./poems/luchai/assets/mid.webp",

  "moss": "./poems/luchai/assets/moss.webp"
};
  const VOICES={
  "鹿柴。王维。": "./poems/luchai/voice/title.mp3",
  "空山不见人": "./poems/luchai/voice/line1.mp3",
  "但闻人语响": "./poems/luchai/voice/line2.mp3",
  "返景入深林": "./poems/luchai/voice/line3.mp3",
  "复照青苔上": "./poems/luchai/voice/line4.mp3",
  "空山不见人。山林空荡荡，看不见一个人。": "./poems/luchai/voice/act1.mp3",
  "但闻人语响。树林深处传来几声说话的回响。": "./poems/luchai/voice/act2.mp3",
  "返景入深林。夕阳斜着照进很深的树林。": "./poems/luchai/voice/act3.mp3",
  "复照青苔上。一小块青苔被夕阳照亮了。": "./poems/luchai/voice/act4.mp3",
  "石子路往林子里伸，林间连一个人影也没有。": "./poems/luchai/voice/tour1.mp3",
  "远远听见两三声说话，树叶轻轻动几下，林子很快又安静下来。": "./poems/luchai/voice/tour2.mp3",
  "夕阳从林外斜斜照进来，树干之间一道一道亮起来。": "./poems/luchai/voice/tour3.mp3",
  "光落在石头上的苔藓上。四周还暗，就这里亮绿亮绿的。": "./poems/luchai/voice/tour4.mp3"
};
  const INFO={
  "id": "luchai",
  "grade": "四年级上",
  "gradeNum": 4,
  "title": "鹿柴",
  "author": "王维",
  "seal": "王",
  "lines": [
    "空山不见人",
    "但闻人语响",
    "返景入深林",
    "复照青苔上"
  ]
};
  const SAYS=[
  "空山不见人。山林空荡荡，看不见一个人。",
  "但闻人语响。树林深处传来几声说话的回响。",
  "返景入深林。夕阳斜着照进很深的树林。",
  "复照青苔上。一小块青苔被夕阳照亮了。"
];
  const STOPS=[
  [
    "empty",
    "空山里找不到人",
    "石子路往林子里伸，林间连一个人影也没有。"
  ],
  [
    "voice",
    "听，林子深处有人说话",
    "远远听见两三声说话，树叶轻轻动几下，林子很快又安静下来。"
  ],
  [
    "beam",
    "夕阳穿过树干",
    "夕阳从林外斜斜照进来，树干之间一道一道亮起来。"
  ],
  [
    "moss",
    "最后照亮了青苔",
    "光落在石头上的苔藓上。四周还暗，就这里亮绿亮绿的。"
  ]
];
  const PIECES={
    moss:[781, 230, 1444, 503, 1112, 501],
  };
  const MID='mid',GROUND=["#536c5f", "#47665d", "#374c48"];
  const POINTS=[[-0.17, 0.8, 0.35], [0.15, 0.98, 0.32], [0.48, 1.1, 0.36], [0.57, 0.42, 0.36]];
  const VIEWS=[
    {pitch:0.124,yaw:0,target:[0.04,0.82,-.08],dist:[5.8,4.86],noFit:true},
    {pitch:0.118,yaw:0,target:[0.2,0.76,-.08],dist:[5.38,4.49],noFit:true},
    {pitch:0.108,yaw:0,target:[0.41,0.8,-.08],dist:[4.99,4.13],noFit:true},
    {pitch:0.101,yaw:0,target:[0.54,0.72,-.08],dist:[4.71,3.84],noFit:true},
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
    const moss=prop('moss',.00103,1060,865,.126);
    const floorLight=softOval(.65,.28,'rgba(249,219,133,.96)',stage,4);
    const trunkLight=softOval(1.21,.65,'rgba(247,205,111,.56)',stage,1);
    place(trunkLight,915,495,.121);
    const beam=decoration(1.85,1.42,ctx=>{
      const g=ctx.createLinearGradient(10,18,183,159);
      g.addColorStop(0,'rgba(255,223,146,.20)');
      g.addColorStop(.37,'rgba(255,232,156,.75)');
      g.addColorStop(.8,'rgba(251,217,136,.53)');
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.beginPath();
      ctx.moveTo(0,8);ctx.quadraticCurveTo(100,55,186,148);
      ctx.quadraticCurveTo(163,159,155,182);ctx.quadraticCurveTo(142,113,0,30);ctx.fill();
      ctx.fillStyle='rgba(255,239,192,.17)';ctx.beginPath();
      ctx.moveTo(18,23);ctx.lineTo(180,145);ctx.lineTo(160,154);ctx.closePath();ctx.fill();
    },stage,3);
    const notes=[icon(.071,.093,'♪','#dccb98'),icon(.052,.075,'♪','#d5cb92'),icon(.063,.086,'♪','#e9d8a7')];
    return (act,t)=>{
      const sound=act===1?Math.sin(t*4.2)*ease(t,.32,1.01)*(1-ease(t,3.12,4.82)):0;
      notes.forEach((p,i)=>{
        const start=.66+i*.68;
        const u=ease(t,start,start+2.11);
        p.visible=act===1&&t>start&&u<1;
        place(p,772+i*45+112*u,555-i*42-u*114,.211);
        p.rotation.z=.12*Math.sin(t*4+i);p.material.opacity=Math.sin(u*Math.PI)*.76;
      });
      const arrives=act===2?ease(t,.25,4.73):act===3?1:0;
      beam.visible=arrives>.002;
      beam.scale.set(lerp(.54,1,arrives),lerp(.69,1,arrives),1);
      const ground=act===3?ease(t,.23,2.53):0;
      place(beam,lerp(641,752,arrives),lerp(415,486,arrives)+45*ground,.208);
      beam.material.opacity=arrives*(act===3?.47:.85);
      trunkLight.material.opacity=arrives*.57;
      const lit=act===3?ground*(.77+.12*Math.sin(t*1.74)):0;
      moss.traverse(o=>{if(o.isMesh)o.material.color.setRGB(.79+.21*lit,.87+.13*lit,.82-.13*lit);});
      floorLight.visible=lit>.002;
      place(floorLight,1069,837,.217);floorLight.material.opacity=lit*.84;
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

