/* Fiche d'observation pistolet – contenu des trois fiches (10 m précision, 10 m fiche rapide, 25 m vitesse).
   type : "choix" (cases à cocher), "texte" (réponse libre), "temps" (durées en secondes) */
window.FO_FICHES = {
  "10m": {
    titre: "Pistole 10 m Präzision",
    sousTitre: "Präzisionspistole stehend",
    categories: [
      { nom: "Stand", items: [
        { l: "Allgemeines Erscheinungsbild des Stands", o: ["Aufrecht", "Hohlkreuz", "Nach hinten geneigt"] },
        { l: "Art des Stands", o: ["Seitlich", "7/8", "3/4"] },
        { l: "Fußabstand", o: ["Mittel", "Breit", "Eng"] },
        { l: "Beckengleichgewicht", o: ["Nach hinten gekippt", "Ausgeglichen", "Nach vorn gekippt"] },
        { l: "Achsen Füße, Hüfte, Schultern", o: ["Übereinander", "1 Verdrehung", "2 Verdrehungen"] },
        { l: "Position der hinteren Schulter", o: ["Tief", "Hoch"] },
        { l: "Position der vorderen Schulter", o: ["Tief", "Hoch"] },
        { l: "Kopfhaltung", o: ["Aufrecht", "Geneigt", "Nach hinten geneigt"] },
        { l: "Ergreifen der Waffe", o: ["Klassisch und angewandt", "Ungefähr"] },
        { l: "Griffdruck", o: ["Intensiv", "Fest", "Locker"] },
        { l: "Versteifung Handgelenk / Arm", o: ["Achse tief", "Achse hoch", "Keine"] },
        { l: "Fingerposition am Abzugszüngel", o: ["Klassisch", "Tief", "Sonstiges (bitte angeben)"] },
        { l: "Stabilität", o: ["Gut", "Körperschwanken", "Bewegt den Arm", "Bewegt das Korn"] }
      ]},
      { nom: "Das Zielen", items: [
        { l: "Einrichten (Pause mit gehobenem Arm), Pistole ruhig", o: ["Nicht wirklich", "Mittel", "Lang"] },
        { l: "In die Scheibe kommen", o: ["Direkt (Angriff)", "Von oben", "Gleichmäßigkeit der Bewegung"] },
        { l: "Aufnahme der Visierlinie", o: ["Nichts bewegt sich", "Kopfbewegung", "Anspannung des Handgelenks"] }
      ]},
      { nom: "Schussauslösung", items: [
        { l: "Aufnehmen des zweiten Druckpunkts", o: ["Tief, auf 45°", "Von oben / beim Absenken", "Von unten"] },
        { l: "Arbeit des Zeigefingers", o: ["Gleichmäßig", "Scharf", "Aktion-Reaktion"] },
        { l: "Reaktion der Waffe beim Schussbruch", o: ["Systematisch", "Manchmal", "Keine"] }
      ]},
      { nom: "Koordination", items: [
        { l: "Koordination Abziehen–Zielen", o: ["0 bis 5 Sekunden", "6 bis 9 Sekunden", "10 Sekunden oder mehr"] },
        { l: "Nachhalten beim und nach dem Schuss", o: ["Ja", "Halb", "Nein"] }
      ]},
      { nom: "Taktik", items: [
        { l: "Einrichtung des Stands (Diabolodose, Schraubenzieher, Wasserflasche…)", o: ["Gut", "Ein wenig", "Keine"] },
        { l: "Körperliches und spezifisches Aufwärmen", o: ["Ja", "Nein"] },
        { l: "Pausen während des Trainings oder Wettkampfs", t: "texte" },
        { l: "Einhaltung der Sicherheitsregeln (Waffenrichtung, Fahne…)", t: "texte" }
      ]},
      { nom: "Schussablauf", items: [
        { l: "Gleichmäßigkeit der Schießphase: Armstart → Schussbruch", t: "temps" }
      ]},
      { nom: "Ausrüstung", items: [
        { l: "Anpassung der Pistole", o: ["Nein", "Griff", "Gegengewicht", "Sonstiges (bitte angeben)"] },
        { l: "Einstellung des Abzugs", o: ["Langer / kurzer erster Druckpunkt", "Trockener zweiter Druckpunkt", "Spiel"] },
        { l: "Einstellung von Kimme / Korn", o: ["Schmales / breites Korn", "Kimmenbreite, Lichtspalte"] }
      ]},
      { nom: "Verschiedenes und Gespräch", items: [
        { l: "Farbscheiben-Stufe", t: "texte" },
        { l: "Wettkampfniveau", t: "texte" },
        { l: "Übliches Wettkampfergebnis / Ergebnis während der Beobachtung", t: "texte" },
        { l: "Einnehmen des Haltebereichs", t: "texte" },
        { l: "Wahrnehmung des weißen Rands", t: "texte" },
        { l: "Sonstiges", t: "texte" }
      ]}
    ]
  },
  "10m-rapide": {
    titre: "Pistole 10 m · Kurzbogen",
    sousTitre: "Präzisionspistole stehend · das Wesentliche in 18 Kriterien",
    categories: [
      { nom: "Stand", items: [
        { l: "Fußabstand", o: ["Mittel", "Breit", "Eng"] },
        { l: "Beckengleichgewicht", o: ["Nach hinten gekippt", "Ausgeglichen", "Nach vorn gekippt"] },
        { l: "Achsen Füße, Hüfte, Schultern", o: ["Übereinander", "1 Verdrehung", "2 Verdrehungen"] },
        { l: "Position der hinteren Schulter", o: ["Tief", "Hoch"] },
        { l: "Position der vorderen Schulter", o: ["Tief", "Hoch"] },
        { l: "Kopfhaltung", o: ["Aufrecht", "Geneigt", "Nach hinten geneigt"] },
        { l: "Allgemeines Erscheinungsbild des Stands", o: ["Aufrecht", "Hohlkreuz", "Nach hinten geneigt"] },
        { l: "Art des Stands", o: ["Seitlich", "7/8", "3/4"] },
        { l: "Fixieren des Handgelenks", o: ["Achse tief", "Achse hoch", "Keine"] }
      ]},
      { nom: "Das Zielen", items: [
        { l: "Aufnahme der Visierlinie", o: ["Nichts bewegt sich", "Kopfbewegung", "Anspannung des Handgelenks"] },
        { l: "Einrichten (Pause mit gehobenem Arm)", o: ["Nicht wirklich", "Mittel", "Lang"] },
        { l: "In die Scheibe kommen", o: ["Direkt (Angriff)", "Von oben", "Gleichmäßigkeit der Bewegung"] }
      ]},
      { nom: "Schussabgabe und Koordination", items: [
        { l: "Arbeit des Zeigefingers", o: ["Gleichmäßig", "Scharf", "Aktion-Reaktion"] },
        { l: "Koordination Abziehen–Zielen", o: ["0 bis 6 Sekunden", "7 bis 9 Sekunden", "10 Sekunden oder mehr"] },
        { l: "Nachhalten beim und nach dem Schuss", o: ["Ja", "Halb", "Nein"] }
      ]},
      { nom: "Stand und Ausrüstung", items: [
        { l: "Einrichtung des Stands (Diabolodose, Schraubenzieher, Wasserflasche…)", o: ["Gut", "Ein wenig", "Keine"] },
        { l: "Anpassung der Pistole", o: ["Ja", "Halb", "Nein"] }
      ]},
      { nom: "Ergebnis", items: [
        { l: "Bei der Bewertung erzieltes Ergebnis", t: "texte" }
      ]}
    ]
  },
  "25m": {
    titre: "Schnellfeuerpistole 25 m",
    sousTitre: "Schnellfeuerpistole stehend",
    categories: [
      { nom: "Allgemeiner Stand", items: [
        { l: "Allgemeines Erscheinungsbild des Stands", o: ["Aufrecht", "Hohlkreuz", "Nach hinten geneigt"] },
        { l: "Art des Stands", o: ["Seitlich", "7/8", "3/4"] },
        { l: "Fußabstand", o: ["Mittel", "Breit", "Eng"] },
        { l: "Beckengleichgewicht", o: ["Nach hinten gekippt", "Ausgeglichen", "Nach vorn gekippt"] },
        { l: "Achsen Füße, Hüfte, Schultern", o: ["Übereinander", "1 Verdrehung", "2 Verdrehungen"] },
        { l: "Position der hinteren Schulter", o: ["Tief", "Hoch"] },
        { l: "Position der vorderen Schulter", o: ["Tief", "Hoch"] },
        { l: "Kopfhaltung", o: ["Aufrecht", "Geneigt", "Nach hinten geneigt"] },
        { l: "Ergreifen der Waffe", o: ["Klassisch und angewandt", "Ungefähr"] },
        { l: "Griffdruck", o: ["Intensiv", "Fest", "Locker"] },
        { l: "Fingerposition am Abzugszüngel", o: ["Klassisch", "Tief", "Sonstiges (bitte angeben)"] }
      ]},
      { nom: "Spezifischer Stand", items: [
        { l: "Stabilität in der Bereitschaftsstellung", o: ["Gut", "Körperschwanken", "Bewegt Arm / Schulter", "Bewegt den Kopf", "Bewegt das Handgelenk"] },
        { l: "Reaktion auf das Öffnen der Scheibe / das Signal", o: ["Schnell", "Mittel", "Panik / verspätet"] },
        { l: "Heben des Arms in der Angriffsbewegung", o: ["Gerade und kontrolliert", "Unkontrolliert (Arm geworfen)", "Langsam und gleichmäßig"] },
        { l: "Versteifung Handgelenk / Arm beim Angriff", o: ["Fest", "Geschmeidig", "Keine"] }
      ]},
      { nom: "Das Zielen", items: [
        { l: "Einfahren in die Scheibe (Vorzielen)", o: ["Direkt (Angriff)", "Von oben", "Gleichmäßigkeit der Bewegung"] },
        { l: "Berücksichtigung des Haltebereichs (nach dem Abbremsen des Arms fragen und es prüfen)", o: ["Unterer Rand des Zielbilds / der Scheibe", "Unterer Rand des Scheibenrahmens / Boden", "Sonstiges"] },
        { l: "Nachhalten nach dem Schuss", o: ["Gut", "Fast", "Nein"] },
        { l: "Blick (nach den Augenbewegungen fragen und sie prüfen)", o: ["Im Scheibenbereich fixiert", "Folgt dem Arm"] }
      ]},
      { nom: "Schussauslösung", items: [
        { l: "Aufnehmen des zweiten Druckpunkts", o: ["Tief, auf 45°", "Beim Heben des Arms", "Im Zielbereich"] },
        { l: "Schussbruch", o: ["Beim Ankommen im Haltebereich", "Nach dem Zielen", "Erzwungen / Abzug gerissen", "Außerhalb der Zeit"] },
        { l: "Reaktion der Waffe beim Schussbruch", o: ["Auf der senkrechten Achse gut kontrolliert", "Schlecht kontrolliert"] },
        { l: "Erneute Aufnahme des zweiten Druckpunkts (3/7)", o: ["Oben", "Tief, auf 45°", "Gleich wie bei der 1. Aufnahme"] }
      ]},
      { nom: "Taktik", items: [
        { l: "Einrichtung des Stands (Munitionsschachtel, Schraubenzieher, Wasserflasche…)", o: ["Gut", "Ein wenig", "Keine"] },
        { l: "Körperliches und spezifisches Aufwärmen", o: ["Ja", "Nein"] },
        { l: "Pausen während des Trainings oder Wettkampfs", t: "texte" },
        { l: "Einhaltung der Sicherheitsregeln (Waffenrichtung, Fahne…)", t: "texte" }
      ]},
      { nom: "Schussablauf", items: [
        { l: "Gleichmäßigkeit der Schießphase: Armstart → Schussbruch", t: "temps" }
      ]},
      { nom: "Ausrüstung", items: [
        { l: "Anpassung der Pistole", o: ["Nein", "Griff", "Gegengewicht", "Sonstiges (bitte angeben)"] },
        { l: "Einstellung des Abzugs", o: ["Langer / kurzer erster Druckpunkt", "Trockener zweiter Druckpunkt", "Spiel"] },
        { l: "Einstellung von Kimme / Korn", o: ["Schmales / breites Korn", "Kimmenbreite, Lichtspalte"] }
      ]},
      { nom: "Verschiedenes und Gespräch", items: [
        { l: "Farbscheiben-Stufe", t: "texte" },
        { l: "Wettkampfniveau", t: "texte" },
        { l: "Übliches Wettkampfergebnis / Ergebnis während der Beobachtung", t: "texte" },
        { l: "Einnehmen des Haltebereichs", t: "texte" },
        { l: "Wahrnehmung des weißen Rands", t: "texte" },
        { l: "Sonstiges", t: "texte" }
      ]}
    ]
  }
};
