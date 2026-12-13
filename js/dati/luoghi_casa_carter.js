// Casa Carter: cose che l'occhio della fattorina sa commentare nella stanza.
// La posizione è in pixel del dipinto img/casa_carter (largo 2816), da sinistra.

const SPOTS_CASA = s => [
  { id: 'casa_porta',    x: RX0 + 302 * RS,  r: 60, txt: 'La porta sulle scale. Due piani più giù c\'è Broad Street.' },
  { id: 'casa_bollitore',x: RX0 + 785 * RS,  r: 55, txt: 'Il bollitore della mamma. Eliza si fa il tè ogni sera, come faceva lei: l\'acqua la fa bollire a lungo, perché a lei piace così.',
    note: 'Il tè della sera: la mamma faceva bollire l\'acqua a lungo, e io faccio lo stesso.' },
  { id: 'casa_secchio',  x: RX0 + 1166 * RS, r: 45, txt: 'Il secchio di legno. Lo riempiamo alla pompa di Broad Street, come tutti.' },
  { id: 'casa_sedia',    x: RX0 + 1500 * RS, r: 45, txt: 'La sedia di papà, l\'unica con i braccioli. Nessun altro ci si siede.' },
  { id: 'casa_finestra', x: RX0 + 1910 * RS, r: 50, txt: 'Dalla finestra si sentono le voci della strada e la puzza delle cantine.' },
  { id: 'casa_letto',    x: RX0 + 2400 * RS, r: 55, txt: 'Il pagliericcio di Kit, accanto al letto. Ha di nuovo nascosto qualcosa sotto il cuscino.' }
].map(o => Object.assign({ y: GROUND + 12 }, o));
