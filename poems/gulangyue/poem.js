/* 纸上山河 · 一年级上 · 古朗月行 */
(function(){
  const ASSETS={
  "base": "./poems/gulangyue/assets/base.webp",
  "cloud_mid": "./poems/gulangyue/assets/cloud_mid.webp",
  "courtyard_front": "./poems/gulangyue/assets/courtyard_front.webp",
  "moon": "./poems/gulangyue/assets/moon.webp",
  "jade_plate": "./poems/gulangyue/assets/jade_plate.webp",
  "mirror": "./poems/gulangyue/assets/mirror.webp",
  "child_lowered": "./poems/gulangyue/assets/child_lowered.webp",
  "child_pointing": "./poems/gulangyue/assets/child_pointing.webp"
};
  const VOICES={
  "古朗月行。李白。": "./poems/gulangyue/voice/title.mp3",
  "小时不识月": "./poems/gulangyue/voice/line1.mp3",
  "呼作白玉盘": "./poems/gulangyue/voice/line2.mp3",
  "又疑瑶台镜": "./poems/gulangyue/voice/line3.mp3",
  "飞在青云端": "./poems/gulangyue/voice/line4.mp3",
  "小时不识月。小孩指着天上，咦，那是什么呀？": "./poems/gulangyue/voice/act1.mp3",
  "呼作白玉盘。圆圆白白的，像只白玉盘！": "./poems/gulangyue/voice/act2.mp3",
  "又疑瑶台镜。一闪一闪的，又像一面圆镜子。": "./poems/gulangyue/voice/act3.mp3",
  "飞在青云端。圆镜子飞呀飞，飞到云朵上头。": "./poems/gulangyue/voice/act4.mp3",
  "小孩抬起手，指着天上那个圆圆亮亮的东西。他还没认出那是月亮。": "./poems/gulangyue/voice/tour1.mp3",
  "看，外面一圈是盘沿，中间浅浅的。月亮白白圆圆，真像个玉盘。": "./poems/gulangyue/voice/tour2.mp3",
  "镜子边上有一圈花纹，光从镜面上滑过去。小孩觉得月亮也像这个圆镜子。": "./poems/gulangyue/voice/tour3.mp3",
  "跟着那个亮亮的圆往上看。它慢慢飞过青云，挂在了云朵上头。": "./poems/gulangyue/voice/tour4.mp3"
};
  const META={...{"id":"gulangyue","title":"古朗月行","author":"李白","seal":"白","grade":"一年级上","gradeNum":1},
    lines:["小时不识月","呼作白玉盘","又疑瑶台镜","飞在青云端"],pose:{pitch:.14,yaw:0,target:[0,.84,-.25],dist:[5.49,4.68]},
    light:{key:0xf3e6d2,keyI:1.23,keyPos:[.35,3.6,1.4],hemiSky:0xa5c5e9,hemiGnd:0x273b57,
      hemiI:1.03,fill:0x91bfe8,fillI:.40,rim:0xadd4fa,rimI:.50},hasTour:true};
  const STOPS=[["moon","那是什么呀？","小孩抬起手，指着天上那个圆圆亮亮的东西。他还没认出那是月亮。"],["plate","像只白玉盘","看，外面一圈是盘沿，中间浅浅的。月亮白白圆圆，真像个玉盘。"],["mirror","又像一面圆镜子","镜子边上有一圈花纹，光从镜面上滑过去。小孩觉得月亮也像这个圆镜子。"],["cloud","飞到云朵上头","跟着那个亮亮的圆往上看。它慢慢飞过青云，挂在了云朵上头。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"小时不识月。小孩指着天上，咦，那是什么呀？",
      pose:{pitch:0.15,yaw:0,target:[0.01,0.84,-0.25],dist:[5.44,4.62],noFit:true}},
    {name:META.lines[1],line:1,dur:6.4,say:"呼作白玉盘。圆圆白白的，像只白玉盘！",
      pose:{pitch:0.095,yaw:0,target:[0.09,0.87,-0.24],dist:[4.88,3.97],noFit:true}},
    {name:META.lines[2],line:2,dur:6.35,say:"又疑瑶台镜。一闪一闪的，又像一面圆镜子。",
      pose:{pitch:0.05,yaw:0,target:[0.17,0.96,-0.24],dist:[4.42,3.59],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"飞在青云端。圆镜子飞呀飞，飞到云朵上头。",
      pose:{pitch:-0.035,yaw:0,target:[0.16,1.245,-0.24],dist:[4.02,3.26],noFit:true}},
  ];

  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-.51,...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  // Source coordinates at half resolution, shared by both cutouts.

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:gulangyue';
    book.add(root);
    const width=2.79,height=width*2/3,referenceZ=-.54;
    const tau=Math.PI*2;
    function paper(key,w,h,res,geometry=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geometry,new T.MeshBasicMaterial({
        map:texFromImage(ASSETS[key],w,h,false,res),side:T.DoubleSide,alphaTest:.36,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.01},
      {key:'cloud_mid',z:-.55,delay:.065},
      {key:'courtyard_front',z:-.35,delay:.115}
    ].map(def=>{
      const mesh=paper(def.key,width,height,1440);
      mesh.name='gulangyue:'+def.key;
      mesh.geometry.translate(0,height/2,0);
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    // The last upward view needs more sky above the full-bleed panel.
    // Reflect the top strip from the same image so it joins at the top edge.
    const skyHeight=.43;
    const skyGeo=new T.PlaneGeometry(width,skyHeight);
    const skyUV=skyGeo.attributes.uv;
    for(let i=0;i<skyUV.count;i++){
      skyUV.setY(i,1-skyUV.getY(i)*skyHeight/height);
    }
    const skyExtension=new T.Mesh(skyGeo,layers[0].mat);
    skyExtension.position.y=height+skyHeight/2-.0001;
    skyExtension.visible=false;
    layers[0].mesh.add(skyExtension);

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
    function ink(w,h,draw){
      const c=newCanvas(w,h);
      draw(c.getContext('2d'));
      return canvasTex(c);
    }
    function disc(rgb){
      return ink(128,128,ctx=>{
        const g=ctx.createRadialGradient(64,64,0,64,64,63);
        g.addColorStop(0,'rgba('+rgb+',.78)');
        g.addColorStop(.42,'rgba('+rgb+',.36)');
        g.addColorStop(1,'rgba('+rgb+',0)');
        ctx.fillStyle=g;
        ctx.fillRect(0,0,128,128);
      });
    }
    function effect(w,h,map,parent=root,blending=T.NormalBlending){
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:0,toneMapped:false,blending}));
      mesh.visible=false;
      parent.add(mesh);
      return mesh;
    }

    const child=new T.Group();
    child.name='gulangyue:child';
    root.add(child);
    const extent=1.10;
    const poses=['child_lowered','child_pointing'].map(key=>{
      const mesh=paper(key,extent,extent,896);
      mesh.position.set(0,.40*extent,.015);
      child.add(mesh);
      return mesh;
    });
    const poseChild=E.wholePaperPose(...poses);
    const shadow=effect(.43,.23,disc('4,13,27'));
    shadow.rotation.x=-Math.PI/2;

    const round=new T.Group();
    round.name='gulangyue:round';
    root.add(round);
    const glow=effect(1.15,1.15,disc('255,226,159'),round,T.AdditiveBlending);
    glow.position.z=-.018;
    glow.renderOrder=2;
    const props=['moon','jade_plate','mirror'].map((key,i)=>{
      const mesh=paper(key,.64,.64,560);
      mesh.name='gulangyue:'+key;
      mesh.material.transparent=true;
      mesh.material.opacity=0;
      mesh.material.depthWrite=false;
      mesh.material.alphaTest=.045;
      mesh.renderOrder=3+i;
      mesh.position.z=.005*i;
      round.add(mesh);
      return mesh;
    });

    const sweepCanvas=newCanvas(160,160),sweepCtx=sweepCanvas.getContext('2d');
    const swept=canvasTex(sweepCanvas);
    const beam=effect(.62,.62,swept,round,T.AdditiveBlending);
    beam.position.z=.022;
    beam.renderOrder=6;
    function paintSweep(x){
      sweepCtx.clearRect(0,0,160,160);
      sweepCtx.save();
      sweepCtx.beginPath();
      sweepCtx.arc(80,80,55,0,tau);
      sweepCtx.clip();
      const g=sweepCtx.createLinearGradient(x-41,20,x+13,64);
      g.addColorStop(0,'rgba(218,242,255,0)');
      g.addColorStop(.43,'rgba(222,250,255,.42)');
      g.addColorStop(.60,'rgba(255,253,228,.90)');
      g.addColorStop(.75,'rgba(241,252,255,.31)');
      g.addColorStop(1,'rgba(218,242,255,0)');
      sweepCtx.fillStyle=g;
      sweepCtx.fillRect(0,0,160,160);
      sweepCtx.restore();
      swept.needsUpdate=true;
    }

    const cloudSource=layers[1].mesh;
    function cloudAt({x,y,z,scale,flip,crop,shade}){
      const [left,top,right,bottom]=crop;
      const geom=new T.PlaneGeometry(width*(right-left)/768,height*(bottom-top)/512);
      const uv=geom.attributes.uv;
      for(let i=0;i<uv.count;i++){
        uv.setXY(i,(left+(right-left)*uv.getX(i))/768,
          1-(bottom-(bottom-top)*uv.getY(i))/512);
      }
      const mat=cloudSource.material.clone();
      mat.color.setScalar(shade);
      const piece=new T.Mesh(geom,mat);
      piece.name='gulangyue:drifting-cloud';
      piece.scale.set(flip?-scale:scale,scale,1);
      root.add(piece);
      return {piece,x,y,z};
    }
    const longCloud=[389,294,615,364],smallCloud=[246,348,369,390];
    const clouds=[
      cloudAt({x:.30,y:1.08,z:-.39,scale:1.12,flip:false,crop:longCloud,shade:.82}),
      cloudAt({x:.81,y:.98,z:.02,scale:1.02,flip:true,crop:longCloud,shade:.98}),
      cloudAt({x:-.24,y:.86,z:.05,scale:1.06,flip:false,crop:smallCloud,shade:.91})
    ];
    const sparkTexture=ink(64,64,ctx=>{
      ctx.translate(32,32);
      ctx.fillStyle='#fff3c3';
      ctx.beginPath();
      ctx.moveTo(0,-29);ctx.quadraticCurveTo(4,-4,22,0);
      ctx.quadraticCurveTo(4,3,0,29);ctx.quadraticCurveTo(-4,4,-22,0);
      ctx.quadraticCurveTo(-3,-3,0,-29);ctx.fill();
    });
    const stars=Array.from({length:9},(_,i)=>{
      const star=effect(.047,.047,sparkTexture);
      star.position.set(-1.05+(i*43%205)/100,1.01+(i*27%78)/100,-.27);
      star.scale.setScalar(i%3===0?1.06:.63);
      return star;
    });
    const rimStars=Array.from({length:3},()=>effect(.079,.079,sparkTexture,round,T.AdditiveBlending));

    const focus=[[.35,1.20,-.23],[.78,1.19,-.26],[.77,1.30,-.26],[.77,1.17,-.15]];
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
    function opacity(mesh,value,ready){
      mesh.visible=ready&&value>.015;
      mesh.material.opacity=value;
    }
    function hop(t,from,len){
      const p=clamp((t-from)/len,0,1);
      return Math.sin(Math.PI*p);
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
    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?3.4:Math.max(0,(now-started)/1000);
      layout();
      skyExtension.visible=act===3;
      const ready=layers[2].p>.61;
      const jump=act===1?.117*hop(t,2.43,.71)+.083*hop(t,3.28,.62):0;
      const raised=act===0?ease(t,.62,1.27)*(1-ease(t,3.85,4.76)):0;
      child.visible=ready;
      child.position.set(act===3?-.52:-.62,.012+jump,.12);
      child.scale.setScalar(act===3?.86:1);
      child.rotation.z=.025*ease(t,.65,1.85)+.013*Math.sin(t*2.5);
      poseChild(raised);
      shadow.position.set(child.position.x+.012,.016,child.position.z);
      shadow.scale.setScalar(1+.65*jump);
      opacity(shadow,.66-jump*1.2,ready);

      const rise=act===3?ease(t,.54,4.95):0;
      const toPlate=act===1?ease(t,.78,2.89):act>1?1:0;
      const toMirror=act===2?ease(t,.78,2.93):act>2?1:0;
      round.visible=ready;
      round.position.set(.47+.11*rise,1.29+.37*rise+.015*Math.sin(t*2.1),-.23);
      round.scale.setScalar(lerp(1,.94,rise));
      const morph=toPlate*(1-toPlate)+toMirror*(1-toMirror);
      opacity(glow,.65+.9*morph+.061*Math.sin(t*2.26),ready);
      glow.scale.setScalar(1+.22*morph);
      opacity(props[0],1-toPlate,ready);
      opacity(props[1],toPlate*(1-toMirror),ready);
      opacity(props[2],toMirror,ready);
      props[1].rotation.set(.14*Math.sin(t*1.83)*toPlate,.34*Math.sin(t*1.52)*toPlate,.035*Math.sin(t*1.48));
      props[2].rotation.set(.035*Math.sin(t*2),.07*Math.sin(t*1.8),.03*Math.sin(t*1.5));
      const shine=act===2?clamp((t-2.58)/1.28,0,1):act===3?(t*.25+.37)%1:0;
      opacity(beam,Math.sin(Math.PI*shine)*toMirror*(act===3?.46:.9),ready);
      if(beam.visible) paintSweep(lerp(-96,206,shine));

      cloudSource.position.x=.025*Math.sin(t*.78);
      for(let i=0;i<clouds.length;i++){
        const {piece,x,y,z}=clouds[i];
        piece.visible=ready&&act===3;
        piece.position.set(x+(i%2===0?1:-1)*(.18-.36*rise),y+(.25-i*.048)*rise+.023*Math.sin(t*.86+i),z);
      }
      stars.forEach((spark,i)=>{
        opacity(spark,Math.max(0,Math.sin(t*(1.2+i*.12)+i*2.41))*(act===3?.75:.31),ready);
      });
      rimStars.forEach((spark,i)=>{
        const phase=1.03+i*2.21;
        const angle=.74+i*2.17;
        spark.position.set(.325*Math.cos(angle),.325*Math.sin(angle),.035);
        opacity(spark,Math.max(0,Math.sin(phase+t*2.9))*toMirror,ready&&act>=2);
      });
      spots.forEach((s,i)=>{s.visible=ready&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const textures=new Set(),geometries=new Set(),materials=new Set();
        root.traverse(obj=>{
          if(obj.geometry) geometries.add(obj.geometry);
          if(!obj.material) return;
          if(obj.material.map&&obj.material.map!==dotTex) textures.add(obj.material.map);
          materials.add(obj.material);
        });
        geometries.forEach(g=>g.dispose());
        materials.forEach(m=>m.dispose());
        textures.forEach(t=>t.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const light=ctx.createLinearGradient(0,0,0,h);
      light.addColorStop(0,'#244558');
      light.addColorStop(.53,'#355265');
      light.addColorStop(1,'#536472');
      ctx.fillStyle=light;
      ctx.fillRect(0,0,w,h);
      for(let i=0;i<1350;i++){
        ctx.fillStyle=i%2?'rgba(194,211,218,.11)':'rgba(18,34,55,.12)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,14),1);
      }
      for(let row=0;row<8;row++){
        const y=h*(.08+.13*row);
        ctx.strokeStyle='rgba(20,36,52,.27)';
        ctx.lineWidth=2.5;
        ctx.beginPath();
        ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
        for(let col=-1;col<8;col++){
          const x=w*(col*.147+(row%2)*.072);
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+h*.13);ctx.stroke();
        }
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('gulangyue',{
    id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround
  });
})();

