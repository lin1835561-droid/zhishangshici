/* 纸上山河 · 一年级上 · 悯农 */
(function(){
  const ASSETS={
  "farmer_land": "./poems/minnong/assets/farmer_land.webp",
  "base": "./poems/minnong/assets/base.webp",
  "crops_mid": "./poems/minnong/assets/crops_mid.webp",
  "crops_front": "./poems/minnong/assets/crops_front.webp",
  "bowl": "./poems/minnong/assets/bowl.webp",
  "rice_stalks": "./poems/minnong/assets/rice_stalks.webp"
};
  const VOICES={
  "悯农。李绅。": "./poems/minnong/voice/title.mp3",
  "锄禾日当午": "./poems/minnong/voice/line1.mp3",
  "汗滴禾下土": "./poems/minnong/voice/line2.mp3",
  "谁知盘中餐": "./poems/minnong/voice/line3.mp3",
  "粒粒皆辛苦": "./poems/minnong/voice/line4.mp3",
  "锄禾日当午。太阳晒得火热，爷爷挥着锄头松土。": "./poems/minnong/voice/act1.mp3",
  "汗滴禾下土。爷爷的汗珠，一滴一滴落进泥土。": "./poems/minnong/voice/act2.mp3",
  "谁知盘中餐。你看，一碗热腾腾的白米饭。": "./poems/minnong/voice/act3.mp3",
  "粒粒皆辛苦。每一粒米，都是爷爷辛苦种的。": "./poems/minnong/voice/act4.mp3",
  "太阳就在头顶。爷爷双手握着锄头，一下又一下，把硬土锄松。": "./poems/minnong/voice/tour1.mp3",
  "爷爷干活热得直冒汗。看，汗珠从脸上滑下来，滴到禾苗脚下的泥土里。": "./poems/minnong/voice/tour2.mp3",
  "饭碗里冒着热气。我们吃的白米饭，是田里长出来的稻子煮成的。": "./poems/minnong/voice/tour3.mp3",
  "数一数落进碗里的米粒。爷爷在太阳下锄地、照料禾苗，稻穗才结出这么多米。": "./poems/minnong/voice/tour4.mp3"
};
  const META={...{"id":"minnong","title":"悯农","author":"李绅","seal":"绅","grade":"一年级上","gradeNum":1},
    lines:["锄禾日当午","汗滴禾下土","谁知盘中餐","粒粒皆辛苦"],pose:{pitch:.195,yaw:0,target:[0,.78,-.24],dist:[5.55,4.62]},
    light:{key:0xffe5ac,keyI:1.52,keyPos:[.12,4.7,1.8],hemiSky:0xffe4ac,hemiGnd:0x775137,
      hemiI:1.02,fill:0xffdab5,fillI:.35,rim:0xffcc82,rimI:.54},hasTour:true};
  const STOPS=[["hoe","太阳底下挥锄头","太阳就在头顶。爷爷双手握着锄头，一下又一下，把硬土锄松。"],["sweat","汗珠落进泥土","爷爷干活热得直冒汗。看，汗珠从脸上滑下来，滴到禾苗脚下的泥土里。"],["bowl","一碗热米饭","饭碗里冒着热气。我们吃的白米饭，是田里长出来的稻子煮成的。"],["grain","每一粒米都是辛苦种的","数一数落进碗里的米粒。爷爷在太阳下锄地、照料禾苗，稻穗才结出这么多米。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"锄禾日当午。太阳晒得火热，爷爷挥着锄头松土。",
      pose:{pitch:0.195,yaw:0,target:[0,0.905,-0.24],dist:[5.45,4.55],noFit:true}},
    {name:META.lines[1],line:1,dur:6.5,say:"汗滴禾下土。爷爷的汗珠，一滴一滴落进泥土。",
      pose:{pitch:0.13,yaw:0,target:[-0.19,0.59,-0.2],dist:[4.25,3.17],noFit:true}},
    {name:META.lines[2],line:2,dur:6.35,say:"谁知盘中餐。你看，一碗热腾腾的白米饭。",
      pose:{pitch:0.185,yaw:0,target:[0.11,0.53,-0.04],dist:[3.80,2.97],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"粒粒皆辛苦。每一粒米，都是爷爷辛苦种的。",
      pose:{pitch:0.17,yaw:0,target:[0.095,0.49,-0.04],dist:[3.61,2.83],noFit:true}},
  ];

  const focus=[[.36,.87,-.35],[-.28,.47,-.18],[.57,.49,.30],[.86,.51,.25]];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-.49,...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  function create(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:minnong';
    book.add(root);
    const width=2.79,height=width*2/3,referenceZ=-.54;
    const tau=Math.PI*2;

    function paper(key,w,h,res,geometry=new T.PlaneGeometry(w,h)){
      const mat=new T.MeshBasicMaterial({map:texFromImage(ASSETS[key],w,h,false,res),
        side:T.DoubleSide,alphaTest:.36,toneMapped:false});
      return new T.Mesh(geometry,mat);
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'crops_mid',z:-.56,delay:.07},
      {key:'crops_front',z:-.39,delay:.115}
    ].map(def=>{
      const mesh=paper(def.key,width,height,1536);
      mesh.name='minnong:'+def.key;
      mesh.geometry.translate(0,height/2,0);
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const layer of layers){
        const k=(layer.def.z-c.z)/(referenceZ-c.z);
        layer.holder.position.x=c.x*(1-k);
        layer.holder.position.z=layer.def.z;
        layer.oy=(c.y-book.position.y)*(1-k);
        layer.holder.scale.set(k,k,1);
      }
    }

    const farmer=new T.Group();
    farmer.name='minnong:farmer';
    root.add(farmer);
    const unit=.00205;
    const paperX=x=>(x-254)*unit;
    const paperY=y=>(507-y)*unit;
    const figure=paper('farmer_land',1.19616,.988,820);
    figure.position.set(.00466,.494,.006);
    farmer.add(figure);

    function ink(w,h,paint){
      const c=newCanvas(w,h);
      paint(c.getContext('2d'));
      return canvasTex(c);
    }
    function softDisc(rgb){
      return ink(96,96,ctx=>{
        const g=ctx.createRadialGradient(48,48,0,48,48,47);
        g.addColorStop(0,'rgba('+rgb+',.84)');
        g.addColorStop(.50,'rgba('+rgb+',.32)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;
        ctx.fillRect(0,0,96,96);
      });
    }
    function effect(w,h,map,blending=T.NormalBlending,parent=root){
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending}));
      mesh.visible=false;
      parent.add(mesh);
      return mesh;
    }
    const sun=effect(.74,.74,softDisc('255,169,30'),T.AdditiveBlending,layers[0].holder);
    sun.position.set(-.013,height*(1-.101),.008);
    const dark=softDisc('78,41,18');
    const farmerShadow=effect(.74,.33,dark);
    farmerShadow.rotation.x=-Math.PI/2;
    const bowlShadow=effect(.37,.18,dark);
    bowlShadow.rotation.x=-Math.PI/2;

    const meal=new T.Group();
    meal.name='minnong:meal';
    root.add(meal);
    const dish=paper('bowl',.80,.696,1000);
    dish.position.set(-.07,.35,.02);
    meal.add(dish);
    const rice=paper('rice_stalks',.29,.55,496);
    rice.position.set(.429,.020,-.015);
    rice.geometry.translate(-.03,.265,0);
    meal.add(rice);
    const steamTexture=ink(160,212,ctx=>{
      ctx.lineCap='round';
      for(const [lineWidth,alpha] of [[28,.08],[20,.14],[11,.26],[6,.34]]){
        const gradient=ctx.createLinearGradient(0,192,0,17);
        gradient.addColorStop(0,'rgba(255,249,222,0)');
        gradient.addColorStop(.3,'rgba(255,249,225,'+alpha+')');
        gradient.addColorStop(.66,'rgba(255,250,230,'+alpha+')');
        gradient.addColorStop(1,'rgba(255,250,235,0)');
        ctx.strokeStyle=gradient;
        ctx.lineWidth=lineWidth;
        ctx.beginPath();
        ctx.moveTo(76,194);
        ctx.bezierCurveTo(19,142,131,116,90,79);
        ctx.bezierCurveTo(69,57,55,38,90,15);
        ctx.stroke();
      }
    });
    const steam=Array.from({length:3},()=>effect(.185,.43,steamTexture,T.NormalBlending,meal));
    const dropTexture=ink(64,96,ctx=>{
      ctx.beginPath();
      ctx.moveTo(32,5);
      ctx.bezierCurveTo(40,29,60,53,58,70);
      ctx.bezierCurveTo(56,96,9,99,7,70);
      ctx.bezierCurveTo(5,53,23,29,32,5);
      const g=ctx.createLinearGradient(11,15,53,80);
      g.addColorStop(0,'#fffdf0');
      g.addColorStop(.46,'#e5fdff');
      g.addColorStop(1,'#59a0a9');
      ctx.fillStyle=g;ctx.fill();
      ctx.strokeStyle='#fafff4';ctx.lineWidth=2.4;ctx.stroke();
      ctx.fillStyle='#ffffff';
      ctx.beginPath();ctx.ellipse(20,64,4,10,.32,0,tau);ctx.fill();
    });
    const loamTexture=ink(112,112,ctx=>{
      ctx.strokeStyle='rgba(234,174,110,.7)';
      ctx.lineWidth=5;
      ctx.beginPath();ctx.arc(56,56,45,0,tau);ctx.stroke();
      ctx.strokeStyle='rgba(114,54,24,.6)';
      ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(56,56,39,0,tau);ctx.stroke();
    });
    const drops=Array.from({length:3},()=>effect(.050,.076,dropTexture));
    const dirt=Array.from({length:3},()=>{
      const mesh=effect(.201,.201,loamTexture);
      mesh.rotation.x=-Math.PI/2;
      return mesh;
    });
    const grainTexture=ink(112,56,ctx=>{
      const g=ctx.createLinearGradient(20,8,88,54);
      g.addColorStop(0,'#fffdf0');
      g.addColorStop(.63,'#fff4cf');
      g.addColorStop(1,'#ca9256');
      ctx.fillStyle=g;
      ctx.beginPath();
      ctx.moveTo(6,34);
      ctx.bezierCurveTo(24,10,60,6,98,15);
      ctx.bezierCurveTo(116,31,98,45,66,47);
      ctx.bezierCurveTo(38,50,11,48,6,34);
      ctx.fill();
      ctx.strokeStyle='#e6bf88';
      ctx.lineWidth=2;
      ctx.stroke();
    });
    const glint=softDisc('255,242,162');
    const grains=Array.from({length:5},()=>({
      grain:effect(.086,.045,grainTexture,T.NormalBlending,meal),
      flash:effect(.17,.17,glint,T.AdditiveBlending,meal)
    }));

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
    function show(mesh,visible,opacity){
      mesh.visible=visible;
      if(visible) mesh.material.opacity=opacity;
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
    const point=new T.Vector3();
    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?2.3:Math.max(0,(now-started)/1000);
      layout();
      const ready=layers[2].p>.64;
      const later=act>=2;
      show(sun,ready,.46+.15*Math.sin(t*2.3));
      sun.scale.setScalar(1+.095*Math.sin(t*2.3));
      farmer.visible=ready;
      farmer.position.set(later?-.55:-.44,.018+(later?.045:0),later?-.38:-.14);
      farmer.scale.setScalar(later?.69:1);

      farmerShadow.position.set(farmer.position.x+.065,.024,farmer.position.z+.035);
      show(farmerShadow,ready,.56);
      point.set(paperX(278),paperY(113),.065);
      farmer.localToWorld(point);
      root.worldToLocal(point);
      drops.forEach((drop,i)=>{
        const p=(t-.26-i*.44)%1.49;
        const fall=p/.99;
        const x=point.x+.010+.013*i;
        show(drop,ready&&act===1&&p>=0&&fall<1,Math.min(1,fall*7));
        if(drop.visible) drop.position.set(x+.034*fall,lerp(point.y,.055,fall*fall),point.z+.055);
        const ring=(p-.99)/.30;
        show(dirt[i],ready&&act===1&&ring>=0&&ring<1,.73*(1-ring));
        if(dirt[i].visible){
          dirt[i].position.set(x+.08,.031,point.z+.055);
          dirt[i].scale.setScalar(.33+.80*ring);
        }
      });
      const reveal=act===2?ease(t,.12,1.54):1;
      meal.visible=ready&&later&&reveal>.03;
      meal.position.set(.42,.018,.14);
      meal.scale.setScalar(.21+.082*reveal);
      bowlShadow.position.set(.40,.020,.15);
      show(bowlShadow,meal.visible,.62*reveal);
      rice.rotation.z=(act===3?.080:.029)*Math.sin(t*2.46);
      steam.forEach((wisp,i)=>{
        const p=((t*.53+i*.31)%1);
        wisp.position.set(-.21+i*.12+.021*Math.sin(p*7+i),.66+p*.23,.009-i*.013);
        wisp.scale.setScalar(.8+.38*p);
        wisp.rotation.z=.14*Math.sin(p*4+i);
        show(wisp,meal.visible,.85*Math.sin(Math.PI*p)*ease(reveal,.63,1));
      });
      grains.forEach(({grain,flash},i)=>{
        const p=(t-.32-i*.78)/1.10;
        const x=-.26+i*.082,y=.57+.012*Math.sin(i);
        show(grain,meal.visible&&act===3&&p>=0&&p<1,1);
        if(grain.visible){
          grain.position.set(x+(.12+.014*i)*(1-p),y+(.34+.026*(i%2))*(1-p*p),.10);
          grain.rotation.z=.37-i*.54+p*4;
        }
        const spark=(p-1)/.31;
        show(flash,meal.visible&&act===3&&spark>=0&&spark<1,.63*(1-spark));
        if(flash.visible) flash.position.set(x,y,.11);
      });
      spots.forEach((s,i)=>{s.visible=ready&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const textures=new Set();
        root.traverse(obj=>{
          obj.geometry?.dispose();
          if(!obj.material) return;
          if(obj.material.map&&obj.material.map!==dotTex) textures.add(obj.material.map);
          obj.material.dispose();
        });
        textures.forEach(tex=>tex.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const light=ctx.createLinearGradient(0,0,0,h);
      light.addColorStop(0,'#9e4b23');
      light.addColorStop(.57,'#ae5f33');
      light.addColorStop(1,'#d19959');
      ctx.fillStyle=light;
      ctx.fillRect(0,0,w,h);
      for(let row=0;row<7;row++){
        const y=h*(.31+row*.078);
        ctx.lineWidth=1.7+row*.38;
        ctx.strokeStyle='rgba(111,53,27,.19)';
        ctx.beginPath();
        ctx.moveTo(0,y+h*.065);
        ctx.bezierCurveTo(w*.23,y-h*.038,w*.62,y+h*.044,w,y-h*.064);
        ctx.stroke();
        ctx.lineWidth=.9+row*.25;
        ctx.strokeStyle='rgba(255,186,111,.18)';
        ctx.beginPath();
        ctx.moveTo(0,y+h*.069);
        ctx.bezierCurveTo(w*.23,y-h*.034,w*.62,y+h*.048,w,y-h*.060);
        ctx.stroke();
      }
      for(let i=0;i<1500;i++){
        ctx.fillStyle=i%2?'rgba(255,219,155,.16)':'rgba(78,36,14,.13)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,11),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('minnong',{
    id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build:create,makeGround
  });
})();

