/* 纸上山河 · 一年级上 · 风 */
(function(){
  const ASSETS={
  "base": "./poems/feng/assets/base.webp",
  "autumn_tree": "./poems/feng/assets/autumn_tree.webp",
  "flower_branch": "./poems/feng/assets/flower_branch.webp",
  "river_surface": "./poems/feng/assets/river_surface.webp",
  "bud": "./poems/feng/assets/bud.webp",
  "bloom": "./poems/feng/assets/bloom.webp",
  "wave_crest": "./poems/feng/assets/wave_crest.webp",
  "wave_crest_back": "./poems/feng/assets/wave_crest_back.webp",
  "bamboo": "./poems/feng/assets/bamboo.webp",
  "leaf": "./poems/feng/assets/leaf.webp",
  "bamboo_leaf": "./poems/feng/assets/bamboo_leaf.webp",
  "bamboo_bank": "./poems/feng/assets/bamboo_bank.webp"
};
  const VOICES={
  "风。李峤。": "./poems/feng/voice/title.mp3",
  "解落三秋叶": "./poems/feng/voice/line1.mp3",
  "能开二月花": "./poems/feng/voice/line2.mp3",
  "过江千尺浪": "./poems/feng/voice/line3.mp3",
  "入竹万竿斜": "./poems/feng/voice/line4.mp3",
  "解落三秋叶。风一吹，黄叶打着旋儿落下来。": "./poems/feng/voice/act1.mp3",
  "能开二月花。春风来了，花苞一朵朵开了。": "./poems/feng/voice/act2.mp3",
  "过江千尺浪。大风吹过江面，浪一下子卷得好高。": "./poems/feng/voice/act3.mp3",
  "入竹万竿斜。风钻进竹林，竹子齐刷刷弯了腰。": "./poems/feng/voice/act4.mp3",
  "先看树梢，再看地上。风吹得树晃起来，一片片黄叶离开枝头，旋着圈落下来。": "./poems/feng/voice/tour1.mp3",
  "找一找枝头合拢的花苞。春风吹过，它们一个接一个张开，露出粉粉的花瓣。": "./poems/feng/voice/tour2.mp3",
  "风沿着江面吹过去。水先鼓起一层，接着又一层，浪头卷出了白花。": "./poems/feng/voice/tour3.mp3",
  "看竹子的根还站在那里。风吹过来，竹梢齐刷刷向右倒，风小了又弹回来。": "./poems/feng/voice/tour4.mp3"
};
  const META={...{"id":"feng","title":"风","author":"李峤","seal":"峤","grade":"一年级上","gradeNum":1},lines:["解落三秋叶","能开二月花","过江千尺浪","入竹万竿斜"],
    pose:{pitch:.14,yaw:0,target:[0,.83,-.24],dist:[5.65,4.73]},
    light:{key:0xffe9c1,keyI:1.30,keyPos:[-.63,4.2,2.2],hemiSky:0xd6ede4,hemiGnd:0x635737,
      hemiI:1.04,fill:0x9ccfcb,fillI:.42,rim:0xffd994,rimI:.43},hasTour:true};
  const STOPS=[["leaf","风把黄叶吹下来了","先看树梢，再看地上。风吹得树晃起来，一片片黄叶离开枝头，旋着圈落下来。"],["flower","花苞张开了","找一找枝头合拢的花苞。春风吹过，它们一个接一个张开，露出粉粉的花瓣。"],["river","江面卷起了大浪","风沿着江面吹过去。水先鼓起一层，接着又一层，浪头卷出了白花。"],["bamboo","一排竹子都弯了腰","看竹子的根还站在那里。风吹过来，竹梢齐刷刷向右倒，风小了又弹回来。"]];
  const SCENES=[
    {name:META.lines[0],line:0,dur:6.35,say:"解落三秋叶。风一吹，黄叶打着旋儿落下来。",
      pose:{pitch:0.145,yaw:0,target:[-0.07,0.82,-0.24],dist:[5.58,4.69],noFit:true}},
    {name:META.lines[1],line:1,dur:6.4,say:"能开二月花。春风来了，花苞一朵朵开了。",
      pose:{pitch:0.1,yaw:0,target:[-0.23,0.86,-0.26],dist:[4.72,3.58],noFit:true}},
    {name:META.lines[2],line:2,dur:6.45,say:"过江千尺浪。大风吹过江面，浪一下子卷得好高。",
      pose:{pitch:0.175,yaw:0,target:[0.41,0.53,-0.17],dist:[4.24,3.36],noFit:true}},
    {name:META.lines[3],line:3,dur:6.55,say:"入竹万竿斜。风钻进竹林，竹子齐刷刷弯了腰。",
      pose:{pitch:0.105,yaw:0,target:[0.87,0.88,-0.21],dist:[3.9,3.02],noFit:true}},
  ];

  const TOUR=STOPS.map(([key,title,body],act)=>{
    const {pose,line,name}=SCENES[act];
    return {key,title,body,act,line,sub:name,cam:{
      tgt:[pose.target[0]-(act===0?.67:.48),...pose.target.slice(1)],dist:pose.dist,pitch:pose.pitch,yaw:pose.yaw}};
  });

  function build(E){
    const {T,book,camera,baseTarget,fitCamera,applyPose,sceneFlyDur,texFromImage,
      newCanvas,canvasTex,dotTex,clamp,lerp,STILL,T_FIX,SEEK}=E;
    const root=new T.Group();
    root.name='poem:feng';
    book.add(root);
    const width=2.90,height=width*2/3,refZ=-.55;
    const tau=Math.PI*2;
    const X=x=>width*(x/768-.5),Y=y=>height*(1-y/512);
    const cache=new Map();
    function texture(key,w,h,size){
      if(!cache.has(key)) cache.set(key,texFromImage(ASSETS[key],w,h,false,size));
      return cache.get(key);
    }
    function paper(key,w,h,res,geo=new T.PlaneGeometry(w,h)){
      return new T.Mesh(geo,new T.MeshBasicMaterial({map:texture(key,w,h,res),
        side:T.DoubleSide,alphaTest:.32,toneMapped:false}));
    }
    const layers=[
      {key:'base',z:-.72,delay:.012},
      {key:'river_surface',z:-.59,delay:.045},
      {key:'autumn_tree',z:-.44,delay:.083},
      {key:'flower_branch',z:-.34,delay:.116}
    ].map(def=>{
      const geometry=new T.PlaneGeometry(width,height);
      geometry.translate(0,height/2,0);
      const mesh=paper(def.key,width,height,1440,geometry);
      mesh.name='feng:'+def.key;
      const holder=new T.Group();
      holder.add(mesh);
      root.add(holder);
      return {def,holder,mesh,mat:mesh.material};
    });
    // The closest view looks past the right edge of the original panel.
    const sideWidth=.63;
    const skyGeometry=new T.PlaneGeometry(sideWidth,height);
    const sideUV=skyGeometry.attributes.uv;
    for(let i=0;i<sideUV.count;i++) sideUV.setX(i,1-sideUV.getX(i)*sideWidth/width);
    const sidePanel=new T.Mesh(skyGeometry,layers[0].mat);
    sidePanel.position.set((width+sideWidth)/2-.0001,height/2,0);
    sidePanel.visible=false;
    layers[0].mesh.add(sidePanel);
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
    const branch=layers[3].mesh;
    const flowerTips=[[280,282,1.12],[300,260,.85],[308,261,.77],[345,238,1.08],
      [370,211,.93],[377,204,.80],[389,221,.90],[378,249,1.07]];
    const flowers=flowerTips.map(([x,y,size],i)=>{
      const group=new T.Group();
      group.name='feng:flower';
      group.position.set(X(x),Y(y),.012+i*.0004);
      const bud=paper('bud',.059,.102,200);
      const bloom=paper('bloom',.139,.132,240);
      bloom.material.transparent=true;
      bloom.material.depthWrite=false;
      bloom.renderOrder=4;
      bud.position.y=.045;
      bloom.position.y=.054;
      group.add(bud,bloom);
      branch.add(group);
      return {group,bud,bloom,size};
    });

    function fieldTexture(isWater){
      const w=256,h=96,c=newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      for(const [at,color] of (isWater?
        [[0,'rgba(183,243,226,0)'],[.23,'rgba(151,229,217,.24)'],[.54,'rgba(204,246,235,.56)'],[.79,'rgba(113,215,198,.37)'],[1,'rgba(86,177,164,0)']]:
        [[0,'rgba(245,255,237,0)'],[.32,'rgba(225,254,243,.21)'],[.51,'rgba(250,255,242,.55)'],[.70,'rgba(183,236,223,.32)'],[1,'rgba(189,245,232,0)']])){
        g.addColorStop(at,color);
      }
      ctx.fillStyle=g;
      ctx.fillRect(0,0,w,h);
      if(isWater){
        for(let j=0;j<3;j++){
          ctx.beginPath();
          ctx.strokeStyle='rgba(232,255,245,.25)';
          ctx.lineWidth=2+j;
          for(let x=0;x<=w;x+=2){
            const y=27+j*18+(7-j)*Math.sin(x/w*tau*(j+1)+j*1.2);
            if(x===0) ctx.moveTo(x,y);
            else ctx.lineTo(x,y);
          }
          ctx.stroke();
        }
      }
      const map=canvasTex(c);
      map.wrapS=T.RepeatWrapping;
      return map;
    }
    const windMap=fieldTexture(false),waterMap=fieldTexture(true);
    function ribbon(key,map,water){
      const n=56,pos=new Float32Array((n+1)*6),uv=[],index=[];
      for(let i=0;i<=n;i++){
        uv.push(i/n*(water?2.4:1.4),0,i/n*(water?2.4:1.4),1);
        if(i<n){
          const a=i*2;
          index.push(a,a+1,a+2,a+1,a+3,a+2);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(index);
      const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map,
        color:water?0xd2f7e9:0xd8f0e6,transparent:true,depthWrite:false,
        blending:water?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide,toneMapped:false}));
      mesh.name=key;
      mesh.frustumCulled=false;
      mesh.renderOrder=water?2:5;
      root.add(mesh);
      return {mesh,pos:geo.attributes.position,n};
    }
    function shapeRibbon({pos,n},path,widthAt,depthAt){
      for(let i=0;i<=n;i++){
        const u=i/n,[x,y,z]=path(u);
        const a=widthAt(u)*Math.pow(Math.sin(Math.PI*u),.63);
        const d=depthAt*a;
        pos.setXYZ(i*2,x,y-a,z+d);
        pos.setXYZ(i*2+1,x,y+a,z-d);
      }
      pos.needsUpdate=true;
    }
    const wind=Array.from({length:3},()=>ribbon('feng:wind',windMap,false));
    const waves=Array.from({length:4},()=>ribbon('feng:water-ribbon',waterMap,true));
    const crests=Array.from({length:4},(_,i)=>{
      const group=new T.Group();
      group.name='feng:crest';
      const first=i%2===0;
      const crest=(main)=>main?paper('wave_crest',.53,.445,490):paper('wave_crest_back',.65,.43,490);
      const back=crest(!first);
      const front=crest(first);
      back.position.set(-.086,.199,-.019);
      back.material.color.set(0xb6ded0);
      front.position.set(.046,.199,.019);
      group.add(back,front);
      root.add(group);
      return {group,back,front};
    });

    const bamboo=Array.from({length:12},(_,i)=>{
      const row=Math.floor(i/4),col=i%4;
      const h=.76+(i*7%19)*.019;
      const w=h*(.45+(i%3)*.036);
      const geo=new T.PlaneGeometry(w,h,6,20);
      geo.translate(0,h/2,0);
      const mesh=paper('bamboo',w,h,400,geo);
      mesh.frustumCulled=false;
      mesh.name='feng:bamboo';
      mesh.position.set(.83+.141*col+.052*row+(i%3)*.018,.546-.196*row,-.48+.155*row);
      mesh.material.color.setRGB(.84+.055*row,.95+.022*row,.85+.065*row);
      root.add(mesh);
      return {mesh,h,rest:geo.attributes.position.array.slice()};
    });
    // These clumps sit in front of each row's fixed roots.
    const bambooBanks=Array.from({length:3},(_,row)=>{
      const bank=paper('bamboo_bank',.69,.17,424);
      bank.position.set(1.058+.052*row,.547-.196*row,-.43+.155*row);
      bank.material.color.setRGB(.84+row*.07,.87+row*.055,.79+row*.085);
      root.add(bank);
      return bank;
    });
    function bend({mesh,h,rest},k){
      const attr=mesh.geometry.attributes.position;
      for(let i=0;i<attr.count;i++){
        const y=rest[i*3+1],height=y/h;
        const bendWeight=ease(height,.16,1);
        attr.setXYZ(i,rest[i*3]+h*k*bendWeight*.46,y-h*bendWeight*k*k*.097,0);
      }
      attr.needsUpdate=true;
    }

    function driftingLeaves(key,count){
      return Array.from({length:count},(_,i)=>{
        const size=.066+(i*11%7)*.013;
        const obj=paper(key,size,size*(key==='leaf'?1.06:.92),235);
        if(key==='leaf'){
          const colors=[0xffedbe,0xffc576,0xff945d,0xffefaf,0xffbc79];
          obj.material.color.setHex(colors[i%colors.length]);
        }else obj.material.color.setHex(i%3===0?0xe1ed95:0xc7e2a4);
        obj.name='feng:'+key;
        root.add(obj);
        return obj;
      });
    }
    const leaf=driftingLeaves('leaf',28),bambooLeaf=driftingLeaves('bamboo_leaf',20);
    const focus=[[-.87,.85,-.10],[-.04,1.03,-.16],[.80,.51,.13],[1.20,.77,.12]];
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
    function gust(t){
      return .24+.68*(.5+.5*Math.sin(t*2.30-1.45))+
        .10*Math.sin(t*5.3+.23);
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
    const windRegions=[[-1.30,.95,1.98],[-.92,.88,1.42],[-.44,.47,1.30],[.20,.98,1.60]];
    function update(now){
      const act=Math.max(0,activeAct);
      const t=STILL?3.0:Math.max(0,(now-started)/1000);
      layout();
      sidePanel.visible=act===3;
      const ready=layers[3].p>.59;
      const pulse=gust(t);
      flowers.forEach(({group,bud,bloom,size},i)=>{
        const delay=.69+(flowerTips[i][0]-280)*.018+(i%3)*.14;
        const open=act===1?ease(t,delay,delay+1.03):act>1?1:0;
        bud.visible=open<.82;
        bud.scale.set(size*(1+.38*open),size*(1-.25*open),1);
        bloom.visible=open>.05;
        bloom.scale.set(size*(.26+.76*open),size*(.37+.64*open),1);
        bloom.material.opacity=ease(open,.04,.69);
        group.rotation.z=.09*Math.sin(t*5+i*1.3)*(open+.22);
      });

      leaf.forEach((obj,i)=>{
        const q=(t-.29-i*.128)/(2.08+(i%6)*.14);
        obj.visible=ready&&act===0&&q>=0;
        if(!obj.visible) return;
        const p=Math.min(1,q),flight=Math.sin(Math.PI*p);
        const sx=X(18+(i*41%222)),sy=Y(100+(i*37%168));
        const land=Math.min(-.68,sx+.36+(i%5)*.068);
        obj.position.set(lerp(sx,land,p)+.18*flight+.083*flight*Math.sin(i+p*12),
          lerp(sy,.025+(i%4)*.004,Math.pow(p,1.38)),lerp(-.36,.20+(i%7)*.073,p));
        obj.rotation.set(.82*Math.sin(p*8+i)*(1-p)-1.22*ease(p,.85,1),
          .30*Math.cos(p*10+i)*(1-p),i*.91+p*(4+i%4));
      });

      const [windX,windY,windLength]=windRegions[act];
      windMap.offset.x=-t*(act>=2?.80:.38);
      wind.forEach((band,i)=>{
        const p=(t*(act>=2?.47:.35)+i*.293)%1;
        band.mesh.visible=ready;
        band.mesh.material.opacity=(act===1?.76:act===2?.38:.82)*Math.sin(Math.PI*p);
        shapeRibbon(band,u=>[windX+windLength*u+.29*p,
          windY+(i-1)*.137+.19*Math.sin(Math.PI*(u+.13*i))+.11*Math.sin(u*tau+.7*p),-.13+.12*i+.22*u],
          u=>.044+.032*Math.sin(Math.PI*u),.63);
      });

      waterMap.offset.x=-(t*.75+.16*Math.sin(t*2));
      waves.forEach((band,i)=>{
        const q=(t*.65+i*.22)%1;
        const rise=Math.pow(Math.sin(Math.PI*q),1.17);
        band.mesh.visible=ready&&act===2;
        band.mesh.material.opacity=.23+.18*rise;
        shapeRibbon(band,u=>[-.45+1.28*u+.235*q,
          .13+.087*i+.11*Math.sin(Math.PI*u)+rise*.14*Math.pow(Math.sin(Math.PI*u),2),
          .34-.17*i+.16*Math.sin(Math.PI*u)+.18*u],
          u=>.050+.028*rise+.028*Math.sin(Math.PI*u),1.14);
      });
      crests.forEach(({group,back,front},i)=>{
        const q=(t*.51+i*.238)%1;
        const power=ease(q,.025,.46)*(1-ease(q,.65,1));
        group.visible=ready&&act===2&&power>.04;
        group.position.set(-.20+.105*i+.52*q,.115+.071*i,.25-.13*i+.12*q);
        group.scale.set((.79+i*.094)*(.44+.66*power),(.69+i*.112)*(.06+1.19*power),1);
        group.rotation.y=-.19-.18*q;
        group.rotation.z=-.13+.19*q;
        back.rotation.z=.09*Math.sin(q*Math.PI);
        front.rotation.z=-.075*Math.sin(q*Math.PI);
      });

      const k=act===3?ease(t,.26,1.02)*pulse:.08*pulse;
      bamboo.forEach((pole,i)=>{
        pole.mesh.visible=ready;
        bend(pole,k*(.93+.08*Math.sin(i*.83+t*2.15)));
      });
      bambooBanks.forEach(bank=>{bank.visible=ready;});
      bambooLeaf.forEach((obj,i)=>{
        const p=(t*.67+i*.119)%1;
        obj.visible=ready&&act===3&&t>.43+i*.035&&p<.94;
        if(!obj.visible) return;
        obj.position.set(.54+(i%5)*.125+p*(.61+.026*i),.73+(i*17%68)/100-.22*p+
          Math.sin(i+p*8)*.10,.04+.027*(i%7)+.12*p);
        obj.scale.setScalar(.65+(i%4)*.13);
        obj.rotation.set(Math.sin(i+p*8)*.64,p*2.4,i*.47+p*6.4);
      });
      spots.forEach((sp,i)=>{sp.visible=ready&&i===act;});
    }

    return {id:META.id,root,layers,layout,scenes:SCENES,setScene,sceneIndex:()=>activeAct,
      spots,spotsMap,update,
      dispose(){
        const maps=new Set(),geos=new Set(),mats=new Set();
        root.traverse(o=>{
          if(o.geometry) geos.add(o.geometry);
          if(!o.material) return;
          mats.add(o.material);
          if(o.material.map&&o.material.map!==dotTex) maps.add(o.material.map);
        });
        geos.forEach(g=>g.dispose());
        mats.forEach(m=>m.dispose());
        maps.forEach(m=>m.dispose());
        book.remove(root);
      }
    };
  }

  function makeGround(E){
    return(w,h)=>{
      const c=E.newCanvas(w,h),ctx=c.getContext('2d');
      const g=ctx.createLinearGradient(0,0,0,h);
      g.addColorStop(0,'#87bc9d');
      g.addColorStop(.40,'#80c8b7');
      g.addColorStop(1,'#5cae9d');
      ctx.fillStyle=g;
      ctx.fillRect(0,0,w,h);
      function bank(right){
        ctx.beginPath();
        ctx.moveTo(right?w:0,0);
        ctx.bezierCurveTo(w*(right?.79:.29),h*.35,w*(right?.82:.16),h*.59,w*(right?.73:.26),h);
        ctx.lineTo(right?w:0,h);
        ctx.closePath();
        ctx.fillStyle=right?'#b8b474':'#cab067';
        ctx.fill();
      }
      bank(false);
      bank(true);
      for(let i=0;i<2400;i++){
        ctx.fillStyle=i%2?'rgba(255,245,192,.13)':'rgba(25,85,64,.13)';
        ctx.fillRect(E.rnd(w),E.rnd(h),E.rnd(1,13),1);
      }
      return c;
    };
  }

  window.__ZSSR_REGISTER__('feng',{id:META.id,meta:META,tour:TOUR,assets:ASSETS,voices:VOICES,build,makeGround});
})();

