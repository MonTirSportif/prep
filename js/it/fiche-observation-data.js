/* Fiche d'observation pistolet – contenu des trois fiches (10 m précision, 10 m fiche rapide, 25 m vitesse).
   type : "choix" (cases à cocher), "texte" (réponse libre), "temps" (durées en secondes) */
window.FO_FICHES = {
  "10m": {
    titre: "Pistola di precisione 10 m",
    sousTitre: "Pistola di precisione in piedi",
    categories: [
      { nom: "Posizione", items: [
        { l: "Aspetto generale della posizione", o: ["Dritto", "Inarcato", "Inclinato all’indietro"] },
        { l: "Tipo di posizione", o: ["Di profilo", "7/8", "3/4"] },
        { l: "Distanza tra i piedi", o: ["Medio", "Largo", "Stretto"] },
        { l: "Equilibrio del bacino", o: ["Retroverso", "Equilibrato", "Antiverso"] },
        { l: "Assi piedi, anche, spalle", o: ["Sovrapposti", "1 torsione", "2 torsioni"] },
        { l: "Posizione della spalla posteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della spalla anteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della testa", o: ["Dritto", "Inclinato", "Inclinato all’indietro"] },
        { l: "Presa dell’arma", o: ["Accademico e applicato", "Approssimativo"] },
        { l: "Pressione dell’impugnatura", o: ["Intenso", "Fermo", "Rilassato"] },
        { l: "Bloccaggio polso / braccio", o: ["Asse basso", "Asse alto", "Nessuno"] },
        { l: "Posizione del dito sulla lama del grilletto", o: ["Accademico", "Basso", "Altro (specificare)"] },
        { l: "Stabilità", o: ["Buono", "Oscillazione del corpo", "Muove il braccio", "Muove il mirino"] }
      ]},
      { nom: "Mira", items: [
        { l: "Stabilizzazione (pausa con il braccio alzato), pistola calma", o: ["Non proprio", "Medio", "Lungo"] },
        { l: "L’entrata nel bersaglio", o: ["Diretto (attacco)", "Dall’alto", "Regolarità del movimento"] },
        { l: "Presa della linea di mira", o: ["Non si muove nulla", "Movimento della testa", "Contrazione del polso"] }
      ]},
      { nom: "Scatto", items: [
        { l: "Ripresa del secondo tempo", o: ["In basso, a 45°", "Dall’alto / in discesa", "Dal basso"] },
        { l: "Azione del dito indice", o: ["Fluida", "Nitido", "Azione-reazione"] },
        { l: "Reazione dell’arma alla partenza del colpo", o: ["Sistematica", "A volte", "Nessuno"] }
      ]},
      { nom: "Coordinazione", items: [
        { l: "Coordinazione scatto-mira", o: ["Da 0 a 5 secondi", "Da 6 a 9 secondi", "10 secondi o più"] },
        { l: "Accompagnamento al momento del colpo e dopo", o: ["Sì", "A metà", "No"] }
      ]},
      { nom: "Tattica", items: [
        { l: "Sistemazione del posto di tiro (scatola di pallini, cacciavite, bottiglia d’acqua…)", o: ["Buono", "Un po’", "Nessuno"] },
        { l: "Riscaldamento fisico e specifico", o: ["Sì", "No"] },
        { l: "Pause durante la seduta o la gara", t: "texte" },
        { l: "Rispetto delle regole di sicurezza (orientamento dell’arma, bandierina…)", t: "texte" }
      ]},
      { nom: "Sequenza di tiro", items: [
        { l: "Regolarità della fase di tiro: partenza del braccio → partenza del colpo", t: "temps" }
      ]},
      { nom: "Attrezzatura", items: [
        { l: "Adattamento della pistola", o: ["No", "Impugnatura", "Contrappeso", "Altro (specificare)"] },
        { l: "Regolazione del grilletto", o: ["Primo tempo lungo / corto", "Secondo tempo netto", "Gioco"] },
        { l: "Regolazione tacca di mira / mirino", o: ["Mirino sottile / largo", "Larghezza della tacca, spazi di luce"] }
      ]},
      { nom: "Varie e discussione", items: [
        { l: "Livello dei bersagli a colori", t: "texte" },
        { l: "Livello di gara", t: "texte" },
        { l: "Punteggio abituale in gara / punteggio durante l’osservazione", t: "texte" },
        { l: "Presa della zona di mira", t: "texte" },
        { l: "Percezione del margine bianco", t: "texte" },
        { l: "Altro", t: "texte" }
      ]}
    ]
  },
  "10m-rapide": {
    titre: "Pistola 10 m · scheda rapida",
    sousTitre: "Pistola di precisione in piedi · l’essenziale in 18 criteri",
    categories: [
      { nom: "Posizione", items: [
        { l: "Distanza tra i piedi", o: ["Medio", "Largo", "Stretto"] },
        { l: "Equilibrio del bacino", o: ["Retroverso", "Equilibrato", "Antiverso"] },
        { l: "Assi piedi, anche, spalle", o: ["Sovrapposti", "1 torsione", "2 torsioni"] },
        { l: "Posizione della spalla posteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della spalla anteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della testa", o: ["Dritto", "Inclinato", "Inclinato all’indietro"] },
        { l: "Aspetto generale della posizione", o: ["Dritto", "Inarcato", "Inclinato all’indietro"] },
        { l: "Tipo di posizione", o: ["Di profilo", "7/8", "3/4"] },
        { l: "Blocco del polso", o: ["Asse basso", "Asse alto", "Nessuno"] }
      ]},
      { nom: "Mira", items: [
        { l: "Presa della linea di mira", o: ["Non si muove nulla", "Movimento della testa", "Contrazione del polso"] },
        { l: "Stabilizzazione (pausa con il braccio alzato)", o: ["Non proprio", "Medio", "Lungo"] },
        { l: "L’entrata nel bersaglio", o: ["Diretto (attacco)", "Dall’alto", "Regolarità del movimento"] }
      ]},
      { nom: "Scatto e coordinazione", items: [
        { l: "Azione del dito indice", o: ["Fluida", "Nitido", "Azione-reazione"] },
        { l: "Coordinazione scatto-mira", o: ["Da 0 a 6 secondi", "Da 7 a 9 secondi", "10 secondi o più"] },
        { l: "Accompagnamento al momento del colpo e dopo", o: ["Sì", "A metà", "No"] }
      ]},
      { nom: "Posto di tiro e attrezzatura", items: [
        { l: "Sistemazione del posto di tiro (scatola di pallini, cacciavite, bottiglia d’acqua…)", o: ["Buono", "Un po’", "Nessuno"] },
        { l: "Adattamento della pistola", o: ["Sì", "A metà", "No"] }
      ]},
      { nom: "Punteggio", items: [
        { l: "Punteggio ottenuto durante la valutazione", t: "texte" }
      ]}
    ]
  },
  "25m": {
    titre: "Pistola automatica 25 m",
    sousTitre: "Pistola velocità in piedi",
    categories: [
      { nom: "Posizione generale", items: [
        { l: "Aspetto generale della posizione", o: ["Dritto", "Inarcato", "Inclinato all’indietro"] },
        { l: "Tipo di posizione", o: ["Di profilo", "7/8", "3/4"] },
        { l: "Distanza tra i piedi", o: ["Medio", "Largo", "Stretto"] },
        { l: "Equilibrio del bacino", o: ["Retroverso", "Equilibrato", "Antiverso"] },
        { l: "Assi piedi, anche, spalle", o: ["Sovrapposti", "1 torsione", "2 torsioni"] },
        { l: "Posizione della spalla posteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della spalla anteriore", o: ["Basso", "Alto"] },
        { l: "Posizione della testa", o: ["Dritto", "Inclinato", "Inclinato all’indietro"] },
        { l: "Presa dell’arma", o: ["Accademico e applicato", "Approssimativo"] },
        { l: "Pressione dell’impugnatura", o: ["Intenso", "Fermo", "Rilassato"] },
        { l: "Posizione del dito sulla lama del grilletto", o: ["Accademico", "Basso", "Altro (specificare)"] }
      ]},
      { nom: "Posizione specifica", items: [
        { l: "Stabilità nella posizione di pronto", o: ["Buono", "Oscillazione del corpo", "Muove il braccio / la spalla", "Muove la testa", "Muove il polso"] },
        { l: "Reazione all’apertura del bersaglio / al segnale", o: ["Veloce", "Medio", "Panico / in ritardo"] },
        { l: "Salita del braccio nel movimento d’attacco", o: ["Dritta e controllata", "Non controllata (braccio lanciato)", "Lenta e regolare"] },
        { l: "Bloccaggio polso / braccio durante l’attacco", o: ["Fermo", "Morbido", "Nessuno"] }
      ]},
      { nom: "Mira", items: [
        { l: "Arrivo nel bersaglio (pre-mira)", o: ["Diretto (attacco)", "Dall’alto", "Regolarità del movimento"] },
        { l: "Presa in conto della zona di mira (chiedere e verificare il rallentamento del braccio)", o: ["Parte bassa del visuale / del bersaglio", "Parte bassa del telaio del bersaglio / pavimento", "Altro"] },
        { l: "Accompagnamento dopo il colpo", o: ["Buono", "Quasi", "No"] },
        { l: "Sguardo (chiedere e verificare i movimenti degli occhi)", o: ["Fisso nella zona del bersaglio", "Segue il braccio"] }
      ]},
      { nom: "Scatto", items: [
        { l: "Ripresa del secondo tempo", o: ["In basso, a 45°", "Mentre il braccio sale", "Nella zona di mira"] },
        { l: "Partenza del colpo", o: ["All’arrivo nella zona di mira", "Dopo la mira", "Forzata / strappo sul grilletto", "Fuori tempo"] },
        { l: "Reazione dell’arma alla partenza del colpo", o: ["Ben controllato sull’asse verticale", "Poco controllato"] },
        { l: "Ripresa del secondo tempo (3/7)", o: ["In alto", "In basso, a 45°", "Uguale alla 1ª presa"] }
      ]},
      { nom: "Tattica", items: [
        { l: "Sistemazione del posto di tiro (scatola di munizioni, cacciavite, bottiglia d’acqua…)", o: ["Buono", "Un po’", "Nessuno"] },
        { l: "Riscaldamento fisico e specifico", o: ["Sì", "No"] },
        { l: "Pause durante la seduta o la gara", t: "texte" },
        { l: "Rispetto delle regole di sicurezza (orientamento dell’arma, bandierina…)", t: "texte" }
      ]},
      { nom: "Sequenza di tiro", items: [
        { l: "Regolarità della fase di tiro: partenza del braccio → partenza del colpo", t: "temps" }
      ]},
      { nom: "Attrezzatura", items: [
        { l: "Adattamento della pistola", o: ["No", "Impugnatura", "Contrappeso", "Altro (specificare)"] },
        { l: "Regolazione del grilletto", o: ["Primo tempo lungo / corto", "Secondo tempo netto", "Gioco"] },
        { l: "Regolazione tacca di mira / mirino", o: ["Mirino sottile / largo", "Larghezza della tacca, spazi di luce"] }
      ]},
      { nom: "Varie e discussione", items: [
        { l: "Livello dei bersagli a colori", t: "texte" },
        { l: "Livello di gara", t: "texte" },
        { l: "Punteggio abituale in gara / punteggio durante l’osservazione", t: "texte" },
        { l: "Presa della zona di mira", t: "texte" },
        { l: "Percezione del margine bianco", t: "texte" },
        { l: "Altro", t: "texte" }
      ]}
    ]
  }
};
