/* Page « Le lâcher » (technique-lacher.html), partie « Le lâcher en détail » : « Le doigt, la main et le cerveau », animation parlée (version de, traduite de js/lacher-acteurs-tuto.js).
   Conteneur : <div id="lacher-acteurs-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Une scène = une étape ; une phrase = un moment du dessin. Complète js/lacher-tuto.js (le geste) : ici, qui fait quoi pendant le lâcher. */
(function () {
  'use strict';
  var box = document.getElementById('lacher-acteurs-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', PEAU = '#efc7a6', J = '#ffd60a';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  /* texte coloré : la couleur est mêlée à celle du texte de la page, pour rester lisible en mode sombre */
  function T(x, y, s, o, c) {
    /* un mot trop long pour sa place est réduit */
    var fs = +(/font-size:(\d+)/.exec(o || '') || [0, 15])[1], pl = /middle/.test(o || '') ? 2 * Math.min(x - 4, 336 - x) : /end/.test(o || '') ? x - 4 : 336 - x, lg = String(s).length * fs * (/700/.test(o || '') ? .63 : .62);
    if (lg > pl) o = (o || '').replace(/style="[^"]*"/, '') + ' style="font-size:' + (fs * pl / lg).toFixed(1) + 'px"';
    var m = c === R || c === V || c === B, t = '<text x="' + x + '" y="' + y + '" font-size="15" ' + (m ? '' : 'fill="' + (c || C) + '" ') + (o || '') + '>' + s + '</text>';
    return m ? '<g fill="' + c + '" style="fill:color-mix(in srgb,' + c + ' 60%,currentColor)">' + t + '</g>' : t;
  }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + V + '"/><path d="M' + (x - 6) + ' ' + y + 'l4.500 5.500l8 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + R + '"/><path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function a(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function fleche(x1, y1, x2, y2, c, w) {
    var d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1); w = w || 4;
    return '<g transform="translate(' + x1 + ' ' + y1 + ') rotate(' + d.toFixed(1) + ')"><path d="M0 0H' + (l - 10) + '" stroke="' + c + '" stroke-width="' + w + '"/><path d="M' + l + ' 0l-13 -8v16z" fill="' + c + '"/></g>';
  }
  function bouge(u, k) { return [k * (Math.sin(u * 7.3) * .6 + Math.sin(u * 12.1 + 1) * .4), k * (Math.sin(u * 8.7 + 2) * .6 + Math.sin(u * 13.7) * .3)]; }

  function pistolet() {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M109 122q-9 9 1 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }
  /* Le cerveau, centré sur 0,0 (environ 84 x 64). dx, dy : direction du regard (-1 à 1) ; al : alarme (0 à 1) ; u : temps, pour le gyrophare. */
  function cerveau(dx, dy, al, u) {
    var f = al > 0 ? .35 + .65 * Math.abs(Math.sin((u || 0) * 14)) : 0;
    function oeil(x) { return '<circle cx="' + x + '" cy="4" r="9" fill="#fff" stroke="' + N + '" stroke-width="2"/><circle cx="' + (x + 4 * dx) + '" cy="' + (4 + 4 * dy) + '" r="4.200" fill="' + N + '"/>'; }
    return op(al, '<path d="M-30 -50L-54 -62V-38ZM30 -50L54 -62V-38Z" fill="#ff9a3c" opacity="' + f.toFixed(2) + '"/><path d="M-13 -34V-47Q-13 -60 0 -60Q13 -60 13 -47V-34Z" fill="' + R + '" stroke="' + N + '" stroke-width="2"/><rect x="-18" y="-37" width="36" height="8" rx="2" fill="#39424f"/>') +
      '<path d="M-8 26Q-22 34 -30 22Q-44 20 -41 6Q-48 -8 -35 -15Q-32 -29 -17 -26Q-8 -36 2 -29Q14 -36 22 -25Q36 -24 37 -11Q47 -2 40 9Q41 23 27 23Q18 33 8 26L6 38H-4Z" fill="#f2b5bd" stroke="' + N + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M0 -28Q-5 -18 2 -11M-34 -12Q-24 -14 -21 -7M35 -10Q26 -13 22 -7M-39 8Q-30 6 -27 13M39 9Q30 7 26 14M-8 25Q-3 20 4 21" fill="none" stroke="' + N + '" stroke-width="1.8" stroke-linecap="round"/>' + oeil(-12) + oeil(12) +
      op(al, '<path d="M-22 -10L-5 -5M22 -10L5 -5" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>');
  }
  /* Main droite et avant-bras, côté paume (environ 110 x 220). f : flexion ; m : effort du muscle. Ordre : auriculaire, annulaire, majeur, index. */
  function main(f, m) {
    var X = [0, 23, 46, 69], L = [46, 60, 66, 58], s = '<path d="M12 128L18 224H76L84 128Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/>';
    X.forEach(function (x, i) { var h = L[i] * (1 - .5 * lim(f[i])), y = 78 - h; s += '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="21" height="' + (h + 24).toFixed(1) + '" rx="10.500" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/>' + (f[i] > .12 ? '<path d="M' + (x + 5) + ' ' + (y + 17).toFixed(1) + 'h11" stroke="' + N + '" stroke-width="1.500"/>' : ''); });
    s += '<path d="M88 118Q100 104 108 88Q118 78 122 90Q122 108 104 132Q96 146 82 148Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M0 86Q0 78 10 78H82Q91 78 91 88V120Q91 148 72 150H22Q0 148 0 120Z" fill="' + PEAU + '"/><path d="M0 88V120Q0 142 14 148M91 88V104" fill="none" stroke="' + N + '" stroke-width="2"/>';
    X.forEach(function (x, i) {
      var v = lim(m[i]), c = v < .15 ? '#a07a63' : i === 3 ? A : R, xm = 25 + i * 14.5, yt = 78 - L[i] * (1 - .5 * lim(f[i])) + 24;
      s += '<path d="M' + (x + 10.5) + ' ' + yt.toFixed(1) + 'V100Q' + (x + 10.5) + ' 135 ' + xm + ' 178" fill="none" stroke="' + c + '" stroke-width="' + (1.5 + 2 * v) + '" stroke-dasharray="' + (v < .15 ? '3 4' : 'none') + '"/><ellipse cx="' + xm + '" cy="' + 196 + '" rx="' + (4.5 + 2.2 * v).toFixed(1) + '" ry="' + (19 - 3 * v).toFixed(1) + '" fill="' + c + '" fill-opacity="' + (.3 + .7 * v).toFixed(2) + '"/>';
    });
    return s;
  }
  /* L'index sur la queue de détente, vu de côté, centré sur 0,0 (environ 80 x 70). c : course (0 à 1). */
  function index(c) {
    return '<path d="M-36 -34H36V-26H28V6Q28 28 6 28H-14Q-34 28 -34 6V-26H-36Z" fill="' + P + '" stroke="#6b7683" stroke-width="5"/><g transform="translate(-6 -28) rotate(' + (13 * c).toFixed(1) + ')"><ellipse cx="18" cy="30" rx="' + (14 - 2 * c) + '" ry="15" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/><path d="M27 20q7 10 0 20" fill="none" stroke="#fff" stroke-width="3"/><path d="M-4 0H4Q8 20 4 32Q3 41 8 48L3 51Q-6 41 -4 32Q-1 20 -4 0Z" fill="' + N + '"/></g>';
  }
  /* La main sur la crosse, centrée sur 0,0 (environ 80 x 80). */
  function poignee() {
    return '<path d="M-34 -36H38V-22H12L2 34H-28L-20 -22H-34Z" fill="#6b7683" stroke="' + N + '" stroke-width="2"/>' + [-16, -2, 12].map(function (y, i) { return '<rect x="' + (-24 - i * 2) + '" y="' + y + '" width="38" height="14" rx="7" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2"/>'; }).join('');
  }
  /* petite vue de visée : x, y décalent l'arme */
  function visee(x, y) {
    return '<defs><clipPath id="lac-v"><rect x="-42" y="-42" width="84" height="84" rx="10"/></clipPath></defs><g clip-path="url(#lac-v)"><rect x="-42" y="-42" width="84" height="84" fill="' + P + '"/><circle cx="0" cy="-16" r="13" fill="' + N + '"/><path d="M' + (x - 36) + ' ' + (y + 6) + 'h22v16h28v-16h22v80h-72Z" fill="#39424f"/><rect x="' + (x - 7) + '" y="' + (y + 6) + '" width="14" height="70" fill="#0b0f14"/></g><rect x="-42" y="-42" width="84" height="84" rx="10" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  /* petite courbe de pression, 84 x 84. k : ok, coup, bois ; v : avancement */
  function courbe(k, v) {
    var i, n = 40, d = '', x, y, c = k === 'ok' ? V : R;
    for (i = 0; i <= n; i++) { x = lim(v) * i / n; y = k === 'coup' ? (x < .5 ? .8 * x : .4 + .6 * doux((x - .5) * 7)) : k === 'bois' ? .55 * doux(x * 1.8) : Math.min(1, x * 1.15); d += (i ? 'L' : 'M') + (-34 + 70 * x).toFixed(1) + ' ' + (32 - 60 * y).toFixed(1); }
    return '<rect x="-42" y="-42" width="84" height="84" rx="10" fill="' + P + '" stroke="' + C + '" stroke-width="2"/><path d="M-34 -36V32H38" fill="none" stroke="' + N + '" stroke-width="2"/><path d="M-34 -24H38" stroke="' + N + '" stroke-width="1.5" stroke-dasharray="4 4"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* L'arme vue de dessus, canon vers la droite. d : déviation en degrés ; f : appui (0 dans l'axe, 1 de travers) ; t : coup parti. */
  function dessus(d, f, t, p) {
    var yi = 100 - 244 * Math.tan(d * Math.PI / 180), q = 12 * p;
    return '<path d="M20 100H322" stroke="' + B + '" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M318 34V166" stroke="' + C + '" stroke-width="5"/><path d="M318 82V118" stroke="' + A + '" stroke-width="9"/>' + T(312, 26, 'Scheibe', 'text-anchor="end" ' + GR) +
      '<g transform="rotate(' + (-d).toFixed(2) + ' 62 100)">' + op(t, '<path d="M250 100H314" stroke="' + R + '" stroke-width="2.5" stroke-dasharray="3 4"/>') + '<rect x="118" y="93" width="132" height="14" rx="3" fill="#6b7683"/><rect x="44" y="84" width="84" height="32" rx="9" fill="#39424f"/><rect x="126" y="96" width="22" height="8" fill="' + P + '" stroke="' + N + '"/>' +
      '<path d="M22 122Q52 128 84 134Q116 140 138 126Q152 116 152 104Q152 95 143 95Q136 96 136 103Q132 113 114 113Q88 118 60 116L24 108Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2" transform="translate(0 6)"/></g>' +
      op(p * 4, f ? fleche(222 - q, 152 - q, 172 - q, 116 - q / 2, R, 6) : fleche(226 - q, 100, 166 - q, 100, V, 6)) + op(t, '<circle cx="318" cy="' + yi.toFixed(1) + '" r="6" fill="' + J + '" stroke="' + N + '" stroke-width="1.5"/>');
  }
  /* Les trois acteurs, côte à côte ; v : apparition de chacun */
  function trio(v, regard, u, c) {
    return op(v[0], a(62, 92, 1, index(c)) + T(62, 156, 'der Finger', MID + GR)) + op(v[1], a(170, 92, 1, poignee()) + T(170, 156, 'die Hand', MID + GR)) + op(v[2], a(280, 90, .95, cerveau(regard, 0, 0, u)) + T(280, 156, 'das Gehirn', MID + GR));
  }
  /* L'arme arrive dans la cible ; x, y : point visé (mm agrandis) ; p : pression ; dep : coup parti ; z : zone de visée */
  function sequence(x, y, p, dep, z, nom) {
    var cx = 104, cy = 88, s = '<circle cx="104" cy="88" r="80" fill="' + P + '" stroke="' + N + '"/>', h = 150;
    [68, 57, 46].forEach(function (r) { s += '<circle cx="104" cy="88" r="' + r + '" fill="none" stroke="' + N + '" stroke-width=".7"/>'; });
    s += '<circle cx="104" cy="88" r="32" fill="' + N + '"/>'; [22, 13, 5].forEach(function (r) { s += '<circle cx="104" cy="88" r="' + r + '" fill="none" stroke="#fff" stroke-width=".8"/>'; });
    s += op(z, '<circle cx="104" cy="138" r="17" fill="' + V + '" fill-opacity=".18" stroke="' + V + '" stroke-width="2.500"/>');
    s += '<path d="M' + (cx + x - 9) + ' ' + (cy + y) + 'h18M' + (cx + x) + ' ' + (cy + y - 9) + 'v18" stroke="' + R + '" stroke-width="3.500" stroke-linecap="round"/>';
    if (dep) s += op(dep[2], '<circle cx="' + (cx + dep[0]) + '" cy="' + (cy + dep[1]) + '" r="6" fill="' + J + '" stroke="' + N + '" stroke-width="1.500"/>');
    s += '<rect x="214" y="18" width="26" height="' + h + '" rx="10" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="218" y="' + (164 - 142 * lim(p)).toFixed(1) + '" width="18" height="' + (142 * lim(p)).toFixed(1) + '" rx="6" fill="' + A + '"/>';
    [[.43, 'Druckpunkt'], [.8, 'Schuss'], [1, 'Anschlag']].forEach(function (m) { var Y = 164 - 142 * m[0], on = p >= m[0] - .01; s += '<path d="M208 ' + Y + 'H246" stroke="' + C + '" stroke-width="' + (on ? 4 : 2) + '"/>' + T(251, Y + 5, m[1], on ? GR : ''); });
    return s + T(227, 188, 'Druck', MID) + T(170, 217, nom, MID + GR + 'style="font-size:17px"');
  }
  function phases(n) {
    return ['Platzierung', 'Vorbereitung', 'Ausführung'].map(function (x, i) { var y = 44 + i * 50; return op((n - i) * 4, '<circle cx="28" cy="' + y + '" r="14" fill="' + A + '"/>' + T(28, y + 5, i + 1, MID + GR, '#fff') + T(50, y + 5, x, GR)); }).join('');
  }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .35) * 4, T(170, 40, 'Waffe leer', MID + GR)) + ok(200, 170, (u - .6) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, fleche(234, 106, 240 + 62 * doux((u - 1) * 1.6), 106, V, 3)) + T(306, 40, 'Scheiben', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* trois acteurs */
      if (u < 1) { var m = bouge(u, 2.5); return a(88, 96, 1.15, visee(m[0], m[1])) + a(250, 96, 1.25, index(doux(u * 1.1))) + T(88, 174, 'die Waffe: ruhig', MID + GR + 'style="font-size:14px"') + T(250, 174, 'der Finger: bewegt', MID + GR + 'style="font-size:14px"'); }
      var k = (u - 1) * 1.05; return trio([(k - .32) * 6, (k - .52) * 6, (k - .72) * 6], -1, u, .4) + op((k - .85) * 8, T(170, 205, 'Schussabgabe = alle drei zusammen', MID + GR));
    },
    function (u) { /* le doigt */
      if (u < 1) return dessus(0, 0, (u - .75) * 6, lim(u * 1.2)) + op((u - .2) * 4, T(170, 206, 'langsam, in Laufrichtung', MID + GR + 'style="font-size:17px"', V)) + ok(40, 40, (u - .8) * 6);
      var k = u - 1; return dessus(9 * doux((k - .3) * 3), 1, (k - .6) * 6, lim(k * 2)) + op((k - .3) * 5, T(170, 206, 'schräg: Der Schuss weicht ab', MID + GR + 'style="font-size:17px"', R)) + non(40, 40, (k - .7) * 5);
    },
    function (u) { /* la main */
      var k, p;
      if (u < 1) return a(26, 2, 1, main([0, 0, .55 * doux(u * 2), .55 * doux(u * 2 - .6)].map(function (x, i) { return i === 3 ? x : 0; }), [0, 0, 0, doux(u * 2 - .4)])) + op((u - .25) * 5, fleche(182, 196, 114, 196, C, 3) + T(188, 192, 'die Muskeln', GR) + T(188, 211, 'des Zeigefingers', GR)) + op((u - .55) * 5, fleche(182, 50, 132, 50, C, 3) + T(188, 55, 'Finger beugt sich', GR));
      if (u < 2) { k = doux((u - 1.15) * 2.5); return a(26, 2, 1, main([.1 * k, .22 * k, .42 * k, .55], [.4 * k, .7 * k, k, 1])) + op((u - 1.35) * 5, T(178, 62, 'die anderen', GR, R) + T(178, 81, 'folgen:', GR, R) + T(178, 112, 'der Griff wird', GR) + T(178, 131, 'anders gedrückt', GR)) + non(192, 172, (u - 1.6) * 5); }
      if (u < 3) { p = Math.abs(Math.sin((u - 2) * Math.PI * 3.5)); return a(26, 2, 1, main([0, .15 * p, .45 * p, .7 * p], [0, .4 * p, .9 * p, 1])) + T(178, 70, 'Finger schnell', GR, R) + op((u - 2.3) * 5, T(178, 96, 'der Mittelfinger', GR) + T(178, 115, 'will folgen', GR)) + non(192, 160, (u - 2.55) * 5); }
      p = doux((u - 3) * 1.15); return a(26, 2, 1, main([0, 0, 0, .7 * p], [0, 0, 0, 1])) + T(178, 70, 'Finger langsam', GR, V) + op((u - 3.3) * 5, T(178, 96, 'der Mittelfinger', GR) + T(178, 115, 'bleibt ruhig', GR)) + ok(192, 160, (u - 3.65) * 5);
    },
    function (u) { /* une chose à la fois */
      var k = u < 1 ? 0 : u < 2 ? doux((u - 1.1) * 3) : 1 - doux((u - 2.05) * 3), m = bouge(u, 2 + 9 * k);
      function rayon(x, o) { return op(o, '<path d="M170 62L' + (x - 50) + ' 118H' + (x + 50) + 'Z" fill="' + J + '" fill-opacity=".55"/>'); }
      return rayon(72, 1 - k) + rayon(268, k) + a(170, 42, .95, cerveau(-.9 + 1.8 * k, .8, 0, u)) + op(.35 + .65 * (1 - k), a(72, 156, .9, visee(m[0], m[1]))) + op(.35 + .65 * k, a(268, 152, .95, index(.3 + .3 * lim(u / 3)))) + T(72, 216, 'das Zielen', MID + GR) + T(268, 216, 'der Finger', MID + GR) + (u >= 1 && u < 2 ? non(72, 100, (u - 1.6) * 5) : '') + (u >= 2 ? ok(170, 156, (u - 2.6) * 5) : '');
    },
    function (u) { /* le cerveau s'alarme */
      var i = Math.min(2, Math.floor(u)), v = u - i, al = i < 2 ? doux((v - .25) * 5) : 0, m = i ? bouge(u, i === 1 ? 10 : 6) : [0, 0], k = ['coup', 'bois', 'ok'][i];
      return a(56, 88, 1, visee(m[0], m[1])) + a(170, 96, .95, cerveau(i < 2 ? (v < .5 ? -1 : 1) : -1, 0, al, u)) + a(284, 88, 1, courbe(k, i < 2 ? .5 * lim(v * 2.2) + .5 * lim((v - .5) * 2.4) : v * 1.15)) +
        T(56, 152, i === 0 ? 'schönes Bild' : 'Waffe bewegt', MID + GR + 'style="font-size:14px"') + T(284, 152, 'der Druck', MID + GR + 'style="font-size:14px"') +
        (i < 2 ? op((v - .55) * 6, fleche(146, 150, 196, 150, R, 4)) : '') +
        op((v - .5) * 5, T(170, 196, ['schneller: Abreißen', 'blockiert: steifer Finger', 'keine Reaktion: Der Druck steigt'][i], MID + GR + 'style="font-size:17px"', i < 2 ? R : V)) + (i < 2 ? non(320, 26, (v - .7) * 6) : ok(320, 26, (v - .7) * 6));
    },
    function (u) { /* automatiser */
      if (u < 1) return phases(.1 + u * 3.6) + a(240, 92, 1.25, cerveau(-1, 0, 0, u)) + op((u - .5) * 5, T(240, 166, 'es denkt an alles', MID + GR)) + T(170, 212, 'am Anfang', MID + GR + 'style="font-size:17px"', B);
      if (u < 2) { var k = u - 1, n = Math.floor(k * 9) % 3; return ['Platzierung', 'Vorbereitung', 'Ausführung'].map(function (x, i) { var t = -Math.PI / 2 + i * 2 * Math.PI / 3, X = 112 + 66 * Math.cos(t), Y = 106 + 62 * Math.sin(t); return '<circle cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="19" fill="' + (i === n ? A : 'none') + '" stroke="' + A + '" stroke-width="3"/>' + T(X.toFixed(1), (Y + 6).toFixed(1), i + 1, MID + GR + 'style="font-size:18px"', i === n ? '#fff' : C); }).join('') + '<g transform="rotate(' + (k * 1080).toFixed(0) + ' 112 106)"><path d="M112 78A28 28 0 1 1 84 106" fill="none" stroke="' + C + '" stroke-width="4"/><path d="M112 78l-12 -8v16z" fill="' + C + '"/></g>' + T(262, 90, 'trocken', MID + GR + 'style="font-size:20px"') + T(262, 116, 'üben', MID + GR + 'style="font-size:20px"') + T(170, 212, 'die Bewegung wird automatisch', MID + GR + 'style="font-size:17px"', B); }
      var m = bouge(u, 3), q = lim((u - 2) * 1.05); return '<path d="M170 88L122 46V130Z" fill="' + J + '" fill-opacity=".55"/>' + a(76, 88, 1.05, visee(m[0], m[1])) + a(196, 88, 1, cerveau(-1, 0, 0, u)) + a(292, 88, .85, index(q)) + T(76, 154, 'es überwacht', MID + GR + 'style="font-size:14px"') + T(76, 172, 'das Zielen', MID + GR + 'style="font-size:14px"') + T(286, 154, 'der Finger', MID + GR + 'style="font-size:14px"') + T(286, 172, 'arbeitet allein', MID + GR + 'style="font-size:14px"') + ok(196, 176, (u - 2.65) * 5);
    },
    function (u) { /* sur la cible */
      var v, m;
      if (u < 1) return sequence(0, -80 + 130 * doux(u * 1.05), .04, null, (u - .5) * 4, '1. Platzierung: Finger liegt auf');
      m = bouge(u, 9);
      if (u < 2) { v = u - 1; return sequence(m[0] * lim(v * 4), 50 + m[1] * lim(v * 4), .04 + .43 * doux(v * 1.05), null, 1, '2. Vorbereitung: Druckpunkt'); }
      if (u < 3) { v = u - 2; return sequence(m[0], 50 + m[1], .47 + .3 * v, null, 1, '3. Ausführung: in der Bewegung'); }
      v = u - 3; var t = 3.15, d = bouge(t, 9), rec = v > .15 ? 16 * Math.exp(-(v - .15) * 14) : 0;
      m = bouge(v < .15 ? u : t + (v - .15) * .6, 9);
      return sequence(m[0], 50 + m[1] - rec, v < .15 ? .77 + .2 * v : .8 + .2 * doux((v - .15) * 7), [d[0], d[1], (v - .15) * 12], 1, v < .35 ? 'der Schuss bricht' : v < .7 ? 'Nachhalten' : 'Schussansage');
    },
    function (u) { /* à retenir */
      return trio([1, 1, 1], -1, u, .5 * lim(u)) + op((u - .05) * 6, T(62, 178, 'drückt', MID + 'style="font-size:14px"') + T(62, 196, 'langsam', MID + 'style="font-size:14px"')) + op((u - .35) * 6, T(170, 178, 'hält ohne', MID + 'style="font-size:14px"') + T(170, 196, 'Änderung', MID + 'style="font-size:14px"')) + op((u - .65) * 6, T(280, 178, 'bleibt beim', MID + 'style="font-size:14px"') + T(280, 196, 'das Zielen', MID + 'style="font-size:14px"')) + ok(62, 30, (u - .2) * 6) + ok(170, 30, (u - .5) * 6) + ok(280, 30, (u - .8) * 6);
    }
  ];
  var tuto = {
    titre: 'Wer macht was bei der Schussabgabe, mit Stimme',
    note: 'Schematische Zeichnungen: Die Bewegungen sind übertrieben, damit man sie sieht.',
    dessins: D,
    scenes: [
      ['Sicherheit zuerst', ['Übe diese Bewegungen trocken: Entlade die Waffe und prüfe, dass das Patronenlager leer ist.', 'Der Lauf zeigt immer in Richtung der Scheiben.']],
      ['Drei Beteiligte', ['Die Schussabgabe ist ein Widerspruch: Der Finger muss sich genau dann bewegen, wenn du Stillstand suchst.', 'Drei Beteiligte müssen zusammenarbeiten: der Finger, die Hand und das Gehirn.']],
      ['Der Finger drückt', ['Der Finger drückt sehr langsam, in der Achse des Laufs.', 'Drückt er schräg, bewegt er den Lauf, und damit auch den Treffer.']],
      ['Die Hand hält', ['Muskeln im Unterarm beugen die Finger. Bei der Schussabgabe sollen nur die des Zeigefingers arbeiten.', 'Arbeiten andere Muskeln mit, ändert sich der Druck auf den Griff, und auch der Treffer.', 'Probiere es ohne Waffe. Beuge den Zeigefinger sehr schnell: Der Mittelfinger folgt gern mit.', 'Mach es noch einmal langsam: Der Mittelfinger bleibt leichter ruhig. Das lässt sich trainieren.']],
      ['Das Gehirn: eins nach dem anderen', ['Das Gehirn macht nur eine Sache auf einmal gut. Hier kümmert es sich um das Zielen.', 'Beobachtet es den Finger, achtet es weniger auf das Zielen.', 'Lenke seine Aufmerksamkeit zurück auf das Zielen, und lass den Finger weiterarbeiten.']],
      ['Wenn das Gehirn Alarm schlägt', ['Das Bild ist schön: Das Gehirn will es ausnutzen und beschleunigt den Finger. Das ist das Abreißen.', 'Die Waffe bewegt sich: Das Gehirn macht sich Sorgen und blockiert den Finger. Das ist der steife Finger.', 'Reagiere weder auf das Bild noch auf die Bewegung: Der Druck steigt weiter.']],
      ['Mach es automatisch', ['Am Anfang denkst du an jede Phase: Platzierung, Vorbereitung, dann Ausführung.', 'Übe im Trockentraining: Nach und nach wird die Bewegung automatisch.', 'Der Finger arbeitet dann von selbst, und das Gehirn bleibt beim Zielen und Halten.']],
      ['Die drei Phasen auf der Scheibe', ['Platzierung: Die Waffe senkt sich in die Scheibe, der Finger liegt ohne Druck auf.', 'Vorbereitung: In der Haltezone steigt der Druck bis zum Druckpunkt.', 'Ausführung: Der Druck steigt weiter, ohne auf vollkommenen Stillstand zu warten. Der Schuss löst sich in der Bewegung.', 'Der Schuss bricht, und du drückst weiter bis zum Anschlag. Ziele weiter, dann sag deinen Schuss an.']],
      ['Merke dir', ['Der Finger drückt langsam, die Hand hält, ohne etwas zu ändern, und das Gehirn bleibt beim Zielen.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
