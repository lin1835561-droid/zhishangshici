/* 纸上山河 · 三年级下 · 滁州西涧 */
(function(){
  const ASSETS={
  "base": "./poems/chuzhouxijian/assets/base.webp",
  "mid": "./poems/chuzhouxijian/assets/mid.webp",
  "grass": "./poems/chuzhouxijian/assets/grass.webp",
  "boat": "./poems/chuzhouxijian/assets/boat.webp",
  "oriole_body": "./poems/chuzhouxijian/assets/oriole_body.webp",
  "oriole_head": "./poems/chuzhouxijian/assets/oriole_head.webp",
  "oriole_wing": "./poems/chuzhouxijian/assets/oriole_wing.webp"
};
  const VOICES={
  "滁州西涧。韦应物。": "./poems/chuzhouxijian/voice/title.mp3",
  "独怜幽草涧边生": "./poems/chuzhouxijian/voice/line1.mp3",
  "上有黄鹂深树鸣": "./poems/chuzhouxijian/voice/line2.mp3",
  "春潮带雨晚来急": "./poems/chuzhouxijian/voice/line3.mp3",
  "野渡无人舟自横": "./poems/chuzhouxijian/voice/line4.mp3",
  "独怜幽草涧边生。溪边的小草一丛丛钻出地面。": "./poems/chuzhouxijian/voice/act1.mp3",
  "上有黄鹂深树鸣。树叶里探出一只黄鹂，唱起歌来。": "./poems/chuzhouxijian/voice/act2.mp3",
  "春潮带雨晚来急。傍晚下起雨，溪水一下子冲得好快。": "./poems/chuzhouxijian/voice/act3.mp3",
  "野渡无人舟自横。没有人划船，空船被水推得横过来。": "./poems/chuzhouxijian/voice/act4.mp3",
  "看湿石头旁边，一丛丛小草探出嫩绿的尖。": "./poems/chuzhouxijian/voice/tour1.mp3",
  "树叶后头露出黄黄的小脑袋，听，小鸟叫了。": "./poems/chuzhouxijian/voice/tour2.mp3",
  "雨点越落越密，溪水也越涨越高，浪头急急地往前冲。": "./poems/chuzhouxijian/voice/tour3.mp3",
  "渡口一个人也没有。水推着空船转过来，横在溪水上轻轻晃。": "./poems/chuzhouxijian/voice/tour4.mp3"
};
  const INFO={
  "id": "chuzhouxijian",
  "grade": "三年级下",
  "gradeNum": 3,
  "title": "滁州西涧",
  "author": "韦应物",
  "seal": "韦",
  "lines": [
    "独怜幽草涧边生",
    "上有黄鹂深树鸣",
    "春潮带雨晚来急",
    "野渡无人舟自横"
  ]
};
  const SAYS=[
  "独怜幽草涧边生。溪边的小草一丛丛钻出地面。",
  "上有黄鹂深树鸣。树叶里探出一只黄鹂，唱起歌来。",
  "春潮带雨晚来急。傍晚下起雨，溪水一下子冲得好快。",
  "野渡无人舟自横。没有人划船，空船被水推得横过来。"
];
  const STOPS=[
  [
    "grass",
    "溪边小草冒出来",
    "看湿石头旁边，一丛丛小草探出嫩绿的尖。"
  ],
  [
    "bird",
    "树冠里有黄鹂",
    "树叶后头露出黄黄的小脑袋，听，小鸟叫了。"
  ],
  [
    "torrent",
    "下雨后水变急",
    "雨点越落越密，溪水也越涨越高，浪头急急地往前冲。"
  ],
  [
    "boat",
    "空船自己横过来",
    "渡口一个人也没有。水推着空船转过来，横在溪水上轻轻晃。"
  ]
];
  const LINE_ORDER=[
  0,
  1,
  2,
  3
];
  const PIECES={
    grass:[101, 586, 570, 964, 335, 961],
    boat:[747, 559, 1499, 868, 1123, 865],
    oriole_body:[96, 672, 539, 970, 372, 954],
    oriole_head:[416, 596, 638, 745, 490, 683],
    oriole_wing:[162, 688, 506, 903, 409, 744],
  };
  const MID='mid',GROUND=["#97a472", "#7da886", "#6b9e91"];
  const POINTS=[[-0.57, 0.49, 0.32], [0.44, 1.38, 0.36], [0.48, 0.59, 0.35], [0.81, 0.62, 0.36]];
  const VIEWS=[
    {pitch:0.137,yaw:0,target:[0.03,0.82,-.08],dist:[5.78,4.88],noFit:true},
    {pitch:0.126,yaw:0,target:[0.22,0.8,-.08],dist:[5.33,4.46],noFit:true},
    {pitch:0.118,yaw:0,target:[0.4,0.73,-.08],dist:[4.98,4.09],noFit:true},
    {pitch:0.112,yaw:0,target:[0.56,0.73,-.08],dist:[4.63,3.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xffe7b6,keyI:1,keyPos:[-1,3.8,2.3],hemiSky:0xddeef8,
      hemiGnd:0x6e876e,hemiI:1,fill:0xedf1de,fillI:.49,rim:0xffe3ad,rimI:.41}};
  const SCENES=VIEWS.map((pose,i)=>({name:META.lines[LINE_ORDER[i]],line:LINE_ORDER[i],
    dur:[6.15,6.25,6.15,6.25][i],say:SAYS[i],pose}));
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
  function makeActors({T,stage,paper,painted,waves,ease,clamp,lerp}){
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
    function icon(w,h,text,color,parent=stage,order=6){
      return decoration(w,h,ctx=>{
        ctx.font='600 125px "Microsoft YaHei", sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=color;
        ctx.strokeStyle='rgba(69,52,33,.42)';ctx.lineWidth=4;
        ctx.strokeText(text,96,103);ctx.fillText(text,96,103);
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
    const grass=[[68,839],[177,797],[322,838],[377,772],[474,890],[565,835],[230,932],[603,784]].map(
      ([x,y],i)=>{
        const r=group(x,y,.096+i*.003);
        joint(r,'grass',.00081+(i%3)*.00014,...PIECES.grass.slice(4),.01);
        return r;
      });
    const song=group(992,310,.154);
    const oriole=PIECES.oriole_body.slice(4);
    const wing=joint(song,'oriole_wing',.00086,...oriole,-.025);
    const head=joint(song,'oriole_head',.00086,...oriole,-.019);
    joint(song,'oriole_body',.00086,...oriole,.009);
    const notes=Array.from({length:5},()=>icon(.094,.129,'♪','#fff1a6'));
    const rain=rainLines(185);
    const dusk=decoration(W,H,ctx=>{ctx.fillStyle='rgba(49,68,101,.58)';ctx.fillRect(0,0,192,192);},stage,2);
    dusk.position.set(0,H/2,.067);
    const current=waves(stage,'rgba(179,241,232,.61)');
    const stream=waves(stage,'rgba(225,251,230,.83)');
    const flood=Array.from({length:5},()=>decoration(.97,.37,ctx=>{
      const g=ctx.createLinearGradient(9,0,182,0);
      g.addColorStop(0,'transparent');g.addColorStop(.25,'#7ddbd2');g.addColorStop(.55,'#b4ece3');
      g.addColorStop(.78,'#f1f8de');g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.beginPath();
      ctx.moveTo(3,140);ctx.bezierCurveTo(44,116,69,57,86,49);
      ctx.bezierCurveTo(111,34,127,81,146,104);ctx.quadraticCurveTo(158,119,191,134);
      ctx.bezierCurveTo(147,131,117,107,105,91);ctx.bezierCurveTo(72,58,51,133,3,140);ctx.fill();
    },stage,4));
    const boat=group(1077,710,.17);
    joint(boat,'boat',.00114,...PIECES.boat.slice(4),0);
    const ripple=softOval(.83,.14,'rgba(185,240,227,.79)',boat,2);
    ripple.position.set(0,-.027,-.036);
    return (act,t)=>{
      grass.forEach((g,i)=>{
        const u=act===0?ease(t,.12+i*.24,1.46+i*.24):1;
        g.scale.y=Math.max(.006,u);
        g.rotation.z=.065*Math.sin(t*2.1+i)*u;
      });
      const appear=act===1?ease(t,.20,1.85):0;
      song.visible=act===1&&appear>.004;
      place(song,978,lerp(264,387,appear),.154);
      song.scale.setScalar(lerp(.48,1,appear));
      song.rotation.z=.037*Math.sin(t*8);
      wing.rotation.z=.062*Math.sin(t*14);
      head.rotation.z=.11*Math.sin(t*15)*appear;
      notes.forEach((m,i)=>{
        const u=((t-.65-i*.38)*.62%1+1)%1;
        m.visible=act===1&&t>1.2+i*.38;
        place(m,1092+u*194,289-u*91+19*Math.sin(i*2),.239);
        m.material.opacity=Math.sin(Math.PI*u);
      });
      const grow=act===2?ease(t,.18,2.44):0;
      dusk.material.opacity=act===2?.28+.7*grow:act===3?.52:0;
      rain(t,act===2?.18+.53*grow:act===3?.18:0);
      current(t,act===2?.33+.31*grow:.25,.31);
      stream(t*(act===2?3.5:1.1),act===2?grow*.86:act===3?.20:0,.64);
      flood.forEach((r,i)=>{
        const phase=(t*(.44+grow*.43)+i*.25)%1;
        r.visible=act===2&&grow>.004;
        place(r,480+phase*707,533+phase*388+(i%3)*28,.16+i*.009);
        r.scale.setScalar(.66+.58*phase);
        r.material.opacity=Math.sin(phase*Math.PI)*grow*.86;
      });
      const turn=act===3?ease(t,.18,3.85):0;
      boat.visible=act===3;
      place(boat,lerp(1272,985,turn)+15*Math.sin(t*2.03),lerp(660,791,turn)+7*Math.sin(t*2.14),.177);
      boat.rotation.y=lerp(1.14,.09,turn)+.126*Math.sin(t*2.46);
      boat.rotation.z=.052*Math.sin(t*2.83);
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

