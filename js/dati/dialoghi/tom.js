// Dialogo con Tom Carter, il padre, la sera a casa.
// Come si scrive un dialogo: vedi la spiegazione in cima a danny.js.

DIALOGHI.tom = {
  nome: 'Tom Carter',

  inizio: {
    dice: '«Te lo sei preso subito, eh.» Tom guarda lo scialle a quadri che Eliza ha sulle spalle.',
    risposte: [
      { testo: '«Era della mamma.»', va: 'mamma' },
      { testo: '«Com\'è andata oggi, papà?»', va: 'lavoro' }
    ]
  },

  mamma: {
    dice: '«Lo portava anche d\'estate, come te adesso.» Si siede piano. «L\'ha presa l\'aria. Abitavamo sopra una conceria. Per questo faccio questo lavoro: pulisco io la città, così a voi due non succede.»',
    nota: { id: 'tom_mamma', testo: 'Papà dice che la mamma l\'ha presa «l\'aria»: abitavano sopra una conceria. Per questo lui pulisce i pozzi neri.' },
    risposte: [
      { testo: '«Com\'è andata oggi?»', va: 'lavoro' },
      { testo: '(Non dire niente)' }
    ]
  },

  lavoro: {
    dice: '«Una cantina in Silver Street, piena fino all\'orlo. Il signor Crane dice che se togliamo il marcio, la malattia non arriva.» Si versa da bere e brontola: il pane costa di più, la birra dell\'osteria è annacquata, e questo caldo. «Almeno l\'acqua è buona.»',
    risposte: [
      { testo: '«Riposati, papà.»' }
    ]
  }
};
