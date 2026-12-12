/* 纸上山河 · 一年级下 · 春晓 */
(function(){
  const ASSETS={
  "poet_reach": "./poems/chunxiao/assets/poet_reach.webp",
  "poet_mid": "./poems/chunxiao/assets/poet_mid.webp",
  "poet_rest": "./poems/chunxiao/assets/poet_rest.webp",
  "base": "./poems/chunxiao/assets/base.webp",
  "tree_mid": "./poems/chunxiao/assets/tree_mid.webp",
  "window_front": "./poems/chunxiao/assets/window_front.webp",
  "bird_body": "./poems/chunxiao/assets/bird_body.webp",
  "bird_head": "./poems/chunxiao/assets/bird_head.webp",
  "bird_blue_body": "./poems/chunxiao/assets/bird_blue_body.webp",
  "bird_blue_head": "./poems/chunxiao/assets/bird_blue_head.webp",
  "petal": "./poems/chunxiao/assets/petal.webp",
  "base_night": "./poems/chunxiao/assets/base_night.webp"
};
  const VOICES={
  "春晓。孟浩然。": "./poems/chunxiao/voice/title.mp3",
  "春眠不觉晓": "./poems/chunxiao/voice/line1.mp3",
  "处处闻啼鸟": "./poems/chunxiao/voice/line2.mp3",
  "夜来风雨声": "./poems/chunxiao/voice/line3.mp3",
  "花落知多少": "./poems/chunxiao/voice/line4.mp3",
  "春眠不觉晓。睡了一觉，醒来才发现天亮啦。": "./poems/chunxiao/voice/act1.mp3",
  "处处闻啼鸟。听，窗外的小鸟这边唱，那边也唱。": "./poems/chunxiao/voice/act2.mp3",
  "夜来风雨声。想起昨晚，风呼呼吹，雨斜斜落。": "./poems/chunxiao/voice/act3.mp3",
  "花落知多少。再往下看，地上落了好多花呀。": "./poems/chunxiao/voice/act4.mp3",
  "在春天的早晨，诗人睡得香香的。暖暖的阳光照进窗里，他醒来伸了个懒腰。": "./poems/chunxiao/voice/tour1.mp3",
  "找一找枝头和屋檐的小鸟。它们一会儿这边叫，一会儿那边叫。": "./poems/chunxiao/voice/tour2.mp3",
  "他想起昨晚的风雨。天黑黑的，风把花枝吹弯了，雨也被吹得斜斜的。": "./poems/chunxiao/voice/tour3.mp3",
  "天又亮了。他往窗外一看，一片片花瓣落在石头地上，多得数不过来。": "./poems/chunxiao/voice/tour4.mp3"
};
  const META={...{"id":"chunxiao","title":"春晓","author":"孟浩然","seal":"孟","grade":"一年级下","gradeNum":1},lines:["春眠不觉晓","处处闻啼鸟","夜来风雨声","花落知多少"],
    pose:{pitch:.14,yaw:0,target:[0,.88,-.21],dist:[5.51,4.67]},
    light:{key:0xffe7c0,keyI:1.30,keyPos:[-.24,4.3,2.4],hemiSky:0xcddfe4,hemiGnd:0x5d4939,
      hemiI:1.02,fill:0xc3d8ea,fillI:.43,rim:0xffdcb4,rimI:.47},hasTour:true};
  const STOPS=[["wake","醒来，天已经亮了","在春天的早晨，诗人睡得香香的。暖暖的阳光照进窗里，他醒来伸了个懒腰。"],["bird","小鸟在这儿唱，也在那儿唱","找一找枝头和屋檐的小鸟。它们一会儿这边叫，一会儿那边叫。"],["rain","想起昨夜的风和雨","他想起昨晚的风雨。天黑黑的，风把花枝吹弯了，雨也被吹得斜斜的。"],["petal","地上有好多落花","天又亮了。他往窗外一看，一片片花瓣落在石头地上，多得数不过来。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"春眠不觉晓。睡了一觉，醒来才发现天亮啦。",
      pose:{pitch:0.145,yaw:0,target:[0,0.86,-0.23],dist:[5.47,4.65],noFit:true}},
    {name:META.lines[1],line:1,dur:6.4,say:"处处闻啼鸟。听，窗外的小鸟这边唱，那边也唱。",
      pose:{pitch:0.105,yaw:0,target:[0.24,1.01,-0.28],dist:[4.76,3.89],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"夜来风雨声。想起昨晚，风呼呼吹，雨斜斜落。",
      pose:{pitch:0.075,yaw:0,target:[0.34,1.04,-0.29],dist:[4.28,3.55],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"花落知多少。再往下看，地上落了好多花呀。",
      pose:{pitch:0.24,yaw:0,target:[0.25,0.59,-0.17],dist:[3.86,3.2],noFit:true}},
  ];

  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-(act===0?.55:.44),...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  // Both parts of each joint use the same original image rectangle.
  const POET_POSES=[["poet_rest",0.36847,0.924,-0.02592],["poet_mid",0.43158,0.924,0.0107],["poet_reach",0.64229,0.924,0.10987]];
  const BIRDS=[
    {name:'bird',anchor:[385,104],w:.30,h:.247,joint:[0.3469, 0.7098],beak:[0.1274, 0.7976],flip:false},
    {name:'bird_blue',anchor:[571,191],w:.325,h:.264,joint:[0.2807, 0.7104],beak:[0.1123, 0.7772],flip:true},
    {name:'bird',anchor:[713,244],w:.196,h:.162,joint:[0.3469, 0.7098],beak:[0.1274, 0.7976],flip:false}
  ];
  const PETAL_START=[[343,132],[390,153],[480,102],[513,204],[595,70],[654,125],[705,146]];

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:chunxiao';
    book.add(root);
    const width=2.88,height=width*2/3,refZ=-.54,tau=Math.PI*2;
    const X=x=>width*(x/768-.5),Y=y=>height*(1-y/512);
    const maps=new Map();
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      if(!maps.has(key)) maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      return new T.Mesh(geo,new T.MeshBasicMaterial({map:maps.get(key),side:T.DoubleSide,
        alphaTest:.30,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'tree_mid',z:-.53,delay:.066},
      {key:'window_front',z:-.32,delay:.117}
    ].map(def=>{
      const geo=new T.PlaneGeometry(width,height,def.key==='tree_mid'?56:1,def.key==='tree_mid'?40:1);
      geo.translate(0,height/2,0);
      const mesh=paper(def.key,width,height,1440,geo);
      mesh.name='chunxiao:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    const courtyard=layers[0].mesh;
    const nightScene=paper('base_night',width,height,1440,courtyard.geometry);
    nightScene.material.transparent=true;
    nightScene.material.depthWrite=false;
    nightScene.position.z=.008;
    nightScene.renderOrder=0;
    nightScene.visible=false;
    courtyard.add(nightScene);

    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(refZ-c.z);
        l.holder.position.x=c.x*(1-k);
        l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);
        l.holder.scale.set(k,k,1);
      }
    }
    const tree=layers[1].mesh;
    const treeVertices=tree.geometry.attributes.position;
    const treeRest=treeVertices.array.slice();
    function bendTree(angle){
      for(let i=0;i<treeVertices.count;i++){
        const x=treeRest[3*i],y=treeRest[3*i+1];
        const tip=ease(x,X(244),X(268))*(1-ease(x,X(350),X(396)))
          *ease(y,Y(276),Y(249))*(1-ease(y,Y(216),Y(192)));
        treeVertices.setXYZ(i,x+tip*angle*.12,y+tip*angle*.42,0);
      }
      treeVertices.needsUpdate=true;
    }

    function ink(w,h,fn){
      const c=newCanvas(w,h);
      fn(c.getContext('2d'));
      return canvasTex(c);
    }
    function disc(rgb){
      return ink(96,96,ctx=>{
        const g=ctx.createRadialGradient(48,48,0,48,48,47);
        g.addColorStop(0,'rgba('+rgb+',.69)');
        g.addColorStop(.45,'rgba('+rgb+',.37)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;
        ctx.fillRect(0,0,96,96);
      });
    }
    function effect(w,h,map,parent=root,blending=T.NormalBlending){
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending}));
      mesh.visible=false;
      parent.add(mesh);
      return mesh;
    }
    const sun=effect(1.76,.64,ink(260,114,ctx=>{
      const gradient=ctx.createLinearGradient(0,0,260,0);
      gradient.addColorStop(0,'rgba(255,194,107,0)');
      gradient.addColorStop(.34,'rgba(255,209,139,.14)');
      gradient.addColorStop(.68,'rgba(255,229,181,.35)');
      gradient.addColorStop(1,'rgba(255,228,170,0)');
      ctx.filter='blur(7px)';
      ctx.fillStyle=gradient;
      ctx.beginPath();
      ctx.moveTo(0,97);ctx.lineTo(257,40);ctx.lineTo(256,72);ctx.lineTo(1,112);ctx.fill();
      ctx.beginPath();
      ctx.moveTo(10,71);ctx.lineTo(251,7);ctx.lineTo(252,26);ctx.lineTo(12,89);ctx.fill();
    }),root,T.AdditiveBlending);
    sun.position.set(-.56,.69,.06);
    sun.renderOrder=3;
    const groundLight=effect(1.48,.79,disc('255,199,102'),root,T.AdditiveBlending);
    groundLight.rotation.x=-Math.PI/2;
    groundLight.rotation.z=-.48;
    groundLight.position.set(-.48,.013,.32);
    const nightFloor=effect(2.88,1.80,disc('19,36,73'));
    nightFloor.rotation.x=-Math.PI/2;
    nightFloor.position.y=.012;

    const poet=new T.Group();
    poet.name='chunxiao:poet';
    root.add(poet);
    const poetPoses=POET_POSES.map(([key,width,height,offset])=>{
      const figure=paper(key,width,height,770);
      figure.position.set(offset,height/2,.014);
      poet.add(figure);
      return figure;
    });
    const contact=effect(.45,.30,disc('67,53,53'));
    contact.rotation.x=-Math.PI/2;

    const soundInk=ink(120,75,ctx=>{
      ctx.lineCap='round';
      ctx.strokeStyle='#d1964b';
      ctx.lineWidth=4;
      ctx.beginPath();
      ctx.moveTo(12,50);ctx.bezierCurveTo(25,54,26,24,44,26);
      ctx.bezierCurveTo(57,28,59,41,73,39);ctx.bezierCurveTo(85,37,90,20,105,16);ctx.stroke();
      const fade=ctx.createLinearGradient(0,0,120,0);
      fade.addColorStop(0,'rgba(255,255,255,0)');
      fade.addColorStop(.22,'#fff');fade.addColorStop(.78,'#fff');
      fade.addColorStop(1,'rgba(255,255,255,0)');
      ctx.globalCompositeOperation='destination-in';
      ctx.fillStyle=fade;ctx.fillRect(0,0,120,75);
    });
    const birds=BIRDS.map((spec,i)=>{
      const {name,anchor:[x,y],w,h,joint:[hx,hy],beak:[bx,by],flip}=spec;
      const onBranch=new T.Group();
      onBranch.position.set(X(x),Y(y),.045+.015*i);
      const fly=new T.Group();
      fly.name='chunxiao:bird';
      fly.scale.x=flip?-1:1;
      const body=paper(name+'_body',w,h,360),head=paper(name+'_head',w,h,360);
      body.position.y=h*.48;
      body.position.z=.009;
      const neck=new T.Group();
      neck.position.set((hx-.5)*w,hy*h,0);
      head.position.set(-neck.position.x,body.position.y-neck.position.y,0);
      neck.add(head);
      fly.add(body,neck);
      onBranch.add(fly);
      const note=Array.from({length:2},(_,j)=>effect(.13+j*.027,.091,soundInk,fly));
      tree.add(onBranch);
      return {onBranch,fly,neck,note,bx:(bx-.5)*w,by:by*h};
    });

    const rainMap=ink(30,112,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,112);
      g.addColorStop(0,'rgba(205,225,251,0)');
      g.addColorStop(.25,'rgba(202,231,251,.53)');
      g.addColorStop(.75,'rgba(226,239,252,.80)');
      g.addColorStop(1,'rgba(226,239,252,0)');
      ctx.fillStyle=g;
      ctx.beginPath();
      ctx.moveTo(13,0);ctx.lineTo(20,112);ctx.lineTo(7,112);ctx.closePath();ctx.fill();
    });
    const rainCount=160, rainData=new Float32Array(rainCount*12), rainUV=[], rainIndex=[];
    for(let i=0;i<rainCount;i++){
      rainUV.push(0,0,1,0,0,1,1,1);
      const a=i*4;
      rainIndex.push(a,a+1,a+2,a+1,a+3,a+2);
    }
    const rainGeo=new T.BufferGeometry();
    rainGeo.setAttribute('position',new T.BufferAttribute(rainData,3));
    rainGeo.setAttribute('uv',new T.Float32BufferAttribute(rainUV,2));
    rainGeo.setIndex(rainIndex);
    const rain=new T.Mesh(rainGeo,new T.MeshBasicMaterial({
      map:rainMap,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false}));
    rain.name='chunxiao:rain';
    rain.frustumCulled=false;
    root.add(rain);
    const rainSeed=Array.from({length:rainCount},(_,i)=>{
      const a=Math.sin((i+1)*41.193)*8583.733,b=Math.sin((i+1)*73.519)*3919.611;
      return [a-Math.floor(a),b-Math.floor(b)];
    });
    function fallRain(t,power){
      const a=rainGeo.attributes.position;
      for(let i=0;i<rainCount;i++){
        const [phase,spread]=rainSeed[i];
        const f=(t*(.82+(i%8)*.040)+phase)%1;
        const x=-.79+spread*1.72+f*(.33+.12*power);
        const y=1.76-1.535*f;
        const z=-.488+.036*(i%4);
        const len=Math.min(1.82-y,.084+(i%7)*.017);
        const slant=len*(.27+.29*power);
        const edge=clamp((1.37-x)*20,0,1);
        const w=(.005+(i%5)*.0016)*edge;
        a.setXYZ(i*4,x,y,z);
        a.setXYZ(i*4+1,x+w,y,z);
        a.setXYZ(i*4+2,x-slant*edge,y+len*edge,z);
        a.setXYZ(i*4+3,x-slant*edge+w,y+len*edge,z);
      }
      a.needsUpdate=true;
    }

    const petals=Array.from({length:66},(_,i)=>{
      const s=.053+(i*7%13)*.0045;
      const mesh=paper('petal',s,s*(.89+(i%4)*.083),160);
      const colors=[0xffa5c3,0xff85a9,0xffbfd3,0xff99b5,0xffc3d1];
      mesh.material.color.set(colors[i%colors.length]);
      mesh.name='chunxiao:petal';
      root.add(mesh);
      return {mesh,from:PETAL_START[i%PETAL_START.length],delay:.22+(i%41)*.073,flight:1.73+(i%8)*.13,
        x:236+(i*103%471),y:365+(i*67%99)};
    });
    const focus=[[-.51,.98,.12],[.44,1.11,-.22],[.76,1.27,-.22],[.52,.36,.38]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sprite.position.set(...focus[act]);
      sprite.scale.setScalar(.052);
      sprite.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite};
      root.add(sprite);
      return sprite;
    });
    function ease(t,a,b){
      const p=clamp((t-a)/(b-a),0,1);
      return p*p*(3-2*p);
    }
    function alpha(mesh,opacity,ready){
      mesh.visible=ready&&opacity>.012;
      mesh.material.opacity=opacity;
    }
    function light(mat,amount,sheltered=false){
      mat.color.setRGB(lerp(1,sheltered?.53:.24,amount),
        lerp(1,sheltered?.56:.33,amount),lerp(1,sheltered?.67:.62,amount));
    }

    let activeAct=-1,started=0;
    function setScene(index,opt={}){
      const i=((index%SCENES.length)+SCENES.length)%SCENES.length;
      const first=activeAct<0||opt.fresh;
      const now=T_FIX===null?performance.now()+SEEK:T_FIX;
      if(activeAct===i&&!opt.force&&!opt.fresh&&now-started<700) return i;
      activeAct=i;
      started=now;
      const from={pos:camera.position.clone(),tgt:baseTarget.clone()};
      fitCamera(SCENES[i].pose);
      if(!first&&!opt.instant&&!STILL){
        const to={pos:camera.position.clone(),tgt:baseTarget.clone()};
        applyPose(from.pos,from.tgt);
        E.setCamAnim({from,to,t0:now,dur:Math.min(1050,sceneFlyDur(SCENES[i]))});
      }
      E.getActive()?.onSceneChange?.(i);
      return i;
    }
    const worldPoint=new T.Vector3(),landing=new T.Vector3();
    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?3.2:Math.max(0,(now-started)/1000);
      layout();
      const ready=layers[2].p>.61;
      const dawn=act===0?ease(t,.14,2.6):1;
      const night=act===2?ease(t,.35,1.60)*(1-ease(t,4.79,5.88)):0;
      const dark=night+(1-dawn)*.22;
      layers.forEach((l,i)=>light(l.mat,dark,i===2));
      alpha(nightScene,night,ready);
      alpha(nightFloor,.67*night,ready);
      alpha(sun,act===0?.85*dawn:act===3?.34:0,ready);
      sun.rotation.z=.20-.075*dawn;
      sun.position.x=lerp(-.78,-.48,dawn);
      alpha(groundLight,(.16+.39*dawn)*(1-night),ready);

      const stretch=ease(t,.64,2.64)*(1-ease(t,3.58,5.46));
      const look=ease(t,.58,2.40);
      const nod=act===3?.06*look:0;
      poet.visible=ready;
      poet.position.set(act===3?-.45:-.64,.013,.19);
      poet.scale.setScalar(act===0?1.04:.96);
      poet.rotation.z=act===0?lerp(-.036,.033,stretch):-.012-nod;
      const pose=act===0?(stretch<.28?0:stretch<.76?1:2):0;
      poetPoses.forEach((figure,index)=>{
        figure.visible=index===pose;
        light(figure.material,dark,true);
      });
      contact.position.set(poet.position.x+.012,.016,poet.position.z);
      alpha(contact,.64*(1-night*.52),ready);
      const sway=.017*Math.sin(t*2.31)+night*(.116*Math.sin(t*3.74)+.039*Math.sin(t*6.05));
      bendTree(sway);

      birds.forEach(({onBranch,fly,neck,note,bx,by},i)=>{
        const arrive=.19+i*.49;
        const p=ease(t,arrive,arrive+1.09);
        const phase=(Math.max(0,t-1.12-i*.68)/2.06)%1;
        const singing=act===1&&t>1.17+i*.68&&p>.93&&phase<.355;
        const nodding=singing?Math.sin(phase*57)*.095:0;
        onBranch.visible=ready&&act===1&&t>=arrive;
        fly.position.set((1-p)*(i===1?.83:.60),.25*(1-p)+.095*Math.sin(Math.PI*p),.16*(1-p));
        fly.rotation.z=(i===1?-1:1)*(.055*Math.sin(t*2.4+i)+nodding*.65);
        neck.rotation.z=nodding;
        note.forEach((n,j)=>{
          const q=(phase-j*.111)*3.6;
          n.position.set(bx-.068-.105*q,by+.029+.089*q,.02);
          n.scale.setScalar(.76+.47*q);
          alpha(n,Math.sin(Math.PI*clamp(q,0,1))*.91,onBranch.visible&&singing&&q>=0&&q<=1);
        });
      });

      rain.visible=ready&&night>.055;
      rain.material.opacity=night*.89;
      if(rain.visible) fallRain(t,night);

      petals.forEach(({mesh,from,delay,flight,x,y},i)=>{
        const q=(t-delay)/flight;
        mesh.visible=ready&&act===3&&q>=0;
        if(!mesh.visible) return;
        const p=clamp(q,0,1),w=Math.sin(Math.PI*p);
        worldPoint.set(X(from[0]),Y(from[1]),.083);
        tree.localToWorld(worldPoint);
        root.worldToLocal(worldPoint);
        landing.set(X(x),Y(y),.23+(i%7)*.002);
        courtyard.localToWorld(landing);
        root.worldToLocal(landing);
        mesh.position.set(lerp(worldPoint.x,landing.x,p)+w*.13*Math.sin(i+p*7),
          lerp(worldPoint.y,landing.y,Math.pow(p,1.34)),lerp(worldPoint.z,landing.z,p));
        mesh.rotation.set(-.89*ease(p,.88,1)+.77*w*Math.sin(i+p*9),
          .56*w*Math.cos(i+p*8),i*.73+p*6.10);
        mesh.scale.setScalar(lerp(1,.62+(y-365)/250,ease(p,.84,1)));
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const tex=new Set(),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) tex.add(o.material.map);
        });
        geos.forEach(x=>x.dispose());
        mats.forEach(x=>x.dispose());
        tex.forEach(x=>x.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#ad9379');
      g.addColorStop(.32,'#aea392');
      g.addColorStop(.52,'#a8b1ad');
      g.addColorStop(1,'#9da9a9');
      ctx.fillStyle=g;
      ctx.fillRect(0,0,w,h);
      for(let row=0;row<6;row++){
        const y=h*(.025+row*.182);
        ctx.beginPath();
        ctx.moveTo(0,y);
        ctx.lineTo(w,y+.009*h);
        ctx.lineWidth=2.6;
        ctx.strokeStyle='rgba(63,70,71,.24)';
        ctx.stroke();
        for(let col=-1;col<7;col++){
          const x=w*(col*.186+(row%2)*.092);
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.006*w,y+.183*h);
          ctx.stroke();
        }
      }
      for(let i=0;i<1900;i++){
        ctx.fillStyle=i%2?'rgba(245,233,212,.13)':'rgba(47,68,81,.10)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,15),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('chunxiao',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

