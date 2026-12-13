const start=document.getElementById('start');
start.addEventListener('click',()=>{
  start.remove();
  new Phaser.Game({type:Phaser.AUTO,parent:'stage',width:1280,height:720,backgroundColor:'#2a2018',scene:Street,render:{mipmapFilter:'LINEAR_MIPMAP_LINEAR',antialias:true},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH}});
  document.getElementById('stage').focus();
});
