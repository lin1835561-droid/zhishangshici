/* 纸上山河 · 独立诗模块：雪梅（四年级上 · 卢钺） */
(function(){
  const ASSETS = {};
  const VOICES = {
  "梅雪争春未肯降": "./poems/xuemei/voice/v01.mp3",
  "骚人阁笔费评章": "./poems/xuemei/voice/v02.mp3",
  "梅须逊雪三分白": "./poems/xuemei/voice/v03.mp3",
  "雪却输梅一段香": "./poems/xuemei/voice/v04.mp3",
  "雪梅宋代卢梅坡": "./poems/xuemei/voice/v05.mp3",
  "梅雪争春未肯降梅花开着雪还在下谁也不肯让谁": "./poems/xuemei/voice/v06.mp3",
  "骚人阁笔费评章诗人把笔停下来了一个白得干净一个香得好闻他判不出来": "./poems/xuemei/voice/v07.mp3",
  "梅须逊雪三分白比白梅花差雪三分不多但这三分梅认输": "./poems/xuemei/voice/v08.mp3",
  "雪却输梅一段香比香雪要全输雪再白也没有味道": "./poems/xuemei/voice/v09.mp3",
  "梅雪争春未肯降。": "./poems/xuemei/voice/v10.mp3",
  "骚人阁笔费评章。": "./poems/xuemei/voice/v11.mp3",
  "梅须逊雪三分白。": "./poems/xuemei/voice/v12.mp3",
  "雪却输梅一段香。": "./poems/xuemei/voice/v13.mp3",
  "雪梅。宋代，卢梅坡。": "./poems/xuemei/voice/v14.mp3"
};

  const META = Object.assign({
    id:'xuemei', title:'雪梅', author:'卢梅坡', seal:'梅',
    /* ★ 这一首不用 three.js，走 CSS 3D 舞台（见 7.4）。
       gotoPoem() 看到 engine:'css3d' 就切到 #xmStage，
       这一首的 build() 只是一个空壳，让主引擎的渲染循环安全跑空。 */
    engine:'css3d',
    lines:['梅雪争春未肯降','骚人阁笔费评章','梅须逊雪三分白','雪却输梅一段香'],
    /* 一景五幕：不是五个地方，是**一次评判的五个动作**
       （争 → 阁笔 → 判白 → 判香 → 评出来了）。
       第五幕是重做版给的东西：结尾要「提笔」，不能停在"判不出来"。 */
    pose:{ pitch:0.10, yaw:0.02, target:[0.16,1.02,0.02], lim:[0.86,0.92], dist:[5.6,5.2] },
    /* 窗外的散射冷光：太阳低、没有热。全诗唯一的暖光在幕二（他在屋里） */
    light:{ key:0xf6fbff, keyI:2.34, keyPos:[-1.2,5.8,2.0],
            hemiSky:0xcfe4f0, hemiGnd:0x6b7987, hemiI:0.90,
            fill:0xaec8d8, fillI:0.44, rim:0xeaf4fa, rimI:0.30 },
    hasTour:false
  }, {
    grade: "四年级上",
    gradeNum: 4
  });

  const TOUR = [
    {key:'fight', act:0, line:0, title:'谁也没让谁', sub:'梅雪争春未肯降',
     body:'先别管谁赢。看雪的那一段——梅枝从这儿钻进雪里，不见了；可它没停，又从雪的右上方钻出来，照旧开花。雪不让，梅也不认输，这就是「未肯降」。',
     cam:{tgt:[-0.02,0.94,-0.24], dist:2.90, pitch:0.10, yaw:0.04}},
    {key:'pen', act:1, line:1, title:'他写不下去了', sub:'骚人阁笔费评章',
     body:'镜头转到他背后。你看他的右手——笔还捏着，可是垂下来了，笔尖朝下。他没把笔收起来，也没搁在案上，就这么垂着。这是写到一半停住的样子。「费评章」不是客气话，是真判不出来：一个白得干净，一个香得清透。',
     cam:{tgt:[-0.94,0.96,0.20], dist:2.75, pitch:0.04, yaw:-0.10}},
    {key:'white', act:2, line:2, title:'差的就是那三分', sub:'梅须逊雪三分白',
     body:'不用听我讲，只看颜色：雪是冷白，被光一照，亮得晃眼；梅花是暖米白。差的真不多，就三分——可这三分，梅认输。这一边，雪赢了。',
     cam:{tgt:[0.38,1.16,-0.20], dist:2.55, pitch:0.06, yaw:0.12}},
    {key:'scent', act:3, line:3, title:'雪没有的东西', sub:'雪却输梅一段香',
     body:'雪再白，也没有味道。可你看那只麻雀——它从枝上探下身，把嘴尖凑到花前。一只鸟不会对着雪做这个动作。「一段」是长度，不是一点点：白，梅输三分；香，雪全输。这首诗的结论不是谁赢，是各赢一半。',
     cam:{tgt:[1.02,1.44,-0.16], dist:2.20, pitch:0.04, yaw:0.04}}
  ];

  function create(E){
    const {
      T, book, camera, scene, baseTarget,
      fitCamera, applyPose, sceneFlyDur,
      newCanvas, canvasTex, texFrom, texFromImage, shadowTexFrom,
      dotTex, rnd, nrnd, lerp, clamp,
      STILL, T_FIX, SEEK, FIGDBG, TEX_PUFF, NO_SHADOW
    } = E;


function buildXuemeiShell(){
  /* 空壳：字段给齐，让主引擎的渲染循环、actbar、朗读都能安全跑空。
     scenes 置 null 是故意的 —— startAuto / buildActbar / gotoLine 全都
     会走"这首诗没有分幕"的分支，自动推进和幕点条自动关掉，
     不会跟 CSS3D 那套自己的播放序列打架。 */
  const root=new T.Group();
  return {id:'xuemei', root,
          layers:[], spots:[], spotsMap:{}, update(){},
          scenes:null, setScene(){}, sceneIndex:()=>-1};
}

    return buildXuemeiShell();
  }

  function makeGround(E){
    const { newCanvas, rnd, nrnd } = E;
function drawGroundX(W,H){
  const c=newCanvas(W,H), x=c.getContext('2d');
  /* 关键一笔：书页底要**偏暖**（米灰），立起来的雪纸才**偏冷**。
     两边都给冷白，孩子就看不出哪是书、哪是画 —— 全糊成一块白。 */
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#e3dcc9');
  g.addColorStop(0.50,'#dbd3be');
  g.addColorStop(1,'#c9c0a8');
  x.fillStyle=g; x.fillRect(0,0,W,H);
  /* 雪面的凹：大而极淡的冷灰，整页才有起伏，不然是一张白卡纸 */
  for(let i=0;i<80;i++){
    x.fillStyle=(Math.random()<0.65)?'rgba(150,140,112,'+nrnd(0.02,0.08).toFixed(3)+')'
                                    :'rgba(255,252,240,'+nrnd(0.03,0.10).toFixed(3)+')';
    x.beginPath();
    x.arc(rnd(0,W),rnd(0,H),nrnd(W*0.05,W*0.22),0,6.2832); x.fill();
  }
  /* 风把雪吹出的横向长痕 */
  for(let i=0;i<26;i++){
    const yy=rnd(0,H);
    const lg=x.createLinearGradient(0,yy-26,0,yy+26);
    lg.addColorStop(0,'rgba(246,250,252,0)');
    lg.addColorStop(0.5,'rgba(246,250,252,'+nrnd(0.10,0.24).toFixed(3)+')');
    lg.addColorStop(1,'rgba(246,250,252,0)');
    x.fillStyle=lg; x.fillRect(0,yy-26,W,nrnd(30,70));
  }
  /* 雪粒反光 */
  for(let i=0;i<1100;i++){
    const px=rnd(0,W), py=rnd(0,H);
    x.strokeStyle=(Math.random()<0.7)?'rgba(255,255,253,'+nrnd(0.10,0.34).toFixed(3)+')'
                                     :'rgba(150,176,194,'+nrnd(0.05,0.16).toFixed(3)+')';
    x.lineWidth=nrnd(0.5,1.5);
    x.beginPath(); x.moveTo(px,py); x.lineTo(px+nrnd(-3,4),py+nrnd(-1.5,1.5)); x.stroke();
  }
  /* 纸的帘纹：让它还是"一页纸"，不是一块雪地贴图 */
  x.strokeStyle='rgba(120,130,120,.045)';
  for(let y=0;y<H;y+=rnd(2.4,4.6)){
    x.lineWidth=rnd(0.6,1.4);
    x.beginPath(); x.moveTo(0,y); x.lineTo(W,y+nrnd(-1,1)); x.stroke();
  }
  return c;
}
    return drawGroundX;
  }

  window.__ZSSR_REGISTER__("xuemei", {
    id: "xuemei",
    meta: META,
    tour: TOUR,
    assets: ASSETS,
    voices: VOICES,
    build: create,
    makeGround: makeGround
  });
})();
