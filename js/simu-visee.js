/* Simulateur de visée (pistolet 10 m), version simple : on déplace le guidon dans le cran avec la souris (ou le doigt),
   le point vert montre l'impact en cible. Erreur angulaire : 1 mm au guidon ≈ 10 000 / 350 ≈ 29 mm en cible à 10 m. 6 langues. */
(function () {
  'use strict';
  var box = document.getElementById('simu-visee');
  if (!box) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: { demo: 'Démo', demostop: 'Arrêter la démo', dcap: ["Tout est aligné : guidon au centre du cran, haut du guidon dans la zone de visée. 10,9.", "Le guidon glisse de 0,6 mm à droite dans le cran : la ligne de mire tourne, le coup part à 17 mm. C’est l’erreur angulaire.", "Retour au centre.", "Maintenant, le cran de mire et le guidon glissent ensemble, lumières égales : c’est l’erreur parallèle.", "Pour le même écart de 17 mm, il a fallu décaler tout l’ensemble de 17 mm, soit 29 fois plus qu’au guidon.", "Guidon trop haut de 0,4 mm : le coup part en haut.", "Les deux erreurs peuvent s’ajouter… ou se compenser. Regardez le guidon : c’est lui qui compte le plus.", "À vous ! Appuyez sur le guidon ou le cran de mire et déplacez-les."], s10: 'Écart au 10', mbtn: 'Mode d’emploi', mclose: 'Fermer', mlist: '<li><b>Le guidon</b> : appuyez dessus et déplacez-le. Il bouge seul dans le cran : c’est l’<b>erreur angulaire</b>. À 10 m, 1 mm de décalage au guidon déplace l’impact d’environ 29 mm.</li><li><b>Le cran de mire</b> : appuyez sur les blocs noirs et déplacez-les. Le cran et le guidon bougent ensemble, les lumières restent égales : c’est l’<b>erreur parallèle</b>. 1 mm de décalage donne environ 1 mm en cible.</li><li><b>L’ombre grise</b> (pendant le déplacement) : la zone de visée, sous le visuel. Le haut du guidon doit y rester, au centre du cran de mire.</li><li><b>Relâchez</b> pour fixer la position. Pendant le déplacement, la pièce scintille.</li><li><b>Double-clic</b> (ou double appui) : sur le guidon, il le recentre ; sur le cran de mire, il le recentre ; ailleurs, il recentre tout.</li><li><b>La cible</b> : le point vert montre où part le coup. En haut, les deux cadrans donnent l’écart en cible dû à chaque erreur (vert : le 10, orange : jusqu’au 9, rouge : au-delà). En bas à droite, la valeur du point au dixième.</li><li><b>À retenir</b> : un petit décalage du guidon coûte bien plus cher qu’un grand décalage du cran de mire. Regardez le guidon, gardez les lumières égales.</li>', spts: 'Points', sang: 'Angulaire', spar: 'Parallèle', pick: 'Appuyez sur le guidon ou le cran de mire et déplacez ; relâchez pour fixer', gpost: 'Guidon : cliquez pour le fixer', gnotch: 'Cran de mire : cliquez pour le fixer', tpick: 'Appuyez sur le guidon ou le cran de mire et déplacez ; relâchez pour fixer', slide: 'Glissez le doigt n’importe où sur l’image', locked: 'Fixé : cliquez sur l’image pour le déplacer à nouveau', tolock: 'Cliquez sur l’image pour fixer', eang: 'Erreur angulaire', epar: 'Erreur parallèle', atpost: 'au guidon', ontg: 'en cible', help: 'Appuyez sur le guidon et déplacez-le (erreur angulaire), ou sur le cran de mire pour déplacer le cran et le guidon ensemble (erreur parallèle). Relâchez pour les fixer. Le point vert montre où part le coup sur la cible. Double-clic (ou double appui) : recentrer.', ma: 'Bouger le guidon (erreur angulaire)', mp: 'Bouger le cran de mire (erreur parallèle)', notch: 'Cran de mire', post: 'Guidon', right: 'à droite', left: 'à gauche', up: 'en haut', down: 'en bas', centred: 'bien aligné', imp: 'Impact', from: 'du centre', zone: 'zone', miss: 'hors cible', rule: 'À 10 m : 1 mm de décalage du guidon dans le cran ≈ 29 mm en cible ; 1 mm de décalage du cran de mire et du guidon ensemble ≈ 1 mm en cible.', zoom: 'Les décalages du guidon dans le cran sont agrandis 3 fois pour être visibles.', center: 'Recentrer', scene: 'Image de visée : cran de mire, guidon et cible', target: 'Cible pistolet 10 m avec l’impact' },
    en: { demo: 'Demo', demostop: 'Stop the demo', dcap: ["Everything is aligned: front sight centred in the notch, its top in the aiming area. 10.9.", "The front sight slides 0.6 mm to the right in the notch: the sight line turns, the shot goes 17 mm out. This is the angular error.", "Back to the centre.", "Now the rear notch and front sight slide together, light gaps equal: this is the parallel error.", "For the same 17 mm gap, the whole set had to move 17 mm, 29 times more than the front sight.", "Front sight 0.4 mm too high: the shot goes high.", "Both errors can add up… or cancel out. Watch the front sight: it matters most.", "Your turn! Press the front sight or the rear notch and move them."], s10: 'Versus 10', mbtn: 'How to use', mclose: 'Close', mlist: '<li><b>The front sight</b>: press it and move it. It moves alone in the notch: this is the <b>angular error</b>. At 10 m, a 1 mm front sight shift moves the impact by about 29 mm.</li><li><b>The rear notch</b>: press the black blocks and move them. Notch and front sight move together, the light gaps stay equal: this is the <b>parallel error</b>. A 1 mm shift gives about 1 mm on the target.</li><li><b>The grey shadow</b> (while moving): the aiming area, below the bull. The top of the front sight should stay in it, centred in the rear notch.</li><li><b>Release</b> to lock the position. While moving, the piece flickers.</li><li><b>Double-click</b> (or double-tap): on the front sight it re-centres it; on the rear notch it re-centres it; elsewhere it re-centres everything.</li><li><b>The target</b>: the green dot shows where the shot goes. At the top, the two dials give the gap on the target caused by each error (green: the 10, orange: up to the 9, red: beyond). Bottom right, the score to the tenth.</li><li><b>Remember</b>: a small front sight shift costs far more than a large rear notch shift. Look at the front sight, keep the light gaps equal.</li>', spts: 'Score', sang: 'Angular', spar: 'Parallel', pick: 'Press the front sight or the rear notch and move; release to lock', gpost: 'Front sight: click to lock it', gnotch: 'Rear notch: click to lock it', tpick: 'Press the front sight or the rear notch and move; release to lock', slide: 'Slide your finger anywhere on the picture', locked: 'Locked: click the picture to move it again', tolock: 'Click the picture to lock', eang: 'Angular error', epar: 'Parallel error', atpost: 'at the front sight', ontg: 'on the target', help: 'Press the front sight and move it (angular error), or the rear notch to move notch and front sight together (parallel error). Release to lock them. The green dot shows where the shot goes on the target. Double-click (or double-tap): re-centre.', ma: 'Move the front sight (angular error)', mp: 'Move the rear notch (parallel error)', notch: 'Rear notch', post: 'Front sight', right: 'right', left: 'left', up: 'high', down: 'low', centred: 'well aligned', imp: 'Impact', from: 'from the centre', zone: 'ring', miss: 'off the target', rule: 'At 10 m: a 1 mm front sight shift in the notch ≈ 29 mm on the target; a 1 mm shift of notch and front sight together ≈ 1 mm on the target.', zoom: 'Front sight shifts in the notch are magnified 3 times to make them visible.', center: 'Re-centre', scene: 'Sight picture: rear notch, front sight and target', target: '10 m pistol target with the impact' },
    de: { demo: 'Demo', demostop: 'Demo beenden', dcap: ["Alles ist ausgerichtet: Korn mittig in der Kimme, Kornoberkante im Zielbereich. 10,9.", "Das Korn gleitet 0,6 mm nach rechts in der Kimme: die Visierlinie dreht sich, der Schuss sitzt 17 mm daneben. Das ist der Winkelfehler.", "Zurück zur Mitte.", "Jetzt gleiten Kimme und Korn zusammen, die Lichtspalten bleiben gleich: das ist der Parallelfehler.", "Für dieselbe Abweichung von 17 mm musste alles um 17 mm verschoben werden, 29-mal mehr als am Korn.", "Korn 0,4 mm zu hoch: der Schuss sitzt hoch.", "Beide Fehler können sich addieren … oder ausgleichen. Schauen Sie auf das Korn: es zählt am meisten.", "Jetzt Sie! Drücken Sie auf Korn oder Kimme und bewegen Sie sie."], s10: 'Zur 10', mbtn: 'Anleitung', mclose: 'Schließen', mlist: '<li><b>Das Korn</b>: drücken Sie darauf und bewegen Sie es. Es bewegt sich allein in der Kimme: das ist der <b>Winkelfehler</b>. In 10 m verschiebt 1 mm Kornabweichung den Treffer um etwa 29 mm.</li><li><b>Die Kimme</b>: drücken Sie auf die schwarzen Blöcke und bewegen Sie sie. Kimme und Korn bewegen sich zusammen, die Lichtspalten bleiben gleich: das ist der <b>Parallelfehler</b>. 1 mm Verschiebung ergibt etwa 1 mm auf der Scheibe.</li><li><b>Der graue Schatten</b> (beim Bewegen): der Zielbereich unter dem Spiegel. Die Kornoberkante soll darin bleiben, mittig in der Kimme.</li><li><b>Loslassen</b> fixiert die Position. Beim Bewegen flackert das Teil.</li><li><b>Doppelklick</b> (oder Doppeltippen): auf dem Korn zentriert er das Korn, auf der Kimme die Kimme, anderswo alles.</li><li><b>Die Scheibe</b>: der grüne Punkt zeigt, wo der Schuss sitzt. Oben zeigen zwei Anzeigen die Abweichung auf der Scheibe durch jeden Fehler (grün: die 10, orange: bis zur 9, rot: darüber hinaus). Unten rechts der Wert auf Zehntel.</li><li><b>Merke</b>: eine kleine Kornabweichung kostet viel mehr als eine große Verschiebung der Kimme. Schauen Sie auf das Korn, halten Sie die Lichtspalten gleich.</li>', spts: 'Ringe', sang: 'Winkel', spar: 'Parallel', pick: 'Auf Korn oder Kimme drücken und bewegen; loslassen zum Fixieren', gpost: 'Korn: zum Fixieren klicken', gnotch: 'Kimme: zum Fixieren klicken', tpick: 'Auf Korn oder Kimme drücken und bewegen; loslassen zum Fixieren', slide: 'Ziehen Sie den Finger irgendwo über das Bild', locked: 'Fixiert: klicken Sie auf das Bild, um wieder zu bewegen', tolock: 'Klicken Sie auf das Bild, um zu fixieren', eang: 'Winkelfehler', epar: 'Parallelfehler', atpost: 'am Korn', ontg: 'auf der Scheibe', help: 'Drücken Sie auf das Korn und bewegen Sie es (Winkelfehler), oder auf die Kimme, um Kimme und Korn zusammen zu bewegen (Parallelfehler). Loslassen fixiert sie. Der grüne Punkt zeigt, wo der Schuss auf der Scheibe sitzt. Doppelklick (oder Doppeltippen): zentrieren.', ma: 'Korn bewegen (Winkelfehler)', mp: 'Kimme bewegen (Parallelfehler)', notch: 'Kimme', post: 'Korn', right: 'rechts', left: 'links', up: 'hoch', down: 'tief', centred: 'gut ausgerichtet', imp: 'Treffer', from: 'von der Mitte', zone: 'Ring', miss: 'außerhalb der Scheibe', rule: 'In 10 m: 1 mm Kornabweichung in der Kimme ≈ 29 mm auf der Scheibe; 1 mm Verschiebung von Kimme und Korn zusammen ≈ 1 mm auf der Scheibe.', zoom: 'Die Kornverschiebungen in der Kimme sind dreifach vergrößert, damit man sie sieht.', center: 'Zentrieren', scene: 'Visierbild: Kimme, Korn und Scheibe', target: 'Luftpistolenscheibe 10 m mit dem Treffer' },
    es: { demo: 'Demo', demostop: 'Detener la demo', dcap: ["Todo está alineado: punto de mira centrado en la muesca, su parte alta en la zona de puntería. 10,9.", "El punto de mira se desliza 0,6 mm a la derecha en la muesca: la línea de mira gira y el disparo se va a 17 mm. Es el error angular.", "Vuelta al centro.", "Ahora la muesca y el punto de mira se deslizan juntos, con luces iguales: es el error paralelo.", "Para el mismo desvío de 17 mm, ha habido que mover todo el conjunto 17 mm, 29 veces más que el punto de mira.", "Punto de mira 0,4 mm demasiado alto: el disparo se va arriba.", "Los dos errores pueden sumarse… o compensarse. Mira el punto de mira: es lo que más cuenta.", "¡Te toca! Pulsa el punto de mira o la muesca y muévelos."], s10: 'Respecto al 10', mbtn: 'Instrucciones', mclose: 'Cerrar', mlist: '<li><b>El punto de mira</b>: púlsalo y muévelo. Se mueve solo en la muesca: es el <b>error angular</b>. A 10 m, 1 mm de desplazamiento del punto de mira mueve el impacto unos 29 mm.</li><li><b>La muesca</b>: pulsa los bloques negros y muévelos. Muesca y punto de mira se mueven juntos, las luces siguen iguales: es el <b>error paralelo</b>. 1 mm de desplazamiento da 1 mm aproximadamente en el blanco.</li><li><b>La sombra gris</b> (al mover): la zona de puntería, bajo el visual. La parte alta del punto de mira debe quedarse en ella, centrada en la muesca.</li><li><b>Suelta</b> para fijar la posición. Mientras se mueve, la pieza parpadea.</li><li><b>Doble clic</b> (o doble toque): en el punto de mira lo recentra; en la muesca la recentra; en otro sitio lo recentra todo.</li><li><b>El blanco</b>: el punto verde muestra dónde va el disparo. Arriba, los dos indicadores dan el desvío en el blanco debido a cada error (verde: el 10, naranja: hasta el 9, rojo: más allá). Abajo a la derecha, el valor del disparo con décimas.</li><li><b>Para recordar</b>: un pequeño desplazamiento del punto de mira cuesta mucho más que un gran desplazamiento de la muesca. Mira el punto de mira y mantén las luces iguales.</li>', spts: 'Puntos', sang: 'Angular', spar: 'Paralelo', pick: 'Pulsa el punto de mira o la muesca y mueve; suelta para fijar', gpost: 'Punto de mira: haz clic para fijarlo', gnotch: 'Muesca: haz clic para fijarla', tpick: 'Pulsa el punto de mira o la muesca y mueve; suelta para fijar', slide: 'Desliza el dedo por cualquier parte de la imagen', locked: 'Fijado: haz clic en la imagen para moverlo de nuevo', tolock: 'Haz clic en la imagen para fijar', eang: 'Error angular', epar: 'Error paralelo', atpost: 'en el punto de mira', ontg: 'en el blanco', help: 'Pulsa el punto de mira y muévelo (error angular), o la muesca para mover muesca y punto de mira juntos (error paralelo). Suelta para fijarlos. El punto verde muestra dónde va el disparo en el blanco. Doble clic (o doble toque): recentrar.', ma: 'Mover el punto de mira (error angular)', mp: 'Mover la muesca (error paralelo)', notch: 'Muesca', post: 'Punto de mira', right: 'a la derecha', left: 'a la izquierda', up: 'arriba', down: 'abajo', centred: 'bien alineado', imp: 'Impacto', from: 'del centro', zone: 'zona', miss: 'fuera del blanco', rule: 'A 10 m: 1 mm de desplazamiento del punto de mira en la muesca ≈ 29 mm en el blanco; 1 mm de desplazamiento de muesca y punto de mira juntos ≈ 1 mm en el blanco.', zoom: 'Los desplazamientos del punto de mira en la muesca se amplían 3 veces para que se vean.', center: 'Recentrar', scene: 'Imagen de puntería: muesca, punto de mira y blanco', target: 'Blanco de pistola 10 m con el impacto' },
    it: { demo: 'Demo', demostop: 'Ferma la demo', dcap: ["Tutto è allineato: mirino al centro della tacca, la sua parte alta nella zona di mira. 10,9.", "Il mirino scivola di 0,6 mm a destra nella tacca: la linea di mira ruota, il colpo va a 17 mm. È l’errore angolare.", "Ritorno al centro.", "Ora tacca e mirino scivolano insieme, luci uguali: è l’errore parallelo.", "Per lo stesso scarto di 17 mm, si è dovuto spostare tutto di 17 mm, 29 volte più che al mirino.", "Mirino troppo alto di 0,4 mm: il colpo va in alto.", "I due errori possono sommarsi… o compensarsi. Guarda il mirino: è lui che conta di più.", "Tocca a te! Premi sul mirino o sulla tacca e spostali."], s10: 'Rispetto al 10', mbtn: 'Istruzioni', mclose: 'Chiudi', mlist: '<li><b>Il mirino</b>: premilo e spostalo. Si muove da solo nella tacca: è l’<b>errore angolare</b>. A 10 m, 1 mm di spostamento del mirino sposta l’impatto di circa 29 mm.</li><li><b>La tacca di mira</b>: premi sui blocchi neri e spostali. Tacca e mirino si muovono insieme, le luci restano uguali: è l’<b>errore parallelo</b>. 1 mm di spostamento dà circa 1 mm sul bersaglio.</li><li><b>L’ombra grigia</b> (durante lo spostamento): la zona di mira, sotto il visuale. La parte alta del mirino deve restarci, al centro della tacca di mira.</li><li><b>Rilascia</b> per bloccare la posizione. Durante lo spostamento, il pezzo lampeggia.</li><li><b>Doppio clic</b> (o doppio tocco): sul mirino lo ricentra; sulla tacca la ricentra; altrove ricentra tutto.</li><li><b>Il bersaglio</b>: il punto verde mostra dove va il colpo. In alto, i due quadranti danno lo scarto sul bersaglio dovuto a ciascun errore (verde: il 10, arancione: fino al 9, rosso: oltre). In basso a destra, il valore del colpo al decimo.</li><li><b>Da ricordare</b>: un piccolo spostamento del mirino costa molto più di un grande spostamento della tacca. Guarda il mirino, mantieni le luci uguali.</li>', spts: 'Punti', sang: 'Angolare', spar: 'Parallelo', pick: 'Premi sul mirino o sulla tacca e sposta; rilascia per bloccare', gpost: 'Mirino: clicca per bloccarlo', gnotch: 'Tacca di mira: clicca per bloccarla', tpick: 'Premi sul mirino o sulla tacca e sposta; rilascia per bloccare', slide: 'Fai scorrere il dito in un punto qualsiasi dell’immagine', locked: 'Bloccato: clicca sull’immagine per spostarlo di nuovo', tolock: 'Clicca sull’immagine per bloccare', eang: 'Errore angolare', epar: 'Errore parallelo', atpost: 'al mirino', ontg: 'sul bersaglio', help: 'Premi sul mirino e spostalo (errore angolare), oppure sulla tacca di mira per spostare tacca e mirino insieme (errore parallelo). Rilascia per bloccarli. Il punto verde mostra dove va il colpo sul bersaglio. Doppio clic (o doppio tocco): ricentrare.', ma: 'Muovere il mirino (errore angolare)', mp: 'Muovere la tacca di mira (errore parallelo)', notch: 'Tacca di mira', post: 'Mirino', right: 'a destra', left: 'a sinistra', up: 'in alto', down: 'in basso', centred: 'ben allineato', imp: 'Impatto', from: 'dal centro', zone: 'zona', miss: 'fuori bersaglio', rule: 'A 10 m: 1 mm di spostamento del mirino nella tacca ≈ 29 mm sul bersaglio; 1 mm di spostamento di tacca e mirino insieme ≈ 1 mm sul bersaglio.', zoom: 'Gli spostamenti del mirino nella tacca sono ingranditi 3 volte per renderli visibili.', center: 'Ricentra', scene: 'Immagine di mira: tacca, mirino e bersaglio', target: 'Bersaglio pistola 10 m con l’impatto' },
    pt: { demo: 'Demonstração', demostop: 'Parar a demonstração', dcap: ["Tudo alinhado: ponto de mira ao centro do entalhe, o topo na zona de pontaria. 10,9.", "O ponto de mira desliza 0,6 mm para a direita no entalhe: a linha de mira roda, o tiro vai a 17 mm. É o erro angular.", "De volta ao centro.", "Agora o entalhe e o ponto de mira deslizam juntos, luzes iguais: é o erro paralelo.", "Para o mesmo desvio de 17 mm, foi preciso deslocar tudo 17 mm, 29 vezes mais do que no ponto de mira.", "Ponto de mira 0,4 mm alto demais: o tiro vai para cima.", "Os dois erros podem somar-se… ou compensar-se. Olhe para o ponto de mira: é o que mais conta.", "A sua vez! Carregue no ponto de mira ou no entalhe e mova-os."], s10: 'Face ao 10', mbtn: 'Modo de utilização', mclose: 'Fechar', mlist: '<li><b>O ponto de mira</b>: carregue nele e mova-o. Mexe-se sozinho no entalhe: é o <b>erro angular</b>. A 10 m, 1 mm de desvio do ponto de mira desloca o impacto cerca de 29 mm.</li><li><b>O entalhe</b>: carregue nos blocos pretos e mova-os. Entalhe e ponto de mira mexem-se juntos, as luzes ficam iguais: é o <b>erro paralelo</b>. 1 mm de desvio dá cerca de 1 mm no alvo.</li><li><b>A sombra cinzenta</b> (durante o movimento): a zona de pontaria, por baixo do visual. O topo do ponto de mira deve ficar nela, ao centro do entalhe.</li><li><b>Solte</b> para fixar a posição. Durante o movimento, a peça cintila.</li><li><b>Duplo clique</b> (ou duplo toque): no ponto de mira recentra-o; no entalhe recentra-o; noutro sítio recentra tudo.</li><li><b>O alvo</b>: o ponto verde mostra onde vai o tiro. Em cima, os dois mostradores dão o desvio no alvo devido a cada erro (verde: o 10, laranja: até ao 9, vermelho: além). Em baixo à direita, o valor do tiro à décima.</li><li><b>A reter</b>: um pequeno desvio do ponto de mira custa muito mais do que um grande desvio do entalhe. Olhe para o ponto de mira, mantenha as luzes iguais.</li>', spts: 'Pontos', sang: 'Angular', spar: 'Paralelo', pick: 'Carregue no ponto de mira ou no entalhe e mova; solte para fixar', gpost: 'Ponto de mira: clique para o fixar', gnotch: 'Entalhe: clique para o fixar', tpick: 'Carregue no ponto de mira ou no entalhe e mova; solte para fixar', slide: 'Deslize o dedo em qualquer ponto da imagem', locked: 'Fixado: clique na imagem para o mover de novo', tolock: 'Clique na imagem para fixar', eang: 'Erro angular', epar: 'Erro paralelo', atpost: 'no ponto de mira', ontg: 'no alvo', help: 'Carregue no ponto de mira e mova-o (erro angular), ou no entalhe para mover entalhe e ponto de mira juntos (erro paralelo). Solte para os fixar. O ponto verde mostra onde vai o tiro no alvo. Duplo clique (ou duplo toque): recentrar.', ma: 'Mover o ponto de mira (erro angular)', mp: 'Mover o entalhe (erro paralelo)', notch: 'Entalhe', post: 'Ponto de mira', right: 'à direita', left: 'à esquerda', up: 'em cima', down: 'em baixo', centred: 'bem alinhado', imp: 'Impacto', from: 'do centro', zone: 'zona', miss: 'fora do alvo', rule: 'A 10 m: 1 mm de desvio do ponto de mira no entalhe ≈ 29 mm no alvo; 1 mm de desvio do entalhe e do ponto de mira juntos ≈ 1 mm no alvo.', zoom: 'Os desvios do ponto de mira no entalhe são ampliados 3 vezes para serem visíveis.', center: 'Recentrar', scene: 'Imagem de pontaria: entalhe, ponto de mira e alvo', target: 'Alvo de pistola 10 m com o impacto' }
  };
  var T = I[LG] || I.fr, CL = LG === 'fr' ? ' : ' : ': ';
  function nf(x, d) { return Number(x).toLocaleString(LG === 'en' ? 'en-GB' : LG, { minimumFractionDigits: d, maximumFractionDigits: d }); }

  var SQG = (getComputedStyle(document.documentElement).getPropertyValue('--mts-sq-green') || '').trim() || '#14E5BF';   /* SPORT QUANTUM Green */
  var KA = 10000 / 350;                               /* mm en cible pour 1 mm au guidon */
  var R10 = 5.75, STEP = 8, RP = 2.25, RMAX = 77.75;  /* cible pistolet 10 m */
  function dec(d) { if (d - RP > RMAX) return 0; return Math.min(10.9, Math.floor(10 * (10 - (d - R10 - RP) / STEP) + 1e-9) / 10); }
  function ring(d) { if (d - RP > RMAX) return 0; if (d <= R10 + RP) return 10; return Math.max(1, 10 - Math.ceil((d - R10 - RP) / STEP)); }

  var css = '.sv-app{box-sizing:border-box;width:calc(100vw - 32px);margin:1rem 0 1rem calc(50% - 50vw + 16px);background:#fff;border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem}' +
    '.sv-help{margin:0 0 .7rem;font-size:.95rem}.sv-grid{display:grid;grid-template-columns:1fr;gap:.8rem;align-items:center}.sv-tg{order:-1}.sv-cv{order:1}' +
    '.sv-cv{display:block;width:100%;max-width:calc(36vh * 560 / 360);height:auto;margin:0 auto;border-radius:12px;background:#e7e5e3;touch-action:none;cursor:default}' +
    '.sv-tg svg{display:block;width:100%;max-width:min(320px,33vh);height:auto;margin:0 auto}' +
    '.sv-live{margin:.7rem 0 .2rem;font-size:1rem;min-height:1.4em}.sv-live b{font-variant-numeric:tabular-nums}.sv-z{display:inline-block;min-width:2.2em;text-align:center;padding:.05rem .45rem;border-radius:8px;background:var(--acc,#e0601f);color:#fff;font-weight:700}' +
    '.sv-dlg{max-width:min(560px,92vw);border:none;border-radius:16px;padding:1.2rem 1.4rem;box-shadow:0 20px 60px rgba(0,0,0,.3);color:var(--txt,#1b2430)}.sv-dlg::backdrop{background:rgba(15,20,28,.55)}.sv-dlg h3{margin:0 0 .6rem}.sv-dlg ul{margin:0 0 1rem;padding-left:1.2rem}.sv-dlg li{margin:.45rem 0;line-height:1.45}.sv-dlg form{text-align:right}.sv-dlg form button{font:inherit;padding:.45rem 1.2rem;border-radius:999px;border:none;background:var(--acc,#e0601f);color:#fff;font-weight:700;cursor:pointer}' +
    '.sv-cap{order:0;min-height:2.9em;display:flex;align-items:center;justify-content:center;line-height:1.35;margin:0 auto;max-width:640px;text-align:center;font-size:.95rem;font-weight:400;color:' + SQG + '}' +
    '.sv-foot{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center;justify-content:center;font-size:.82rem;color:var(--mut,#5a6676)}.sv-foot button{font:inherit;font-size:.9rem;padding:.35rem .9rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}' +
    '.sv-mode{display:flex;flex-wrap:wrap;gap:.4rem;margin:0 0 .7rem}.sv-mode button{font:inherit;font-size:.92rem;padding:.45rem 1rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}.sv-mode button[aria-pressed=true]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff;font-weight:700}' +
    '.sv-ind{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;margin:.8rem 0 0}.sv-ind>div{background:var(--bg,#f4f6f8);border:1px solid var(--line,#d3d9e1);border-radius:12px;padding:.55rem .75rem}.sv-it{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;font-size:.9rem}.sv-it span{font-variant-numeric:tabular-nums}.sv-bar{position:relative;height:12px;border-radius:99px;background:#e3e7ec;margin-top:.4rem;overflow:hidden}.sv-bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;transition:width .08s}' +
    '@media (max-width:760px){.sv-ind{grid-template-columns:1fr}}' +
    '@media (max-width:760px){.sv-grid{grid-template-columns:1fr;gap:.6rem}.sv-tg{order:-1}.sv-tg svg{max-width:min(72vw,40vh)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* cible : anneaux fixes + point vert */
  /* cible pistolet 10 m au style Sport Quantum (fond blanc, visuel noir, chiffres sur 4 axes) */
  var svg = '<svg viewBox="-82 -82 164 164" role="img" aria-label="' + T.target + '"><rect x="-82" y="-82" width="164" height="164" rx="6" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/>';
  for (var z = 1; z <= 10; z++) { var rz = R10 + (10 - z) * STEP, bk = z >= 7; svg += '<circle r="' + rz + '" fill="' + (bk ? '#000' : '#fff') + '" stroke="' + (bk ? '#fff' : '#000') + '" stroke-width=".2"/>'; }
  svg += '<circle r="2.5" fill="none" stroke="#fff" stroke-width=".2"/>';
  for (z = 1; z <= 8; z++) { var m = R10 + (9.5 - z) * STEP, cz = z >= 7 ? '#fff' : '#000'; [[m, 0], [-m, 0], [0, m], [0, -m]].forEach(function (q) { svg += '<text x="' + q[0] + '" y="' + q[1] + '" font-size="3.4" fill="' + cz + '" text-anchor="middle" dominant-baseline="central" font-family="Arial">' + z + '</text>'; }); }
  function arc(cx, cy, r, a0, a1) { return 'M' + (cx + r * Math.cos(a0)).toFixed(2) + ' ' + (cy + r * Math.sin(a0)).toFixed(2) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(2) + ' ' + (cy + r * Math.sin(a1)).toFixed(2); }
  function dial(k, cx, cy, lab) {                     /* même format que les points : titre + grand chiffre (mm en cible) */
    return '<g data-d="' + k + '"><circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="' + cx + '" y="' + (cy - 6.5) + '" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + lab + ' (mm)</text><text x="' + cx + '" y="' + (cy + 7) + '" font-weight="800" text-anchor="middle"><tspan class="v" font-size="11" fill="#2e9d5b">0</tspan><tspan class="w" font-size="4.6" fill="#5a6676" dx="1">/0</tspan></text></g>';
  }
  svg += dial('a', -64, -64, T.sang) + dial('p', 64, -64, T.spar);
  svg += '<g><circle cx="64" cy="64" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="64" y="57.5" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + T.spts + '</text><text class="sv-sc" x="64" y="71" font-size="11" font-weight="800" text-anchor="middle" fill="#e0601f">10,9</text></g>' +
    '<g><circle cx="-64" cy="64" r="16" fill="#fff" stroke="#d3d9e1" stroke-width=".4"/><text x="-64" y="57.5" font-size="3.1" font-weight="700" text-anchor="middle" fill="#5a6676">' + T.s10 + '</text><text class="sv-lost" x="-64" y="71" font-size="11" font-weight="800" text-anchor="middle" fill="#2e9d5b">+0,9</text></g>';
  svg += '<circle class="sv-pt" r="' + RP + '" fill="' + SQG + '" stroke="#0D6B5A" stroke-width=".55"/></svg>';

  box.className = 'sv-app';
  box.innerHTML = '<div class="sv-grid"><p class="sv-cap mts-poppins" aria-live="polite"></p><canvas class="sv-cv" width="560" height="360" role="img" aria-label="' + T.scene + '"></canvas><div class="sv-tg">' + svg + '</div></div>' +
    '<p class="sv-live" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></p><div class="sv-foot"><button type="button" data-a="demo">' + T.demo + '</button><button type="button" data-a="help">' + T.mbtn + '</button></div>' +
    '<dialog class="sv-dlg"><h3>' + T.mbtn + '</h3><ul>' + T.mlist + '</ul><form method="dialog"><button>' + T.mclose + '</button></form></dialog>';
  var cv = box.querySelector('canvas'), c = cv.getContext('2d'), pt = box.querySelector('.sv-pt'), live = box.querySelector('.sv-live');
  var W = 560, H = 360, DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * DPR; cv.height = H * DPR; c.scale(DPR, DPR);

  var SX = 21, CX = W / 2, TOPY = 232, PW = 85, NW = 112, KP = 1.5, VR = 29.75 * KP, CARD = 85 * KP, VY = TOPY - 42 - VR;
  var A = { x: 0, y: 0 }, P = { x: 0, y: 0 }, GRAB = null, DEMO = null, FADE = 0, HOVER = null, LASTW = 'a', MOUSE = false, TOUCH = false;   /* A : guidon dans le cran (mm) ; P : cran + guidon décalés ensemble (mm en cible) */                             /* décalage du guidon dans le cran (mm) */
  var FILT = false; try { c.filter = 'blur(2px)'; FILT = c.filter === 'blur(2px)'; c.filter = 'none'; } catch (e) {}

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
    c.fillStyle = bl && MW === 'a' ? '#3a4049' : '#15181c'; c.fillRect(CX + ox + A.x * SX - PW / 2, TOPY + oy - A.y * SX, PW, H);
    c.fillStyle = bl && MW === 'p' ? '#3a4049' : '#1f2328'; c.fillRect(-W, TOPY + oy, W + CX + ox - NW / 2, H); c.fillRect(CX + ox + NW / 2, TOPY + oy, W * 2, H);
    var la = GRAB || DEMO ? 1 : FADE ? Math.max(0, 1 - (performance.now() - FADE) / 900) : 0;   /* ombre guidon → impact */
    if (la > 0) {
      c.save(); c.translate(CX, (VY + VR + TOPY) / 2); c.scale(1, 22 / (VR * 1.05));   /* zone de visée : ombre grise douce sous le visuel */
      var zg = c.createRadialGradient(0, 0, 0, 0, 0, VR * 1.05);
      zg.addColorStop(0, 'rgba(70,78,90,' + (0.5 * la) + ')'); zg.addColorStop(.65, 'rgba(70,78,90,' + (0.3 * la) + ')'); zg.addColorStop(1, 'rgba(80,88,100,0)');
      c.fillStyle = zg; c.beginPath(); c.arc(0, 0, VR * 1.05, 0, 7); c.fill(); c.restore();
      var gx = CX + ox + A.x * SX, gy = TOPY + oy - A.y * SX, ix2 = CX + x * KP, iy2 = VY - y * KP;
      c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,' + (0.5 * la) + ')'; c.shadowBlur = 8;
      c.strokeStyle = 'rgba(20,24,30,' + (0.28 * la) + ')'; c.lineWidth = 7; c.beginPath(); c.moveTo(gx, gy); c.lineTo(ix2, iy2); c.stroke();
      c.shadowBlur = 0; c.strokeStyle = 'rgba(20,24,30,' + (0.45 * la) + ')'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(gx, gy); c.lineTo(ix2, iy2); c.stroke();
      var ang = Math.atan(Math.hypot(A.x, A.y) / 350) * 180 / Math.PI, lab = nf(ang, 3) + '°';   /* angle de la ligne de mire avec l'axe du canon */
      c.font = '600 10px system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      var mx2 = gx + (ix2 - gx) * 0.18 + 7, my2 = gy + (iy2 - gy) * 0.18;
      c.globalAlpha = la; c.lineWidth = 3; c.strokeStyle = '#fff'; c.strokeText(lab, mx2, my2); c.fillStyle = '#1b2430'; c.fillText(lab, mx2, my2);
      c.globalAlpha = 1; c.textBaseline = 'alphabetic'; c.restore();
    }
    if (false) {                                      /* étiquette retirée */
      var tx = TOUCH && !MOUSE ? T.tpick : T.pick;
      if (!GRAB) {
        c.font = '600 13px system-ui,sans-serif'; c.textAlign = 'left';
        var w = c.measureText(tx).width + 20; c.fillStyle = GRAB ? 'rgba(224,96,31,.92)' : 'rgba(27,36,48,.7)';
        c.beginPath(); if (c.roundRect) c.roundRect(10, 10, w, 26, 13); else c.rect(10, 10, w, 26); c.fill();
        c.fillStyle = '#fff'; c.fillText(tx, 20, 28);
      }
    }
    if (DEMO) {                                       /* bandeau « Démo » en diagonale dans le coin */
      c.save(); c.translate(0, 0); c.rotate(-Math.PI / 4);
      c.fillStyle = 'rgba(224,96,31,.95)'; c.fillRect(-90, 44, 180, 26);
      c.fillStyle = '#fff'; c.font = '800 13px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(T.demo.length > 6 ? 'DEMO' : T.demo.toUpperCase(), 0, 57.5); c.restore(); c.textBaseline = 'alphabetic';
    }
    pt.setAttribute('cx', x.toFixed(2)); pt.setAttribute('cy', (-y).toFixed(2));
    pt.style.display = Math.hypot(x, y) > 80 ? 'none' : '';
    var d = Math.hypot(x, y), r = ring(d);
    function dir(v, p, n, d) { return Math.abs(v) < 0.005 ? '' : nf(Math.abs(v), Math.abs(v) >= 10 ? 0 : Math.abs(v) >= 3 ? 1 : 2) + ' mm ' + (v > 0 ? p : n); }
    var h = [dir(A.x, T.right, T.left), dir(A.y, T.up, T.down)].filter(Boolean).join(', ') || T.centred;
    var hp = [dir(P.x, T.right, T.left), dir(P.y, T.up, T.down)].filter(Boolean).join(', ') || T.centred;
    var ea = Math.hypot(A.x, A.y), et = ea * KA, ep = Math.hypot(P.x, P.y);
    function setDial(k, v, m, dm) {                   /* grand : écart en cible ; petit après « / » : déplacement (guidon ou cran de mire) */
      var t = box.querySelector('[data-d=' + k + '] .v'); t.textContent = nf(v, 0);
      box.querySelector('[data-d=' + k + '] .w').textContent = '/' + nf(m, dm);
      t.setAttribute('fill', v <= 8 ? '#2e9d5b' : v <= 16 ? '#e9a23b' : '#d9534f');
    }
    setDial('a', et, ea, 2); setDial('p', ep, ep, ep >= 10 ? 0 : 1);
    var sc = dec(d); box.querySelector('.sv-sc').textContent = sc ? nf(sc, 1) : '0';
    var lo = Math.round((sc - 10) * 10) / 10, le = box.querySelector('.sv-lost');   /* point moins 10 */
    le.textContent = (lo > 0 ? '+' : lo < 0 ? '−' : '') + nf(Math.abs(lo), 1); le.setAttribute('fill', lo < 0 ? '#d9534f' : '#2e9d5b');
    live.innerHTML = T.post + CL + '<b>' + h + '</b> · ' + T.notch + CL + '<b>' + hp + '</b>' + (hp === T.centred ? '' : ' (' + T.ontg + ')') + ' → ' + T.imp + CL + '<b>' + nf(d, 0) + ' mm</b> ' + T.from + ' · ' + (r ? T.zone + ' <span class="sv-z">' + r + '</span>' : '<span class="sv-z" style="background:#5a6676">' + T.miss + '</span>');
  }
  function pos(e) { var b = cv.getBoundingClientRect(), k = W / b.width; return { x: (e.clientX - b.left) * k, y: (e.clientY - b.top) * k }; }
  function hit(m, tol) {                              /* guidon, cran de mire ou rien */
    var ox = P.x * KP, oy = -P.y * KP, gx = CX + ox + A.x * SX - PW / 2, gy = TOPY + oy - A.y * SX;
    if (m.x >= gx - tol && m.x <= gx + PW + tol && m.y >= gy - tol) return 'a';
    if (m.y >= TOPY + oy - tol) return 'p';
    return null;
  }
  function blink() { if (GRAB || (FADE && performance.now() - FADE < 950)) { draw(); requestAnimationFrame(blink); } else if (FADE) { FADE = 0; draw(); } }
  function grab(w, m, touch) { FADE = 0; GRAB = { w: w, x: m.x, y: m.y, ax: A.x, ay: A.y, px: P.x, py: P.y, touch: touch }; LASTW = w; requestAnimationFrame(blink); }
  function drag(m) {
    var dx = m.x - GRAB.x, dy = m.y - GRAB.y, f = GRAB.touch ? 2 : 1;   /* au doigt, guidon deux fois plus fin */
    if (GRAB.w === 'a') { A.x = Math.max(-2.5, Math.min(2.5, GRAB.ax + dx / SX / f)); A.y = Math.max(-2, Math.min(2, GRAB.ay - dy / SX / f)); }
    else { P.x = Math.max(-75, Math.min(75, GRAB.px + dx / KP)); P.y = Math.max(-60, Math.min(60, GRAB.py - dy / KP)); }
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
  var STEPS = [ /* [légende, guidon x, guidon y, cran x, cran y, pièce qui bouge] */
    [0, 0, 0, 0, 0, null], [1, 0.6, 0, 0, 0, 'a'], [2, 0, 0, 0, 0, 'a'], [3, 0, 0, 9, 0, 'p'], [4, 0, 0, 17, 0, 'p'],
    [5, 0, 0.4, 0, 0, 'a'], [6, 0.35, 0.1, -10, -3, 'a'], [7, 0, 0, 0, 0, 'p']];
  function demoStop(msg) { if (!DEMO) return; DEMO = null; dbtn.textContent = T.demo; cap.textContent = msg ? T.dcap[7] : ''; FADE = performance.now(); requestAnimationFrame(blink); }
  function demoRun(now) {
    if (!DEMO) return;
    var st = STEPS[DEMO.i], t = (now - DEMO.t0) / 1000, k = Math.min(1, t / 1.4), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    if (DEMO.k !== DEMO.i) { DEMO.k = DEMO.i; DEMO.from = { ax: A.x, ay: A.y, px: P.x, py: P.y }; cap.textContent = T.dcap[st[0]]; }
    var f = DEMO.from; A.x = f.ax + (st[1] - f.ax) * e; A.y = f.ay + (st[2] - f.ay) * e; P.x = f.px + (st[3] - f.px) * e; P.y = f.py + (st[4] - f.py) * e;
    DEMO.w = k < 1 ? st[5] : null; draw();
    if (t > 4.2) { DEMO.i++; DEMO.t0 = now; if (DEMO.i >= STEPS.length) { DEMO.i = STEPS.length - 1; demoStop(true); return; } }
    requestAnimationFrame(demoRun);
  }
  dbtn.addEventListener('click', function () {
    if (DEMO) { demoStop(false); return; }
    demoStart();
  });
  cv.addEventListener('pointerdown', function () { if (DEMO) demoStop(false); }, true);
  function demoStart() { if (DEMO) return; GRAB = null; DEMO = { i: 0, k: -1, t0: performance.now(), w: null }; dbtn.textContent = T.demostop; requestAnimationFrame(demoRun); }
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
  draw();
})();
