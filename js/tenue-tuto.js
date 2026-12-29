/* Page « Tenue, annonce et routine » (technique-tenue-annonce.html), partie #tenue : « La tenue et l'annonce, pas à pas », animation parlée (français d'abord ; traductions plus tard).
   Conteneur : <div id="tenue-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Dessins schématiques, mouvements et décalages grossis. Cible 10 m en millimètres : le 10 fait 5,75 mm de rayon, puis 8 mm par zone. */
(function () {
  'use strict';
  var box = document.getElementById('tenue-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', J = '#ffd21f', num = 0;
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + (c || C) + '" ' + (o || '') + '>' + s + '</text>'; }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function L(x, y, t, g, a) { return op(a === undefined ? 1 : a, t.map(function (s, i) { return T(x, y + i * 20, s, MID + (g ? GR : '')); }).join('')); }
  function cadre(x, y, w, h, s) { var i = ++num; return '<defs><clipPath id="tn-p' + i + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/></clipPath></defs><g clip-path="url(#tn-p' + i + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + P + '"/>' + s + '</g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>'; }
  /* cible : i = impact [mm, mm], a = annonce [mm, mm], dessus = dessin ajouté */
  function cible(o) {
    var x = o.x, w = o.w, h = o.h || w, y = o.y || 6, k = o.k, cx = x + w / 2, cy = y + h / 2, s = '';
    [[45.75, P, N], [37.75, 'none', N], [29.75, N, N], [21.75, 'none', '#8d97a3'], [13.75, 'none', '#8d97a3'], [5.75, 'none', '#fff']].forEach(function (r) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r[0] * k + '" fill="' + r[1] + '" stroke="' + r[2] + '"/>'; });
    if (o.dessus) s += o.dessus(cx, cy, k);
    if (o.a) s += op(o.oa === undefined ? 1 : o.oa, '<circle cx="' + (cx + o.a[0] * k) + '" cy="' + (cy + o.a[1] * k) + '" r="13" fill="none" stroke="' + N + '" stroke-width="6"/><circle cx="' + (cx + o.a[0] * k) + '" cy="' + (cy + o.a[1] * k) + '" r="13" fill="none" stroke="#7db8ff" stroke-width="3.5" stroke-dasharray="6 4"/>');
    (o.i || []).forEach(function (q) { s += '<circle cx="' + (cx + q[0] * k) + '" cy="' + (cy + q[1] * k) + '" r="6" fill="' + J + '" stroke="' + N + '" stroke-width="1.5"/>'; });
    return cadre(x, y, w, h, s);
  }
  /* image de visée : le guidon entre les montants du cran de mire, sous le visuel ; dx, dy : décalage du guidon ; f : flou */
  function mire(x, y, w, h, dx, dy, f) {
    var cx = x + w / 2, cy = y + h / 2, t = cy + 20, i = ++num;
    return cadre(x, y, w, h, '<defs><filter id="tn-f' + i + '"><feGaussianBlur stdDeviation="' + (f || 1.6) + '"/></filter></defs><circle cx="' + cx + '" cy="' + (cy - 26) + '" r="36" fill="' + N + '" filter="url(#tn-f' + i + ')"/><g' + (f ? ' filter="url(#tn-f' + i + ')"' : '') + '><path d="M' + (cx - 74) + ' ' + t + 'H' + (cx - 25) + 'V' + (t + 34) + 'H' + (cx + 25) + 'V' + t + 'H' + (cx + 74) + 'V' + (y + h + 4) + 'H' + (cx - 74) + 'Z" fill="#4a5563"/><rect x="' + (cx - 14 + dx) + '" y="' + (t + dy) + '" width="28" height="90" fill="#0b0f14"/></g>');
  }
  function photo(x, y, w, h, s, a) { /* coins d'un appareil photo et éclair au départ */
    var c = 16; return s + '<path d="M' + (x + 8) + ' ' + (y + 8 + c) + 'v-' + c + 'h' + c + 'M' + (x + w - 8 - c) + ' ' + (y + 8) + 'h' + c + 'v' + c + 'M' + (x + w - 8) + ' ' + (y + h - 8 - c) + 'v' + c + 'h-' + c + 'M' + (x + 8 + c) + ' ' + (y + h - 8) + 'h-' + c + 'v-' + c + '" fill="none" stroke="' + A + '" stroke-width="4" stroke-linecap="round"/>' + op(a, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff"/>');
  }
  function tireur(x, b, tete) { /* profil, bras droit devant ; b : le bras tombe (0 à 1) ; tete : la tête avance vers la cible */
    var a = (-4 + 58 * b) * Math.PI / 180, mx = 62 * Math.cos(a), my = 92 + 62 * Math.sin(a), h = 8 * tete;
    return '<g transform="translate(' + x + ' 0)" fill="none" stroke="' + C + '" stroke-linecap="round" stroke-linejoin="round"><circle cx="' + h + '" cy="' + (66 + tete * 2) + '" r="12" stroke-width="4"/><path d="M0 82V138M0 138L-22 200M0 138L22 200" stroke-width="7"/><path d="M0 93L' + mx.toFixed(1) + ' ' + my.toFixed(1) + '" stroke-width="6"/><g transform="translate(' + mx.toFixed(1) + ' ' + my.toFixed(1) + ') rotate(' + (58 * b).toFixed(1) + ')"><path d="M0 0V-12H30" stroke-width="6" stroke="' + A + '"/></g></g>';
  }
  function chrono(x, y, r, f, s) {
    var g = Math.min(.99, f) * 2 * Math.PI; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + C + '" stroke-width="2" opacity=".5"/>' + (f > 0 ? '<path d="M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 ' + (g > Math.PI ? 1 : 0) + ' 1 ' + (x + r * Math.sin(g)).toFixed(1) + ' ' + (y - r * Math.cos(g)).toFixed(1) + '" fill="none" stroke="' + V + '" stroke-width="7"/>' : '') + T(x, y + 8, s, MID + GR + 'style="font-size:22px"');
  }
  function bulle(x, y, w, s, a) { return op(a, '<path d="M' + (x + 10) + ' ' + y + 'H' + (x + w - 10) + 'q10 0 10 10v22q0 10 -10 10H' + (x + 38) + 'l-16 14l3 -14H' + (x + 10) + 'q-10 0 -10 -10v-22q0 -10 10 -10Z" fill="#fff" stroke="' + N + '" stroke-width="2"/>' + T(x + w / 2, y + 27, s, MID + GR, N)); }
  function pistolet(plomb) { /* canon ouvert en coupe ; plomb : position dans le canon, de 0 à 1 */
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/>' + (plomb === undefined ? '' : '<rect x="118" y="105.500" width="107" height="9" fill="' + P + '"/>' + (plomb <= 1 ? '<rect x="' + (120 + 92 * plomb) + '" y="106" width="12" height="8" rx="3" fill="' + N + '"/>' : '')) + '<path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M109 122q-9 9 1 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }
  function carton(y) { return '<rect x="308" y="40" width="9" height="134" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><rect x="308" y="78" width="9" height="58" fill="' + N + '"/>' + (y ? '<circle cx="312" cy="' + y + '" r="6" fill="' + J + '" stroke="' + N + '" stroke-width="1.5"/>' : ''); }
  function secteur(cx, cy, r, a, b) { a = a * Math.PI / 180; b = b * Math.PI / 180; return '<path d="M' + cx + ' ' + cy + 'L' + (cx + r * Math.sin(a)).toFixed(1) + ' ' + (cy - r * Math.cos(a)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (b - a > Math.PI ? 1 : 0) + ' 1 ' + (cx + r * Math.sin(b)).toFixed(1) + ' ' + (cy - r * Math.cos(b)).toFixed(1) + 'Z" fill="#5aa2ff" fill-opacity=".55" stroke="#fff" stroke-width="2"/>'; }

  var ET = ['haut ou bas', '4 directions', 'le quart', 'l’heure', 'heure, valeur'], DIT = ['« haut »', '« à gauche »', '« haut gauche »', '« à 9 h »', '« un 9 à 9 h »'];
  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .25) * 4, T(170, 40, 'à sec : arme vide', MID + GR)) + ok(200, 170, (u - .5) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + carton() + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(296, 28, 'cibles', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* le plomb est encore dans le canon */
      if (u < 1) return pistolet(.72 * doux(u * 1.3)) + carton() + op((u - .4) * 5, '<path d="M192 98V70" stroke="' + C + '" stroke-width="2"/>' + T(170, 58, 'le plomb est encore là', MID + GR));
      var f = u - 1, b = doux(f * 2.2), v = lim((f - .4) * 3.2), an = 9 * b, x = 232 + 78 * v, y = 134 + 20 * v;
      return '<g transform="rotate(' + an.toFixed(2) + ' 60 130)">' + pistolet(.72 + 1 * lim((f - .25) * 3)) + '</g><path d="M232 108H304" stroke="' + V + '" stroke-width="2" stroke-dasharray="6 5"/>' + (v > 0 ? '<path d="M232 134L' + x + ' ' + y + '" stroke="' + R + '" stroke-width="2.5"/>' : '') + carton(v >= 1 ? 154 : 0) + op((f - .1) * 5, T(150, 58, 'la main se relâche', MID + GR)) + op((f - .75) * 6, T(250, 200, 'le coup part à côté', MID + GR)) + non(150, 194, (f - .75) * 6);
    },
    function (u) { /* la tenue */
      if (u < 1) return tireur(66, 0, 0) + '<path d="M34 206H150" stroke="' + C + '" stroke-width="2"/>' + ['la position', 'la visée', 'le doigt'].map(function (s, i) { return ok(204, 62 + i * 52, (u - .15 - i * .22) * 5) + op((u - .15 - i * .22) * 5, T(228, 68 + i * 52, s, GR)); }).join('');
      var f = lim((u - 1) * 1.25); return tireur(66, 0, 0) + '<path d="M34 206H150" stroke="' + C + '" stroke-width="2"/>' + chrono(256, 96, 46, f, Math.min(2, Math.floor(f * 2.02)) + ' s') + L(256, 172, ['on ne change', 'rien'], 1);
    },
    function (u) { /* bien, moins bien */
      var s = tireur(44, 0, 0) + '<path d="M14 206H146" stroke="' + C + '" stroke-width="2"/>' + T(80, 226, 'il tient', MID + GR) + ok(84, 34, (u - .5) * 5), f = u - 1;
      return s + (u < 1 ? '' : '<path d="M170 20V220" stroke="' + C + '" opacity=".4"/>' + tireur(222, doux(f * 2), doux(f * 2)) + '<path d="M192 206H324" stroke="' + C + '" stroke-width="2"/>' + T(256, 226, 'il lâche tout', MID + GR) + non(262, 34, (f - .4) * 5));
    },
    function (u) { /* la photo */
      if (u < 1) return photo(16, 14, 190, 196, mire(16, 14, 190, 196, 0, 0), u < .3 ? 0 : 1 - (u - .3) * 3) + L(273, 90, ['clic !'], 1, (u - .3) * 6) + L(273, 124, ['votre photo', 'du départ'], 0, (u - .4) * 5);
      if (u < 2) return photo(16, 14, 190, 196, mire(16, 14, 190, 196, 0, 0), 0) + op((u - 1.2) * 5, '<circle cx="111" cy="136" r="27" fill="none" stroke="' + A + '" stroke-width="4"/>') + L(273, 100, ['où était', 'le guidon ?'], 1, (u - 1.2) * 5);
      var f = u - 2; return [0, 1, 2].map(function (i) { return op((f - i * .22) * 5, mire(8 + i * 110, 40, 104, 120, [0, 3, 8][i], [0, 2, 7][i], [1.2, 2, 3][i])); }).join('') + op((f - .6) * 5, '<path d="M60 178H276" stroke="' + A + '" stroke-width="4" stroke-linecap="round"/><path d="M284 178l-14 -8v16z" fill="' + A + '"/>' + T(170, 210, 'tendance : vers le bas à droite', MID + GR));
    },
    function (u) { /* de la photo à l'annonce */
      var f = u < 1 ? u : u - 1, h = u >= 1, m = h ? doux(f * 2.5) : 0;
      return mire(6, 26, 156, 156, 8 * m, -13 * m) + '<path d="M165 104h7" stroke="' + C + '" stroke-width="3"/>' + cible({ x: 178, y: 26, w: 156, k: 1.65, a: h ? [16, -18] : [0, 0], oa: (f - .45) * 5 }) + T(84, 18, 'la photo', MID + GR) + T(256, 18, 'l’annonce', MID + GR) + op((f - .45) * 5, T(170, 212, h ? '« en haut à droite »' : '« au centre »', MID + GR + 'style="font-size:20px"'));
    },
    function (u) { /* cinq étapes */
      var i = Math.min(4, Math.floor(u)), f = u - i;
      return cible({ x: 6, w: 190, h: 218, k: 1.66, i: i === 4 && f > .3 ? [[-12, 0]] : [], dessus: function (cx, cy, k) {
        var r = 45.75 * k, a = (f - .15) * 5, s = i === 0 ? secteur(cx, cy, r, -90, 90) : i === 1 ? secteur(cx, cy, r, 225, 315) : i === 2 ? secteur(cx, cy, r, 270, 360) : '';
        if (i > 2) s = '<path d="M' + cx + ' ' + cy + 'H' + (cx - r) + '" stroke="#7db8ff" stroke-width="5"/>';
        return op(a, s) + (i > 2 ? [['12', 0, -1], ['3', 1, 0], ['6', 0, 1], ['9', -1, 0]].map(function (n) { return T(cx + n[1] * 85, cy + 6 + n[2] * 92, n[0], MID + GR, N); }).join('') : '');
      } }) + ET.map(function (s, j) { return '<g opacity="' + (j === i ? 1 : .5) + '"><circle cx="212" cy="' + (24 + j * 32) + '" r="11" fill="' + (j === i ? V : 'none') + '" stroke="' + C + '" stroke-width="1.5"/>' + T(212, 29 + j * 32, j + 1, MID + GR, j === i ? '#fff' : C) + T(228, 29 + j * 32, s, j === i ? GR : '') + '</g>'; }).join('') + op((f - .3) * 5, T(268, 206, DIT[i], MID + GR));
    },
    function (u) { /* à vous */
      var r = u >= 1, f = u - 1; return mire(6, 26, 156, 156, -8, 12) + T(84, 18, 'la photo', MID + GR) + T(256, 18, 'l’annonce', MID + GR) + '<path d="M165 104h7" stroke="' + C + '" stroke-width="3"/>' + cible({ x: 178, y: 26, w: 156, k: 1.65, a: r ? [-16, 18] : null, oa: f * 5 }) + (r ? op(f * 5, T(170, 212, '« en bas à gauche »', MID + GR + 'style="font-size:20px"')) + ok(34, 206, (f - .4) * 5) : '<circle cx="256" cy="104" r="26" fill="#fff" stroke="' + N + '" stroke-width="2"/>' + T(256, 114, '?', MID + GR + 'style="font-size:30px"', N));
    },
    function (u) { /* à chaque coup */
      if (u < 1) return [['1', 'tenir', '1 à 2 secondes'], ['2', 'annoncer', 'sans regarder'], ['3', 'regarder', 'l’impact']].map(function (l, i) { var y = 20 + i * 66; return op((u - i * .25) * 5, '<rect x="30" y="' + y + '" width="280" height="54" rx="12" fill="' + A + '" fill-opacity=".14" stroke="' + C + '" stroke-width="2"/><circle cx="62" cy="' + (y + 27) + '" r="17" fill="' + V + '"/>' + T(62, y + 33, l[0], MID + GR + 'style="font-size:18px"', '#fff') + T(92, y + 33, l[1], GR + 'style="font-size:18px"') + T(298, y + 33, l[2], 'text-anchor="end"')); }).join('');
      var f = u - 1; return cible({ x: 6, w: 200, h: 218, k: 2.1, a: [-14, -10], i: f > .35 ? [[-6, -16]] : [], dessus: function (cx, cy, k) { return op((f - .6) * 5, '<path d="M' + (cx - 14 * k) + ' ' + (cy - 10 * k) + 'L' + (cx - 6 * k) + ' ' + (cy - 16 * k) + '" stroke="#fff" stroke-width="3"/>'); } }) + '<circle cx="224" cy="70" r="9" fill="none" stroke="' + C + '" stroke-width="3" stroke-dasharray="5 3"/>' + T(240, 75, 'l’annonce', GR) + op((f - .35) * 5, '<circle cx="224" cy="106" r="6" fill="' + J + '" stroke="' + C + '" stroke-width="1.5"/>' + T(240, 111, 'l’impact', GR)) + op((f - .6) * 5, '<path d="M216 142h16" stroke="' + C + '" stroke-width="3"/>' + T(240, 147, 'l’écart', GR));
    },
    function (u) { /* ce que dit l'écart */
      var i = Math.min(2, Math.floor(u)), f = u - i;
      if (i === 0) return cible({ x: 6, w: 200, h: 218, k: 2.1, a: [14, 14], i: f > .3 ? [[14, 14]] : [] }) + L(273, 86, ['annonce', 'juste'], 1, (f - .4) * 5) + L(273, 136, ['même pour', 'un 8'], 0, (f - .5) * 5) + ok(273, 186, (f - .6) * 5);
      if (i === 1) { var Q = [[-12, 6], [2, -10], [-6, -14]]; return [0, 1, 2].map(function (j) { return op((f - j * .2) * 5, cible({ x: 6 + j * 112, y: 26, w: 104, h: 116, k: 1.5, a: Q[j], i: [[Q[j][0] + 16, Q[j][1]]] })); }).join('') + op((f - .55) * 5, '<path d="M120 164H210" stroke="' + A + '" stroke-width="4" stroke-linecap="round"/><path d="M222 164l-14 -8v16z" fill="' + A + '"/>' + T(170, 202, 'toujours à droite : la hausse', MID + GR)); }
      return cible({ x: 6, w: 200, h: 218, k: 2.1, a: [0, 0], i: f > .25 ? [[-14, 15]] : [] }) + L(273, 72, ['imprévu !'], 1, (f - .3) * 5) + L(273, 106, ['coup de doigt', 'poignet', 'attention'], 0, (f - .45) * 5);
    },
    function (u) { /* à retenir */
      if (u < 1) return ['tenir', 'annoncer', 'regarder', 'comparer'].map(function (s, i) { var x = i % 2 ? 176 : 20, y = 34 + Math.floor(i / 2) * 84; return op((u - i * .18) * 5, '<rect x="' + x + '" y="' + y + '" width="144" height="64" rx="12" fill="' + A + '" fill-opacity=".14" stroke="' + C + '" stroke-width="2"/><circle cx="' + (x + 26) + '" cy="' + (y + 32) + '" r="14" fill="' + V + '"/>' + T(x + 26, y + 38, i + 1, MID + GR, '#fff') + T(x + 48, y + 38, s, GR + 'style="font-size:17px"')); }).join('');
      var f = u - 1; if (u < 2) return '<g transform="translate(-10 -30)">' + pistolet() + op((f - .15) * 5, '<path d="M122 134H' + (128 + 34 * doux((f - .15) * 2)) + '" stroke="' + A + '" stroke-width="6"/><path d="M' + (140 + 34 * doux((f - .15) * 2)) + ' 134l-14 -9v18z" fill="' + A + '"/>') + '</g>' + non(290, 82, (f - .4) * 5) + L(222, 150, ['détente relâchée', 'avant l’annonce'], 1, (f - .3) * 5) + L(222, 198, ['vous pensez déjà', 'au résultat'], 0, (f - .5) * 5);
      f = u - 2; return bulle(24, 34, 170, '« un 9 à 9 h »', f * 5) + cible({ x: 212, y: 24, w: 116, k: 1.5, a: [-12, 0], i: f > .4 ? [[-10, 3]] : [] }) + op((f - .3) * 5, T(170, 176, '30 coups annoncés', MID + GR + 'style="font-size:20px"') + T(170, 204, 'sans compter les points', MID));
    }
  ];
  var tuto = {
    titre: 'La tenue et l’annonce, avec la voix',
    note: 'Dessins schématiques : les mouvements et les décalages sont grossis. La voix se règle dans « La voix », en bas de page.',
    dessins: D,
    scenes: [
      ['Sécurité d’abord', ['Pour vous entraîner à sec, déchargez l’arme et vérifiez que la chambre est vide.', 'Le canon reste toujours dirigé vers les cibles.']],
      ['Pourquoi tenir ?', ['Quand le coup part, le plomb reste encore un court instant dans le canon.', 'Si vous relâchez trop tôt, le canon bouge et le plomb part à côté.']],
      ['La tenue', ['Après le départ, gardez la même position, la même visée, et le doigt sur la détente.', 'Restez ainsi une à deux secondes, comme si un second plomb allait partir.']],
      ['Tenir, ou tout lâcher', ['Bien : le tireur ne bouge pas. Son regard reste sur le guidon.', 'Moins bien : le bras tombe et la tête part vers l’impact, dès le départ du coup.']],
      ['La photo du départ', ['Pendant la tenue, retrouvez la dernière image de votre visée. C’est votre photo.', 'Posez-vous une seule question : où était le guidon au moment du départ ?', 'Si la photo est floue, revoyez les derniers instants, comme un film. Vous y trouverez une tendance.']],
      ['De la photo à l’annonce', ['Le guidon était bien placé. Vous annoncez un tir au centre.', 'Le guidon est parti en haut à droite : annoncez un coup en haut à droite.']],
      ['Annoncer en cinq étapes', ['Pour commencer, dites seulement si le tir est en haut, ou en bas.', 'Ensuite, les quatre directions : haut, bas, gauche ou droite.', 'Puis le quart de cible : en haut à gauche, par exemple.', 'Puis l’heure, comme sur une montre : à neuf heures.', 'Enfin, l’heure et la valeur : un neuf, à neuf heures.']],
      ['À vous d’annoncer', ['Voici la photo du départ. Où est l’impact, à votre avis ?', 'Le guidon était trop bas, et à gauche. L’annonce est donc : en bas à gauche.']],
      ['À chaque coup', ['Tenez, annoncez, et seulement ensuite, regardez l’impact.', 'Comparez tout de suite l’annonce et l’impact. C’est l’écart qui vous fait progresser.']],
      ['Ce que dit l’écart', ['L’impact est là où vous l’avez annoncé : vous lisez bien votre tir, même si c’est un huit.', 'L’impact est toujours décalé du même côté : c’est sans doute le réglage de la hausse.', 'L’impact est imprévu : cherchez un coup de doigt, un poignet qui bouge, ou un moment d’inattention.']],
      ['À retenir', ['Tenez, annoncez, regardez, comparez.', 'Attention : si vous relâchez la détente avant d’annoncer, vous pensez déjà au résultat.', 'Votre exercice : annoncez trente coups de suite, sans compter les points.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
