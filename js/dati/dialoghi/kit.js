// Dialogo con Kit Carter, il fratellino di otto anni.
// Come si scrive un dialogo: vedi la spiegazione in cima a danny.js.

DIALOGHI.kit = {
  nome: 'Kit Carter',
  ripresa: '«Ehi, prima non avevi finito di ascoltarmi!»',
  altro: '«Lo sai cos\'altro?»',
  finito: 'Kit sbadiglia fino a farsi lacrimare gli occhi. «Domani ti racconto il resto. Promesso.»',

  inizio: {
    dice: '«Eliza! Indovina cosa ho in tasca.»',
    risposte: [
      { testo: '«Un ragno.»', va: 'ragno' },
      { testo: '«Una moneta?»', va: 'moneta' },
      { testo: '«Non ho tempo per gli indovinelli, Kit.»', va: 'offeso' }
    ]
  },

  ragno: {
    dice: '«No!» Ci pensa. «Cioè, sì, stamattina ce l\'avevo, ma è scappato sotto il letto di papà. Non dirglielo. Indovina ancora.»',
    risposte: [
      { testo: '«Un bottone.»', va: 'bottone' },
      { testo: '«Una moneta.»', va: 'moneta' }
    ]
  },

  bottone: {
    dice: '«Uffa, non indovini mai. È una cosa che luccica. Ed è tonda. E ci si comprano le cose.»',
    risposte: [
      { testo: '«Allora è una moneta.»', va: 'moneta' },
      { testo: '«Una mela lucidata?»', va: 'mela' }
    ]
  },

  offeso: {
    dice: 'Kit incrocia le braccia. «Allora non te lo dico. E non ti do neanche un pezzo di quello che compro.»',
    risposte: [
      { testo: '«Va bene, dai. Dimmelo.»', va: 'moneta' },
      { testo: '«Come vuoi.»' }
    ]
  },

  moneta: {
    dice: 'Kit apre il pugno: un penny, lucido come nuovo. «Me l\'ha dato il signor Crane, quello con la giacca chiara e il fazzoletto che profuma! Ha detto che sono sveglio, e che da grande posso stare nella sua squadra, come papà.»',
    nota: { id: 'kit_crane', testo: 'Il signor Crane ha regalato un penny a Kit e gli ha promesso un posto nella sua squadra.' },
    risposte: [
      { testo: '«E cosa ci fai, con un penny?»', va: 'dolce' },
      { testo: '«Non voglio che tu lavori nelle cantine.»', va: 'cantine' }
    ]
  },

  dolce: {
    dice: '«Un dolce del fornaio, quello con l\'uvetta sopra. Domani ci andiamo insieme, eh? Ne compro uno anche per te.» Ci ripensa. «Mezzo.»',
    risposte: [
      { testo: '«Mezzo va benissimo.»', va: 'domani' },
      { testo: '«Tienilo per te. Te lo sei guadagnato.»', va: 'domani' }
    ]
  },

  domani: {
    dice: '«Domani però corro più forte di te, sui tetti. Ho imparato a saltare il comignolo grande senza toccarlo.» Fa un salto sul posto, e da sotto il pavimento qualcuno batte con la scopa.',
    risposte: [
      { testo: '«Piano, che svegli la signora di sotto.»' },
      { testo: '«Sui tetti non ci vai da solo.»', va: 'tetti' }
    ]
  },

  cantine: {
    dice: '«Perché? Papà ci lavora.»',
    risposte: [
      { testo: '«Perché puzzano, e ci si ammala.»', va: 'forte' },
      { testo: '«Perché tu andrai a scuola.»', va: 'scuola' }
    ]
  },

  forte: {
    dice: '«Papà non si ammala mai. È fortissimo. Una volta ha sollevato un carretto da solo, con il cavallo attaccato. L\'ha visto pure Ned.»',
    risposte: [
      { testo: '«Il cavallo no, Kit.»', va: 'cavallo' },
      { testo: '«Lo so. Adesso lavati le mani.»' }
    ]
  },

  cavallo: {
    dice: '«Il cavallo sì! Chiedilo a Ned.» Poi, più piano: «Forse era un cavallo piccolo.»',
    risposte: [
      { testo: '«Lavati le mani, va\'.»' },
      { testo: '«Piccolo quanto?»', va: 'piccolo' }
    ]
  },

  scuola: {
    dice: '«A scuola ci vanno i figli dei signori.» Si gratta la testa sotto il berretto. «Allora faccio lo spazzino come Danny. Lui sta fermo tutto il giorno e la gente gli dà i soldi. È il lavoro migliore di Londra.»',
    risposte: [
      { testo: '«Danny dice un sacco di bugie.»', va: 'danny' },
      { testo: '«Ne riparliamo. Lavati le mani.»' }
    ]
  },

  danny: {
    dice: '«Lo so. Però sono bugie belle.» Ci pensa sopra con la faccia seria. «Una volta ha detto che suo nonno era un re in Irlanda. Secondo te è vero?»',
    risposte: [
      { testo: '«Secondo me no.»' },
      { testo: '«Può darsi. In Irlanda ci sono tanti re.»' }
    ]
  },
  mela: {
    dice: '«Le mele non luccicano, Eliza!» Kit alza gli occhi al cielo come fa papà. «E non si comprano le cose con le mele. Ti do l\'ultimo aiuto: ha la regina sopra.»',
    risposte: [
      { testo: '«Una moneta, allora.»', va: 'moneta' },
      { testo: '«Una regina in tasca? Fammi vedere.»', va: 'moneta' }
    ]
  },

  tetti: {
    dice: '«Non sono da solo, ci sei tu!» Kit sorride con tutti i denti. «Tu vai avanti e io ti seguo. Così se cado, cado su di te.»',
    risposte: [
      { testo: '«Che consolazione.»' },
      { testo: '«Va bene, ma stai attento.»' }
    ]
  },

  piccolo: {
    dice: '«Così.» Kit allarga le braccia, poi le stringe un po\', poi ancora un po\'. «Era un asino, forse. Però grosso.»',
    risposte: [
      { testo: '«Un asino grosso. Va bene.»' },
      { testo: '«Lavati le mani, va\'.»' }
    ]
  }
};
