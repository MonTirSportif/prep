/* Page « La détente » (materiel-arme-detente.html) : « Régler le poids de détente au peson en 7 étapes », le tutoriel en animation parlée (français d'abord ; traductions plus tard).
   Conteneur : <div id="peson-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Une scène = une étape ; une phrase = un moment du dessin, dit et écrit en même temps. Poids : valeurs d'illustration (pistolet 10 m, 260 g + 260 g = 520 g).
   Règles : règlement ISSF pistolet, version FFTir de juillet 2026, articles 8.4.2 à 8.4.2.3 et tableau 8.12. */
(function () {
  'use strict';
  var box = document.getElementById('peson-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#12938a)', R = '#e5473d', V = '#1f8a4c', J = '#ffd60a', N = '#23272d', S = 212;
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', G22 = 'style="font-size:22px"';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function fl(x, y1, y2, c) { var d = y2 < y1 ? 1 : -1; return Math.abs(y2 - y1) < 10 ? '' : '<path d="M' + x + ' ' + y1 + 'V' + (y2 + 8 * d) + '" stroke="' + c + '" stroke-width="4"/><path d="M' + x + ' ' + y2 + 'l-8 ' + 11 * d + 'h16Z" fill="' + c + '"/>'; }
  function vis(x, y, rot, sens, n1, n2) {
    return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + A + '" fill-opacity=".2" stroke="' + C + '" stroke-width="2"/><path d="M' + (x - 17) + ' ' + y + 'H' + (x + 17) + '" stroke="' + C + '" stroke-width="5" transform="rotate(' + rot.toFixed(1) + ' ' + x + ' ' + y + ')"/>' +
      (sens ? '<g transform="translate(' + x + ' ' + y + ') scale(' + sens + ' 1)"><path d="M-23 -23A32.5 32.5 0 0 1 23 -23" fill="none" stroke="' + R + '" stroke-width="3"/><path d="M29 -16L17 -21L27 -29Z" fill="' + R + '"/></g>' : '') + T(x, y + 43, n1, MID + GR) + (n2 ? T(x, y + 61, n2, MID) : '');
  }
  function carnet(x, y, n) { var s = '<rect x="' + x + '" y="' + y + '" width="92" height="116" rx="7" fill="' + A + '" fill-opacity=".12" stroke="' + C + '" stroke-width="2"/>', i; for (i = 0; i < 5; i++) s += '<path d="M' + (x - 5) + ' ' + (y + 16 + i * 21) + 'h10" stroke="' + C + '" stroke-width="3"/>'; for (i = 0; i < 4; i++) { var a = lim(n - i); if (a > 0) s += '<path d="M' + (x + 18) + ' ' + (y + 25 + i * 23) + 'h' + 58 * a + '" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/>'; } return s; }

  /* le pistolet de côté, canon vers la droite ; d : enfoncement de la queue de détente (0 repos, 1 point dur, 2 coup parti) */
  function pistolet(d) {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/>' +
      '<path d="M108 122q5 9 0 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round" transform="rotate(' + 11 * d + ' 108 122)"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }
  /* le même, canon à la verticale : la queue de détente est au point x, y */
  function debout(x, y, d) { return '<g transform="translate(' + x + ' ' + y + ') rotate(-90) scale(.72) translate(-110 -131)">' + pistolet(d || 0) + '</g>'; }
  /* le peson : lame accrochée en x, y ; g : masse gravée ; n : disques ajoutés ; ec : écart des disques avant la pose */
  function peson(x, y, g, n, ec) {
    var b = y + 98, s = '<path d="M' + x + ' ' + y + 'V' + (b - 30) + '" stroke="' + C + '" stroke-width="3"/><path d="M' + (x - 9) + ' ' + (y - 1) + 'h18" stroke="' + C + '" stroke-width="5" stroke-linecap="round"/>', i;
    for (i = 0; i < Math.ceil(n || 0); i++) { var a = lim(n - i); s += op(a * 2, '<rect x="' + (x - 17) + '" y="' + (b - 36 - 7 * i - 26 * (1 - doux(a))) + '" width="34" height="6" rx="2" fill="' + J + '" stroke="' + N + '" stroke-width="1.5"/>'); }
    return s + '<path d="M' + (x - 21) + ' ' + (b - 30) + 'h42l5 30h-52Z" fill="' + N + '" stroke="' + C + '" stroke-width="2"/>' + T(x, b - 9, g, MID + GR + 'style="fill:#fff"');
  }
  function table(a, b) { return '<path d="M' + a + ' ' + (S + 3) + 'H' + b + '" stroke="' + C + '" stroke-width="6"/>'; }
  /* une pesée ; m : avancement (0 à 1) ; part : le coup part avant que le peson décolle */
  var X = 78;
  function pesee(m, o) {
    o = o || {}; var y0 = S - 98, c = doux(m / .3), h = doux((m - .4) / .5), p = o.part && m > .5, y = y0 + 9 * (1 - c) - (o.part ? 7 * lim((m - .4) / .1) : 24 * h), yp = o.part ? y0 : y0 - 24 * h;
    return debout(X, y, p ? 2 : c) + peson(X, yp, o.g || '500', o.n, 0) + table(20, 158) + (p ? op((m - .5) * 9, '<path d="M' + (X - 38) + ' ' + (y0 - 6) + 'l-20 -8M' + (X - 38) + ' ' + (y0 + 6) + 'h-22M' + (X - 38) + ' ' + (y0 + 18) + 'l-20 8" stroke="' + R + '" stroke-width="4" stroke-linecap="round"/>') : '');
  }
  /* l'échelle des poids : p = poids de départ réglé (g) */
  function echelle(p, a) {
    function y(g) { return 196 - (g - 460) * 1.9; }
    return op(a, '<rect x="222" y="' + y(500) + '" width="16" height="' + (y(460) - y(500)) + '" fill="' + R + '"/><rect x="222" y="' + y(550) + '" width="16" height="' + (y(500) - y(550)) + '" fill="' + V + '"/>' +
      [480, 500, 520, 540].map(function (g) { return '<path d="M238 ' + y(g) + 'h7" stroke="' + C + '" stroke-width="2"/>' + T(250, y(g) + 5, g + ' g', g === 500 ? GR : ''); }).join('') + '<path d="M218 ' + y(p) + 'l-14 -8v16Z" fill="' + C + '"/>');
  }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 6)">' + pistolet(0) + '</g><path d="M304 68V164" stroke="' + C + '" stroke-width="5"/>' + op(u * 3, '<path d="M234 116H' + (236 + 46 * doux(u * 1.6)) + '" stroke="' + R + '" stroke-width="3"/><path d="M294 116l-12 -7v14z" fill="' + R + '"/>') + ok(200, 190, (u - .6) * 4);
      if (u < 2) { var r = -90 * doux((u - 1) * 2); return '<g transform="translate(110 131) rotate(' + r + ' ) translate(-110 -131)">' + pistolet(0) + '</g>' + op((u - 1.5) * 4, '<path d="M83 3l-9 0" stroke="none"/>' + fl(152, 96, 30, R) + '<g transform="translate(244 82)"><circle r="19" cy="-22" fill="none" stroke="' + C + '" stroke-width="3"/><path d="M-26 34q0 -34 26 -34t26 34" fill="none" stroke="' + C + '" stroke-width="3"/></g>') + non(292, 60, (u - 1.65) * 5); }
      return debout(110, 131, 0) + '<g transform="translate(236 104)"><path d="M-22 26V4q0 -20 14 -26q14 6 14 26V26Z" fill="' + J + '" stroke="' + C + '" stroke-width="2"/><path d="M-46 -34L30 38" stroke="' + R + '" stroke-width="6"/></g>' + ok(228, 180, (u - 2.5) * 4);
    },
    function (u) { /* le peson */
      var n = u < 2 ? 0 : 3 * lim((u - 2) * 1.4), s = '<g transform="translate(-38 -76) scale(1.36)">' + peson(X, S - 98, '500', n) + '</g>' + table(14, 130);
      if (u < 1) return s + op((u - .15) * 4, T(140, 86, 'la lame', GR) + '<path d="M134 81H88" stroke="' + C + '" stroke-width="1.5"/>') + op((u - .4) * 4, T(140, 192, 'un poids mort', GR)) + op((u - .65) * 4, '<path d="M262 62l8 8l-12 8l12 8l-12 8l8 8" fill="none" stroke="' + C + '" stroke-width="3" stroke-linejoin="round"/>' + T(264, 126, 'sans ressort', MID)) + non(304, 84, (u - .75) * 5);
      if (u < 2) return s + op((u - 1.1) * 4, T(236, 66, '10 m', MID) + T(236, 94, '500 g', MID + GR + G22)) + op((u - 1.4) * 4, T(236, 142, '25 m', MID) + T(236, 170, '1 000 g', MID + GR + G22));
      if (u < 3) return s + op((u - 2.2) * 4, T(140, 150, '+ 10 g par disque', GR)) + op((u - 2.75) * 5, T(140, 176, '= 530 g', GR + G22));
      return s + '<rect x="176" y="62" width="116" height="54" rx="9" fill="' + N + '" stroke="' + C + '" stroke-width="2"/><path d="M292 89h26v14" fill="none" stroke="' + C + '" stroke-width="4"/>' + T(234, 98, Math.round(518 * doux((u - 3) * 2)) + ' g', MID + GR + 'style="font-size:24px;fill:#fff"') + op((u - 3.5) * 4, T(234, 142, 'une indication', MID) + T(234, 170, 'Au contrôle :', MID) + T(234, 190, 'le poids mort', MID + GR));
    },
    function (u) { /* préparer */
      if (u < 1) return peson(X, S - 98, '500') + table(14, 326) + '<path d="M34 215v15M306 215v15" stroke="' + C + '" stroke-width="6"/>' + op((u - .35) * 4, '<rect x="196" y="190" width="98" height="20" rx="8" fill="' + V + '" fill-opacity=".35" stroke="' + C + '" stroke-width="2"/><ellipse cx="' + (245 + 26 * Math.cos(u * 14) * (1 - doux(u * 1.3))) + '" cy="200" rx="10" ry="6" fill="#fff" stroke="' + C + '"/>') + ok(245, 150, (u - .75) * 5);
      if (u < 2) return vis(100, 100, -90 * doux((u - 1) * 1.7 - .2), -1, 'Trigger stop', '¼ de tour') + ok(224, 100, (u - 1.7) * 5);
      var a = doux((u - 2) * 2); return '<g transform="translate(0 6)">' + pistolet(0) + '<path d="M58 104H112V97H58Z" fill="' + A + '" stroke="' + C + '" stroke-width="2" transform="rotate(' + (-52 * Math.sin(a * Math.PI)) + ' 58 104)"/></g>' + op((u - 2.4) * 4, T(196, 160, 'armé, sans plomb', MID + GR)) + ok(196, 192, (u - 2.6) * 5);
    },
    function (u) { /* soulever */
      if (u < 1) return pesee(.3 * doux(u * 1.7 - .2)) + '<circle cx="258" cy="96" r="62" fill="none" stroke="' + C + '" stroke-width="2"/><path d="M' + (X + 14) + ' 112L198 104" stroke="' + C + '" stroke-dasharray="4 4"/><path d="M214 74q38 -12 76 0" fill="none" stroke="' + R + '" stroke-width="13" stroke-linecap="round"/>' + op((u - .35) * 4, fl(252, 24, 60, V)) + T(258, 106, 'au milieu', MID + GR) + T(258, 126, 'de la détente', MID);
      if (u < 2) return pesee(.3 + .7 * doux((u - 1) * 1.3)) + op((u - 1.05) * 4, fl(188, 150, 70, V)) + op((u - 1.3) * 4, T(212, 104, 'lentement,', GR) + T(212, 124, 'tout droit')) + op((u - 1.7) * 5, '<path d="M112 ' + (S - 1) + 'V' + (S - 23) + '" stroke="' + V + '" stroke-width="4"/>') + ok(228, 170, (u - 1.75) * 5);
      if (u < 3) return pesee(1) + '<path d="M' + (X + 2) + ' 100V142" stroke="' + J + '" stroke-width="9" opacity="' + (.25 + .4 * Math.abs(Math.sin(u * 7))) + '"/>' + op((u - 2.1) * 4, T(170, 96, 'La tige passe', '') + T(170, 116, 'à côté de la', '') + T(170, 136, 'poignée.', GR)) + ok(200, 174, (u - 2.6) * 5);
      var m = lim((u - 3) * 2.2); return pesee(m, { part: 1 }) + op((u - 3.1) * 5, '<path d="M180 120l12 -34l12 34l12 -34l12 34l12 -34" fill="none" stroke="' + R + '" stroke-width="4" stroke-linejoin="round"/>' + T(210, 146, 'secousse', MID + GR)) + non(210, 180, (u - 3.4) * 5);
    },
    function (u) { /* lire */
      if (u < 1) return pesee(lim(u * 1.4)) + op((u - .72) * 5, T(242, 92, 'Soulevé,', MID + GR + G22) + T(242, 118, 'le coup reste', MID)) + ok(242, 156, (u - .78) * 5);
      if (u < 2) return pesee(lim((u - 1) * 1.4), { part: 1 }) + op((u - 1.45) * 5, T(242, 92, 'Clac !', MID + GR + G22) + T(242, 118, 'le coup part', MID)) + non(242, 156, (u - 1.55) * 5);
      return pesee(1, { part: 1 }) + [0, 1, 2].map(function (i) { return op((u - 2.1 - i * .2) * 6, '<circle cx="' + (202 + i * 44) + '" cy="104" r="18" fill="none" stroke="' + C + '" stroke-width="3"/>' + T(202 + i * 44, 110, i + 1, MID + GR + 'style="font-size:18px"')); }).join('') + op((u - 2.7) * 5, T(246, 150, '3 essais au plus', MID + GR));
    },
    function (u) { /* poids exact */
      if (u < 1) return pesee(0, { n: doux(u * 1.6 - .2) }) + op((u - .4) * 4, T(242, 104, '510 g', MID + GR + G22) + T(242, 128, '500 + 10', MID));
      if (u < 2) return pesee(lim((u - 1) * 1.5), { n: 1 }) + T(242, 78, '510 g', MID + GR + G22) + op((u - 1.65) * 5, T(242, 102, 'elle tient', MID)) + ok(242, 134, (u - 1.7) * 5);
      if (u < 3) { var z = u - 2; return (z < .3 ? pesee(0, { n: 1 + lim(z / .28) }) : pesee(lim((z - .3) * 1.6), { n: 2, part: 1 })) + T(242, 78, '520 g', MID + GR + G22) + op((z - .72) * 6, T(242, 102, 'le coup part', MID)) + non(242, 134, (z - .76) * 6); }
      return pesee(1, { n: 2, part: 1 }) + echelle(515, 1) + op((u - 3.3) * 4, '<rect x="216" y="' + (196 - 60 * 1.9) + '" width="28" height="19" fill="none" stroke="' + C + '" stroke-width="3"/>');
    },
    function (u) { /* régler */
      var a = doux((u - 1) * 1.8 - .1), p = 485 + 35 * a;
      if (u < 1) return vis(70, 90, 90 * doux(u * 1.5 - .3), 1, 'Pré-course', 'ressort 1') + op((u - .3) * 4, vis(178, 90, 0, 0, 'Point dur', 'ressort 2')) + op((u - .55) * 4, T(124, 194, '¼ de tour au plus, une vis à la fois', MID + GR + 'style="font-size:14px"')) + echelle(485, u < .5 ? 0 : 0);
      if (u < 2) return vis(92, 90, 90 * a, 1, 'Une vis', '¼ de tour') + echelle(p, 1) + T(92, 196, Math.round(p) + ' g', MID + GR + 'style="font-size:22px;fill:' + (p < 500 ? R : V) + '"');
      if (u < 3) { var k = (u - 2) * 1.5; return '<g>' + T(24, 58, 'Pré-course') + T(24, 128, 'Point dur') + '<rect x="24" y="66" width="' + 130 * doux(k) + '" height="30" fill="#8B5CF6"/><rect x="24" y="136" width="' + 130 * doux(k - .3) + '" height="30" fill="#c2410c"/>' + op((k - .5) * 4, T(89, 87, '260 g', MID + GR + 'style="fill:#fff"')) + op((k - .8) * 4, T(89, 157, '260 g', MID + GR + 'style="fill:#fff"')) + op((k - 1.05) * 5, T(24, 200, '= 520 g', GR + G22)) + '</g>' + echelle(520, 1); }
      if (u < 4) return pesee(lim((u - 3) * 1.4), { n: 2 }) + echelle(520, 1);
      return echelle(520, 1) + T(24, 66, '10 m') + T(24, 92, '520 g', GR + G22) + op((u - 4.4) * 4, T(24, 140, '25 m') + T(24, 166, '1 060 g', GR + G22)) + ok(150, 114, (u - 4.7) * 5);
    },
    function (u) { /* valider */
      if (u < 1) { var i = Math.min(2, Math.floor(u * 3)), k = u * 3 - i; return pesee(lim(k * 1.5)) + [0, 1, 2].map(function (j) { return ok(202 + j * 44, 104, j < i ? 1 : j === i ? (k - .7) * 6 : 0) + '<circle cx="' + (202 + j * 44) + '" cy="104" r="16" fill="none" stroke="' + C + '" stroke-width="2"/>'; }).join('') + T(246, 150, '3 sur 3', MID + GR + G22); }
      if (u < 2) return pesee(1) + op((u - 1.1) * 4, '<rect x="186" y="60" width="128" height="34" rx="17" fill="none" stroke="' + C + '" stroke-width="2"/>' + T(250, 82, 'tir à sec', MID) + '<path d="M196 90L304 64" stroke="' + R + '" stroke-width="4"/>') + op((u - 1.5) * 4, '<rect x="186" y="112" width="128" height="34" rx="17" fill="' + V + '"/>' + T(250, 134, 'charge d’air', MID + GR + 'style="fill:#fff"')) + ok(250, 176, (u - 1.75) * 5);
      if (u < 3) return vis(90, 92, 90 * doux((u - 2) * 1.8 - .2), 1, 'Trigger stop') + carnet(216, 50, (u - 2.35) * 7);
      return pesee(lim((u - 3) * 1.5), { n: 0 }) + T(246, 78, 'Après le match', MID + GR) + op((u - 3.35) * 4, T(246, 104, 'même contrôle', MID)) + ok(246, 142, (u - 3.65) * 5);
    }
  ];
  var tuto = {
    titre: 'Le tutoriel animé, avec la voix',
    note: 'Dessins de principe, mouvements exagérés ; les poids réglés sont des exemples. La voix se règle dans «\u00a0La voix\u00a0», en bas de page.',
    dessins: D,
    scenes: [
      ['Sécurité d’abord', ['Déchargez l’arme et vérifiez que la chambre est vide, canon vers les cibles.', 'Pour la pesée, le canon passe à la verticale, vers le haut. Personne ne se penche au-dessus.', 'Aucune munition sur la table. Revérifiez l’arme à chaque reprise.']],
      ['Le peson', ['Le peson de contrôle est un simple poids, suspendu à une lame. Il n’a ni ressort, ni rouleau.', 'Il pèse le minimum du règlement : 500 grammes à 10 mètres, 1000 grammes à 25 mètres.', 'Des disques de 10 grammes permettent de trouver le poids exact de votre détente.', 'Un peson électronique donne une bonne indication. Mais au contrôle, c’est le poids mort qui décide.']],
      ['Préparez la pesée', ['Posez le peson debout, sur une table stable et bien horizontale.', 'Desserrez un peu le trigger stop, pour ne pas fausser la mesure.', 'Armez le pistolet, sans plomb ni cartouche. Si l’arme a un mode tir à sec, utilisez-le pour les réglages.']],
      ['Soulevez le peson', ['Canon à la verticale, accrochez la lame au milieu de la queue de détente, là où se pose l’index.', 'Montez lentement, tout droit, jusqu’à ce que le peson soit nettement décollé de la table.', 'La tige ne doit toucher ni la poignée, ni le pontet.', 'Pas de secousse : elle ferait partir le coup, même avec une détente bien réglée.']],
      ['Lisez le résultat', ['Le peson est en l’air et le coup n’est pas parti : le poids de départ atteint le minimum.', 'Le coup part avant que le peson décolle : la détente est trop légère.', 'Au contrôle, vous avez trois essais au plus. Ensuite, il faut régler l’arme avant de la représenter.']],
      ['Trouvez le poids exact', ['Posez un disque de 10 grammes sur le peson, puis réarmez.', 'Soulevez à nouveau. Avec 510 grammes, la détente tient.', 'Encore un disque. Avec 520 grammes, le coup part.', 'Votre poids de départ est donc entre 510 et 520 grammes.']],
      ['Réglez par petites touches', ['Deux ressorts font le poids : celui de la pré-course et celui du point dur. Une seule vis à la fois, un quart de tour au plus.', 'Trop léger ? Durcissez le ressort, et le poids monte. Le sens de la vis est dans la notice de votre arme.', 'Les deux poids s’ajoutent. Par exemple, 260 grammes de pré-course et 260 grammes de point dur donnent 520 grammes.', 'Après chaque touche, réarmez et pesez.', 'Gardez une petite marge : visez environ 520 grammes à 10 mètres, et 1060 grammes à 25 mètres.']],
      ['Validez, puis notez', ['Faites trois pesées de suite avec le peson de contrôle. Il doit monter à chaque fois.', 'Au contrôle, un pistolet à air se pèse avec sa charge d’air, et non en mode tir à sec. Refaites donc un essai ainsi, sans plomb.', 'Réglez le trigger stop, pesez une dernière fois, et notez tout dans votre carnet.', 'Le minimum doit tenir pendant tout le match : un contrôle peut avoir lieu après le dernier coup, et un échec disqualifie.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
