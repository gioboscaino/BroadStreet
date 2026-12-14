const S=R.S, H=R.H, P=R.P, FX=200;
const CLK={bottega1:['orologio1',207,330,34],bottega2:['orologio2',190,330,32],birreria2:['orologio3',315,600,40],birreria1:['orologio4',260,560,38],pub1:['orologio5',300,330,20]};
const PERS={"kit1": {"w": 93, "h": 349, "cx": 41.0}, "kit2": {"w": 179, "h": 336, "cx": 116.5}, "kit3": {"w": 166, "h": 219, "cx": 77.5}, "tom1": {"w": 117, "h": 409, "cx": 51.0}, "tom2": {"w": 194, "h": 347, "cx": 112.0}, "tom3": {"w": 203, "h": 321, "cx": 52.0}, "tom4": {"w": 203, "h": 321, "cx": 52.0}, "tom_c1": {"w": 698, "h": 1307, "cx": 298.0}, "tom_c2": {"w": 711, "h": 1314, "cx": 321.0}};
// Casa Carter: the room painting (2816x1408 in its own pixels) sits to the right of the street; its floor row 1300 is at GROUND
const SEAT=[1405,1236], RS=165/650, RX0=Math.round(3456*1.4)+600, RY=Math.round(700-1300*RS), RW=Math.round(2816*RS), RH=Math.round(1408*RS), CASA_PORTA=Math.round(RX0+302*RS), CASA_STRADA=963;
const GROUND=700, TALL=165, C=TALL/(H*S), SC=1.4, W=Math.round(3456*SC), BASE=GROUND-35, OY=Math.round(BASE-880*SC), ZMIN=BASE+22, ZMAX=Math.round(1135*SC+OY)-15, PQ={"F": 0.3, "s": 0.1064, "foot": [154.5, 374.4], "hole": [114.86999999999999, 87.89999999999999], "spout": [243.6, 205.2], "w": 317, "h": 375, "mw": 318, "mh": 72, "mhole": [284.46, 30.45]}, BAR=[107,160], DANNY_LINES=['Un penny, signorina, e le dico chi è passato stamattina.','Io qui vedo tutti. Quelli della pompa li conosco per nome.','Senza penny la scopa lavora e la bocca riposa.'];

