/* 纸上山河 · 四年级下 · 塞下曲 */
(function(){
  const ASSETS={
  "base": "./poems/saixiaqu/assets/base.webp",
  "mid": "./poems/saixiaqu/assets/mid.webp",
  "fugitives": "./poems/saixiaqu/assets/fugitives.webp",
  "leader": "./poems/saixiaqu/assets/leader.webp",
  "waiting": "./poems/saixiaqu/assets/waiting.webp",
  "goose": "./poems/saixiaqu/assets/goose.webp",
  "bow": "./poems/saixiaqu/assets/bow.webp",
  "scout": "./poems/saixiaqu/assets/scout.webp",
  "leader_joint": "./poems/saixiaqu/assets/leader_joint.webp",
  "goose_joint": "./poems/saixiaqu/assets/goose_joint.webp"
};
  const VOICES={
  "塞下曲。卢纶。": "./poems/saixiaqu/voice/title.mp3",
  "月黑雁飞高": "./poems/saixiaqu/voice/line1.mp3",
  "单于夜遁逃": "./poems/saixiaqu/voice/line2.mp3",
  "欲将轻骑逐": "./poems/saixiaqu/voice/line3.mp3",
  "大雪满弓刀": "./poems/saixiaqu/voice/line4.mp3",
  "月黑雁飞高。今夜看不到月亮，一群大雁急急飞高。": "./poems/saixiaqu/voice/act1.mp3",
  "单于夜遁逃。单于是敌军首领，他趁着黑夜偷偷逃跑。": "./poems/saixiaqu/voice/act2.mp3",
  "欲将轻骑逐。将军正要率领轻装精锐的骑兵，连夜追击逃跑的单于敌军。": "./poems/saixiaqu/voice/act3.mp3",
  "大雪满弓刀。雪越下越大，弓和刀上很快积了白雪。": "./poems/saixiaqu/voice/act4.mp3",
  "雪地还有点亮，雁从黑黑的天上飞过去。": "./poems/saixiaqu/voice/tour1.mp3",
  "单于是敌军首领。天这么黑，他带着身旁的骑兵慌忙逃远。": "./poems/saixiaqu/voice/tour2.mp3",
  "将军朝前一指，正要带上轻装精锐的骑兵，趁夜追赶逃跑的单于和他的军队。": "./poems/saixiaqu/voice/tour3.mp3",
  "人马还立在雪里，弓背和刀上已经白了。": "./poems/saixiaqu/voice/tour4.mp3"
};
  const INFO={
  "id": "saixiaqu",
  "title": "塞下曲",
  "author": "卢纶",
  "seal": "卢",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "月黑雁飞高",
    "单于夜遁逃",
    "欲将轻骑逐",
    "大雪满弓刀"
  ]
};
  const CUES=[
  "月黑雁飞高",
  "单于夜遁逃",
  "欲将轻骑逐",
  "大雪满弓刀"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "月黑雁飞高。今夜看不到月亮，一群大雁急急飞高。",
  "单于夜遁逃。单于是敌军首领，他趁着黑夜偷偷逃跑。",
  "欲将轻骑逐。将军正要率领轻装精锐的骑兵，连夜追击逃跑的单于敌军。",
  "大雪满弓刀。雪越下越大，弓和刀上很快积了白雪。"
];
  const STOPS=[
  [
    "act0",
    "月亮藏起来的夜里",
    "雪地还有点亮，雁从黑黑的天上飞过去。"
  ],
  [
    "act1",
    "单于趁黑逃跑",
    "单于是敌军首领。天这么黑，他带着身旁的骑兵慌忙逃远。"
  ],
  [
    "act2",
    "将军准备带兵连夜追敌",
    "将军朝前一指，正要带上轻装精锐的骑兵，趁夜追赶逃跑的单于和他的军队。"
  ],
  [
    "act3",
    "看弓刀上的白雪",
    "人马还立在雪里，弓背和刀上已经白了。"
  ]
];
  const GROUND=[
  "#838e9b",
  "#677785",
  "#505c70"
];
  const PIECES={
  "fugitives": [
    25,
    151,
    1499,
    963,
    762,
    947
  ],
  "leader": [
    540,
    36,
    977,
    480,
    758,
    462
  ],
  "leader_joint": [
    742,
    79,
    944,
    173,
    778,
    128
  ],
  "waiting": [
    1046,
    43,
    1492,
    481,
    1269,
    463
  ],
  "goose": [
    52,
    564,
    468,
    887,
    260,
    731
  ],
  "goose_joint": [
    72,
    584,
    349,
    836,
    282,
    763
  ],
  "bow": [
    535,
    651,
    1001,
    937,
    768,
    925
  ],
  "scout": [
    1082,
    595,
    1458,
    941,
    1270,
    927
  ]
};
  const POINTS=[
  [
    0.098,
    1.367,
    0.34
  ],
  [
    0.546,
    0.733,
    0.34
  ],
  [
    0.056,
    0.695,
    0.34
  ],
  [
    0.667,
    0.578,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.311,1.091,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.538,0.837,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.359,0.822,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.657,0.774,-.08],dist:[5.08,4.20],noFit:true},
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
function makeActors({T,stage,paper,painted,ease,lerp,E}){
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
    function dust(count, color){
      return Array.from({length:count},()=>softOval(.36,.127,color,stage,3));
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
    function flap(obj,t,force=1){
      if(obj.hinge){
        obj.hinge.rotation.x=Math.sin(t)*.86*force;
        obj.hinge.rotation.z=Math.cos(t)*.20*force;
      }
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
    const fleet=Array.from({length:5},(_,i)=>model('goose',.15-i*.013,450,425,.105+i*.008));
    const fugitives=model('fugitives',.73,977,746,.117);
    const lead=model('leader',.85,638,860,.176);
    const leadSeam=E.limitPaperSleeve(lead.hinge,-0.24,0.06);
    const riders=[model('scout',.49,464,839,.152),model('scout',.46,935,820,.156)];
    const waiting=model('waiting',.83,638,859,.176);
    const iced=model('bow',.24,777,708,.22);
    const snow=paperField(214,0xf5f6ef,.020);
    const drift=dust(5,'rgba(231,235,237,.54)');
    return (a,t)=>{
      snow(t,a===3?.78:0);
      const u=ease(t,.12,5.4),signal=ease(t,.43,1.7),check=ease(t,1.90,3.54);
      fleet.forEach((p,i)=>{
        const v=ease(t,.1+i*.21,3.9+i*.22);
        propAt(p,394+i*91+1106*v,390-i*27-492*v,a===0&&v<1,.17+.09*Math.sin(t*10.7+i),1-.39*v);
        flap(p,t*22+i);
      });
      propAt(fugitives,lerp(764,1543,u),lerp(924,804,u)-13*Math.abs(Math.sin(t*15)),
        a===1&&u<1,.05*Math.sin(t*12),1-.64*u);
      drift.forEach((m,i)=>{
        m.visible=a===1&&u<.98;m.material.opacity=.31*(1-u);
        place(m,715+u*666-i*51,923-u*116+i*9,.126);
      });
      const ready=.061*Math.sin(t*6);
      propAt(lead,667,871,a===2,ready-.06*signal);
      const command=a===2?signal*(1-ease(t,4.20,5.33)):0;
      lead.hinge.visible=command>.28;
      lead.hinge.rotation.z=-.085*command*Math.sin(t*4);
      leadSeam();
      propAt(waiting,667,874,a===3,-.04*check+ready*.3);
      for(let i=0;i<2;i++){
        propAt(riders[i],i===0?411:1027,i===0?824:834,a>=2,.030*Math.sin(t*4+i));
      }
      propAt(iced,773+34*check,737-58*check,a===3,.06-.28*check,lerp(.66,1.17,check));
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

