// Riquadri in stile carta con doppio bordo, usati per suggerimenti e occhio.
function framed(scene,x,y,txt,o={}){ // paper box with a double dark border, anchored at its bottom centre
  const c=scene.add.container(x,y), g=scene.add.graphics(), T=scene.add.text(0,0,txt,Object.assign({fontFamily:'"IM Fell English", Georgia, serif',fontSize:'20px',color:'#2a2018',align:'center'},o.style||{}));
  c.add([g,T]); const px=o.px||10, py=o.py||6;
  c.setText=s=>{T.setText(s); const w=T.width+2*px, h=T.height+2*py; T.setPosition(-T.width/2,-h+py);
    g.clear().fillStyle(0xefe3c8,.97).fillRoundedRect(-w/2,-h,w,h,6).lineStyle(2.5,0x2a2018).strokeRoundedRect(-w/2,-h,w,h,6).lineStyle(1,0x2a2018).strokeRoundedRect(-w/2+4,-h+4,w-8,h-8,4); return c;};
  c.setText(txt); return c;}