class Street extends Phaser.Scene{
  preload(){for(const [k,e] of ELIZA_PEZZI)this.load.image(k,'img/eliza/'+k+'.'+e); this.load.image('broad_street','img/broad_street.jpg'); this.load.image('casa_carter','img/casa_carter.jpg'); this.load.image('casa_gamba_tavolo','img/casa_gamba_tavolo.png'); this.load.image('casa_tazza_via','img/casa_tazza_via.png'); for(const k in PERS)this.load.image(k,'img/'+k+'.webp');
    for(const k in OB)this.load.image(k,'img/'+k+'.png'); for(const k of ['danny1','danny4'])this.load.image(k,'img/'+k+'.webp'); this.load.image('barile','img/barile.webp'); this.load.image('pompa2','img/pompa2.webp'); this.load.image('maniglia2','img/maniglia2.webp'); for(let i=1;i<=3;i++)this.load.image('j_tubo'+i,'img/tubo'+i+'.webp'); for(const k of ['bollitore','seduta','sorso'])this.load.image('j_'+k,'img/eliza/j_'+k+'.png');}
  create(){
    // ---- the street: one painted scene; lamps and pump are cut out of it so Eliza can pass behind them
    const cam=this.cameras.main; cam.setBackgroundColor('#e3d6bb'); this.clocks=[]; this.obs=[];
    this.add.image(0,OY,'broad_street').setOrigin(0).setScale(SC).setDepth(-3000);
    for(const k in OB){const o=OB[k]; this.add.image(o.x*SC,o.y*SC+OY,k).setOrigin(0).setScale(SC).setDepth(o.base*SC+OY);}
    { // water from the painted pump: drawn in code only while someone pumps
      const Q=PQ, k=Q.s*SC/Q.F, x=2318*SC, y=985*SC+OY;   // pump drawn in pieces: column + moving handle
      this.add.image(x,y,'pompa2').setOrigin(Q.foot[0]/Q.w,Q.foot[1]/Q.h).setScale(k).setDepth(y);
      this.handle=this.add.image(x+(Q.hole[0]-Q.foot[0])*k,y+(Q.hole[1]-Q.foot[1])*k,'maniglia2').setOrigin(Q.mhole[0]/Q.mw,Q.mhole[1]/Q.mh).setScale(k*.58,k*.8).setDepth(y+.2).setAngle(14);
      this.pump={x,y,sx:x+(Q.spout[0]-Q.foot[0])*k,sy:y+(Q.spout[1]-Q.foot[1])*k,flow:0,ph:0,g:this.add.graphics().setDepth(y+.1)};
      this.obs.push({x,w:26,top:y-500,gy:y});
      this.pumpHint=framed(this,x,y-200,'E: usa').setDepth(5000).setVisible(false);}
    { // street name plates on the two corner houses (the painting has them blank)
      const plate=(x0,y0,x1,y1,txt)=>{ // every plate the same size and lettering, centred on the painted one
        const cx=(x0+x1)/2*SC, cy=(y0+y1)/2*SC+OY, w=64*SC, h=25*SC, g=this.add.graphics().setDepth(-2900);
        g.fillStyle(0xf1e8d2).fillRect(cx-w/2,cy-h/2,w,h); g.lineStyle(2,0x2a2018).strokeRect(cx-w/2,cy-h/2,w,h); g.lineStyle(1,0x2a2018).strokeRect(cx-w/2+3,cy-h/2+3,w-6,h-6);
        this.add.text(cx,cy+1,txt,{fontFamily:'Georgia, "Times New Roman", serif',fontSize:'15px',color:'#1e1712',fontStyle:'bold'}).setOrigin(.5).setResolution(3).setDepth(-2899);};
      plate(1361,644,1420,667,'BROAD ST.'); plate(2088,644,2147,667,'BROAD ST.');
      { // the pub's name, painted on its blank fascia
        const cx=(1350+1434)/2*SC, cy=(706+729)/2*SC+OY, tx=this.add.text(cx,cy,'THE GRAPES',{fontFamily:'Georgia, "Times New Roman", serif',fontSize:'26px',color:'#efe3c8',fontStyle:'bold',stroke:'#2a2018',strokeThickness:3}).setOrigin(.5).setResolution(3).setDepth(-2899);
        tx.setScale(Math.min((1434-1350)*SC*.86/tx.width,(729-706)*SC*.7/tx.height));}
      // Cambridge Street plates on the side walls of the two corner houses, drawn in perspective
      const side=(key,ax,ay,ah,bx,by,bh,txt)=>{const R=3, X0=Math.min(ax,bx)*SC, Y0=Math.min(ay,by)*SC+OY, Wd=Math.abs(bx-ax)*SC, Hd=(Math.max(ay+ah,by+bh)-Math.min(ay,by))*SC;
        const ct=this.textures.createCanvas(key,Math.ceil(Wd*R)+4,Math.ceil(Hd*R)+4), c=ct.getContext(), P=(x,y)=>[(x*SC-X0)*R+2,(y*SC+OY-Y0)*R+2];
        const q=[P(ax,ay),P(bx,by),P(bx,by+bh),P(ax,ay+ah)];
        c.beginPath(); q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fillStyle='#f1e8d2'; c.fill(); c.lineWidth=R*1.2; c.strokeStyle='#2a2018'; c.stroke();
        const W0=200,H0=24; c.save(); c.setTransform((q[1][0]-q[0][0])/W0,(q[1][1]-q[0][1])/W0,0,((q[3][1]-q[0][1])+(q[2][1]-q[1][1]))/2/H0,q[0][0],q[0][1]);
        c.fillStyle='#1e1712'; c.font='bold 15px Georgia, serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,W0/2,H0/2+1,W0-16); c.restore(); ct.refresh();
        this.add.image(X0-2/R,Y0-2/R,key).setOrigin(0).setScale(1/R).setDepth(-2899);};
      // side('targaS',...) / side('targaD',...): Cambridge Street plates, waiting for blank plates painted in the background
      // St Luke's clock: the painted face gets real hands showing the game time
      { const cx=1807*SC, cy=586*SC+OY, r=12*SC, g=this.add.graphics().setDepth(-2899); g.fillStyle(0xf1e8d2).fillCircle(cx,cy,r); g.lineStyle(1.5,0x2a2018).strokeCircle(cx,cy,r);
        this.clockFace(cx,cy,r*.95,-2898);}}
    { // Danny Flynn on the corner of Cambridge Street
      const x=1530*SC, y=GROUND+40, st={fontFamily:'IM Fell English, Georgia, serif',fontSize:'20px',color:'#2a2018',backgroundColor:'rgba(239,227,200,.92)',padding:{x:8,y:4},wordWrap:{width:300}};
      this.danny={x,y,img:this.add.image(x,y,'danny1').setDepth(y),t:0,line:0,say:0,
        hint:framed(this,x,y-170,'E: parla').setDepth(5000).setVisible(false),
        bubble:this.add.text(x,y-175,'',st).setOrigin(.5,1).setDepth(5001).setVisible(false)};}
    { // puddles painted in the road (painting coordinates: centre and half sizes); the pump's puddle is added while it is wet
      this.puddles=[[230,1080,100,22,0x433425],[1210,1047,150,16,0x726153],[1990,1047,110,22,0x7f6e5f],[3120,1052,100,22,0x695947]].map(([x,y,rx,ry,c])=>({x:x*SC,y:y*SC+OY,rx:rx*SC,ry:ry*SC,c}));
      this.drops=[]; this.rings=[]; this.splashG=this.add.graphics(); this.lastStep=0;}
    { // barrel against the wall under the drainpipe of the baker's house: the way up to the roofs
      const bx=652, bh=80, im=this.add.image(bx,GROUND,'barile').setOrigin(.5,1).setDisplaySize(bh*BAR[0]/BAR[1],bh).setDepth(GROUND-.5);
      this.obs.push({x:bx,w:bh*BAR[0]/BAR[1]*.85,top:GROUND-bh+6,gy:GROUND});
      const R=v=>Math.round(v);
      const baker={x0:R(434*SC),x1:R(712*SC),y:R(503*SC+OY)}, tall={x0:R(12*SC),x1:R(416*SC),y:R(401*SC+OY)}, right={x0:R(738*SC),x1:R(1205*SC),y:R(403*SC+OY)};   // gutters of the roofs
      this.roofs=[baker,tall,right];
      this.pipes=[ // painted drainpipes: from where she grabs them (bottom) to the roof they lead to (top)
        {x:R(443*SC), bot:GROUND-bh+6, botRoof:null, top:baker, side:1},     // baker's pipe: from the barrel to the baker's roof
        {x:R(407*SC), bot:baker.y, botRoof:baker, top:tall, side:-1},       // tall house's pipe: from the baker's roof to the higher roof on the left
        {x:R(724*SC), bot:baker.y, botRoof:baker, top:right, side:1}];      // short pipe: from the baker's roof to the higher roof on the right
      this.pipeHint=framed(this,bx,GROUND-bh-180,'E: arrampicati').setDepth(5000).setVisible(false);}
    // ---- Casa Carter
    this.add.image(RX0,RY,'casa_carter').setOrigin(0).setDisplaySize(RW,RH).setDepth(-3000);
    const npc=(id,ox,keys,hgt,face)=>{const n={id,x:Math.round(RX0+ox*RS),y:GROUND+12,keys,face,img:this.add.image(0,0,keys[0]).setDepth(GROUND+12)};
      n.s=hgt/PERS[keys[0]].h; n.hint=framed(this,n.x,n.y-hgt-12,'E: parla').setDepth(5000).setVisible(false); this.npcs.push(n); return n;};
    this.npcs=[]; npc('tom',1730,['tom1','tom1'],186,-1); npc('kit',2330,['kit1','kit2'],132,-1);
    // the tin mug on the table: this patch hides it while Tom is holding it
    {const F=RW/1800; this.mugGone=this.add.image(RX0+782*F,RY+544*F,'casa_tazza_via').setOrigin(0).setDisplaySize(92*F,60*F).setDepth(-2999).setVisible(false);}
    this.casaSt={seduto:false,bevuto:false};
    // the table's front leg, cut from the painting, so seated Tom's far foot goes behind it
    this.add.image(RX0+1346*RS,RY+960*RS,'casa_gamba_tavolo').setOrigin(0).setDisplaySize(38*RS,276*RS).setDepth(Math.round(RY+SEAT[1]*RS)+.5);
    this.marble=this.add.graphics().setDepth(GROUND+13); this.steamG=this.add.graphics().setDepth(-2990);
    this.doorHint=framed(this,0,0,'').setDepth(5000).setVisible(false);
    // place names: shown at the top of the screen when Eliza enters a stretch of street
    this.places=[{name:'Broad Street',x0:0,x1:1500*SC},{name:'Cambridge Street',x0:1560*SC,x1:2010*SC},{name:'Broad Street',x0:2060*SC,x1:W},{name:'Casa Carter',x0:RX0,x1:RX0+RW}];
    this.placeNow=-1;
    this.placeTxt=this.add.text(640,46,'',{fontFamily:'"IM Fell English", Georgia, serif',fontSize:'34px',fontStyle:'italic',color:'#2a2018',stroke:'#efe3c8',strokeThickness:6})
      .setOrigin(.5).setScrollFactor(0).setDepth(9000).setAlpha(0);
    const part=(key,p,tint)=>{const s=this.add.image(((p.x+p.px)-FX)*S,((p.y+p.py)-H)*S,key).setOrigin(p.px/p.w,p.py/p.h);if(tint)s.setTint(tint);s.setData('y0',s.y);return s;};
    const flat=(key,x,y)=>{const s=this.add.image((x-FX)*S,(y-H)*S,key).setOrigin(0);s.setData('x0',s.x).setData('y0',s.y);return s;};
    this.armf=part('arm',P.armf,0x857b6e);
    this.armbf=part('armb',P.armbf,0x857b6e);
    const shin=(key,q,tint)=>{const s=this.add.image(0,0,key).setOrigin(q.px/q.w,0);if(tint)s.setTint(tint);return s;};
    this.legf=shin('legf',P.kneeF,0x958b80);
    this.legn=shin('legn',P.kneeN);
    this.sk=R.slices.map((y,i)=>flat('sk'+i,0,y));
    this.top=flat('top',0,0);
    this.arm=part('arm',P.arm);
    this.armb=part('armb',P.armb);
    this.shawl=flat('shawl',0,0);
    this.flap=part('flap',P.flap);
    this.e=this.add.container(900,GROUND,[this.armf,this.armbf,this.legf,this.legn,...this.sk,this.top,this.arm,this.armb,this.shawl,this.flap]).setScale(C).setDepth(5);
    this.jp=this.add.image(0,0,'j_salita').setVisible(false).setDepth(5); this.PS=(TALL/1190)/JI.salita.f;
    this.dir=-1; this.phase=0; this.t=0; this.amp=0; this.runA=0; this.vy=0; this.air=false; this.airA=0; this.land=0;
    cam.setBounds(0,OY,W,Math.round(1152*SC)); this.zooms=[1.1,.9,.6]; this.zi=1; cam.setZoom(this.zooms[1]); cam.setRoundPixels(false);
    cam.startFollow(this.e,false,.09,.06);
    this.k=this.input.keyboard.addKeys('A,D,W,S,E,Q,TAB,ESC,ENTER,ONE,TWO,THREE,FOUR,LEFT,RIGHT,UP,DOWN,SHIFT,SPACE,Z'); this.input.keyboard.addCapture('TAB,SPACE,UP,DOWN'); this.gy=GROUND; this.ds=1; this.loc='strada'; this.xmin=70; this.xmax=W-70; this.zmin=ZMIN; this.zmax=ZMAX;
    this.spots=SPOTS(this).concat(SPOTS_CASA(this)); this.buildUI();
  }
  clockFace(x,cy,R,d,square){ // ticks drawn on the blank face; hands redrawn every frame with the game time
    const g=this.add.graphics().setDepth(d), ink=0x2a2018;
    for(let h=0;h<12;h++){const a=h/12*Math.PI*2, r1=R*.92, r2=h%3===0?R*.7:R*.8; g.lineStyle(h%3===0?Math.max(2,R*.08):Math.max(1.2,R*.045),ink);
      g.lineBetween(x+Math.sin(a)*r1,cy-Math.cos(a)*r1,x+Math.sin(a)*r2,cy-Math.cos(a)*r2);}
    this.clocks.push({x,cy,R,hands:this.add.graphics().setDepth(d+.1)});}
  houseClock(k,left,s){const c=CLK[k]; if(!c)return; const cx=left+c[1]*s;
    if(Math.abs(cx-3150)<1200||this.clocks.some(o=>Math.abs(o.x-cx)<2200))return;   // few clocks, far apart, none next to the crossroad (St Luke is there)
    this.shopClock(c[0],cx,BASE+2-c[2]*s,c[3],-1980);}
  shopClock(k,x,y,size,d){ // a framed clock from the sheet; (x,y) = centre of the face, size = face radius in the world
    const I=OR[k], s=size/I.r; this.add.image(x,y,k).setOrigin(I.fx/I.w,I.fy/I.h).setScale(s).setDepth(d);
    this.clockFace(x,y,size*.97,d+.05);}

