// Dialogo con Tom Carter, il padre, la sera a casa.
// Come si scrive un dialogo: vedi la spiegazione in cima a danny.js.
// azione: 'siede' fa sedere Tom sulla sua sedia (su un blocco o su una risposta).
// Se Tom si è già seduto da solo (mentre Eliza parlava con Kit), le risposte «Siediti»
// vengono sostituite dalla risposta 'seduto' qui sotto; dopo che si è parlato della sedia spariscono.
// azione: 'bollitore' fa andare Eliza al focolare a mettere su il bollitore e poi a sedersi sullo sgabello
// di fronte a Tom; il dialogo riprende dal nodo indicato in 'va'. La risposta compare solo se Tom è seduto
// e sparisce dopo che il tè è stato fatto.

DIALOGHI.tom = {
  nome: 'Tom Carter',
  ripresa: 'Tom si gratta la barba. «Dov\'ero arrivato? Ah, sì.»',
  altro: '«E poi? Dimmi pure, che stasera non ho fretta.»',
  finito: 'Tom sbadiglia. «Basta chiacchiere per stasera, Eliza. Domani mi alzo prima delle cinque.»',

  seduto: { testo: '«Sei proprio stanco, eh?»', va: 'sedia2' },

  inizio: {
    dice: '«Ah, sei tu. Chiudi bene la porta, che dalle scale sale la puzza della cantina.» Tom si strofina le mani sui pantaloni. Sono ancora grigie di calce.',
    risposte: [
      { testo: '«Com\'è andata oggi?»', va: 'lavoro' },
      { testo: '«Hai mangiato qualcosa?»', va: 'mangiato' },
      { testo: '«Kit ha di nuovo una moneta in tasca.»', va: 'kit' },
      { testo: '«Siediti, papà. Sei stanco.»', azione: 'siede', va: 'sedia' }
    ]
  },

  lavoro: {
    dice: '«Una cantina in Silver Street, piena fino all\'orlo. Tre giorni di lavoro, e il padrone di casa che stava sulla porta col fazzoletto sul naso a dirci di fare in fretta. Ned ha vomitato due volte.»',
    risposte: [
      { testo: '«Il signor Crane com\'è?»', va: 'crane' },
      { testo: '«E Ned come sta?»', va: 'ned' },
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  crane: {
    dice: '«Parla bene, quello. Paga il sabato e non sbaglia mai un penny.» Abbassa la voce. «Dicono che a sud del fiume, a Southwark, il colera si porta via famiglie intere. Il signor Crane dice che se togliamo il marcio dalle cantine, qui non arriva, e la gente di Soho dorme tranquilla.» Ci pensa un momento. «Una pala in mano non l\'ha mai tenuta. Ma la paga è buona, e di questi tempi non si sputa sopra a niente.»',
    risposte: [
      { testo: '«E Ned?»', va: 'ned' },
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  ned: {
    dice: '«Tossisce, come sempre. Dice che è la polvere della calce. Io gli dico che è il gin.» Ride piano, poi smette. «È un brav\'uomo, Ned. Se un giorno mi succede qualcosa, andate da lui.»',
    risposte: [
      { testo: '«Non dire così.»', va: 'nondire' },
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  nondire: {
    dice: '«Si dice per dire.» Tom ti dà un buffetto sulla guancia, con le dita che sanno di calce. «Sono duro come un mattone, io.»',
    risposte: [
      { testo: '«Siediti, almeno.»', azione: 'siede', va: 'sedia' }
    ]
  },

  mangiato: {
    dice: '«Pane e un\'aringa, da quel ladro del fornaio qui sotto. Il pane costa un penny in più della settimana scorsa, lo sai? E la birra dell\'osteria la allungano, ormai è più acqua che birra.» Fa un cenno verso il secchio sul tavolo. «Almeno l\'acqua della pompa è buona.»',
    risposte: [
      { testo: '«Domani ti preparo io qualcosa.»', va: 'domani' },
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  domani: {
    dice: '«Tu domani hai le tue consegne. Non ti preoccupare per me.» Ti guarda. «Sei come tua madre. Lei mi preparava sempre il fagotto, anche quando non c\'era niente da metterci dentro.»',
    risposte: [
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  kit: {
    dice: '«Gliel\'ha data il signor Crane, stamattina. Gli ha anche detto che da grande può entrare nella squadra.» Tom scuote la testa. «Io non voglio che Kit finisca nelle cantine. Ma non diglielo, che ci resta male.»',
    risposte: [
      { testo: '«Cosa vuoi che faccia, allora?»', va: 'futuro' },
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  futuro: {
    dice: '«Che impari a leggere bene, come te. Che trovi un lavoro all\'aperto, magari al mercato. Uno dove si vede il cielo.»',
    risposte: [
      { testo: '«Siediti, papà.»', azione: 'siede', va: 'sedia' }
    ]
  },

  sedia: {
    dice: 'Tom si lascia cadere sulla sedia e chiude gli occhi. «Questa l\'ha comprata tua madre, al mercato di Berwick Street. Diceva che un uomo che lavora sotto terra deve avere almeno una sedia con i braccioli.» Riapre gli occhi e guarda lo scialle a quadri sulle tue spalle. «Te lo sei preso subito, eh.»',
    risposte: [
      { testo: '«Era suo. Mi piace portarlo.»', va: 'mamma' },
      { testo: '(Non dire niente)', va: 'silenzio' },
      { testo: '(Mettere su il bollitore)', azione: 'bollitore', va: 'te' }
    ]
  },

  sedia2: {
    dice: '«Ho la schiena a pezzi.» Tom passa il pollice sul bracciolo, dove la vernice se n\'è andata. «Questa l\'ha comprata tua madre, al mercato di Berwick Street. Diceva che un uomo che lavora sotto terra deve avere almeno una sedia con i braccioli.» Poi guarda lo scialle a quadri sulle tue spalle. «Te lo sei preso subito, eh.»',
    risposte: [
      { testo: '«Era suo. Mi piace portarlo.»', va: 'mamma' },
      { testo: '(Non dire niente)', va: 'silenzio' },
      { testo: '(Mettere su il bollitore)', azione: 'bollitore', va: 'te' }
    ]
  },

  silenzio: {
    dice: 'Tom annuisce, come se avessi risposto. Per un po\' nella stanza si sente solo Kit che canticchia.',
    risposte: [
      { testo: '«Lo portava sempre, vero?»', va: 'mamma' },
      { testo: '«Buonanotte, papà.»' }
    ]
  },

  mamma: {
    dice: '«Anche d\'estate. Diceva che le teneva caldo il cuore, figurati.» Tace. «Quando eri piccola stavamo sopra una conceria, a Bermondsey. Un fetore che ti entrava nei vestiti, nel pane, dappertutto. Tua madre ha cominciato a tossire l\'inverno dopo. Il medico ha detto che era l\'aria cattiva.»',
    risposte: [
      { testo: '«È per questo che fai questo lavoro?»', va: 'perche' },
      { testo: '«Non è colpa tua, papà.»', va: 'colpa' }
    ]
  },

  perche: {
    dice: '«Già. Ho pensato: se le cantine e le fogne le pulisco io, l\'aria di Soho resta buona, e a voi due non succede.» Si gratta la barba. «Sciocchezze da vecchio. Però dormo meglio.»',
    nota: { id: 'tom_mamma', testo: 'Papà è convinto che la mamma sia morta per l\'aria cattiva della conceria. Per questo pulisce cantine e pozzi neri.' },
    risposte: [
      { testo: '(Mettere su il bollitore)', azione: 'bollitore', va: 'te' },
      { testo: '«Buonanotte, papà.»' }
    ]
  },

  colpa: {
    dice: '«Lo so.» Non sembra convinto. «Lo so.»',
    nota: { id: 'tom_mamma', testo: 'Papà è convinto che la mamma sia morta per l\'aria cattiva della conceria. Per questo pulisce cantine e pozzi neri.' },
    risposte: [
      { testo: '(Mettere su il bollitore)', azione: 'bollitore', va: 'te' },
      { testo: '«Buonanotte, papà.»' }
    ]
  },

  te: {
    dice: 'Il bollitore brontola, poi fischia. Versi il tè nella tazza sbeccata della mamma e ti siedi sullo sgabello, di fronte a papà. Lui ti guarda e sorride. «Il tè, come faceva lei. Lo lasciava bollire finché il bollitore non fischiava come un treno.» Ti fa l\'occhiolino. «A lei piaceva bollente, e a te pure.»',
    risposte: [
      { testo: '«Ne vuoi un po\'?»', va: 'te_tom' },
      { testo: '«Me l\'ha insegnato lei.»', va: 'insegnato' }
    ]
  },

  te_tom: {
    dice: '«Il tè? Roba da signore.» Tom alza la sua tazza di latta, piena dell\'acqua del secchio. «Questa è l\'acqua della pompa di Broad Street. Fresca, limpida, la migliore di Soho: c\'è gente che viene da lontano apposta per riempirci la brocca. Che bisogno c\'è di farla bollire?»',
    nota: { id: 'acqua_tom', testo: 'Papà beve l\'acqua della pompa così com\'è, senza bollirla. Io la bevo solo nel tè, bollita a lungo come faceva la mamma.' },
    risposte: [
      { testo: '«Me l\'ha insegnato lei, a farla bollire.»', va: 'insegnato' },
      { testo: '(Bere un sorso e cambiare discorso)', va: 'inizio' }
    ]
  },

  insegnato: {
    dice: '«Lo so.» Tom guarda il fuoco. «Ti metteva in piedi su quello sgabello, perché arrivassi al bollitore. E tu contavi ad alta voce finché non fischiava. Arrivavi a duecento, certe sere.» Ride piano, ed è la prima volta stasera.',
    risposte: [
      { testo: '«Duecentotrentasette. Il record.»', va: 'record' },
      { testo: '(Bere un sorso e cambiare discorso)', va: 'inizio' }
    ]
  },

  record: {
    dice: '«Duecentotrentasette.» Tom scuote la testa. «Hai la memoria di tua madre. Lei non dimenticava niente, nemmeno i debiti del fornaio.»',
    risposte: [
      { testo: '(Bere un sorso e cambiare discorso)', va: 'inizio' },
      { testo: '«Buonanotte, papà.»' }
    ]
  }
};
