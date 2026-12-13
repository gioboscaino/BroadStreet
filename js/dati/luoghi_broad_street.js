// Broad Street: cose che l'occhio della fattorina sa commentare, e frasi per quando non c'è niente di speciale.
const PLAIN=['Niente di strano.','Una strada come tante.','Pietre, fango, gente che passa.','Non c\'è niente che valga la pena ricordare.'];
const SPOTS=s=>[
  {id:'pompa',x:s.pump.x,y:s.pump.y,r:150,txt:'La maniglia è lucida, consumata dalle mani. Mezzo quartiere viene a prendere l\'acqua qui.',note:'La pompa di Broad Street: maniglia consumata, ci viene mezzo quartiere.'},
  {id:'grata',x:s.pump.x+60,y:s.pump.y+60,r:70,txt:'Una grata di scolo. Puzza un poco, ma qui puzza tutto.'},
  {id:'danny',x:s.danny.x,y:s.danny.y,r:120,txt:'Danny ha le scarpe bucate e lo sguardo di chi conta i penny degli altri.'},
  {id:'pub',x:1390*SC,y:GROUND,r:160,txt:'The Grapes. Dentro c\'è già gente, a quest\'ora.'},
  {id:'cambridge',x:1780*SC,y:GROUND,r:140,txt:'In fondo a Cambridge Street si vede il campanile di St Luke. L\'orologio segna l\'ora per tutto il quartiere.'},
  {id:'barile',x:652,y:GROUND,r:90,txt:'Un barile vuoto sotto il tubo della grondaia. Ci si potrebbe salire.'}];

