/* 纸上山河 · 二年级下 · 舟夜书所见 */
(function(){
  const ASSETS={
  "base": "./poems/zhouye/assets/base.webp",
  "banks": "./poems/zhouye/assets/banks.webp",
  "boat": "./poems/zhouye/assets/boat.webp",
  "lantern": "./poems/zhouye/assets/lantern.webp"
};
  const VOICES={
  "舟夜书所见。查慎行。": "./poems/zhouye/voice/title.mp3",
  "月黑见渔灯": "./poems/zhouye/voice/line1.mp3",
  "孤光一点萤": "./poems/zhouye/voice/line2.mp3",
  "微微风簇浪": "./poems/zhouye/voice/line3.mp3",
  "散作满河星": "./poems/zhouye/voice/line4.mp3",
  "月黑见渔灯。天黑了，远处的小渔船亮起一盏灯。": "./poems/zhouye/voice/act1.mp3",
  "孤光一点萤。就这一点小小的光，像萤火虫一样轻轻晃。": "./poems/zhouye/voice/act2.mp3",
  "微微风簇浪。一阵小风吹来，水面一层一层起了细浪。": "./poems/zhouye/voice/act3.mp3",
  "散作满河星。水波把那一点灯影摇碎了，满河都是亮亮的小星星！": "./poems/zhouye/voice/act4.mp3",
  "天上没有月亮。看远处，船头有一盏暖黄的小灯刚刚亮起来。": "./poems/zhouye/voice/tour1.mp3",
  "船头的小灯轻轻晃，只有小小的一点黄光，就像一只萤火虫。": "./poems/zhouye/voice/tour2.mp3",
  "小风吹过河面。看，船边的细浪一层接着一层，慢慢往外推开。": "./poems/zhouye/voice/tour3.mp3",
  "盯住水里的那一点灯影。浪碰到它，光就分开了，一跳一跳，整个河面都亮晶晶。": "./poems/zhouye/voice/tour4.mp3"
};
  const INFO={
  "id": "zhouye",
  "grade": "二年级下",
  "gradeNum": 2,
  "title": "舟夜书所见",
  "author": "查慎行",
  "seal": "查",
  "lines": [
    "月黑见渔灯",
    "孤光一点萤",
    "微微风簇浪",
    "散作满河星"
  ]
};
  const SAYS=[
  "月黑见渔灯。天黑了，远处的小渔船亮起一盏灯。",
  "孤光一点萤。就这一点小小的光，像萤火虫一样轻轻晃。",
  "微微风簇浪。一阵小风吹来，水面一层一层起了细浪。",
  "散作满河星。水波把那一点灯影摇碎了，满河都是亮亮的小星星！"
];
  const STOPS=[
  [
    "lantern",
    "夜里亮起一盏渔灯",
    "天上没有月亮。看远处，船头有一盏暖黄的小灯刚刚亮起来。"
  ],
  [
    "glow",
    "一点光像萤火虫",
    "船头的小灯轻轻晃，只有小小的一点黄光，就像一只萤火虫。"
  ],
  [
    "ripples",
    "晚风推开小水浪",
    "小风吹过河面。看，船边的细浪一层接着一层，慢慢往外推开。"
  ],
  [
    "stars",
    "灯影摇成满河小星星",
    "盯住水里的那一点灯影。浪碰到它，光就分开了，一跳一跳，整个河面都亮晶晶。"
  ]
];
  const MID='banks',GROUND=['#192842','#263b5b','#3d5374'];
  const POINTS=[[.13,.96,.10],[.29,.94,.13],[.58,.62,.20],[.53,.43,.27]];
  const VIEWS=[
    {pitch:.146,yaw:0,target:[.01,.82,-.12],dist:[5.65,4.78],noFit:true},
    {pitch:.111,yaw:0,target:[.30,.75,-.09],dist:[5.15,4.30],noFit:true},
    {pitch:.133,yaw:0,target:[.45,.68,-.08],dist:[4.81,3.92],noFit:true},
    {pitch:.149,yaw:0,target:[.53,.60,-.07],dist:[4.50,3.67],noFit:true}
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
    const animate=makeActors({T,root,stage,layers,paper,painted,ease,lerp});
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
    function lightMap(w,h,stops){
      return painted(w,h,ctx=>{
        ctx.scale(w/h,1);
        const r=h/2,g=ctx.createRadialGradient(r,r,1,r,r,r);
        for(const [k,c] of stops)g.addColorStop(k,c);
        ctx.fillStyle=g;ctx.fillRect(0,0,h,h);
      });
    }
    function light(map,w,h,name){
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map,transparent:true,depthWrite:false,opacity:0,side:T.DoubleSide,toneMapped:false}));
      mesh.name=name;
      return mesh;
    }
    const aura=lightMap(224,192,[[0,'rgba(255,218,112,.93)'],[.17,'rgba(255,190,70,.57)'],
      [.39,'rgba(251,164,49,.22)'],[.70,'rgba(232,120,45,.065)'],[1,'rgba(236,130,38,0)']]);
    const reflectedMap=lightMap(160,224,[[0,'rgba(255,248,192,.99)'],[.21,'rgba(255,215,118,.92)'],
      [.45,'rgba(242,157,59,.52)'],[1,'rgba(213,110,34,0)']]);
    const boat=new T.Group();boat.name='fishing-boat';stage.add(boat);
    const hull=paper('boat',.89,.224,960,true);
    hull.material.alphaTest=.075;
    boat.add(hull);
    const lanternJoint=new T.Group();lanternJoint.name='lantern-hinge';
    lanternJoint.position.set(.428,.100,-.009);boat.add(lanternJoint);
    const lamp=paper('lantern',.073,.147,430,true);
    lamp.position.set(0,-.060,0);lanternJoint.add(lamp);
    const lampAura=light(aura,.54,.57,'lantern-halo');
    lampAura.position.set(0,-.071,.032);lanternJoint.add(lampAura);
    const firefly=light(aura,.123,.116,'firefly-like-light');
    stage.add(firefly);
    const reflection=light(reflectedMap,.113,.176,'single-reflection');
    stage.add(reflection);

    const crest=painted(224,72,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,72);
      g.addColorStop(0,'rgba(30,49,87,0)');
      g.addColorStop(.23,'rgba(25,48,91,.18)');
      g.addColorStop(.44,'rgba(120,175,211,.73)');
      g.addColorStop(.54,'rgba(83,137,186,.46)');
      g.addColorStop(.72,'rgba(45,88,140,.28)');
      g.addColorStop(1,'rgba(26,55,112,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,224,72);
      ctx.globalCompositeOperation='destination-in';
      const edges=ctx.createLinearGradient(0,0,224,0);
      edges.addColorStop(0,'transparent');edges.addColorStop(.17,'black');
      edges.addColorStop(.83,'black');edges.addColorStop(1,'transparent');
      ctx.fillStyle=edges;ctx.fillRect(0,0,224,72);
    });
    const N=55;
    const rings=Array.from({length:9},(_,n)=>{
      const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((N+1)*6),3);
      const uv=[],indices=[];
      for(let i=0;i<=N;i++){
        uv.push(i/N,0,i/N,1);
        if(i<N)indices.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      g.setAttribute('position',p);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
      const m=new T.Mesh(g,new T.MeshBasicMaterial({map:crest,transparent:true,depthWrite:false,
        opacity:0,toneMapped:false,side:T.DoubleSide}));
      m.name='paper-ripple';m.frustumCulled=false;stage.add(m);
      return {m,p,n};
    });
    const tau=Math.PI*2;
    const swell=(x,t,n)=>.018*Math.sin(7.1*x-t*3.65+n*.74)+.009*Math.sin(12*x+t*1.7+n);
    const origin=new T.Vector3(),lanternCenter=new T.Vector3();
    function ripple({m,p,n},act,t){
      const age=t-(n%5)*.46-(act===3?-.64:.21);
      const k=((age%3.9)+3.9)%3.9/3.9;
      const appear=ease(k,0,.12)*(1-ease(k,.67,1));
      m.visible=act>=2&&age>0&&appear>.01;
      if(!m.visible)return;
      m.material.opacity=appear*(act===2?.93:.65)*(1-(n%3)*.105);
      const back=n<5;
      const radius=(back?.12:.27)+k*(back?1.04:1.06);
      const x0=origin.x-.13+.069*Math.sin(n*2.1);
      const y0=origin.y-(back?.009:.143)+(n%3)*.018;
      const band=.009+.013*k+(back?0:.006);
      for(let i=0;i<=N;i++){
        const u=i/N;
        const angle=(back?.025:-.10)+u*(back?.94:1.19)*Math.PI;
        const x=x0+Math.cos(angle)*radius;
        const y=y0-Math.sin(angle)*radius*(back?.24:.242)+swell(x,t,n)*k;
        const z=.106+n*.007+Math.sin(angle)*radius*.097;
        p.setXYZ(i*2,x,y-band,z);p.setXYZ(i*2+1,x,y+band,z+.011);
      }
      p.needsUpdate=true;
    }

    const count=143;
    const glitterGeo=new T.BufferGeometry();
    const points=new T.BufferAttribute(new Float32Array(count*4*3),3);
    const energy=new T.BufferAttribute(new Float32Array(count*4),1);
    const coordinates=[],elements=[];
    for(let i=0;i<count;i++){
      const k=4*i;
      coordinates.push(-1,-1,1,-1,1,1,-1,1);
      elements.push(k,k+1,k+2,k,k+2,k+3);
    }
    glitterGeo.setAttribute('position',points);
    glitterGeo.setAttribute('uv',new T.Float32BufferAttribute(coordinates,2));
    glitterGeo.setAttribute('energy',energy);glitterGeo.setIndex(elements);
    const glitter=new T.Mesh(glitterGeo,new T.ShaderMaterial({
      side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false,
      vertexShader:'attribute float energy;varying vec2 vCut;varying float strength;void main(){vCut=uv;strength=energy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 vCut;varying float strength;void main(){float k=abs(vCut.x)+abs(vCut.y)*.70;float rim=1.0-smoothstep(.60,1.08,k);float hot=1.0-smoothstep(.11,.55,k);vec3 c=mix(vec3(1.0,.59,.21),vec3(1.0,.94,.71),hot);gl_FragColor=vec4(c,strength*rim);}'
    }));
    glitter.name='scattered-reflection';glitter.frustumCulled=false;stage.add(glitter);
    const frac=x=>x-Math.floor(x);
    const flecks=Array.from({length:count},(_,i)=>{
      const u=frac((i+1)*.61803398875),v=frac((i+1)*.75487766625);
      const row=Math.floor(v*9),depth=row/8;
      return {x:(u-.51)*(1.52+depth*1.08),depth,row,
        phase:tau*frac((i+1)*.569840291),y:(frac((i+1)*.328873)-.5)*.075,size:.010+.019*frac((i+1)*.414213562)};
    });
    function scatter(act,t,breakup){
      glitter.visible=act===3&&breakup>.001;
      if(!glitter.visible)return;
      for(let i=0;i<count;i++){
        const f=flecks[i];
        const delay=.47+Math.abs(f.x)*.55+f.depth*.49;
        const spread=ease(t,delay,delay+1.65);
        const flare=.5+.5*Math.sin(t*4.8+f.phase+f.row*.77);
        const x=origin.x+f.x*spread+.020*spread*Math.sin(t*2.7+f.phase);
        const targetY=.666-f.depth*.46+f.y+swell(x,t,f.row);
        const y=lerp(origin.y,targetY,spread)+.014*spread*Math.sin(t*3.7+f.phase);
        const z=.261+f.depth*.091;
        const w=f.size*(.67+.54*f.depth)*(.49+.51*flare);
        const h=w*(i%9===0?.81:.37);
        points.setXYZ(4*i,x-w,y-h,z);points.setXYZ(4*i+1,x+w,y-h,z);
        points.setXYZ(4*i+2,x+w,y+h,z);points.setXYZ(4*i+3,x-w,y+h,z);
        const edges=ease(x,-1.25,-1.06)*(1-ease(x,1.07,1.27));
        const value=breakup*ease(t,delay,delay+.45)*(.30+.69*flare)*edges;
        for(let j=0;j<4;j++)energy.setX(i*4+j,value);
      }
      points.needsUpdate=energy.needsUpdate=true;
    }

    return (act,t)=>{
      const reveal=act===0?ease(t,.20,2.20):1;
      const on=act===0?ease(t,.58,2.91):1;
      const wind=act===2?ease(t,.25,2.03):act===3?.90:0;
      const brightness=.942+.058*Math.sin(t*4.9);
      const framing=[.79,1.055,.98,1.00][act];
      boat.scale.setScalar(framing);
      boat.position.set(-.16-(1-reveal)*.31,.807+(.009+.016*wind)*Math.sin(t*2.4),.094);
      boat.rotation.z=(.018+.029*wind)*Math.sin(t*2.15);
      hull.material.opacity=reveal*(.64+.30*on);
      lanternJoint.rotation.z=(act===1?.17:.075+.045*wind)*Math.sin(t*3.1+.23);
      lamp.material.opacity=reveal*(.31+.69*on);
      lamp.material.color.setRGB(.45+.55*on,.48+.52*on,.57+.43*on);
      lampAura.material.opacity=on*brightness*(act===1?.88:.69);
      lanternCenter.copy(lamp.position).applyEuler(lanternJoint.rotation).add(lanternJoint.position)
        .multiplyScalar(framing).applyEuler(boat.rotation).add(boat.position);
      origin.set(lanternCenter.x,boat.position.y-.128,.19);
      const breakup=act===3?ease(t,.62,2.19):0;
      reflection.position.set(origin.x+.018*wind*Math.sin(t*6),origin.y-.052,origin.z);
      reflection.rotation.z=.06*Math.sin(t*2.9)+wind*.17*Math.sin(t*4.6);
      reflection.scale.set(1+.41*wind*Math.sin(t*3.8),1+wind*.31,1);
      reflection.material.opacity=on*brightness*(1-.965*breakup)*(act===2?.74:.88);
      firefly.visible=act===1;
      firefly.position.set(lanternCenter.x+.13+.029*Math.sin(t*2.0),
        lanternCenter.y+.052+.035*Math.sin(t*2.7),.24);
      firefly.material.opacity=(.24+.19*Math.sin(t*4.2))*ease(t,.21,1.14);
      for(const r of rings)ripple(r,act,t);
      scatter(act,t,breakup);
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

