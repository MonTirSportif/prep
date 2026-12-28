/* Page « Le lâcher » (technique-lacher.html) : « Le lâcher pas à pas », animation parlée (version de).
   Conteneur : <div id="lacher-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Une scène = une étape ; une phrase = un moment du dessin. Aides de dessin communes avec js/visee-tuto.js. */
(function () {
  'use strict';
  var box = document.getElementById('lacher-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) { var L = s.length * (/bold|700/.test(o || '') ? 8.9 : 8), M = /middle/.test(o || '') ? 2 * Math.min(x - 4, 336 - x) : /end/.test(o || '') ? x - 4 : 336 - x, q = /font-size:([\d.]+)px/.exec(o || ''), z = q ? +q[1] : 15; if (L * z / 15 > M && M > 20) { z = Math.max(9.5, 15 * M / L); o = (o || '').replace(/style="[^"]*"/, '') + ' style="font-size:' + z.toFixed(1) + 'px"'; } return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + (c || C) + '" ' + (o || '') + '>' + s + '</text>'; }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', FIN = 'text-anchor="end" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function flou(id, d) { return '<filter id="la-' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + d.toFixed(2) + '"/></filter>'; }
  function et(x, y, w, s, c, a) { w = Math.max(w, s.length * 8.7 + 18); if (x > 230) x = Math.min(x, 334 - w / 2); return op(a, '<rect x="' + (x - w / 2) + '" y="' + (y - 16) + '" width="' + w + '" height="23" rx="11.5" fill="#fff" stroke="' + c + '" stroke-width="1.5"/>' + T(x, y, s, MID + GR, c)); }

  /* Ce que voit le tireur. x, y : décalage de l'arme entière ; gx, gy : décalage du guidon dans le cran ; r : regard (0 sur la cible, 1 sur le guidon) ;
     f : flou ajouté partout (vue fatiguée) ; cx : centre de l'image ; w : largeur ; plus : dessin ajouté par-dessus. Le haut du guidon est à y = 108 quand la visée est juste. */
  function vue(o) {
    var x = o.x || 0, y = o.y || 0, gx = o.gx || 0, gy = o.gy || 0, r = o.r === undefined ? 1 : o.r, w = o.w || 330, cx = o.cx || 170, g = cx - w / 2, h = cx + x, t = 108 + y;
    return '<defs>' + flou('c', .01 + 3 * r + (o.f || 0)) + flou('m', (o.f || 0) + 1.1 + .9 * (1 - r)) + flou('g', (o.f || 0) + .01 + 2.4 * (1 - r)) + '<clipPath id="la-p"><rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12"/></clipPath></defs>' +
      '<g clip-path="url(#la-p)"><rect x="' + g + '" y="4" width="' + w + '" height="222" fill="' + P + '"/>' + (o.sous || '') +
      '<circle cx="' + cx + '" cy="62" r="24" fill="' + N + '" filter="url(#la-c)"/>' +
      '<path d="M' + (h - 96) + ' ' + t + 'h52v46h88v-46h52v300h-192Z" fill="#39424f" filter="url(#la-m)"/>' +
      '<rect x="' + (h - 22 + gx) + '" y="' + (t + gy) + '" width="44" height="' + (300 - gy) + '" fill="#0b0f14" filter="url(#la-g)"/>' + (o.plus || '') + '</g>' +
      '<rect x="' + g + '" y="4" width="' + w + '" height="222" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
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
    var defs = '<defs><radialGradient id="la-pr"><stop offset="0" stop-color="#c0271d" stop-opacity="' + (.95 * q).toFixed(2) + '"/><stop offset=".55" stop-color="#e0601f" stop-opacity="' + (.6 * q).toFixed(2) + '"/><stop offset="1" stop-color="#e0601f" stop-opacity="0"/></radialGradient><clipPath id="la-d1"><rect x="4" y="4" width="194" height="146" rx="12"/></clipPath><clipPath id="la-d2"><rect x="206" y="4" width="130" height="146" rx="12"/></clipPath><clipPath id="la-d3"><path d="' + corps + '"/></clipPath></defs>';
    /* vue de dessus */
    g = '<g clip-path="url(#la-d1)">' + fond(4, 194) + '<path d="M4 ' + y + 'H198" stroke="' + B + '" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M104 40V52M104 104V116" stroke="' + N + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<path d="' + corps + '" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M' + (X + 32) + ' 23Q' + (X + 45) + ' 34 ' + (X + 44) + ' 58Q' + (X + 36) + ' 56 ' + (X + 35) + ' 42Z" fill="#fff" fill-opacity=".75" stroke="' + N + '" stroke-width="1.2"/><path d="M' + (X + 30) + ' 118q8 -1 12 -5M' + (X + 2) + ' 117q5 3 10 3" fill="none" stroke="' + N + '" stroke-width="1.3"/>' +
      '<g clip-path="url(#la-d3)"><ellipse cx="' + (f + 2) + '" cy="' + y + '" rx="' + (6 + 24 * q) + '" ry="' + (10 + 30 * q) + '" fill="url(#la-pr)"/></g>' +
      '<path d="M4 ' + (y - 6) + 'H' + (f - 10) + 'v12H4Z" fill="#6b7683"/><rect x="' + (f - 13) + '" y="' + (y - 15) + '" width="13" height="30" rx="4" fill="' + N + '"/>' +
      (p > .06 ? '<path d="M' + (X + 88) + ' ' + y + 'H' + (X + 62) + '" stroke="' + R + '" stroke-width="' + (3 + 8 * q) + '"/><path d="M' + (X + 50) + ' ' + y + 'l14 ' + (-6 - 7 * q) + 'v' + (12 + 14 * q) + 'Z" fill="' + R + '"/>' : '') + '</g>' + cadre(4, 194) + T(13, 24, 'von oben', 'style="font-size:13px"', N);
    /* vue de côté : le doigt est vu en bout, la queue de détente pivote en haut */
    k = 30 - e * .75;
    g += '<g clip-path="url(#la-d2)">' + fond(206, 130) + '<path d="M228 34V88Q228 124 262 124H292Q318 124 318 92V34" fill="none" stroke="#6b7683" stroke-width="7"/><rect x="206" y="14" width="130" height="22" fill="#6b7683"/>' +
      '<path d="M262 40Q270 66 266 80Q263 92 270 104" fill="none" stroke="' + N + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<g transform="translate(262 34) rotate(' + a.toFixed(2) + ')"><ellipse cx="' + (k - 4) + '" cy="46" rx="20" ry="' + (20 + e * .25) + '" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M' + (k + 8) + ' 31Q' + (k + 19) + ' 46 ' + (k + 8) + ' 61" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="8" cy="46" rx="' + (3 + 12 * q) + '" ry="' + (6 + 13 * q) + '" fill="url(#la-pr)"/>' +
      '<path d="M-7 0H5Q10 28 5 46Q3 60 11 72L4 76Q-8 62 -5 46Q-1 28 -7 0Z" fill="' + N + '"/><circle cx="-1" cy="0" r="5" fill="' + P + '" stroke="' + N + '" stroke-width="2"/></g></g>' + cadre(206, 130) + T(328, 142, 'von der Seite', FIN + 'style="font-size:13px"', N);
    /* la pression */
    return defs + g + T(170, 170, nom, MID + GR + 'style="font-size:16px"') + '<rect x="12" y="179" width="316" height="18" rx="9" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="15" y="182" width="' + (310 * lim(p)).toFixed(1) + '" height="12" rx="6" fill="' + R + '"/>' +
      [[.43, 'Druckpunkt'], [.87, 'Schuss']].map(function (m) { var x = 15 + 310 * m[0]; return '<path d="M' + x + ' 176V200" stroke="' + C + '" stroke-width="3"/>' + T(x, 217, m[1], MID); }).join('') + T(12, 217, 'Druck');
  }
  function chrono(x, y, s) { var a = s / 10 * 2 * Math.PI, c = s > 7 ? R : C; return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="none" stroke="' + c + '" stroke-width="3"/><path d="M' + x + ' ' + (y - 36) + 'v-6" stroke="' + c + '" stroke-width="5"/><path d="M' + x + ' ' + y + 'L' + (x + 22 * Math.sin(a)) + ' ' + (y - 22 * Math.cos(a)) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>'; }


  var PEAU = '#efc7a6';
  /* Index vu du côté de la pulpe ; la queue de détente se déplace le long du doigt (x). */
  function contact(x, nom, c) {
    return '<rect x="5" y="4" width="330" height="222" rx="12" fill="' + P + '" stroke="' + C + '" stroke-width="2"/>' +
      '<path d="M5 74H120Q128 70 136 74H206Q214 70 222 74H272Q310 76 310 104Q310 132 272 134H222Q214 138 206 134H136Q128 138 120 134H5Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/>' +
      '<path d="M126 78q5 26 0 52M132 78q5 26 0 52M212 78q5 26 0 52M218 78q5 26 0 52" fill="none" stroke="' + N + '" stroke-width="1.4"/>' +
      '<ellipse cx="264" cy="104" rx="30" ry="22" fill="' + V + '" fill-opacity=".22"/>' +
      '<rect x="' + (x - 9) + '" y="56" width="18" height="96" rx="7" fill="' + N + '" fill-opacity=".88"/>' +
      T(x, 46, 'Abzug', 'style="font-size:13px" ' + (x > 296 ? FIN : MID), N) + T(170, 192, nom, MID + GR + 'style="font-size:18px"', c) + T(170, 214, 'Zeigefinger, Innenseite', MID + 'style="font-size:13px"', N);
  }
  /* L'arme vue de dessus, canon vers la droite, main droite. d : déviation en degrés ; f : appui latéral (0 dans l'axe, 1 oblique) ; j : montre le jour entre le doigt et l'arme ; t : coup parti. */
  function dessus(d, f, j, t) {
    var yi = 100 - 244 * Math.tan(d * Math.PI / 180);
    return '<path d="M20 100H322" stroke="' + B + '" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M318 34V166" stroke="' + C + '" stroke-width="5"/><path d="M318 82V118" stroke="' + A + '" stroke-width="9"/>' + T(312, 26, 'Scheibe', FIN + GR) +
      '<g transform="rotate(' + (-d).toFixed(2) + ' 62 100)">' + op(t, '<path d="M250 100H314" stroke="' + R + '" stroke-width="2.5" stroke-dasharray="3 4"/>') +
      '<rect x="118" y="93" width="132" height="14" rx="3" fill="#6b7683"/><rect x="44" y="84" width="84" height="32" rx="9" fill="#39424f"/><rect x="126" y="96" width="22" height="8" fill="' + P + '" stroke="' + N + '"/>' +
      '<path d="M22 122Q52 128 84 134Q116 140 138 126Q152 116 152 104Q152 95 143 95Q136 96 136 103Q132 113 114 113Q88 118 60 116L24 108Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2" transform="translate(0 ' + (j < 0 ? 0 : 6) + ')"/></g>' +
      '<path d="M218 ' + (100 + 46 * f) + 'L' + (178) + ' ' + (100 + 10 * f) + '" stroke="' + R + '" stroke-width="6"/><path d="M160 ' + (100 - 6 * f) + 'l' + (20 - 1 * f) + ' ' + (-10 + 8 * f) + 'l' + (-1 - 11 * f) + ' ' + (20 - 4 * f) + 'Z" fill="' + R + '"/>' +
      op(t, '<circle cx="318" cy="' + yi.toFixed(1) + '" r="6" fill="#ffd60a" stroke="' + N + '" stroke-width="1.5"/>');
  }
  /* Pression dans le temps. l : liste de [type, avancement, couleur] ; types : ok, coup, bois. */
  function forme(k, x) { return k === 'coup' ? (x < .5 ? .5 * x / .5 : .5 + .62 * doux((x - .5) * 6)) : k === 'bois' ? .62 * doux(x * 1.7) : 1.12 * Math.min(1, x / .86); }
  function graphe(l) {
    var X = function (x) { return 40 + 270 * x; }, Y = function (v) { return 188 - 140 * v; };
    return '<path d="M40 22V188H322" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M40 14l-6 11h12zM330 188l-11 -6v12z" fill="' + C + '"/>' + T(52, 24, 'Druck', GR) + T(322, 210, 'Zeit', FIN + GR) +
      '<path d="M40 ' + Y(1) + 'H318" stroke="' + R + '" stroke-width="2" stroke-dasharray="7 5"/>' + T(48, Y(1) + 19, 'Schuss: 500 g', GR, R) +
      '<path d="M40 ' + Y(.5) + 'H318" stroke="' + C + '" stroke-width="1.5" stroke-dasharray="3 5"/>' + T(318, Y(.5) + 18, 'Druckpunkt', FIN) +
      l.map(function (c) {
        var i, n = 60, m = lim(c[1]), d = '', x, dep = null;
        for (i = 0; i <= n; i++) { x = m * i / n; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(forme(c[0], x)).toFixed(1); if (dep === null && forme(c[0], x) >= 1) dep = x; }
        return '<path d="' + d + '" fill="none" stroke="' + c[2] + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' + (dep !== null ? '<circle cx="' + X(dep) + '" cy="' + Y(1) + '" r="8" fill="#ffd60a" stroke="' + N + '" stroke-width="2"/>' : '');
      }).join('');
  }
  /* Pression de chaque doigt : tableau de 5 valeurs (0 à 1) ; rouge : numéro du doigt à signaler. */
  function doigts(v, rouge) {
    return ['Daumen', 'Zeigef.', 'Mittelf.', 'Ringf.', 'Kleiner'].map(function (n, i) {
      var x = 22 + i * 62, h = 130 * lim(v[i]), c = i === rouge ? R : i === 1 ? A : B;
      return '<rect x="' + x + '" y="30" width="42" height="140" rx="8" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="' + (x + 5) + '" y="' + (165 - h).toFixed(1) + '" width="32" height="' + h.toFixed(1) + '" rx="4" fill="' + c + '"/>' + T(x + 21, 190, n, MID + (i === 1 || i === rouge ? GR : '') + 'style="font-size:14px"', i === rouge ? R : C);
    }).join('');
  }
  function piece(u) { /* pistolet à droite, pièce posée sur le canon */
    return '<g transform="translate(40 0)">' + pistolet() + '<path d="M150 101h34" stroke="#c9961a" stroke-width="6" stroke-linecap="round"/><path d="M150 99.500h34" stroke="#ffe08a" stroke-width="1.5"/></g>' + op((u - .25) * 4, T(207, 60, 'eine Münze', MID + GR) + '<path d="M207 68V88" stroke="' + C + '" stroke-width="2.5"/><path d="M207 95l-6 -9h12z" fill="' + C + '"/>');
  }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .35) * 4, T(170, 40, 'Waffe leer', MID + GR)) + ok(200, 170, (u - .6) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(306, 40, 'Scheiben', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* poser le doigt */
      if (u < 1) return contact(300 - 36 * doux(u * 1.6), 'Mitte der Fingerkuppe', V) + ok(40, 32, (u - .65) * 5);
      if (u < 2) { var k = u - 1, a = k < .5; return contact(a ? 264 + 38 * doux(k * 5) : 302 - 87 * doux((k - .5) * 4), a ? 'nicht weit genug' : 'zu weit', R) + non(40, 32, a ? (k - .15) * 8 : (k - .7) * 8); }
      var q = doux((u - 2.2) * 1.8); return contact(215 + 49 * q, q < .95 ? 'Abzug einstellen' : 'Mitte der Fingerkuppe', q < .95 ? B : V) + op((u - 2) * 5, '<path d="M' + (228 + 49 * q) + ' 164h22" stroke="' + B + '" stroke-width="4"/><path d="M' + (262 + 49 * q) + ' 164l-13 -8v16z" fill="' + B + '"/>') + ok(40, 32, (u - 2.75) * 5);
    },
    function (u) { /* dans l'axe */
      if (u < 1) return dessus(0, 0, 1, (u - .65) * 6) + T(170, 206, 'gerade nach hinten', MID + GR + 'style="font-size:17px"') + ok(40, 40, (u - .7) * 5);
      if (u < 2) return dessus(0, 0, 1, 0) + op((u - 1.2) * 5, '<path d="M92 172V128" stroke="' + V + '" stroke-width="3"/><path d="M92 118l-7 12h14z" fill="' + V + '"/>' + T(92, 190, 'hier ist Luft', MID + GR, V)) + ok(40, 40, (u - 1.6) * 5);
      var k = u - 2, d = 9 * doux((k - .3) * 3); return dessus(d, 1, 1, (k - .6) * 6) + op((k - .1) * 5, T(170, 206, 'seitlicher Druck: der Lauf dreht weg', MID + GR + 'style="font-size:17px"', R)) + non(40, 40, (k - .7) * 5);
    },
    function (u) { /* point dur */
      var v;
      if (u < 1) { v = doux(u * 1.2); return doigt(.05, 0, 'Kontakt, ohne Druck'); }
      if (u < 2) { v = u - 1; if (v < .3) return vue({ y: -50 * (1 - doux(v * 3.6)), gy: -8 * (1 - doux(v * 3.6)), plus: et(170, 206, 130, 'Haltezone', V, (v - .12) * 8) }); v = doux((v - .3) * 1.6); return doigt(.05 + .38 * v, v, v < .97 ? 'Vorweg: der Abzug gibt nach' : 'Druckpunkt'); }
      return graphe([['ok', .4 + .32 * lim((u - 2) * 1.1), V]]) + op((u - 2.15) * 5, et(212, 172, 212, 'Marke, kein Halt', V, 1));
    },
    function (u) { /* montée */
      var v;
      if (u < 1) return graphe([['ok', u * 1.12, V]]) + ok(64, 100, (u - .85) * 7);
      if (u < 2) { v = lim((u - 1) * 1.1); return doigt(.43 + .4 * v, 1 + .08 * v, 'Kuppe gibt nach, Abzug hält'); }
      v = u - 2; var rec = v > .6 ? Math.exp(-(v - .6) * 14) : 0, m = bouge(u, 4);
      return vue({ cx: 105, w: 200, x: m[0], y: m[1] - 26 * rec, plus: et(105, 25, 110, 'Korn scharf', V, 1) }) + cible(273, 108, 1.2, [[3, -2, (v - .62) * 12]]) + op((v - .62) * 8, T(273, 200, 'Überraschung!', MID + GR + 'style="font-size:18px"'));
    },
    function (u) { /* l'index seul */
      var k, o = Math.sin(u * 9) * .008;
      if (u < 1) return doigts([.4 + o, .1 + .75 * doux(u * 1.1), .55 - o, .5 + o, .35 - o]) + op((u - .6) * 5, T(170, 216, 'Zeigefinger drückt, die anderen halten', MID + GR, V));
      if (u < 2) { k = doux((u - 1.15) * 3); return doigts([.4 + .15 * k, .1 + .8 * k, .55 + .35 * k, .5 + .22 * k, .35 + .15 * k], 2) + op((u - 1.4) * 5, T(170, 216, 'die ganze Hand drückt zu', MID + GR, R)) + non(316, 16, (u - 1.6) * 5); }
      k = lim((u - 2) * 1.05); return doigts([.4, .1 + .75 * k, .55, .5, .35]) + op((u - 2.1) * 5, T(170, 216, 'langsam', MID + GR, V)) + ok(316, 16, (u - 2.75) * 6);
    },
    function (u) { /* deux pièges */
      var v, m, c;
      if (u < 1) return graphe([['coup', u * 1.15, A]]) + op((u - .5) * 6, et(262, 90, 128, 'jetzt!', R, 1)) + non(64, 100, (u - .75) * 6);
      if (u < 2) { v = u - 1; c = doux((v - .35) * 9); m = bouge(1 + Math.min(v, .4), 5); return vue({ cx: 105, w: 200, x: m[0], y: m[1], gx: -8 * c, gy: 8 * c, plus: et(105, 25, 134, 'Abreißen', R, (v - .35) * 8) }) + cible(273, 108, 1.2, [[-23, 23, (v - .42) * 10]]) + op((v - .5) * 6, T(273, 200, 'links unten', MID + GR)); }
      if (u < 3) return graphe([['bois', (u - 2) * 1.1, B]]) + op((u - 2.55) * 6, et(240, 74, 122, 'steifer Finger', B, 1)) + non(64, 100, (u - 2.75) * 6);
      v = u - 3; return graphe([['coup', 1, 'rgba(224,96,31,.28)'], ['bois', 1, 'rgba(31,95,184,.28)'], ['ok', v * 1.25, V]]) + ok(64, 100, (v - .8) * 6);
    },
    function (u) { /* tenue */
      var v, m;
      if (u < 1) { v = doux(u * 2.2); return doigt(.8 + .14 * v, 1.08 + .32 * doux((u - .2) * 7), u < .3 ? 'der Schuss bricht!' : 'bis zum Anschlag'); }
      m = bouge(u, 3);
      if (u < 2) { var s = 2 * lim((u - 1.1) * 1.2); return vue({ cx: 105, w: 200, x: m[0], y: m[1], plus: et(105, 25, 110, 'Korn scharf', V, 1) }) + chrono(273, 100, s) + T(273, 162, '1 bis 2 s', MID + GR + 'style="font-size:20px"'); }
      return vue({ cx: 105, w: 200, x: 8, plus: et(105, 25, 150, 'etwas rechts', B, (u - 2.15) * 5) }) + cible(273, 108, 1.2, [[10, 0, (u - 2.6) * 6]]) + ok(312, 30, (u - 2.75) * 5);
    },
    function (u) { /* trop long */
      var k = lim(u * .75), b = doux((u - 1.5) * 2.6), m = bouge(u * 1.6, 3 + 11 * k);
      return vue({ cx: 105, w: 200, x: m[0] * (1 - b), y: m[1] * (1 - b) + 150 * b, f: 3.2 * k * (1 - b), plus: et(105, 150, 134, 'Waffe absetzen', N, (u - 1.8) * 6) }) +
        op((u - .35) * 5, non(226, 62, 1) + T(247, 58, 'der Blick', GR) + T(247, 76, 'trübt sich', GR)) + op((u - .7) * 5, non(226, 122, 1) + T(247, 118, 'die Waffe', GR) + T(247, 136, 'wackelt', GR)) + ok(273, 192, (u - 1.85) * 7);
    },
    function (u) { /* à sec */
      if (u < 1) return piece(u) + op((u - .6) * 5, T(206, 206, 'sie fällt nicht', MID + GR, V)) + ok(250, 160, (u - .65) * 5);
      return '<g transform="translate(4 52) scale(.5)">' + doigt(.7, 1.05, '') .replace(/<text[\s\S]*?<\/text>/g, '') + '</g>' + ['Kuppe mittig', 'gerader Druck', 'stetig steigern', 'Nachhalten'].map(function (x, i) { var a = (u - 1.08 - i * .2) * 6, y = 38 + i * 50; return ok(192, y, a) + op(a, T(212, y + 5, x, 'style="font-size:12px" ' + GR)); }).join('');
    }
  ];
  var tuto = {
    titre: 'Die Schussabgabe mit der Pistole auf 10 Meter, mit Stimme',
    note: 'Schematische Zeichnungen: Die Bewegungen sind übertrieben, damit man sie sieht.',
    dessins: D,
    scenes: [
      ['Sicherheit zuerst', ['Übe die Schussabgabe trocken: Entlade die Waffe und prüfe, dass das Patronenlager leer ist.', 'Der Lauf zeigt immer in Richtung der Scheiben.']],
      ['Leg den Finger auf', ['Leg den Zeigefinger mit der Fingerkuppe auf den Abzug, und zwar mit ihrer Mitte.', 'Nur mit der Spitze liegt der Finger nicht weit genug auf. Mit der Gelenkfalte liegt er zu weit.', 'Das klappt nicht? Stell die Position des Abzugs ein: Der Abzug passt sich deinem Finger an.']],
      ['Drücke in Laufrichtung', ['Drücke gerade nach hinten, in der Achse des Laufs.', 'Der Rest des Fingers berührt weder den Griff noch den Rahmen.', 'Seitlicher Druck schiebt die Waffe weg: Der Lauf weicht ab, und der Schuss auch.']],
      ['Geh an den Druckpunkt', ['Während der Arm nach oben geht, berührt der Finger den Abzug, ohne zu drücken.', 'Beginne zu drücken, wenn du in der Haltezone ankommst. Der Abzug gibt nach, bis du den Druckpunkt spürst: Das ist der Vorweg.', 'Der Druckpunkt ist eine Marke, kein Halt: Der Druck steigt weiter.']],
      ['Steigere den Druck ohne Ruck', ['Mit der Luftpistole braucht es mindestens 500 Gramm, damit der Schuss bricht. Steigere den Druck gleichmäßig bis dahin.', 'Die Fingerkuppe gibt langsam nach, und der Abzug bewegt sich kaum.', 'Du bestimmst nicht den genauen Moment: Der Schuss soll dich fast überraschen.']],
      ['Nur der Zeigefinger arbeitet', ['Nur der Zeigefinger drückt. Die anderen Finger halten den Griff mit gleichem Druck.', 'Folgt der Mittelfinger dem Zeigefinger, drückt die ganze Hand zu, und die Waffe bewegt sich.', 'Drücke langsam: So lassen sich die Finger leichter trennen.']],
      ['Vermeide die zwei Fallen', ['Das Bild ist schön, du denkst „jetzt!“, und der Finger wird schneller: Das ist das Abreißen.', 'Bei Rechtshändern geht der Treffer dann oft nach links unten.', 'Das Bild gefällt dir nicht, und der Finger blockiert: Das ist der steife Finger.', 'Das Mittel ist dasselbe: Akzeptiere die Bewegung und halte den Druck stetig.']],
      ['Halte nach', ['Der Schuss bricht, aber die Schussabgabe ist nicht vorbei: Drücke weiter bis zum Anschlag.', 'Ziele ein bis zwei Sekunden weiter, als würde noch ein zweiter Schuss den Lauf verlassen.', 'Sag deinen Schuss an, dann schau auf den Treffer.']],
      ['Setz ab, wenn es zu lange dauert', ['Es gibt keine feste Dauer. Achte auf zwei Zeichen: Der Blick trübt sich, oder die Waffe bewegt sich immer mehr.', 'Dann erzwinge nichts. Setz die Waffe ab und beginne neu: Das ist eine gute Entscheidung.']],
      ['Trainiere trocken', ['Leg bei leerer Waffe eine Münze auf den Lauf. Fällt sie beim Auslösen nicht herunter, ist deine Schussabgabe sauber.', 'Merke dir: Fingerkuppe mittig, gerader Druck, stetig steigern und nachhalten.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
