/* Page « Le lâcher » (technique-lacher.html), partie « Le tir de vitesse » : le geste d'attaque et le VVL, animation parlée (version de, traduite de js/vitesse-tuto.js).
   Conteneur : <div id="vitesse-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Une scène = une étape ; une phrase = un moment du dessin. Aides de dessin communes avec js/lacher-acteurs-tuto.js. */
(function () {
  'use strict';
  var box = document.getElementById('vitesse-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', PEAU = '#efc7a6', J = '#ffd60a';
  var PRET = 61; /* rotation de l'arme entre la visée et « Prêt » : le bras est alors à 43° de la verticale */
  var PD = .45, DEP = .85; /* pression au point dur, puis au départ du coup */
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) {
    /* un mot trop long pour sa place est réduit */
    var fs = +(/font-size:(\d+)/.exec(o || '') || [0, 15])[1], pl = /middle/.test(o || '') ? 2 * Math.min(x - 4, 336 - x) : /end/.test(o || '') ? x - 4 : 336 - x, lg = String(s).length * fs * (/700/.test(o || '') ? .63 : .62);
    if (lg > pl) o = (o || '').replace(/style="[^"]*"/, '') + ' style="font-size:' + (fs * pl / lg).toFixed(1) + 'px"';
    var m = c === R || c === V || c === B, t = '<text x="' + x + '" y="' + y + '" font-size="15" ' + (m ? '' : 'fill="' + (c || C) + '" ') + (o || '') + '>' + s + '</text>';
    return m ? '<g fill="' + c + '" style="fill:color-mix(in srgb,' + c + ' 60%,currentColor)">' + t + '</g>' : t;
  }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', G17 = MID + GR + 'style="font-size:17px" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + V + '"/><path d="M' + (x - 6) + ' ' + y + 'l4.500 5.500l8 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + R + '"/><path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function a(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }

  /* Le tireur, de profil, tourné vers la droite. th : bras (0 en visée, PRET en position « Prêt ») ; w : poignet cassé, en degrés. */
  function tireur(th, w) {
    var r = (th - 14) * Math.PI / 180, hx = 80 + 72 * Math.cos(r), hy = 82 + 72 * Math.sin(r);
    return '<path d="M64 74Q80 66 92 76L94 132H60Z" fill="' + A + '" stroke="' + N + '" stroke-width="2"/><path d="M60 130H94L104 204H88L78 152L66 204H50Z" fill="#6b7683" stroke="' + N + '" stroke-width="2" stroke-linejoin="round"/><path d="M48 204h20v7H48ZM86 204h26v7H86Z" fill="' + N + '"/>' +
      '<path d="M74 58h14v14H74Z" fill="' + PEAU + '"/><path d="M66 48Q66 30 82 30Q97 30 97 44L101 51L97 53V60Q96 65 88 65H76Q66 62 66 48Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M66 48Q64 28 84 29Q95 30 97 40Q84 38 80 42Q74 46 73 56Q67 56 66 48Z" fill="#5a4636"/><path d="M87 46H98" stroke="' + N + '" stroke-width="4"/><path d="M80 30V46" stroke="' + B + '" stroke-width="3"/><ellipse cx="80" cy="50" rx="5.500" ry="8" fill="' + B + '" stroke="' + N + '" stroke-width="1.500"/>' +
      '<g transform="translate(' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ') rotate(' + (th + w).toFixed(1) + ')"><path d="M-8 -14H46V-5H10L5 11H-9L-5 -5H-8Z" fill="#39424f" stroke="' + C + '" stroke-width="1.500"/></g>' +
      '<path d="M80 82L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="' + N + '" stroke-width="16" stroke-linecap="round"/><path d="M80 82L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="' + PEAU + '" stroke-width="12" stroke-linecap="round"/><path d="M80 82L' + (80 + 26 * Math.cos(r)).toFixed(1) + ' ' + (82 + 26 * Math.sin(r)).toFixed(1) + '" stroke="' + A + '" stroke-width="13" stroke-linecap="round"/>';
  }
  /* La cible, vue de côté ; v : visible (1) ou effacée (0) ; lampe : 0 rien, 1 rouge, 2 verte */
  function but(v, lampe) {
    return '<path d="M312 98V211" stroke="' + C + '" stroke-width="3"/>' + op(.25 + .75 * v, '<rect x="307" y="18" width="10" height="84" fill="' + P + '" stroke="' + C + '" stroke-width="1.500"/><rect x="307" y="36" width="10" height="48" fill="' + N + '" stroke="' + C + '" stroke-width="1.500"/>') +
      (lampe ? '<circle cx="280" cy="126" r="11" fill="' + (lampe === 1 ? R : '#2fbf5b') + '" stroke="' + C + '" stroke-width="2.500"/>' + T(280, 154, lampe === 1 ? 'rot' : 'grün', MID + GR + 'style="font-size:14px"') : '');
  }
  function sol() { return '<path d="M20 212H330" stroke="' + C + '" stroke-width="2"/>'; }
  function ligne(o) { return op(o, '<path d="M196 56H304" stroke="' + B + '" style="stroke:color-mix(in srgb,' + B + ' 60%,currentColor)" stroke-width="2" stroke-dasharray="6 5"/>'); }
  /* trajet du canon, de « Prêt » vers la cible */
  function trajet(o) {
    return op(o, '<path d="M172 176Q208 128 206 82" fill="none" stroke="' + V + '" stroke-width="4"/><path d="M206 70l-9 15h18z" fill="' + V + '"/>');
  }
  function angle(o) { return op(o, '<path d="M80 82V176" stroke="' + C + '" stroke-width="2" stroke-dasharray="5 4"/><path d="M80 160A78 78 0 0 0 133 139" fill="none" stroke="' + C + '" stroke-width="2.500"/>' + '<rect x="96" y="160" width="40" height="22" rx="8" fill="#fff" stroke="' + N + '"/>' + T(116, 176, '45°', MID + GR, N)); }

  /* Cible de vitesse à 25 m vue par le tireur. gx, gy : guidon dans le cran ; y : arme trop basse ; r : regard (0 cible nette, 1 guidon net) */
  function vue(cx, w, y, gx, gy, r, plus) {
    var g = cx - w / 2, t = 92 + y, s = '';
    function flou(id, d) { return '<filter id="vt-' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + d.toFixed(2) + '"/></filter>'; }
    [70, 55, 41, 27, 14].forEach(function (x) { s += '<circle cx="' + cx + '" cy="92" r="' + x + '" fill="none" stroke="#dfe4ea" stroke-width="1"/>'; });
    return '<defs>' + flou('c', .01 + 2.2 * r) + flou('g', .01 + 2 * (1 - r)) + '<clipPath id="vt-p"><rect x="' + g + '" y="4" width="' + w + '" height="192" rx="12"/></clipPath></defs><g clip-path="url(#vt-p)"><rect x="' + g + '" y="4" width="' + w + '" height="192" fill="' + P + '"/><g filter="url(#vt-c)"><circle cx="' + cx + '" cy="92" r="82" fill="#66727f"/>' + s + '<path d="M' + (cx - 80) + ' 92h36M' + (cx + 44) + ' 92h36" stroke="#fff" stroke-width="4"/></g>' +
      '<g filter="url(#vt-g)"><path d="M' + (cx - 74) + ' ' + t + 'h42v34h64v-34h42v300h-148Z" fill="#2a323d"/><rect x="' + (cx - 17 + gx) + '" y="' + (t + gy) + '" width="34" height="300" fill="#06090d"/></g>' + (plus || '') + '</g><rect x="' + g + '" y="4" width="' + w + '" height="192" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  /* L'index sur la queue de détente, vu de côté, centré sur 0,0. c : course (0 à 1). */
  function index(c) {
    return '<path d="M-36 -34H36V-26H28V6Q28 28 6 28H-14Q-34 28 -34 6V-26H-36Z" fill="' + P + '" stroke="#6b7683" stroke-width="5"/><g transform="translate(-6 -28) rotate(' + (16 * c).toFixed(1) + ')"><ellipse cx="18" cy="30" rx="' + (14 - 2 * c) + '" ry="15" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M27 20q7 10 0 20" fill="none" stroke="#fff" stroke-width="3"/><path d="M-4 0H4Q8 20 4 32Q3 41 8 48L3 51Q-6 41 -4 32Q-1 20 -4 0Z" fill="' + N + '"/></g>';
  }
  /* course de la détente selon la pression : large jusqu'au point dur, presque nulle jusqu'au départ, puis butée */
  function course(p) { return p < PD ? .62 * p / PD : p < DEP ? .62 + .08 * (p - PD) / (DEP - PD) : .7 + .3 * lim((p - DEP) / (1 - DEP)); }
  function jauge(x, p) {
    return '<rect x="' + x + '" y="18" width="26" height="150" rx="10" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="' + (x + 4) + '" y="' + (164 - 142 * lim(p)).toFixed(1) + '" width="18" height="' + (142 * lim(p)).toFixed(1) + '" rx="6" fill="' + A + '"/>' +
      [[PD, 'Druckpunkt'], [DEP, 'Schuss']].map(function (m) { var Y = 164 - 142 * m[0], on = p >= m[0] - .01; return '<path d="M' + (x - 6) + ' ' + Y + 'h38" stroke="' + C + '" stroke-width="' + (on ? 4 : 2) + '"/>' + T(x + 38, Y + 5, m[1], on ? GR : ''); }).join('') + T(x + 13, 188, 'Druck', MID);
  }
  /* Bras et pression sur le même temps. v : avancement ; tard : on attend d'être arrivé pour presser. */
  function presse(x, tard) { return tard ? (x < .72 ? PD : PD + .55 * doux((x - .72) * 7)) : PD + (DEP - PD) * x / .74 + (x > .74 ? 1.2 * (x - .74) : 0); }
  function duo(v, tard) {
    var X = function (x) { return 158 + 164 * x; }, i, n = 60, m = lim(v), h = '', p = '', x, dep = null, y, c = tard ? R : A;
    for (i = 0; i <= n; i++) {
      x = m * i / n; y = Math.min(1, presse(x, tard)); if (dep === null && y >= DEP - .002) dep = x;
      h += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + (88 - 58 * lim(x / .7)).toFixed(1); p += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + (196 - 72 * y).toFixed(1);
    }
    return '<g transform="translate(-6 40) scale(.72)">' + tireur(PRET * (1 - lim(m / .7)), 0) + '</g>' +
      '<rect x="' + X(.7) + '" y="16" width="' + (X(1) - X(.7)) + '" height="182" fill="' + V + '" fill-opacity=".16"/>' + T(X(.85), 214, 'Zielen', MID + 'style="font-size:14px"') +
      '<path d="M158 16V92H322M158 112V198H322" fill="none" stroke="' + C + '" stroke-width="2"/>' + T(164, 28, 'Arm', GR) + T(164, 126, 'Druck', GR) +
      '<path d="M158 ' + (196 - 72 * DEP) + 'H322" stroke="' + R + '" stroke-width="1.500" stroke-dasharray="6 4"/>' +
      '<path d="' + h + '" fill="none" stroke="' + B + '" style="stroke:color-mix(in srgb,' + B + ' 60%,currentColor)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      (dep !== null ? '<circle cx="' + X(dep).toFixed(1) + '" cy="' + (196 - 72 * DEP) + '" r="8" fill="' + J + '" stroke="' + N + '" stroke-width="2"/>' + T(X(.86), 178, 'Schuss', MID + 'style="font-size:14px"') : '');
  }
  /* pastilles vite / vite / lent ; n : pastille active */
  function pastilles(n) {
    return ['schnell', 'schnell', 'langsam'].map(function (x, i) { var on = i === n, X = 14 + i * 106; return '<rect x="' + X + '" y="198" width="100" height="28" rx="14" fill="' + (on ? '#a8420f' : 'none') + '" stroke="' + (on ? '#a8420f' : C) + '" stroke-width="2"/>' + T(X + 50, 218, x, G17, on ? '#fff' : C); }).join('');
  }
  function vvl(p, n, l1, l2) { return a(84, 82, 1.6, index(course(p))) + T(84, 166, l1, MID + GR) + (l2 ? T(84, 184, l2, MID) : '') + jauge(208, p) + pastilles(n); }
  /* pression au fil des coups : un cycle = relâcher (vite), point dur (vite), presser (lent), départ */
  function cycle(x) { return x < .12 ? 1 - .92 * doux(x / .12) : x < .24 ? .08 + (PD - .08) * doux((x - .12) / .12) : x < .94 ? PD + (DEP - PD) * (x - .24) / .7 : DEP + (1 - DEP) * (x - .94) / .06; }
  function rythme(v) {
    var i, n = 240, d = '', x, t = lim(v) * 3, X = function (k) { return 24 + 98 * k; }, Y = function (q) { return 168 - 128 * q; }, s = '';
    for (i = 0; i <= n; i++) { x = t * i / n; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(x >= 3 ? 1 : cycle(x % 1)).toFixed(1); }
    for (i = 0; i < 3; i++) s += op((t - i) * 12, T(X(i + .06), 192, 'S', MID + GR)) + op((t - i - .12) * 12, T(X(i + .2), 192, 'S', MID + GR)) + op((t - i - .24) * 12, T(X(i + .6), 192, 'langsam', MID + GR)) + (t >= i + .94 ? '<circle cx="' + X(i + .94) + '" cy="' + Y(DEP) + '" r="8" fill="' + J + '" stroke="' + N + '" stroke-width="2"/>' : '');
    return '<path d="M24 24V170H326" fill="none" stroke="' + C + '" stroke-width="2.500"/>' + T(32, 26, 'Druck', GR) + '<path d="M24 ' + Y(DEP) + 'H326" stroke="' + R + '" stroke-width="1.500" stroke-dasharray="6 4"/><path d="M24 ' + Y(PD) + 'H326" stroke="' + C + '" stroke-width="1.500" stroke-dasharray="3 5"/>' + '<path d="' + d + '" fill="none" stroke="' + A + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' + s;
  }
  /* Vitesse olympique vue de dessus : cinq cibles, un droitier tire de droite à gauche ; k : cible visée (0 à gauche, 4 à droite) ; n : nombre d'impacts */
  function cinq(k, n) {
    var s = '', i, x = 50 + 60 * k, d = Math.atan2(x - 170, 108) * 180 / Math.PI;
    for (i = 0; i < 5; i++) s += '<rect x="' + (30 + 60 * i) + '" y="40" width="40" height="9" fill="' + N + '" stroke="' + C + '" stroke-width="1.500"/>' + T(50 + 60 * i, 30, i + 1, MID + GR) + (i > 4 - n ? '<circle cx="' + (50 + 60 * i) + '" cy="44.500" r="7" fill="' + J + '" stroke="' + N + '" stroke-width="1.500"/>' : '');
    return s + '<path d="M296 9H58" stroke="' + V + '" stroke-width="3.500"/><path d="M44 9l14 -7v14z" fill="' + V + '"/><path d="M170 156L' + x.toFixed(1) + ' 54" stroke="' + B + '" style="stroke:color-mix(in srgb,' + B + ' 60%,currentColor)" stroke-width="2" stroke-dasharray="6 5"/><g transform="translate(170 156) rotate(' + d.toFixed(1) + ')"><path d="M-5 -62H5V-34H-5Z" fill="#39424f" stroke="' + C + '"/><path d="M8 -6L0 -38" stroke="' + N + '" stroke-width="13" stroke-linecap="round"/><path d="M8 -6L0 -38" stroke="' + PEAU + '" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="26" ry="13" fill="' + A + '" stroke="' + N + '" stroke-width="2" transform="rotate(-50)"/><circle r="11" cy="-2" fill="#5a4636" stroke="' + N + '" stroke-width="2"/></g>';
  }
  function liste(l, u, y0, pas) { return l.map(function (x, i) { var q = (u - .04 - i * (.8 / l.length)) * 7, y = y0 + i * pas; return ok(28, y, q) + op(q, T(52, y + 6, x, GR + 'style="font-size:17px"')); }).join(''); }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return sol() + but(1, 0) + tireur(0, 0) + op((u - .35) * 4, T(196, 132, 'Waffe leer', MID + GR)) + ok(196, 164, (u - .6) * 4);
      return sol() + but(1, 0) + tireur(PRET * doux((u - 1.15) * 2), 0) + op((u - 1.5) * 4, T(240, 176, 'nach vorn,', MID + GR, V) + T(240, 195, 'nie nach hinten', MID + GR + 'style="font-size:14px"', V)) + ok(240, 142, (u - 1.7) * 5);
    },
    function (u) { /* le but */
      if (u < 1) return vue(105, 190, -4, 0, 0, 1, '') + op((u - .15) * 5, T(268, 62, 'das beste', MID + GR) + T(268, 81, 'Ergebnis …', MID + GR)) + op((u - .55) * 5, '<circle cx="268" cy="136" r="30" fill="none" stroke="' + C + '" stroke-width="3"/><path d="M268 100v-7" stroke="' + C + '" stroke-width="5"/><path d="M268 136L' + (268 + 21 * Math.sin(lim((u - .5) * 2) * 5)).toFixed(1) + ' ' + (136 - 21 * Math.cos(lim((u - .5) * 2) * 5)).toFixed(1) + '" stroke="' + R + '" stroke-width="4" stroke-linecap="round"/>' + T(268, 192, '… in der Zeit', MID + GR));
      var k = lim((u - 1.2) * 1.7); return sol() + but(1, 0) + tireur(PRET * (1 - k), 0) + trajet((u - 1.3) * 4) + ligne((u - 1.8) * 8) + T(250, 180, 'von „Bereit“', MID + GR) + T(250, 199, 'zur Scheibe', MID + GR);
    },
    function (u) { /* pré-visée et descente */
      if (u < 1) return sol() + but(1, 0) + tireur(0, 0) + ligne((u - .2) * 4) + op((u - .55) * 5, T(166, 26, 'Handgelenk fest', MID + GR, V) + '<path d="M160 32L153 50" stroke="' + V + '" stroke-width="3"/>') + ok(236, 126, (u - .75) * 5);
      if (u < 2) return sol() + but(1, 0) + tireur(PRET * lim((u - 1.1) * 1.3), 0) + op((u - 1.4) * 5, T(236, 142, 'eine Einheit,', MID + GR) + T(236, 161, 'kontrolliert', MID + GR) + T(236, 180, 'absenken', MID + GR));
      return sol() + but(1, 0) + tireur(PRET, 0) + op((u - 2.1) * 5, '<path d="M102 47L302 56" stroke="' + B + '" style="stroke:color-mix(in srgb,' + B + ' 60%,currentColor)" stroke-width="2.500" stroke-dasharray="7 5"/>' + T(204, 36, 'der Blick bleibt hier', MID + GR, B)) + ok(236, 126, (u - 2.6) * 5);
    },
    function (u) { /* Prêt */
      if (u < 1) return sol() + but(.1, 1) + tireur(PRET, 0) + angle((u - .3) * 4) + op((u - .1) * 5, T(214, 88, 'ruhig', G17));
      if (u < 2) { var p = PD * doux((u - 1.1) * 1.6); return a(84, 82, 1.6, index(course(p))) + jauge(208, p) + T(84, 170, 'am Druckpunkt', G17) + op((u - 1.55) * 5, T(170, 216, 'im ISSF-Schnellfeuer erlaubt', MID + GR, V)) + ok(174, 30, (u - 1.75) * 6); }
      var v = u - 2, on = v > .35; return sol() + but(on ? 1 : .1, on ? 2 : 1) + tireur(PRET * (1 - lim((v - .55) * .55)), 0) + op((v - .35) * 8, T(214, 88, 'los!', G17, V));
    },
    function (u) { /* montée */
      if (u < 1) return sol() + but(1, 2) + tireur(PRET * (1 - lim((u - .1) * 1.35)), 0) + trajet((u - .15) * 4) + op((u - .85) * 8, T(246, 186, 'gleichmäßig', G17, V)) + ok(246, 90, (u - .85) * 8);
      if (u < 2) { var k = lim((u - 1.05) * 1.3); return sol() + but(1, 2) + tireur(PRET * (1 - k), 0) + op((u - 1.2) * 5, T(246, 180, 'von unten,', MID + GR) + T(246, 199, 'direkt zur Mitte', MID + GR)) + trajet((u - 1.1) * 4) + ligne((u - 1.82) * 9); }
      var c = doux((u - 2.15) * 3); return '<g transform="translate(-8 34) scale(.8)">' + tireur(PRET * (1 - lim((u - 2) * 1.8)), 22 * c) + '</g>' + vue(255, 152, 0, 0, 34 * c, 1, '') + op((u - 2.5) * 5, T(84, 26, 'Handgelenk knickt', MID + GR, R) + T(255, 216, 'Korn verloren', MID + GR, R)) + non(28, 48, (u - 2.65) * 6);
    },
    function (u) { /* récupérer la visée */
      if (u < 1) return vue(170, 230, 70 * (1 - lim(u * 1.5)), 0, 0, doux((u - .25) * 2), '') + op((u - .6) * 5, T(170, 218, 'scharfes Korn in der Kimme', G17, V));
      var m = 3 * Math.sin(u * 9); return vue(170, 230, m, m * .5, 0, 1, '<circle cx="170" cy="92" r="34" fill="none" stroke="' + J + '" stroke-width="3.500" stroke-dasharray="7 5"/>') + op((u - 1.2) * 5, T(170, 218, 'in der Haltezone: das reicht', G17, V)) + ok(312, 24, (u - 1.65) * 5);
    },
    function (u) { /* presser pendant la montée */
      if (u < 1) return duo(.68 * lim(u * 1.05), false);
      if (u < 2) return duo(.68 + .32 * lim((u - 1) * 1.4), false) + ok(24, 28, (u - 1.6) * 5);
      return duo((u - 2) * 1.2, true) + op((u - 2.8) * 7, T(70, 28, 'Abreißen', MID + GR, R)) + non(24, 54, (u - 2.8) * 7);
    },
    function (u) { /* un coup ou cinq */
      if (u < 1) { var q = u < .55 ? 1 - lim((u - .08) * 3) : lim((u - .62) * 3), vis = u > .06 && u < .6; return sol() + but(vis ? 1 : .1, vis ? 2 : 1) + tireur(PRET * q, 0) + (u > .47 ? '<circle cx="312" cy="58" r="7" fill="' + J + '" stroke="' + N + '" stroke-width="1.500"/>' : '') + T(222, 176, '3 s sichtbar', MID + GR) + T(222, 195, '7 s weg', MID + GR) + T(210, 24, '1 Schuss', G17); }
      var n = Math.min(5, 1 + Math.floor((u - 1.1) * 7)); return sol() + but(1, 2) + tireur(0, 0) + ligne(1) + T(210, 24, '5 Schüsse in Folge', G17) + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (150 + i * 24) + '" cy="180" r="8.500" fill="' + (i < n ? J : 'none') + '" stroke="' + C + '" stroke-width="2"/>'; }).join('');
    },
    function (u) { /* VVL */
      if (u < 1) { var v = lim((u - .15) * 3.2); return vvl(1 - .92 * doux(v), 0, 'loslassen', 'den Abzug'); }
      if (u < 2) return vvl(.08 + (PD - .08) * doux((u - 1.15) * 3.2), 1, 'zurück', 'am Druckpunkt');
      var w = u - 2, p = PD + (DEP - PD) * lim(w / .82) + (1 - DEP) * doux((w - .82) * 9); return vvl(p, 2, w > .84 ? 'der Schuss bricht' : 'drücken', w > .84 ? '' : 'langsam') + op((w - .83) * 12, '<circle cx="160" cy="28" r="9" fill="' + J + '" stroke="' + N + '" stroke-width="2"/>');
    },
    function (u) { /* le rythme */
      if (u < 1) return rythme(u * 1.05) + T(170, 220, 'schnell, schnell, langsam', G17);
      var t = lim((u - 1) * 1.08) * 5, i = Math.min(4, Math.floor(t)), f = t - i, k = i < 4 ? i + doux((f - .55) * 2.4) : 4; return cinq(4 - k, i + (f > .45 ? 1 : 0)) + T(170, 208, 'Rechtshänder: von rechts nach links', G17, V) + T(170, 226, 'kurzer Halt auf jeder Scheibe', MID);
    },
    function (u) { /* à sec, puis à retenir */
      if (u < 1) { var c = (u * 2) % 1, p = u > .97 ? DEP : cycle(c), n = c < .12 ? 0 : c < .24 ? 1 : 2; return vvl(p, u > .97 ? 2 : n, 'trocken', 'Waffe leer'); }
      return liste(['Arm ruhig, dann heben', 'Handgelenk fest', 'Druck beim Heben', 'dann: schnell, schnell, langsam'], u - 1, 38, 50);
    }
  ];
  var tuto = {
    titre: 'Die Angriffsbewegung und „schnell, schnell, langsam“, mit Stimme',
    note: 'Schematische Zeichnungen: Die Bewegungen sind verlangsamt und übertrieben, damit man sie sieht.',
    dessins: D,
    scenes: [
      ['Sicherheit zuerst', ['Übe diese Bewegungen trocken: Entlade die Waffe und prüfe, dass das Patronenlager leer ist.', 'Auch mit gesenktem Arm zeigt der Lauf nach vorn, niemals hinter die Feuerlinie.']],
      ['Die Angriffsbewegung', ['Schnellfeuer heißt nicht, so schnell wie möglich zu schießen. Es geht um das beste Ergebnis in begrenzter Zeit.', 'Alles beginnt mit der Angriffsbewegung: Die Pistole steigt aus der Position „Bereit“ bis zur Mitte der Scheibe.']],
      ['Vorzielen, dann absenken', ['Ziele zuerst mit gestrecktem Arm auf die Scheibe. Das Handgelenk ist fest, und es bleibt fest.', 'Senke die Waffe in die Position „Bereit“. Arm, Handgelenk und Waffe bilden eine Einheit.', 'Lass die Scheibe nicht aus den Augen: Gutes Absenken bereitet gutes Anheben vor.']],
      ['Warte mit ruhigem Arm', ['Du bist in der Position „Bereit“: Der Arm ist ruhig, höchstens 45 Grad von der Senkrechten entfernt.', 'Beim Start liegt der Finger schon am Druckpunkt. Im Schnellfeuer ist das erlaubt.', 'Die Scheibe erscheint, oder die Lampe wird grün: Los.']],
      ['Hebe alles als Einheit', ['Hebe die Waffe schnell, mit gleichmäßiger Geschwindigkeit, ohne Ruck.', 'Die Waffe kommt von unten und geht direkt zur Mitte der Scheibe.', 'Knickt das Handgelenk unterwegs ab, verlässt das Korn die Kimme, und du verlierst Zeit beim Suchen.']],
      ['Finde die Visierung wieder', ['Beim Ankommen geht der Blick zurück auf die Visierung: das Korn, scharf, in der Mitte der Kimme.', 'Suche nicht das perfekte Bild. In der Haltezone darf der Schuss brechen.']],
      ['Drücke beim Anheben', ['Der Arm steigt, und der Druck steigt gleichzeitig, über den Druckpunkt hinaus.', 'Der Schuss bricht, sobald du in der Haltezone ankommst.', 'Wartest du mit dem Drücken, bis du angekommen bist, bist du zu spät und riskierst das Abreißen.']],
      ['Ein Schuss oder fünf Schüsse', ['Bei der Sportpistole 25 Meter, im Schnellfeuerteil, zeigt sich die Scheibe drei Sekunden lang. Nur ein Schuss, dann senkt sich der Arm wieder.', 'Bei der Standardpistole und der Schnellfeuerpistole folgen fünf Schüsse aufeinander. Nach jedem Schuss musst du den Druckpunkt wieder aufnehmen.']],
      ['Schnell, schnell, langsam', ['Schnell: Lass den Abzug los.', 'Schnell: Geh zurück zum Druckpunkt.', 'Langsam: Drücke langsam, bis der Schuss bricht.']],
      ['Halte den Rhythmus', ['Schnell, schnell, langsam. Schnell, schnell, langsam. Bei jedem Schuss kommt derselbe Rhythmus wieder.', 'Mit der Schnellfeuerpistole machst du das, während du von einer Scheibe zur nächsten drehst, mit einem kurzen Halt auf jeder Scheibe. Ein Rechtshänder geht von rechts nach links.']],
      ['Trainiere trocken', ['Übe mit leerer Waffe, den Druckpunkt wieder aufzunehmen. Wenn du es gut spürst, mach es mit scharfem Schuss.', 'Merke dir: Arm ruhig, Handgelenk fest, Druck beim Anheben, dann schnell, schnell, langsam.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
