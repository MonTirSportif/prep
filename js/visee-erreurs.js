/* Erreur parallèle, erreur angulaire : 5 visuels interactifs (6 langues). */
(function () {
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: {
      anim_t: 'Le tireur en mouvement', anim_p: 'Touchez un bouton : l’arme, la ligne de mire, l’image de visée et l’impact changent ensemble.',
      ok: 'Juste', par: 'Erreur parallèle', ang: 'Erreur angulaire', play: 'Animer', stop: 'Arrêter',
      cap_ok: 'Guidon centré dans le cran, lumières égales : l’impact est au centre.',
      cap_par: 'Cran et guidon glissent ensemble : la ligne reste parallèle, l’écart en cible reste petit.',
      cap_ang: 'Le guidon se décale dans le cran : la ligne pivote, l’écart grandit jusqu’à la cible.',
      sight: 'Image de visée', impact: 'Impact',
      calc_t: 'Le calculateur d’écart', calc_p: 'Réglez le décalage et la distance : l’écart en cible et la zone touchée s’affichent.',
      type: 'Type d’erreur', front: 'Décalage', dist: 'Distance', gap: 'Écart en cible', zone: 'Zone touchée',
      n_par: 'Erreur parallèle : l’écart en cible égale le décalage, quelle que soit la distance.',
      n_ang: 'Erreur angulaire : le décalage du guidon est multiplié par la distance divisée par la longueur de la ligne de mire (environ 35 cm).',
      quiz_t: 'Trouvez l’erreur', quiz_p: '10 images de visée tirées au hasard : juste, erreur parallèle ou erreur angulaire ?',
      good: 'Bonne réponse !', bad: 'Raté : c’était ', next: 'Suivante', score: 'Score', again: 'Recommencer',
      end: 'Terminé ! Score : ', q: 'Question ',
      loupe_t: 'La loupe sur la ligne de mire', loupe_p: 'Le bras bouge toujours un peu. Tirez quelques coups, puis décalez le guidon et recommencez : comparez les groupements.',
      fire: 'Tirer', clear: 'Effacer', misal: 'Guidon décalé', shots: 'coups',
      l_cap: 'Le bougé du bras déplace tout le bloc (erreur parallèle) : le groupement reste serré. Un guidon décalé déplace tout le groupement.',
      dist_t: 'La même erreur à 10, 25 et 50 m', dist_p: 'Un guidon décalé de 1 mm, à trois distances. Chaque cible est dessinée à la même échelle que son impact.',
      at: 'à', ring_t: 'zone', t10: 'cible pistolet 10 m', t25: 'cible C50 (25 et 50 m)', miss: 'hors cible'
    },
    en: {
      anim_t: 'The shooter in motion', anim_p: 'Tap a button: the gun, the sight line, the sight picture and the impact change together.',
      ok: 'Correct', par: 'Parallel error', ang: 'Angular error', play: 'Animate', stop: 'Stop',
      cap_ok: 'Front sight centred in the rear notch, equal light gaps: the impact is in the centre.',
      cap_par: 'Rear and front sight slide together: the line stays parallel, the gap on the target stays small.',
      cap_ang: 'The front sight shifts in the rear notch: the line pivots, the gap grows all the way to the target.',
      sight: 'Sight picture', impact: 'Impact',
      calc_t: 'The gap calculator', calc_p: 'Set the offset and the distance: the gap on the target and the ring hit are shown.',
      type: 'Type of error', front: 'Offset', dist: 'Distance', gap: 'Gap on the target', zone: 'Ring hit',
      n_par: 'Parallel error: the gap on the target equals the offset, whatever the distance.',
      n_ang: 'Angular error: the front sight offset is multiplied by the distance divided by the sight radius (about 35 cm).',
      quiz_t: 'Spot the error', quiz_p: '10 random sight pictures: correct, parallel error or angular error?',
      good: 'Correct!', bad: 'Missed: it was ', next: 'Next', score: 'Score', again: 'Start again',
      end: 'Finished! Score: ', q: 'Question ',
      loupe_t: 'The sight line under the magnifying glass', loupe_p: 'The arm always moves a little. Fire a few shots, then shift the front sight and fire again: compare the groups.',
      fire: 'Fire', clear: 'Clear', misal: 'Front sight shifted', shots: 'shots',
      l_cap: 'Arm movement shifts the whole block (parallel error): the group stays tight. A shifted front sight moves the whole group.',
      dist_t: 'The same error at 10, 25 and 50 m', dist_p: 'A front sight shifted by 1 mm, at three distances. Each target is drawn to the same scale as its impact.',
      at: 'at', ring_t: 'ring', t10: '10 m pistol target', t25: 'C50 target (25 and 50 m)', miss: 'off the target'
    },
    es: {
      anim_t: 'El tirador en movimiento', anim_p: 'Pulsa un botón: el arma, la línea de mira, la imagen de puntería y el impacto cambian a la vez.',
      ok: 'Correcta', par: 'Error paralelo', ang: 'Error angular', play: 'Animar', stop: 'Parar',
      cap_ok: 'Punto de mira centrado en la muesca, luces iguales: el impacto está en el centro.',
      cap_par: 'Alza y punto de mira se desplazan juntos: la línea sigue paralela, el desvío en el blanco es pequeño.',
      cap_ang: 'El punto de mira se desplaza en la muesca: la línea gira y el desvío crece hasta el blanco.',
      sight: 'Imagen de puntería', impact: 'Impacto',
      calc_t: 'La calculadora de desvío', calc_p: 'Ajusta el desplazamiento y la distancia: se muestran el desvío en el blanco y la zona alcanzada.',
      type: 'Tipo de error', front: 'Desplazamiento', dist: 'Distancia', gap: 'Desvío en el blanco', zone: 'Zona alcanzada',
      n_par: 'Error paralelo: el desvío en el blanco es igual al desplazamiento, sea cual sea la distancia.',
      n_ang: 'Error angular: el desplazamiento del punto de mira se multiplica por la distancia dividida por la longitud de la línea de mira (unos 35 cm).',
      quiz_t: 'Encuentra el error', quiz_p: '10 imágenes de puntería al azar: ¿correcta, error paralelo o error angular?',
      good: '¡Correcto!', bad: 'Fallo: era ', next: 'Siguiente', score: 'Puntuación', again: 'Empezar de nuevo',
      end: '¡Terminado! Puntuación: ', q: 'Pregunta ',
      loupe_t: 'La línea de mira con lupa', loupe_p: 'El brazo siempre se mueve un poco. Dispara unos tiros, luego desplaza el punto de mira y repite: compara las agrupaciones.',
      fire: 'Disparar', clear: 'Borrar', misal: 'Punto de mira desplazado', shots: 'disparos',
      l_cap: 'El movimiento del brazo desplaza todo el conjunto (error paralelo): la agrupación sigue cerrada. Un punto de mira desplazado mueve toda la agrupación.',
      dist_t: 'El mismo error a 10, 25 y 50 m', dist_p: 'Un punto de mira desplazado 1 mm, a tres distancias. Cada blanco está dibujado a la misma escala que su impacto.',
      at: 'a', ring_t: 'zona', t10: 'blanco de pistola 10 m', t25: 'blanco C50 (25 y 50 m)', miss: 'fuera del blanco'
    },
    de: {
      anim_t: 'Der Schütze in Bewegung', anim_p: 'Tippen Sie auf eine Taste: Waffe, Visierlinie, Zielbild und Treffer ändern sich gemeinsam.',
      ok: 'Richtig', par: 'Parallelfehler', ang: 'Winkelfehler', play: 'Animieren', stop: 'Stopp',
      cap_ok: 'Korn mittig in der Kimme, gleiche Lichtspalten: Der Treffer sitzt in der Mitte.',
      cap_par: 'Kimme und Korn verschieben sich gemeinsam: Die Linie bleibt parallel, die Abweichung bleibt klein.',
      cap_ang: 'Das Korn verschiebt sich in der Kimme: Die Linie dreht sich, die Abweichung wächst bis zur Scheibe.',
      sight: 'Zielbild', impact: 'Treffer',
      calc_t: 'Der Abweichungsrechner', calc_p: 'Stellen Sie Versatz und Entfernung ein: Abweichung und getroffener Ring werden angezeigt.',
      type: 'Fehlerart', front: 'Versatz', dist: 'Entfernung', gap: 'Abweichung auf der Scheibe', zone: 'Getroffener Ring',
      n_par: 'Parallelfehler: Die Abweichung auf der Scheibe entspricht dem Versatz, unabhängig von der Entfernung.',
      n_ang: 'Winkelfehler: Der Versatz des Korns wird mit der Entfernung geteilt durch die Visierlänge (etwa 35 cm) multipliziert.',
      quiz_t: 'Finde den Fehler', quiz_p: '10 zufällige Zielbilder: richtig, Parallelfehler oder Winkelfehler?',
      good: 'Richtig!', bad: 'Daneben: Es war ', next: 'Weiter', score: 'Punkte', again: 'Neu starten',
      end: 'Fertig! Punkte: ', q: 'Frage ',
      loupe_t: 'Die Visierlinie unter der Lupe', loupe_p: 'Der Arm bewegt sich immer ein wenig. Geben Sie einige Schüsse ab, verschieben Sie dann das Korn und schießen Sie erneut: Vergleichen Sie die Trefferbilder.',
      fire: 'Schießen', clear: 'Löschen', misal: 'Korn verschoben', shots: 'Schüsse',
      l_cap: 'Die Armbewegung verschiebt den ganzen Block (Parallelfehler): Das Trefferbild bleibt eng. Ein verschobenes Korn verschiebt das ganze Trefferbild.',
      dist_t: 'Derselbe Fehler auf 10, 25 und 50 m', dist_p: 'Ein um 1 mm verschobenes Korn auf drei Entfernungen. Jede Scheibe ist im selben Maßstab wie ihr Treffer gezeichnet.',
      at: 'auf', ring_t: 'Ring', t10: 'Luftpistolenscheibe 10 m', t25: 'Scheibe C50 (25 und 50 m)', miss: 'außerhalb der Scheibe'
    },
    pt: {
      anim_t: 'O atirador em movimento', anim_p: 'Toque num botão: a arma, a linha de mira, a imagem de pontaria e o impacto mudam em conjunto.',
      ok: 'Correta', par: 'Erro paralelo', ang: 'Erro angular', play: 'Animar', stop: 'Parar',
      cap_ok: 'Ponto de mira centrado na alça, luzes iguais: o impacto fica no centro.',
      cap_par: 'Alça e ponto de mira deslizam juntos: a linha continua paralela, o desvio no alvo é pequeno.',
      cap_ang: 'O ponto de mira desloca-se na alça: a linha roda e o desvio aumenta até ao alvo.',
      sight: 'Imagem de pontaria', impact: 'Impacto',
      calc_t: 'A calculadora de desvio', calc_p: 'Ajuste o desvio e a distância: aparecem o desvio no alvo e a zona atingida.',
      type: 'Tipo de erro', front: 'Desvio', dist: 'Distância', gap: 'Desvio no alvo', zone: 'Zona atingida',
      n_par: 'Erro paralelo: o desvio no alvo é igual ao deslocamento, qualquer que seja a distância.',
      n_ang: 'Erro angular: o desvio do ponto de mira é multiplicado pela distância dividida pelo comprimento da linha de mira (cerca de 35 cm).',
      quiz_t: 'Encontre o erro', quiz_p: '10 imagens de pontaria ao acaso: correta, erro paralelo ou erro angular?',
      good: 'Certo!', bad: 'Errado: era ', next: 'Seguinte', score: 'Pontuação', again: 'Recomeçar',
      end: 'Terminado! Pontuação: ', q: 'Pergunta ',
      loupe_t: 'A linha de mira à lupa', loupe_p: 'O braço mexe sempre um pouco. Dispare alguns tiros, depois desloque o ponto de mira e repita: compare os agrupamentos.',
      fire: 'Disparar', clear: 'Apagar', misal: 'Ponto de mira deslocado', shots: 'tiros',
      l_cap: 'O movimento do braço desloca o conjunto (erro paralelo): o agrupamento continua apertado. Um ponto de mira deslocado move todo o agrupamento.',
      dist_t: 'O mesmo erro a 10, 25 e 50 m', dist_p: 'Um ponto de mira deslocado 1 mm, a três distâncias. Cada alvo está desenhado à mesma escala que o seu impacto.',
      at: 'a', ring_t: 'zona', t10: 'alvo de pistola 10 m', t25: 'alvo C50 (25 e 50 m)', miss: 'fora do alvo'
    },
    it: {
      anim_t: 'Il tiratore in movimento', anim_p: 'Tocca un pulsante: arma, linea di mira, immagine di mira e impatto cambiano insieme.',
      ok: 'Corretta', par: 'Errore parallelo', ang: 'Errore angolare', play: 'Anima', stop: 'Ferma',
      cap_ok: 'Mirino centrato nella tacca, luci uguali: l’impatto è al centro.',
      cap_par: 'Tacca e mirino scivolano insieme: la linea resta parallela, lo scarto sul bersaglio resta piccolo.',
      cap_ang: 'Il mirino si sposta nella tacca: la linea ruota e lo scarto cresce fino al bersaglio.',
      sight: 'Immagine di mira', impact: 'Impatto',
      calc_t: 'Il calcolatore dello scarto', calc_p: 'Regola lo spostamento e la distanza: compaiono lo scarto sul bersaglio e la zona colpita.',
      type: 'Tipo di errore', front: 'Spostamento', dist: 'Distanza', gap: 'Scarto sul bersaglio', zone: 'Zona colpita',
      n_par: 'Errore parallelo: lo scarto sul bersaglio è uguale allo spostamento, qualunque sia la distanza.',
      n_ang: 'Errore angolare: lo spostamento del mirino è moltiplicato per la distanza divisa per la lunghezza della linea di mira (circa 35 cm).',
      quiz_t: 'Trova l’errore', quiz_p: '10 immagini di mira a caso: corretta, errore parallelo o errore angolare?',
      good: 'Giusto!', bad: 'Sbagliato: era ', next: 'Avanti', score: 'Punteggio', again: 'Ricomincia',
      end: 'Finito! Punteggio: ', q: 'Domanda ',
      loupe_t: 'La linea di mira con la lente', loupe_p: 'Il braccio si muove sempre un po’. Spara qualche colpo, poi sposta il mirino e ripeti: confronta le rosate.',
      fire: 'Spara', clear: 'Cancella', misal: 'Mirino spostato', shots: 'colpi',
      l_cap: 'Il movimento del braccio sposta tutto il blocco (errore parallelo): la rosata resta stretta. Un mirino spostato sposta tutta la rosata.',
      dist_t: 'Lo stesso errore a 10, 25 e 50 m', dist_p: 'Un mirino spostato di 1 mm, a tre distanze. Ogni bersaglio è disegnato alla stessa scala del suo impatto.',
      at: 'a', ring_t: 'zona', t10: 'bersaglio pistola 10 m', t25: 'bersaglio C50 (25 e 50 m)', miss: 'fuori bersaglio'
    }
  };
  var T = I[LG] || I.fr;
  var K = '#1b2430', G = '#888780', OK = '#12938a', ER = '#e0601f', LN = '#c9d0d9';
  var NS = 'http://www.w3.org/2000/svg';
  function nf(x, d) { return x.toLocaleString(LG === 'en' ? 'en-GB' : LG, { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
  var SR = 350; /* longueur de la ligne de mire, mm */
  var TG = { /* rayon de la zone 10, pas entre zones, rayon du projectile (mm) */
    10: { r10: 5.75, st: 8, rp: 2.25, rmax: 77.75 },
    25: { r10: 25, st: 25, rp: 2.8, rmax: 250 },
    50: { r10: 25, st: 25, rp: 2.8, rmax: 250 }
  };
  function ring(off, D) {
    var t = TG[D]; if (off - t.rp > t.rmax) return 0;
    if (off <= t.r10 + t.rp) return 10;
    return Math.max(1, 10 - Math.ceil((off - t.r10 - t.rp) / t.st));
  }
  function target(cx, cy, R, D, mm2px) {
    var t = TG[D], s = '';
    for (var z = 1; z <= 10; z++) {
      var r = (t.r10 + (10 - z) * t.st) * mm2px; if (r > R + 0.5) continue;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '" fill="none" stroke="' + LN + '" stroke-width="0.8"/>';
    }
    var black = (D === 10 ? 29.75 : 100) * mm2px;
    s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + black.toFixed(1) + '" fill="' + G + '" opacity=".45"/>' + s;
    return s;
  }
  var css = '.ve-app{background:#fff;border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem;margin:1rem 0}' +
    '.ve-app h3{margin:0 0 .3rem}.ve-app .ve-p{margin:0 0 .6rem;color:var(--mut,#5a6676);font-size:.92rem}' +
    '.ve-app svg{width:100%;height:auto;display:block;max-width:560px;margin:0 auto}' +
    '.ve-bt{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;margin:.6rem 0}' +
    '.ve-bt button{font:inherit;font-size:.9rem;padding:.4rem .8rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}' +
    '.ve-bt button.on{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff}' +
    '.ve-cap{text-align:center;font-size:.9rem;color:var(--mut,#5a6676);margin:.3rem 0 0;min-height:2.6em}' +
    '.ve-g{transition:transform .7s ease}.ve-row{display:flex;gap:.6rem;align-items:center;justify-content:center;flex-wrap:wrap;margin:.4rem 0;font-size:.92rem}' +
    '.ve-row input[type=range]{width:min(260px,60vw)}.ve-out{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;font-size:.95rem;margin:.3rem 0}' +
    '.ve-out b{font-size:1.2rem;color:var(--acc,#e0601f)}@media (prefers-reduced-motion:reduce){.ve-g{transition:none}}';
  if (!document.getElementById('ve-css')) { var st = document.createElement('style'); st.id = 've-css'; st.textContent = css; document.head.appendChild(st); }

  /* Image de visée : cran (2 blocs) + guidon ; dx du bloc, dp du guidon dans le cran */
  function sightPic(cx, cy, w, dx, dp) {
    var u = w / 100, s = '<circle cx="' + cx + '" cy="' + (cy - 30 * u) + '" r="' + 16 * u + '" fill="' + G + '" opacity=".5"/>';
    var x = cx + dx * u;
    s += '<rect x="' + (x - 40 * u) + '" y="' + cy + '" width="' + 30 * u + '" height="' + 28 * u + '" fill="' + K + '"/>';
    s += '<rect x="' + (x + 10 * u) + '" y="' + cy + '" width="' + 30 * u + '" height="' + 28 * u + '" fill="' + K + '"/>';
    s += '<rect x="' + (x - 5 * u + dp * u) + '" y="' + cy + '" width="' + 10 * u + '" height="' + 28 * u + '" fill="' + K + '"/>';
    return s;
  }

  var B = {
    anim: function (box) {
      box.innerHTML = '<h3>' + T.anim_t + '</h3><p class="ve-p">' + T.anim_p + '</p>' +
        '<svg viewBox="0 0 380 300" role="img" aria-label="' + T.anim_t + '">' +
        '<g stroke="' + K + '" stroke-width="2.2" fill="none" stroke-linecap="round"><circle cx="44" cy="62" r="12"/><line x1="44" y1="74" x2="44" y2="160"/><line x1="44" y1="160" x2="32" y2="215"/><line x1="44" y1="160" x2="56" y2="215"/><line x1="44" y1="92" x2="100" y2="74"/></g>' +
        '<line x1="56" y1="66" x2="345" y2="66" stroke="' + LN + '" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<g class="ve-g" data-k="gun" style="transform-origin:102px 74px"><line x1="112" y1="66" x2="345" y2="66" stroke="' + ER + '" stroke-width="1.8"/><rect x="98" y="68" width="8" height="14" rx="2" fill="' + K + '"/><rect x="98" y="66" width="34" height="5" rx="1" fill="' + K + '"/></g>' +
        '<line x1="350" y1="30" x2="350" y2="110" stroke="' + K + '" stroke-width="3"/><text x="350" y="128" text-anchor="middle" font-size="12" fill="#5a6676">10 m</text>' +
        '<g fill="none" stroke="' + LN + '"><rect x="70" y="236" width="120" height="58" rx="8"/><rect x="220" y="236" width="120" height="58" rx="8"/></g>' +
        '<circle cx="130" cy="252" r="9" fill="' + G + '" opacity=".5"/>' +
        '<g class="ve-g" data-k="notch"><rect x="102" y="266" width="20" height="20" fill="' + K + '"/><rect x="138" y="266" width="20" height="20" fill="' + K + '"/><g class="ve-g" data-k="post"><rect x="126" y="266" width="8" height="20" fill="' + K + '"/></g></g>' +
        '<circle cx="280" cy="265" r="24" fill="none" stroke="' + LN + '"/><circle cx="280" cy="265" r="14" fill="none" stroke="' + LN + '"/><circle cx="280" cy="265" r="7" fill="' + G + '" opacity=".5"/>' +
        '<circle class="ve-g" data-k="imp" cx="280" cy="265" r="4.5" fill="' + OK + '"/>' +
        '<text x="130" y="229" text-anchor="middle" font-size="12" fill="#5a6676">' + T.sight + '</text><text x="280" y="229" text-anchor="middle" font-size="12" fill="#5a6676">' + T.impact + '</text></svg>' +
        '<div class="ve-bt"><button data-m="ok" class="on">' + T.ok + '</button><button data-m="par">' + T.par + '</button><button data-m="ang">' + T.ang + '</button><button data-a="1">' + T.play + '</button></div><p class="ve-cap"></p>';
      var S = { ok: ['none', 'none', 'none', 'none', OK, T.cap_ok], par: ['translateY(8px)', 'translateX(-9px)', 'none', 'translateX(-6px)', ER, T.cap_par], ang: ['rotate(4deg)', 'none', 'translateX(-5px)', 'translateX(-20px)', ER, T.cap_ang] };
      var q = function (k) { return box.querySelector('[data-k=' + k + ']'); }, tm = null, ab = box.querySelector('[data-a]');
      function go(m) { var s = S[m]; q('gun').style.transform = s[0]; q('notch').style.transform = s[1]; q('post').style.transform = s[2]; q('imp').style.transform = s[3]; q('imp').setAttribute('fill', s[4]); box.querySelector('.ve-cap').textContent = s[5]; box.querySelectorAll('[data-m]').forEach(function (b) { b.classList.toggle('on', b.dataset.m === m); }); }
      function stop() { if (tm) { clearInterval(tm); tm = null; ab.textContent = T.play; ab.classList.remove('on'); } }
      box.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { stop(); go(b.dataset.m); }; });
      ab.onclick = function () { if (tm) { stop(); return; } var o = ['ok', 'par', 'ok', 'ang'], i = 0; ab.textContent = T.stop; ab.classList.add('on'); go('ok'); tm = setInterval(function () { i = (i + 1) % 4; go(o[i]); }, 1800); };
      go('ok');
    },
    calc: function (box) {
      box.innerHTML = '<h3>' + T.calc_t + '</h3><p class="ve-p">' + T.calc_p + '</p>' +
        '<div class="ve-bt" data-g="t"><button data-v="ang" class="on">' + T.ang + '</button><button data-v="par">' + T.par + '</button></div>' +
        '<div class="ve-row"><label>' + T.front + ' : <b data-o="mm"></b></label><input type="range" min="0" max="2" step="0.1" value="1"></div>' +
        '<div class="ve-bt" data-g="d"><button data-v="10" class="on">10 m</button><button data-v="25">25 m</button><button data-v="50">50 m</button></div>' +
        '<div class="ve-out"><span>' + T.gap + ' : <b data-o="gap"></b></span><span>' + T.zone + ' : <b data-o="z"></b></span></div>' +
        '<svg viewBox="0 0 380 220" role="img" aria-label="' + T.calc_t + '"></svg><p class="ve-cap"></p>';
      var ty = 'ang', D = 10, rg = box.querySelector('input'), sv = box.querySelector('svg');
      function upd() {
        var d = parseFloat(rg.value), off = ty === 'ang' ? d * D * 1000 / SR : d, z = ring(off, D), t = TG[D];
        box.querySelector('[data-o=mm]').textContent = nf(d, 1) + ' mm';
        box.querySelector('[data-o=gap]').textContent = off >= 10 ? nf(off / 10, 1) + ' cm' : nf(off, 1) + ' mm';
        box.querySelector('[data-o=z]').textContent = z ? z : T.miss;
        var R = 95, k = R / t.rmax, ix = 190 - Math.min(off, t.rmax * 1.08) * k;
        sv.innerHTML = target(190, 110, R, D, k) + '<circle cx="190" cy="110" r="2" fill="' + K + '"/><circle cx="' + ix.toFixed(1) + '" cy="110" r="' + Math.max(3, t.rp * k).toFixed(1) + '" fill="' + (off < 0.05 ? OK : ER) + '"/>' +
          '<text x="190" y="216" text-anchor="middle" font-size="12" fill="#5a6676">' + (D === 10 ? T.t10 : T.t25) + '</text>';
        box.querySelector('.ve-cap').textContent = ty === 'ang' ? T.n_ang : T.n_par;
      }
      box.querySelectorAll('[data-g] button').forEach(function (b) { b.onclick = function () { var g = b.parentNode.dataset.g; b.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); if (g === 't') ty = b.dataset.v; else D = +b.dataset.v; upd(); }; });
      rg.oninput = upd; upd();
    },
    quiz: function (box) {
      box.innerHTML = '<h3>' + T.quiz_t + '</h3><p class="ve-p">' + T.quiz_p + '</p><p class="ve-cap" data-o="h" style="min-height:0"></p>' +
        '<svg viewBox="0 0 380 170" role="img" aria-label="' + T.quiz_t + '"></svg>' +
        '<div class="ve-bt" data-g="a"><button data-v="ok">' + T.ok + '</button><button data-v="par">' + T.par + '</button><button data-v="ang">' + T.ang + '</button></div>' +
        '<p class="ve-cap" data-o="r"></p><div class="ve-bt"><button data-n="1">' + T.next + '</button></div>';
      var n = 0, sc = 0, cur, done, sv = box.querySelector('svg'), nb = box.querySelector('[data-n]');
      function q() {
        var k = ['ok', 'par', 'ang'][Math.floor(Math.random() * 3)], sg = Math.random() < .5 ? -1 : 1;
        var dx = k === 'par' ? sg * (10 + Math.random() * 14) : 0, dp = k === 'ang' ? sg * (2.5 + Math.random() * 2.5) : 0;
        cur = k; done = false; n++;
        sv.innerHTML = '<rect x="90" y="10" width="200" height="150" rx="12" fill="#f4f6f8" stroke="' + LN + '"/>' + sightPic(190, 90, 180, dx, dp);
        box.querySelector('[data-o=h]').textContent = T.q + n + ' / 10 · ' + T.score + ' : ' + sc;
        box.querySelector('[data-o=r]').textContent = ''; nb.style.visibility = 'hidden';
        box.querySelectorAll('[data-g=a] button').forEach(function (b) { b.classList.remove('on'); b.disabled = false; });
      }
      box.querySelectorAll('[data-g=a] button').forEach(function (b) {
        b.onclick = function () {
          if (done) return; done = true; var ok = b.dataset.v === cur; if (ok) sc++;
          box.querySelectorAll('[data-g=a] button').forEach(function (x) { x.disabled = true; if (x.dataset.v === cur) x.classList.add('on'); });
          box.querySelector('[data-o=r]').textContent = ok ? T.good : T.bad + T[cur].toLowerCase();
          box.querySelector('[data-o=h]').textContent = T.q + n + ' / 10 · ' + T.score + ' : ' + sc;
          if (n >= 10) { box.querySelector('[data-o=r]').textContent += ' ' + T.end + sc + ' / 10'; nb.textContent = T.again; } else nb.textContent = T.next;
          nb.style.visibility = 'visible';
        };
      });
      nb.onclick = function () { if (n >= 10) { n = 0; sc = 0; } q(); };
      q();
    },
    loupe: function (box) {
      box.innerHTML = '<h3>' + T.loupe_t + '</h3><p class="ve-p">' + T.loupe_p + '</p>' +
        '<svg viewBox="0 0 380 190" role="img" aria-label="' + T.loupe_t + '"><rect x="20" y="15" width="170" height="160" rx="12" fill="#f4f6f8" stroke="' + LN + '"/><g data-k="pic"></g><g data-k="tg"></g><g data-k="sh"></g></svg>' +
        '<div class="ve-bt"><button data-b="f">' + T.fire + '</button><button data-b="m">' + T.misal + '</button><button data-b="c">' + T.clear + '</button></div><p class="ve-cap">' + T.l_cap + '</p>';
      var pic = box.querySelector('[data-k=pic]'), sh = box.querySelector('[data-k=sh]'), mis = false, t0 = performance.now(), dx = 0, dy = 0, n = 0, raf;
      var tk = 1.6; /* px par mm sur la cible dessinée (10 m) */
      box.querySelector('[data-k=tg]').innerHTML = target(285, 95, 78, 10, tk) + '<text x="285" y="186" text-anchor="middle" font-size="12" fill="#5a6676">10 m</text>';
      function frame(t) {
        var s = (t - t0) / 1000; dx = 7 * Math.sin(s * 1.3) + 3 * Math.sin(s * 3.1); dy = 5 * Math.sin(s * 1.7 + 1) + 2 * Math.sin(s * 2.6);
        pic.innerHTML = '<g transform="translate(0,' + (dy * 0.6).toFixed(1) + ')">' + sightPic(105, 100, 140, dx, mis ? 3 : 0) + '</g>';
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      box.querySelector('[data-b=f]').onclick = function () {
        /* bougé du bras : 1 unité de dessin ≈ 0,8 mm en cible ; guidon décalé : ≈ 0,3 mm → ≈ 9 mm en cible */
        var x = 285 + dx * 0.8 * tk - (mis ? 9 * tk : 0), y = 95 + dy * 0.8 * tk;
        sh.insertAdjacentHTML('beforeend', '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="' + (mis ? ER : OK) + '" stroke="#fff" stroke-width=".8"/>'); n++;
      };
      var mb = box.querySelector('[data-b=m]');
      mb.onclick = function () { mis = !mis; mb.classList.toggle('on', mis); };
      box.querySelector('[data-b=c]').onclick = function () { sh.innerHTML = ''; n = 0; };
      if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); } else { cancelAnimationFrame(raf); raf = 0; } }).observe(box);
    },
    dist: function (box) {
      var D = [10, 25, 50], h = '<h3>' + T.dist_t + '</h3><p class="ve-p">' + T.dist_p + '</p><svg viewBox="0 0 380 210" role="img" aria-label="' + T.dist_t + '">';
      D.forEach(function (d, i) {
        var cx = 65 + i * 125, t = TG[d], off = d * 1000 / SR, R = 52, k = R / Math.max(t.rmax, off * 1.15), z = ring(off, d);
        h += '<g>' + target(cx, 80, R, d, k) + '</g><circle cx="' + cx + '" cy="80" r="1.8" fill="' + K + '"/>' +
          '<circle cx="' + (cx - off * k).toFixed(1) + '" cy="80" r="4" fill="' + ER + '"/>' +
          '<text x="' + cx + '" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="' + K + '">' + d + ' m</text>' +
          '<text x="' + cx + '" y="180" text-anchor="middle" font-size="13" fill="#5a6676">' + nf(off / 10, 1) + ' cm</text>' +
          '<text x="' + cx + '" y="198" text-anchor="middle" font-size="13" fill="' + ER + '">' + (z ? T.ring_t + ' ' + z : T.miss) + '</text>';
      });
      box.innerHTML = h + '</svg>';
    }
  };
  function init() { document.querySelectorAll('[data-ve]').forEach(function (b) { if (!b.dataset.done && B[b.dataset.ve]) { b.dataset.done = 1; b.classList.add('ve-app'); B[b.dataset.ve](b); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
