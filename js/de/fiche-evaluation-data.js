/* Fiche d'évaluation individuelle – repères de construction et savoir-faire techniques.
   Chaque critère : on coche ce qui est observé, et on évalue la maîtrise (toile d'araignée). */
window.FE_FICHES = {
  "p10": {
    titre: "Pistole 10 m Präzision",
    categories: [
      { nom: "Merkpunkte für den Aufbau des Stands", court: "Aufbau", items: [
        { l: "Ausrichtung zur Scheibe", a: "Ausrichtung", o: ["Sorgfältig", "Kurz", "Nicht durchgeführt"] },
        { l: "Allgemeines Erscheinungsbild des Stands", a: "Erscheinung", o: ["Aufrecht", "Hohlkreuz", "Nach hinten geneigt"] },
        { l: "Art des Stands", a: "Art", o: ["Seitlich", "Sieben Achtel", "Drei Viertel"] },
        { l: "Fußabstand", a: "Füße", o: ["Eng", "Mittel", "Breit"] },
        { l: "Kontrolle der Achsen (Füße, Hüfte, Schultern)", a: "Achsen", o: ["Übereinander", "Eine Drehung", "Zwei Drehungen"] },
        { l: "Beckengleichgewicht", a: "Becken", o: ["Nach hinten gekippt", "Ausgeglichen", "Nach vorn gekippt"] },
        { l: "Kopfhaltung", a: "Kopf", o: ["Aufrecht", "Nach vorn", "Entspannt", "Nach hinten geneigt"] },
        { l: "Schulterposition", a: "Schultern", o: ["Hinten tief", "Hinten hoch", "Vorn tief", "Vorn hoch"] }
      ]},
      { nom: "Merkpunkte für die technischen Fertigkeiten", court: "Fertigkeiten", items: [
        { l: "Kontrolle des Griffs", a: "Griff", o: ["Ja", "Teilweise", "Nein"] },
        { l: "Fixieren des Handgelenks", a: "Handgelenk", o: ["Achse tief", "Achse mit Stütze", "Achse hoch", "Nein"] },
        { l: "Aufnahme der Visierlinie", a: "Visierlinie", o: ["Nichts bewegt sich", "Der Kopf bewegt sich", "Anspannung des Handgelenks"] },
        { l: "Einrichten (Pause mit gehobenem Arm)", a: "Das Einrichten", o: ["Lang", "Mittel", "Nein"] },
        { l: "Annäherung an die Scheibe", a: "Annäherung", o: ["Von oben", "Auf und ab", "Direkt", "Ruhig"] },
        { l: "Arbeit des Zeigefingers (sichtbare Bewegung oder nicht)", a: "Zeigefinger", o: ["Gleichmäßig", "Scharf", "Typ Aktion-Reaktion"] },
        { l: "Koordination Zielen–Abziehen (eher schnell oder mit Vorrang für das Zielen)", a: "Koordination", o: ["Unter 5 s", "Etwa 8 s", "Über 11 s"] },
        { l: "Nachhalten beim und nach dem Schuss (die vor dem Schuss begonnenen Handlungen gehen danach weiter)", a: "Nachhalten", o: ["Ja", "Teilweise", "Nein"] }
      ]}
    ]
  },
  "c10": {
    titre: "Gewehr 10 m stehend",
    categories: [
      { nom: "Merkpunkte für den Aufbau des Stands", court: "Aufbau", items: [
        { l: "Ausrichtung zur Scheibe", a: "Ausrichtung", o: ["Sorgfältig", "Kurz", "Nicht durchgeführt"] },
        { l: "Allgemeines Erscheinungsbild des Stands", a: "Erscheinung", o: ["Aufrecht", "Hohlkreuz", "Nach hinten geneigt"] },
        { l: "Lage des Gewehrs zum Oberkörper", a: "Gewehr / Oberkörper", o: ["Tief", "Mittel", "Hoch"] },
        { l: "Kopfposition auf der Backe", a: "Kopf", o: ["Aufrecht", "Geneigt", "Stark geneigt"] },
        { l: "Fußabstand", a: "Füße", o: ["Eng", "Mittel", "Breit"] },
        { l: "Kontrolle der Achsen (Füße, Hüfte, Schultern)", a: "Achsen", o: ["Übereinander", "Eine Drehung", "Zwei Drehungen"] },
        { l: "Winkel Handgelenk / Stützhand unter dem Vorderschaft", a: "Stützhand", o: ["Ausgerichtet", "Leichter Winkel", "Großer Winkel"] },
        { l: "Ausrichtung des Beckens zur Scheibenachse", a: "Ausrichtung", o: ["In Linie", "Öffnen", "Sehr offen"] },
        { l: "Beckengleichgewicht", a: "Becken", o: ["Nach hinten gekippt", "Ausgeglichen", "Nach vorn gekippt"] },
        { l: "Schulterposition", a: "Schultern", o: ["Nach vorn", "Hinten tief", "Hinten hoch", "Vorn tief"] }
      ]},
      { nom: "Merkpunkte für die technischen Fertigkeiten", court: "Fertigkeiten", items: [
        { l: "Kontrolle des Anschlagens (visuell, Gewehr auf dem Schießtisch oder Stativ aufgelegt)", a: "Anschlagen", o: ["Ja", "Teilweise", "Nein"] },
        { l: "Kontrolle der Position der Stützhand unter dem Vorderschaft", a: "Stützhand", o: ["Ja", "Teilweise", "Nein"] },
        { l: "Vorzielen (Einrichtphase, Kopf oben)", a: "Vorzielen", o: ["Ja", "Teilweise", "Nein"] },
        { l: "Kopf auf die Backe legen / Visierlinie (das Gewehr bleibt ruhig, wenn der Kopf herunterkommt)", a: "Kopf auflegen", o: ["Ja", "Teilweise", "Nein"] },
        { l: "Arbeit des Zeigefingers (sichtbare Bewegung oder nicht)", a: "Zeigefinger", o: ["Gleichmäßig", "Scharf", "Typ Aktion-Reaktion"] },
        { l: "Koordination Zielen–Abziehen (eher schnell oder mit Vorrang für das Zielen)", a: "Koordination", o: ["Unter 7 s", "Etwa 10 s", "Über 13 s"] },
        { l: "Nachhalten beim und nach dem Schuss (die vor dem Schuss begonnenen Handlungen gehen danach weiter)", a: "Nachhalten", o: ["Ja", "Teilweise", "Nein"] }
      ]}
    ]
  }
};
window.FE_NIVEAUX = ["Nicht bewertet", "Woran zu arbeiten ist", "In Arbeit", "Erworben", "Beherrscht"];
