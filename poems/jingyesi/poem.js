/* 纸上山河 · 一年级下 · 静夜思 */
(function(){
  const ASSETS={
  "base": "./poems/jingyesi/assets/base.webp",
  "window_mid": "./poems/jingyesi/assets/window_mid.webp",
  "bed_front": "./poems/jingyesi/assets/bed_front.webp",
  "poet_complete": "./poems/jingyesi/assets/poet_complete.webp",
  "moon": "./poems/jingyesi/assets/moon.webp",
  "hometown_cloud": "./poems/jingyesi/assets/hometown_cloud.webp"
};
  const VOICES={
  "静夜思。李白。": "./poems/jingyesi/voice/title.mp3",
  "床前明月光": "./poems/jingyesi/voice/line1.mp3",
  "疑是地上霜": "./poems/jingyesi/voice/line2.mp3",
  "举头望明月": "./poems/jingyesi/voice/line3.mp3",
  "低头思故乡": "./poems/jingyesi/voice/line4.mp3",
  "床前明月光。月亮照进窗户，床前亮亮的。": "./poems/jingyesi/voice/act1.mp3",
  "疑是地上霜。白花花的月光，好像地上结了霜。": "./poems/jingyesi/voice/act2.mp3",
  "举头望明月。李白抬起头，看着窗外的大月亮。": "./poems/jingyesi/voice/act3.mp3",
  "低头思故乡。他低下头，想起远方亮着灯的家。": "./poems/jingyesi/voice/act4.mp3",
  "窗外的大月亮亮起来，光从窗户照进来，铺在床前的地上。": "./poems/jingyesi/voice/tour1.mp3",
  "李白往地上一看。月光照得地面白花花的，好像铺了一层薄霜。": "./poems/jingyesi/voice/tour2.mp3",
  "跟着李白的眼睛往上看。他抬起头，看着窗外圆圆的明月。": "./poems/jingyesi/voice/tour3.mp3",
  "李白低下头，想起远方的家。你看，他想起的那扇窗里，好像还亮着暖暖的灯。": "./poems/jingyesi/voice/tour4.mp3"
};
  const META={...{"id":"jingyesi","title":"静夜思","author":"李白","seal":"白","grade":"一年级下","gradeNum":1},lines:["床前明月光","疑是地上霜","举头望明月","低头思故乡"],
    pose:{pitch:.15,yaw:0,target:[0,.78,-.21],dist:[5.58,4.70]},
    light:{key:0xd1e4ff,keyI:1.02,keyPos:[1.24,3.6,2.4],hemiSky:0xc3d6f3,hemiGnd:0x433b43,
      hemiI:1.0,fill:0xe2c8ad,fillI:.44,rim:0xaecdf8,rimI:.38},hasTour:true};
  const STOPS=[["light","月光照到床前","窗外的大月亮亮起来，光从窗户照进来，铺在床前的地上。"],["frost","白花花的，像霜","李白往地上一看。月光照得地面白花花的，好像铺了一层薄霜。"],["moon","抬头看月亮","跟着李白的眼睛往上看。他抬起头，看着窗外圆圆的明月。"],["home","低下头想家了","李白低下头，想起远方的家。你看，他想起的那扇窗里，好像还亮着暖暖的灯。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"床前明月光。月亮照进窗户，床前亮亮的。",
      pose:{pitch:0.16,yaw:0,target:[0,0.78,-0.22],dist:[5.56,4.68],noFit:true}},
    {name:META.lines[1],line:1,dur:6.4,say:"疑是地上霜。白花花的月光，好像地上结了霜。",
      pose:{pitch:0.23,yaw:0,target:[-0.13,0.57,-0.03],dist:[4.8,3.93],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"举头望明月。李白抬起头，看着窗外的大月亮。",
      pose:{pitch:0.104,yaw:0,target:[0.06,0.94,-0.23],dist:[4.48,3.57],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"低头思故乡。他低下头，想起远方亮着灯的家。",
      pose:{pitch:0.12,yaw:0,target:[0.01,0.82,-0.16],dist:[4.08,3.32],noFit:true}},
  ];

  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-(act===1?.37:.50),...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const RIG={bounds:[260,5,480,509],foot:[374,498],neck:[372,110],unit:.00204};
  const WINDOW_MOON=[597,139], LIGHT_WINDOW=[596,145];

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:jingyesi';
    book.add(root);
    const W=2.88,H=W*2/3,refZ=-.54;
    const X=x=>W*(x/768-.5),Y=y=>H*(1-y/512);
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.31,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'window_mid',z:-.53,delay:.07},
      {key:'bed_front',z:-.34,delay:.125}
    ].map(def=>{
      const geo=new T.PlaneGeometry(W,H);
      geo.translate(0,H/2,0);
      const mesh=paper(def.key,W,H,1440,geo);
      mesh.name='jingyesi:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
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
    function ink(w,h,draw){
      const c=newCanvas(w,h);
      draw(c.getContext('2d'));
      return canvasTex(c);
    }
    function disc(rgb){
      return ink(112,112,ctx=>{
        const g=ctx.createRadialGradient(56,56,0,56,56,55);
        g.addColorStop(0,'rgba('+rgb+',.81)');
        g.addColorStop(.46,'rgba('+rgb+',.38)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;
        ctx.fillRect(0,0,112,112);
      });
    }
    function veil(map,blending){
      return new T.MeshBasicMaterial({map,blending,side:T.DoubleSide,transparent:true,
        depthWrite:false,opacity:0,toneMapped:false});
    }
    function effect(w,h,map,parent=root,blending=T.NormalBlending){
      const m=new T.Mesh(new T.PlaneGeometry(w,h),veil(map,blending));
      parent.add(m);
      m.visible=false;
      return m;
    }
    function alpha(mesh,value,ready){
      mesh.visible=ready&&value>.012;
      mesh.material.opacity=value;
    }
    const sky=layers[0].mesh;
    const moon=paper('moon',.428,.428,515);
    moon.name='jingyesi:moon';
    moon.position.set(X(WINDOW_MOON[0]),Y(WINDOW_MOON[1]),.014);
    sky.add(moon);
    const halo=effect(.68,.68,disc('246,237,198'),sky,T.AdditiveBlending);
    halo.position.copy(moon.position);
    halo.position.z=.010;
    // The halo texture is transparent. Keep it behind the moon and window.
    const home=paper('hometown_cloud',.58,.45,640);
    home.name='jingyesi:home';
    home.material.transparent=true;
    home.material.depthWrite=false;
    home.material.alphaTest=.04;
    home.renderOrder=5;
    home.position.set(.27,1.06,-.22);
    root.add(home);
    const homeLight=effect(.88,.67,disc('255,180,92'),root,T.AdditiveBlending);
    homeLight.position.set(.27,1.04,-.24);
    homeLight.renderOrder=4;

    const poet=new T.Group();
    poet.name='jingyesi:poet';
    root.add(poet);
    const {bounds:[l,t,r,b],foot:[fx,fy],neck:[nx,ny],unit}=RIG;
    const w=(r-l)*unit,h=(b-t)*unit;
    const posX=x=>(x-fx)*unit,posY=y=>(fy-y)*unit;
    const midX=posX((l+r)/2),midY=posY((t+b)/2);
    const figure=paper('poet_complete',w,h,r-l);
    figure.geometry.dispose();
    figure.geometry=new T.PlaneGeometry(w,h,16,54);
    figure.position.set(midX,midY,.012);
    poet.add(figure);
    const vertices=figure.geometry.attributes.position;
    const flat=vertices.array.slice();
    const pivotX=posX(nx)-midX,pivotY=posY(ny)-midY;
    function turnHead(angle){
      for(let i=0;i<vertices.count;i++){
        const x=flat[3*i]-pivotX,y=flat[3*i+1]-pivotY;
        if(y<-.085) continue;
        const a=angle*ease(y,-.085,.017),c=Math.cos(a),s=Math.sin(a);
        vertices.setXY(i,pivotX+x*c-y*s,pivotY+x*s+y*c);
      }
      vertices.needsUpdate=true;
    }
    const shadow=effect(.45,.25,disc('14,18,28'));
    shadow.rotation.x=-Math.PI/2;

    const spotTexture=ink(220,172,ctx=>{
      const g=ctx.createRadialGradient(104,88,11,105,87,103);
      g.addColorStop(0,'rgba(230,245,254,.90)');
      g.addColorStop(.43,'rgba(203,229,247,.64)');
      g.addColorStop(.72,'rgba(181,213,240,.28)');
      g.addColorStop(1,'rgba(169,204,232,0)');
      ctx.scale(1,.79);
      ctx.fillStyle=g;
      ctx.fillRect(0,0,220,215);
    });
    const pool=effect(1.53,1.07,spotTexture,root,T.AdditiveBlending);
    pool.name='jingyesi:light-pool';
    pool.rotation.x=-Math.PI/2;
    pool.rotation.z=-.22;
    pool.position.set(.04,.016,.47);
    const frostMap=ink(320,230,ctx=>{
      // Irregular grains soften the same patch of light, like a thin dusting.
      for(let i=0;i<1720;i++){
        const u=(i*199%1741)/1741,v=(i*327%1747)/1747;
        const rr=Math.hypot((u-.51)*2.15,(v-.50)*2.23);
        if(rr>1) continue;
        const a=Math.pow(1-rr,1.1)*(.08+(i%7)*.038);
        const x=u*320,y=v*230;
        ctx.fillStyle='rgba(240,249,255,'+a+')';
        ctx.fillRect(x,y,1+(i%5)*.72,1+(i%3)*.59);
      }
    });
    const frost=effect(1.39,.88,frostMap,root,T.AdditiveBlending);
    frost.name='jingyesi:frost';
    frost.rotation.x=-Math.PI/2;
    frost.rotation.z=-.23;
    frost.position.set(.03,.020,.48);
    const crystals=Array.from({length:14},(_,i)=>{
      const s=.033+(i%4)*.008;
      const glint=effect(s,s,disc('229,248,255'),root,T.AdditiveBlending);
      glint.rotation.x=-Math.PI/2;
      glint.position.set(-.42+(i*31%97)/100,.024,.19+(i*47%58)/100);
      return glint;
    });

    const beamMap=ink(120,192,ctx=>{
      const cross=ctx.createLinearGradient(0,0,120,0);
      cross.addColorStop(0,'rgba(195,224,254,0)');
      cross.addColorStop(.24,'rgba(191,220,249,.13)');
      cross.addColorStop(.50,'rgba(216,235,255,.35)');
      cross.addColorStop(.77,'rgba(196,223,251,.19)');
      cross.addColorStop(1,'rgba(194,220,250,0)');
      ctx.fillStyle=cross;
      ctx.fillRect(0,0,120,192);
      ctx.globalCompositeOperation='destination-in';
      const reach=ctx.createLinearGradient(0,0,0,192);
      reach.addColorStop(0,'rgba(255,255,255,0)');
      reach.addColorStop(.21,'#fff');
      reach.addColorStop(.77,'rgba(255,255,255,.80)');
      reach.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=reach;
      ctx.fillRect(0,0,120,192);
    });
    const beamGeometry=new T.BufferGeometry();
    beamGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(12),3));
    beamGeometry.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,0,0,1,0],2));
    beamGeometry.setIndex([0,1,2,1,3,2]);
    const beam=new T.Mesh(beamGeometry,veil(beamMap,T.AdditiveBlending));
    beam.name='jingyesi:beam';
    beam.frustumCulled=false;
    beam.renderOrder=3;
    root.add(beam);
    const sillPoint=new T.Vector3();
    function aimBeam(progress){
      sillPoint.set(X(LIGHT_WINDOW[0]),Y(LIGHT_WINDOW[1]),.06);
      layers[1].mesh.localToWorld(sillPoint);
      root.worldToLocal(sillPoint);
      const x=lerp(sillPoint.x,pool.position.x,progress),y=lerp(sillPoint.y,.038,progress);
      const z=lerp(sillPoint.z,pool.position.z,progress);
      const width=lerp(.13,.61,progress);
      const p=beamGeometry.attributes.position;
      p.setXYZ(0,sillPoint.x-.12,sillPoint.y,sillPoint.z);
      p.setXYZ(1,sillPoint.x+.11,sillPoint.y+.023,sillPoint.z);
      p.setXYZ(2,x-width,y,z);
      p.setXYZ(3,x+width,y+.009,z);
      p.needsUpdate=true;
    }

    const focus=[[-.10,.088,.61],[.29,.083,.68],[.88,1.34,-.29],[.42,1.12,-.12]];
    const spotsMap={},spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...focus[act]);
      sp.scale.setScalar(.052);
      sp.userData={key,sz:.052};
      spotsMap[key]={name:title,desc,tag:'找一找',act,cam:TOUR[act].cam,sprite:sp};
      root.add(sp);
      return sp;
    });

    function ease(t,a,b){
      const p=clamp((t-a)/(b-a),0,1);
      return p*p*(3-2*p);
    }
    const rad=Math.PI/180;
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
    function update(now){
      const act=Math.max(0,activeAct),t=STILL?3.2:Math.max(0,(now-started)/1000);
      layout();
      const ready=layers[2].p>.61;
      const moonshine=act===0?ease(t,.22,3.17):1;
      const thought=act===3?ease(t,1.64,4.48):0;
      const gaze=act===0?lerp(0,-4,ease(t,2.6,4.91)):act===1?lerp(-4,-12,ease(t,.48,2.41)):
        act===2?lerp(-12,22,ease(t,.47,2.64)):lerp(22,-20,ease(t,.34,2.60));
      poet.visible=ready;
      poet.position.set(-.57,.008,.14);
      poet.rotation.z=act===3?-.034*ease(t,.60,2.66):0;
      poet.scale.setScalar(.91);
      turnHead(gaze*.79*rad);
      shadow.position.set(poet.position.x+.015,.014,poet.position.z+.022);
      alpha(shadow,.59,ready);
      moon.visible=ready;
      moon.material.color.setScalar(1-.24*thought);
      alpha(halo,(act===2?.72:.40)*moonshine*(1-.37*thought),ready);
      halo.scale.setScalar(.91+.075*Math.sin(t*1.1)+(act===2?.19:0));
      alpha(home,thought*.98,ready);
      home.position.y=1.06+.056*thought+.018*Math.sin(t*1.34)*thought;
      home.rotation.z=.024*Math.sin(t*1.26)*thought;
      alpha(homeLight,thought*(.38+.075*Math.sin(t*1.16)),ready);
      alpha(pool,lerp(.08,.83,moonshine)*(act===1?1.09:1-.34*thought),ready);
      pool.scale.setScalar(.56+.44*moonshine);
      alpha(beam,moonshine*(act===0?1.16:act===1?.82:.48),ready);
      aimBeam(.22+.78*moonshine);
      const icing=act===1?ease(t,.81,3.46):0;
      alpha(frost,icing*.98,ready);
      crystals.forEach((c,i)=>{
        const twinkle=Math.pow(Math.max(0,Math.sin(t*2.72+i*2.38)),4);
        alpha(c,icing*.49*twinkle,ready);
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
        geos.forEach(g=>g.dispose());
        mats.forEach(m=>m.dispose());
        tex.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h*.60);
      g.addColorStop(0,'#565055');
      g.addColorStop(.46,'#555864');
      g.addColorStop(1,'#465566');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let row=0;row<7;row++){
        const y=h*(.05+row*.14);
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y+h*.012);
        ctx.lineWidth=2;ctx.strokeStyle='rgba(24,32,47,.27)';ctx.stroke();
        for(let col=-1;col<8;col++){
          const x=w*(col*.16+(row%2)*.076);
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+h*.146);ctx.stroke();
        }
      }
      for(let i=0;i<2050;i++){
        ctx.fillStyle=i%2?'rgba(206,215,224,.091)':'rgba(22,27,35,.096)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,13),1);
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('jingyesi',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

