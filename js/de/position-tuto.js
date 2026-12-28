/* Page de/technique-fondamentaux.html : version « de » de js/position-tuto.js (mêmes dessins, textes traduits).
   Conteneur : <div id="position-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js. Toute correction du dessin se fait d'abord dans la version française. */
(function () {
  'use strict';
  var box = document.getElementById('position-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#e5473d', V = '#1f8a4c', B = '#2f7fd0', J = '#ffd60a';
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', OUV = 14;
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function n1(x) { return x.toFixed(1); }
  function T(x, y, s, o) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + C + '" ' + (o || '') + '>' + s + '</text>'; }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function tr(x1, y1, x2, y2, c, w) { return '<path d="M' + n1(x1) + ' ' + n1(y1) + 'L' + n1(x2) + ' ' + n1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function rad(d) { return d * Math.PI / 180; }

  /* ---------- le tireur vu de dessus ---------- */
  var TX = 104, BY = 150, W = 27; /* ligne de tir, centre du corps, demi-largeur des épaules */
  function centre(a) { return TX - W * Math.sin(rad(a)); } /* place du corps pour que le bras soit sur la ligne de tir */
  /* o : p, h, e = angles des pieds, du bassin, des épaules ; b = direction du bras (0 = cible) ; x = centre du corps */
  function dessus(o) {
    var x = o.x, y = BY, s = Math.sin(rad(o.e)), c = Math.cos(rad(o.e)), ex = x + W * s, ey = y - W * c, bs = Math.sin(rad(o.b)), bc = Math.cos(rad(o.b)), mx = ex + 58 * bs, my = ey - 58 * bc, gx = x - W * s, gy = y + W * c;
    var pied = function (k) { return '<g transform="translate(-9 ' + k * 25 + ')"><path d="M15 -6Q17 0 15 6Q4 6 -8 9Q-21 9 -21 0Q-21 -9 -8 -8Q4 -6 15 -6Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/></g>'; };
    return '<path d="M' + TX + ' 40V222" stroke="' + C + '" stroke-width="1.5" stroke-dasharray="5 5" opacity=".55"/><circle cx="' + TX + '" cy="22" r="15" fill="' + C + '"/><circle cx="' + TX + '" cy="22" r="8" fill="none" stroke="var(--card,#fff)" stroke-width="1.5"/><circle cx="' + TX + '" cy="22" r="2.5" fill="var(--card,#fff)"/>' +
      '<g transform="translate(' + n1(x) + ' ' + y + ') rotate(' + n1(o.p) + ')">' + pied(-1) + pied(1) + '</g>' +
      '<ellipse rx="10" ry="19" fill="' + C + '" fill-opacity=".25" transform="translate(' + n1(x) + ' ' + y + ') rotate(' + n1(o.h) + ')"/>' +
      '<ellipse rx="12" ry="' + (W + 6) + '" fill="' + C + '" fill-opacity=".45" stroke="' + C + '" stroke-width="2" transform="translate(' + n1(x) + ' ' + y + ') rotate(' + n1(o.e) + ')"/>' +
      '<path d="M' + n1(gx) + ' ' + n1(gy) + 'Q' + n1(gx - 26 * c) + ' ' + n1(gy - 26 * s) + ' ' + n1(x - 14 * c) + ' ' + n1(y - 14 * s + 4) + '" fill="none" stroke="' + C + '" stroke-width="7" stroke-linecap="round"/>' +
      tr(ex, ey, mx, my, o.cb || C, 9) + '<g transform="translate(' + n1(mx) + ' ' + n1(my) + ') rotate(' + n1(o.b) + ')"><path d="M-3.5 4V-26H3.5V4Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/></g>' +
      '<g transform="translate(' + n1(x) + ' ' + y + ') rotate(' + n1(o.t || 0) + ')"><path d="M-4 -11L0 -18L4 -11Z" fill="' + C + '"/><circle r="12" fill="var(--card,#fff)" stroke="' + C + '" stroke-width="2.5"/></g>';
  }
  function bloc(a, x, b) { return dessus({ x: x === undefined ? centre(a) : x, p: a, h: a, e: a, b: b || 0 }); }
  /* les trois lignes, côte à côte : pieds, bassin, épaules */
  function lignes(p, h, e, bad) {
    return [['Füße', p, A], ['Becken', h, B], ['Schultern', e, V]].map(function (l, i) {
      var x = 198 + i * 54.5; return '<g transform="translate(' + x + ' 104) rotate(' + n1(l[1]) + ')"><path d="M0 -36V36" stroke="' + (bad ? R : l[2]) + '" stroke-width="9" stroke-linecap="round"/></g>' + T(x, 168, l[0], MID + GR + 'style="font-size:11.5px"');
    }).join('');
  }
  /* la flèche de rotation des pieds, vers la gauche */
  function tourne(x, a) { return op(a, '<path d="M' + n1(x + 40) + ' ' + (BY - 28) + 'A49 49 0 0 0 ' + n1(x + 6) + ' ' + (BY - 49) + '" fill="none" stroke="' + R + '" stroke-width="4"/><path d="M' + n1(x - 5) + ' ' + (BY - 49) + 'l13 -8v16Z" fill="' + R + '"/><path d="M' + n1(x - 40) + ' ' + (BY + 28) + 'A49 49 0 0 0 ' + n1(x - 6) + ' ' + (BY + 49) + '" fill="none" stroke="' + R + '" stroke-width="4"/><path d="M' + n1(x + 5) + ' ' + (BY + 49) + 'l-13 -8v16Z" fill="' + R + '"/>'); }

  /* ---------- ce que voit le tireur : le visuel et la ligne de mire ---------- */
  function vue(dx, dy, ferme, axe) {
    var x = 256, y = 98, s = T(x, 20, ferme ? 'Augen zu' : 'Was du siehst', MID + GR + 'style="font-size:14px"') + '<rect x="' + (x - 72) + '" y="' + (y - 66) + '" width="144" height="132" rx="12" fill="' + (ferme ? C : '#fbfbf7') + '" fill-opacity="' + (ferme ? '.18' : '1') + '" stroke="' + C + '" stroke-width="2"/>';
    if (ferme) return s + '<path d="M' + (x - 30) + ' ' + (y - 4) + 'q30 26 60 0M' + (x - 22) + ' ' + (y + 6) + 'l-8 10M' + x + ' ' + (y + 11) + 'v13M' + (x + 22) + ' ' + (y + 6) + 'l8 10" fill="none" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/>';
    s += (axe ? '<path d="M' + x + ' ' + (y - 62) + 'V' + (y + 62) + '" stroke="' + V + '" stroke-width="3" stroke-dasharray="7 5"/>' : '') + '<circle cx="' + x + '" cy="' + (y - 12) + '" r="21" fill="#1b2430"/>';
    var gx = x + dx, gy = y + 20 + dy; /* cran de mire et guidon alignés */
    return s + '<path d="M' + n1(gx - 25) + ' ' + n1(gy) + 'H' + n1(gx - 9) + 'V' + n1(gy + 13) + 'H' + n1(gx + 9) + 'V' + n1(gy) + 'H' + n1(gx + 25) + 'V' + n1(gy + 24) + 'H' + n1(gx - 25) + 'Z" fill="#3a4350"/><path d="M' + n1(gx - 5) + ' ' + n1(gy) + 'h10v13h-10Z" fill="' + A + '"/>';
  }
  function ecart(dx, a) { return Math.abs(dx) < 3 ? '' : op(a, '<path d="M256 178H' + n1(256 + dx) + 'M256 171v14M' + n1(256 + dx) + ' 171v14" stroke="' + R + '" stroke-width="4"/>'); }

  /* ---------- le tireur vu de dos, la cible à droite ---------- */
  /* o : ec = demi-écart des pieds ; bras = angle du bras (0 = horizontal, 90 = le long du corps) ; h = avancée du bassin ; inc = inclinaison du buste ; lib = épaule libre montée */
  function dos(o) {
    var x = o.x || 104, S = 212, ec = o.ec || 20, hx = x + (o.h || 0), hy = 134 + (ec - 20) * .28, i = rad(o.inc || 0), ux = Math.sin(i), uy = -Math.cos(i), nx = hx + 58 * ux, ny = hy + 58 * uy, l = o.lib || 0;
    var dx = nx + 20 * Math.cos(i), dy = ny + 20 * Math.sin(i), gx = nx - 20 * Math.cos(i), gy = ny - 20 * Math.sin(i) - l, b = rad(o.bras || 0), mx = dx + 58 * Math.cos(b), my = dy + 58 * Math.sin(b);
    return '<path d="M14 ' + (S + 6) + 'H' + (x + 76) + '" stroke="' + C + '" stroke-width="2" opacity=".5"/>' +
      tr(x - ec, S - 3, hx - 9, hy, C, 14) + tr(x + ec, S - 3, hx + 9, hy, C, 14) +
      '<path d="M' + n1(gx) + ' ' + n1(gy) + 'L' + n1(dx) + ' ' + n1(dy) + 'L' + n1(hx + 11) + ' ' + n1(hy) + 'L' + n1(hx - 11) + ' ' + n1(hy) + 'Z" fill="' + C + '" stroke="' + C + '" stroke-width="12" stroke-linejoin="round"/>' +
      '<path d="M' + n1(gx - 3) + ' ' + n1(gy + 2) + 'L' + n1(gx - 17) + ' ' + n1(gy + 34) + 'L' + n1(hx - 12) + ' ' + n1(hy - 6) + '" fill="none" stroke="' + C + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + n1(nx + 24 * ux) + '" cy="' + n1(ny + 27 * uy) + '" r="13" fill="' + C + '"/>' + tr(dx, dy, mx, my, C, 10) +
      '<g transform="translate(' + n1(mx) + ' ' + n1(my) + ') rotate(' + n1(o.bras || 0) + ')"><path d="M-4 9L-2 -7H26V-1H6L4 9Z" fill="' + A + '" stroke="' + C + '" stroke-width="1.5"/></g>';
  }
  function plan(y, a, c, nom) { return op(a, '<path d="M' + (104 - 46 * doux(a)) + ' ' + y + 'H' + (104 + 46 * doux(a)) + '" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' + '<path d="M156 ' + y + 'H212" stroke="' + c + '" stroke-width="1.5" stroke-dasharray="3 4"/>' + T(218, y + 5, nom, GR)); }
  function largeur(ec, c) { return '<path d="M' + n1(104 - ec) + ' 196V224M' + n1(104 + ec) + ' 196V224M' + n1(104 - ec) + ' 224H' + n1(104 + ec) + '" stroke="' + c + '" stroke-width="3" fill="none"/>'; }
  function poids(x, k) { return '<circle cx="' + n1(x) + '" cy="' + (136 + (k || 0)) + '" r="6" fill="' + J + '" stroke="#23272d" stroke-width="1.5"/><path d="M' + n1(x) + ' 146V212" stroke="' + J + '" stroke-width="3" stroke-dasharray="5 4"/>'; }

  /* le tireur vu de côté, tourné vers la gauche ; k : 0 = bassin relâché, 1 = bassin verrouillé */
  function cote(k) {
    var hx = 108, hy = 128;
    return '<path d="M44 218H172" stroke="' + C + '" stroke-width="2" opacity=".5"/>' +
      '<path d="M74 209H106" stroke="' + C + '" stroke-width="13" stroke-linecap="round"/><path d="M104 206L' + hx + ' ' + hy + '" fill="none" stroke="' + C + '" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M' + hx + ' ' + hy + 'Q' + n1(92 + 13 * k) + ' 104 106 74" fill="none" stroke="' + C + '" stroke-width="25" stroke-linecap="round"/><circle cx="104" cy="42" r="13" fill="' + C + '"/>' +
      '<g transform="translate(' + hx + ' ' + hy + ') rotate(' + n1(-24 * (1 - k)) + ')"><path d="M-17 -10H17L11 11H-11Z" fill="' + A + '" stroke="var(--card,#fff)" stroke-width="2" stroke-linejoin="round"/></g>';
  }
  /* le stand vu de dessus : x, y = place du tireur ; ax = où arrive la ligne droite devant lui */
  function stand(x, y, c) {
    var cible = function (cx, o) { return '<g opacity="' + o + '"><circle cx="' + cx + '" cy="24" r="14" fill="' + C + '"/><circle cx="' + cx + '" cy="24" r="6" fill="none" stroke="var(--card,#fff)" stroke-width="1.5"/></g>'; };
    return cible(40, .35) + cible(130, 1) + cible(220, .35) + '<path d="M8 96H252V114H8Z" fill="' + C + '" fill-opacity=".15" stroke="' + C + '" stroke-width="2"/><path d="M85 84V152M175 84V152" stroke="' + C + '" stroke-width="4"/>' +
      '<path d="M100 113V103H98V99H104V113Z" fill="' + A + '"/>' + (c ? '<path d="M' + n1(x) + ' ' + n1(y - 18) + 'V14" stroke="' + c + '" stroke-width="3" stroke-dasharray="7 5"/>' : '') +
      '<g transform="translate(' + n1(x) + ' ' + n1(y) + ')"><ellipse rx="27" ry="11" fill="' + C + '" fill-opacity=".45" stroke="' + C + '" stroke-width="2"/><path d="M-4 -10L0 -17L4 -10Z" fill="' + C + '"/><circle r="11" fill="var(--card,#fff)" stroke="' + C + '" stroke-width="2.5"/></g>';
  }
  function point(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + J + '" stroke="#23272d" stroke-width="1.5"/>'); }
  var GROS = 17, D = [
    function (u) { /* sécurité */
      var p = '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22M106 124q-7 8 0 15" fill="none" stroke="' + C + '" stroke-width="2.5"/>';
      if (u < 1) return p + op((u - .2) * 4, T(250, 74, 'Entladen', MID + GR) + T(250, 94, 'und geprüft', MID)) + ok(250, 128, (u - .5) * 4);
      return p + '<path d="M312 62V158" stroke="' + C + '" stroke-width="6"/>' + op((u - 1.1) * 4, '<path d="M234 110H' + n1(238 + 52 * doux((u - 1.1) * 2)) + '" stroke="' + V + '" stroke-width="4"/>' + T(262, 184, 'zu den Scheiben', MID + GR)) + ok(262, 74, (u - 1.6) * 4);
    },
    function (u) { /* les qualités, la règle */
      if (u < 2) return dos({}) + ['Aufgebaut', 'Wiederholbar', 'Stabil', 'Ausdauernd'].map(function (m, i) { return op((u - [.05, .5, 1.05, 1.4][i]) * 5, '<circle cx="207" cy="' + (105 + i * 32) + '" r="9" fill="' + V + '"/><path d="M203 ' + (105 + i * 32) + 'l3 4l5 -7" fill="none" stroke="#fff" stroke-width="2.5"/>' + T(222, 110 + i * 32, m, i === 1 ? GR + 'style="font-size:14px"' : GR)); }).join('');
      return dos({}) + op((u - 2.1) * 4, T(262, 116, 'Stehend', MID + GR)) + op((u - 2.3) * 4, T(262, 142, 'nur eine Hand', MID + GR)) + op((u - 2.5) * 4, T(262, 168, 'Arm gestreckt', MID + GR));
    },
    function (u) { /* face à la cible */
      if (u < 1) return stand(150, 146, R) + op((u - .4) * 4, T(296, 140, '?', MID + 'style="font-size:52px;font-weight:700;fill:' + R + '"'));
      if (u < 2) { var y = 146 + 48 * doux((u - 1.15) * 2.2); return stand(150, y, R) + op((u - 1.55) * 4, '<path d="M130 60H150M130 53v14M150 53v14" stroke="' + R + '" stroke-width="4"/>' + T(296, 150, 'versetzt', MID + GR)) + non(296, 180, (u - 1.7) * 4); }
      if (u < 3) { var k = doux((u - 2.2) * 2); return stand(150 - 20 * k, 194 - 48 * doux((u - 2.65) * 3), k > .95 ? V : R) + op(1 - Math.abs(u - 2.4) * 2.2, '<path d="M206 194H190" stroke="' + R + '" stroke-width="5"/><path d="M178 194l13 -9v18Z" fill="' + R + '"/>') + op((u - 2.7) * 5, T(296, 150, 'in Linie', MID + GR)) + ok(296, 180, (u - 2.75) * 5); }
      return stand(130, 166) + op((u - 3.1) * 5, '<path d="M130 184V222H168" fill="none" stroke="' + B + '" stroke-width="6"/>' + T(262, 150, 'Winkel', GR)) + op((u - 3.35) * 5, '<path d="M130 222V20" stroke="' + R + '" stroke-width="2.5"/>' + T(262, 178, 'Laser', GR)) + op((u - 3.6) * 5, '<path d="M92 200h26M92 216h26" stroke="' + J + '" stroke-width="7"/>' + T(262, 206, 'Band', GR));
    },
    function (u) { /* les trois plans */
      if (u < 1) return dos({}) + plan(212, (u - .25) * 4, A, 'Füße') + plan(134, (u - .45) * 4, B, 'Becken') + plan(76, (u - .65) * 4, V, 'Schultern');
      if (u < 2) { var a = 15 - 15 * Math.cos((u - 1) * 2 * Math.PI); return bloc(a) + lignes(a, a, a) + ok(258, 200, (u - 1.7) * 4); }
      var k = u - 2; return dos({}) + op(k * 4, '<path d="M84 60V196M124 60V196" stroke="' + V + '" stroke-width="2.5" stroke-dasharray="5 5"/>' + largeur(20, V)) + op((k - .3) * 4, T(262, 114, 'Fußabstand', MID + GR) + T(262, 134, '≈ Breite', MID) + T(262, 152, 'der Schultern', MID)) + ok(262, 184, (k - .6) * 4);
    },
    function (u) { /* profil, 7/8, 3/4 */
      var i = Math.min(2, Math.floor(u)), k = doux((u - i) * 2.2), an = [0, OUV, 30], a = i ? an[i - 1] + (an[i] - an[i - 1]) * k : 0;
      return bloc(a) + ['Profil', '7/8', '3/4'].map(function (n, j) {
        var x = 212 + j * 48, on = j === i;
        return '<g opacity="' + (on ? 1 : .4) + '"><g transform="translate(' + x + ' 96) rotate(' + an[j] + ')"><path d="M0 -28V28" stroke="' + (on ? A : C) + '" stroke-width="' + (on ? 10 : 6) + '" stroke-linecap="round"/></g>' + T(x, 152, n, MID + GR + (on ? 'style="font-size:18px"' : '')) + '</g>';
      }).join('') + T(260, 184, ['Körper auf der Achse', 'leicht geöffnet', 'weiter geöffnet'][i], MID);
    },
    function (u) { /* le haut du corps */
      if (u < 1) return dos({ bras: 78 * (1 - doux((u - .15) * 2)) }) + op((u - .6) * 5, '<path d="M84 76H200" stroke="' + V + '" stroke-width="4" stroke-dasharray="7 5"/>' + T(262, 122, 'Schulter tief', MID + GR) + T(262, 142, 'und locker', MID)) + ok(262, 172, (u - .75) * 5);
      if (u < 2) { var t = -76 * (1 - doux((u - 1.2) * 2.2)); return dessus({ x: centre(OUV), p: OUV, h: OUV, e: OUV, b: 0, t: t }) + '<g transform="translate(256 104) rotate(' + n1(t) + ')"><path d="M-10 -36L0 -54L10 -36Z" fill="' + C + '"/><circle r="38" fill="var(--card,#fff)" stroke="' + C + '" stroke-width="4"/><path d="M-20 -24h12M8 -24h12" stroke="' + C + '" stroke-width="5" stroke-linecap="round"/></g>' + T(256, 172, 'zur Scheibe', MID + GR) + ok(256, 198, (u - 1.7) * 4); }
      if (u < 3) return dos({}) + '<circle cx="90" cy="126" r="' + n1(17 + 2.5 * Math.sin(u * 9)) + '" fill="none" stroke="' + V + '" stroke-width="4"/>' + T(262, 122, 'Tasche', MID + GR) + T(262, 142, 'oder Gürtel', MID + GR) + ok(262, 172, (u - 2.6) * 4);
      return '<g transform="translate(88 -24)"><path d="M-80 158L30 152" stroke="' + C + '" stroke-width="30" stroke-linecap="round"/><path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><rect x="34" y="128" width="46" height="44" rx="18" fill="' + C + '"/>' + op((u - 3.4) * 4, '<path d="M8 134V174" stroke="' + V + '" stroke-width="12" stroke-linecap="round"/>') + '</g>' + op((u - 3.1) * 4, T(152, 178, 'Griff', GR)) + op((u - 3.4) * 4, T(74, 178, 'Gelenk', GR)) + ok(262, 172, (u - 3.65) * 5);
    },
    function (u) { /* verrouiller le bassin */
      if (u < 1) { var k = doux((u - .15) * 2); return dos({ h: 11 * k, inc: 9 * k, lib: 9 * k, bras: 4 * k }) + poids(104 + 22 * k) + T(262, 122, 'Becken locker', MID + GR) + non(262, 154, (u - .55) * 4); }
      if (u < 2) { return cote(doux((u - 1.4) * 2.2)) + op((u - 1.15) * 5, '<path d="M160 128H144" stroke="' + V + '" stroke-width="5"/><path d="M130 128l13 -8v16Z" fill="' + V + '"/>' + T(188, 124, 'Gesäß', GR) + T(188, 143, 'anspannen')) + ok(218, 176, (u - 1.75) * 5); }
      return dos({}) + poids(104) + op((u - 2.15) * 4, '<path d="M104 8V22" stroke="' + V + '" stroke-width="5"/><path d="M104 33l-8 -13h16Z" fill="' + V + '"/>') + T(262, 122, 'aufrecht, gesetzt', MID + GR) + ok(262, 154, (u - 2.55) * 4);
    },
    function (u) { /* yeux fermés */
      if (u < 1) return dos({ x: 68, bras: 78 }) + '<circle cx="68" cy="62" r="' + n1(15 + 3 * Math.sin(u * 9)) + '" fill="none" stroke="' + R + '" stroke-width="4"/><path d="M86 60H176" stroke="' + R + '" stroke-width="1.5" stroke-dasharray="3 4"/>' + T(184, 58, 'Der Nacken', GR) + T(184, 78, 'ist er locker?');
      if (u < 2) { var v = u - 1; return dos({ x: 68, bras: 78 }) + point(48, 207, (v - .25) * 6) + point(88, 207, (v - .25) * 6) + point(68, 134, (v - .42) * 6) + point(48, 76, (v - .58) * 6) + point(88, 76, (v - .58) * 6) + point(68, 48, (v - .74) * 6) + vue(0, 0, 1); }
      var k = u - 2, br = k < .5 ? 78 - 104 * doux(k * 2) : -26 + 26 * doux((k - .5) * 2.4);
      var s = 'M184 200', i, w = 144 * lim(k * 1.05); for (i = 0; i <= w; i += 4) s += 'L' + (184 + i) + ' ' + n1(200 - 16 * Math.sin(Math.min(i, 112) / 112 * Math.PI));
      return dos({ x: 68, bras: br }) + vue(0, 0, 1) + '<path d="' + s + '" fill="none" stroke="' + B + '" stroke-width="4" stroke-linecap="round"/>' + T(256, 224, 'die Atmung', MID + 'style="font-size:14px"');
    },
    function (u) { /* lire l'écart */
      var x = centre(OUV), a = OUV + GROS;
      if (u < 1) return bloc(a, x, GROS) + (u < .3 ? vue(0, 0, 1) : vue(44, 6)) + ecart(44, (u - .5) * 4) + op((u - .6) * 4, T(256, 206, 'nach rechts', MID + GR));
      if (u < 2) { var h = 6 + 14 * Math.sin((u - 1) * 13) * (1 - lim((u - 1.65) * 4)); return bloc(a, x, GROS) + vue(44, h, 0, 1) + ecart(44, 1) + T(256, 206, 'links oder rechts', MID + GR); }
      var k = doux((u - 2) * 2.2 - .2); return dessus({ x: x, p: a, h: a, e: a, b: GROS - (GROS + 6) * k, cb: k > .05 ? R : C }) + vue(44 * (1 - k), 6, 0, 1) + T(256, 200, 'nicht mit dem Arm', MID + GR) + non(140, 206, (u - 2.55) * 4);
    },
    function (u) { /* gros écart : pivoter */
      var x = centre(OUV), k = u < 1 ? 0 : u < 2 ? doux((u - 1.15) * 1.4) : 1, g = GROS * (1 - k), a = OUV + g;
      if (u < 2) return bloc(a, x, g) + tourne(x, u < 1 ? 0 : (u - 1) * 5) + vue(44 * (1 - k), 6, 0, 1) + ecart(44 * (1 - k), 1) + T(256, 206, u < 1 ? 'große Abweichung' : 'beide Füße', MID + GR);
      return bloc(OUV, x, 0) + lignes(OUV, OUV, OUV) + ok(258, 200, (u - 2.4) * 4);
    },
    function (u) { /* petit écart : translation */
      var x = centre(OUV), k = u < 1 ? doux((u - .4) * 2.2) : 1, d = 13 * (1 - k);
      if (u < 1) return bloc(OUV, x + d, 0) + op((u - .15) * 5, '<path d="M' + n1(x + 66 + d) + ' ' + BY + 'H' + n1(x + 48 + d) + '" stroke="' + R + '" stroke-width="5"/><path d="M' + n1(x + 38 + d) + ' ' + BY + 'l13 -9v18Z" fill="' + R + '"/>') + vue(d, 6, 0, 1) + ecart(d, 1) + T(256, 206, 'kleine Abweichung', MID + GR);
      if (u < 2) return bloc(OUV, x, 0) + (u < 1.5 ? vue(0, 0, 1) : vue(0, 6, 0, 1)) + ok(256, 192, (u - 1.6) * 4);
      return dos({}) + '<g transform="translate(14 56)"><path d="M210 60H224L230 50H250L256 60H284V110H210Z" fill="' + C + '" fill-opacity=".15" stroke="' + C + '" stroke-width="3" stroke-linejoin="round"/><circle cx="246" cy="85" r="15" fill="none" stroke="' + C + '" stroke-width="3"/>' + op(Math.sin((u - 2) * 12) > 0 ? 1 : .25, '<circle cx="274" cy="70" r="4" fill="' + R + '"/>') + '</g>' + T(261, 190, 'gleicher Anschlag,', MID + GR) + T(261, 209, 'jedes Training', MID) + ok(318, 141, (u - 2.55) * 4);
    },
    function (u) { /* les défauts : d'abord le défaut, puis la correction */
      var i = Math.min(1, Math.floor(u)), f = u - i, k = doux((f - .55) * 3.2), m = 1 - k;
      if (i === 0) { var k1 = doux((f - .5) * 4.5), k2 = doux((f - .72) * 4.5), p = -18 + (18 + OUV) * k1, e = 32 + (OUV - 32) * k2; return dessus({ x: centre(e), p: p, h: p + (e - p) * .45, e: e, b: 0 }) + lignes(p, p + (e - p) * .45, e, k2 < .95) + non(258, 200, 1 - 4 * k2) + ok(258, 200, (k2 - .8) * 5); }
      return dos({ ec: 20 + 28 * m, inc: -13 * m, bras: 0 }) + largeur(20 + 28 * m, k > .9 ? V : R) + T(262, 122, k > .5 ? 'schulterbreit' : 'zu weit', MID + GR) + non(262, 154, 1 - 4 * k) + ok(262, 154, (k - .8) * 5);
    }
  ];
  var tuto = {
    titre: 'Anschlag und Ausrichtung als Animation, mit Stimme',
    note: 'Schematische Zeichnungen für Rechtshänder; für Linkshänder gilt es spiegelbildlich. Bewegungen und Winkel sind übertrieben.',
    dessins: D,
    scenes: [
      ['Sicherheit zuerst', ['Entlade die Waffe und prüfe, dass das Patronenlager leer ist.', 'Übe ohne Munition, auf einem Schießstand, den Lauf immer in Richtung der Scheiben.']],
      ['Ein guter Anschlag', ['Aufgebaut: Du weißt, wie es geht. Wiederholbar: Du kannst ihn genauso wieder einnehmen.', 'Stabil: Du bewegst dich nicht. Ausdauernd: Du hältst ihn einen ganzen Wettkampf lang, ohne zu sehr zu ermüden.', 'Die Regeln schreiben vor: stehend, die Waffe in einer Hand, mit gestrecktem Arm. Deine Haltung dagegen ist persönlich.']],
      ['Vor der Scheibe', ['Der Stand täuscht: Mit Trennwänden und ohne Markierung am Boden glaubt man, genau davor zu stehen.', 'Lass die Waffe liegen und tritt einen Schritt hinter den Stand zurück. Von dort siehst du besser, ob du in Linie stehst.', 'Du stehst versetzt? Geh zur Seite, ohne den Oberkörper zu drehen.', 'Ein Winkel, ein Laser oder Klebeband am Boden hilft dir, diesen Platz zu prüfen und wiederzufinden.']],
      ['Drei Linien gehören zusammen', ['Der Körper baut auf drei Linien auf: Füße, Becken und Schultern.', 'Von oben gesehen bleiben sie parallel. Drehen sich die Füße, drehen sich Becken und Schultern mit.', 'Stell die Füße etwa schulterbreit, das Gewicht auf den ganzen Fuß verteilt.']],
      ['Wähle deine Öffnung', ['Im Profil steht der ganze Körper auf der Schusslinie. Dafür musst du beweglich sein und den Kopf gut drehen können.', 'Beim Siebenachtel-Anschlag öffnet sich der Körper leicht zur Scheibe. Er ist am weitesten verbreitet und angenehmer für den Nacken.', 'Beim Dreiviertel-Anschlag öffnet sich der Körper weiter. Er passt, wenn Beweglichkeit oder Körperbau dich einschränken.']],
      ['Richte den Oberkörper aus', ['Mit der Waffe in der Hand streckst du den Arm in Verlängerung der Schulter. Die Schulter bleibt tief und locker.', 'Dreh den Kopf zur Scheibe und halte ihn dann ruhig. Er bleibt aufrecht, ohne sich zu neigen.', 'Die freie Hand ruht natürlich, in der Tasche oder am Gürtel.', 'Prüfe den Griffdruck und mach das Handgelenk fest.']],
      ['Verriegle das Becken', ['Ist das Becken locker, zieht das Gewicht der Waffe den Körper nach vorn, und die freie Schulter steigt.', 'Um es zu verriegeln, spannst du das Gesäß an. Das Becken richtet sich auf.', 'Bleib aufrecht und setz dich in dein Skelett. Der Anschlag kostet dann wenig Kraft.']],
      ['Schließ die Augen', ['Prüfe zuerst den Nacken: Ist er angespannt, ändere deine Öffnung.', 'Schließ die Augen. Spüre deine Füße am Boden, dein Becken, deine Schultern, deinen Kopf.', 'Komm mit deiner gewohnten Atmung auf die Scheibe und lass den Arm sich setzen.']],
      ['Lies die Abweichung', ['Öffne die Augen, ohne etwas zu korrigieren. Wo ist die Visierlinie?', 'Vergiss die Höhe: Achte nur auf die Abweichung nach links oder rechts.', 'Hol die Waffe nicht mit dem Arm zurück: Er würde ermüden, und deine Treffer würden streuen.']],
      ['Große Abweichung: drehen', ['Die Abweichung ist groß. Hier setzt sich die Waffe rechts neben die Scheibe.', 'Dreh beide Füße gemeinsam nach links, um eine gemeinsame Achse.', 'Becken, Schultern und Arm sind mitgegangen. Die drei Linien sind parallel geblieben.']],
      ['Kleine Abweichung: versetzen', ['Die Abweichung ist klein: Verschieb den ganzen Körper zur Seite, ohne zu drehen.', 'Wiederhole es mit geschlossenen Augen, bis sich die Visierlinie von selbst auf die Achse setzt.', 'Präg dir diesen Anschlag ein. Ein Spiegel oder eine Kamera hilft dir, ihn wiederzufinden.']],
      ['Zwei Fehler korrigieren', ['Die Verdrehung: Die Schultern folgen den Füßen nicht mehr. Richte zuerst die Füße aus, dann die Schultern.', 'Füße zu weit auseinander: Der Körper neigt sich und geht ins Hohlkreuz. Kehr zur Schulterbreite zurück.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
  box.querySelector('.tua-e').style.setProperty('--n', 6); /* 12 boutons : deux rangées de 6 (4 par rangée sur téléphone) */
})();