  setLoc(loc,instant){const cam=this.cameras.main, go=()=>{
      this.loc=loc; this.onRoof=null; this.climb=null; this.air=false; this.vy=0;
      if(loc==='casa'){this.xmin=RX0+51; this.xmax=RX0+RW-35; this.zmin=Math.round(RY+1280*RS); this.zmax=Math.round(RY+1392*RS);
        cam.setBounds(RX0,RY,RW,RH); cam.setZoom(2); if(!instant){this.e.x=CASA_PORTA+20; this.gy=this.fy=this.zmin+10; this.dir=1;} else this.gy=this.fy=Phaser.Math.Clamp(this.gy,this.zmin,this.zmax);}
      else {this.xmin=70; this.xmax=W-70; this.zmin=ZMIN; this.zmax=ZMAX; cam.setBounds(0,OY,W,Math.round(1152*SC)); cam.setZoom(this.zooms[this.zi]);
        if(!instant){this.e.x=CASA_STRADA; this.gy=this.fy=GROUND; this.dir=-1;}}
      cam.startFollow(this.e,false,.09,.06); cam.centerOn(this.e.x,this.gy-80); this.save();};
    if(instant){go();return;} this.busy=true; cam.fadeOut(260,20,16,12); cam.once('camerafadeoutcomplete',()=>{go(); cam.fadeIn(320,20,16,12); this.busy=false;});}
  npcDo(who,what,instant){const n=this.npcs.find(q=>q.id===who); if(!n)return;
    if(what==='siede'&&!n.seat&&!n.walk&&!instant){n.walk={x0:n.x,y0:n.y,x1:Math.round(RX0+SEAT[0]*RS)+14,y1:Math.round(RY+SEAT[1]*RS),t:0}; this.casaSt.seduto=true; return;}   // walks to the table first
    if(what==='beve'){if(n.seat&&!n.drinkT){n.drinkT=3; this.mugGone.setVisible(true);} return;}   // drinks from the mug on the table
    if(what==='siede'&&!n.seat){n.walk=null; n.seat=true; n.sitT=0; this.casaSt.seduto=true; n.key=null; n.x=Math.round(RX0+SEAT[0]*RS)+25; n.hint.setPosition(n.x,Math.round(RY+SEAT[1]*RS)-160); n.img.setDepth(Math.round(RY+SEAT[1]*RS));}}           // Tom sits down in his armchair
  frozen(){return !!(this.dlg||this.book||this.busy||this.seq);}
  buildUI(){
    const F='"IM Fell English", Georgia, serif', ink='#2a2018', paper=0xefe3c8;
    this.ui=this.add.layer(); this.cameras.main.ignore(this.ui);
    this.uiCam=this.cameras.add(0,0,1280,720); this.uiCam.ignore(this.children.list.filter(o=>o!==this.ui));
    const T=(x,y,s,o={})=>{const t=this.add.text(x,y,s,Object.assign({fontFamily:F,fontSize:'22px',color:ink},o)); this.ui.add(t); return t;};
    this.T=T;
    // HUD: date, time, pennies
    this.gameMin=9*60+40; this.day=0; this.pennies=3;
    const hb=this.add.graphics(); hb.fillStyle(paper,.9).fillRoundedRect(14,12,300,62,6).lineStyle(2,0x2a2018,.8).strokeRoundedRect(14,12,300,62,6); this.ui.add(hb);
    this.hudDate=T(28,18,'',{fontSize:'20px'}); this.hudTime=T(28,44,'',{fontSize:'20px'});
    this.hudKeys=T(1266,700,'Tab: taccuino   Q: occhio',{fontSize:'17px',fontStyle:'italic'}).setOrigin(1,1);
    // place-name banner moves onto the UI layer
    this.ui.add(this.placeTxt); this.placeTxt.setPosition(640,96);
    // observation line (the eye)
    this.eyeTxt=framed(this,640,700,'',{px:18,py:10,style:{fontSize:'21px',fontStyle:'italic',wordWrap:{width:900}}}).setVisible(false); this.ui.add(this.eyeTxt); this.eyeT=0;
    this.eyeOn=false; this.eyeLast=null;
    this.eyeTag=framed(this,640,58,'◉  Occhio attivo — Q per chiudere',{style:{fontSize:'18px'}}).setVisible(false); this.ui.add(this.eyeTag);
    this.eyeVig=this.add.graphics(); this.ui.addAt(this.eyeVig,0); for(let i=0;i<14;i++)this.eyeVig.lineStyle(14,0x2a2018,.035*(14-i)/14).strokeRect(i*7,i*7,1280-i*14,720-i*14); this.eyeVig.setVisible(false);
    // toast when a note is written
    this.toast=T(1266,86,'',{fontSize:'18px',backgroundColor:'rgba(42,32,24,.88)',color:'#efe3c8',padding:{x:10,y:5}}).setOrigin(1,0).setAlpha(0);
    // dialogue box
    const db=this.add.graphics(); this.ui.add(db); db.fillStyle(paper,.97).fillRoundedRect(110,498,1060,214,8).lineStyle(3,0x2a2018).strokeRoundedRect(110,498,1060,214,8).lineStyle(1,0x2a2018).strokeRoundedRect(117,505,1046,200,6);
    this.dBox=[db, T(140,510,'',{fontSize:'20px',fontStyle:'bold'}), T(140,537,'',{fontSize:'20px',wordWrap:{width:1000}}), T(1150,700,'Esc: interrompi',{fontSize:'15px',fontStyle:'italic',color:'#7a6550'}).setOrigin(1,1)];
    this.dChoices=[0,1,2,3].map(i=>T(160,0,'',{fontSize:'19px',color:'#5a4330',wordWrap:{width:980}}));
    this.showDlg(false);
    // notebook
    const nb=this.add.graphics(); this.ui.add(nb); nb.fillStyle(0xf3ead6,1).fillRect(190,50,900,620).lineStyle(3,0x2a2018).strokeRect(190,50,900,620);
    for(let y=150;y<650;y+=31)nb.lineStyle(1,0x9db0c0,.5).lineBetween(205,y,1075,y); nb.lineStyle(1.5,0xb04a3a,.5).lineBetween(300,60,300,660);
    this.bookG=[nb, T(640,70,'Taccuino di Eliza',{fontSize:'32px',fontStyle:'italic'}).setOrigin(.5,0), T(640,640,'Tab o Esc per chiudere',{fontSize:'16px',fontStyle:'italic'}).setOrigin(.5,1)];
    this.bookTxt=T(315,126,'',{fontSize:'19px',lineSpacing:9,wordWrap:{width:750}});
    this.notes=[]; this.mem={}; this.openBook(false); this.restore(); this.time.addEvent({delay:10000,loop:true,callback:()=>this.save()});
  }
  save(){try{localStorage.setItem('broadstreet-partita',JSON.stringify({v:1,mem:this.mem,notes:this.notes,pennies:this.pennies,gameMin:this.gameMin,day:this.day,x:this.e.x,gy:this.gy,loc:this.loc,casa:this.casaSt}));}catch(e){}}
  restore(){try{const d=JSON.parse(localStorage.getItem('broadstreet-partita')||'null'); if(!d||d.v!==1)return;
    this.notes=d.notes||[]; this.mem=d.mem||{}; this.pennies=d.pennies; this.gameMin=d.gameMin; this.day=d.day||0; this.e.x=d.x; this.gy=this.fy=d.gy; if(d.loc==='casa')this.setLoc('casa',true); if(d.casa){this.casaSt.bevuto=!!d.casa.bevuto; if(d.casa.seduto)this.npcDo('tom','siede',true);}}catch(e){}}
  stamp(){const h=Math.floor(this.gameMin/60)%24, m=Math.floor(this.gameMin%60); return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;}
  note(id,text){if(this.notes.some(n=>n.id===id))return; this.notes.push({id,text,when:DAYS[this.day]+', '+this.stamp()});
    this.save(); this.toast.setText('✎ annotato nel taccuino'); this.tweens.killTweensOf(this.toast); this.toast.setAlpha(1); this.tweens.add({targets:this.toast,alpha:0,delay:1800,duration:700});}
  openBook(on){this.book=on; this.bookG.forEach(o=>o.setVisible(on)); this.bookTxt.setVisible(on);
    if(on)this.bookTxt.setText(this.notes.length?this.notes.map(n=>'— '+n.when+'\n   '+n.text).join('\n\n'):'(ancora vuoto)');}
  showDlg(on){this.dBox.forEach(o=>o.setVisible(on)); this.hudKeys.setVisible(!on); if(this.eyeTxt)this.eyeTxt.setVisible(!on&&this.eyeOn&&this.eyeLast!==undefined); this.dChoices.forEach(o=>o.setVisible(on&&!!o.text));}
  talk(who){const m=this.mem[who]=this.mem[who]||{visti:[],sospeso:null}, tree=DIALOGHI[who];
    this.dlg={who,tree,node:'inizio'};
    if(m.sospeso&&tree[m.sospeso])this.dlg.custom={dice:(tree.ripresa||'«Dove eravamo rimasti?»'),
      risposte:[{testo:'«Riprendiamo il discorso di prima.»',va:m.sospeso},{testo:'«Parliamo d\'altro.»',va:'inizio'}]};
    m.sospeso=null; this.renderDlg();
    const cam=this.cameras.main, o=who==='danny'?this.danny:this.npcs.find(n=>n.id===who), mx=o?(this.e.x+o.x)/2:this.e.x, Z=this.loc==='casa'?2.4:1.9;
    if(this.backCall)this.backCall.remove(); if(!this.camBack)this.camBack=cam.zoom; if(this.loc==='casa')cam.setBounds(RX0,RY,RW,RH+Math.round(230/Z));   cam.stopFollow(); cam.zoomTo(Z,500,'Sine.easeInOut',true);   // room for the text box under the floor
    cam.pan(mx,this.gy-130/Z,500,'Sine.easeInOut',true);}   // feet just above the text box       // speakers in the upper part, the text box below them
  endTalk(){this.dlg=null; this.showDlg(false); const cam=this.cameras.main;
    cam.zoomTo(this.loc==='casa'?2:(this.camBack||this.zooms[this.zi]),450,'Sine.easeInOut',true); this.camBack=null; this.backCall=this.time.delayedCall(460,()=>{if(!this.dlg){if(this.loc==='casa')cam.setBounds(RX0,RY,RW,RH); cam.startFollow(this.e,false,.09,.06);}});}
  renderDlg(){const d=this.dlg, m=this.mem[d.who]; let n=d.custom||d.tree[d.node];
    if(!d.custom&&!m.visti.includes(d.node))m.visti.push(d.node);
    if(!d.custom&&d.who==='tom'&&n.risposte&&n.risposte.some(o=>o.azione==='bollitore')&&(!this.casaSt.seduto||m.visti.includes('te')))n=Object.assign({},n,{risposte:n.risposte.filter(o=>o.azione!=='bollitore')});
    if(!d.custom&&d.who==='tom'&&this.casaSt.seduto&&n.risposte){const alt=d.tree.seduto, gia=m.visti.includes('sedia')||m.visti.includes('sedia2');
      const r=n.risposte.flatMap(o=>o.azione!=='siede'?[o]:(!gia&&alt?[alt]:[])); n=Object.assign({},n,{risposte:r.length?r:[{testo:'«Va bene, papà.»',va:'inizio'}]});}
    if(!d.custom&&d.node==='inizio'){const r=(n.risposte||[]).filter(o=>!o.va||!m.visti.includes(o.va));   // new topics only
      n=r.length?Object.assign({},n,{risposte:r},m.visti.length>1?{dice:d.tree.altro||'«Che altro c\'è?»'}:{}):{dice:d.tree.finito||'«Per adesso ci siamo detti tutto.»'};}
    d.custom=null; if(n.nota)this.note(n.nota.id,n.nota.testo); if(n.azione)this.npcDo(d.who,n.azione); if(n.gesto)this.npcDo(d.who,n.gesto);
    this.dBox[1].setText(n.chi||d.tree.nome); this.dBox[2].setText((d.aside?d.aside+' ':'')+n.dice); d.aside=null;
    d.opts=(n.risposte||[{testo:'(Saluta e vai)'}]).filter(o=>!o.costo||this.pennies>=o.costo).map(o=>({t:o.testo,go:o.va,costo:o.costo||0,azione:o.azione}));
    let y=537+this.dBox[2].height+10; this.dChoices.forEach((c,i)=>{const o=d.opts[i]; c.setText(o?(i+1)+'. '+o.t:''); c.setY(y); if(o)y+=c.height+3;});
    d.sel=0; d.cur=n; this.showDlg(true); this.markSel();}
  markSel(){this.dChoices.forEach((c,i)=>c.setColor(i===this.dlg.sel?'#2a2018':'#7a6550').setFontStyle(i===this.dlg.sel?'bold':''));}
  // Eliza puts the kettle on, then sits on the stool across the table from Tom; the talk goes on from node `va`
  bollitore(va){const d=this.dlg, cam=this.cameras.main, P=(x,y)=>({x:Math.round(RX0+x*RS),gy:Math.round(RY+y*RS)});
    this.showDlg(false); cam.startFollow(this.e,false,.09,.06);
    const toFire=[P(this.e.x>RX0+1100*RS?1100:(this.e.x-RX0)/RS,1300),P(575,1300),P(575,1102)], toStool=[P(575,1250),P(905,1250),P(938,1214)];   // she stands left of the hearth and reaches right to the kettle
    this.seq={path:toFire,arrive:()=>{this.dir=1; this.ePose='bollitore'; this.steamT=0; this.seq.path=null;
      this.time.delayedCall(2600,()=>{this.ePose=null; this.seq.path=toStool; this.seq.arrive=()=>{
        this.seq=null; this.eSeat=true; this.ePose='seduta'; this.dir=1; this.e.x=Math.round(RX0+938*RS);
        const t=this.npcs.find(n=>n.id==='tom'), Z=2.4; cam.stopFollow(); cam.pan((this.e.x+t.x)/2,this.gy-130/Z,500,'Sine.easeInOut',true);
        d.node=va; this.renderDlg();};});}};}
  choose(i){const d=this.dlg, o=d.opts[i]; if(!o)return; this.pennies-=o.costo;
    if(o.azione==='bollitore'){this.save(); this.bollitore(o.go); return;}
    if(this.eSeat&&/^\(Bere un sorso/.test(o.t)&&JI.sorso){this.ePose='sorso'; this.time.delayedCall(1800,()=>{if(this.eSeat)this.ePose='seduta';});}
    if(o.azione)this.npcDo(d.who,o.azione);
    if(d.who==='kit'&&!this.casaSt.seduto){this.kitQ=(this.kitQ||0)+1; this.kitSitAt=this.kitSitAt||(Math.random()<.5?2:3);   // at Eliza's 2nd or 3rd answer
      if(this.kitQ>=this.kitSitAt){this.npcDo('tom','siede');}}
    this.save();
    if(o.go){d.node=o.go; this.renderDlg();} else this.endTalk();}
  eye(on){this.eyeOn=on; this.eyeLast=undefined; this.eyeTag.setVisible(on); this.eyeVig.setVisible(on); if(!on)this.eyeTxt.setVisible(false);}
  look(){ // while the eye is on: Eliza comments on what is closest; most things are just things
    let best=null,bd=1e9; for(const s of this.spots){const dd=Math.hypot(this.e.x-s.x,(this.gy-s.y)*1.5); if(dd<s.r&&dd<bd){bd=dd;best=s;}}
    const id=best?best.id:null; if(id===this.eyeLast)return; this.eyeLast=id;
    let txt; if(best){txt=typeof best.txt==='function'?best.txt(this):best.txt; if(best.note)this.note(best.id,best.note);} else txt=PLAIN[Math.floor(Math.random()*PLAIN.length)];
    this.eyeTxt.setText(txt).setVisible(true);}
  uiStep(dms){const dt=Math.min(dms/1000,.05), k=this.k, J=Phaser.Input.Keyboard.JustDown;
    if(!this.frozen())this.gameMin+=dt;           // one game minute per real second
    const h=Math.floor(this.gameMin/60);
    this.hudDate.setText(DAYS[this.day]); this.hudTime.setText('Ore '+this.stamp()+'      Penny: '+this.pennies);
    if(this.book){if(J(k.TAB)||J(k.ESC))this.openBook(false); return;}
    if(this.seq)return;   // Eliza is doing something: keys wait
    if(this.dlg){const d=this.dlg, n=d.opts.length;
      if(J(k.UP)||J(k.W)){d.sel=(d.sel+n-1)%n;this.markSel();} if(J(k.DOWN)||J(k.S)){d.sel=(d.sel+1)%n;this.markSel();}
      [k.ONE,k.TWO,k.THREE,k.FOUR].forEach((kk,i)=>{if(J(kk))this.choose(i);});
      if(this.dlg&&(J(k.ENTER)||this.eDown)){this.eDown=false;this.choose(this.dlg.sel);}
      if(this.dlg&&J(k.ESC)){const d=this.dlg; if(d.cur&&d.cur.risposte&&d.node!=='inizio')this.mem[d.who].sospeso=d.node; this.endTalk(); this.save();} return;}
    if(J(k.TAB)){this.openBook(true); return;}
    if(J(k.Q))this.eye(!this.eyeOn);
    if(this.eyeOn&&!this.climb)this.look();}
  update(_,dms){
    this.eDown=Phaser.Input.Keyboard.JustDown(this.k.E); this.uiStep(dms);
    if(this.pump){const p=this.pump, near=Math.abs(this.e.x-p.x)<80&&Math.abs(this.gy-p.y)<45&&!this.air&&!this.climb&&!this.onRoof, act=near&&!this.frozen()&&this.k.E.isDown, dt2=Math.min(dms/1000,.05);
      this.pumpHint.setVisible(near&&!act);
      if(act){p.ph+=dt2*6.5; p.flow=Math.min(1,p.flow+dt2*2.5);} else {p.flow=Math.max(0,p.flow-dt2*1.8);}
      
      this.handle.setAngle(act?14-22*(1-Math.cos(p.ph)):this.handle.angle+(14-this.handle.angle)*Math.min(1,dt2*6));
      const g=p.g; g.clear();
      // wet ground: a puddle where the water lands and a trickle running to the grate; it dries a few seconds after the pump stops
      p.wet=Math.min(1,Math.max(0,(p.wet||0)+(p.flow>.3?dt2*.8:-dt2*.15))); p.run=Math.min(1,Math.max(0,(p.run||0)+(p.flow>.3?dt2*.6:-dt2*.9)));
      if(p.wet>.01){const T=this.time.now/1000, L=[[p.sx,p.y-1],[p.sx+4*SC,1000*SC+OY],[p.sx+9*SC,1012*SC+OY],[p.sx+12*SC,1024*SC+OY],[2378*SC,1032*SC+OY]];
        g.fillStyle(0x3f4c50,.5*Math.min(1,p.wet*1.6)).fillEllipse(p.sx-3*SC,p.y,(14+22*p.wet)*SC,(4+5*p.wet)*SC);       // puddle
        g.fillStyle(0xf4f8f6,.55*Math.min(1,p.wet*1.6)).fillEllipse(p.sx-6*SC,p.y-1.5,(6+10*p.wet)*SC,(1.2+1.6*p.wet)*SC);   // its shine
        if(p.run>.01){const n=Math.ceil((L.length-1)*p.run); g.lineStyle(4.5,0x3f4c50,.55*p.run); g.beginPath(); g.moveTo(L[0][0],L[0][1]);
          for(let i=1;i<=n;i++)g.lineTo(L[i][0]+Math.sin(T*3+i*1.9)*1.6,L[i][1]); g.strokePath();
          g.lineStyle(1.6,0xf4f8f6,.85*p.run); g.beginPath(); g.moveTo(L[0][0],L[0][1]); for(let i=1;i<=n;i++)g.lineTo(L[i][0]+Math.sin(T*3+i*1.9)*1.6,L[i][1]); g.strokePath();
          for(let k=0;k<3;k++){const u=(T*.9+k/3)%1, s=u*(L.length-1), i=Math.min(L.length-2,Math.floor(s)), fr=s-i;   // little glints running down the trickle
            if(s<=n)g.fillStyle(0xffffff,.8*p.run).fillCircle(L[i][0]+(L[i+1][0]-L[i][0])*fr,L[i][1]+(L[i+1][1]-L[i][1])*fr,1.3);}}}
      if(p.flow>.02){const f=p.flow*(.75+.25*Math.max(0,Math.sin(p.ph))), bot=p.y-1, t=this.time.now/1000;
        for(const [w,c,a] of [[5*f+1,0x5d6e72,.55],[3*f+.5,0xe9f0ee,.95]]){g.lineStyle(w,c,a); g.beginPath();
          for(let i=0;i<=10;i++){const yy=p.sy+(bot-p.sy)*i/10, xx=p.sx-1+Math.sin(t*23+i*1.7)*1.1*f*i/10; i?g.lineTo(xx,yy):g.moveTo(xx,yy);} g.strokePath();}
        for(let k=0;k<3;k++){const u=((t*1.6+k/3)%1), r=4+u*22*f; g.lineStyle(1.2,0x5d6e72,(1-u)*.7*f); g.strokeEllipse(p.sx,bot,r*2,r*.5);}
        for(let k=0;k<4;k++){const u=((t*3+k/4)%1), dx=(k%2?1:-1)*(3+u*12), dy=-Math.sin(u*Math.PI)*9*f; g.fillStyle(0xe9f0ee,(1-u)*f).fillCircle(p.sx+dx,bot+dy,1.4);}}}
    { // doors between Broad Street and Casa Carter
      const free=!this.frozen()&&!this.air&&!this.climb&&!this.onRoof; let door=null;
      if(this.loc==='strada'&&free&&Math.abs(this.e.x-CASA_STRADA)<40&&this.gy<GROUND+25)door={x:CASA_STRADA,y:BASE-150,t:'E: entra in casa',to:'casa'};
      if(this.loc==='casa'&&free&&Math.abs(this.e.x-CASA_PORTA)<45)door={x:CASA_PORTA,y:GROUND-200,t:'E: esci in strada',to:'strada'};
      this.doorHint.setVisible(!!door); if(door){this.doorHint.setText(door.t).setPosition(door.x,door.y); if(this.eDown){this.eDown=false; this.doorHint.setVisible(false); this.setLoc(door.to);}}}
    if(this.steamT!==undefined){this.steamT+=Math.min(dms/1000,.05); const g=this.steamG, sx=RX0+748*RS, sy=RY+872*RS, f=Math.min(1,this.steamT/3); g.clear();   // the kettle on the fire: steam from the spout
      for(let k=0;k<7;k++){const u=(this.t*.45+k/7)%1; g.fillStyle(0xf3ead6,(1-u)*.55*f).fillCircle(sx-u*6+Math.sin(u*7+k)*2.5,sy-u*34,1.6+u*4.5);}}
    for(const n of this.npcs){ // people at home
      const dx=this.e.x-n.x, near=this.loc==='casa'&&Math.abs(dx)<(n.near?80:60)&&!this.air; n.near=near;
      const talking=this.dlg&&this.dlg.who===n.id; if(near||talking){if(dx>20)n.face=1; else if(dx<-20)n.face=-1;}
      if(n.walk){const w=n.walk, dt4=Math.min(dms/1000,.05), L=Math.hypot(w.x1-w.x0,w.y1-w.y0), dur=Math.max(.6,L/42); w.t=Math.min(1,w.t+dt4/dur);
        const u=w.t, x=w.x0+(w.x1-w.x0)*u, y=w.y0+(w.y1-w.y0)*u, ph=w.t*dur/.32, key=Math.floor(ph)%2?'tom_c2':'tom_c1', I=PERS[key], sc=182/I.h;
        n.x=Math.round(x); n.key=key; n.img.setTexture(key).setOrigin(I.cx/I.w,1).setScale(sc,sc).setPosition(x,y-Math.abs(Math.sin(ph*Math.PI))*1.6).setDepth(Math.round(y));
        n.hint.setVisible(false); if(w.t>=1)this.npcDo('tom','siede',true); continue;}
      const play=n.id==='kit'&&this.dlg&&this.dlg.who==='tom';
      if(n.seat){n.face=-1; const st=this.casaSt;
        if(!st.bevuto&&this.loc==='casa'){n.sitT+=Math.min(dms/1000,.05); if(n.sitT>8&&!n.drinkT)this.npcDo('tom','beve');}   // one sip on his own, a while after sitting
        if(n.drinkT){n.drinkT-=Math.min(dms/1000,.05); if(n.drinkT<=0){n.drinkT=0; st.bevuto=true; this.mugGone.setVisible(false); this.save();}}}
      const key=n.seat?(n.drinkT?'tom4':'tom3'):play?'kit3':(talking?n.keys[1]:n.keys[0]), I=PERS[key], kx=play?Math.round(RX0+2050*RS):n.x;
      if(n.id==='kit'){const g=this.marble, dt3=Math.min(dms/1000,.05); g.clear(); n.img.setAngle(0);
        if(play){n.face=1; const m=this.mb=this.mb||{x:0,v:0,wait:.6}, hand=kx+16, wall=kx+46;   // Kit flicks the marble at the edge of the mattress; it bounces back and he waits
          if(m.wait>0){m.wait-=dt3; m.x=Math.min(m.x,0); if(m.wait<=0){m.x=0; m.v=70+Math.random()*25;}}
          else {m.x+=m.v*dt3; m.v-=Math.sign(m.v)*38*dt3; if(hand+m.x>=wall-3&&m.v>0){m.x=wall-3-hand; m.v=-m.v*.55;}
            if(Math.abs(m.v)<4||m.x<0){m.v=0; if(m.x<0)m.x=0; m.wait=1.2+Math.random()*.8;}}
          const ball=(x,c)=>{const y=n.y-5; g.fillStyle(0x2a2018,.3).fillEllipse(x+1,y+3,8,2.4).fillStyle(c).fillCircle(x,y,3.4).lineStyle(.8,0x2a2018,.8).strokeCircle(x,y,3.4).fillStyle(0xf3ead6,.95).fillCircle(x-1.2,y-1.3,1);};
          if(m.hitT===undefined)m.hitT=0; if(m.v<0&&m.prevV>0)m.hitT=.25; m.prevV=m.v; m.hitT=Math.max(0,m.hitT-dt3);
          ball(wall+4+(m.hitT>0?Math.sin(m.hitT*40)*1.5:0),0x7a5e48);   // the target marble, nudged when hit
          ball(hand+m.x,0x6e7273);}
        else this.mb=null;}
      if(key!==n.key||n.face!==n.lf){n.key=key; n.lf=n.face; const px=n.seat?Math.round(RX0+SEAT[0]*RS):kx, py=n.seat?Math.round(RY+SEAT[1]*RS):n.y; n.img.setTexture(key).setOrigin(I.cx/I.w,1).setScale(n.face<0?n.s:-n.s,n.s).setPosition(px,py);}
      n.hint.setVisible(near&&!this.frozen());
      if(near&&!this.frozen()&&this.eDown){this.eDown=false; this.talk(n.id);}}
    if(this.danny){const d=this.danny, dt2=Math.min(dms/1000,.05); d.t+=dt2; d.say=Math.max(0,d.say-dt2);
      const dx=this.e.x-d.x, dz=Math.abs(this.gy-d.y), near=d.near?(Math.abs(dx)<170&&dz<90&&!this.air):(Math.abs(dx)<140&&dz<70&&!this.air); d.near=near;   // hysteresis: no flicker at the edge
      if(near&&!this.frozen()&&this.eDown){this.eDown=false; this.talk('danny');}
      const key=(near||this.dlg)?'danny4':'danny1';
      if(key==='danny4'){if(dx>25)d.face=1; else if(dx<-25)d.face=-1;} else d.face=-1;   // turns only when Eliza is clearly on the other side
      if(key!==d.key||d.face!==d.lastFace){d.key=key; d.lastFace=d.face; const I=DN[key], s=135/(1167*I.f)*(1+(d.y-GROUND)*.0011);
        d.img.setTexture(key).setOrigin(I.cx/I.w,1).setScale(d.face<0?s:-s,s).setPosition(Math.round(d.x),Math.round(d.y));}
      d.hint.setVisible(near&&!this.frozen()); d.bubble.setVisible(false);}
    { // place name banner
      const i=this.places.findIndex(p=>this.e.x>=p.x0&&this.e.x<p.x1);
      if(i>=0&&i!==this.placeNow&&(this.placeNow<0||this.places[i].name!==this.places[this.placeNow].name)){
        this.placeTxt.setText('— '+this.places[i].name+' —'); this.tweens.killTweensOf(this.placeTxt);
        this.tweens.chain({targets:this.placeTxt,tweens:[{alpha:1,duration:700},{alpha:1,duration:2400},{alpha:0,duration:900}]});}
      if(i>=0)this.placeNow=i;}
    { // splashes when Eliza steps or lands in a puddle
      const dt3=Math.min(dms/1000,.05), inP=(x,y)=>{for(const q of this.puddles)if(((x-q.x)/q.rx)**2+((y-q.y)/q.ry)**2<1)return q.c;
        const p=this.pump; if(p&&p.wet>.3){const rx=(7+11*p.wet)*SC, ry=(2+2.5*p.wet)*SC; if(((x-(p.sx-3*SC))/rx)**2+((y-p.y)/ry)**2<1)return 0x3f4c50;} return 0;};
      const step=Math.floor(this.phase/Math.PI), onGround=!this.air&&!this.climb&&!this.onRoof&&this.fy>=this.gy-2;
      const splash=(n,pow,c)=>{const C=Phaser.Display.Color.IntegerToColor(c), lt=Phaser.Display.Color.GetColor(Math.min(255,C.red+40),Math.min(255,C.green+40),Math.min(255,C.blue+40)), dk=Phaser.Display.Color.GetColor(C.red*.7|0,C.green*.7|0,C.blue*.7|0);const x=this.e.x+(Math.random()-.5)*10, y=this.gy;
        for(let i=0;i<n;i++){const a=Math.PI*(.15+.7*Math.random()), v=(60+120*Math.random())*pow; this.drops.push({c,lt,dk,x,y,z:0,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vz:Math.sin(a)*v*1.4,life:1});}
        this.rings.push({c,lt,dk,x,y,t:0,s:pow});};
      const pc=onGround?inP(this.e.x,this.gy):0;
      if(pc&&this.amp>.3&&step!==this.lastStep)splash(this.runA>.5?18:10,this.runA>.5?1.3:.9,pc);
      if(this.justLanded&&pc)splash(20,1.6,pc);
      this.lastStep=step; this.justLanded=false;
      const g=this.splashG; g.clear().setDepth(this.gy+1);
      this.drops=this.drops.filter(d=>{d.vz-=900*dt3; d.z+=d.vz*dt3; d.x+=d.vx*dt3; if(d.z<0)return false;
        g.fillStyle(d.dk,.8).fillCircle(d.x+.6,d.y-d.z+.6,1.7); g.fillStyle(d.c,1).fillCircle(d.x,d.y-d.z,1.6); g.fillStyle(d.lt,.9).fillCircle(d.x-.5,d.y-d.z-.5,.7); return true;});
      this.rings=this.rings.filter(r=>{r.t+=dt3; const u=r.t/.6; if(u>1)return false;
        g.lineStyle(1.4,r.dk,.7*(1-u)).strokeEllipse(r.x,r.y,(8+40*u)*r.s,(2+9*u)*r.s); g.lineStyle(1,r.lt,.6*(1-u)).strokeEllipse(r.x,r.y-1,(5+30*u)*r.s,(1.5+6*u)*r.s); return true;});}
    {const m=this.gameMin; for(const c of this.clocks){const h=c.hands, ha=(m/720)*Math.PI*2, ma=(m%60)/60*Math.PI*2; h.clear();
      h.lineStyle(Math.max(2.5,c.R*.1),0x2a2018).lineBetween(c.x,c.cy,c.x+Math.sin(ha)*c.R*.5,c.cy-Math.cos(ha)*c.R*.5);
      h.lineStyle(Math.max(1.5,c.R*.055),0x2a2018).lineBetween(c.x,c.cy,c.x+Math.sin(ma)*c.R*.78,c.cy-Math.cos(ma)*c.R*.78); h.fillStyle(0x2a2018).fillCircle(c.x,c.cy,Math.max(2,c.R*.07));}}
    {const cam=this.cameras.main; if(Phaser.Input.Keyboard.JustDown(this.k.Z)&&this.loc==='strada'){this.zi=(this.zi+1)%3;cam.zoomTo(this.zooms[this.zi],450,'Sine.easeInOut');}
     cam.followOffset.y=this.loc==='strada'?.32*720/cam.zoom:0;}
    const dt=Math.min(dms/1000,.05), k=this.k; this.t+=dt;
    const fz=this.frozen(), l=!fz&&(k.A.isDown||k.LEFT.isDown), r=!fz&&(k.D.isDown||k.RIGHT.isDown);
    let mv=(r?1:0)-(l?1:0), mz=fz?0:((k.S.isDown||k.DOWN.isDown)?1:0)-((k.W.isDown||k.UP.isDown)?1:0);
    if(this.eSeat&&!fz&&(mv||mz)){this.eSeat=false; this.ePose=null; mv=mz=0; this.seq={path:[{x:this.e.x-12,gy:this.zmin+8}],arrive:()=>{this.seq=null;}};}   // she gets up and steps back onto the free floor
    const sq=this.seq; if(sq&&sq.path&&sq.path.length){const t=sq.path[0], dx=t.x-this.e.x, dz=t.gy-this.gy;   // walking on her own
      if(Math.abs(dx)<4)this.e.x=t.x; if(Math.abs(dz)<4){this.fy+=t.gy-this.gy; this.gy=t.gy;}
      mv=this.e.x!==t.x?Math.sign(dx):0; mz=this.gy!==t.gy?Math.sign(dz):0; if(!mv&&!mz){sq.path.shift(); if(!sq.path.length&&sq.arrive)sq.arrive();}}
    const moving=mv!==0||mz!==0, run=!fz&&k.SHIFT.isDown&&moving;
    if(mv!==0)this.dir=mv;
    const speed=run?155:68, freq=run?2.2:1.55, legA=run?26:15, armA=run?28:17, lean=run?7:1.5;
    this.amp+=((moving?1:0)-this.amp)*Math.min(1,dt*(moving?6:9)); if(!moving&&this.amp<.003)this.amp=0;
    this.runA+=((run?1:0)-this.runA)*Math.min(1,dt*(run?4:3)); if(!run&&this.runA<.003)this.runA=0;
    if(this.amp>.01||moving)this.phase+=dt*freq*Math.PI*2;
    // ---- movement, obstacles, jump
    const HW=14, near=o=>Math.abs(this.gy-o.gy)<26, groundAt=(x,fy)=>{let g=this.gy;for(const o of this.obs)if(near(o)&&Math.abs(x-o.x)<o.w/2+HW&&fy<=o.top+3)g=Math.min(g,o.top);
      if(this.onRoof&&x>=this.onRoof.x0-HW&&x<=this.onRoof.x1+HW)g=Math.min(g,this.onRoof.y);return g;};
    const onBarrel=!this.air&&this.obs.some(o=>near(o)&&Math.abs(this.e.x-o.x)<o.w/2+HW&&Math.abs(this.fy-o.top)<2);
    let grab=null, grabUp=true;
    if(!this.climb&&!this.air)for(const p of this.pipes){
      const standBot=Math.abs(this.fy-p.bot)<3&&(p.botRoof?this.onRoof===p.botRoof:onBarrel);
      if(standBot&&Math.abs(this.e.x-p.x)<45){grab=p;grabUp=true;break;}
      if(this.onRoof===p.top&&Math.abs(this.e.x-(p.x+p.side*28))<34){grab=p;grabUp=false;break;}}
    if(grab)this.pipeHint.setPosition(grab.x,(grabUp?grab.bot:grab.top.y)-185);
    this.pipeHint.setVisible(!!grab).setText(grab&&!grabUp?'E: scendi':'E: arrampicati');
    if(grab&&!fz&&this.eDown){this.climb={t:0,p:grab}; this.e.x=grab.x; this.onRoof=null; if(!grabUp)this.fy=grab.top.y+40;}
    if(this.climb){ // on a drainpipe: W/S (or up/down) to climb; at the top she steps onto the roof, at the bottom onto the barrel or the lower roof
      const c=this.climb, p=c.p, STEP=.5; c.t+=dt*Math.abs(mz); const fr=(c.t/STEP)%1, v=-mz*80*2*Math.pow(Math.sin(Math.PI*fr),2); this.e.x=p.x;   // she moves in pulls: fast mid-step, still when she changes grip
      this.fy=Phaser.Math.Clamp(this.fy-v*dt,p.top.y+40,p.bot);
      if(mz<0&&this.fy<=p.top.y+40){this.climb=null;this.onRoof=p.top;this.fy=p.top.y;this.e.x=Phaser.Math.Clamp(p.x+p.side*30,p.top.x0,p.top.x1);this.dir=p.side;this.land=1;}
      else if(mz>0&&this.fy>=p.bot){this.climb=null;this.fy=p.bot;this.land=1;
        if(p.botRoof){this.onRoof=p.botRoof;this.e.x=Phaser.Math.Clamp(p.x,p.botRoof.x0+6,p.botRoof.x1);}}
    } else if(mv!==0){let nx=Phaser.Math.Clamp(this.e.x+mv*speed*dt,this.onRoof?this.onRoof.x0:this.xmin,this.onRoof?this.onRoof.x1:this.xmax);
      for(const o of this.obs)if(near(o)&&Math.abs(nx-o.x)<o.w/2+HW&&this.fy>o.top+3){
        nx=o.x-Math.sign(o.x-this.e.x)*(o.w/2+HW);
      }
      this.e.x=nx;}
    if(this.fy===undefined)this.fy=GROUND;
    if(mz!==0&&!this.climb&&!this.onRoof&&!onBarrel){const ng=this.seq?this.gy+mz*speed*1.1*dt:Phaser.Math.Clamp(this.gy+mz*speed*1.1*dt,this.zmin,this.zmax), d=ng-this.gy; this.gy=ng; this.fy+=d; if(this.y0!==undefined)this.y0+=d;}
    this.ds=1+(this.gy-GROUND)*.0011;
    const jumpKey=!fz&&Phaser.Input.Keyboard.JustDown(k.SPACE);
    if(!this.air&&!this.pre&&!this.climb&&jumpKey)this.pre=.08;
    if(this.pre){this.pre-=dt;if(this.pre<=0){this.pre=0;this.air=true;this.vy=-560;this.y0=this.fy;}}
    if(!this.air&&!this.pre&&!this.climb&&this.fy<groundAt(this.e.x,this.fy)-1){this.air=true;this.vy=0;this.y0=this.fy;} // walked off a barrel or a roof
    if(this.air){this.vy+=1500*dt;this.fy+=this.vy*dt;const g=groundAt(this.e.x,this.fy-this.vy*dt);
      if(this.vy>0&&this.fy>=g){this.fy=g;this.air=false;this.land=1;this.vy=0;this.justLanded=true;}}
    this.airA+=((this.air?1:0)-this.airA)*Math.min(1,dt*(this.air?14:18));
    this.land=Math.max(0,this.land-dt*5.5);
    const A2=this.airA, L2=this.land*this.land, fall=this.vy>0?1:0;
    this.e.y=this.fy+L2*7;
    const lerp=(a,b,f)=>a+(b-a)*f;
    // ---- walk cycle (fades out in the air)
    const s=Math.sin(this.phase)*this.amp*(1-A2), rest=(1-this.amp)*(1-A2);
    const ph=this.phase, F=(10+30*this.runA)*this.amp*(1-A2), kick=x=>{const v=(1-Math.sin(x))/2;return v*v;};
    const leg=(img,q,a,flex)=>{const r=a*Math.PI/180;img.x=(q.hx-FX-q.L*Math.sin(r))*S;img.y=(q.hy-H+q.L*Math.cos(r))*S;img.angle=a-flex;};
    leg(this.legn,P.kneeN,lerp(legA*s,24,A2),F*kick(ph-Math.PI/4)+A2*(48+fall*10)+L2*30);
    leg(this.legf,P.kneeF,lerp(-legA*s,-6,A2),F*kick(ph+Math.PI-Math.PI/4)+A2*(60-fall*10)+L2*30);
    const idle=0;
    const bent=this.runA>.5||A2>.5;
    for(const [st,bt,sg,airAng] of [[this.arm,this.armb,-1,38],[this.armf,this.armbf,1,-22]]){
      const ang=lerp(sg*armA*s+(-sg)*idle,airAng,A2);
      st.angle=ang; bt.angle=ang+8*Math.max(this.runA,A2); st.setAlpha(bent?0:1); bt.setAlpha(bent?1:0);
    }
    this.armf.setVisible(Math.abs(s)>.25||A2>.3); this.armbf.setVisible(Math.abs(s)>.15||A2>.3);
    const bob=Math.abs(Math.cos(this.phase))*(run?7:3)*this.amp*(1-A2)+0;
    for(const p of [this.top,this.shawl,this.arm,this.armf,this.armb,this.armbf,this.flap])p.y=p.getData('y0')-bob+L2*10;
    // skirt: trails back, ripples, and lifts in the air
    const n=this.sk.length;
    this.sk.forEach((p,i)=>{const q=i/(n-1);
      const trail=(5*this.amp+30*this.runA)*Math.pow(q,1.6)*(1-A2*.4)+A2*18*q;
      const wave=Math.sin(this.phase*2-q*3.2)*(2.5+6*this.runA)*q*this.amp*(1-A2)+A2*Math.sin(this.t*11-q*3)*4*q;
      const lift=A2*(fall?46:22)*Math.pow(q,1.3);
      p.x=p.getData('x0')+trail+wave; p.y=p.getData('y0')-bob*(1-q*.6)-lift+L2*10*(1-q);});
    // shawl tail
    this.flap.angle=-(4*this.amp+32*this.runA)*(1-A2)-A2*(fall?40:24)+Math.sin(this.t*14)*(1+7*Math.max(this.runA,A2))*Math.max(this.amp,A2)+0;
    // drawn poses for the jump phases
    let pose=null;
    const ahead=Math.min(groundAt(this.e.x,this.fy),groundAt(this.e.x+this.dir*40,this.fy)), goingUp=ahead<this.y0-5; // landing higher than take-off: no falling pose
    if(this.ePose&&JI[this.ePose])pose=this.ePose; else if(this.climb){const c=this.climb; if(c.t>0)c.last=(Math.floor(c.t/.5)%2)?'tubo3':'tubo2'; pose=c.last||'tubo1';} else if(this.pre)pose='stacco'; else if(this.air)pose=(this.vy<-80||goingUp)?'salita':'discesa'; else if(this.land>.3)pose='atterraggio';
    this.e.setAlpha(pose?0:1); this.jp.setVisible(!!pose);
    if(pose){const I=JI[pose];this.jp.setTexture('j_'+pose).setOrigin(I.cx/I.w,1).setPosition(this.e.x,this.fy);const sc=(I.ps?I.ps/I.f:this.PS)*this.ds;this.jp.setScale(I.noflip?sc:sc*(this.dir<0?1:-1)*(I.flip?-1:1),sc);}
    this.e.scaleX=C*this.ds*(this.dir<0?1:-1); this.e.scaleY=C*this.ds; this.e.setDepth(this.gy); this.jp.setDepth(this.gy);
    this.e.angle=(lean*this.amp*(1-A2)+4*A2)*(this.dir<0?-1:1);
  }
}
