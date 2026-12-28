/* Page « La visée » (technique-visee.html), partie #visee-erreurs : « Les deux erreurs, pas à pas », animation parlée (français d'abord ; traductions plus tard).
   Conteneur : <div id="erreurs-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun). Dessins repris de js/visee-tuto.js.
   Échelles : guidon 1 mm = 10 unités ; ligne de mire 350 mm, donc 1 mm au guidon = 29 mm en cible à 10 m, 71 mm à 25 m, 143 mm à 50 m.
   Zone 10 : rayon 5,75 mm + rayon du plomb 2,25 mm = 8 mm. Un écart de 5 mm reste un 10 ; un écart de 29 mm donne un 7. */
(function () {
  'use strict';
  var box = document.getElementById('erreurs-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', num = 0;
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + (c || C) + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', FIN = 'text-anchor="end" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function flou(id, d) { return '<filter id="ve-' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + d.toFixed(2) + '"/></filter>'; }
  function et(x, y, w, s, c, a) { w = Math.max(w, s.length * 8.7 + 20); x = Math.max(w / 2 + 10, Math.min(x, 332 - w / 2)); return op(a, '<rect x="' + (x - w / 2) + '" y="' + (y - 16) + '" width="' + w + '" height="23" rx="11.5" fill="#fff" stroke="' + c + '" stroke-width="1.5"/>' + T(x, y, s, MID + GR, c)); }

  function vue(o) {
    var x = o.x || 0, y = o.y || 0, gx = o.gx || 0, gy = o.gy || 0, r = o.r === undefined ? 1 : o.r, w = o.w || 330, cx = o.cx || 170, id = ++num, g = cx - w / 2, h = cx + x, t = 108 + y;
    return '<defs>' + flou('c' + id, .01 + 3 * r) + flou('m' + id, 1.1 + .9 * (1 - r)) + flou('g' + id, .01 + 2.4 * (1 - r)) + '<clipPath id="ve-p' + id + '"><rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12"/></clipPath></defs>' +
      '<g clip-path="url(#ve-p' + id + ')"><rect x="' + g + '" y="4" width="' + w + '" height="222" fill="' + P + '"/>' + (o.sous || '') +
      '<circle cx="' + cx + '" cy="62" r="24" fill="' + N + '" filter="url(#ve-c' + id + ')"/>' +
      '<path d="M' + (h - 96) + ' ' + t + 'h52v46h88v-46h52v300h-192Z" fill="#39424f" filter="url(#ve-m' + id + ')"/>' +
      '<rect x="' + (h - 22 + gx) + '" y="' + (t + gy) + '" width="44" height="' + (300 - gy) + '" fill="#0b0f14" filter="url(#ve-g' + id + ')"/>' + (o.plus || '') + '</g>' +
      '<rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  function lumieres(cx, gx, c, a) { return op(a, '<rect x="' + (cx - 43) + '" y="110" width="' + (20 + gx) + '" height="42" fill="' + c + '" fill-opacity=".55"/><rect x="' + (cx + 23 + gx) + '" y="110" width="' + (20 - gx) + '" height="42" fill="' + c + '" fill-opacity=".55"/>'); }
  function bouge(u, k) { return [k * (Math.sin(u * 7.3) * .6 + Math.sin(u * 12.1 + 1) * .4), k * (Math.sin(u * 8.7 + 2) * .6 + Math.sin(u * 13.7) * .3)]; }

  function cible(cx, cy, k, pts) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + 45.75 * k + '" fill="' + P + '" stroke="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + 37.75 * k + '" fill="none" stroke="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + 29.75 * k + '" fill="' + N + '"/>';
    [21.75, 13.75, 5.75].forEach(function (r) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * k + '" fill="none" stroke="#fff"/>'; });
    (pts || []).forEach(function (p) { s += op(p[2] === undefined ? 1 : p[2], '<circle cx="' + (cx + p[0] * k) + '" cy="' + (cy + p[1] * k) + '" r="' + Math.max(4, 2.25 * k) + '" fill="' + (p[3] || '#ffd60a') + '" stroke="' + N + '" stroke-width="1.5"/>'); });
    return s;
  }
  function pistolet() {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M109 122q-9 9 1 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }

  /* Vue de dessus (schéma). d : décalage de toute l'arme ; a : décalage du guidon (l'arme pivote autour du cran). La droite du tireur est en bas. */
  function dessus(d, a, c) {
    var y = 58, an = Math.atan(a / 80) * 180 / Math.PI, yi = y + d + a * 268 / 80;
    return '<path d="M44 ' + y + 'H312" stroke="' + C + '" stroke-width="1.5" stroke-dasharray="5 5" opacity=".6"/>' +
      '<g transform="translate(0 ' + d + ') rotate(' + an.toFixed(2) + ' 44 ' + y + ')"><path d="M14 ' + (y - 9) + 'H54V' + (y - 5) + 'H130V' + (y + 5) + 'H54V' + (y + 9) + 'H14Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2"/>' +
      '<path d="M40 ' + (y - 9) + 'h8v6h-8zM40 ' + (y + 3) + 'h8v6h-8zM120 ' + (y - 2.5) + 'h8v5h-8z" fill="' + C + '"/></g>' +
      '<path d="M44 ' + (y + d) + 'L312 ' + yi + '" stroke="' + c + '" stroke-width="3"/>' +
      '<rect x="312" y="12" width="7" height="92" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><rect x="312" y="39" width="7" height="38" fill="' + N + '"/>' +
      '<circle cx="315" cy="' + yi + '" r="6" fill="#ffd60a" stroke="' + N + '" stroke-width="1.5"/>';
  }
  /* Trois vues ensemble : de dessus, dans l'œil, en cible */
  function trio(o) {
    return dessus(o.d || 0, o.a || 0, o.c) + (o.t ? T(180, 20, o.t, MID + GR) : '') +
      '<g transform="translate(6 108) scale(.52)">' + vue({ cx: 126, w: 244, x: o.x || 0, gx: o.gx || 0, plus: o.lum ? '<g transform="translate(' + (o.x || 0) + ' 0)">' + lumieres(126, o.gx || 0, o.lum, 1) + '</g>' : '' }) + '</g>' +
      cible(196, 170, 1.1, [[o.i || 0, 0, o.ai === undefined ? 1 : o.ai]]) + (o.s || '');
  }
  function mot(y, s, c, g) { return T(294, y, s, MID + (g ? GR : '') + (g > 1 ? 'style="font-size:' + g + 'px"' : ''), c); }
  function cone(k, q) { /* 10, 25 et 50 m ; 6 unités par mètre */
    var s = '<path d="M24 60H330" stroke="' + C + '" stroke-width="1.5" stroke-dasharray="5 5" opacity=".6"/><path d="M24 60L' + (24 + 300 * k) + ' ' + (60 + 90 * k) + '" stroke="' + R + '" stroke-width="3"/><path d="M14 54h20v12h-20z" fill="' + C + '"/>';
    [[10, '3 cm'], [25, '7 cm'], [50, '14 cm']].forEach(function (m, i) { var x = 24 + m[0] * 6, e = 1.8 * m[0], a = (k - m[0] / 50 + .09) * 12; s += T(Math.min(x, 312), 32, m[0] + ' m', MID + GR) + '<path d="M' + x + ' 40V' + (66 + e) + '" stroke="' + C + '" stroke-width="2"/>' + op(a, '<circle cx="' + x + '" cy="' + (60 + e) + '" r="6" fill="#ffd60a" stroke="' + N + '" stroke-width="1.5"/>' + T(Math.min(x, 312), 88 + e, m[1], MID + GR, C)); });
    return s + op(q, '<path d="M24 210H324" stroke="' + B + '" stroke-width="3"/>' + T(24, 200, 'erreur parallèle : 1 mm partout', GR));
  }
  function regle(q) { /* à l'échelle : 35 cm sur 10 m = 10,5 unités sur 300 */
    var s = '<rect x="20" y="92" width="10.5" height="18" fill="' + A + '" stroke="' + C + '"/>' + T(16, 136, 'ligne de mire', GR) + T(16, 155, '35 cm') + '<rect x="320" y="60" width="7" height="82" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><rect x="320" y="84" width="7" height="34" fill="' + N + '"/>' + T(328, 48, 'cible', FIN + GR) + '<path d="M30 101H320" stroke="' + C + '" stroke-width="1.5" stroke-dasharray="4 4"/>' + T(175, 82, '10 mètres', MID);
    for (var i = 1; i < 28; i++) s += op((q * 34 - i), '<rect x="' + (20 + i * 10.5) + '" y="92" width="10.5" height="18" fill="' + (i % 2 ? 'none' : A) + '" stroke="' + C + '" stroke-width="1"/>');
    return s + op((q - .75) * 6, T(170, 196, 'presque 30 fois', MID + GR + 'style="font-size:24px"'));
  }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .25) * 4, T(170, 40, 'arme vide', MID + GR)) + ok(200, 170, (u - .5) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(300, 40, 'cibles', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* la ligne de mire */
      if (u < 1) return '<g transform="translate(0 40)">' + dessus(0, 0, V) + T(44, 96, 'cran', MID + GR) + T(124, 34, 'guidon', MID + GR) + T(328, 126, 'cible', FIN + GR) + '</g>' + op((u - .45) * 5, T(170, 24, 'la ligne de mire, vue de dessus', MID + GR));
      return trio({ c: V, t: 'visée juste', lum: '#36c275', ai: (u - 1.55) * 6, s: op((u - 1.6) * 6, mot(166, '10', C, 24)) + ok(294, 196, (u - 1.7) * 6) });
    },
    function (u) { /* parallèle */
      var k = u < 1 ? doux(u * 1.6) : 1;
      if (u < 1) return '<g transform="translate(0 40)">' + dessus(18 * k, 0, B) + '</g>' + et(180, 28, 150, 'erreur parallèle', B, (u - .35) * 5) + op((u - .55) * 5, T(180, 182, 'toute l’arme se décale', MID + GR));
      if (u < 2) return vue({ x: 24 * doux((u - 1) * 2), plus: '<g transform="translate(' + 24 * doux((u - 1) * 2) + ' 0)">' + lumieres(170, 0, '#36c275', (u - 1.45) * 5) + '</g>' + et(100, 206, 150, 'lumières égales', V, (u - 1.5) * 5) + et(262, 25, 134, 'un peu à droite', B, (u - 1.7) * 5) });
      return trio({ c: B, d: 14, x: 14, lum: '#36c275', t: 'erreur parallèle', i: 5, ai: (u - 2.15) * 6, s: op((u - 2.2) * 5, mot(148, '5 mm →', C, 1) + mot(168, '5 mm', C, 1)) + op((u - 2.65) * 6, mot(200, '10', C, 24)) });
    },
    function (u) { /* angulaire */
      if (u < 1) { var g = 10 * doux((u - .1) * 2); return vue({ gx: g, plus: lumieres(170, g, '#ffb020', (u - .35) * 5) + et(100, 206, 166, 'lumières inégales', R, (u - .5) * 5) }); }
      if (u < 2) { var a = 11 * doux((u - 1) * 1.5); return '<g transform="translate(0 40)">' + dessus(0, a, R) + '</g>' + et(180, 28, 154, 'erreur angulaire', R, (u - 1.3) * 5) + op((u - 1.6) * 5, T(170, 182, 'la ligne pivote', MID + GR)); }
      return trio({ c: R, a: 11, gx: 10, lum: '#ffb020', t: 'erreur angulaire', i: 28.6, ai: (u - 2.15) * 6, s: op((u - 2.2) * 5, mot(148, '1 mm →', C, 1) + mot(168, '3 cm', C, 1)) + op((u - 2.65) * 6, mot(200, '7', C, 24)) });
    },
    function (u) { /* pourquoi */
      if (u < 1) return regle(0);
      if (u < 2) return regle(lim((u - 1) * 1.3));
      if (u < 3) return cone(lim((u - 2) * 1.2), 0);
      return cone(1, (u - 3) * 4);
    },
    function (u) { /* à vous */
      var q = '<rect x="284" y="12" width="40" height="40" rx="20" fill="' + N + '"/>' + T(304, 40, '?', MID + GR + 'style="font-size:26px"', '#fff');
      if (u < 1) return vue({ gx: 10, plus: q });
      if (u < 2) return vue({ gx: 10, plus: lumieres(170, 10, '#ffb020', (u - 1) * 5) + et(170, 206, 156, 'erreur angulaire', R, (u - 1.1) * 5) });
      if (u < 3) return vue({ x: -26, plus: q });
      return vue({ x: -26, plus: '<g transform="translate(-26 0)">' + lumieres(170, 0, '#36c275', (u - 3) * 5) + '</g>' + et(170, 206, 156, 'erreur parallèle', B, (u - 3.1) * 5) });
    },
    function (u) { /* que faire */
      var m = bouge(u, 8), i, p = [], v, c, f;
      if (u < 1) { for (i = 0; i < 5; i++) { v = bouge(.15 + i * .15, 8); p.push([v[0] / .8, v[1] / .8, (u - .15 - i * .15) * 12]); } return vue({ cx: 105, w: 200, x: m[0], y: m[1], plus: et(105, 25, 140, 'bougé accepté', V, (u - .2) * 5) }) + cible(273, 108, 1.2, p) + T(273, 200, 'coups serrés', MID + GR); }
      if (u < 2) { v = 10 * (1 - doux((u - 1.3) * 2.5)); return vue({ gx: v, x: m[0] * .6, y: m[1] * .6, plus: '<g transform="translate(' + m[0] * .6 + ' ' + m[1] * .6 + ')">' + lumieres(170, v, v < 1 ? '#36c275' : '#ffb020', 1) + '</g>' + et(170, 206, 150, 'lumières égales', V, (u - 1.7) * 5) + ok(300, 30, (u - 1.7) * 5) }); }
      v = u - 2; c = doux((v - .3) * 9); f = (v - .38) * 10; return vue({ cx: 105, w: 200, gx: -8 * c, gy: 8 * c, plus: et(105, 25, 134, 'coup de doigt', R, (v - .3) * 8) }) + cible(273, 108, 1.2, [[-23, 23, f]]) + non(273, 196, (v - .6) * 5);
    },
    function (u) { /* à retenir */
      function bloc(cx, x, gx, c, n, g, pts, a) { return op(a, '<g transform="translate(' + (cx - 78) + ' 22) scale(.52)">' + vue({ cx: 150, w: 280, x: x, gx: gx, plus: '<g transform="translate(' + x + ' 0)">' + lumieres(150, gx, gx ? '#ffb020' : '#36c275', 1) + '</g>' }) + '</g>' + T(cx, 16, n, MID + GR) + T(cx, 164, g, MID + GR) + T(cx, 186, pts, MID)); }
      return bloc(86, 24, 0, B, 'Parallèle', '1 mm → 1 mm', 'lumières égales', 1) + bloc(254, 0, 10, R, 'Angulaire', '1 mm → 3 cm', 'lumières inégales', u < 1 ? (u - .4) * 5 : 1) + (u > 1 ? et(170, 218, 260, 'd’abord les lumières, toujours', V, (u - 1.1) * 4) : '');
    }
  ];
  var tuto = {
    titre: 'Erreur parallèle, erreur angulaire, avec la voix',
    note: 'Dessins de principe : mouvements exagérés pour être visibles. Calculs pour une ligne de mire de 35 cm. La voix se règle dans « La voix », en bas de page.',
    dessins: D,
    scenes: [
      ['Sécurité d’abord', ['Pour vous exercer à viser, déchargez l’arme et vérifiez que la chambre est vide.', 'Le canon reste toujours dirigé vers les cibles.']],
      ['La ligne de mire', ['Le cran de mire et le guidon tracent une ligne, la ligne de mire. Elle donne la direction du canon.', 'Le guidon est au milieu du cran, les deux lumières sont égales : la visée est juste.']],
      ['L’erreur parallèle', ['Toute l’arme se décale. Le cran et le guidon glissent ensemble : c’est l’erreur parallèle.', 'Dans votre œil, les lumières restent égales. L’ensemble est seulement un peu à côté du visuel.', 'La ligne ne pivote pas : 5 millimètres de décalage donnent 5 millimètres en cible. C’est encore un 10.']],
      ['L’erreur angulaire', ['Cette fois, le guidon se décale dans le cran. Les lumières ne sont plus égales.', 'La ligne de mire pivote : c’est l’erreur angulaire. L’écart grandit jusqu’à la cible.', 'À 10 mètres, 1 seul millimètre au guidon donne près de 3 centimètres en cible. C’est un 7.']],
      ['Pourquoi un si gros écart ?', ['La ligne de mire mesure environ 35 centimètres. La cible, elle, est à 10 mètres.', 'C’est presque 30 fois plus loin : l’écart du guidon est donc multiplié par presque 30.', 'Plus la cible est loin, plus l’écart grandit : 7 centimètres à 25 mètres, 14 centimètres à 50 mètres.', 'L’erreur parallèle, elle, ne grandit pas avec la distance.']],
      ['À vous de trouver', ['Observez bien les deux lumières. Quelle erreur voyez-vous ?', 'Les lumières sont inégales : c’est une erreur angulaire, même si l’arme semble bien placée sous le visuel.', 'Et sur cette image ? Prenez le temps de comparer les deux lumières.', 'Les lumières sont égales, mais l’ensemble est à gauche : c’est une erreur parallèle.']],
      ['Que faire au pas de tir ?', ['Acceptez le léger bougé du bras. Tant que les lumières restent égales, les coups restent serrés.', 'Regardez le guidon et corrigez d’abord les lumières, avant la position sous le visuel.', 'Méfiez-vous du coup de doigt : il décale le guidon au départ du coup, et crée une erreur angulaire.']],
      ['À retenir', ['L’erreur parallèle coûte peu. L’erreur angulaire coûte presque 30 fois plus à 10 mètres.', 'Gardez l’œil sur le guidon, et les lumières égales jusqu’après le départ du coup.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
