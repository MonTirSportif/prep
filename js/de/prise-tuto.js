/* Page « Les fondamentaux » (technique-fondamentaux.html), partie « La prise en main » : la main sur la crosse, os, muscles et appuis, animation parlée (version de, traduite de js/prise-tuto.js).
   Conteneur : <div id="prise-anim"></div>. À charger après https://pistol.montirsportif.com/js/tuto-anime.js (lecteur commun).
   Trois vues d'une main droite : paume() de face, haut() en coupe vue de dessus (canon vers la droite), cote() vue du côté droit de l'arme.
   Couleurs des zones d'appui : celles de materiel-crosse.html (1 thénar vert, 2 hypothénar bleu, 3 doigts orange). */
(function () {
  'use strict';
  var box = document.getElementById('prise-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', PEAU = '#efc7a6', J = '#ffd60a';
  var Z1 = '#0d8a80', Z2 = '#2c6fb7', Z3 = '#d9571a', OS = '#fffdf4', MU = '#c4473d';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) {
    /* un mot trop long pour sa place est réduit */
    var fs = +(/font-size:(\d+)/.exec(o || '') || [0, 15])[1], pl = /middle/.test(o || '') ? 2 * Math.min(x - 4, 336 - x) : /end/.test(o || '') ? x - 4 : 336 - x, lg = String(s).length * fs * (/700/.test(o || '') ? .63 : .62);
    if (lg > pl) o = (o || '').replace(/style="[^"]*"/, '') + ' style="font-size:' + (fs * pl / lg).toFixed(1) + 'px"';
    var m = c && c.charAt(0) === '#' && c !== '#fff' && c !== N, t = '<text x="' + x + '" y="' + y + '" font-size="15" ' + (m ? '' : 'fill="' + (c || C) + '" ') + (o || '') + '>' + s + '</text>';
    return m ? '<g fill="' + c + '" style="fill:color-mix(in srgb,' + c + ' 60%,currentColor)">' + t + '</g>' : t;
  }
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ', G17 = MID + GR + 'style="font-size:17px" ';
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + V + '"/><path d="M' + (x - 6) + ' ' + y + 'l4.500 5.500l8 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + R + '"/><path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function num(x, y, n, c) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + c + '" stroke="#fff" stroke-width="2"/>' + T(x, y + 5, n, MID + GR, '#fff'); }
  function fleche(x1, y1, x2, y2, c, w) {
    var d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1); w = w || 4;
    return '<g transform="translate(' + x1 + ' ' + y1 + ') rotate(' + d.toFixed(1) + ')"><path d="M0 0H' + (l - 10).toFixed(1) + '" stroke="' + c + '" stroke-width="' + w + '"/><path d="M' + l.toFixed(1) + ' 0l-13 -8v16z" fill="' + c + '"/></g>';
  }
  function trait(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + C + '" stroke-width="1.500"/>'; }
  /* formes de peau réunies sous un seul contour : l = [[chemin, épaisseur ou 0 pour une surface, 1 : surface à bord épais]…] */
  function peau(l, f) {
    f = f || PEAU; function pass(c, plus, fill) { return l.map(function (p) { return '<path d="' + p[0] + '" fill="' + (p[1] && !p[2] ? 'none' : fill) + '" stroke="' + c + '" stroke-width="' + ((p[1] || 0) + plus) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }).join(''); }
    return pass(N, 3.5, N) + pass(f, 0, f);
  }

  /* ---------- main droite, côté paume ---------- */
  var DO = [[62, 114, -9, 62], [80, 106, -3, 78], [99, 103, 0, 86], [118, 107, 5, 77]]; /* auriculaire, annulaire, majeur, index : articulation, angle, longueur */
  function pt(d, k) { var r = d[2] * Math.PI / 180; return [d[0] + d[3] * k * Math.sin(r), d[1] - d[3] * k * Math.cos(r)]; }
  function s2(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  function os(p, q, w) { return '<path d="M' + s2(p) + 'L' + s2(q) + '" stroke="' + N + '" stroke-width="' + (w + 2.5) + '" stroke-linecap="round"/>'; }
  function osb(p, q, w) { return '<path d="M' + s2(p) + 'L' + s2(q) + '" stroke="' + OS + '" stroke-width="' + w + '" stroke-linecap="round"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (w * .68) + '" fill="' + OS + '"/><circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (w * .62) + '" fill="' + OS + '"/>'; }
  function entre(p, q, a, b) { return [[p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a], [p[0] + (q[0] - p[0]) * b, p[1] + (q[1] - p[1]) * b]]; }
  /* o.av, o.ca, o.me, o.ph : os visibles (0 à 1) ; o.z : zones 1, 2, 3 ; o.p2 : deuxièmes phalanges ; o.p3 : pulpe de l'index */
  function paume(o) {
    var s, z = o.z || [0, 0, 0], l = DO.map(function (d) { return ['M' + s2(pt(d, 0)) + 'L' + s2(pt(d, .96)), 17]; });
    l.push(['M114 166L139 142L154 120L162 101', 19]); l.push(['M53 104Q48 130 54 158Q60 178 68 190L70 240H120L122 192Q138 176 140 152Q132 140 127 124L127 102Z', 0]);
    s = peau(l);
    s += '<path d="M60 126Q84 116 122 122M64 142Q90 132 126 128M112 184Q98 160 116 134" fill="none" stroke="#b98a68" stroke-width="1.500"/>';
    function gr(v, list) { if (!(v > 0)) return ''; return op(v, list.map(function (b) { return os(b[0], b[1], b[2]); }).join('') + list.map(function (b) { return osb(b[0], b[1], b[2]); }).join('')); }
    s += gr(o.av, [[[107, 194], [106, 240], 11], [[82, 194], [83, 240], 8]]);
    s += op(o.ca || 0, [[108, 179, 6, 5], [96, 181, 5.500, 5], [85, 179, 5, 5], [77, 173, 4, 4], [114, 169, 5, 5], [105, 167, 4, 4.500], [96, 167, 5, 6], [85, 167, 5.500, 5]].map(function (c) { return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" fill="' + OS + '" stroke="' + N + '" stroke-width="1.300"/>'; }).join(''));
    var M = [[83, 158], [89, 157], [97, 156], [106, 158]], me = DO.map(function (d, i) { var e = entre(M[i], [d[0], d[1]], .06, .88); return [e[0], e[1], 5.500]; }); var th = entre([116, 163], [139, 142], .1, .85); me.push([th[0], th[1], 6]);
    s += gr(o.me, me);
    var ph = []; DO.forEach(function (d) { ph.push([pt(d, .04), pt(d, .4), 5], [pt(d, .5), pt(d, .7), 4.500], [pt(d, .79), pt(d, .93), 4]); });
    var t1 = entre([139, 142], [154, 120], .12, .85), t2 = entre([154, 120], [162, 101], .15, .85); ph.push([t1[0], t1[1], 5.500], [t2[0], t2[1], 4.500]);
    s += gr(o.ph, ph);
    s += op(z[0], '<ellipse cx="123" cy="153" rx="14" ry="27" transform="rotate(38 123 153)" fill="' + Z1 + '" fill-opacity=".62"/>') + op(z[1], '<ellipse cx="63" cy="153" rx="10" ry="31" transform="rotate(-9 63 153)" fill="' + Z2 + '" fill-opacity=".62"/>');
    s += op(z[2], [0, 1, 2].map(function (i) { return '<path d="M' + s2(pt(DO[i], .2)) + 'L' + s2(pt(DO[i], .94)) + '" stroke="' + Z3 + '" stroke-opacity=".6" stroke-width="14" stroke-linecap="round"/>'; }).join(''));
    s += op(o.p2 || 0, [0, 1, 2].map(function (i) { return '<path d="M' + s2(pt(DO[i], .5)) + 'L' + s2(pt(DO[i], .7)) + '" stroke="' + Z3 + '" stroke-opacity=".75" stroke-width="13" stroke-linecap="round"/>'; }).join(''));
    s += op(o.p3 || 0, '<path d="M' + s2(pt(DO[3], .82)) + 'L' + s2(pt(DO[3], .92)) + '" stroke="' + V + '" stroke-opacity=".8" stroke-width="14" stroke-linecap="round"/>');
    return s;
  }

  /* ---------- vue de dessus, en coupe : canon vers la droite ; en haut, le côté du pouce ; en bas, le dos de la main ---------- */
  /* o.w : poignet cassé (degrés) ; o.mu : muscles visibles ; o.fl, o.ex : effort des fléchisseurs et des extenseurs ; o.index : montre l'index ; o.ouv : doigts ouverts ; o.d : déviation du canon */
  function haut(o) {
    var w = o.w || 0, s = '', y = 118;
    s += '<g transform="rotate(' + (o.d || 0).toFixed(2) + ' 200 118)"><path d="M150 104H258V111H328V125H258V132H150Z" fill="#6b7683" fill-opacity=".28" stroke="' + C + '" stroke-width="1.500" stroke-dasharray="5 4"/><path d="M168 118Q168 100 196 99Q232 100 234 118Q232 135 196 136Q168 136 168 118Z" fill="#9a6236" stroke="' + N + '" stroke-width="2.500"/><path d="M180 112Q200 106 222 112M180 124Q200 130 222 124" fill="none" stroke="#6d4322" stroke-width="1.500"/>' + (o.index ? '<path d="M272 110V126" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/>' : '') + '</g>';
    var bras = '<g transform="rotate(' + (-w).toFixed(2) + ' 146 118)">' + 
      op(o.mu || 0, '<path d="M-10 107Q40 88 92 107Q40 118 -10 107Z" fill="' + MU + '" fill-opacity="' + (.35 + .65 * (o.fl || 0)).toFixed(2) + '" stroke="' + N + '" stroke-width="1.200"/><path d="M-10 130Q40 149 92 130Q40 120 -10 130Z" fill="' + Z2 + '" fill-opacity="' + (.35 + .65 * (o.ex || 0)).toFixed(2) + '" stroke="' + N + '" stroke-width="1.200"/>') + '</g>';
    var rw = w * Math.PI / 180, main = [['M' + (146 - 190 * Math.cos(rw)).toFixed(1) + ' ' + (118 + 190 * Math.sin(rw)).toFixed(1) + 'L138 118', 46], ['M136 118L160 126', 40], ['M160 134L206 148', 22], ['M150 108Q166 92 184 90L208 88', 18]], doigt = o.ouv ? 'M208 148L236 150L262 146L276 140' : 'M208 148Q240 150 244 132Q248 112 240 100Q234 90 222 91';
    s = s + peau(main) + bras + '<path d="M168 100Q157 118 168 136L176 136V100Z" fill="' + PEAU + '"/>';
    /* la crosse reste visible dans la main */
    s += '<g transform="rotate(' + (o.d || 0).toFixed(2) + ' 200 118)"><path d="M168 118Q168 100 196 99Q232 100 234 118Q232 135 196 136Q168 136 168 118Z" fill="#9a6236" stroke="' + N + '" stroke-width="2.500"/></g>';
    s += peau([[doigt, 15]]);
    if (o.index) s += peau([['M206 154Q236 160 262 148Q276 142 280 128L280 120', 13]], '#f6dcc4');
    s += op(o.mu || 0, '<path d="M92 107L140 116Q170 132 206 142Q234 146 238 130Q242 114 236 103" fill="none" stroke="' + MU + '" stroke-width="' + (2 + 1.5 * (o.fl || 0)).toFixed(1) + '"/><path d="M92 130L140 134Q176 146 206 153" fill="none" stroke="' + Z2 + '" stroke-width="' + (2 + 1.5 * (o.ex || 0)).toFixed(1) + '"/>');
    return s;
  }
  function axe() { return '<path d="M0 118H338" stroke="' + B + '" style="stroke:color-mix(in srgb,' + B + ' 70%,currentColor)" stroke-width="2" stroke-dasharray="8 5"/>'; }

  /* ---------- vue du côté droit : canon vers la droite, on voit le dos de la main ---------- */
  function arme(rp) { /* rp : décalage du repose-paume */
    return '<path d="M112 46H306V64H232V74H112Z" fill="#39424f" stroke="' + C + '" stroke-width="2"/><path d="M116 46V38H128V46ZM294 46V38H302V46Z" fill="' + N + '" stroke="' + C + '"/><path d="M188 74V96Q190 106 202 106H222Q232 104 232 92V74" fill="none" stroke="#6b7683" stroke-width="5"/><path d="M212 74Q206 86 212 98" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M96 66Q112 62 124 68H190V84Q180 90 178 104Q172 132 162 162H104Q112 130 122 104Q124 88 96 78Z" fill="#9a6236" stroke="' + N + '" stroke-width="2.500" stroke-linejoin="round"/><path d="M138 100Q132 130 122 156M156 100Q150 130 142 156" fill="none" stroke="#6d4322" stroke-width="1.500"/><path d="M84 ' + (162 + rp) + 'H172V' + (174 + rp) + 'H84Z" fill="#7a4a26" stroke="' + N + '" stroke-width="2.500"/>';
  }
  /* dx, dy : main écartée de sa place ; f : doigts fermés (0 à 1) ; pi : index posé sur la détente ; a : opacité ; seule : sans l'avant-bras */
  function mainD(dx, dy, f, pi, a, seule) {
    var l = [[seule ? 'M72 122L80 122' : 'M-140 126L74 122', 46], ['M72 104Q96 92 118 84L156 88Q164 116 156 154L120 162Q92 158 74 144Z', 6, 1]];
    [[106, 188, 178], [124, 184, 174], [141, 176, 168]].forEach(function (y) { l.push(['M150 ' + y[0] + 'L' + (y[1] + 24 - (y[1] + 24 - y[2]) * f).toFixed(1) + ' ' + (y[0] + 1), 17]); });
    return '<g transform="translate(' + dx.toFixed(1) + ' ' + dy.toFixed(1) + ')" opacity="' + a + '">' + peau(l) + '<path d="M158 115H' + (172 - 6 * f) + 'M156 133H' + (168 - 6 * f) + '" stroke="' + N + '" stroke-width="1.500"/><path d="M146 98q6 6 4 12M146 116q6 6 3 12M143 134q5 6 2 11" fill="none" stroke="#b98a68" stroke-width="2"/>' + peau([[pi ? 'M148 92Q176 90 196 88L208 88' : 'M148 92L180 80L216 78', 15]], '#f6dcc4') + '</g>';
  }
  function osBras() {
    var r = [[-30, 114], [62, 112], 9], u = [[-30, 135], [60, 134], 7];
    return os(r[0], r[1], r[2]) + os(u[0], u[1], u[2]) + osb(r[0], r[1], r[2]) + osb(u[0], u[1], u[2]) + [[76, 108], [76, 119], [75, 131], [87, 107], [88, 118], [87, 129]].map(function (c) { return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="5.500" ry="5" fill="' + OS + '" stroke="' + N + '" stroke-width="1.300"/>'; }).join('') + [[[97, 103], [142, 98]], [[98, 111], [143, 109]], [[98, 119], [143, 124]], [[96, 127], [138, 139]]].map(function (m) { return os(m[0], m[1], 5) + osb(m[0], m[1], 5); }).join('');
  }
  function mainLibre(x) { return '<g transform="translate(' + x + ' 0)">' + peau([['M262 -10V28', 26], ['M250 30H276V62H250Z', 6, 1], ['M254 44V72M266 44V74M277 44V71', 11]]) + '</g>'; }

  /* ---------- ce que voit le tireur : guidon dans le cran, cible floue ; gx : guidon décalé ---------- */
  function vue(gx) {
    return '<defs><filter id="pr-f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.200"/></filter><clipPath id="pr-c"><rect x="196" y="36" width="136" height="130" rx="12"/></clipPath></defs><g clip-path="url(#pr-c)"><rect x="196" y="36" width="136" height="130" fill="' + P + '"/><circle cx="264" cy="72" r="18" fill="' + N + '" filter="url(#pr-f)"/><path d="M208 106H243V134H285V106H320V170H208Z" fill="#39424f"/><rect x="' + (253 + gx).toFixed(1) + '" y="106" width="22" height="70" fill="#0b0f14"/></g><rect x="196" y="36" width="136" height="130" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  function tete(o) { /* visage de profil, yeux ouverts (1) ou fermés (0) */
    return '<path d="M52 84Q48 36 96 34Q138 34 142 74L154 96L143 100V118Q142 134 122 134H110V160H66V122Q52 108 52 84Z" fill="' + PEAU + '" stroke="' + N + '" stroke-width="2.500" stroke-linejoin="round"/><path d="M50 88Q42 30 98 29Q136 30 140 58Q108 50 98 60Q84 70 82 96Q62 104 50 88Z" fill="#5a4636"/>' + (o ? '<path d="M118 82Q127 72 137 82Q127 90 118 82Z" fill="#fff" stroke="' + N + '" stroke-width="2"/><circle cx="130" cy="81" r="4" fill="' + N + '"/>' : '<path d="M117 80Q127 90 138 80" fill="none" stroke="' + N + '" stroke-width="3" stroke-linecap="round"/>') + '<path d="M126 116H142" stroke="' + N + '" stroke-width="2"/>';
  }
  function cible(cx, cy, pts, a) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="' + P + '" stroke="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="29" fill="' + N + '"/><circle cx="' + cx + '" cy="' + cy + '" r="19" fill="none" stroke="#fff"/><circle cx="' + cx + '" cy="' + cy + '" r="8" fill="none" stroke="#fff"/>' + pts.map(function (p, i) { return op((a - i * .15) * 8, '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="5" fill="' + J + '" stroke="' + N + '" stroke-width="1.500"/>'); }).join('');
  }
  function serrage(v) { /* échelle de 0 à 10 */
    var s = '<rect x="20" y="150" width="300" height="22" rx="11" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="200" y="152" width="30" height="18" fill="' + V + '"/>', x = 20 + 30 * v, i;
    for (i = 1; i < 10; i++) s += '<path d="M' + (20 + 30 * i) + ' 152v18" stroke="' + C + '" stroke-width="1"/>';
    return s + T(20, 192, '0', MID) + T(200, 192, '6', MID + GR) + T(230, 192, '7', MID + GR) + T(320, 192, '10', MID) + '<path d="M' + x.toFixed(1) + ' 148l-9 -15h18z" fill="' + (v >= 6 && v <= 7 ? V : R) + '" stroke="' + C + '" stroke-width="1.500"/>';
  }
  function petit(s, dx, dy, k) { return '<g transform="translate(' + dx + ' ' + dy + ') scale(' + k + ')">' + s + '</g>'; }

  var D = [
    function (u) { /* sécurité */
      return arme(0) + (u < 1 ? op((u - .3) * 4, T(258, 150, 'Waffe leer', MID + GR)) + ok(258, 178, (u - .6) * 4) : op((u - 1.05) * 4, fleche(312, 55, 336, 55, V, 4) + T(262, 136, 'zu den Scheiben,', MID + GR, V) + T(262, 155, 'keine Hand', MID + GR) + T(262, 174, 'vor dem Lauf', MID + GR)) + ok(262, 200, (u - 1.6) * 4));
    },
    function (u) { /* pourquoi */
      if (u < 1) return arme(0) + mainD(0, 0, 1, true, .94) + op((u - .3) * 4, T(262, 146, 'die einzige', MID + GR) + T(262, 165, 'Verbindung', MID + GR));
      var k = u - 1; return cible(88, 96, [[-3, 2], [4, -4], [1, 6]], k * 1.6) + T(88, 172, 'gleicher Griff', MID + GR, V) + cible(252, 96, [[-20, 4], [14, -16], [10, 24]], (k - .4) * 1.6) + op((k - .35) * 5, T(252, 172, 'Griff wechselt', MID + GR, R)) + ok(88, 202, (k - .5) * 5) + non(252, 202, (k - .85) * 7);
    },
    function (u) { /* les os */
      if (u < 1) return paume({ ca: (u - .3) * 6, me: (u - .5) * 6, ph: (u - .7) * 6 }) + op((u - .3) * 6, trait(120, 174, 192, 174) + T(198, 179, 'Handwurzel: 8', GR)) + op((u - .5) * 6, trait(110, 134, 192, 126) + T(198, 131, 'Mittelhand: 5', GR)) + op((u - .7) * 6, trait(126, 58, 192, 58) + T(198, 63, 'Finger: 14', GR));
      if (u < 2) return arme(0) + mainD(0, 0, 1, true, .96) + op((u - 1) * 5, osBras()) + op((u - 1.15) * 4, T(34, 84, 'Speiche', MID + GR) + trait(34, 88, 34, 110) + T(34, 172, 'Elle', MID + GR) + trait(34, 158, 34, 138)) + op((u - 1.4) * 4, fleche(334, 26, 280, 26, R, 5) + T(258, 31, 'Rückstoß', 'text-anchor="end" ' + GR, R)) + op((u - 1.6) * 4, fleche(112, 192, 8, 192, R, 5) + T(228, 197, 'Handgelenk, dann Unterarm', MID + GR));
      var k = u - 2; return paume({ ph: 1, me: .5, ca: .5, p3: (k - .25) * 5, p2: (k - .55) * 5 }) + op((k - .25) * 5, trait(134, 38, 180, 38) + T(186, 34, 'Zeigefinger: das', GR, V) + T(186, 52, 'letzte Glied drückt', '')) + op((k - .55) * 5, T(186, 98, 'die drei anderen:', GR, Z3) + T(186, 116, 'das zweite', '') + T(186, 134, 'Glied hält', ''));
    },
    function (u) { /* les muscles */
      if (u < 1) return haut({ mu: (u - .1) * 5, fl: doux((u - .4) * 2.5) }) + op((u - .2) * 5, T(64, 62, 'Beuger', MID + GR, MU) + trait(50, 67, 50, 100)) + op((u - .55) * 5, T(206, 62, 'Sehnen: wie Seile', MID + GR) + trait(160, 67, 150, 118)) + op((u - .7) * 5, T(170, 212, 'sie schließen die Finger', G17));
      var k = u - 1; return haut({ mu: 1, fl: 1, ex: doux((k - .15) * 3) }) + T(64, 62, 'Beuger', MID + GR, MU) + trait(50, 67, 50, 100) + op((k - .1) * 5, T(60, 182, 'Strecker', MID + GR, Z2) + trait(50, 168, 50, 142)) + op((k - .55) * 5, '<circle cx="142" cy="119" r="27" fill="none" stroke="' + V + '" stroke-width="4"/>' + T(196, 212, 'Handgelenk verriegelt', G17, V)) + ok(312, 182, (k - .75) * 6);
    },
    function (u) { /* trois zones d'appui */
      var z = [(u - .15) * 3, (u - 1.15) * 3, (u - 2.1) * 3];
      return paume({ z: z }) + op(z[0], num(124, 153, 1, Z1) + T(182, 146, 'Daumenballen', GR, Z1) + T(182, 164, 'Wurzel des Daumens', '')) + op(z[1], num(62, 153, 2, Z2) + T(152, 200, 'Kleinfingerballen', GR, Z2) + T(152, 218, 'Seite des kleinen Fingers', '')) + op(z[2], num(80, 66, 3, Z3) + T(182, 44, 'Mittel-, Ring- und', GR, Z3) + T(182, 62, 'kleiner Finger', GR, Z3));
    },
    function (u) { /* chausser */
      if (u < 1) { var a = doux((u - .1) * 2); return arme(0) + mainLibre(0) + mainD(-62 - 60 * (1 - a), 34, 0, false, 1) + T(262, 130, 'die andere Hand', MID + GR) + T(262, 148, 'hält den Lauf', MID + GR); }
      if (u < 2) { var b = doux((u - 1.1) * 1.8); return arme(0) + mainLibre(0) + mainD(-62 * (1 - b), 34 * (1 - b), 0, false, .94) + op((u - 1.55) * 5, fleche(40, 40, 92, 72, V, 4) + T(52, 30, 'weit oben', MID + GR, V)); }
      if (u < 3) { var c = doux((u - 2.1) * 2); return arme(10 * (1 - c)) + mainLibre(0) + mainD(0, 0, 0, false, .94) + '<rect x="84" y="' + (162 + 10 * (1 - c)).toFixed(1) + '" width="88" height="12" fill="' + Z2 + '" fill-opacity=".55"/>' + op((u - 2.5) * 5, T(172, 200, 'Handballenauflage: die Hand sitzt', MID + GR, Z2)); }
      var d = doux((u - 3.1) * 2); return arme(0) + op(1 - (u - 3.5) * 5, mainLibre(0)) + mainD(0, 0, d, false, .94) + op((u - 3.45) * 5, T(262, 136, 'Finger zu,', MID + GR) + T(262, 155, 'in den Mulden', MID + GR)) + ok(262, 184, (u - 3.7) * 5);
    },
    function (u) { /* l'axe */
      if (u < 1) return haut({}) + axe() + op((u - .4) * 4, T(70, 62, 'Unterarm', MID + GR) + T(276, 62, 'Lauf', MID + GR) + T(170, 206, 'eine einzige Linie', G17, V)) + ok(312, 180, (u - .7) * 5);
      var w = 17 * doux((u - 1.1) * 2.5); return haut({ w: w }) + axe() + op((u - 1.5) * 5, T(210, 206, 'Handgelenk seitlich geknickt', G17, R)) + non(312, 170, (u - 1.7) * 5);
    },
    function (u) { /* d'avant en arrière */
      var k, p;
      if (u < 1) { p = 5 * Math.sin(Math.min(1, u * 1.2) * Math.PI * 3); return haut({}) + op((u - .15) * 5, fleche(300 - p, 118, 254 - p, 118, Z3, 7) + num(312, 118, 3, Z3)) + op((u - .45) * 5, fleche(110 + p, 118, 164 + p, 118, Z1, 7) + T(100, 62, 'die Handfläche', MID + GR, Z1)) + op((u - .15) * 5, T(272, 62, 'die Finger', MID + GR, Z3)) + op((u - .65) * 5, T(170, 206, 'in der Achse des Laufs', G17, V)) + ok(312, 180, (u - .75) * 6); }
      k = doux((u - 1.3) * 2.5); return haut({ d: 7 * k }) + op((u - 1.1) * 5, fleche(222, 52, 222, 82, R, 7) + T(222, 42, 'die Fingerspitzen drücken', MID + GR, R)) + op((u - 1.55) * 5, T(170, 206, 'der Lauf weicht zur Seite', G17, R)) + non(312, 184, (u - 1.75) * 6);
    },
    function (u) { /* index et pouce */
      if (u < 1) return haut({ index: 1 }) + op((u - .25) * 5, '<path d="M248 137H262" stroke="' + V + '" stroke-width="5"/>' + trait(254, 142, 240, 182) + T(200, 196, 'Luft zwischen Finger und Waffe', MID + GR, V)) + op((u - .55) * 5, T(292, 84, 'die Kuppe', MID + GR) + trait(290, 88, 282, 112)) + ok(24, 40, (u - .8) * 6);
      var k = u - 1; return haut({ index: 1 }) + op((k - .1) * 5, '<path d="M150 108Q166 92 184 90L208 88" fill="none" stroke="' + V + '" stroke-opacity=".55" stroke-width="16" stroke-linecap="round"/>' + T(176, 58, 'Daumen liegt locker auf', MID + GR, V)) + (k > .5 ? op((k - .5) * 5, T(170, 206, 'er schiebt die Waffe nicht', G17)) : '') + ok(24, 40, (k - .75) * 6);
    },
    function (u) { /* doser */
      var v, t = 0, n;
      if (u < 1) { v = 6.5 * doux(u * 1.5); n = 'fest, nicht verkrampft'; } else if (u < 2) { v = 6.5 + 2.8 * doux((u - 1.1) * 2.5); t = (v - 6.5) * .9 * Math.sin(u * 60); n = 'zu fest: die Hand zittert'; } else if (u < 3) { v = 9.3 - 6.5 * doux((u - 2.05) * 2.5); n = 'zu locker: das Handgelenk gibt nach'; } else { v = 2.8 + 3.7 * doux((u - 3.05) * 3); n = 'bei jedem Schuss gleich'; }
      var bon = u < 1 || u >= 3; return petit(peau([['M-140 126L78 122', 46]]) + '<g transform="rotate(' + (u >= 2 && u < 3 ? 9 * doux((u - 2.35) * 3) : 0).toFixed(1) + ' 80 122)">' + arme(0) + mainD(0, 0, 1, true, .94, true) + '</g>', 62, 4 + t, .7) + serrage(v) + T(170, 216, n, G17, bon ? V : R) + (bon ? ok(312, 40, (u % 1 - .6) * 5) : non(312, 40, (u % 1 - .6) * 5));
    },
    function (u) { /* yeux fermés */
      if (u < 1) return tete(0) + op((u - .2) * 5, T(256, 74, '1. Griff fassen', MID + GR)) + op((u - .55) * 5, T(256, 108, '2. Arm heben', MID + GR)) + T(98, 190, 'Augen zu', G17);
      if (u < 2) return tete(1) + op((u - 1.1) * 5, vue(0)) + T(98, 190, 'Augen auf', G17) + op((u - 1.5) * 5, T(264, 190, 'ausgerichtet', G17, V)) + ok(312, 206, (u - 1.7) * 5);
      return tete(1) + vue(-9) + op((u - 2.2) * 5, T(264, 188, 'nicht ausgerichtet', G17, R)) + op((u - 2.5) * 5, T(170, 216, 'den Griff korrigieren, nicht das Handgelenk', MID + GR + 'style="font-size:16px"')) + non(24, 24, (u - 2.35) * 5);
    },
    function (u) { /* à retenir */
      return ['Hand hoch, Handballen sitzt', 'Lauf und Unterarm in Linie', 'Druck von vorn nach hinten', 'Zeigefinger frei, Daumen locker', 'bei jedem Schuss derselbe Griff'].map(function (x, i) { var q = (u - .04 - i * .17) * 7, y = 28 + i * 43; return ok(28, y, q) + op(q, T(52, y + 6, x, GR + 'style="font-size:17px"')); }).join('');
    }
  ];
  var tuto = {
    titre: 'Der richtige Griff, mit Stimme',
    note: 'Schematische Zeichnungen für Rechtshänder; für Linkshänder gilt es spiegelbildlich. Vereinfachte Anatomie, übertriebene Bewegungen.',
    dessins: D,
    scenes: [
      ['Sicherheit zuerst', ['Um den Griff zu üben, entlade die Waffe und prüfe, dass das Patronenlager leer ist.', 'Der Lauf zeigt in Richtung der Scheiben, und keine Hand kommt davor.']],
      ['Warum das wichtig ist', ['Der Griff ist die einzige Verbindung zwischen deiner Hand und der Waffe.', 'Hältst du immer gleich, liegen die Treffer zusammen. Ändert sich dein Griff von Schuss zu Schuss, streuen sie.']],
      ['Die Knochen der Hand', ['Die Hand hat siebenundzwanzig Knochen: acht in der Handwurzel, fünf in der Mittelhand und vierzehn in den Fingern.', 'Der Unterarm hat zwei: die Speiche, auf der Seite des Daumens, und die Elle. Der Rückstoß geht durch das Handgelenk und dann durch diese beiden Knochen.', 'Jeder Finger hat drei Glieder. Der Zeigefinger drückt mit dem letzten. Die drei anderen Finger halten den Griff vor allem mit dem zweiten.']],
      ['Die Muskeln, die halten', ['Die Kraft kommt vor allem aus dem Unterarm. Die Beugemuskeln ziehen an langen Sehnen, wie an Seilen, und die Finger schließen sich.', 'Auf der Seite des Handrückens halten die Streckmuskeln das Handgelenk. Arbeiten beide Gruppen zusammen, ist das Handgelenk verriegelt.']],
      ['Die drei Kontaktflächen', ['Eins: der Daumenballen, der kräftige Muskel an der Wurzel des Daumens. Er stützt die Waffe seitlich.', 'Zwei: der Kleinfingerballen, auf der Seite des kleinen Fingers. Er liegt auf der Handballenauflage und bestimmt die Höhe der Hand.', 'Drei: Mittelfinger, Ringfinger und kleiner Finger. Sie halten die Waffe.']],
      ['Fasse den Griff', ['Halte die Waffe mit der anderen Hand am Lauf und führe den Griff zur Schießhand.', 'Schiebe die Mulde zwischen Daumen und Zeigefinger so hoch wie möglich unter das hintere Ende der Waffe.', 'Setze den Handballen auf die Auflage.', 'Schließe die drei Finger und folge dabei den Formen des Griffs.']],
      ['Richte den Unterarm aus', ['Von oben gesehen liegt der Lauf in der Verlängerung des Unterarms.', 'Knickt das Handgelenk zur Seite ab, läuft der Rückstoß nicht mehr in der Achse. Fasse den Griff neu, ohne mit dem Handgelenk zu korrigieren.']],
      ['Drücke von vorn nach hinten', ['Von oben gesehen: Die Finger ziehen den Griff nach hinten, und die Handfläche nimmt ihn auf. Der Druck bleibt in der Achse des Laufs.', 'Drücken die Fingerspitzen von der Seite, schieben sie die Waffe weg, und der Lauf weicht ab.']],
      ['Zeigefinger und Daumen frei', ['Der Zeigefinger berührt weder den Griff noch den Rahmen. Nur seine Kuppe liegt auf dem Abzug.', 'Der Daumen liegt locker auf. Er drückt nicht.']],
      ['Finde den richtigen Druck', ['Auf einer Skala von null bis zehn drückst du zwischen sechs und sieben.', 'Zu fest: Die Hand zittert und ermüdet.', 'Zu locker: Das Handgelenk ist nicht mehr verriegelt.', 'Behalte vom ersten bis zum letzten Schuss denselben Druck, auch wenn du müde wirst.']],
      ['Prüfe mit geschlossenen Augen', ['Schließ die Augen, fasse den Griff und hebe den Arm.', 'Öffne die Augen. Steht das Korn mittig in der Kimme? Dann ist dein Griff gut.', 'Steht es daneben? Setze die Hand neu an den Griff. Kommt die Abweichung immer wieder, muss der Griff angepasst werden.']],
      ['Merke dir', ['Hand hoch und Handballen aufgesetzt, Unterarm in der Achse, Druck von vorn nach hinten, Zeigefinger frei und Daumen locker. Und bei jedem Schuss derselbe Griff.']]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
  box.querySelector('.tua-e').style.setProperty('--n', 6); /* 12 boutons : deux rangées de 6 */
})();
