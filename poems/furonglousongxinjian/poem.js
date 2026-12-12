/* 纸上山河 · 四年级下 · 芙蓉楼送辛渐 */
(function(){
  const ASSETS={
  "base": "./poems/furonglousongxinjian/assets/base.webp",
  "mid": "./poems/furonglousongxinjian/assets/mid.webp",
  "traveler": "./poems/furonglousongxinjian/assets/traveler.webp",
  "boat": "./poems/furonglousongxinjian/assets/boat.webp",
  "sender": "./poems/furonglousongxinjian/assets/sender.webp"
};
  const VOICES={
  "芙蓉楼送辛渐。王昌龄。": "./poems/furonglousongxinjian/voice/title.mp3",
  "寒雨连江夜入吴": "./poems/furonglousongxinjian/voice/line1.mp3",
  "平明送客楚山孤": "./poems/furonglousongxinjian/voice/line2.mp3",
  "洛阳亲友如相问": "./poems/furonglousongxinjian/voice/line3.mp3",
  "一片冰心在玉壶": "./poems/furonglousongxinjian/voice/line4.mp3",
  "寒雨连江夜入吴。冷雨下了一夜，江水和天空都雾蒙蒙的。": "./poems/furonglousongxinjian/voice/act1.mp3",
  "平明送客楚山孤。天刚亮，朋友向船走去，远处只剩一座山。": "./poems/furonglousongxinjian/voice/act2.mp3",
  "洛阳亲友如相问。朋友回头听，王昌龄有一句话要他捎回去。": "./poems/furonglousongxinjian/voice/act3.mp3",
  "一片冰心在玉壶。请告诉他们，我的心像玉壶里的冰一样晶莹清白。": "./poems/furonglousongxinjian/voice/act4.mp3",
  "雨丝从江对岸一直落到楼前，楼檐下还滴着水。": "./poems/furonglousongxinjian/voice/tour1.mp3",
  "一个人在岸上停着，另一个慢慢走近船。": "./poems/furonglousongxinjian/voice/tour2.mp3",
  "朋友停下脚，转身听岸上的人抬手叮嘱。": "./poems/furonglousongxinjian/voice/tour3.mp3",
  "王昌龄拱手告别。他请朋友捎句话，自己的心像玉壶里的冰一样，晶莹而清白。这句话是在比喻他的为人。": "./poems/furonglousongxinjian/voice/tour4.mp3"
};
  const INFO={
  "id": "furonglousongxinjian",
  "title": "芙蓉楼送辛渐",
  "author": "王昌龄",
  "seal": "王",
  "grade": "四年级下",
  "gradeNum": 4,
  "lines": [
    "寒雨连江夜入吴",
    "平明送客楚山孤",
    "洛阳亲友如相问",
    "一片冰心在玉壶"
  ]
};
  const CUES=[
  "寒雨连江夜入吴",
  "平明送客楚山孤",
  "洛阳亲友如相问",
  "一片冰心在玉壶"
];
  const LINE_INDEX=[
  0,
  1,
  2,
  3
];
  const SAYS=[
  "寒雨连江夜入吴。冷雨下了一夜，江水和天空都雾蒙蒙的。",
  "平明送客楚山孤。天刚亮，朋友向船走去，远处只剩一座山。",
  "洛阳亲友如相问。朋友回头听，王昌龄有一句话要他捎回去。",
  "一片冰心在玉壶。请告诉他们，我的心像玉壶里的冰一样晶莹清白。"
];
  const STOPS=[
  [
    "act0",
    "冷雨落在大江上",
    "雨丝从江对岸一直落到楼前，楼檐下还滴着水。"
  ],
  [
    "act1",
    "天亮了，送朋友到江边",
    "一个人在岸上停着，另一个慢慢走近船。"
  ],
  [
    "act2",
    "上船前还有话说",
    "朋友停下脚，转身听岸上的人抬手叮嘱。"
  ],
  [
    "act3",
    "冰心比的是清白的心",
    "王昌龄拱手告别。他请朋友捎句话，自己的心像玉壶里的冰一样，晶莹而清白。这句话是在比喻他的为人。"
  ]
];
  const GROUND=[
  "#78898d",
  "#627d87",
  "#4b6672"
];
  const PIECES={
  "traveler": [
    628,
    21,
    905,
    483,
    766,
    464
  ],
  "boat": [
    1046,
    204,
    1487,
    358,
    1266,
    351
  ],
  "sender": [0,0,427,1100,209,1098]
};
  const POINTS=[
  [
    0.078,
    0.743,
    0.34
  ],
  [
    0.1,
    0.466,
    0.34
  ],
  [
    -0.137,
    0.5,
    0.34
  ],
  [
    0.02,
    0.719,
    0.34
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.129,yaw:0,target:[0.303,0.840,-.08],dist:[6.04,5.16],noFit:true},
    {pitch:0.122,yaw:0,target:[0.346,0.731,-.08],dist:[5.71,4.83],noFit:true},
    {pitch:0.115,yaw:0,target:[0.276,0.744,-.08],dist:[5.39,4.51],noFit:true},
    {pitch:0.108,yaw:0,target:[0.377,0.832,-.08],dist:[5.08,4.20],noFit:true},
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
function makeActors({T,stage,paper,painted,waves,ease,lerp,E}){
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
    function rainLines(count=162){
      const g=new T.BufferGeometry();
      const posBuffer=new T.Float32BufferAttribute(new Float32Array(count*6),3);
      g.setAttribute('position',posBuffer);
      const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcde9ec,transparent:true,depthWrite:false}));
      m.renderOrder=4;m.frustumCulled=false;stage.add(m);
      return (t,strength)=>{
        m.visible=strength>.002;
        if(!m.visible)return;
        m.material.opacity=strength;
        for(let i=0;i<count;i++){
          const phase=(i*.618033+t*.048)%1;
          const x=-1.52+phase*3.06;
          const v=((i*.382-t*(.40+(i%9)*.016))%1+1)%1;
          const y=.16+v*1.87;
          const len=.031+(i%7)*.014;
          posBuffer.setXYZ(i*2,x,y,.230);posBuffer.setXYZ(i*2+1,x-.30*len,y-len,.231);
        }
        posBuffer.needsUpdate=true;
      };
    }
    function shadow(root,w,opacity=.57){
      const m=softOval(w,.124,'rgba(24,21,24,.59)',root,0);
      m.position.set(0,-.017,-.021);
      m.material.opacity=opacity;
      return m;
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
    function gradeWash(color){
      const p=decoration(W*1.01,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,9);
      p.position.set(0,H/2,.29);
      return p;
    }
    const sender=model('sender',.28,512,799,.125);
    const guest=model('traveler',.35,668,796,.130);
    const boat=model('boat',.78,1110,888,.145);
    const rain=rainLines(181),night=gradeWash('rgba(29,51,78,.85)'),day=gradeWash('rgba(251,226,173,.37)');
    const mist=dust(5,'rgba(206,229,226,.61)');
    const wake=waves(stage,'rgba(199,239,226,.56)');
    shadow(sender.node,.14);shadow(guest.node,.14);
    return (a,t)=>{
      const morning=a===1?ease(t,.1,2.44):a===0?0:1;
      night.material.opacity=.66*(1-morning);day.material.opacity=.54*morning;
      rain(t,a===0?.54:a===1?.27*(1-morning):0);
      const walk=ease(t,.35,4.8),stop=ease(t,.28,1.17);
      const approach=ease(t,1.96,2.85),step=ease(t,2.86,3.78),leave=ease(t,3.81,6.2);
      const bx=1001+410*leave*(a===3),by=859-107*leave*(a===3)+2.8*Math.sin(t*3.1)*leave;
      propAt(sender,a>=2?510+13*stop:510,805,a>0,.013*Math.sin(Math.PI*ease(t,.5,3.3)));
      propAt(guest,a===1?lerp(601,730,walk):a===3?lerp(lerp(730,814,approach),bx-53,step):730,
        a===1?802-12*walk:a===3?lerp(791-6*approach,by-37,step)-6*Math.sin(Math.PI*step):791,a>0,
        a===1?-.018*Math.sin(t*8):0,1-(a===3?.42*leave:0));
      guest.node.scale.x*=(a===2||a===3&&step<.55)?-1:1;
      propAt(boat,bx,by,a>=1,.018*Math.sin(t*3.1)*leave,1-(a===3?.42*leave:0));
      mist.forEach((m,i)=>{
        m.visible=a<2;m.material.opacity=.20*(1-morning);
        place(m,591+i*165+80*Math.sin(t*.45+i),608+(i%3)*64,.133);
      });
      wake(t,a===0?.23:a===3?.29:.21,.34);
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

