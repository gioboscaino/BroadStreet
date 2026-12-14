// Dialogo con Danny Flynn, lo spazzino dell'angolo tra Broad Street e Cambridge Street.
//
// Come si scrive un dialogo:
// - ogni blocco ha un nome (inizio, lavoro, ...) e una battuta in "dice";
// - "risposte" sono le scelte di Eliza: "testo" è quello che legge il giocatore,
//   "va" è il blocco successivo (se manca, il dialogo finisce);
// - "costo": quanti penny costa quella risposta (compare solo se Eliza li ha);
// - "nota": quello che Eliza scrive nel taccuino quando si arriva a quel blocco;
// - "azione": un gesto del personaggio (per ora solo 'siede', per Tom).
//
// Frasi del personaggio fuori dai blocchi (facoltative):
// - "ripresa": quando si torna da lui dopo aver interrotto con Esc;
// - "altro": quando si torna e ci sono argomenti nuovi;
// - "finito": quando non resta più niente da dire.

DIALOGHI.danny = {
  nome: 'Danny Flynn',
  ripresa: '«Ah, la signorina che se ne va a metà discorso. Dove eravamo?»',
  altro: '«Ancora qui? Allora dica.»',
  finito: 'Danny si appoggia alla scopa. «Per oggi ho detto tutto quello che so. E pure un po\' di più.»',

  inizio: {
    dice: '«Un penny, signorina, e le dico chi è passato alla pompa stamattina.»',
    risposte: [
      { testo: '[Dagli un penny] «Avanti, sentiamo.»', costo: 1, va: 'pagato' },
      { testo: '«Che ci fai qui tutto il giorno?»', va: 'lavoro' },
      { testo: '«Da dove vieni, tu? Non hai l\'accento di qui.»', va: 'casa' },
      { testo: '«Non ho soldi da buttare.»', va: 'niente' }
    ]
  },

  lavoro: {
    dice: '«Tengo pulito l\'attraversamento, così le signore non si sporcano le scarpe. Pagano in poche. Però da qui vedo tutto: chi va, chi viene, chi si ferma alla pompa.»',
    risposte: [
      { testo: '[Dagli un penny] «Allora dimmi chi è passato.»', costo: 1, va: 'pagato' },
      { testo: '«Chi è passato, stamattina?»', va: 'niente' },
      { testo: '«Buon lavoro, Danny.»' }
    ]
  },

  casa: {
    dice: '«Da Cork. Siamo venuti con mia madre quando c\'era la fame, io avevo sei anni. Mio padre doveva raggiungerci con la nave dopo.» Spazza un po\' più forte. «Lei lava i panni dei signori a Golden Square. Io porto a casa i penny, quando ci sono.»',
    risposte: [
      { testo: '«E tuo padre?»', va: 'padre' },
      { testo: '[Dagli un penny] «Tieni, per tua madre.»', costo: 1, va: 'pagato' },
      { testo: '«Salutamela, tua madre.»' }
    ]
  },

  padre: {
    dice: '«È ancora per mare, dice mia madre.» Alza le spalle. «Sono sei anni che è per mare. Deve essere una nave lentissima.»',
    risposte: [
      { testo: '[Dagli un penny] «Raccontami chi passa alla pompa.»', costo: 1, va: 'pagato' },
      { testo: '«E alla pompa, chi passa?»', va: 'niente' },
      { testo: '«Mi dispiace, Danny.»' }
    ]
  },

  niente: {
    dice: '«Senza penny la scopa lavora e la bocca riposa.»',
    risposte: [
      { testo: '«Neanche una parola gratis?»', va: 'gratis' },
      { testo: '«Allora ciao, Danny.»' }
    ]
  },

  pagato: {
    dice: '«Le solite. La serva dei Lewis, quelli del numero 40, prima di tutti, col secchio. Un signore ben vestito che riempiva una bottiglia: dice che la porta a una signora di Hampstead, che vuole solo l\'acqua di Broad Street. Quelli della birreria no, loro non vengono mai: hanno il pozzo in casa.»',
    nota: { id: 'danny1', testo: 'Danny (spazzino all\'angolo di Cambridge St.): alla pompa stamattina la serva dei Lewis (n. 40) col secchio; un signore che porta una bottiglia d\'acqua a una signora di Hampstead. Quelli della birreria non vengono: hanno un pozzo loro.' },
    risposte: [
      { testo: '[Un altro penny] «E chi altro?»', costo: 1, va: 'ancora' },
      { testo: '«Grazie, Danny.»' },
      { testo: '«Hai occhi dappertutto, tu.»' }
    ]
  },

  ancora: {
    dice: '«Chi altro... ah, sì! Il sindaco in persona. Con la catena d\'oro. Ha bevuto due bicchieri e ha detto che è la migliore acqua di Londra.»',
    nota: { id: 'danny2', testo: 'Danny dice che alla pompa ha bevuto anche «il sindaco». Quasi certamente se l\'è inventato per il secondo penny.' },
    risposte: [
      { testo: '«Il sindaco. Certo.»' },
      { testo: '«Tu l\'hai visto, il sindaco?»', va: 'sindaco' }
    ]
  },

  gratis: {
    dice: '«Una parola gratis te la do: buongiorno.» Danny si appoggia alla scopa e sorride. «Il resto costa un penny, come tutto a Londra.»',
    risposte: [
      { testo: '[Un penny] «Va bene, eccolo.»', costo: 1, va: 'pagato' },
      { testo: '«Torno quando ho un penny.»' },
      { testo: '«Buongiorno anche a te, Danny.»' }
    ]
  },

  sindaco: {
    dice: '«Visto? Gli ho tenuto il cappello!» Danny si tocca la tesa del berretto. «Va bene, magari era il cocchiere del sindaco. Ma la catena ce l\'aveva lo stesso.»',
    risposte: [
      { testo: '«Il cocchiere. Certo.»' },
      { testo: '«Grazie, Danny.»' }
    ]
  }
};
