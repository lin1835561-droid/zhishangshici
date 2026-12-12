/* 纸上山河 · 二年级上 · 江雪 */
(function(){
  const ASSETS={
  "base": "./poems/jiangxue/assets/base.webp",
  "path_mid": "./poems/jiangxue/assets/path_mid.webp",
  "river_front": "./poems/jiangxue/assets/river_front.webp",
  "boat_oldman_body": "./poems/jiangxue/assets/boat_oldman_body.webp",
  "oldman_rod_arm": "./poems/jiangxue/assets/oldman_rod_arm.webp",
  "far_bird": "./poems/jiangxue/assets/far_bird.webp"
};
  const VOICES={
  "江雪。柳宗元。": "./poems/jiangxue/voice/title.mp3",
  "千山鸟飞绝": "./poems/jiangxue/voice/line1.mp3",
  "万径人踪灭": "./poems/jiangxue/voice/line2.mp3",
  "孤舟蓑笠翁": "./poems/jiangxue/voice/line3.mp3",
  "独钓寒江雪": "./poems/jiangxue/voice/line4.mp3",
  "千山鸟飞绝。最后一只鸟飞远了，雪山静悄悄。": "./poems/jiangxue/voice/act1.mp3",
  "万径人踪灭。雪越下越大，连脚印也盖住了。": "./poems/jiangxue/voice/act2.mp3",
  "孤舟蓑笠翁。江上只有一条小船，坐着一位老爷爷。": "./poems/jiangxue/voice/act3.mp3",
  "独钓寒江雪。雪还在下，老爷爷一个人静静钓鱼。": "./poems/jiangxue/voice/act4.mp3",
  "看最后一只小鸟从雪山上飞过去，飞远了。山里再也看不见一只鸟。": "./poems/jiangxue/voice/tour1.mp3",
  "先看看雪路上的一串脚印。雪花一片片落下来，脚印就慢慢看不见了。": "./poems/jiangxue/voice/tour2.mp3",
  "冷冷的江上只有一条船。船里坐着一个老爷爷，头戴斗笠，身披草编的蓑衣。": "./poems/jiangxue/voice/tour3.mp3",
  "顺着竹竿看，细细的鱼线垂到了水里。雪还在下，老爷爷坐着等鱼儿咬钩。": "./poems/jiangxue/voice/tour4.mp3"
};
  const INFO={
  "id": "jiangxue",
  "title": "江雪",
  "author": "柳宗元",
  "seal": "柳",
  "grade": "二年级上",
  "gradeNum": 2,
  "lines": [
    "千山鸟飞绝",
    "万径人踪灭",
    "孤舟蓑笠翁",
    "独钓寒江雪"
  ]
};
  const SAYS=[
  "千山鸟飞绝。最后一只鸟飞远了，雪山静悄悄。",
  "万径人踪灭。雪越下越大，连脚印也盖住了。",
  "孤舟蓑笠翁。江上只有一条小船，坐着一位老爷爷。",
  "独钓寒江雪。雪还在下，老爷爷一个人静静钓鱼。"
];
  const STOPS=[
  [
    "bird",
    "小鸟飞走了",
    "看最后一只小鸟从雪山上飞过去，飞远了。山里再也看不见一只鸟。"
  ],
  [
    "path",
    "脚印让雪盖住了",
    "先看看雪路上的一串脚印。雪花一片片落下来，脚印就慢慢看不见了。"
  ],
  [
    "boat",
    "一条小船，一位老爷爷",
    "冷冷的江上只有一条船。船里坐着一个老爷爷，头戴斗笠，身披草编的蓑衣。"
  ],
  [
    "rod",
    "老爷爷一个人钓鱼",
    "顺着竹竿看，细细的鱼线垂到了水里。雪还在下，老爷爷坐着等鱼儿咬钩。"
  ]
];
  const META={...INFO,pose:{pitch:.155,yaw:0,target:[0,.86,-.21],dist:[5.58,4.72]},
    light:{key:0xe1eaff,keyI:1.08,keyPos:[-1,3.6,2.5],hemiSky:0xc8d9ec,hemiGnd:0x566173,
      hemiI:1.01,fill:0xdce5ed,fillI:.53,rim:0xecf3ff,rimI:.39},hasTour:true};
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:SAYS[0],
      pose:{pitch:.155,yaw:0,target:[0,.86,-.20],dist:[5.58,4.72],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:SAYS[1],
      pose:{pitch:.22,yaw:0,target:[-.54,.76,-.18],dist:[4.92,4.14],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:SAYS[2],
      pose:{pitch:.13,yaw:0,target:[.42,.72,-.18],dist:[4.45,3.71],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:SAYS[3],
      pose:{pitch:.12,yaw:0,target:[.46,.72,-.18],dist:[4.05,3.34],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.37,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  const WIDTH=2.95, HEIGHT=WIDTH*2/3, ART_DEPTH=-.55;
  const xAt=x=>WIDTH*(x/768-.5);
  const yAt=y=>HEIGHT*(1-y/512);
  const ROAD=[[140,402,.41,.115],[109,375,.17,.105],[133,347,-.62,.096],[156,331,-.91,.085],
    [183,319,-1.15,.071],[211,305,-1.21,.063],[215,291,.31,.057],[196,280,.61,.050],
    [181,269,.14,.042],[196,258,-.87,.036],[220,248,-.95,.031],[233,238,.08,.026]];
  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:jiangxue';book.add(root);
    function ease(t,a,b){
      const q=clamp((t-a)/(b-a),0,1);
      return q*q*(3-2*q);
    }
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      const mat=new T.MeshBasicMaterial({map:texFromImage(ASSETS[key],w,h,false,res),
        side:T.DoubleSide,alphaTest:.37,toneMapped:false});
      const mesh=new T.Mesh(geo,mat);mesh.name='jiangxue:'+key;
      return mesh;
    }
    const layers=[{key:'base',z:-.76,delay:.012},{key:'path_mid',z:-.55,delay:.062},
      {key:'river_front',z:-.37,delay:.116}].map(def=>{
      const geo=new T.PlaneGeometry(WIDTH,HEIGHT);geo.translate(0,HEIGHT/2,0);
      const mesh=paper(def.key,WIDTH,HEIGHT,1536,geo);
      const holder=new T.Group();holder.add(mesh);root.add(holder);
      return {def,mesh,holder,mat:mesh.material};
    });
    function layout(){
      const eye=camera.position;
      for(const layer of layers){
        const k=(layer.def.z-eye.z)/(ART_DEPTH-eye.z);
        layer.holder.position.x=eye.x*(1-k);
        layer.holder.position.z=layer.def.z;
        layer.oy=(eye.y-book.position.y)*(1-k);
        layer.holder.scale.set(k,k,1);
      }
    }
    function texture(size,draw){
      const canvas=newCanvas(size,size);draw(canvas.getContext('2d'),size);
      return canvasTex(canvas);
    }
    function wash(rgb){
      return texture(96,(ctx,n)=>{
        const g=ctx.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2-2);
        g.addColorStop(0,'rgba('+rgb+',.88)');g.addColorStop(.52,'rgba('+rgb+',.46)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;ctx.fillRect(0,0,n,n);
      });
    }
    function plane(w,h,map,opacity){
      return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,transparent:true,opacity,depthWrite:false,toneMapped:false,side:T.DoubleSide}));
    }
    const ringMap=texture(160,(ctx,n)=>{
      ctx.filter='blur(1.4px)';
      for(const [w,alpha] of [[5,.26],[2,.68]]){
        ctx.beginPath();ctx.ellipse(n/2,n/2,69,61,0,0,Math.PI*2);
        ctx.lineWidth=w;ctx.strokeStyle='rgba(187,226,238,'+alpha+')';ctx.stroke();
      }
    });
    const bird=paper('far_bird',.205,.204,480);
    layers[0].mesh.add(bird);
    const tracks=new T.Group();tracks.name='jiangxue:tracks';
    layers[1].mesh.add(tracks);
    const trackMap=texture(128,(ctx,n)=>{
      ctx.filter='blur(2px)';
      ctx.fillStyle='rgba(64,83,101,.83)';
      ctx.beginPath();ctx.ellipse(64,42,24,32,-.1,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(63,93,18,19,.08,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(146,165,175,.56)';
      ctx.beginPath();ctx.ellipse(66,39,20,25,-.1,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.ellipse(65,91,14,15,.1,0,Math.PI*2);ctx.fill();
    });
    const freshSnow=wash('245,243,234');
    const marks=ROAD.map(([x,y,angle,size],i)=>{
      const print=plane(size*.61,size,trackMap,0);
      const cover=plane(size*1.62,size*1.35,freshSnow,0);
      const side=i%2?.10:-.10;
      print.position.set(xAt(x)+size*side,yAt(y),.013);
      cover.position.set(print.position.x,print.position.y,.016);
      print.rotation.z=angle+side;cover.rotation.z=angle;
      tracks.add(print,cover);
      return {print,cover};
    });

    const boat=new T.Group();boat.name='jiangxue:boat';
    layers[1].mesh.add(boat);
    const UNIT=.00147;
    const pivot=new T.Vector2((408-377)*UNIT,(414-231)*UNIT);
    const boatWidth=(755-9)*UNIT,boatHeight=(416-104)*UNIT;
    const partX=(382-377)*UNIT,partY=(414-260)*UNIT;
    const hull=paper('boat_oldman_body',boatWidth,boatHeight,1400);
    hull.position.set(partX,partY,.015);
    const joint=new T.Group();joint.name='jiangxue:rod';
    joint.position.set(pivot.x,pivot.y,.002);
    const arm=paper('oldman_rod_arm',boatWidth,boatHeight,1400);
    arm.position.set(partX-pivot.x,partY-pivot.y,0);
    joint.add(arm);boat.add(joint,hull);
    const settleSleeve=E.limitPaperSleeve(joint,-0.11,0.11);
    const tip=new T.Vector3((751-408)*UNIT,(231-123)*UNIT,0);
    const rodTip=new T.Vector3(),touch=new T.Vector3();
    const samples=24;
    const lineShape=new T.BufferGeometry();
    const linePoints=new T.BufferAttribute(new Float32Array((samples+1)*3),3);
    lineShape.setAttribute('position',linePoints);
    const line=new T.Line(lineShape,new T.LineBasicMaterial({color:0xd4e2e9,transparent:true,
      opacity:.86,depthWrite:false,toneMapped:false}));
    line.frustumCulled=false;line.name='jiangxue:fishing-line';
    layers[1].mesh.add(line);
    const boatShadow=plane(1.10,.19,wash('4,26,40'),.48);
    layers[1].mesh.add(boatShadow);
    const rings=Array.from({length:10},(_,i)=>{
      const ring=plane(i<4?.58:.31,i<4?.112:.064,ringMap,0);
      layers[1].mesh.add(ring);return ring;
    });

    let seed=22341;
    function rand(){
      seed=(1664525*seed+1013904223)>>>0;
      return seed/4294967296;
    }
    const flakes=texture(80,(ctx,n)=>{
      const r=n/2;
      const g=ctx.createRadialGradient(r,r,r*.09,r,r,r*.9);
      g.addColorStop(0,'rgba(253,249,241,1)');
      g.addColorStop(.55,'rgba(246,248,249,.88)');
      g.addColorStop(1,'rgba(231,241,248,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,n,n);
    });
    const snow=Array.from({length:3},(_,depth)=>{
      const count=[96,128,64][depth];
      const attributes=new T.BufferAttribute(new Float32Array(3*count),3);
      const geo=new T.BufferGeometry();geo.setAttribute('position',attributes);
      const mat=new T.PointsMaterial({map:flakes,size:[.025,.040,.057][depth],
        color:[0xb8d0e6,0xe1eaf2,0xf5f1eb][depth],transparent:true,depthWrite:false,
        opacity:[.67,.78,.69][depth],toneMapped:false});
      const cloud=new T.Points(geo,mat);cloud.frustumCulled=false;
      cloud.name='jiangxue:snow'+depth;root.add(cloud);
      const seeds=Array.from({length:count},()=>({x:rand(),y:rand(),z:rand(),s:rand(),phase:rand()*Math.PI*2}));
      return {attributes,cloud,seeds,depth};
    });
    const spotsMap={};
    const positions=[[.42,1.68,-.28],[-.80,.78,-.18],[.22,.94,-.20],[1.03,.68,-.20]];
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...positions[act]);sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);
      return sp;
    });

    let activeAct=-1,started=0,firstVisible=null;
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i;started=now;firstVisible=null;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!opt.instant&&!STILL&&!first){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1060,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    function update(now){
      layout();
      const act=Math.max(0,activeAct);
      const ready=layers[2].p>.65;
      if(ready&&firstVisible===null) firstVisible=now;
      const t=STILL?[.47,.72,3.25,4.30][act]:Math.max(0,(now-(firstVisible??started))/1000);
      const wind=act===1?1.35:act===3?1.17:.78;
      snow.forEach(({attributes,cloud,seeds,depth})=>{
        cloud.visible=ready;
        for(let i=0;i<seeds.length;i++){
          const {x,y,z,s,phase}=seeds[i];
          const drop=2.13*y-(.135+.17*s+.046*depth)*t*wind;
          const height=((drop%2.13)+2.13)%2.13+.03;
          const drift=(x+.034*t*wind+.023*Math.sin(t*(.9+s)+phase))%1;
          attributes.setXYZ(i,2.91*(drift-.5),height,-.47+depth*.31+.25*z);
        }
        attributes.needsUpdate=true;
        cloud.material.opacity=[.48,.64,.56][depth]*(act===1?1.32:act===3?1.18:1);
      });
      const fly=clamp(t/1.45,0,1);
      bird.visible=ready&&act===0&&t<1.45;
      bird.position.set(lerp(-.30,1.83,fly),1.41+.22*fly+.020*Math.sin(fly*12),.052);
      bird.scale.set(1,.72+.28*Math.cos(t*24),1);
      bird.rotation.z=.09+.06*Math.sin(t*22);
      tracks.visible=ready&&act===1;
      marks.forEach(({print,cover},i)=>{
        const wiped=ease(t,.42+i*.044,2.23+i*.062);
        print.material.opacity=(.76-.022*i)*(1-wiped);
        cover.material.opacity=.19*wiped;
      });

      const showBoat=ready&&act>=2;
      const bob=Math.sin(t*1.7);
      boat.visible=showBoat;line.visible=showBoat;boatShadow.visible=showBoat;
      boat.position.set(.38+.021*Math.sin(t*.53),.39+.011*bob,.059);
      boat.rotation.z=.024*Math.sin(t*1.37);
      joint.rotation.z=(act===3?.052:.024)*Math.sin(t*1.72)+
        (act===3?.027*Math.sin(t*3.36):0);
      settleSleeve();
      boat.updateMatrix();
      joint.updateMatrix();
      rodTip.copy(tip).applyMatrix4(joint.matrix).applyMatrix4(boat.matrix);
      touch.set(rodTip.x+.003+.009*Math.sin(t*1.7),.329+.005*bob,.092);
      for(let i=0;i<=samples;i++){
        const s=i/samples;
        linePoints.setXYZ(i,lerp(rodTip.x,touch.x,s)+.031*Math.sin(s*Math.PI),
          lerp(rodTip.y,touch.y,s),lerp(rodTip.z,touch.z,s));
      }
      linePoints.needsUpdate=true;
      boatShadow.position.set(boat.position.x,boat.position.y+.001,.024);
      rings.forEach((r,i)=>{
        const phase=((i*.381+t*(i<4?.51:.42))%1+1)%1;
        const surface=i<4;
        const x=surface?boat.position.x+(i%2?.17:-.17):i<7?touch.x:1.07-(i-7)*.31;
        const y=surface?boat.position.y-.009:i<7?touch.y:.195+(i-7)*.039;
        r.position.set(x,y,.104);
        r.scale.setScalar(lerp(.24,1.18,phase));
        r.visible=showBoat&&(surface||act===3);
        r.material.opacity=(surface?.33:i<7?.44:.25)*Math.sin(Math.PI*phase)*(1-phase*.48);
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&act===i;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,spots,spotsMap,update,
      dispose(){
        const maps=new Set(),mats=new Set(),geos=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) maps.add(o.material.map);
        });
        geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());maps.forEach(m=>m.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const canvas=E.newCanvas(w,h),ctx=canvas.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#77858b');g.addColorStop(.34,'#385767');g.addColorStop(.75,'#21475a');
      g.addColorStop(1,'#2b4053');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2250;i++){
        ctx.fillStyle=i%3?'rgba(211,218,221,.20)':'rgba(26,42,58,.16)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,18),E.rnd(.6,2));
      }
      return canvas;
    };
  }
  window.__ZSSR_REGISTER__('jiangxue',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

