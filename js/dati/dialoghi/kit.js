// Dialogo con Kit Carter, il fratellino di otto anni.
// Come si scrive un dialogo: vedi la spiegazione in cima a danny.js.

DIALOGHI.kit = {
  nome: 'Kit Carter',

  inizio: {
    dice: '«Eliza! Lo sai che il signor Crane mi ha dato una moneta? Una vera! Ha detto che da grande posso stare nella sua squadra, come papà.»',
    risposte: [
      { testo: '«Fammela vedere.»', va: 'moneta' },
      { testo: '«Cos\'hai fatto oggi?»', va: 'giornata' }
    ]
  },

  moneta: {
    dice: 'Kit apre il pugno: un penny lucido. «È per il dolce del fornaio. Domani ci andiamo insieme, eh? Ne compro uno anche per te.»',
    nota: { id: 'kit_crane', testo: 'Il signor Crane ha regalato un penny a Kit e gli ha promesso un posto nella sua squadra.' },
    risposte: [
      { testo: '«Va bene. Domani.»' }
    ]
  },

  giornata: {
    dice: '«Ti ho seguita sui tetti, ma tu corri troppo. Poi sono andato alla pompa con la serva dei Lewis e mi ha fatto pompare a me. L\'acqua era freddissima, buonissima!»',
    risposte: [
      { testo: '«Fammi vedere la moneta, allora.»', va: 'moneta' },
      { testo: '«Bravo. Adesso lavati le mani.»' }
    ]
  }
};
