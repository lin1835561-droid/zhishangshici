/* 纸上山河 · 五年级上 · 长相思 */
(function(){
  const ASSETS={
  "base": "./poems/changxiangsi/assets/base.webp",
  "mid": "./poems/changxiangsi/assets/mid.webp",
  "escort": "./poems/changxiangsi/assets/escort.webp",
  "escort_b": "./poems/changxiangsi/assets/escort_b.webp",
  "escort_c": "./poems/changxiangsi/assets/escort_c.webp",
  "camp": "./poems/changxiangsi/assets/camp.webp",
  "entrance": "./poems/changxiangsi/assets/entrance.webp",
  "traveler": "./poems/changxiangsi/assets/traveler.webp",
  "home": "./poems/changxiangsi/assets/home.webp",
  "ford": "./poems/changxiangsi/assets/ford.webp",
  "gate": "./poems/changxiangsi/assets/gate.webp",
  "nightcamp": "./poems/changxiangsi/assets/nightcamp.webp"
};
  const VOICES={
  "长相思。纳兰性德。": "./poems/changxiangsi/voice/title.mp3",
  "山一程": "./poems/changxiangsi/voice/line1.mp3",
  "水一程": "./poems/changxiangsi/voice/line2.mp3",
  "身向榆关那畔行": "./poems/changxiangsi/voice/line3.mp3",
  "夜深千帐灯": "./poems/changxiangsi/voice/line4.mp3",
  "风一更": "./poems/changxiangsi/voice/line5.mp3",
  "雪一更": "./poems/changxiangsi/voice/line6.mp3",
  "聒碎乡心梦不成": "./poems/changxiangsi/voice/line7.mp3",
  "故园无此声": "./poems/changxiangsi/voice/line8.mp3",
  "山一程。随行的队伍走过一段又一段山路。": "./poems/changxiangsi/voice/act1.mp3",
  "水一程。翻过山，队伍还要走过一段水路。": "./poems/changxiangsi/voice/act2.mp3",
  "身向榆关那畔行。队伍朝山海关外的方向继续走。": "./poems/changxiangsi/voice/act3.mp3",
  "夜深千帐灯。夜已经深了，军营的许多帐篷里还亮着灯。": "./poems/changxiangsi/voice/act4.mp3",
  "风一更，雪一更。夜里风吹了一阵又一阵，雪也下了许久。": "./poems/changxiangsi/voice/act5.mp3",
  "聒碎乡心梦不成，故园无此声。风雪吵得人睡不着，他想起安静的家乡。": "./poems/changxiangsi/voice/act6.mp3",
  "词人跟着随行队伍出发。人马顺着山路一弯一弯往上走，一座山后又是一座山。": "./poems/changxiangsi/voice/tour1.mp3",
  "人马还是上一幕那一队。山和水一段接着一段，离家越来越远。": "./poems/changxiangsi/voice/tour2.mp3",
  "榆关就是山海关，那畔就是那边。队伍朝关外继续行进。": "./poems/changxiangsi/voice/tour3.mp3",
  "夜里行旅停下扎营。千帐说帐篷很多，暖灯照着一片营地。": "./poems/changxiangsi/voice/tour4.mp3",
  "一更是一段夜里的时间。风把帐帘吹得一直响，外面还下着雪。": "./poems/changxiangsi/voice/tour5.mp3",
  "聒是吵。此时帐篷外风雪作响，家乡没有这样的响声。这是离家远行的人在思乡。": "./poems/changxiangsi/voice/tour6.mp3"
};
  const INFO={
  "id": "changxiangsi",
  "title": "长相思",
  "author": "纳兰性德",
  "seal": "纳",
  "grade": "五年级上",
  "gradeNum": 5,
  "lines": [
    "山一程",
    "水一程",
    "身向榆关那畔行",
    "夜深千帐灯",
    "风一更",
    "雪一更",
    "聒碎乡心梦不成",
    "故园无此声"
  ]
};
  const CUES=[
  "山一程",
  "水一程",
  "身向榆关那畔行",
  "夜深千帐灯",
  "风一更，雪一更",
  "聒碎乡心梦不成，故园无此声"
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
  "山一程。随行的队伍走过一段又一段山路。",
  "水一程。翻过山，队伍还要走过一段水路。",
  "身向榆关那畔行。队伍朝山海关外的方向继续走。",
  "夜深千帐灯。夜已经深了，军营的许多帐篷里还亮着灯。",
  "风一更，雪一更。夜里风吹了一阵又一阵，雪也下了许久。",
  "聒碎乡心梦不成，故园无此声。风雪吵得人睡不着，他想起安静的家乡。"
];
  const STOPS=[
  [
    "act1",
    "队伍翻过山梁",
    "词人跟着随行队伍出发。人马顺着山路一弯一弯往上走，一座山后又是一座山。"
  ],
  [
    "act2",
    "看队伍踏过浅水",
    "人马还是上一幕那一队。山和水一段接着一段，离家越来越远。"
  ],
  [
    "act3",
    "看清关城和去向",
    "榆关就是山海关，那畔就是那边。队伍朝关外继续行进。"
  ],
  [
    "act4",
    "营地一排排帐灯",
    "夜里行旅停下扎营。千帐说帐篷很多，暖灯照着一片营地。"
  ],
  [
    "act5",
    "看看被风雪打动的帐帘",
    "一更是一段夜里的时间。风把帐帘吹得一直响，外面还下着雪。"
  ],
  [
    "act6",
    "帐内睡不着，想起故园暖窗",
    "聒是吵。此时帐篷外风雪作响，家乡没有这样的响声。这是离家远行的人在思乡。"
  ]
];
  const GROUND=[
  "#7d8a94",
  "#617589",
  "#465b74"
];
  const PIECES={
  "escort_c": [
    0,
    0,
    297,
    336,
    143,
    330
  ],
  "escort_b": [
    0,
    0,
    374,
    296,
    202,
    290
  ],
  "escort": [
    0,
    0,
    367,
    331,
    187,
    325
  ],
  "flag": [
    512,
    20,
    1024,
    488,
    768,
    474
  ],
  "camp": [
    1024,
    193,
    1529,
    377,
    1276,
    371
  ],
  "entrance": [
    15,
    551,
    492,
    954,
    254,
    942
  ],
  "traveler": [
    0,
    0,
    477,
    146,
    238,
    143
  ],
  "home": [
    1024,
    527,
    1514,
    979,
    1269,
    965
  ]
};
  const POINTS=[
  [
    -0.12,
    0.723,
    0.32
  ],
  [
    0.064,
    0.592,
    0.32
  ],
  [
    0.649,
    0.972,
    0.32
  ],
  [
    0.307,
    0.665,
    0.32
  ],
  [
    0.179,
    0.763,
    0.32
  ],
  [
    0.247,
    0.474,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.150,yaw:-0.020,target:[0.060,0.920,-.08],dist:[7.85,6.75],noFit:true},
    {pitch:0.230,yaw:-0.020,target:[0.130,0.750,-.08],dist:[6.61,5.55],noFit:true},
    {pitch:0.105,yaw:0.000,target:[0.360,1.025,-.08],dist:[5.52,4.32],noFit:true},
    {pitch:0.130,yaw:0.020,target:[0.370,0.830,-.08],dist:[5.20,4.07],noFit:true},
    {pitch:0.090,yaw:0.030,target:[0.190,0.750,-.08],dist:[4.92,3.82],noFit:true},
    {pitch:0.160,yaw:0.010,target:[0.340,0.680,-.08],dist:[4.62,3.57],noFit:true},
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
  function makeActors({T,stage,layers,paper,painted,ease,clamp,lerp}){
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
    function flag(x,y,w,h,color){
      const pole=new T.Group();
      place(pole,x,y,.093);stage.add(pole);
      const rod=new T.Mesh(new T.PlaneGeometry(.012,h*.74),new T.MeshBasicMaterial({color:0x755a44}));
      rod.position.y=h*.34;pole.add(rod);
      const cloth=decoration(w,h*.49,ctx=>{
        ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,28);
        ctx.bezierCurveTo(71,6,91,51,190,52);
        ctx.bezierCurveTo(134,93,175,120,190,148);
        ctx.bezierCurveTo(82,135,59,117,0,137);
        ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(253,216,152,.36)';ctx.lineWidth=6;
        ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(75,20,114,61,184,61);ctx.stroke();
      },pole);
      cloth.position.set(w/2,h*.57,.002);
      return cloth;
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
    const ford=layerPicture('ford',layers[1].holder,.043);
    const camp=layerPicture('nightcamp',layers[1].holder,.051);
    const gate=layerPicture('gate',layers[1].holder,.049);
    const riders=['escort','escort_b','escort_c'].map((key,i)=>model(key,.64-i*.045,400,809,.085+i*.003));
    const gateway=model('entrance',1.52,729,863,.179);
    const traveler=model('traveler',.71,792,814,.215);
    const home=model('home',.74,1148,596,.239);
    const flurry=paperField(178,0xebf4fa,.020);
    const paths=[
      [[155,971],[258,897],[425,816],[503,745],[423,674],[533,629],[696,576],[856,532],[1045,511],[1172,460]],
      [[776,975],[660,873],[578,793],[621,720],[761,668],[890,631],[1019,589],[1090,533],[1160,480]],
      [[226,1008],[454,916],[607,832],[779,758],[896,705],[991,672]]
    ];
    const rings=Array.from({length:5},()=>{
      const m=new T.Mesh(new T.RingGeometry(.88,1,44),
        new T.MeshBasicMaterial({color:0xd9eef0,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));
      stage.add(m);
      return m;
    });
    const lamps=Array.from({length:11},(_,i)=>sceneLight(397+i*73,655+37*(i%3),
      .163,.111,'rgba(255,179,89,.66)'));
    function along(path,u){
      const k=clamp(u,0,.99999)*(path.length-1),i=Math.floor(k);
      const a=path[i],b=path[i+1],f=k-i;
      const current=Math.sign(b[0]-a[0]);
      const before=i>0?Math.sign(a[0]-path[i-1][0]):current;
      const after=i+2<path.length?Math.sign(path[i+2][0]-b[0]):current;
      const facing=f<.18?lerp((before+current)*.5,current,ease(f,0,.18))
        :f>.82?lerp(current,(current+after)*.5,ease(f,.82,1)):current;
      return [lerp(a[0],b[0],f),lerp(a[1],b[1],f),facing];
    }
    function steer(m,direction){
      m.node.scale.x*=(direction<0?-1:1)*Math.max(.18,Math.abs(direction));
    }
    return (a,t)=>{
      ford.visible=a===1;camp.visible=a>=3;gate.visible=a===2;
      const path=paths[a];
      riders.forEach((m,i)=>{
        if(!path){ m.node.visible=false; return; }
        const u=clamp((a===2?.29:.335)+(t-.07)*(a===2?.116:.104)-i*(a===2?.105:.139),.018,.99);
        const [x,y,direction]=along(path,u);
        const size=a===2?.63-.27*u:a===1?lerp(1.09,.31,u):lerp(1,.27,u);
        propAt(m,x,y-2*Math.abs(Math.sin(t*8.7+i*1.85)),true,0,size);
        steer(m,direction);
        m.node.traverse(child=>{
          if(child.isMesh) child.material.color.setHex(a===2?0x626976:0xffffff);
        });
      });
      rings.forEach((ring,i)=>{
        const hit=(t*1.55+i*.19)%1;
        const u=.335+(t-hit*.55)*.104-i*.041;
        ring.visible=a===1&&u>.25&&u<.75;
        if(!ring.visible)return;
        const [x,y]=along(paths[1],u);
        place(ring,x+31,y+12,.104);
        ring.scale.set(.044+.099*hit,.009+.024*hit,1);
        ring.material.opacity=.37*(1-hit);
      });
      lamps.forEach((p,i)=>{
        p.visible=a===3;p.material.opacity=.68*ease(t,.12+i*.16,1.39+i*.16)*(.86+.14*Math.sin(t*3+i));
      });
      propAt(gateway,768,902,a>=4,a===4?.025*Math.sin(t*8.2):0);
      propAt(traveler,743,872,a===5,0);
      if(a===5) traveler.node.scale.y=1+.011*Math.sin(t*1.8);
      const memory=ease(t,2.04,4.69);
      propAt(home,1169,688,a===5&&memory>.09,0,.64+.36*memory);
      flurry(t,a>=4?.74:0,.24);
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

