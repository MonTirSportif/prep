/* Simulateur de visée (pistolet 10 m), version simple : on déplace le guidon dans le cran avec la souris (ou le doigt),
   le point rouge montre l'impact en cible. Erreur angulaire : 1 mm au guidon ≈ 10 000 / 350 ≈ 29 mm en cible à 10 m. 6 langues. */
(function () {
  'use strict';
  var box = document.getElementById('simu-visee');
  if (!box) return;
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var I = {
    fr: { help: 'Déplacez la souris (ou le doigt) sur l’image de visée : le guidon suit, et le point rouge montre où part le coup sur la cible.', post: 'Guidon', right: 'à droite', left: 'à gauche', up: 'en haut', down: 'en bas', centred: 'bien aligné', imp: 'Impact', from: 'du centre', zone: 'zone', miss: 'hors cible', rule: 'À 10 m, 1 mm de décalage du guidon déplace l’impact d’environ 29 mm.', zoom: 'Les décalages du guidon dans le cran sont agrandis 3 fois pour être visibles.', center: 'Recentrer', scene: 'Image de visée : cran de mire, guidon et cible', target: 'Cible pistolet 10 m avec l’impact' },
    en: { help: 'Move the mouse (or your finger) over the sight picture: the front sight follows, and the red dot shows where the shot goes on the target.', post: 'Front sight', right: 'right', left: 'left', up: 'high', down: 'low', centred: 'well aligned', imp: 'Impact', from: 'from the centre', zone: 'ring', miss: 'off the target', rule: 'At 10 m, a 1 mm front sight shift moves the impact by about 29 mm.', zoom: 'Front sight shifts in the notch are magnified 3 times to make them visible.', center: 'Re-centre', scene: 'Sight picture: rear notch, front sight and target', target: '10 m pistol target with the impact' },
    de: { help: 'Bewegen Sie die Maus (oder den Finger) über das Visierbild: das Korn folgt, und der rote Punkt zeigt, wo der Schuss auf der Scheibe sitzt.', post: 'Korn', right: 'rechts', left: 'links', up: 'hoch', down: 'tief', centred: 'gut ausgerichtet', imp: 'Treffer', from: 'von der Mitte', zone: 'Ring', miss: 'außerhalb der Scheibe', rule: 'In 10 m verschiebt 1 mm Kornabweichung den Treffer um etwa 29 mm.', zoom: 'Die Kornverschiebungen in der Kimme sind dreifach vergrößert, damit man sie sieht.', center: 'Zentrieren', scene: 'Visierbild: Kimme, Korn und Scheibe', target: 'Luftpistolenscheibe 10 m mit dem Treffer' },
    es: { help: 'Mueve el ratón (o el dedo) sobre la imagen de puntería: el punto de mira lo sigue y el punto rojo muestra dónde va el disparo en el blanco.', post: 'Punto de mira', right: 'a la derecha', left: 'a la izquierda', up: 'arriba', down: 'abajo', centred: 'bien alineado', imp: 'Impacto', from: 'del centro', zone: 'zona', miss: 'fuera del blanco', rule: 'A 10 m, 1 mm de desplazamiento del punto de mira mueve el impacto unos 29 mm.', zoom: 'Los desplazamientos del punto de mira en la muesca se amplían 3 veces para que se vean.', center: 'Recentrar', scene: 'Imagen de puntería: muesca, punto de mira y blanco', target: 'Blanco de pistola 10 m con el impacto' },
    it: { help: 'Muovi il mouse (o il dito) sull’immagine di mira: il mirino lo segue e il punto rosso mostra dove va il colpo sul bersaglio.', post: 'Mirino', right: 'a destra', left: 'a sinistra', up: 'in alto', down: 'in basso', centred: 'ben allineato', imp: 'Impatto', from: 'dal centro', zone: 'zona', miss: 'fuori bersaglio', rule: 'A 10 m, 1 mm di spostamento del mirino sposta l’impatto di circa 29 mm.', zoom: 'Gli spostamenti del mirino nella tacca sono ingranditi 3 volte per renderli visibili.', center: 'Ricentra', scene: 'Immagine di mira: tacca, mirino e bersaglio', target: 'Bersaglio pistola 10 m con l’impatto' },
    pt: { help: 'Mova o rato (ou o dedo) sobre a imagem de pontaria: o ponto de mira segue-o e o ponto vermelho mostra onde vai o tiro no alvo.', post: 'Ponto de mira', right: 'à direita', left: 'à esquerda', up: 'em cima', down: 'em baixo', centred: 'bem alinhado', imp: 'Impacto', from: 'do centro', zone: 'zona', miss: 'fora do alvo', rule: 'A 10 m, 1 mm de desvio do ponto de mira desloca o impacto cerca de 29 mm.', zoom: 'Os desvios do ponto de mira no entalhe são ampliados 3 vezes para serem visíveis.', center: 'Recentrar', scene: 'Imagem de pontaria: entalhe, ponto de mira e alvo', target: 'Alvo de pistola 10 m com o impacto' }
  };
  var T = I[LG] || I.fr, CL = LG === 'fr' ? ' : ' : ': ';
  function nf(x, d) { return Number(x).toLocaleString(LG === 'en' ? 'en-GB' : LG, { minimumFractionDigits: d, maximumFractionDigits: d }); }

  var KA = 10000 / 350;                               /* mm en cible pour 1 mm au guidon */
  var R10 = 5.75, STEP = 8, RP = 2.25, RMAX = 77.75;  /* cible pistolet 10 m */
  function ring(d) { if (d - RP > RMAX) return 0; if (d <= R10 + RP) return 10; return Math.max(1, 10 - Math.ceil((d - R10 - RP) / STEP)); }

  var css = '.sv-app{box-sizing:border-box;width:calc(100vw - 32px);margin:1rem 0 1rem calc(50% - 50vw + 16px);background:#fff;border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem}' +
    '.sv-help{margin:0 0 .7rem;font-size:.95rem}.sv-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:1rem;align-items:center}' +
    '.sv-cv{display:block;width:100%;max-width:calc(70vh * 560 / 360);height:auto;margin:0 auto;border-radius:12px;background:#dfe3e8;touch-action:none;cursor:crosshair}' +
    '.sv-tg svg{display:block;width:100%;max-width:min(440px,60vh);height:auto;margin:0 auto}' +
    '.sv-live{margin:.7rem 0 .2rem;font-size:1rem;min-height:1.4em}.sv-live b{font-variant-numeric:tabular-nums}.sv-z{display:inline-block;min-width:2.2em;text-align:center;padding:.05rem .45rem;border-radius:8px;background:var(--acc,#e0601f);color:#fff;font-weight:700}' +
    '.sv-foot{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center;font-size:.82rem;color:var(--mut,#5a6676)}.sv-foot button{font:inherit;font-size:.9rem;padding:.35rem .9rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:#fff;color:var(--txt,#1b2430);cursor:pointer}' +
    '@media (max-width:760px){.sv-grid{grid-template-columns:1fr}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* cible : anneaux fixes + point rouge */
  var svg = '<svg viewBox="-82 -82 164 164" role="img" aria-label="' + T.target + '"><rect x="-82" y="-82" width="164" height="164" rx="6" fill="#f6f1e4"/><circle r="29.75" fill="#1b2430"/>';
  for (var z = 1; z <= 10; z++) svg += '<circle r="' + (R10 + (10 - z) * STEP) + '" fill="none" stroke="' + (z >= 7 ? '#f6f1e4' : '#1b2430') + '" stroke-width=".35"/>';
  svg += '<circle r="2.5" fill="none" stroke="#f6f1e4" stroke-width=".3"/>';
  for (z = 1; z <= 8; z++) svg += '<text x="0" y="' + (-(R10 + (10 - z) * STEP - 4) + 1.4) + '" font-size="4" text-anchor="middle" fill="' + (z >= 7 ? '#f6f1e4' : '#1b2430') + '">' + z + '</text>';
  svg += '<circle class="sv-pt" r="' + RP + '" fill="#e8201a" stroke="#fff" stroke-width=".7"/></svg>';

  box.className = 'sv-app';
  box.innerHTML = '<p class="sv-help">' + T.help + '</p><div class="sv-grid"><canvas class="sv-cv" width="560" height="360" role="img" aria-label="' + T.scene + '"></canvas><div class="sv-tg">' + svg + '</div></div>' +
    '<p class="sv-live" aria-live="polite"></p><div class="sv-foot"><button type="button">' + T.center + '</button><span>' + T.rule + '</span><span>' + T.zoom + '</span></div>';
  var cv = box.querySelector('canvas'), c = cv.getContext('2d'), pt = box.querySelector('.sv-pt'), live = box.querySelector('.sv-live');
  var W = 560, H = 360, DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * DPR; cv.height = H * DPR; c.scale(DPR, DPR);

  var SX = 63, CX = W / 2, TOPY = 232, PW = 85, NW = 112, KP = 1.5, VR = 29.75 * KP, CARD = 85 * KP, VY = TOPY - 42 - VR;
  var A = { x: 0, y: 0 };                             /* décalage du guidon dans le cran (mm) */
  var FILT = false; try { c.filter = 'blur(2px)'; FILT = c.filter === 'blur(2px)'; c.filter = 'none'; } catch (e) {}

  function draw() {
    c.fillStyle = '#dfe3e8'; c.fillRect(0, 0, W, H);
    if (FILT) c.filter = 'blur(4px)';
    c.fillStyle = '#fff'; c.fillRect(CX - CARD, VY - CARD, CARD * 2, CARD * 2);
    c.fillStyle = '#4a4d52'; c.beginPath(); c.arc(CX, VY, VR, 0, 7); c.fill();
    c.filter = 'none';
    var x = A.x * KA, y = A.y * KA;
    c.beginPath(); c.arc(CX + x * KP, VY - y * KP, 4.5, 0, 7); c.fillStyle = '#e8201a'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#15181c'; c.fillRect(CX + A.x * SX - PW / 2, TOPY - A.y * SX, PW, H);
    c.fillStyle = '#1f2328'; c.fillRect(0, TOPY, CX - NW / 2, H); c.fillRect(CX + NW / 2, TOPY, W, H);
    pt.setAttribute('cx', x.toFixed(2)); pt.setAttribute('cy', (-y).toFixed(2));
    pt.style.display = Math.hypot(x, y) > 80 ? 'none' : '';
    var d = Math.hypot(x, y), r = ring(d);
    function dir(v, p, n) { return Math.abs(v) < 0.005 ? '' : nf(Math.abs(v), 2) + ' mm ' + (v > 0 ? p : n); }
    var h = [dir(A.x, T.right, T.left), dir(A.y, T.up, T.down)].filter(Boolean).join(', ') || T.centred;
    live.innerHTML = T.post + CL + '<b>' + h + '</b> → ' + T.imp + CL + '<b>' + nf(d, 0) + ' mm</b> ' + T.from + ' · ' + (r ? T.zone + ' <span class="sv-z">' + r + '</span>' : '<span class="sv-z" style="background:#5a6676">' + T.miss + '</span>');
  }
  function move(e) {
    var b = cv.getBoundingClientRect(), k = W / b.width;
    A.x = Math.max(-1.2, Math.min(1.2, ((e.clientX - b.left) * k - CX) / SX));
    A.y = Math.max(-0.8, Math.min(0.8, (TOPY - (e.clientY - b.top) * k) / SX));
    draw();
  }
  cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || e.buttons) move(e); });
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); move(e); });
  box.querySelector('.sv-foot button').addEventListener('click', function () { A.x = 0; A.y = 0; draw(); });
  draw();
})();
