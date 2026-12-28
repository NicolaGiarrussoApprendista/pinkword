# Il paese di Giulia

Gioca: https://nicolagiarrussoapprendista.github.io/pinkword/

Gioco 3D in stile cartone per telefono e computer. Non servono installazione né account.
Si gioca 35 minuti ogni 8 ore. Progressi e minuti restano sul dispositivo: nessun dato personale viene raccolto dal gioco.
Quando si gioca con le amiche, tra i telefoni della stanza passano in tempo reale solo il nome scelto, l'aspetto, la posizione, la mossa di ballo e saluti già scritti. I messaggi passano da Ably, che riceve anche un codice casuale del telefono per contare i collegamenti. Il gioco non archivia nulla.

| File | Cosa contiene |
|---|---|
| `dati.js` | Ristoranti, clienti, libri, negozio, limite di tempo |
| `lingue.js` | Inglese, cinese, esclamazioni in bresciano |
| `voci.js` | Voci dei personaggi: file registrati e scelta della voce del telefono |
| `voci/`, `registrate.js` | File audio delle voci (sintetiche, generate con Qwen3-TTS, licenza Apache 2.0) e loro elenco |
| `ordini.js`, `strumenti/` | Ordini fissi dei clienti e strumenti che li creano insieme alle voci |
| `mondo.js`, `monumenti.js`, `bestie.js` | Viaggi: nazioni, tappe e curiosità, monumenti, animali e oggetti in movimento |
| `amiche.js` | Stanza con link, amiche in tempo reale, saluti. In `RETE` la chiave pubblica di Ably, limitata ai canali del gioco |
| `discoteca.js` | Discoteca, mosse di ballo e musica |
| `ably.min.js` | Libreria Ably (@ably/pubsub-device 3.4.1) per il tempo reale (licenza Apache 2.0) |
| `gioco.js` | Grafica e regole |
| `index.html` | Pagina e stile |
| `three.min.js` | Libreria three.js r128 (licenza MIT) |

Il gioco non ha passaggi di compilazione: per aggiornarlo si modificano questi file. Se cambiano i file `.js`, aumentare il numero `?v=` in `index.html`.
