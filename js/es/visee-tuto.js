/* Page es/technique-visee.html : version traduite de js/visee-tuto.js (mêmes dessins, textes traduits).
   Conteneur : <div id="visee-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun : voix, barre de progression, plein écran).
   Une scène = une étape ; une phrase = un moment du dessin, dit et écrit en même temps.
   Échelles : visuel 10 m (59,5 mm) = 48 unités ; guidon (4,5 mm) = 44 unités, donc 1 mm au guidon = 10 unités. Ligne de mire 350 mm : 1 mm au guidon = 29 mm en cible. */
(function () {
  'use strict';
  var box = document.getElementById('visee-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + (c || C) + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', FIN = 'text-anchor="end" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function flou(id, d) { return '<filter id="va-' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + d.toFixed(2) + '"/></filter>'; }
  function et(x, y, w, s, c, a) { return op(a, '<rect x="' + (x - w / 2) + '" y="' + (y - 16) + '" width="' + w + '" height="23" rx="11.5" fill="#fff" stroke="' + c + '" stroke-width="1.5"/>' + T(x, y, s, MID + GR, c)); }

  /* Ce que voit le tireur. x, y : décalage de l'arme entière ; gx, gy : décalage du guidon dans le cran ; r : regard (0 sur la cible, 1 sur le guidon) ;
     cx : centre de l'image ; w : largeur ; plus : dessin ajouté par-dessus. Le haut du guidon est à y = 108 quand la visée est juste. */
  function vue(o) {
    var x = o.x || 0, y = o.y || 0, gx = o.gx || 0, gy = o.gy || 0, r = o.r === undefined ? 1 : o.r, w = o.w || 330, cx = o.cx || 170, g = cx - w / 2, h = cx + x, t = 108 + y;
    return '<defs>' + flou('c', .01 + 3 * r) + flou('m', 1.1 + .9 * (1 - r)) + flou('g', .01 + 2.4 * (1 - r)) + '<clipPath id="va-p"><rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12"/></clipPath></defs>' +
      '<g clip-path="url(#va-p)"><rect x="' + g + '" y="4" width="' + w + '" height="222" fill="' + P + '"/>' + (o.sous || '') +
      '<circle cx="' + cx + '" cy="62" r="24" fill="' + N + '" filter="url(#va-c)"/>' +
      '<path d="M' + (h - 96) + ' ' + t + 'h52v46h88v-46h52v300h-192Z" fill="#39424f" filter="url(#va-m)"/>' +
      '<rect x="' + (h - 22 + gx) + '" y="' + (t + gy) + '" width="44" height="' + (300 - gy) + '" fill="#0b0f14" filter="url(#va-g)"/>' + (o.plus || '') + '</g>' +
      '<rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  /* les deux lumières, de part et d'autre du guidon */
  function lumieres(cx, gx, c, a) { return op(a, '<rect x="' + (cx - 43) + '" y="110" width="' + (20 + gx) + '" height="42" fill="' + c + '" fill-opacity=".55"/><rect x="' + (cx + 23 + gx) + '" y="110" width="' + (20 - gx) + '" height="42" fill="' + c + '" fill-opacity=".55"/>'); }
  /* bougé naturel du bras, petit et continu */
  function bouge(u, k) { return [k * (Math.sin(u * 7.3) * .6 + Math.sin(u * 12.1 + 1) * .4), k * (Math.sin(u * 8.7 + 2) * .6 + Math.sin(u * 13.7) * .3)]; }

  /* cible 10 m agrandie (zones 5 à 10) ; impacts en mm depuis le centre */
  function cible(cx, cy, k, pts) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + 45.75 * k + '" fill="' + P + '" stroke="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + 37.75 * k + '" fill="none" stroke="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + 29.75 * k + '" fill="' + N + '"/>';
    [21.75, 13.75, 5.75].forEach(function (r) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * k + '" fill="none" stroke="#fff"/>'; });
    (pts || []).forEach(function (p) { s += op(p[2] === undefined ? 1 : p[2], '<circle cx="' + (cx + p[0] * k) + '" cy="' + (cy + p[1] * k) + '" r="' + Math.max(4, 2.25 * k) + '" fill="' + (p[3] || '#ffd60a') + '" stroke="' + N + '" stroke-width="1.5"/>'); });
    return s;
  }
  function pistolet() {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M109 122q-9 9 1 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }
  /* Gros plan sur l'index et la queue de détente. p : pression (0 à 1 ; point dur à .43, départ à .87) ; c : course (0 contact, 1 point dur, 1.12 départ, 1.4 butée).
     À gauche, vue de dessus ; à droite, vue de côté ; en bas, la pression. Le canon est vers la droite : la détente recule vers la gauche. */
  function doigt(p, c, nom) {
    var PEAU = '#efc7a6', e = 11 * Math.pow(lim(p), .6), h = 3 + 11 * lim(p), q = lim(p / .9), f = 104 - 17 * c, a = 12 * c, X = f - e, y = 78, g, k;
    var corps = 'M' + (X + 21) + ' 20C' + (X + 3) + ' 20 ' + (f - e * .75) + ' ' + (y - h - 24) + ' ' + f + ' ' + (y - h) + 'V' + (y + h) + 'C' + (f - e * .75) + ' ' + (y + h + 16) + ' ' + (X + 4) + ' 112 ' + (X - 2) + ' 120C' + (X - 14) + ' 136 ' + (X - 40) + ' 148 ' + (X - 62) + ' 156L' + (X - 40) + ' 190C' + (X + 8) + ' 172 ' + (X + 40) + ' 150 ' + (X + 43) + ' 116C' + (X + 46) + ' 86 ' + (X + 45) + ' 62 ' + (X + 42) + ' 42C' + (X + 39) + ' 26 ' + (X + 32) + ' 20 ' + (X + 21) + ' 20Z';
    function fond(x, w) { return '<rect x="' + x + '" y="4" width="' + w + '" height="146" rx="12" fill="' + P + '"/>'; }
    function cadre(x, w) { return '<rect x="' + x + '" y="4" width="' + w + '" height="146" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>'; }
    var defs = '<defs><radialGradient id="va-pr"><stop offset="0" stop-color="#c0271d" stop-opacity="' + (.95 * q).toFixed(2) + '"/><stop offset=".55" stop-color="#e0601f" stop-opacity="' + (.6 * q).toFixed(2) + '"/><stop offset="1" stop-color="#e0601f" stop-opacity="0"/></radialGradient><clipPath id="va-d1"><rect x="4" y="4" width="194" height="146" rx="12"/></clipPath><clipPath id="va-d2"><rect x="206" y="4" width="130" height="146" rx="12"/></clipPath><clipPath id="va-d3"><path d="' + corps + '"/></clipPath></defs>';
    /* vue de dessus */
    g = '<g clip-path="url(#va-d1)">' + fond(4, 194) + '<path d="M4 ' + y + 'H198" stroke="' + B + '" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M104 40V52M104 104V116" stroke="' + N + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<path d="' + corps + '" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M' + (X + 32) + ' 23Q' + (X + 45) + ' 34 ' + (X + 44) + ' 58Q' + (X + 36) + ' 56 ' + (X + 35) + ' 42Z" fill="#fff" fill-opacity=".75" stroke="' + N + '" stroke-width="1.2"/><path d="M' + (X + 30) + ' 118q8 -1 12 -5M' + (X + 2) + ' 117q5 3 10 3" fill="none" stroke="' + N + '" stroke-width="1.3"/>' +
      '<g clip-path="url(#va-d3)"><ellipse cx="' + (f + 2) + '" cy="' + y + '" rx="' + (6 + 24 * q) + '" ry="' + (10 + 30 * q) + '" fill="url(#va-pr)"/></g>' +
      '<path d="M4 ' + (y - 6) + 'H' + (f - 10) + 'v12H4Z" fill="#6b7683"/><rect x="' + (f - 13) + '" y="' + (y - 15) + '" width="13" height="30" rx="4" fill="' + N + '"/>' +
      (p > .06 ? '<path d="M' + (X + 88) + ' ' + y + 'H' + (X + 62) + '" stroke="' + R + '" stroke-width="' + (3 + 8 * q) + '"/><path d="M' + (X + 50) + ' ' + y + 'l14 ' + (-6 - 7 * q) + 'v' + (12 + 14 * q) + 'Z" fill="' + R + '"/>' : '') + '</g>' + cadre(4, 194) + T(13, 24, 'arriba', 'style="font-size:13px"', N);
    /* vue de côté : le doigt est vu en bout, la queue de détente pivote en haut */
    k = 30 - e * .75;
    g += '<g clip-path="url(#va-d2)">' + fond(206, 130) + '<path d="M228 34V88Q228 124 262 124H292Q318 124 318 92V34" fill="none" stroke="#6b7683" stroke-width="7"/><rect x="206" y="14" width="130" height="22" fill="#6b7683"/>' +
      '<path d="M262 40Q270 66 266 80Q263 92 270 104" fill="none" stroke="' + N + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<g transform="translate(262 34) rotate(' + a.toFixed(2) + ')"><ellipse cx="' + (k - 4) + '" cy="46" rx="20" ry="' + (20 + e * .25) + '" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M' + (k + 8) + ' 31Q' + (k + 19) + ' 46 ' + (k + 8) + ' 61" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="8" cy="46" rx="' + (3 + 12 * q) + '" ry="' + (6 + 13 * q) + '" fill="url(#va-pr)"/>' +
      '<path d="M-7 0H5Q10 28 5 46Q3 60 11 72L4 76Q-8 62 -5 46Q-1 28 -7 0Z" fill="' + N + '"/><circle cx="-1" cy="0" r="5" fill="' + P + '" stroke="' + N + '" stroke-width="2"/></g></g>' + cadre(206, 130) + T(328, 142, 'de lado', FIN + 'style="font-size:13px"', N);
    /* la pression */
    return defs + g + T(170, 170, nom, MID + GR + 'style="font-size:15.5px"') + '<rect x="12" y="179" width="316" height="18" rx="9" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="15" y="182" width="' + (310 * lim(p)).toFixed(1) + '" height="12" rx="6" fill="' + R + '"/>' +
      [[.43, 'segundo tiempo'], [.87, 'disparo']].map(function (m) { var x = 15 + 310 * m[0]; return '<path d="M' + x + ' 176V200" stroke="' + C + '" stroke-width="3"/>' + T(x, 217, m[1], MID); }).join('') + T(12, 217, 'presión');
  }
  function chrono(x, y, s) { var a = s / 10 * 2 * Math.PI, c = s > 7 ? R : C; return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="none" stroke="' + c + '" stroke-width="3"/><path d="M' + x + ' ' + (y - 36) + 'v-6" stroke="' + c + '" stroke-width="5"/><path d="M' + x + ' ' + y + 'L' + (x + 22 * Math.sin(a)) + ' ' + (y - 22 * Math.cos(a)) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>'; }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .25) * 4, T(170, 40, 'arma vacía', MID + GR)) + ok(200, 170, (u - .5) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(306, 40, 'blancos', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* le regard */
      if (u < 1) return '<ellipse cx="34" cy="112" rx="20" ry="13" fill="#fff" stroke="' + C + '" stroke-width="2.5"/><circle cx="43" cy="112" r="7" fill="' + N + '"/>' + T(34, 150, 'ojo', MID) +
        op(u * 5, '<path d="M54 112H' + (54 + 252 * doux(u * 1.3)) + '" stroke="' + B + '" stroke-width="2.5" stroke-dasharray="7 5"/>') +
        op((u - .2) * 5, '<path d="M112 112h14v26h-14z" fill="' + C + '"/>' + T(119, 88, '1', MID + GR + 'style="font-size:20px"') + T(119, 160, 'muesca', MID + GR) + T(119, 178, '', MID + GR)) +
        op((u - .4) * 5, '<path d="M204 112h9v26h-9z" fill="' + A + '"/>' + T(208, 88, '2', MID + GR + 'style="font-size:20px"') + T(208, 160, 'punto', MID + GR) + T(208, 178, 'de mira', MID + GR)) +
        op((u - .6) * 5, '<rect x="304" y="56" width="9" height="112" fill="' + P + '" stroke="' + C + '" stroke-width="2"/><rect x="304" y="70" width="9" height="34" fill="' + N + '"/>' + T(308, 44, '3', MID + GR + 'style="font-size:20px"') + T(308, 192, 'blanco', MID + GR));
      if (u < 2) { var r = doux((u - 1.35) * 2.6); return vue({ r: r, plus: et(170, 25, 146, r < .5 ? 'blanco nítido' : 'mira nítida', r < .5 ? R : V, 1) }); }
      if (u < 3) return vue({ r: 1, plus: et(260, 32, 138, 'blanco borroso', N, (u - 2.45) * 5) + et(86, 180, 146, 'muesca borrosa', N, (u - 2.25) * 5) + et(200, 208, 122, 'mira nítida', V, (u - 2.05) * 5) + ok(40, 28, (u - 2.65) * 5) });
      var q = u - 3, b = doux((q - .55) * 2.6); return vue({ r: 1 - doux(q * 3), y: 150 * b, plus: et(265, 58, 124, 'blanco nítido', R, (q - .25) * 5) + non(40, 28, (q - .35) * 5) + et(170, 150, 150, 'baja el arma', N, (q - .8) * 6) });
    },
    function (u) { /* alignement */
      var gx, gy;
      if (u < 1) { gx = 15 * Math.cos(doux(u * 1.5) * Math.PI * 1.5) * (1 - doux(u * 1.5)); return vue({ gx: gx, plus: lumieres(170, gx, Math.abs(gx) < 1.5 ? '#36c275' : '#ffb020', 1) + ok(300, 30, (u - .75) * 5) + op((u - .7) * 5, T(137, 172, '=', MID + GR, '#fff') + T(203, 172, '=', MID + GR, '#fff')) }); }
      if (u < 2) { gy = 17 * Math.cos(doux((u - 1) * 1.5) * Math.PI * 1.5) * (1 - doux((u - 1) * 1.5)); return vue({ gy: gy, plus: '<path d="M60 108H280" stroke="' + R + '" stroke-width="2" stroke-dasharray="6 4"/>' + op((u - 1.65) * 5, T(326, 98, 'misma altura', FIN + GR, R)) + ok(300, 30, (u - 1.75) * 5) }); }
      var i = Math.min(3, Math.floor((u - 2) * 4)), d = [[-10, 0, 'mira a la izquierda', 'tiro a la izq.'], [10, 0, 'mira a la derecha', 'tiro a la der.'], [0, -10, 'mira alta', 'tiro alto'], [0, 10, 'mira baja', 'tiro bajo']][i], k = doux(((u - 2) * 4 - i) * 3);
      return vue({ cx: 105, w: 200, gx: d[0] * k, gy: d[1] * k, plus: et(105, 25, 172, d[2], N, 1) }) + cible(273, 108, 1.2, [[d[0] * 2.9 * k, d[1] * 2.9 * k]]) + T(273, 200, d[3], MID + GR);
    },
    function (u) { /* entrée en cible */
      var fl = '<path d="M296 40V96" stroke="' + B + '" stroke-width="4"/><path d="M296 108l-9 -14h18z" fill="' + B + '"/>', h = -94;
      if (u < 1) return vue({ y: h + 40 * doux((u - .3) * 1.4), gy: -12, plus: op((u - .25) * 4, fl) });
      if (u < 2) { var a = doux((u - 1) * 1.15); return vue({ y: h + 40 + 38 * a, gy: -12 * (1 - a), plus: fl }); }
      var z = '<rect x="80" y="93" width="180" height="28" rx="9" fill="' + V + '" fill-opacity=".28" stroke="' + V + '" stroke-dasharray="5 4"/>';
      return vue({ y: -16 * (1 - doux((u - 2) * 2)), sous: z, plus: et(261, 91, 144, 'zona de puntería', V, (u - 2.2) * 5) + ok(300, 30, (u - 2.65) * 5) });
    },
    function (u) { /* marge de blanc */
      if (u < 1) return vue({ plus: op((u - .2) * 4, '<path d="M170 88V106" stroke="' + B + '" stroke-width="3"/><path d="M206 87H146M206 107H146" stroke="' + B + '" stroke-width="2"/>') + et(266, 100, 134, 'margen blanco', B, (u - .35) * 5) + ok(300, 30, (u - .7) * 5) });
      if (u < 2) return vue({ y: -40 * doux((u - 1) * 1.8), plus: op((u - 1.55) * 5, T(326, 32, 'negro sobre negro', FIN + GR, R)) + non(40, 30, (u - 1.65) * 5) });
      return vue({ cx: 105, w: 200, y: -40 * (1 - doux((u - 2) * 4)), plus: op((u - 2.3) * 5, '<path d="M105 104V70" stroke="#ffd60a" stroke-width="3"/><path d="M105 58l-8 13h16z" fill="#ffd60a"/>') }) + cible(273, 108, 1.2, [[0, 0, (u - 2.55) * 6]]) + op((u - 2.6) * 5, T(273, 200, 'en el centro', MID + GR));
    },
    function (u) { /* bougé */
      var m = bouge(u, 8);
      if (u < 1) return vue({ x: m[0], y: m[1], sous: '<rect x="138" y="92" width="64" height="30" rx="9" fill="' + V + '" fill-opacity=".3" stroke="' + V + '" stroke-dasharray="5 4"/>', plus: et(170, 25, 180, 'movimiento natural', V, (u - .4) * 4) });
      if (u < 2) { var i, p = []; for (i = 0; i < 5; i++) { var q = bouge(1.12 + i * .15, 8); p.push([q[0] / .8, q[1] / .8, (u - 1.12 - i * .15) * 12]); } return vue({ cx: 105, w: 200, x: m[0], y: m[1] }) + cible(273, 92, 1.2, p) + op((u - 1.4) * 4, T(273, 176, '1 mm →', MID + GR + 'style="font-size:20px"') + T(273, 200, '1 mm en diana', MID + GR)); }
      if (u < 3) { var k = doux((u - 2.1) * 2.4); return vue({ cx: 105, w: 200, gx: 10 * k, plus: lumieres(105, 10 * k, '#ffb020', k) }) + cible(273, 92, 1.2, [[29 * k, 0]]) + op((u - 2.5) * 4, T(273, 176, '1 mm →', MID + GR + 'style="font-size:20px;fill:' + A + '"') + T(273, 200, '3 cm en diana', MID + GR)); }
      return vue({ x: m[0] * .7, y: m[1] * .7, plus: '<g transform="translate(' + m[0] * .7 + ' ' + m[1] * .7 + ')">' + lumieres(170, 0, '#36c275', .5 + .5 * Math.sin(u * 9)) + '</g>' + ok(300, 30, (u - 3.5) * 5) });
    },
    function (u) { /* pression */
      var m = bouge(u, 5), v;
      if (u < 1) return doigt(.05 * doux(u * 2), 0, 'yema en el centro, sin apretar');
      if (u < 2) { v = doux((u - 1) * 1.15); return doigt(.05 + .38 * v, v, v < .97 ? 'primer tiempo: el disparador cede' : 'segundo tiempo'); }
      if (u < 3) { v = lim((u - 2) * 1.1); return doigt(.43 + .36 * v, 1 + .06 * v, 'la yema cede, el disparador aguanta'); }
      if (u < 4) { v = u - 3; return v < .5 ? doigt(.79 + .08 * v / .5, 1.06 + .06 * v / .5, 'recto hacia atrás') : doigt(.87 + .07 * doux((v - .5) * 3), 1.12 + .28 * doux((v - .5) * 9), v < .78 ? '¡sale el disparo!' : 'sigue presionando hasta el tope'); }
      if (u < 5) { v = u - 4; var c = doux((v - .45) * 9), f = v > .5; m = bouge(4 + Math.min(v, .5), 5); return vue({ cx: 105, w: 200, x: m[0], y: m[1], gx: -8 * c, gy: 8 * c, plus: et(105, 25, 134, 'tirón', R, (v - .45) * 8) }) + cible(273, 108, 1.2, [[-23, 23, f ? (v - .5) * 10 : 0]]) + non(273, 196, (v - .7) * 5); }
      v = u - 5; var rec = v > .55 ? Math.exp(-(v - .55) * 14) : 0; m = bouge(u, 3);
      return vue({ cx: 105, w: 200, x: m[0], y: m[1] - 26 * rec, plus: et(105, 25, 122, 'mira nítida', V, 1) }) + cible(273, 108, 1.2, [[2, -1, (v - .57) * 12]]) + ok(273, 196, (v - .72) * 5);
    },
    function (u) { /* tenir, annoncer, reposer */
      var m = bouge(u, 3), s;
      if (u < 1) { s = 2 * lim((u - .1) * 1.2); return vue({ cx: 105, w: 200, x: m[0], y: m[1] }) + chrono(273, 100, s) + T(273, 162, '1 a 2 s', MID + GR + 'style="font-size:20px"'); }
      if (u < 2) return vue({ cx: 105, w: 200, x: 8, y: 0, plus: et(105, 25, 160, 'algo a la derecha', B, (u - 1.15) * 5) }) + cible(273, 108, 1.2, [[10, 0, (u - 1.55) * 6]]) + op((u - 1.55) * 5, T(273, 200, 'a la derecha', MID + GR)) + ok(312, 30, (u - 1.75) * 5);
      if (u < 3) { var k = u - 2, b = doux((k - .62) * 3); m = bouge(u * 1.4, 3 + 9 * k); return vue({ cx: 105, w: 200, x: m[0] * (1 - b), y: m[1] * (1 - b) + 150 * b, r: 1 - .5 * lim(k * 1.6), plus: et(105, 150, 134, 'baja el arma', N, (k - .8) * 6) }) + chrono(273, 100, 9 * lim(k * 1.6)) + op((k - .5) * 5, T(273, 162, 'demasiado', MID + GR)); }
      return vue({ cx: 72, w: 136 }) + ['mira nítida', 'misma luz', 'margen blanco', 'presión continua'].map(function (x, i) { var a = (u - 3.05 - i * .2) * 6, y = 38 + i * 50; return ok(164, y, a) + op(a, T(188, y + 5, x, GR)); }).join('');
    }
  ];
  var tuto = {
    titre: 'La puntería con pistola a 10 metros, con voz',
    note: 'Dibujos esquemáticos: los movimientos están exagerados para que se vean.',
    dessins: D,
    scenes: [
      ['La seguridad primero', ['Para practicar la puntería, descarga el arma y comprueba que la recámara está vacía.', 'El cañón apunta siempre hacia los blancos.']],
      ['Mira el punto de mira', ['Tres objetos se alinean delante de tu ojo: la muesca, el punto de mira y el blanco.', 'El ojo solo puede ver nítido uno de ellos a la vez. Elige el punto de mira.', 'Punto de mira nítido, muesca algo borrosa, blanco borroso: esa es la imagen correcta.', 'Si el blanco se vuelve nítido, tu mirada se ha ido. Baja el arma y vuelve a empezar.']],
      ['Alinea el punto de mira', ['Coloca el punto de mira en el centro de la muesca, con la misma luz a la izquierda y a la derecha.', 'La parte superior del punto de mira queda a la misma altura que la de la muesca.', 'El disparo sigue al punto de mira: a la izquierda, a la derecha, arriba o abajo, lleva el impacto al mismo lado.']],
      ['Entra en el blanco', ['En precisión, normalmente se baja desde arriba, siempre por el mismo camino.', 'Al principio, el punto de mira puede sobresalir un poco de la muesca: se vuelve a alinear durante la bajada.', 'Detente debajo del visual negro, en la zona de puntería.']],
      ['Deja un margen blanco', ['Deja una franja clara entre la parte baja del visual y la parte alta del punto de mira: es el margen blanco.', 'Si el punto de mira sube hasta el visual, es negro sobre negro: ya no distingues su borde.', 'El arma está regulada para eso: apuntas debajo del visual y el impacto llega al centro.']],
      ['Acepta el movimiento', ['Nadie mantiene el arma inmóvil. Todo se mueve un poco dentro de la zona de puntería, y es normal.', '¿La muesca y el punto de mira se mueven juntos? Es el error paralelo: 1 milímetro de desvío da más o menos 1 milímetro en el blanco.', '¿El punto de mira se desplaza en la muesca? Es el error angular: 1 milímetro da casi 3 centímetros en el blanco.', 'Así que vigila tus rendijas de luz, no el centro del blanco.']],
      ['Presiona sin buscar el centro', ['Pon la yema del dedo en el centro del disparador, sin apretar.', 'En la zona de puntería, empieza a presionar. El disparador retrocede hasta que notas el segundo tiempo: ese recorrido es el primer tiempo.', 'En el segundo tiempo, el disparador casi no se mueve. Pero la presión sigue subiendo, y la yema se aplasta poco a poco.', 'Presiona recto hacia atrás, sin tirones. El disparo sale casi por sorpresa, y la presión continúa hasta el tope.', 'No intentes atrapar el centro: un tirón desplaza el punto de mira, y el disparo se escapa.', 'Deja que salga el disparo mientras miras el punto de mira.']],
      ['Sigue, anuncia o baja el arma', ['Después del disparo, mantén la puntería y la presión de uno a dos segundos.', 'Anuncia tu disparo: ¿dónde estaba el punto de mira cuando salió? Después, compara con el impacto.', '¿El disparo no sale en unos segundos? El ojo y el brazo se cansan: baja el arma y vuelve a empezar.', 'Recuerda: punto de mira nítido, la misma luz a los dos lados, margen blanco y presión continua.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
