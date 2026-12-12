/* 纸上山河 · 二年级下 · 敕勒歌 */
(function(){
  const ASSETS={
  "base": "./poems/yongliu/assets/base.webp",
  "tree": "./poems/yongliu/assets/tree.webp",

  "leaf": "./poems/yongliu/assets/leaf.webp",
  "scissor_a": "./poems/yongliu/assets/scissor_a.webp",
  "scissor_b": "./poems/yongliu/assets/scissor_b.webp"
};
  const VOICES={
  "咏柳。贺知章。": "./poems/yongliu/voice/title.mp3",
  "碧玉妆成一树高": "./poems/yongliu/voice/line1.mp3",
  "万条垂下绿丝绦": "./poems/yongliu/voice/line2.mp3",
  "不知细叶谁裁出": "./poems/yongliu/voice/line3.mp3",
  "二月春风似剪刀": "./poems/yongliu/voice/line4.mp3",
  "碧玉妆成一树高。看，河边的柳树穿着绿衣裳，高高的。": "./poems/yongliu/voice/act1.mp3",
  "万条垂下绿丝绦。长长的柳条垂下来，像绿色的丝带。": "./poems/yongliu/voice/act2.mp3",
  "不知细叶谁裁出。小柳叶一片片冒出来，是谁剪的呀？": "./poems/yongliu/voice/act3.mp3",
  "二月春风似剪刀。春风像剪刀，咔嚓，剪出了嫩柳叶。": "./poems/yongliu/voice/act4.mp3",
  "看河边的柳树，绿绿的树冠向上舒展开了，像穿了一身碧绿的衣裳。": "./poems/yongliu/voice/tour1.mp3",
  "从树冠往下看。长长的柳条一条接一条垂向水面，风一吹，就轻轻摆。": "./poems/yongliu/voice/tour2.mp3",
  "靠近看看，小叶子细细尖尖，一片接一片地从柳条上冒出来。是谁把它们剪得这么好看？": "./poems/yongliu/voice/tour3.mp3",
  "粉白的春风吹过来，像把剪刀咔嚓一合，枝上就多了嫩叶，还有几片跟着风飘下来了。": "./poems/yongliu/voice/tour4.mp3"
};
  const INFO={
  "id": "yongliu",
  "title": "咏柳",
  "author": "贺知章",
  "seal": "贺",
  "grade": "二年级下",
  "gradeNum": 2,
  "lines": [
    "碧玉妆成一树高",
    "万条垂下绿丝绦",
    "不知细叶谁裁出",
    "二月春风似剪刀"
  ]
};
  const SAYS=[
  "碧玉妆成一树高。看，河边的柳树穿着绿衣裳，高高的。",
  "万条垂下绿丝绦。长长的柳条垂下来，像绿色的丝带。",
  "不知细叶谁裁出。小柳叶一片片冒出来，是谁剪的呀？",
  "二月春风似剪刀。春风像剪刀，咔嚓，剪出了嫩柳叶。"
];
  const STOPS=[
  [
    "crown",
    "柳树穿上绿衣裳",
    "看河边的柳树，绿绿的树冠向上舒展开了，像穿了一身碧绿的衣裳。"
  ],
  [
    "branches",
    "柳条像绿色的丝带",
    "从树冠往下看。长长的柳条一条接一条垂向水面，风一吹，就轻轻摆。"
  ],
  [
    "leaves",
    "是谁剪出细细的叶子",
    "靠近看看，小叶子细细尖尖，一片接一片地从柳条上冒出来。是谁把它们剪得这么好看？"
  ],
  [
    "wind",
    "春风像一把剪刀",
    "粉白的春风吹过来，像把剪刀咔嚓一合，枝上就多了嫩叶，还有几片跟着风飘下来了。"
  ]
];
  const META={...INFO,pose:{pitch:.145,yaw:0,target:[-.10,.92,-.16],dist:[5.56,4.76]},
    light:{key:0xffe2ad,keyI:1.02,keyPos:[-1,3.7,2.3],hemiSky:0xd8f1f1,hemiGnd:0x637b5b,
      hemiI:1.01,fill:0xe1f0e3,fillI:.49,rim:0xffe7b8,rimI:.46},hasTour:true};
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:SAYS[0],
      pose:{pitch:.143,yaw:0,target:[.01,.90,-.16],dist:[5.56,4.76],noFit:true}},
    {name:META.lines[1],line:1,dur:6.40,say:SAYS[1],
      pose:{pitch:.116,yaw:0,target:[-.21,1.03,-.16],dist:[5.02,4.19],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:SAYS[2],
      pose:{pitch:.086,yaw:0,target:[-.21,1.03,-.16],dist:[4.57,3.68],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:SAYS[3],
      pose:{pitch:.081,yaw:0,target:[-.17,1.02,-.16],dist:[4.13,3.36],noFit:true}}
  ];
  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {name,line,pose}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{tgt:[pose.target[0]-.40,...pose.target.slice(1)],
      dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });
  const W=2.95,H=W*2/3,REF=-.55;
  const X=x=>W*(x/768-.5),Y=y=>H*(1-y/512);
  const TRUNK=[194,360];
  const ANCHORS=[[48,180,.40],[92,155,.52],[143,136,.58],[194,110,.52],[239,108,.59],
    [286,105,.52],[341,98,.55],[395,92,.64],[448,111,.60],[496,119,.55],
    [550,117,.62],[600,140,.54],[651,156,.51],[707,192,.42]];
  const SNIPS=[1.00,1.58,2.20];

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();root.name='poem:yongliu';book.add(root);
    function ease(t,a,b){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u);}
    const maps=new Map();
    function paper(key,w,h,res){
      if(!maps.has(key))maps.set(key,texFromImage(ASSETS[key],w,h,false,res));
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
        map:maps.get(key),alphaTest:.33,side:T.DoubleSide,toneMapped:false}));
      m.name='yongliu:'+key;
      return m;
    }
    const layers=[{key:'base',z:-.75,delay:.012},{key:'tree',z:-.446,delay:.095}].map(def=>{
      const holder=new T.Group();
      const mesh=def.key==='base'?paper('base',W,H,1536):new T.Group();
      if(def.key==='base')mesh.position.y=H/2;
      holder.add(mesh);root.add(holder);
      // The tree's papers share one standing holder, independent of the far river bank.
      if(def.key==='tree'){
        mesh.material=new T.MeshBasicMaterial();
      }
      return {def,holder,mesh,mat:mesh.material};
    });
    function layout(){
      const c=camera.position;
      for(const l of layers){
        const k=(l.def.z-c.z)/(REF-c.z);
        l.holder.position.x=c.x*(1-k);l.holder.position.z=l.def.z;
        l.oy=(c.y-book.position.y)*(1-k);l.holder.scale.set(k,k,1);
      }
    }
    const stage=layers[1].mesh;
    const willow=new T.Group();willow.name='yongliu:willow';
    willow.position.set(X(TRUNK[0]),Y(TRUNK[1]),.048);stage.add(willow);
    const unit=.00210,treeW=740*unit,treeH=507*unit;
    const tx=x=>(x-350)*unit,ty=y=>(493-y)*unit;
    const trunk=paper('tree',treeW,treeH,1390);
    trunk.material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 paperColor = diffuseColor.rgb;
        float foliage = smoothstep(0.57,0.85,paperColor.g/max(0.001,paperColor.r))
          *smoothstep(0.023,0.115,paperColor.g-paperColor.b)
          *smoothstep(0.08,0.23,paperColor.g);
        vec3 jade = vec3(paperColor.r * 0.56, paperColor.g * 1.12, paperColor.b * 0.79 + 0.022);
        diffuseColor.rgb = mix(paperColor,jade,foliage);
      `);
    };
    trunk.geometry.dispose();
    trunk.geometry=new T.PlaneGeometry(treeW,treeH,30,25);
    const willowVertices=trunk.geometry.attributes.position;
    const willowRest=willowVertices.array.slice();
    trunk.position.set(tx(380),ty(254.5),.031);willow.add(trunk);
    const shadeMap=spriteTex(144,80,ctx=>{
      const g=ctx.createRadialGradient(72,40,5,72,40,40);
      g.addColorStop(0,'rgba(47,76,35,.56)');
      g.addColorStop(.59,'rgba(47,76,35,.29)');
      g.addColorStop(1,'rgba(47,76,35,0)');
      ctx.scale(1.8,1);
      ctx.translate(-32,0);
      ctx.fillStyle=g;ctx.fillRect(32,0,80,80);
    });
    const shade=new T.Mesh(new T.PlaneGeometry(.70,.10),
      new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false,toneMapped:false}));
    shade.position.set(willow.position.x-.026,willow.position.y+.002,.018);
    stage.add(shade);
    function spriteTex(w,h,paint){
      const c=newCanvas(w,h);paint(c.getContext('2d'));return canvasTex(c);
    }
    const questionMap=spriteTex(144,144,ctx=>{
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 116px Microsoft YaHei,sans-serif';
      ctx.lineWidth=9;ctx.strokeStyle='#f6eac3';ctx.fillStyle='#28553b';
      ctx.strokeText('?',74,73);ctx.fillText('?',74,73);
    });
    const question=new T.Sprite(new T.SpriteMaterial({map:questionMap,transparent:true,
      opacity:0,depthWrite:false,toneMapped:false}));
    question.name='yongliu:question';question.position.set(.13,.98,.32);stage.add(question);

    const scissor=new T.Group();scissor.name='yongliu:scissor';stage.add(scissor);
    const axis=[374,252],bounds=[16,61,755,466],mini=.00090;
    const blades=['scissor_a','scissor_b'].map((key,i)=>{
      const joint=new T.Group();joint.name='yongliu:blade'+i;
      joint.position.z=i===0?.016:0;
      const m=paper(key,(bounds[2]-bounds[0])*mini,(bounds[3]-bounds[1])*mini,960);
      m.material.transparent=true;m.material.depthWrite=false;m.material.alphaTest=.09;
      m.renderOrder=4-i;
      m.position.set(((bounds[0]+bounds[2])/2-axis[0])*mini,(axis[1]-(bounds[1]+bounds[3])/2)*mini,0);
      joint.add(m);scissor.add(joint);return {joint,m};
    });

    const windTex=spriteTex(192,96,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,96);
      g.addColorStop(0,'rgba(255,223,237,0)');
      g.addColorStop(.35,'rgba(252,205,226,.50)');
      g.addColorStop(.57,'rgba(255,247,250,.75)');
      g.addColorStop(1,'rgba(255,223,237,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,192,96);
      ctx.globalCompositeOperation='destination-in';
      const end=ctx.createLinearGradient(0,0,192,0);
      end.addColorStop(0,'transparent');end.addColorStop(.26,'rgba(0,0,0,.78)');
      end.addColorStop(.63,'black');end.addColorStop(1,'transparent');
      ctx.fillStyle=end;ctx.fillRect(0,0,192,96);
    });
    const n=56;
    const ribbons=[0,1].map(band=>{
      const g=new T.BufferGeometry();
      const p=new T.BufferAttribute(new Float32Array((n+1)*6),3);
      const uv=[],idx=[];
      for(let i=0;i<=n;i++){
        uv.push(i/n,0,i/n,1);
        if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      g.setAttribute('position',p);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      const m=new T.Mesh(g,new T.MeshBasicMaterial({map:windTex,transparent:true,depthWrite:false,
        opacity:0,side:T.DoubleSide,toneMapped:false}));
      m.frustumCulled=false;m.name='yongliu:wind'+band;
      m.renderOrder=2;stage.add(m);
      return {m,p,band};
    });
    const falling=Array.from({length:15},(_,i)=>{
      const m=paper('leaf',.081,.119,400);
      m.name='yongliu:fall'+i;
      m.material.transparent=true;m.material.alphaTest=.06;m.material.depthWrite=false;
      m.material.color.setHex(i%3?0xf7facc:0xc4f3b0);
      stage.add(m);
      return {m,i,wave:Math.floor(i/5),delay:(i%5)*.085};
    });

    const points=[[-.56,1.42,-.21],[.08,1.01,-.18],[.18,.91,-.12],[.60,.93,-.10]];
    const spotsMap={};
    const spots=STOPS.map(([key,title,desc],act)=>{
      const sp=new T.Sprite(new T.SpriteMaterial({map:dotTex,transparent:true,depthWrite:false}));
      sp.position.set(...points[act]);sp.scale.setScalar(.052);sp.userData={key,sz:.052};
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
    function update(now){
      layout();
      const act=Math.max(0,actIndex),ready=layers[1].p>.69;
      if(ready&&seen===null)seen=now;
      const t=STILL?[4.2,3.95,3.55,2.45][act]:Math.max(0,(now-(seen??started))/1000);
      const growth=act===0?ease(t,.25,3.66):1;
      willow.visible=ready;shade.visible=ready;willow.scale.set(lerp(.90,1,growth),lerp(.62,1,growth),1);
      const gust=act===3;
      const breeze=act===1?.024:gust?.036:.012;
      // Roots and the trunk stay fixed. Flexible twigs at the crown edges sway.
      for(let i=0;i<willowVertices.count;i++){
        const x=willowRest[i*3],y=willowRest[i*3+1];
        const spread=ease(Math.abs(x-.025),.11,.53);
        const reach=ease(y,-treeH*.26,treeH*.17);
        const sway=breeze*spread*reach*Math.sin(t*1.9+x*6.4);
        willowVertices.setX(i,x+sway);
      }
      willowVertices.needsUpdate=true;
      const blink=(ease(t,.91,1.17)*(1-ease(t,1.83,2.22)))+.62*ease(t,2.46,2.66)*(1-ease(t,2.91,3.16));
      question.visible=ready&&act===2&&blink>.01;
      question.material.opacity=blink;question.scale.setScalar(.14+.054*blink);

      const progress=clamp((t-.29)/4.32,0,1);
      const wind=gust?ease(t,.27,.79)*(1-ease(t,3.78,4.68)):0;
      const move=lerp(-1.86,1.22,progress);
      const height=.86+.091*Math.sin(progress*Math.PI)+.020*Math.sin(t*5.5);
      const snip=Math.max(...SNIPS.map(s=>Math.exp(-Math.pow((t-s)/.128,2))));
      scissor.visible=ready&&wind>.01;
      scissor.position.set(move,height,.31);
      scissor.rotation.z=.11+.068*Math.sin(t*3.8);
      blades.forEach(({joint,m},i)=>{
        joint.rotation.z=(i===0?-1:1)*(.358*snip+.040*Math.sin(t*6.3));
        m.material.opacity=.95*wind;
      });
      ribbons.forEach(({m,p,band})=>{
        m.visible=scissor.visible;
        m.material.opacity=(band?.54:.80)*wind;
        for(let i=0;i<=n;i++){
          const u=i/n,f=Math.sin(Math.PI*u);
          const x=move-1.25+1.75*u;
          const y=height-.13+band*.089+.149*Math.sin(u*5.4+band*1.11)*f;
          const z=.18+band*.02+.18*f;
          const w=.066*f;
          p.setXYZ(i*2,x,y-w,z);p.setXYZ(i*2+1,x,y+w,z);
        }
        p.needsUpdate=true;
      });
      falling.forEach(({m,i,wave,delay})=>{
        const dt=t-SNIPS[wave]-delay,k=clamp(dt/(2.14+delay),0,1);
        const from=ANCHORS[[3,7,11][wave]];
        m.visible=ready&&gust&&dt>=0&&k<1;
        m.position.set(willow.position.x+tx(from[0])+.30*k+.062*Math.sin(k*7.9+i*1.37),
          willow.position.y+ty(from[1])-.29-(.50+.022*(i%5))*k+.022*Math.sin(i+k*11),
          .40+.072*Math.sin(i*.84+k*8));
        m.rotation.set(.55*Math.sin(k*9+i),.48*Math.sin(k*7.9+i*.7),-k*3.9+i*.78);
        m.scale.setScalar(.76+.10*(i%4));
        m.material.opacity=ease(dt,0,.10)*(1-ease(k,.77,1));
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }
    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>actIndex,spots,spotsMap,update,
      dispose(){
        const tex=new Set(),mat=new Set(),geo=new Set();
        root.traverse(o=>{
          if(o.geometry)geo.add(o.geometry);
          if(!o.material)return;
          mat.add(o.material);
          if(o.material.map&&o.material.map!==dotTex)tex.add(o.material.map);
        });
        geo.forEach(g=>g.dispose());mat.forEach(m=>m.dispose());tex.forEach(m=>m.dispose());
        book.remove(root);
      }
    };
  }
  function makeGround(E){
    return (w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#a7b86a');g.addColorStop(.38,'#83a45c');
      g.addColorStop(.76,'#72a499');g.addColorStop(1,'#71a5a1');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let i=0;i<2300;i++){
        ctx.fillStyle=i%3?'rgba(238,233,180,.13)':'rgba(34,87,61,.14)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,21),E.rnd(.5,2));
      }
      return c;
    };
  }
  window.__ZSSR_REGISTER__('yongliu',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

