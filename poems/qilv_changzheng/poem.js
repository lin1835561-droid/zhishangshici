/* 纸上山河 · 六年级上 · 七律·长征 */
(function(){
  const ASSETS={
  "front2": "./poems/qilv_changzheng/assets/front2.webp",
  "front3": "./poems/qilv_changzheng/assets/front3.webp",
  "front4": "./poems/qilv_changzheng/assets/front4.webp",
  "front5": "./poems/qilv_changzheng/assets/front5.webp",
  "front6": "./poems/qilv_changzheng/assets/front6.webp",
  "base": "./poems/qilv_changzheng/assets/base.webp",
  "mid": "./poems/qilv_changzheng/assets/mid.webp",
  "march": "./poems/qilv_changzheng/assets/rebuild/march_trail.webp",
  "climber": "./poems/qilv_changzheng/assets/climber.webp",
  "cheer": "./poems/qilv_changzheng/assets/cheer.webp",
  "scene2": "./poems/qilv_changzheng/assets/scene2.webp",
  "scene3": "./poems/qilv_changzheng/assets/scene3.webp",
  "scene4": "./poems/qilv_changzheng/assets/scene4.webp",
  "scene5": "./poems/qilv_changzheng/assets/scene5.webp",
  "scene6": "./poems/qilv_changzheng/assets/scene6.webp"
};
  const VOICES={
  "七律·长征。毛泽东。": "./poems/qilv_changzheng/voice/title.mp3",
  "红军不怕远征难": "./poems/qilv_changzheng/voice/line1.mp3",
  "万水千山只等闲": "./poems/qilv_changzheng/voice/line2.mp3",
  "五岭逶迤腾细浪": "./poems/qilv_changzheng/voice/line3.mp3",
  "乌蒙磅礴走泥丸": "./poems/qilv_changzheng/voice/line4.mp3",
  "金沙水拍云崖暖": "./poems/qilv_changzheng/voice/line5.mp3",
  "大渡桥横铁索寒": "./poems/qilv_changzheng/voice/line6.mp3",
  "更喜岷山千里雪": "./poems/qilv_changzheng/voice/line7.mp3",
  "三军过后尽开颜": "./poems/qilv_changzheng/voice/line8.mp3",
  "红军不怕远征难，万水千山只等闲。山多水险，红军战士仍一步步向前，把艰难看作平常。": "./poems/qilv_changzheng/voice/act1.mp3",
  "五岭逶迤腾细浪。五岭连绵起伏，在红军眼里，不过像小小的波浪。": "./poems/qilv_changzheng/voice/act2.mp3",
  "乌蒙磅礴走泥丸。乌蒙山高大雄伟，战士们一步步走过，仿佛把小泥丸甩在了身后。": "./poems/qilv_changzheng/voice/act3.mp3",
  "金沙水拍云崖暖。江水拍着高崖。红军巧渡金沙江，摆脱了追兵，一个暖字写出了渡江后的欢快和振奋。": "./poems/qilv_changzheng/voice/act4.mp3",
  "大渡桥横铁索寒。冰冷的铁索横在急流上，红军战士冒险攀过泸定桥。一个寒字写出过桥的惊险与悲壮。": "./poems/qilv_changzheng/voice/act5.mp3",
  "更喜岷山千里雪，三军过后尽开颜。队伍翻过绵延的岷山雪峰，战士们终于露出了笑脸。": "./poems/qilv_changzheng/voice/act6.mp3",
  "望望群山，再看看山路上稳稳迈步的队伍。这份从容贯穿全诗。": "./poems/qilv_changzheng/voice/tour1.mp3",
  "山还是高大的真山。把它比成细浪，是说红军敢迎着艰险走。": "./poems/qilv_changzheng/voice/tour2.mp3",
  "这是比喻。在不畏困难的战士眼里，连乌蒙大山也变得小了。": "./poems/qilv_changzheng/voice/tour3.mp3",
  "江水拍打高崖。暖也写红军巧渡金沙江、摆脱追兵后的喜悦和振奋。": "./poems/qilv_changzheng/voice/tour4.mp3",
  "汹涌的江水上只剩铁索和零落的桥板。寒让人想到铁索的冰冷，也让人感到飞夺泸定桥的惊险悲壮。": "./poems/qilv_changzheng/voice/tour5.mp3",
  "三军指红军部队。雪山已经留在身后，大家松下一口气，也为克服艰难而欣喜。": "./poems/qilv_changzheng/voice/tour6.mp3"
};
  const INFO={
  "id": "qilv_changzheng",
  "title": "七律·长征",
  "author": "毛泽东",
  "seal": "毛",
  "grade": "六年级上",
  "gradeNum": 6,
  "lines": [
    "红军不怕远征难",
    "万水千山只等闲",
    "五岭逶迤腾细浪",
    "乌蒙磅礴走泥丸",
    "金沙水拍云崖暖",
    "大渡桥横铁索寒",
    "更喜岷山千里雪",
    "三军过后尽开颜"
  ]
};
  const CUES=[
  "红军不怕远征难，万水千山只等闲",
  "五岭逶迤腾细浪",
  "乌蒙磅礴走泥丸",
  "金沙水拍云崖暖",
  "大渡桥横铁索寒",
  "更喜岷山千里雪，三军过后尽开颜"
];
  const LINE_INDEX=[
  0,
  2,
  3,
  4,
  5,
  6
];
  const SAYS=[
  "红军不怕远征难，万水千山只等闲。山多水险，红军战士仍一步步向前，把艰难看作平常。",
  "五岭逶迤腾细浪。五岭连绵起伏，在红军眼里，不过像小小的波浪。",
  "乌蒙磅礴走泥丸。乌蒙山高大雄伟，战士们一步步走过，仿佛把小泥丸甩在了身后。",
  "金沙水拍云崖暖。江水拍着高崖。红军巧渡金沙江，摆脱了追兵，一个暖字写出了渡江后的欢快和振奋。",
  "大渡桥横铁索寒。冰冷的铁索横在急流上，红军战士冒险攀过泸定桥。一个寒字写出过桥的惊险与悲壮。",
  "更喜岷山千里雪，三军过后尽开颜。队伍翻过绵延的岷山雪峰，战士们终于露出了笑脸。"
];
  const STOPS=[
  [
    "act1",
    "千山万水仍前行",
    "望望群山，再看看山路上稳稳迈步的队伍。这份从容贯穿全诗。"
  ],
  [
    "act2",
    "走过五岭",
    "山还是高大的真山。把它比成细浪，是说红军敢迎着艰险走。"
  ],
  [
    "act3",
    "翻过乌蒙山",
    "这是比喻。在不畏困难的战士眼里，连乌蒙大山也变得小了。"
  ],
  [
    "act4",
    "激浪拍金沙江岸",
    "江水拍打高崖。暖也写红军巧渡金沙江、摆脱追兵后的喜悦和振奋。"
  ],
  [
    "act5",
    "铁索桥过大渡河",
    "汹涌的江水上只剩铁索和零落的桥板。寒让人想到铁索的冰冷，也让人感到飞夺泸定桥的惊险悲壮。"
  ],
  [
    "act6",
    "过了雪山露笑脸",
    "三军指红军部队。雪山已经留在身后，大家松下一口气，也为克服艰难而欣喜。"
  ]
];
  const GROUND=[
  "#52606b",
  "#8b928b",
  "#3a4c54"
];
  const PIECES={
  "march": [0,0,471,1120,301,1118],
  "wuling": [
    532,
    173,
    1004,
    399,
    768,
    392
  ],
  "wumeng": [
    1051,
    68,
    1512,
    460,
    1282,
    448
  ],
  "splash": [
    30,
    582,
    482,
    973,
    256,
    781
  ],
  "climber": [
    533,
    574,
    991,
    994,
    762,
    981
  ],
  "cheer": [
    1050,
    558,
    1507,
    984,
    1278,
    971
  ]
};
  const POINTS=[
  [
    -0.034,
    0.663,
    0.32
  ],
  [
    0.034,
    0.902,
    0.32
  ],
  [
    0.126,
    0.883,
    0.32
  ],
  [
    0.169,
    0.725,
    0.32
  ],
  [
    0.048,
    0.719,
    0.32
  ],
  [
    0.084,
    0.608,
    0.32
  ]
];
  const MID='mid';
  const VIEWS=[
    {pitch:0.097,yaw:-0.035,target:[0.361,0.741,-.08],dist:[7.36,6.42],noFit:true},
    {pitch:0.152,yaw:0.068,target:[0.399,0.841,-.08],dist:[7.03,6.09],noFit:true},
    {pitch:0.131,yaw:0.047,target:[0.449,0.832,-.08],dist:[6.69,5.75],noFit:true},
    {pitch:0.173,yaw:0.064,target:[0.474,0.767,-.08],dist:[6.36,5.42],noFit:true},
    {pitch:0.103,yaw:0.086,target:[0.406,0.764,-.08],dist:[6.04,5.10],noFit:true},
    {pitch:0.125,yaw:0.033,target:[0.426,0.718,-.08],dist:[5.72,4.78],noFit:true},
  ];
  const META={...INFO,hasTour:true,pose:VIEWS[0],
    light:{key:0xe7ded6,keyI:.92,keyPos:[-2.6,3.5,1.4],hemiSky:0xc2d0e1,hemiGnd:0x7e655b,hemiI:.91,fill:0xbccae3,fillI:.37,rim:0xeef0fb,rimI:.52}};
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
      const pose=SCENES[i].pose;
      fitCamera(pose);
      if(pose.yaw){
        const shift=pose.yaw*pose.dist[1];
        const target=baseTarget.clone();
        const position=camera.position.clone();
        position.x+=shift;
        applyPose(position,target);
      }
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
  function makeActors({T,stage,layers,paper,painted,waves,ease,lerp}){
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
    function sceneLight(x,y,w,h,c){
      const m=softOval(w,h,c,stage,4);place(m,x,y,.175);
      return m;
    }
    function tint(color,bottom='transparent'){
      const m=decoration(W,H,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,192);
        g.addColorStop(0,color);g.addColorStop(1,bottom);
        ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
      },stage,8);
      m.position.set(0,H/2,.33);
      return m;
    }
    function trail(path,color,width=.04){
      const material=new T.MeshBasicMaterial({map:painted(128,30,ctx=>{
        const g=ctx.createLinearGradient(0,0,0,30);
        g.addColorStop(0,'transparent');g.addColorStop(.50,color);g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fillRect(0,0,128,30);
      }),transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false});
      const n=36,g=new T.BufferGeometry(),positions=new T.Float32BufferAttribute(new Float32Array((n+1)*6),3);
      const idx=[],uv=[];
      for(let i=0;i<=n;i++){
        uv.push(i/n,0,i/n,1);
        if(i<n)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
      }
      g.setAttribute('position',positions);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      const mesh=new T.Mesh(g,material);mesh.frustumCulled=false;stage.add(mesh);
      return (t,amount=.8)=>{
        mesh.visible=amount>.001;if(!mesh.visible)return;
        material.opacity=amount*(.82+.14*Math.sin(t*2.2));
        for(let i=0;i<=n;i++){
          const u=i/n,nx=u*(path.length-1),j=Math.min(path.length-2,Math.floor(nx)),v=nx-j;
          const a=path[j],b=path[j+1];
          const [x,y]=pos(lerp(a[0],b[0],v),lerp(a[1],b[1],v));
          const thick=width*Math.sin(Math.PI*u)*(.78+.23*Math.sin(u*21-t*5));
          positions.setXYZ(i*2,x,y-thick,.154);
          positions.setXYZ(i*2+1,x,y+thick,.155);
        }
        positions.needsUpdate=true;
      };
    }
    function scraps(count,key,width,deep=.25){
      return Array.from({length:count},(_,i)=>model(key,width*(.82+.12*(i%4)),768,600,deep+i*.0003));
    }
    function surface(canvasKey,holder){
      const panel=paper(canvasKey,W,H,1536);
      panel.position.set(0,H/2,.021);
      holder.add(panel);
      return panel;
    }
    function shiftWater(paths,color,w=.025){
      return paths.map(points=>trail(points,color,w));
    }
    function strokes(items,t,a){
      items.forEach((fx,i)=>fx(t-.17*i,Math.max(0,a*(.77+.23*Math.cos(i+t*3)))));
    }
    function stageShift(table,target){
      table.forEach((mesh,i)=>{
        mesh.visible=i===target&&mesh.userData.amount>0;
        if(mesh.visible){
          mesh.rotation.x=-.92*(1-mesh.userData.amount);
          mesh.position.y=H/2*(.87+.13*mesh.userData.amount);
        }
      });
    }
    const panels=['scene2','scene3','scene4','scene5','scene6'].map(k=>surface(k,layers[0].holder));
    const foreground=[2,3,4,5,6].map(i=>{
      const prop=paper('front'+i,W,H,1536);
      prop.position.set(0,H/2,.258);
      stage.add(prop);
      return prop;
    });
    const troop=model('march',.175,709,842,.217);
    const climb=model('climber',.56,605,824,.213);
    climb.node.traverse(o=>{if(o.material)o.material.color.setRGB(.73,.83,.91);});
    const cheers=model('cheer',.75,806,831,.235);
    const rapids=shiftWater([[[534,630],[593,711],[648,773],[534,824],[619,890],[854,965]],[[528,768],[574,799],[507,845],[629,918],[795,983]]],
      'rgba(251,234,189,.82)',.018);
    const bright=sceneLight(1177,549,1.48,.89,'rgba(253,174,85,.62)');
    const chill=tint('rgba(35,58,87,.50)');
    return (a,t)=>{
      const enter=ease(t,.09,.74),u=ease(t,.25,5.9);
      panels.forEach(panel=>panel.userData.amount=enter);
      stageShift(panels,a-1);
      layers[1].mesh.visible=a===0;
      foreground.forEach((piece,i)=>{
        piece.visible=a===i+1;
        piece.position.y=H/2-.03*(1-enter);
      });
      const hill=a===0?[[.205,.824],[.292,.802],[.394,.772],[.473,.751],[.535,.724]]:
        [[.624,.950],[.615,.922],[.574,.893],[.531,.852],[.504,.807]];
      const q=u*(hill.length-1),i=Math.min(hill.length-2,Math.floor(q)),s=q-i;
      const trekX=1536*lerp(hill[i][0],hill[i+1][0],s);
      const trekY=1024*lerp(hill[i][1],hill[i+1][1],s);
      propAt(troop,trekX,trekY,a<=1,0,.82-.24*u);
      strokes(rapids,t,a===3?.62:0);
      propAt(climb,880,lerp(922,700,u),a===4,0,lerp(.72,.32,u));
      propAt(cheers,643+192*u,833-77*u,a===5,.091*Math.sin(t*4.2)*(1-u),.81+.19*u);
      bright.material.opacity=a===3?.71+.23*Math.sin(t*1.7):0;
      chill.material.opacity=a===4?.69:a===5?.24:0;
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

