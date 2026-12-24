/* Simulateur de visée 10 m (pistolet et carabine) : on déplace le guidon (erreur angulaire) ou le cran de mire / dioptre (erreur parallèle),
   le point vert montre l'impact en cible. Ligne de mire réglable (KA = 10 000 / SR), schéma vue de dessus ou de côté, plein écran. 6 langues. */
(function () {
  'use strict';
  var box = document.getElementById('simu-visee');
  if (!box) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: { pis: "Pistolet 10 m", car: "Carabine 10 m", rpost: "Guidon annulaire", rnotch: "Dioptre", vtop: "Vue de dessus", vside: "Vue de côté", vnote: "schéma, pas à l’échelle", eye: "œil", tgt: "cible", los: "ligne de mire", axis: "axe du canon", srl: "Ligne de mire", fs: "Plein écran", fsx: "Quitter le plein écran", voice: 'Voix', voicet: 'Lire le tutoriel à voix haute', demo: 'Tutoriel', demostop: 'Arrêter le tutoriel', dcap: ["Voici ce que tu vois quand tu vises avec un pistolet.", "Les deux blocs noirs, en bas : c’est le cran de mire.", "Au milieu, le bloc qui dépasse : c’est le guidon.", "Au loin, la cible. Le point vert montre où partirait le coup.", "Bien viser, c’est mettre le guidon au milieu du cran : la même lumière blanche à gauche et à droite.", "Et le haut du guidon à la même hauteur que le haut du cran.", "Tout est bien aligné : le coup part au centre. 10,9 !", "Le guidon glisse un tout petit peu à droite (0,3 mm)… et le coup sort déjà du 10 !", "Encore un peu à droite (0,6 mm) : le coup part encore plus loin. C’est l’erreur angulaire.", "Le guidon trop haut : le coup part en haut.", "Le guidon trop bas : le coup part en bas.", "On remet le guidon au milieu : de nouveau 10,9.", "Maintenant, le cran et le guidon bougent ensemble. Ils restent bien alignés, mais on vise un peu à côté : c’est l’erreur parallèle.", "Le coup part juste un peu à côté : c’est beaucoup moins grave !", "Pour envoyer le coup à 17 mm du centre, il faut décaler tout le pistolet de 17 mm…", "… alors qu’avec le guidon, 0,6 mm suffit ! Le guidon compte presque 30 fois plus.", "À retenir : regarde ton guidon et garde la même lumière des deux côtés.", "À toi ! Appuie sur le guidon ou sur le cran de mire et déplace-les.", "Juste sous le rond noir, la zone grise : c’est la zone de visée. Le haut du guidon doit rester dedans, sans toucher le noir."], s10: 'Écart au 10', mbtn: 'Mode d’emploi', mclose: 'Fermer', mlist: '<li><b>Le guidon</b> : appuyez dessus et déplacez-le. Il bouge seul dans le cran : c’est l’<b>erreur angulaire</b>. À 10 m, 1 mm de décalage au guidon déplace l’impact d’environ 29 mm.</li><li><b>Le cran de mire</b> : appuyez sur les blocs noirs et déplacez-les. Le cran et le guidon bougent ensemble, les lumières restent égales : c’est l’<b>erreur parallèle</b>. 1 mm de décalage donne environ 1 mm en cible.</li><li><b>L’ombre grise</b> (pendant le déplacement) : la zone de visée, sous le visuel. Le haut du guidon doit y rester, au centre du cran de mire.</li><li><b>Relâchez</b> pour fixer la position. Pendant le déplacement, la pièce scintille.</li><li><b>Double-clic</b> (ou double appui) : sur le guidon, il le recentre ; sur le cran de mire, il le recentre ; ailleurs, il recentre tout.</li><li><b>La cible</b> : le point vert montre où part le coup. En haut, les deux cadrans donnent l’écart en cible dû à chaque erreur (vert : le 10, orange : jusqu’au 9, rouge : au-delà). En bas à droite, la valeur du point au dixième.</li><li><b>À retenir</b> : un petit décalage du guidon coûte bien plus cher qu’un grand décalage du cran de mire. Regardez le guidon, gardez les lumières égales.</li><li><b>Le schéma du bas</b> montre la même chose vu de dessus (ou de côté) : la ligne de mire en pointillés et l’axe du canon. Avec le guidon, l’axe tourne ; avec le cran de mire, tout se décale en parallèle.</li><li><b>Ligne de mire</b> : le curseur change la distance entre le cran (ou le dioptre) et le guidon. Plus elle est longue, moins une erreur de guidon dévie le coup.</li><li><b>Carabine</b> : on vise à travers le dioptre (le grand rond sombre) et le guidon annulaire entoure le visuel noir. Appuyez sur l’anneau pour le déplacer (erreur angulaire), ailleurs pour déplacer le dioptre et l’anneau ensemble (erreur parallèle).</li>', spts: 'Points', sang: 'Angulaire', spar: 'Parallèle', pick: 'Appuyez sur le guidon ou le cran de mire et déplacez ; relâchez pour fixer', gpost: 'Guidon : cliquez pour le fixer', gnotch: 'Cran de mire : cliquez pour le fixer', tpick: 'Appuyez sur le guidon ou le cran de mire et déplacez ; relâchez pour fixer', slide: 'Glissez le doigt n’importe où sur l’image', locked: 'Fixé : cliquez sur l’image pour le déplacer à nouveau', tolock: 'Cliquez sur l’image pour fixer', eang: 'Erreur angulaire', epar: 'Erreur parallèle', atpost: 'au guidon', ontg: 'en cible', help: 'Appuyez sur le guidon et déplacez-le (erreur angulaire), ou sur le cran de mire pour déplacer le cran et le guidon ensemble (erreur parallèle). Relâchez pour les fixer. Le point vert montre où part le coup sur la cible. Double-clic (ou double appui) : recentrer.', ma: 'Bouger le guidon (erreur angulaire)', mp: 'Bouger le cran de mire (erreur parallèle)', notch: 'Cran de mire', post: 'Guidon', right: 'à droite', left: 'à gauche', up: 'en haut', down: 'en bas', centred: 'bien aligné', imp: 'Impact', from: 'du centre', zone: 'zone', miss: 'hors cible', rule: 'À 10 m : 1 mm de décalage du guidon dans le cran ≈ 29 mm en cible ; 1 mm de décalage du cran de mire et du guidon ensemble ≈ 1 mm en cible.', zoom: 'Les décalages du guidon dans le cran sont agrandis 3 fois pour être visibles.', center: 'Recentrer', scene: 'Image de visée : cran de mire, guidon et cible', target: 'Cible pistolet 10 m avec l’impact' },
    en: { pis: "Pistol 10 m", car: "Rifle 10 m", rpost: "Front ring sight", rnotch: "Rear diopter", vtop: "Top view", vside: "Side view", vnote: "diagram, not to scale", eye: "eye", tgt: "target", los: "sight line", axis: "barrel axis", srl: "Sight radius", fs: "Full screen", fsx: "Exit full screen", voice: 'Voice', voicet: 'Read the tutorial aloud', demo: 'Tutorial', demostop: 'Stop the tutorial', dcap: ["This is what you see when you aim with a pistol.", "The two black blocks at the bottom: this is the rear notch.", "In the middle, the block sticking up: this is the front sight.", "Far away, the target. The green dot shows where the shot would go.", "Aiming well means putting the front sight in the middle of the notch: the same white light on the left and on the right.", "And the top of the front sight level with the top of the notch.", "Everything is lined up: the shot goes to the centre. 10.9!", "The front sight slides just a tiny bit to the right (0.3 mm)… and the shot already leaves the 10!", "A bit more to the right (0.6 mm): the shot goes even further. This is the angular error.", "Front sight too high: the shot goes high.", "Front sight too low: the shot goes low.", "We put the front sight back in the middle: 10.9 again.", "Now the notch and the front sight move together. They stay lined up, but we aim a little to the side: this is the parallel error.", "The shot only goes a little to the side: much less serious!", "To send the shot 17 mm from the centre, the whole pistol has to move 17 mm…", "… while with the front sight, 0.6 mm is enough! The front sight counts almost 30 times more.", "Remember: look at your front sight and keep the same light on both sides.", "Your turn! Press the front sight or the rear notch and move them.", "Just below the black circle, the grey area: this is the aiming area. The top of the front sight must stay inside it, without touching the black."], s10: 'Versus 10', mbtn: 'How to use', mclose: 'Close', mlist: '<li><b>The front sight</b>: press it and move it. It moves alone in the notch: this is the <b>angular error</b>. At 10 m, a 1 mm front sight shift moves the impact by about 29 mm.</li><li><b>The rear notch</b>: press the black blocks and move them. Notch and front sight move together, the light gaps stay equal: this is the <b>parallel error</b>. A 1 mm shift gives about 1 mm on the target.</li><li><b>The grey shadow</b> (while moving): the aiming area, below the bull. The top of the front sight should stay in it, centred in the rear notch.</li><li><b>Release</b> to lock the position. While moving, the piece flickers.</li><li><b>Double-click</b> (or double-tap): on the front sight it re-centres it; on the rear notch it re-centres it; elsewhere it re-centres everything.</li><li><b>The target</b>: the green dot shows where the shot goes. At the top, the two dials give the gap on the target caused by each error (green: the 10, orange: up to the 9, red: beyond). Bottom right, the score to the tenth.</li><li><b>Remember</b>: a small front sight shift costs far more than a large rear notch shift. Look at the front sight, keep the light gaps equal.</li><li><b>The diagram below</b> shows the same thing from above (or from the side): the sight line as a dotted line and the barrel axis. With the front sight, the axis turns; with the rear notch, everything shifts in parallel.</li><li><b>Sight radius</b>: the slider changes the distance between the notch (or diopter) and the front sight. The longer it is, the less a front sight error deflects the shot.</li><li><b>Rifle</b>: you aim through the diopter (the large dark circle) and the front ring surrounds the black bull. Press the ring to move it (angular error), elsewhere to move diopter and ring together (parallel error).</li>', spts: 'Score', sang: 'Angular', spar: 'Parallel', pick: 'Press the front sight or the rear notch and move; release to lock', gpost: 'Front sight: click to lock it', gnotch: 'Rear notch: click to lock it', tpick: 'Press the front sight or the rear notch and move; release to lock', slide: 'Slide your finger anywhere on the picture', locked: 'Locked: click the picture to move it again', tolock: 'Click the picture to lock', eang: 'Angular error', epar: 'Parallel error', atpost: 'at the front sight', ontg: 'on the target', help: 'Press the front sight and move it (angular error), or the rear notch to move notch and front sight together (parallel error). Release to lock them. The green dot shows where the shot goes on the target. Double-click (or double-tap): re-centre.', ma: 'Move the front sight (angular error)', mp: 'Move the rear notch (parallel error)', notch: 'Rear notch', post: 'Front sight', right: 'right', left: 'left', up: 'high', down: 'low', centred: 'well aligned', imp: 'Impact', from: 'from the centre', zone: 'ring', miss: 'off the target', rule: 'At 10 m: a 1 mm front sight shift in the notch ≈ 29 mm on the target; a 1 mm shift of notch and front sight together ≈ 1 mm on the target.', zoom: 'Front sight shifts in the notch are magnified 3 times to make them visible.', center: 'Re-centre', scene: 'Sight picture: rear notch, front sight and target', target: '10 m pistol target with the impact' },
    de: { pis: "Luftpistole 10 m", car: "Luftgewehr 10 m", rpost: "Ringkorn", rnotch: "Diopter", vtop: "Draufsicht", vside: "Seitenansicht", vnote: "Schema, nicht maßstabsgetreu", eye: "Auge", tgt: "Scheibe", los: "Visierlinie", axis: "Laufachse", srl: "Visierlänge", fs: "Vollbild", fsx: "Vollbild beenden", voice: 'Stimme', voicet: 'Tutorial vorlesen', demo: 'Tutorial', demostop: 'Tutorial beenden', dcap: ["Das siehst du, wenn du mit einer Pistole zielst.", "Die zwei schwarzen Blöcke unten: das ist die Kimme.", "In der Mitte, der Block, der hochsteht: das ist das Korn.", "In der Ferne die Scheibe. Der grüne Punkt zeigt, wo der Schuss hingehen würde.", "Gut zielen heißt: das Korn in die Mitte der Kimme, mit gleich viel weißem Licht links und rechts.", "Und die Oberkante des Korns auf gleicher Höhe wie die Oberkante der Kimme.", "Alles ist ausgerichtet: der Schuss geht in die Mitte. 10,9!", "Das Korn rutscht nur ein winziges Stück nach rechts (0,3 mm) … und der Schuss ist schon aus der 10!", "Noch etwas weiter nach rechts (0,6 mm): der Schuss geht noch weiter weg. Das ist der Winkelfehler.", "Korn zu hoch: der Schuss geht nach oben.", "Korn zu tief: der Schuss geht nach unten.", "Wir stellen das Korn wieder in die Mitte: wieder 10,9.", "Jetzt bewegen sich Kimme und Korn zusammen. Sie bleiben ausgerichtet, aber wir zielen etwas daneben: das ist der Parallelfehler.", "Der Schuss geht nur ein wenig daneben: viel weniger schlimm!", "Damit der Schuss 17 mm neben der Mitte sitzt, muss die ganze Pistole 17 mm verschoben werden …", "… mit dem Korn reichen dagegen 0,6 mm! Das Korn zählt fast 30-mal mehr.", "Merke: schau auf dein Korn und halte das Licht auf beiden Seiten gleich.", "Jetzt du! Drück auf Korn oder Kimme und bewege sie.", "Direkt unter dem schwarzen Kreis, die graue Zone: das ist der Zielbereich. Die Kornoberkante muss darin bleiben, ohne das Schwarz zu berühren."], s10: 'Zur 10', mbtn: 'Anleitung', mclose: 'Schließen', mlist: '<li><b>Das Korn</b>: drücken Sie darauf und bewegen Sie es. Es bewegt sich allein in der Kimme: das ist der <b>Winkelfehler</b>. In 10 m verschiebt 1 mm Kornabweichung den Treffer um etwa 29 mm.</li><li><b>Die Kimme</b>: drücken Sie auf die schwarzen Blöcke und bewegen Sie sie. Kimme und Korn bewegen sich zusammen, die Lichtspalten bleiben gleich: das ist der <b>Parallelfehler</b>. 1 mm Verschiebung ergibt etwa 1 mm auf der Scheibe.</li><li><b>Der graue Schatten</b> (beim Bewegen): der Zielbereich unter dem Spiegel. Die Kornoberkante soll darin bleiben, mittig in der Kimme.</li><li><b>Loslassen</b> fixiert die Position. Beim Bewegen flackert das Teil.</li><li><b>Doppelklick</b> (oder Doppeltippen): auf dem Korn zentriert er das Korn, auf der Kimme die Kimme, anderswo alles.</li><li><b>Die Scheibe</b>: der grüne Punkt zeigt, wo der Schuss sitzt. Oben zeigen zwei Anzeigen die Abweichung auf der Scheibe durch jeden Fehler (grün: die 10, orange: bis zur 9, rot: darüber hinaus). Unten rechts der Wert auf Zehntel.</li><li><b>Merke</b>: eine kleine Kornabweichung kostet viel mehr als eine große Verschiebung der Kimme. Schauen Sie auf das Korn, halten Sie die Lichtspalten gleich.</li><li><b>Das Schema unten</b> zeigt dasselbe von oben (oder von der Seite): die Visierlinie gestrichelt und die Laufachse. Mit dem Korn dreht sich die Achse; mit der Kimme verschiebt sich alles parallel.</li><li><b>Visierlänge</b>: der Regler ändert den Abstand zwischen Kimme (oder Diopter) und Korn. Je länger, desto weniger lenkt ein Kornfehler den Schuss ab.</li><li><b>Gewehr</b>: man zielt durch den Diopter (den großen dunklen Kreis), das Ringkorn umgibt den schwarzen Spiegel. Drücken Sie auf den Ring, um ihn zu bewegen (Winkelfehler), anderswo, um Diopter und Ring zusammen zu bewegen (Parallelfehler).</li>', spts: 'Ringe', sang: 'Winkel', spar: 'Parallel', pick: 'Auf Korn oder Kimme drücken und bewegen; loslassen zum Fixieren', gpost: 'Korn: zum Fixieren klicken', gnotch: 'Kimme: zum Fixieren klicken', tpick: 'Auf Korn oder Kimme drücken und bewegen; loslassen zum Fixieren', slide: 'Ziehen Sie den Finger irgendwo über das Bild', locked: 'Fixiert: klicken Sie auf das Bild, um wieder zu bewegen', tolock: 'Klicken Sie auf das Bild, um zu fixieren', eang: 'Winkelfehler', epar: 'Parallelfehler', atpost: 'am Korn', ontg: 'auf der Scheibe', help: 'Drücken Sie auf das Korn und bewegen Sie es (Winkelfehler), oder auf die Kimme, um Kimme und Korn zusammen zu bewegen (Parallelfehler). Loslassen fixiert sie. Der grüne Punkt zeigt, wo der Schuss auf der Scheibe sitzt. Doppelklick (oder Doppeltippen): zentrieren.', ma: 'Korn bewegen (Winkelfehler)', mp: 'Kimme bewegen (Parallelfehler)', notch: 'Kimme', post: 'Korn', right: 'rechts', left: 'links', up: 'hoch', down: 'tief', centred: 'gut ausgerichtet', imp: 'Treffer', from: 'von der Mitte', zone: 'Ring', miss: 'außerhalb der Scheibe', rule: 'In 10 m: 1 mm Kornabweichung in der Kimme ≈ 29 mm auf der Scheibe; 1 mm Verschiebung von Kimme und Korn zusammen ≈ 1 mm auf der Scheibe.', zoom: 'Die Kornverschiebungen in der Kimme sind dreifach vergrößert, damit man sie sieht.', center: 'Zentrieren', scene: 'Visierbild: Kimme, Korn und Scheibe', target: 'Luftpistolenscheibe 10 m mit dem Treffer' },
    es: { pis: "Pistola 10 m", car: "Carabina 10 m", rpost: "Punto de mira anular", rnotch: "Dioptra", vtop: "Vista desde arriba", vside: "Vista lateral", vnote: "esquema, no a escala", eye: "ojo", tgt: "blanco", los: "línea de mira", axis: "eje del cañón", srl: "Línea de mira", fs: "Pantalla completa", fsx: "Salir de pantalla completa", voice: 'Voz', voicet: 'Leer el tutorial en voz alta', demo: 'Tutorial', demostop: 'Detener el tutorial', dcap: ["Esto es lo que ves cuando apuntas con una pistola.", "Los dos bloques negros de abajo: es la muesca.", "En el centro, el bloque que sobresale: es el punto de mira.", "A lo lejos, el blanco. El punto verde muestra adónde iría el disparo.", "Apuntar bien es poner el punto de mira en el centro de la muesca: la misma luz blanca a la izquierda y a la derecha.", "Y la parte alta del punto de mira a la misma altura que la de la muesca.", "Todo está alineado: el disparo va al centro. ¡10,9!", "El punto de mira se desliza un poquito a la derecha (0,3 mm)… ¡y el disparo ya sale del 10!", "Un poco más a la derecha (0,6 mm): el disparo se va aún más lejos. Es el error angular.", "Punto de mira demasiado alto: el disparo va arriba.", "Punto de mira demasiado bajo: el disparo va abajo.", "Volvemos a poner el punto de mira en el centro: otra vez 10,9.", "Ahora la muesca y el punto de mira se mueven juntos. Siguen alineados, pero apuntamos un poco al lado: es el error paralelo.", "El disparo solo se va un poco al lado: ¡mucho menos grave!", "Para mandar el disparo a 17 mm del centro, hay que mover toda la pistola 17 mm…", "… ¡mientras que con el punto de mira bastan 0,6 mm! El punto de mira cuenta casi 30 veces más.", "Para recordar: mira tu punto de mira y mantén la misma luz a los dos lados.", "¡Te toca! Pulsa el punto de mira o la muesca y muévelos.", "Justo debajo del círculo negro, la zona gris: es la zona de puntería. La parte alta del punto de mira debe quedarse dentro, sin tocar el negro."], s10: 'Respecto al 10', mbtn: 'Instrucciones', mclose: 'Cerrar', mlist: '<li><b>El punto de mira</b>: púlsalo y muévelo. Se mueve solo en la muesca: es el <b>error angular</b>. A 10 m, 1 mm de desplazamiento del punto de mira mueve el impacto unos 29 mm.</li><li><b>La muesca</b>: pulsa los bloques negros y muévelos. Muesca y punto de mira se mueven juntos, las luces siguen iguales: es el <b>error paralelo</b>. 1 mm de desplazamiento da 1 mm aproximadamente en el blanco.</li><li><b>La sombra gris</b> (al mover): la zona de puntería, bajo el visual. La parte alta del punto de mira debe quedarse en ella, centrada en la muesca.</li><li><b>Suelta</b> para fijar la posición. Mientras se mueve, la pieza parpadea.</li><li><b>Doble clic</b> (o doble toque): en el punto de mira lo recentra; en la muesca la recentra; en otro sitio lo recentra todo.</li><li><b>El blanco</b>: el punto verde muestra dónde va el disparo. Arriba, los dos indicadores dan el desvío en el blanco debido a cada error (verde: el 10, naranja: hasta el 9, rojo: más allá). Abajo a la derecha, el valor del disparo con décimas.</li><li><b>Para recordar</b>: un pequeño desplazamiento del punto de mira cuesta mucho más que un gran desplazamiento de la muesca. Mira el punto de mira y mantén las luces iguales.</li><li><b>El esquema de abajo</b> muestra lo mismo visto desde arriba (o de lado): la línea de mira en punteado y el eje del cañón. Con el punto de mira, el eje gira; con la muesca, todo se desplaza en paralelo.</li><li><b>Línea de mira</b>: el cursor cambia la distancia entre la muesca (o la dioptra) y el punto de mira. Cuanto más larga, menos desvía el disparo un error del punto de mira.</li><li><b>Carabina</b>: se apunta a través de la dioptra (el gran círculo oscuro) y el punto de mira anular rodea el visual negro. Pulsa el anillo para moverlo (error angular), en otro sitio para mover dioptra y anillo juntos (error paralelo).</li>', spts: 'Puntos', sang: 'Angular', spar: 'Paralelo', pick: 'Pulsa el punto de mira o la muesca y mueve; suelta para fijar', gpost: 'Punto de mira: haz clic para fijarlo', gnotch: 'Muesca: haz clic para fijarla', tpick: 'Pulsa el punto de mira o la muesca y mueve; suelta para fijar', slide: 'Desliza el dedo por cualquier parte de la imagen', locked: 'Fijado: haz clic en la imagen para moverlo de nuevo', tolock: 'Haz clic en la imagen para fijar', eang: 'Error angular', epar: 'Error paralelo', atpost: 'en el punto de mira', ontg: 'en el blanco', help: 'Pulsa el punto de mira y muévelo (error angular), o la muesca para mover muesca y punto de mira juntos (error paralelo). Suelta para fijarlos. El punto verde muestra dónde va el disparo en el blanco. Doble clic (o doble toque): recentrar.', ma: 'Mover el punto de mira (error angular)', mp: 'Mover la muesca (error paralelo)', notch: 'Muesca', post: 'Punto de mira', right: 'a la derecha', left: 'a la izquierda', up: 'arriba', down: 'abajo', centred: 'bien alineado', imp: 'Impacto', from: 'del centro', zone: 'zona', miss: 'fuera del blanco', rule: 'A 10 m: 1 mm de desplazamiento del punto de mira en la muesca ≈ 29 mm en el blanco; 1 mm de desplazamiento de muesca y punto de mira juntos ≈ 1 mm en el blanco.', zoom: 'Los desplazamientos del punto de mira en la muesca se amplían 3 veces para que se vean.', center: 'Recentrar', scene: 'Imagen de puntería: muesca, punto de mira y blanco', target: 'Blanco de pistola 10 m con el impacto' },
    it: { pis: "Pistola 10 m", car: "Carabina 10 m", rpost: "Mirino ad anello", rnotch: "Diottra", vtop: "Vista dall’alto", vside: "Vista laterale", vnote: "schema, non in scala", eye: "occhio", tgt: "bersaglio", los: "linea di mira", axis: "asse della canna", srl: "Linea di mira", fs: "Schermo intero", fsx: "Esci dallo schermo intero", voice: 'Voce', voicet: 'Leggere il tutorial ad alta voce', demo: 'Tutorial', demostop: 'Ferma il tutorial', dcap: ["Ecco cosa vedi quando miri con una pistola.", "I due blocchi neri in basso: è la tacca di mira.", "Al centro, il blocco che sporge: è il mirino.", "In lontananza, il bersaglio. Il punto verde mostra dove andrebbe il colpo.", "Mirare bene vuol dire mettere il mirino al centro della tacca: la stessa luce bianca a sinistra e a destra.", "E la parte alta del mirino alla stessa altezza della tacca.", "Tutto è allineato: il colpo va al centro. 10,9!", "Il mirino scivola appena un po’ a destra (0,3 mm)… e il colpo esce già dal 10!", "Ancora un po’ a destra (0,6 mm): il colpo va ancora più lontano. È l’errore angolare.", "Mirino troppo alto: il colpo va in alto.", "Mirino troppo basso: il colpo va in basso.", "Rimettiamo il mirino al centro: di nuovo 10,9.", "Ora tacca e mirino si muovono insieme. Restano allineati, ma miriamo un po’ di lato: è l’errore parallelo.", "Il colpo va solo un po’ di lato: molto meno grave!", "Per mandare il colpo a 17 mm dal centro, bisogna spostare tutta la pistola di 17 mm…", "… mentre con il mirino bastano 0,6 mm! Il mirino conta quasi 30 volte di più.", "Da ricordare: guarda il tuo mirino e tieni la stessa luce dai due lati.", "Tocca a te! Premi sul mirino o sulla tacca e spostali.", "Subito sotto il cerchio nero, la zona grigia: è la zona di mira. La parte alta del mirino deve restarci dentro, senza toccare il nero."], s10: 'Rispetto al 10', mbtn: 'Istruzioni', mclose: 'Chiudi', mlist: '<li><b>Il mirino</b>: premilo e spostalo. Si muove da solo nella tacca: è l’<b>errore angolare</b>. A 10 m, 1 mm di spostamento del mirino sposta l’impatto di circa 29 mm.</li><li><b>La tacca di mira</b>: premi sui blocchi neri e spostali. Tacca e mirino si muovono insieme, le luci restano uguali: è l’<b>errore parallelo</b>. 1 mm di spostamento dà circa 1 mm sul bersaglio.</li><li><b>L’ombra grigia</b> (durante lo spostamento): la zona di mira, sotto il visuale. La parte alta del mirino deve restarci, al centro della tacca di mira.</li><li><b>Rilascia</b> per bloccare la posizione. Durante lo spostamento, il pezzo lampeggia.</li><li><b>Doppio clic</b> (o doppio tocco): sul mirino lo ricentra; sulla tacca la ricentra; altrove ricentra tutto.</li><li><b>Il bersaglio</b>: il punto verde mostra dove va il colpo. In alto, i due quadranti danno lo scarto sul bersaglio dovuto a ciascun errore (verde: il 10, arancione: fino al 9, rosso: oltre). In basso a destra, il valore del colpo al decimo.</li><li><b>Da ricordare</b>: un piccolo spostamento del mirino costa molto più di un grande spostamento della tacca. Guarda il mirino, mantieni le luci uguali.</li><li><b>Lo schema in basso</b> mostra la stessa cosa vista dall’alto (o di lato): la linea di mira tratteggiata e l’asse della canna. Con il mirino l’asse ruota; con la tacca tutto si sposta in parallelo.</li><li><b>Linea di mira</b>: il cursore cambia la distanza tra tacca (o diottra) e mirino. Più è lunga, meno un errore di mirino devia il colpo.</li><li><b>Carabina</b>: si mira attraverso la diottra (il grande cerchio scuro) e il mirino ad anello circonda il visuale nero. Premi sull’anello per spostarlo (errore angolare), altrove per spostare diottra e anello insieme (errore parallelo).</li>', spts: 'Punti', sang: 'Angolare', spar: 'Parallelo', pick: 'Premi sul mirino o sulla tacca e sposta; rilascia per bloccare', gpost: 'Mirino: clicca per bloccarlo', gnotch: 'Tacca di mira: clicca per bloccarla', tpick: 'Premi sul mirino o sulla tacca e sposta; rilascia per bloccare', slide: 'Fai scorrere il dito in un punto qualsiasi dell’immagine', locked: 'Bloccato: clicca sull’immagine per spostarlo di nuovo', tolock: 'Clicca sull’immagine per bloccare', eang: 'Errore angolare', epar: 'Errore parallelo', atpost: 'al mirino', ontg: 'sul bersaglio', help: 'Premi sul mirino e spostalo (errore angolare), oppure sulla tacca di mira per spostare tacca e mirino insieme (errore parallelo). Rilascia per bloccarli. Il punto verde mostra dove va il colpo sul bersaglio. Doppio clic (o doppio tocco): ricentrare.', ma: 'Muovere il mirino (errore angolare)', mp: 'Muovere la tacca di mira (errore parallelo)', notch: 'Tacca di mira', post: 'Mirino', right: 'a destra', left: 'a sinistra', up: 'in alto', down: 'in basso', centred: 'ben allineato', imp: 'Impatto', from: 'dal centro', zone: 'zona', miss: 'fuori bersaglio', rule: 'A 10 m: 1 mm di spostamento del mirino nella tacca ≈ 29 mm sul bersaglio; 1 mm di spostamento di tacca e mirino insieme ≈ 1 mm sul bersaglio.', zoom: 'Gli spostamenti del mirino nella tacca sono ingranditi 3 volte per renderli visibili.', center: 'Ricentra', scene: 'Immagine di mira: tacca, mirino e bersaglio', target: 'Bersaglio pistola 10 m con l’impatto' },
    pt: { pis: "Pistola 10 m", car: "Carabina 10 m", rpost: "Ponto de mira anelar", rnotch: "Dioptro", vtop: "Vista de cima", vside: "Vista lateral", vnote: "esquema, fora de escala", eye: "olho", tgt: "alvo", los: "linha de mira", axis: "eixo do cano", srl: "Linha de mira", fs: "Ecrã inteiro", fsx: "Sair do ecrã inteiro", voice: 'Voz', voicet: 'Ler o tutorial em voz alta', demo: 'Tutorial', demostop: 'Parar o tutorial', dcap: ["Isto é o que vês quando apontas com uma pistola.", "Os dois blocos pretos em baixo: é o entalhe.", "No meio, o bloco que sobressai: é o ponto de mira.", "Ao longe, o alvo. O ponto verde mostra onde iria o tiro.", "Apontar bem é pôr o ponto de mira no meio do entalhe: a mesma luz branca à esquerda e à direita.", "E o topo do ponto de mira à mesma altura do topo do entalhe.", "Tudo alinhado: o tiro vai para o centro. 10,9!", "O ponto de mira desliza um bocadinho para a direita (0,3 mm)… e o tiro já sai do 10!", "Mais um pouco para a direita (0,6 mm): o tiro vai ainda mais longe. É o erro angular.", "Ponto de mira alto demais: o tiro vai para cima.", "Ponto de mira baixo demais: o tiro vai para baixo.", "Voltamos a pôr o ponto de mira no meio: outra vez 10,9.", "Agora o entalhe e o ponto de mira mexem-se juntos. Continuam alinhados, mas apontamos um pouco ao lado: é o erro paralelo.", "O tiro só vai um pouco ao lado: muito menos grave!", "Para mandar o tiro a 17 mm do centro, é preciso deslocar a pistola toda 17 mm…", "… enquanto com o ponto de mira bastam 0,6 mm! O ponto de mira conta quase 30 vezes mais.", "A reter: olha para o teu ponto de mira e mantém a mesma luz dos dois lados.", "A tua vez! Carrega no ponto de mira ou no entalhe e mexe-os.", "Mesmo por baixo do círculo preto, a zona cinzenta: é a zona de pontaria. O topo do ponto de mira deve ficar lá dentro, sem tocar no preto."], s10: 'Face ao 10', mbtn: 'Modo de utilização', mclose: 'Fechar', mlist: '<li><b>O ponto de mira</b>: carregue nele e mova-o. Mexe-se sozinho no entalhe: é o <b>erro angular</b>. A 10 m, 1 mm de desvio do ponto de mira desloca o impacto cerca de 29 mm.</li><li><b>O entalhe</b>: carregue nos blocos pretos e mova-os. Entalhe e ponto de mira mexem-se juntos, as luzes ficam iguais: é o <b>erro paralelo</b>. 1 mm de desvio dá cerca de 1 mm no alvo.</li><li><b>A sombra cinzenta</b> (durante o movimento): a zona de pontaria, por baixo do visual. O topo do ponto de mira deve ficar nela, ao centro do entalhe.</li><li><b>Solte</b> para fixar a posição. Durante o movimento, a peça cintila.</li><li><b>Duplo clique</b> (ou duplo toque): no ponto de mira recentra-o; no entalhe recentra-o; noutro sítio recentra tudo.</li><li><b>O alvo</b>: o ponto verde mostra onde vai o tiro. Em cima, os dois mostradores dão o desvio no alvo devido a cada erro (verde: o 10, laranja: até ao 9, vermelho: além). Em baixo à direita, o valor do tiro à décima.</li><li><b>A reter</b>: um pequeno desvio do ponto de mira custa muito mais do que um grande desvio do entalhe. Olhe para o ponto de mira, mantenha as luzes iguais.</li><li><b>O esquema em baixo</b> mostra o mesmo visto de cima (ou de lado): a linha de mira a tracejado e o eixo do cano. Com o ponto de mira, o eixo roda; com o entalhe, tudo se desloca em paralelo.</li><li><b>Linha de mira</b>: o cursor muda a distância entre o entalhe (ou o dioptro) e o ponto de mira. Quanto mais longa, menos um erro do ponto de mira desvia o tiro.</li><li><b>Carabina</b>: aponta-se através do dioptro (o grande círculo escuro) e o ponto de mira anelar rodeia o visual preto. Carregue no anel para o mover (erro angular), noutro sítio para mover dioptro e anel juntos (erro paralelo).</li>', spts: 'Pontos', sang: 'Angular', spar: 'Paralelo', pick: 'Carregue no ponto de mira ou no entalhe e mova; solte para fixar', gpost: 'Ponto de mira: clique para o fixar', gnotch: 'Entalhe: clique para o fixar', tpick: 'Carregue no ponto de mira ou no entalhe e mova; solte para fixar', slide: 'Deslize o dedo em qualquer ponto da imagem', locked: 'Fixado: clique na imagem para o mover de novo', tolock: 'Clique na imagem para fixar', eang: 'Erro angular', epar: 'Erro paralelo', atpost: 'no ponto de mira', ontg: 'no alvo', help: 'Carregue no ponto de mira e mova-o (erro angular), ou no entalhe para mover entalhe e ponto de mira juntos (erro paralelo). Solte para os fixar. O ponto verde mostra onde vai o tiro no alvo. Duplo clique (ou duplo toque): recentrar.', ma: 'Mover o ponto de mira (erro angular)', mp: 'Mover o entalhe (erro paralelo)', notch: 'Entalhe', post: 'Ponto de mira', right: 'à direita', left: 'à esquerda', up: 'em cima', down: 'em baixo', centred: 'bem alinhado', imp: 'Impacto', from: 'do centro', zone: 'zona', miss: 'fora do alvo', rule: 'A 10 m: 1 mm de desvio do ponto de mira no entalhe ≈ 29 mm no alvo; 1 mm de desvio do entalhe e do ponto de mira juntos ≈ 1 mm no alvo.', zoom: 'Os desvios do ponto de mira no entalhe são ampliados 3 vezes para serem visíveis.', center: 'Recentrar', scene: 'Imagem de pontaria: entalhe, ponto de mira e alvo', target: 'Alvo de pistola 10 m com o impacto' }
  };
  var T = I[LG] || I.fr, CL = LG === 'fr' ? ' : ' : ': ';
  function nf(x, d) { return Number(x).toLocaleString(LG === 'en' ? 'en-GB' : LG, { minimumFractionDigits: d, maximumFractionDigits: d }); }

  var SQG = (getComputedStyle(document.documentElement).getPropertyValue('--mts-sq-green') || '').trim() || '#14E5BF';   /* SPORT QUANTUM Green */
  var RP = 2.25;                                      /* rayon du plomb 4,5 mm */
  var DISCS = {                                       /* p : pistolet 10 m ; c : carabine 10 m (mm en cible) */
    p: { sr: 350, srMin: 250, srMax: 420, R10: 5.75, STEP: 8, RMAX: 77.75, blk: 7, sc: 1, KP: 1.5, card: 85, SX: 21, ax: 2.5, ay: 2, px: 75, py: 60 },
    c: { sr: 800, srMin: 600, srMax: 900, R10: 0.25, STEP: 2.5, RMAX: 22.75, blk: 4, sc: 3, KP: 3, card: 40, SX: 18, ax: 2, ay: 1.6, px: 35, py: 28 }
  };
  var DK = 'p', D = DISCS.p, SR = D.sr, KA = 10000 / SR;  /* KA : mm en cible pour 1 mm au guidon (ligne de mire SR) */
  function dec(d) { if (d - RP > D.RMAX) return 0; return Math.min(10.9, Math.floor(10 * (10 - (d - D.R10 - RP) / D.STEP) + 1e-9) / 10); }
  function ring(d) { if (d - RP > D.RMAX) return 0; if (d <= D.R10 + RP) return 10; return Math.max(1, 10 - Math.ceil((d - D.R10 - RP) / D.STEP)); }

  var css = '.sv-app{box-sizing:border-box;width:calc(100vw - 32px);margin:1rem 0 1rem calc(50% - 50vw + 16px);background:#fff;border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem}' +
    '.sv-help{margin:0 0 .7rem;font-size:.95rem}.sv-grid{display:grid;grid-template-columns:1fr;gap:.8rem;align-items:center}.sv-tg{order:-1}.sv-cv{order:1}' +
    '.sv-cv{display:block;width:100%;max-width:calc(33vh * 560 / 360);height:auto;margin:0 auto;border-radius:12px;background:#e7e5e3;touch-action:none;cursor:default}' +
    '.sv-tg svg{display:block;width:100%;max-width:min(320px,30vh);height:auto;margin:0 auto}' +
    '.sv-live{margin:.7rem 0 .2rem;font-size:1rem;min-height:1.4em}.sv-live b{font-variant-numeric:tabular-nums}.sv-z{display:inline-block;min-width:2.2em;text-align:center;padding:.05rem .45rem;border-radius:8px;background:var(--acc,#e0601f);color:#fff;font-weight:700}' +
    '.sv-dlg{max-width:min(560px,92vw);border:none;border-radius:16px;padding:1.2rem 1.4rem;box-shadow:0 20px 60px rgba(0,0,0,.3);color:var(--txt,#1b2430)}.sv-dlg::backdrop{background:rgba(15,20,28,.55)}.sv-dlg h3{margin:0 0 .6rem}.sv-dlg ul{margin:0 0 1rem;padding-left:1.2rem}.sv-dlg li{margin:.45rem 0;line-height:1.45}.sv-dlg form{text-align:right}.sv-dlg form button{font:inherit;padding:.45rem 1.2rem;border-radius:999px;border:none;background:var(--acc,#e0601f);color:#fff;font-weight:700;cursor:pointer}' +
    '.sv-cap{order:0;min-height:2.9em;display:flex;align-items:center;justify-content:center;line-height:1.35;margin:0 auto;max-width:640px;text-align:center;font-size:1.05rem;font-weight:400;color:#0A7A66}' +
    '@keyframes svhl{from{stroke-opacity:.25}to{stroke-opacity:1}}@keyframes svpt{from{stroke-width:.55}to{stroke-width:2.4}}' +
    '.sv-hl>circle:first-child{stroke:#e0601f!important;stroke-width:1.4!important;animation:svhl .55s ease-in-out infinite alternate}.sv-r10.sv-hl{stroke:#e0601f!important;stroke-width:1.2!important;animation:svhl .55s ease-in-out infinite alternate}.sv-pt.sv-hl{stroke:#e0601f!important;animation:svpt .55s ease-in-out infinite alternate}' +
    '.sv-foot button[aria-pressed=true]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff}.sv-foot button[aria-pressed=false] .sv-wave{opacity:.25}' +
    '.sv-foot{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center;justify-content:center;font-size:.82rem;color:var(--mut,#5a6676)}.sv-foot button{font:inherit;font-size:.9rem;padding:.35rem .9rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}' +
    '.sv-mode{display:flex;flex-wrap:wrap;gap:.4rem;margin:0 0 .7rem}.sv-mode button{font:inherit;font-size:.92rem;padding:.45rem 1rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}.sv-mode button[aria-pressed=true]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff;font-weight:700}' +
    '.sv-ind{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;margin:.8rem 0 0}.sv-ind>div{background:var(--bg,#f4f6f8);border:1px solid var(--line,#d3d9e1);border-radius:12px;padding:.55rem .75rem}.sv-it{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;font-size:.9rem}.sv-it span{font-variant-numeric:tabular-nums}.sv-bar{position:relative;height:12px;border-radius:99px;background:#e3e7ec;margin-top:.4rem;overflow:hidden}.sv-bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;transition:width .08s}' +
    '.sv-sch{order:2;display:block;width:100%;max-width:calc(33vh * 560 / 360);height:auto;margin:0 auto;border-radius:10px;background:#f4f6f8}' +
    '.sv-ctl{display:flex;flex-wrap:wrap;gap:.5rem 1.4rem;align-items:center;justify-content:center;margin:0 0 .7rem;font-size:.92rem}.sv-ctl .sv-mode{margin:0}.sv-sr{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;justify-content:center}.sv-sr input{width:160px;accent-color:var(--acc,#e0601f)}.sv-sr output{min-width:4.6em;font-variant-numeric:tabular-nums;font-weight:700}' +
    '.sv-app:fullscreen{width:100%;height:100%;margin:0;border-radius:0;border:none;overflow:auto;display:flex;flex-direction:column;justify-content:center}.sv-app:fullscreen .sv-cv,.sv-app:fullscreen .sv-sch{max-width:calc(40vh * 560 / 360)}.sv-app:fullscreen .sv-tg svg{max-width:min(420px,31vh)}' +
    '@media (max-width:760px){.sv-ind{grid-template-columns:1fr}}' +
    '@media (max-width:760px){.sv-grid{grid-template-columns:1fr;gap:.6rem}.sv-tg{order:-1}.sv-tg svg{max-width:min(72vw,40vh)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function arc(cx, cy, r, a0, a1) { return 'M' + (cx + r * Math.cos(a0)).toFixed(2) + ' ' + (cy + r * Math.sin(a0)).toFixed(2) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(2) + ' ' + (cy + r * Math.sin(a1)).toFixed(2); }
  function dial(k, cx, cy, lab) {                     /* même format que les points : titre + grand chiffre (mm en cible) */
    return '<g data-d="' + k + '"><circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="' + cx + '" y="' + (cy - 6.5) + '" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + lab + ' (mm)</text><text x="' + cx + '" y="' + (cy + 7) + '" font-weight="800" text-anchor="middle"><tspan class="v" font-size="11" fill="#2e9d5b">0</tspan><tspan class="w" font-size="4.6" fill="#5a6676" dx="1">/0</tspan></text></g>';
  }
  function tgtSVG() {                                 /* cible au style Sport Quantum : pistolet (échelle 1) ou carabine (agrandie ×3) */
    var s = D.sc, sw = (0.2 / s).toFixed(3), fs = (3.4 / s).toFixed(2);
    var g = '<svg viewBox="-82 -82 164 164" role="img" aria-label="' + T.target + ' (' + (DK === 'c' ? T.car : T.pis) + ')"><rect x="-82" y="-82" width="164" height="164" rx="6" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><g transform="scale(' + s + ')">';
    for (var z = 1; z <= 10; z++) {
      var rz = D.R10 + (10 - z) * D.STEP, bk = z >= D.blk, fl = bk ? '#000' : '#fff';
      if (DK === 'c' && z === 10) fl = '#fff';          /* carabine : le 10 est un point blanc */
      g += '<circle' + (z === 10 ? ' class="sv-r10"' : '') + ' r="' + rz + '" fill="' + fl + '" stroke="' + (bk ? '#fff' : '#000') + '" stroke-width="' + sw + '"/>';
    }
    if (DK === 'p') g += '<circle r="2.5" fill="none" stroke="#fff" stroke-width=".2"/>';
    for (z = 1; z <= 8; z++) { var m = D.R10 + (9.5 - z) * D.STEP, cz = z >= D.blk ? '#fff' : '#000'; [[m, 0], [-m, 0], [0, m], [0, -m]].forEach(function (q) { g += '<text x="' + q[0] + '" y="' + q[1] + '" font-size="' + fs + '" fill="' + cz + '" text-anchor="middle" dominant-baseline="central" font-family="Arial">' + z + '</text>'; }); }
    g += '<circle class="sv-pt" r="' + RP + '" fill="' + SQG + '" stroke="#0D6B5A" stroke-width="' + (0.55 / s).toFixed(3) + '"/></g>';
    g += dial('a', -64, -64, T.sang) + dial('p', 64, -64, T.spar);
    g += '<g data-d="s"><circle cx="64" cy="64" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="64" y="57.5" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + T.spts + '</text><text class="sv-sc" x="64" y="71" font-size="11" font-weight="800" text-anchor="middle" fill="#e0601f">10,9</text></g>' +
      '<g data-d="e"><circle cx="-64" cy="64" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="-64" y="57.5" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + T.s10 + '</text><text class="sv-lost" x="-64" y="71" font-size="11" font-weight="800" text-anchor="middle" fill="#2e9d5b">+0,9</text></g>';
    return g + '</svg>';
  }

  var FS = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  box.className = 'sv-app';
  box.innerHTML = '<div class="sv-ctl"><div class="sv-mode" role="group"><button type="button" data-k="p" aria-pressed="true">' + T.pis + '</button><button type="button" data-k="c" aria-pressed="false">' + T.car + '</button></div>' +
    '<label class="sv-sr">' + T.srl + ' <input type="range" step="5"> <output></output></label></div>' +
    '<div class="sv-grid"><p class="sv-cap mts-poppins" aria-live="polite"></p><canvas class="sv-cv" width="560" height="360" role="img" aria-label="' + T.scene + '"></canvas><canvas class="sv-sch" width="560" height="100" role="img" aria-label="' + T.vtop + ' / ' + T.vside + '"></canvas><div class="sv-tg">' + tgtSVG() + '</div></div>' +
    '<p class="sv-live" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></p><div class="sv-foot"><button type="button" data-a="demo">' + T.demo + '</button><button type="button" data-a="voice" aria-pressed="false" title="' + T.voicet + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:.35rem"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path class="sv-wave" d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>' + T.voice + '</button><button type="button" data-a="help">' + T.mbtn + '</button>' +
    (FS ? '<button type="button" data-a="fs"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="vertical-align:-2px;margin-right:.35rem"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span>' + T.fs + '</span></button>' : '') + '</div>' +
    '<dialog class="sv-dlg"><h3>' + T.mbtn + '</h3><ul>' + T.mlist + '</ul><form method="dialog"><button>' + T.mclose + '</button></form></dialog>';
  var cv = box.querySelector('.sv-cv'), c = cv.getContext('2d'), tg = box.querySelector('.sv-tg'), pt = box.querySelector('.sv-pt'), live = box.querySelector('.sv-live');
  var sch = box.querySelector('.sv-sch'), c2 = sch.getContext('2d'), H2 = 100;
  var W = 560, H = 360, DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * DPR; cv.height = H * DPR; c.scale(DPR, DPR);
  sch.width = W * DPR; sch.height = H2 * DPR; c2.scale(DPR, DPR);

  var CX = W / 2, TOPY = 232, PW = 85, NW = 129, KP, VR, CARD, VY, SX;
  function setGeom() {
    KA = 10000 / SR; KP = D.KP; SX = D.SX; VR = (D.R10 + (10 - D.blk) * D.STEP) * KP; CARD = D.card * KP;
    VY = DK === 'c' ? 168 : TOPY - 42 - VR;           /* carabine : visuel au centre du dioptre */
  }
  setGeom();
  var A = { x: 0, y: 0 }, P = { x: 0, y: 0 }, GRAB = null, DEMO = null, FADE = 0, HOVER = null, LASTW = 'a', MOUSE = false, TOUCH = false;   /* A : guidon (mm) ; P : cran ou dioptre + guidon décalés ensemble (mm en cible) */
  var FILT = false; try { c.filter = 'blur(2px)'; FILT = c.filter === 'blur(2px)'; c.filter = 'none'; } catch (e) {}
  function ringR() { return VR * 1.32; }               /* carabine : rayon intérieur du guidon annulaire (px) */

  function drawSch(x, y) {                            /* 4 : schéma vue de dessus (écart horizontal) ou de côté (écart vertical), pas à l'échelle */
    var top = Math.abs(x) >= Math.abs(y), hv = top ? 1 : -1, ax = top ? A.x : A.y, pp = top ? P.x : P.y, iv = top ? x : y;
    var y0 = 52, xe = 30, xr = 74, xf = xr + SR * 0.3, xt = 522, kT = 34 / D.px, kG = KA * kT * (xf - xr) / (xt - xr);
    function cl(v) { return Math.max(8, Math.min(H2 - 8, v)); }
    var yn = y0 + hv * pp * kT, yp = yn + hv * ax * kG, ya = y0 + hv * iv * kT;
    c2.fillStyle = '#f4f6f8'; c2.fillRect(0, 0, W, H2);
    c2.font = '700 11px system-ui,sans-serif'; c2.textAlign = 'left'; c2.textBaseline = 'alphabetic'; c2.fillStyle = '#1b2430'; c2.fillText(top ? T.vtop : T.vside, 8, 14);
    c2.font = 'italic 10px system-ui,sans-serif'; c2.fillStyle = '#5a6676'; c2.fillText(T.vnote, 8, H2 - 6);
    c2.save(); c2.setLineDash([5, 4]); c2.strokeStyle = '#5a6676'; c2.lineWidth = 1.3; c2.beginPath(); c2.moveTo(xe, y0); c2.lineTo(xt, y0); c2.stroke(); c2.restore();
    c2.font = '600 10px system-ui,sans-serif'; c2.textAlign = 'center'; c2.fillStyle = '#5a6676'; c2.fillText(T.los, (xf + xt) / 2, y0 - 6);
    c2.beginPath(); c2.ellipse(xe, y0, 9, 6, 0, 0, 7); c2.fillStyle = '#fff'; c2.fill(); c2.strokeStyle = '#1b2430'; c2.lineWidth = 1.4; c2.stroke();
    c2.beginPath(); c2.arc(xe + 3, y0, 2.6, 0, 7); c2.fillStyle = '#1b2430'; c2.fill();
    c2.fillStyle = '#5a6676'; c2.fillText(T.eye, xe, y0 + 20);
    var sl = (yp - yn) / (xf - xr);                   /* arme : axe passant par le cran (dioptre) et le guidon */
    c2.save(); c2.lineCap = 'round'; c2.strokeStyle = '#26282b'; c2.lineWidth = 6; c2.beginPath(); c2.moveTo(xr - 22, cl(yn - 22 * sl)); c2.lineTo(xf + 8, cl(yp + 8 * sl)); c2.stroke();
    c2.fillStyle = '#15181c'; c2.fillRect(xr - 2.5, cl(yn) - 9, 5, 18); c2.fillRect(xf - 2, cl(yp) - 7, 4, 14);
    c2.setLineDash([6, 4]); c2.strokeStyle = '#e0601f'; c2.lineWidth = 2; c2.beginPath(); c2.moveTo(xf + 8, cl(yp + 8 * sl)); c2.lineTo(xt, cl(ya)); c2.stroke(); c2.restore();
    c2.fillStyle = '#c4501a'; c2.textAlign = 'center'; c2.fillText(T.axis, (xf + xt) / 2, Math.min(H2 - 4, Math.max(12, (cl(yp) + cl(ya)) / 2 + (ya >= y0 ? 15 : -8))));
    var bR = Math.min(40, (D.R10 + (10 - D.blk) * D.STEP) * kT * 3);   /* cible de profil (partie noire) */
    c2.lineCap = 'butt'; c2.strokeStyle = '#b5bcc5'; c2.lineWidth = 3; c2.beginPath(); c2.moveTo(xt, y0 - 42); c2.lineTo(xt, y0 + 42); c2.stroke();
    c2.strokeStyle = '#000'; c2.lineWidth = 5; c2.beginPath(); c2.moveTo(xt, y0 - bR / 3); c2.lineTo(xt, y0 + bR / 3); c2.stroke();
    c2.beginPath(); c2.arc(xt, cl(ya), 4.5, 0, 7); c2.fillStyle = SQG; c2.fill(); c2.strokeStyle = '#0D6B5A'; c2.lineWidth = 1.2; c2.stroke();
    c2.fillStyle = '#5a6676'; c2.textAlign = 'right'; c2.fillText(T.tgt, W - 8, 14);
  }

  function draw() {
    c.fillStyle = '#e7e5e3'; c.fillRect(0, 0, W, H);
    if (FILT) c.filter = 'blur(4px)';
    c.fillStyle = '#25806F'; c.fillRect(CX - 1.95 * CARD, VY - 2.2 * CARD, 3.9 * CARD, 4.4 * CARD);
    c.fillStyle = '#FFC983'; c.fillRect(CX - CARD, VY - CARD, CARD * 2, CARD * 2);
    c.fillStyle = '#26282b'; c.beginPath(); c.arc(CX, VY, VR, 0, 7); c.fill();
    c.filter = 'none';
    var ox = P.x * KP, oy = -P.y * KP, x = P.x + A.x * KA, y = P.y + A.y * KA;
    c.beginPath(); c.arc(CX + x * KP, VY - y * KP, 5.5, 0, 7); c.fillStyle = SQG; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke();
    var MW = GRAB ? GRAB.w : DEMO ? DEMO.w : null, bl = MW && Math.floor(performance.now() / 180) % 2;   /* la pièce déplacée scintille */
    var gx, gy;
    if (DK === 'c') {                                 /* carabine : guidon annulaire puis dioptre (ouverture ronde floue) */
      var rcx = CX + ox + A.x * SX, rcy = VY + oy - A.y * SX, ri = ringR();
      c.beginPath(); c.arc(rcx, rcy, ri + 11, 0, 2 * Math.PI); c.moveTo(rcx + ri, rcy); c.arc(rcx, rcy, ri, 0, 2 * Math.PI, true); c.fillStyle = bl && MW === 'a' ? '#3a4049' : '#15181c'; c.fill('evenodd');
      var acx = CX + ox, acy = VY + oy, RD = 150, dc = bl && MW === 'p' ? '58,64,73' : '31,35,40';
      var dg = c.createRadialGradient(acx, acy, RD - 34, acx, acy, RD); dg.addColorStop(0, 'rgba(' + dc + ',0)'); dg.addColorStop(1, 'rgba(' + dc + ',1)');
      c.fillStyle = dg; c.fillRect(0, 0, W, H);
      gx = rcx; gy = rcy;
    } else {
      c.fillStyle = bl && MW === 'a' ? '#3a4049' : '#15181c'; c.fillRect(CX + ox + A.x * SX - PW / 2, TOPY + oy - A.y * SX, PW, H);
      c.fillStyle = bl && MW === 'p' ? '#3a4049' : '#1f2328'; c.fillRect(-W, TOPY + oy, W + CX + ox - NW / 2, H); c.fillRect(CX + ox + NW / 2, TOPY + oy, W * 2, H);
      gx = CX + ox + A.x * SX; gy = TOPY + oy - A.y * SX;
    }
    var la = GRAB || DEMO ? 1 : FADE ? Math.max(0, 1 - (performance.now() - FADE) / 900) : 0;   /* ombre guidon → impact */
    if (la > 0) {
      if (DK === 'p') {
        c.save(); c.translate(CX, (VY + VR + TOPY) / 2); c.scale(1, 22 / (VR * 1.05));   /* zone de visée : ombre grise douce sous le visuel */
        var zg = c.createRadialGradient(0, 0, 0, 0, 0, VR * 1.05);
        zg.addColorStop(0, 'rgba(70,78,90,' + (0.5 * la) + ')'); zg.addColorStop(.65, 'rgba(70,78,90,' + (0.3 * la) + ')'); zg.addColorStop(1, 'rgba(80,88,100,0)');
        c.fillStyle = zg; c.beginPath(); c.arc(0, 0, VR * 1.05, 0, 7); c.fill(); c.restore();
      }
      var ix2 = CX + x * KP, iy2 = VY - y * KP;
      c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,' + (0.5 * la) + ')'; c.shadowBlur = 8;
      c.strokeStyle = 'rgba(20,24,30,' + (0.28 * la) + ')'; c.lineWidth = 7; c.beginPath(); c.moveTo(gx, gy); c.lineTo(ix2, iy2); c.stroke();
      c.shadowBlur = 0; c.strokeStyle = 'rgba(20,24,30,' + (0.45 * la) + ')'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(gx, gy); c.lineTo(ix2, iy2); c.stroke();
      var ang = Math.atan(Math.hypot(A.x, A.y) / SR) * 180 / Math.PI, lab = nf(ang, 3) + '°';   /* angle de la ligne de mire avec l'axe du canon */
      c.font = '600 10px system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      var mx2 = gx + (ix2 - gx) * 0.18 + 7, my2 = gy + (iy2 - gy) * 0.18;
      c.globalAlpha = la; c.lineWidth = 3; c.strokeStyle = '#fff'; c.strokeText(lab, mx2, my2); c.fillStyle = '#1b2430'; c.fillText(lab, mx2, my2);
      c.globalAlpha = 1; c.textBaseline = 'alphabetic'; c.restore();
    }
    var HL = DEMO && DEMO.hl ? DEMO.hl : [], pu = 0.5 + 0.5 * Math.sin(performance.now() / 1000 * Math.PI * 3);   /* mise en évidence pendant la démo */
    function on(k) { return HL.indexOf(k) >= 0; }
    c.save(); c.strokeStyle = 'rgba(224,96,31,' + (0.35 + 0.65 * pu) + ')'; c.lineWidth = 3;
    if (on('tgt')) { c.strokeRect(CX - CARD - 4, VY - CARD - 4, CARD * 2 + 8, CARD * 2 + 8); }
    if (on('dot')) { c.beginPath(); c.arc(CX + x * KP, VY - y * KP, 9 + 6 * pu, 0, 7); c.stroke(); }
    if (on('light')) { var lx = CX + ox - NW / 2, px0 = CX + ox + A.x * SX - PW / 2;   /* lumières : blanc vif qui pulse + contour orange */ c.fillStyle = 'rgba(255,255,255,' + (0.55 + 0.45 * pu) + ')'; c.fillRect(lx, TOPY + oy, px0 - lx, H); c.fillRect(px0 + PW, TOPY + oy, lx + NW - px0 - PW, H); c.save(); c.lineWidth = 3; c.strokeStyle = '#e0601f'; c.strokeRect(lx + 1.5, TOPY + oy + 1.5, px0 - lx - 3, H); c.strokeRect(px0 + PW + 1.5, TOPY + oy + 1.5, lx + NW - px0 - PW - 3, H); c.restore();
      [(lx + px0) / 2, (px0 + PW + lx + NW) / 2].forEach(function (gx2, i) {   /* deux flèches vers les lumières */
        var tx2 = gx2 + (i ? 40 : -40), ty2 = TOPY + oy - 58 - 4 * pu, hx = gx2, hy = TOPY + oy + 14;
        c.strokeStyle = '#e0601f'; c.fillStyle = '#e0601f'; c.lineWidth = 3.5; c.lineCap = 'round';
        var an = Math.atan2(hy - ty2, hx - tx2);
        c.beginPath(); c.moveTo(tx2, ty2); c.lineTo(hx - 10 * Math.cos(an), hy - 10 * Math.sin(an)); c.stroke();   /* trait dans l'axe de la pointe */ c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx - 13 * Math.cos(an - 0.45), hy - 13 * Math.sin(an - 0.45)); c.lineTo(hx - 13 * Math.cos(an + 0.45), hy - 13 * Math.sin(an + 0.45)); c.closePath(); c.fill();
      }); }
    if (on('zone')) { c.setLineDash([7, 5]); c.lineWidth = 2.5; c.beginPath(); c.ellipse(CX, (VY + VR + TOPY) / 2, VR * 1.05 + 3 * pu, 22 + 2 * pu, 0, 0, 7); c.stroke(); c.setLineDash([]); c.lineWidth = 3; }
    if (on('top')) { c.setLineDash([8, 6]); c.beginPath(); c.moveTo(CX + ox - NW / 2 - 60, TOPY + oy); c.lineTo(CX + ox + NW / 2 + 60, TOPY + oy); c.stroke(); c.setLineDash([]); }
    c.restore();
    [['ang', '[data-d=a]'], ['par', '[data-d=p]'], ['pts', '[data-d=s]'], ['ecart', '[data-d=e]'], ['r10', '.sv-r10'], ['dot', '.sv-pt']].forEach(function (q) { var el = box.querySelector(q[1]); if (el) el.classList.toggle('sv-hl', on(q[0])); });
    drawSch(x, y);
    if (DEMO) {                                       /* bandeau « Tutoriel » en diagonale dans le coin */
      c.save(); c.translate(0, 0); c.rotate(-Math.PI / 4);
      c.fillStyle = 'rgba(224,96,31,.95)'; c.fillRect(-90, 44, 180, 26);
      c.fillStyle = '#fff'; c.font = '800 13px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(T.demo.toUpperCase(), 0, 57.5); c.restore(); c.textBaseline = 'alphabetic';
    }
    pt.setAttribute('cx', x.toFixed(2)); pt.setAttribute('cy', (-y).toFixed(2));
    pt.style.display = Math.hypot(x, y) * D.sc > 80 ? 'none' : '';
    var d = Math.hypot(x, y), r = ring(d);
    function dir(v, p, n, d) { return Math.abs(v) < 0.005 ? '' : nf(Math.abs(v), Math.abs(v) >= 10 ? 0 : Math.abs(v) >= 3 ? 1 : 2) + ' mm ' + (v > 0 ? p : n); }
    var h = [dir(A.x, T.right, T.left), dir(A.y, T.up, T.down)].filter(Boolean).join(', ') || T.centred;
    var hp = [dir(P.x, T.right, T.left), dir(P.y, T.up, T.down)].filter(Boolean).join(', ') || T.centred;
    var ea = Math.hypot(A.x, A.y), et = ea * KA, ep = Math.hypot(P.x, P.y);
    function setDial(k, v, m, dm) {                   /* grand : écart en cible ; petit après « / » : déplacement (guidon ou cran de mire) */
      var t = box.querySelector('[data-d=' + k + '] .v'); t.textContent = nf(v, DK === 'c' && v < 10 ? 1 : 0);
      box.querySelector('[data-d=' + k + '] .w').textContent = '/' + nf(m, dm);
      var g1 = D.R10 + RP; t.setAttribute('fill', v <= g1 ? '#2e9d5b' : v <= g1 + D.STEP ? '#e9a23b' : '#d9534f');
    }
    setDial('a', et, ea, 2); setDial('p', ep, ep, ep >= 10 ? 0 : 1);
    var sc = dec(d); box.querySelector('.sv-sc').textContent = sc ? nf(sc, 1) : '0';
    var lo = Math.round((sc - 10) * 10) / 10, le = box.querySelector('.sv-lost');   /* point moins 10 */
    le.textContent = (lo > 0 ? '+' : lo < 0 ? '−' : '') + nf(Math.abs(lo), 1); le.setAttribute('fill', lo < 0 ? '#d9534f' : '#2e9d5b');
    live.innerHTML = T.post + CL + '<b>' + h + '</b> · ' + T.notch + CL + '<b>' + hp + '</b>' + (hp === T.centred ? '' : ' (' + T.ontg + ')') + ' → ' + T.imp + CL + '<b>' + nf(d, 0) + ' mm</b> ' + T.from + ' · ' + (r ? T.zone + ' <span class="sv-z">' + r + '</span>' : '<span class="sv-z" style="background:#5a6676">' + T.miss + '</span>');
  }
  function pos(e) { var b = cv.getBoundingClientRect(), k = W / b.width; return { x: (e.clientX - b.left) * k, y: (e.clientY - b.top) * k }; }
  function hit(m, tol) {                              /* guidon (ou guidon annulaire), cran de mire (ou dioptre) ou rien */
    var ox = P.x * KP, oy = -P.y * KP;
    if (DK === 'c') {
      var dd = Math.hypot(m.x - (CX + ox + A.x * SX), m.y - (VY + oy - A.y * SX)), ri = ringR();
      return dd >= ri - 8 - tol && dd <= ri + 11 + tol ? 'a' : 'p';
    }
    var gx = CX + ox + A.x * SX - PW / 2, gy = TOPY + oy - A.y * SX;
    if (m.x >= gx - tol && m.x <= gx + PW + tol && m.y >= gy - tol) return 'a';
    if (m.y >= TOPY + oy - tol) return 'p';
    return null;
  }
  function blink() { if (GRAB || (FADE && performance.now() - FADE < 950)) { draw(); requestAnimationFrame(blink); } else if (FADE) { FADE = 0; draw(); } }
  function grab(w, m, touch) { FADE = 0; GRAB = { w: w, x: m.x, y: m.y, ax: A.x, ay: A.y, px: P.x, py: P.y, touch: touch }; LASTW = w; requestAnimationFrame(blink); }
  function drag(m) {
    var dx = m.x - GRAB.x, dy = m.y - GRAB.y, f = GRAB.touch ? 2 : 1;   /* au doigt, guidon deux fois plus fin */
    if (GRAB.w === 'a') { A.x = Math.max(-D.ax, Math.min(D.ax, GRAB.ax + dx / SX / f)); A.y = Math.max(-D.ay, Math.min(D.ay, GRAB.ay - dy / SX / f)); }
    else { P.x = Math.max(-D.px, Math.min(D.px, GRAB.px + dx / KP)); P.y = Math.max(-D.py, Math.min(D.py, GRAB.py - dy / KP)); }
  }
  var LASTDOWN = 0;
  cv.addEventListener('pointerdown', function (e) {
    var m = pos(e), now = performance.now();
    if (now - LASTDOWN < 320) {                       /* double clic ou double appui : recentrer */
      LASTDOWN = 0; GRAB = null; var w0 = hit(m, e.pointerType === 'mouse' ? 4 : 18);
      if (w0 !== 'p') { A.x = 0; A.y = 0; } if (w0 !== 'a') { P.x = 0; P.y = 0; }
      draw(); return;
    }
    LASTDOWN = now;
    if (e.pointerType === 'mouse') {                  /* appuyer et déplacer ; relâcher fixe */
      MOUSE = true; var w = hit(m, 4); if (w) { cv.setPointerCapture(e.pointerId); grab(w, m, false); }
    } else {
      TOUCH = true; cv.setPointerCapture(e.pointerId);
      grab(hit(m, 18) || LASTW, m, true);             /* touché ailleurs : on reprend le dernier choisi, sans le cacher */
    }
    HOVER = null; draw();
  });
  cv.addEventListener('pointermove', function (e) {
    var m = pos(e);
    if (GRAB) { drag(m); draw(); return; }
    if (e.pointerType === 'mouse') { MOUSE = true; var h = hit(m, 4); if (h !== HOVER) { HOVER = h; cv.style.cursor = h ? 'grab' : 'default'; } }
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function (e) { if (GRAB) { GRAB = null; FADE = performance.now(); requestAnimationFrame(blink); } }); });
  cv.addEventListener('pointerleave', function () { HOVER = null; });
  /* ---------- mode démo ---------- */
  var cap = box.querySelector('.sv-cap'), dbtn = box.querySelector('[data-a=demo]');
  /* ---------- barre de progression des animations (charte ergonomique du guide) : n étapes ; renvoie regler(étape, avancement de 0 à 1) ---------- */
  function barre(el, n, nom, dire) {
    if (!document.getElementById('mts-pg-css')) { var st = document.createElement('style'); st.id = 'mts-pg-css'; st.textContent = '.mts-pg{position:relative;box-sizing:border-box;width:100%;height:12px;border:1px solid #7b8794;border-radius:99px;overflow:hidden;background:rgba(123,135,148,.18)}.mts-pg i{display:block;height:100%;width:0;background:var(--acc,#12938a)}.mts-pg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(100% - 1px),#7b8794 0) 0 0/calc(100%/var(--n)) 100%}@media print{.mts-pg{display:none}}'; document.head.appendChild(st); }
    el.classList.add('mts-pg'); el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', nom); el.setAttribute('aria-valuemin', 0); el.innerHTML = '<i></i>'; var vu = -1;
    function regler(k, f) { el.firstChild.style.width = (100 * Math.min(1, (k + f) / n)).toFixed(2) + '%'; if (k !== vu) { vu = k; el.setAttribute('aria-valuenow', k + 1); el.setAttribute('aria-valuetext', dire(k + 1, n)); } }
    regler.etapes = function (m) { n = m; vu = -1; el.style.setProperty('--n', n); el.setAttribute('aria-valuemax', n); }; regler.etapes(n); return regler;
  }
  var gel = document.createElement('div'); gel.className = 'sv-pg'; gel.style.cssText = 'order:0;max-width:640px;margin:0 auto;visibility:hidden'; cap.insertAdjacentElement('afterend', gel);
  var USER = false, LOOPT = 0, G = null;
  function capFit() {                                 /* hauteur fixe = la plus longue légende : l'image en dessous ne bouge plus */
    var w = cap.clientWidth; if (!w) return;
    var m = cap.cloneNode(false); m.removeAttribute('aria-live'); m.setAttribute('aria-hidden', 'true');
    m.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;min-height:0;width:' + w + 'px';
    box.appendChild(m); var h = 0;
    T.dcap.forEach(function (t) { m.textContent = t; h = Math.max(h, m.offsetHeight); });
    box.removeChild(m); cap.style.minHeight = h + 'px';
  }
  var capT = 0; window.addEventListener('resize', function () { clearTimeout(capT); capT = setTimeout(capFit, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(capFit);
  var STEPS = [ /* [légende, guidon x, guidon y, cran x, cran y, pièce qui bouge, éléments mis en évidence] */
    [0, 0, 0, 0, 0, null], [1, 0, 0, 0, 0, null, ['p']], [2, 0, 0, 0, 0, null, ['a']], [3, 0, 0, 0, 0, null, ['dot']],
    [4, 0, 0, 0, 0, null, ['light']], [5, 0, 0, 0, 0, null, ['top']], [18, 0, 0, 0, 0, null, ['zone']], [6, 0, 0, 0, 0, null, ['pts', 'dot']],
    [7, 0.3, 0, 0, 0, 'a', ['r10', 'pts']], [8, 0.6, 0, 0, 0, 'a', ['ang', 'light']], [9, 0, 0.4, 0, 0, 'a', ['top', 'dot']], [10, 0, -0.4, 0, 0, 'a', ['top', 'dot']], [11, 0, 0, 0, 0, 'a', ['pts']],
    [12, 0, 0, 8, 0, 'p', ['par']], [13, 0, 0, 8, 0, null, ['dot', 'pts']], [14, 0, 0, 17, 0, 'p', ['par']], [15, 0.6, 0, 0, 0, 'a', ['ang']], [16, 0, 0, 0, 0, 'a', ['a', 'light']], [17, 0, 0, 0, 0, null]];
  /* ---------- voix off (synthèse vocale du navigateur) ---------- */
  var SS = window.speechSynthesis, VOICE = false, vbtn = box.querySelector('[data-a=voice]');
  var VL = { fr: 'fr-FR', en: 'en-GB', de: 'de-DE', es: 'es-ES', it: 'it-IT', pt: 'pt-PT' }[LG] || 'fr-FR';
  if (!SS || !window.SpeechSynthesisUtterance) vbtn.style.display = 'none';
  try { VOICE = !!SS && localStorage.getItem('mts-simu-voix') === '1'; } catch (e) {}
  vbtn.setAttribute('aria-pressed', VOICE);
  function say(txt) {
    if (!VOICE || !SS) return;
    SS.cancel();
    var u = new SpeechSynthesisUtterance(txt.replace(/…/g, ', ').replace(/(\d),(\d)/g, '$1 virgule $2'.replace('virgule', { fr: 'virgule', en: 'point', de: 'Komma', es: 'coma', it: 'virgola', pt: 'vírgula' }[LG] || 'virgule')));
    u.lang = VL; u.rate = 0.95;
    var vs = SS.getVoices().filter(function (v) { return v.lang && v.lang.slice(0, 2) === LG; }); if (vs.length) u.voice = vs[0];
    if (DEMO) { DEMO.talk = true; u.onend = u.onerror = function () { if (DEMO) DEMO.talk = false; }; }
    SS.speak(u);
  }
  vbtn.addEventListener('click', function () {
    VOICE = !VOICE; vbtn.setAttribute('aria-pressed', VOICE);
    try { localStorage.setItem('mts-simu-voix', VOICE ? '1' : '0'); } catch (e) {}
    if (!VOICE) { if (SS) SS.cancel(); if (DEMO) DEMO.talk = false; } else if (DEMO) say(cap.textContent);
  });
  function demoStop(msg) { if (SS) SS.cancel(); if (!DEMO) return; DEMO = null; if (msg) G(STEPS.length - 1, 1); else gel.style.visibility = 'hidden'; box.querySelectorAll('.sv-hl').forEach(function (e) { e.classList.remove('sv-hl'); }); dbtn.textContent = T.demo; cap.textContent = msg ? T.dcap[STEPS[STEPS.length - 1][0]] : ''; FADE = performance.now(); requestAnimationFrame(blink); }
  function demoRun(now) {
    if (!DEMO) return;
    var st = STEPS[DEMO.i], t = (now - DEMO.t0) / 1000, k = Math.min(1, t / 1.4), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    if (DEMO.k !== DEMO.i) { DEMO.k = DEMO.i; DEMO.from = { ax: A.x, ay: A.y, px: P.x, py: P.y }; cap.textContent = T.dcap[st[0]]; DEMO.ts = now; say(T.dcap[st[0]]); }
    var f = DEMO.from; A.x = f.ax + (st[1] - f.ax) * e; A.y = f.ay + (st[2] - f.ay) * e; P.x = f.px + (st[3] - f.px) * e; P.y = f.py + (st[4] - f.py) * e;
    var hl = st[6] || []; DEMO.hl = hl; DEMO.w = k < 1 && st[5] ? st[5] : hl.indexOf('a') >= 0 ? 'a' : hl.indexOf('p') >= 0 ? 'p' : null; draw();
    G(DEMO.i, Math.min(1, t / (2.6 + T.dcap[st[0]].length / (VOICE ? 14 : 22))));
    if (t > 2.6 + T.dcap[st[0]].length / 22 && (!DEMO.talk || now - DEMO.ts > 25000)) {   /* on attend aussi la fin de la voix */         /* temps de lecture selon la longueur du texte */
       DEMO.i++; DEMO.t0 = now; if (DEMO.i >= STEPS.length) { DEMO.i = STEPS.length - 1; demoStop(true); clearTimeout(LOOPT); LOOPT = setTimeout(function () { if (!USER && !DEMO && !GRAB) demoStart(); }, 5000); return; }   /* en boucle tant que l'usager n'intervient pas */ }
    requestAnimationFrame(demoRun);
  }
  dbtn.addEventListener('click', function () {
    if (DEMO) { USER = true; demoStop(false); return; }
    USER = false; demoStart();
  });
  cv.addEventListener('pointerdown', function () { USER = true; clearTimeout(LOOPT); if (DEMO) demoStop(false); }, true);
  function demoStart() { if (DEMO) return; G = G || barre(gel, STEPS.length, T.demo, function (k, n) { return k + ' / ' + n; }); gel.style.visibility = 'visible'; setDisc('p'); if (SR !== D.sr) setSR(D.sr); GRAB = null; DEMO = { i: 0, k: -1, t0: performance.now(), w: null }; dbtn.textContent = T.demostop; requestAnimationFrame(demoRun); }
  var DEMO_AUTO = false;                              /* démo lancée d'office quand l'application apparaît à l'écran */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting && !DEMO_AUTO) { DEMO_AUTO = true; io.disconnect(); demoStart(); } }, { threshold: 0.35 });
    io.observe(box);
  } else demoStart();
  /* lien « Simuler sa visée » (menu, sommaire) : centrer l'application à l'écran */
  function centre(smooth) { box.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' }); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#simulateur-visee"]');
    if (!a || (a.pathname && a.pathname !== location.pathname)) return;
    e.preventDefault(); e.stopPropagation();
    if (history.replaceState) history.replaceState(null, '', '#simulateur-visee');
    centre(true);
  }, true);
  if (location.hash === '#simulateur-visee') setTimeout(function () { centre(false); }, 350);
  var dlg = box.querySelector('.sv-dlg');
  box.querySelector('[data-a=help]').addEventListener('click', function () { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  /* 6 et 7 : pistolet / carabine, longueur de ligne de mire */
  var srIn = box.querySelector('.sv-sr input'), srOut = box.querySelector('.sv-sr output');
  function setSR(v) { SR = v; srIn.value = v; srOut.textContent = nf(v, 0) + ' mm'; setGeom(); draw(); }
  function setSlider() { srIn.min = D.srMin; srIn.max = D.srMax; srIn.value = SR; srOut.textContent = nf(SR, 0) + ' mm'; }
  function setDisc(k) {
    if (k === DK) return;
    DK = k; D = DISCS[k]; SR = D.sr; setGeom(); A.x = A.y = P.x = P.y = 0; LASTW = 'a';
    tg.innerHTML = tgtSVG(); pt = tg.querySelector('.sv-pt'); setSlider();
    box.querySelectorAll('.sv-mode button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === k); });
    draw();
  }
  box.querySelectorAll('.sv-mode button').forEach(function (b) { b.addEventListener('click', function () { USER = true; clearTimeout(LOOPT); if (DEMO) demoStop(false); setDisc(b.getAttribute('data-k')); }); });
  srIn.addEventListener('input', function () { if (DEMO) { USER = true; clearTimeout(LOOPT); demoStop(false); } setSR(+srIn.value); });
  setSlider();
  /* 8 : plein écran */
  var fsb = box.querySelector('[data-a=fs]');
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  if (fsb) {
    fsb.addEventListener('click', function () {
      if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      var r = box.requestFullscreen || box.webkitRequestFullscreen; if (r) { var q = r.call(box); if (q && q.catch) q.catch(function () {}); }
    });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) { document.addEventListener(ev, function () { fsb.querySelector('span').textContent = fsEl() === box ? T.fsx : T.fs; }); });
  }
  capFit(); draw();
})();
