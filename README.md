# Broad Street 1854

Gioco per le scuole superiori sull'indagine di John Snow sul colera a Soho, nel 1854.
Si gioca nel browser di un computer, con tastiera.

## Come è organizzato

| Cartella | Contenuto |
| --- | --- |
| `index.html` | la pagina del gioco |
| `css/` | stile della pagina |
| `js/scena_strada.js` | la scena di Broad Street: movimento di Eliza, pompa, tetti, dialoghi, taccuino, occhio |
| `js/ui.js` | i riquadri in stile carta |
| `js/main.js` | avvio del gioco |
| `js/dati/dialoghi/` | **un file per personaggio**: qui si scrivono e correggono i dialoghi |
| `js/dati/luoghi_broad_street.js` | le frasi dell'occhio della fattorina in Broad Street |
| `js/dati/giorni.js` | i giorni della storia |
| `js/dati/tecnici.js` | misure delle immagini (generate, non serve toccarle) |
| `img/` | dipinto della via, oggetti, personaggi; `img/eliza/` sono i pezzi del pupazzo di Eliza |

## Scrivere un dialogo

Apri `js/dati/dialoghi/danny.js`: in cima al file c'è la spiegazione.
Per un personaggio nuovo si copia il file, si cambia il nome e lo si aggiunge in fondo a `index.html`
accanto a `danny.js`.

## Salvataggio

La partita si salva da sola nel browser ogni 10 secondi e a ogni nota del taccuino.

## Provarlo sul proprio computer

Le immagini si caricano da file, quindi la pagina va aperta tramite un piccolo server, non con doppio clic:

```
python3 -m http.server
```

e poi nel browser `http://localhost:8000`.

---
Created by Giovanni Boscaino
