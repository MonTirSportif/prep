/* Page it/scatt.html, partie #scatt-couleurs : version traduite de js/scatt-tuto.js (mêmes dessins, mêmes étapes). Toute correction de dessin se fait dans les six fichiers. */
(function () {
  'use strict';
  var box = document.getElementById('scatt-anim'), box2 = document.getElementById('scatt-exemples-anim'); if (!window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', num = 0;
  var PH = [[-8, -1, '#3fbf5a', 'Verde'], [-1, -.2, '#ffd21f', 'Giallo'], [-.2, 0, '#5aa2ff', 'Blu'], [0, 1, '#ff5a4d', 'Rosso']];
  var MID = 'text-anchor="middle" ', GR = 'font-weight="700" ';
  function lim(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function T(x, y, s, o, c) { return '<text x="' + x + '" y="' + y + '" font-size="15" fill="' + (c || C) + '" ' + (o || '') + '>' + s + '</text>'; }
  function op(a, s) { return a <= 0 ? '' : '<g opacity="' + lim(a).toFixed(2) + '">' + s + '</g>'; }
  function ok(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + V + '"/><path d="M' + (x - 7) + ' ' + y + 'l5 6l9 -11" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'); }
  function non(x, y, a) { return op(a, '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + R + '"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12m0 -12l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'); }
  function et(x, y, s, c, a) { var w = s.length * 8.7 + 20; x = Math.max(w / 2 + 6, Math.min(x, 334 - w / 2)); return op(a, '<rect x="' + (x - w / 2) + '" y="' + (y - 16) + '" width="' + w + '" height="23" rx="11.5" fill="#fff" stroke="' + c + '" stroke-width="1.5"/>' + T(x, y, s, MID + GR, c)); }

  /* Position de la visée au temps t. o : e (rayon du bougé), v (vitesse du bougé), x et y (centre de la pelote), d (durée de l'approche), dx et dy (coup de doigt), r (saut après le coup), l (la visée s'en va après le coup) */
  function pos(t, o) {
    var e = o.e || 4.5, v = o.v || 1, d = o.d || 3, a = lim((t + 8) / d), q = 1 - Math.pow(1 - a, o.sec || 2.4), k = e * (1 + 1.1 * lim((-2 - t) / 3));
    var x = (o.x || 0) + k * (.62 * Math.sin(8.3 * v * t + .6) + .38 * Math.sin(13.9 * v * t + 2.1)) + 5 * (1 - q), y = (o.y || 0) + k * (.6 * Math.sin(9.7 * v * t + 2.4) + .4 * Math.sin(5.9 * v * t + .3)) - 62 * (1 - q);
    var c = t > -.2 ? doux((t + .2) / .2) : 0, s = t > 0 ? (o.r || 0) * Math.sin(Math.PI * lim(t / .32)) : 0, g = o.l && t > 0 ? doux(t / .9) : 0;
    if (t > 0) c *= 1 - .75 * doux(t / .7);
    return [x + (o.dx || 0) * c + s * .25 + g * -16, y + (o.dy || 0) * c - s + g * 34];
  }
  function trace(o, a, b, k, cx, cy, gris) {
    var s = '';
    PH.forEach(function (p, i) {
      var t0 = Math.max(a, p[0]), t1 = Math.min(b, p[1]), n, j, q, L = []; if (t1 <= t0) return;
      n = Math.max(2, Math.ceil((t1 - t0) * 45)); for (j = 0; j <= n; j++) { q = pos(t0 + (t1 - t0) * j / n, o); L.push((cx + q[0] * k).toFixed(1) + ' ' + (cy + q[1] * k).toFixed(1)); }
      L = 'M' + L.join('L'); var f = gris !== undefined && gris !== i, w = i === 2 ? 4 : 2.6;
      s += '<g' + (f ? ' opacity=".28"' : '') + ' fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="' + L + '" stroke="' + N + '" stroke-width="' + (w + 2) + '"/><path d="' + L + '" stroke="' + p[2] + '" stroke-width="' + w + '"/></g>';
    });
    return s;
  }
  /* cible 10 m dans un cadre ; k : unités par millimètre */
  function cadre(o) {
    var id = ++num, x = o.x || 6, w = o.w || 216, y = o.y || 6, h = o.h || 218, cx = x + w / 2, cy = y + h / 2 + (o.cy || 0), k = o.k || 2.15, s = '', q;
    [[45.75, P, N], [37.75, 'none', N], [29.75, N, N], [21.75, 'none', '#8d97a3'], [13.75, 'none', '#8d97a3'], [5.75, 'none', '#fff']].forEach(function (r) { s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r[0] * k + '" fill="' + r[1] + '" stroke="' + r[2] + '"/>'; });
    if (o.t) { s += trace(o.t, o.a === undefined ? -8 : o.a, o.b, k, cx, cy, o.g); if (o.b < 1 && !o.fixe) { q = pos(o.b, o.t); s += '<circle cx="' + (cx + q[0] * k) + '" cy="' + (cy + q[1] * k) + '" r="5" fill="#fff" stroke="' + N + '" stroke-width="1.5"/>'; }
      if (o.b >= 0 && !o.sans) { q = pos(0, o.t); s += '<circle cx="' + (cx + q[0] * k) + '" cy="' + (cy + q[1] * k) + '" r="' + Math.max(5, 2.25 * k) + '" fill="#fff" fill-opacity=".35" stroke="' + N + '" stroke-width="4"/><circle cx="' + (cx + q[0] * k) + '" cy="' + (cy + q[1] * k) + '" r="' + Math.max(5, 2.25 * k) + '" fill="none" stroke="#fff" stroke-width="2"/>'; } }
    if (o.plus) s += o.plus(cx, cy, k);
    return '<defs><clipPath id="sc-p' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/></clipPath></defs><g clip-path="url(#sc-p' + id + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + P + '"/>' + s + '</g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="' + C + '" stroke-width="2"/>';
  }
  function legende(n, sel) { /* frise à droite : quatre phases */
    var D = ['arrivo', 'ultimo s', '0,2 s', 'dopo'];
    return PH.map(function (p, i) { var y = 14 + i * 53, on = sel === undefined || sel === i; return op(n - i, '<g opacity="' + (on ? 1 : .35) + '"><rect x="232" y="' + y + '" width="12" height="42" rx="4" fill="' + p[2] + '" stroke="' + N + '"/>' + T(252, y + 17, p[3], GR) + T(252, y + 36, D[i]) + '</g>'); }).join('');
  }
  function cote(y, L, g) { return L.map(function (s, i) { return T(281, y + i * 20, s, MID + (g ? GR : '')); }).join(''); }
  function rond(o, c, a) { return function (cx, cy, k) { return op(a, '<circle cx="' + (cx + (o.x || 0) * k) + '" cy="' + (cy + (o.y || 0) * k) + '" r="' + (o.r || 8) * k + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-dasharray="7 5"/>'); }; }
  function pistolet() {
    return '<path d="M40 104H226V116H112L104 124H86L74 176H42L52 124L40 116Z" fill="' + A + '" fill-opacity=".25" stroke="' + C + '" stroke-width="2.5"/><path d="M92 124q2 24 24 22q10 -4 8 -22" fill="none" stroke="' + C + '" stroke-width="2.5"/><path d="M109 122q-9 9 1 18" fill="none" stroke="' + R + '" stroke-width="5" stroke-linecap="round"/><path d="M214 104V92H222V104ZM42 104V90H52V104Z" fill="' + C + '"/>';
  }

  var BON = { e: 3.6, r: 9 }, DOIGT = { e: 3.6, dx: -17, dy: 17, r: 9 }, LARGE = { e: 13, v: 1.05, r: 9 }, DECALE = { e: 3.6, x: 15, y: -9, r: 9 }, VIF = { e: 4, v: 2.1 }, RUSH = { e: 6, d: 1, sec: 1.2, v: 1.2 }, FUIT = { e: 3.6, r: 9, l: 1 };

  function quiz(o, u, c, L) { /* une phrase : la trace ; la suivante : la réponse */
    var r = u >= 1;
    return cadre({ t: o, b: r ? 1 : -3 + 4 * lim(u * 1.5), a: -3, k: 3, plus: r ? c(u - 1) : null }) + (r ? op((u - 1) * 5, cote(86, L[0], 1) + cote(150, L[1])) : '<circle cx="281" cy="100" r="26" fill="' + N + '" stroke="' + C + '"/>' + T(281, 110, '?', MID + GR + 'style="font-size:30px"', '#fff'));
  }

  var D = [
    function (u) { /* sécurité */
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .25) * 4, T(170, 40, 'in bianco: arma scarica', MID + GR)) + ok(200, 170, (u - .5) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(300, 40, 'bersagli', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* ce que montre la trace */
      if (u < 1) {
        var p = pos(-3 + 2.5 * u, { e: 8 }), y = 107 + p[1] * .9, an = Math.atan2(y - 107, 90) * 180 / Math.PI;
        return '<g transform="rotate(' + (an * .6).toFixed(2) + ' 60 130) translate(0 14) scale(.86)">' + pistolet() + '<rect x="160" y="118" width="42" height="17" rx="4" fill="' + B + '" stroke="' + C + '" stroke-width="2"/></g>' +
          '<path d="M181 138V176" stroke="' + C + '" stroke-width="1.5" opacity="' + lim((u - .2) * 5) + '"/>' + op((u - .2) * 5, T(170, 194, 'il sensore', MID + GR)) + '<path d="M200 ' + (107 + (y - 107) * .45) + 'L306 ' + y + '" stroke="' + B + '" stroke-width="2" stroke-dasharray="5 5"/>' +
          '<rect x="302" y="40" width="9" height="134" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><rect x="302" y="78" width="9" height="58" fill="' + N + '"/><circle cx="306" cy="' + y + '" r="6" fill="#ffd21f" stroke="' + N + '" stroke-width="1.5"/>' + T(300, 28, 'bersaglio', MID + GR);
      }
      if (u < 2) return cadre({ t: BON, b: -8 + 9 * lim((u - 1) * 1.15) }) + cote(96, ['il percorso', 'della tua', 'mira'], 1);
      return cadre({ t: BON, b: 1 }) + '<circle cx="281" cy="70" r="11" fill="none" stroke="' + C + '" stroke-width="2.5"/>' + cote(104, ['l’impatto'], 1) + op((u - 2.4) * 5, cote(140, ['la mira', 'alla partenza', 'del colpo']));
    },
    function (u) { /* quatre couleurs */
      var i = Math.min(3, Math.floor(u)), f = u - i, p = PH[i];
      if (u >= 4) return cadre({ t: BON, b: 1, k: 3 }) + legende(9);
      return cadre({ t: BON, b: p[0] + (p[1] - p[0]) * lim(f * 1.3), k: i ? 3 : 2.15, g: i }) + legende(i + 1, i);
    },
    function (u) { /* approche */
      if (u < 1) return cadre({ t: BON, b: -8 + 5 * lim(u * 1.2) }) + op((u - .3) * 5, cote(70, ['dall’alto'], 1)) + op((u - .6) * 5, cote(100, ['sempre', 'più', 'lenta'], 1)) + ok(281, 176, (u - .75) * 6);
      return cadre({ t: RUSH, b: -8 + 3 * lim((u - 1) * 2.2) }) + op((u - 1.3) * 5, cote(80, ['troppo veloce'], 1) + cote(108, ['poco tempo', 'per preparare', 'lo scatto'])) + non(281, 184, (u - 1.6) * 5);
    },
    function (u) { /* stabilisation : surface et vitesse */
      var f = u - Math.floor(u);
      if (u < 1) return cadre({ t: BON, a: -3, b: -.2, k: 4, g: 1, fixe: 1, plus: rond({ r: 6.4 }, '#fff', (u - .3) * 5) }) + op((u - .4) * 5, cote(100, ['zona', 'di tenuta'], 1));
      if (u < 2) return cadre({ t: LARGE, a: -1, b: -1 + .8 * lim(f * 1.7), w: 160, k: 3, fixe: 1, plus: rond({ r: 14 }, '#fff', (f - .4) * 5) }) + cadre({ t: BON, a: -1, b: -1 + .8 * lim(f * 1.7), x: 174, w: 160, k: 3, fixe: 1, plus: rond({ r: 6.4 }, '#fff', (f - .4) * 5) }) + et(86, 214, 'grande', R, (f - .5) * 5) + et(254, 214, 'piccola', V, (f - .5) * 5);
      return cadre({ t: VIF, a: -1, b: -1 + .8 * lim(f * 1.7), w: 160, k: 5, fixe: 1 }) + cadre({ t: { e: 4, v: .75 }, a: -1, b: -1 + .8 * lim(f * 1.7), x: 174, w: 160, k: 5, fixe: 1 }) + et(86, 214, 'mira agitata', R, (f - .5) * 5) + et(254, 214, 'mira calma', V, (f - .5) * 5);
    },
    function (u) { /* lâcher */
      if (u < 1) return cadre({ t: BON, a: -1, b: -.2 + .2 * lim(u * 1.4), k: 5, g: 2, fixe: u > .7 }) + op((u - .55) * 5, cote(70, ['il blu', 'resta nella', 'zona'], 1)) + ok(281, 150, (u - .7) * 6);
      return cadre({ t: DOIGT, a: -1, b: -.2 + .2 * lim((u - 1) * 1.8), k: 5, cy: -30, g: 2, fixe: u > 1.6 }) + op((u - 1.35) * 5, cote(60, ['linea retta'], 1) + cote(88, ['l’impatto esce', 'dalla zona'])) + op((u - 1.6) * 5, cote(140, ['strappo'], 1)) + non(281, 192, (u - 1.7) * 6);
    },
    function (u) { /* après le coup */
      var f = u - Math.floor(u);
      if (u < 1) return cadre({ t: BON, a: -1, b: lim(f * 1.2), k: 4, g: 3, fixe: 1 }) + op((u - .35) * 5, cote(66, ['l’arma salta', 'poi ritorna'], 1)) + ok(281, 140, (u - .7) * 6);
      return cadre({ t: FUIT, a: -1, b: lim(f * 1.2), k: 3, g: 3, fixe: 1 }) + op((u - 1.4) * 5, cote(66, ['la mira', 'se ne va'], 1) + cote(120, ['tenuta', 'abbandonata'])) + non(281, 176, (u - 1.7) * 6);
    },
    function (u) { return quiz(DOIGT, u, function (f) { return rond({ r: 6.6 }, '#fff', f * 5); }, [['strappo'], ['zona stretta', 'impatto fuori']]); },
    function (u) { return quiz(LARGE, u, function (f) { return rond({ r: 15 }, '#fff', f * 5); }, [['difetto', 'di tenuta'], ['zona grande', 'impatto dentro']]); },
    function (u) { return quiz(DECALE, u, function (f) { return rond({ x: 15, y: -9, r: 6.6 }, '#fff', f * 5); }, [['mira o', 'regolazione'], ['zona stretta', 'ma spostata']]); },
    function (u) { /* à retenir */
      if (u < 1) return cadre({ t: BON, b: 1, k: 3 }) + legende(1 + u * 5);
      if (u < 2) { var s = '', i, o, f = u - 1; for (i = 0; i < 10; i++) { o = { e: 3.6, r: 6 }; if (i % 3 === 1 || i === 6 || i === 8) { o.dx = -17; o.dy = 15 + i; } s += op(f * 14 - i, '<g>' + cadre({ x: 8 + (i % 5) * 65.5, y: 24 + Math.floor(i / 5) * 84, w: 60, h: 76, k: 1.15, t: o, a: -1, b: .02, fixe: 1, sans: 1 }) + '</g>'); } return s + op((f - .7) * 5, T(170, 214, 'l’errore che ritorna', MID + GR)); }
      return '<rect x="52" y="34" width="236" height="150" rx="14" fill="' + A + '" fill-opacity=".14" stroke="' + C + '" stroke-width="2"/>' + T(170, 72, 'Prossima seduta', MID + GR + 'style="font-size:20px"') + T(84, 118, '1 solo obiettivo', GR + 'style="font-size:20px"') + T(84, 154, 'poi si confronta', 'style="font-size:20px"') + ok(256, 114, (u - 2.4) * 5);
    }
  ];
  var tuto = {
    titre: "Leggere una traccia SCATT, con la voce",
    note: "Tracce disegnate per la spiegazione, non registrazioni reali. I colori possono cambiare secondo le impostazioni del software.",
    dessins: D,
    scenes: [
      ["Prima la sicurezza", ["Per allenarti in bianco, scarica l’arma e controlla che la camera sia vuota.", "La canna è sempre rivolta verso i bersagli."]],
      ["Che cosa mostra la traccia", ["Un sensore fissato all’arma segue il punto a cui miri.", "La linea non è il percorso del pallino: è il percorso della tua mira sul bersaglio.", "Il cerchio bianco è l’impatto: il punto a cui miravi alla partenza del colpo."]],
      ["Quattro colori, quattro momenti", ["Verde: l’arrivo, fino a un secondo prima del colpo.", "Giallo: l’ultimo secondo di mira. È qui che si giudica la stabilità.", "Blu: gli ultimi due decimi di secondo. È lo scatto.", "Rosso: ciò che fa l’arma dopo il colpo.", "Attenzione: questi colori si possono cambiare. Controlla la legenda del tuo software."]],
      ["Il verde: come arrivi?", ["Un buon arrivo scende verso il centro e rallenta a poco a poco.", "Se arrivi troppo veloce, resta poco tempo per preparare lo scatto."]],
      ["Il giallo: sei stabile?", ["Il giallo disegna una piccola zona di tenuta. Guarda prima la sua grandezza, poi la sua velocità.", "Più la zona è piccola, migliore è la tua tenuta.", "A parità di grandezza, una mira lenta e calma rende lo scatto più facile."]],
      ["Il blu: lo scatto disturba l’arma?", ["Se il blu resta nella zona di tenuta, lo scatto non ha disturbato l’arma.", "Una linea blu, lunga e dritta, che esce dalla zona è il segno dello strappo."]],
      ["Il rosso: tieni dopo il colpo?", ["Nel tiro reale, l’arma si muove quando parte il colpo. Poi deve tornare verso la zona di tenuta.", "Se il rosso si allontana e non ritorna, hai abbandonato la tenuta troppo presto."]],
      ["Tocca a te: prima traccia", ["Guarda la zona di tenuta, poi l’impatto. Che cosa è successo?", "La zona è stretta, ma l’impatto è fuori: è uno strappo. Allena lo scatto in bianco."]],
      ["Tocca a te: seconda traccia", ["E questa? Guarda la grandezza della zona.", "La zona è grande, e l’impatto è dentro: lo scatto non c’entra. Rivedi la posizione e gli appoggi."]],
      ["Tocca a te: terza traccia", ["Ultima traccia. Dove si trova la zona di tenuta?", "È stretta, ma lontana dal centro. Controlla la calibrazione dello SCATT, poi la regolazione della tacca di mira e la tua mira."]],
      ["Da ricordare", ["Leggi sempre nello stesso ordine: l’arrivo, la zona di tenuta, lo scatto, poi la tenuta dopo il colpo.", "Non giudicare mai da un solo colpo. Su dieci colpi, cerca l’errore che ritorna.", "Scegli un solo obiettivo per la prossima seduta."]]
    ]
  };
  if (box) { window.MTS_TUTO(box, tuto); box.tuto = tuto; }

  /* ---------- deuxième animation : bien, moins bien, et l'exercice (conteneur : <div id="scatt-exemples-anim"></div>) ---------- */
  var LONG = { e: 9, v: 1.1, r: 9 };
  function duo(u, a, b, na, nb, o) { /* à gauche la bonne trace, à droite la moins bonne ; o : début, fin, échelle */
    function un(t, x, f, n, c, m) { return cadre({ x: x, w: 160, h: 186, k: o.k || 3, cy: o.cy, t: t, a: o.a, b: o.a + (o.b - o.a) * lim(f * 1.5), g: o.g, fixe: f > .66, sans: o.sans, plus: o.plus }) + T(x + 80, 214, n, MID + GR) + m(x + 138, 28, (f - .6) * 6); }
    return un(a, 6, u, na, V, ok) + (u < 1 ? '' : op((u - 1) * 8, un(b, 174, u - 1, nb, R, non)));
  }
  function exo(t, s) { return '<rect x="6" y="6" width="328" height="30" rx="10" fill="' + V + '"/>' + T(170, 27, t, MID + GR, '#fff') + s; }
  function tireur(x, d, vis) { /* silhouette de profil, pieds écartés de d, bras vers la droite */
    return '<g transform="translate(' + x + ' 0)" fill="none" stroke="' + C + '" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="66" r="12" stroke-width="4"/><path d="M0 80V138M0 138L' + -d + ' 200M0 138L' + d + ' 200" stroke-width="7"/><path d="M0 92L' + (vis ? '62 86' : '34 128') + '" stroke-width="6"/>' + (vis ? '<path d="M62 92V80H92" stroke-width="6" stroke="' + A + '"/>' : '<path d="M34 132l12 14" stroke-width="6" stroke="' + A + '"/>') + '</g>';
  }
  function chrono(x, y, r, f, s, c) {
    var g = Math.min(.99, f) * 2 * Math.PI; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + C + '" stroke-width="2" opacity=".5"/>' + (f > 0 ? '<path d="M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 ' + (g > Math.PI ? 1 : 0) + ' 1 ' + (x + r * Math.sin(g)).toFixed(1) + ' ' + (y - r * Math.cos(g)).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="7"/>' : '') + T(x, y + 8, s, MID + GR + 'style="font-size:22px"');
  }
  function coord(f, L, nom) { /* diagramme de coordination : distance au centre pendant la dernière seconde */
    var s = '<rect x="44" y="20" width="286" height="150" rx="8" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><path d="M44 140H330" stroke="' + V + '" stroke-width="2" stroke-dasharray="6 5"/><path d="M300 20V170" stroke="' + N + '" stroke-width="2"/>' + T(54, 159, 'il centro', GR, V) + T(44, 192, '−1 s', MID) + T(300, 192, 'colpo', MID + GR) + '<path d="M26 40V150M26 40l-6 10M26 40l6 10" fill="none" stroke="' + C + '" stroke-width="2.5" stroke-linecap="round"/><text transform="translate(17 98) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="' + C + '">più lontano</text>';
    L.forEach(function (c, i) { var a = i < L.length - 1 ? 1 : f, d = '', x, t; for (x = 0; x <= 60 * lim(a); x++) { t = x / 60; d += (x ? 'L' : 'M') + (44 + 286 * t).toFixed(1) + ' ' + c[0](t).toFixed(1); } s += '<path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width="4" stroke-linejoin="round"/>'; });
    return s + (nom ? op((f - .6) * 5, T(170, 218, nom, MID + GR)) : '');
  }
  function plat(t) { return 122 - 3 * Math.sin(t * 19); }
  function descend(t) { return 62 + 58 * doux(t / .9) - 4 * Math.sin(t * 15); }
  function remonte(t) { return 112 - 3 * Math.sin(t * 17) - 70 * Math.pow(lim((t - .63) / .37), 1.6); }

  var X = [
    function (u) { /* sécurité et mode d'emploi */
      if (u < 1) return D[0](u);
      return '<g>' + ok(92, 62, 1) + T(120, 68, 'la traccia buona', GR) + op((u - 1.25) * 5, non(92, 112, 1) + T(120, 118, 'la meno buona', GR)) + op((u - 1.5) * 5, '<rect x="76" y="148" width="32" height="28" rx="8" fill="' + V + '"/><path d="M84 162h16m-6 -7l7 7l-7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' + T(120, 168, 'l’esercizio', GR)) + '</g>';
    },
    function (u) { /* approche */
      if (u < 2) return duo(u, BON, RUSH, 'rallenta', 'troppo veloce', { a: -8, b: -3, k: 1.6, sans: 1 });
      var f = u - 2, y = 52 + 82 * (1 - Math.pow(1 - lim(f * 1.5), 2.4)), h = 34 - 16 * doux((f - .7) * 5);
      return exo('La banda orizzontale', '<rect x="30" y="48" width="180" height="172" rx="10" fill="' + P + '" stroke="' + C + '" stroke-width="2"/><rect x="31" y="' + (134 - h / 2) + '" width="178" height="' + h + '" fill="' + N + '"/><path d="M120 50V' + y + '" stroke="#2e9e44" stroke-width="3"/><circle cx="120" cy="' + y + '" r="7" fill="#ffd21f" stroke="' + N + '" stroke-width="2"/>' + cote(100, ['fermarsi', 'nella banda'], 1) + op((f - .65) * 5, cote(160, ['poi una banda', 'più sottile'])));
    },
    function (u) { /* stabilité */
      if (u < 2) return duo(u, BON, LARGE, 'zona piccola', 'zona grande', { a: -1, b: -.2, k: 3, g: 1, sans: 1 });
      if (u < 3) return exo('Mirare a piedi uniti, senza tiro', tireur(100 + 2 * Math.sin(u * 14), 5, 1) + '<path d="M60 206H150" stroke="' + C + '" stroke-width="2"/>' + cote(100, ['l’arma si', 'muove di più'], 1) + cote(156, ['poi di nuovo', 'piedi aperti']));
      var f = u - 3, n = Math.min(10, 1 + Math.floor(f * 11)); return exo('10 alzate da 10 secondi', tireur(90, 22, (f * 11) % 1 < .75 || f > .9) + '<path d="M50 206H190" stroke="' + C + '" stroke-width="2"/>' + chrono(268, 116, 42, f > .9 ? 1 : lim((f * 11) % 1 / .75), '10 s', V) + T(268, 194, n + ' / 10', MID + GR + 'style="font-size:20px"'));
    },
    function (u) { /* lâcher */
      if (u < 2) return duo(u, BON, DOIGT, 'blu corto', 'blu lungo e dritto', { a: -1, b: 0, k: 3.4, cy: -14, g: 2 });
      var f = u - 2; if (u < 3) return exo('La moneta sulla canna, in bianco', '<g transform="translate(24 34)">' + pistolet() + '<ellipse cx="170" cy="100" rx="15" ry="4" fill="#ffd21f" stroke="' + N + '" stroke-width="2"/></g>' + op((f - .3) * 5, T(292, 100, 'clic!', MID + GR)) + op((f - .55) * 5, T(236, 196, 'non cade', MID + GR) + ok(236, 164, 1)));
      return exo('Il bersaglio bianco', '<rect x="26" y="50" width="150" height="166" rx="10" fill="' + P + '" stroke="' + C + '" stroke-width="2"/><path d="M62 120h22v24h34v-24h22v95H62Z" fill="#39424f"/><rect x="92" y="120" width="18" height="95" fill="#0b0f14"/>' + cote(104, ['tutto bianco'], 1) + cote(136, ['si pensa solo', 'a premere']));
    },
    function (u) { /* centrage */
      if (u < 2) return duo(u, BON, DECALE, 'al centro', 'stretta, ma spostata', { a: -1.5, b: -.05, k: 3, sans: 1 });
      var f = u - 2, o = f > .62; return exo('Occhi chiusi, in bianco', '<path d="M34 128Q92 ' + (o ? 72 : 128) + ' 150 128Q92 176 34 128Z" fill="' + P + '" stroke="' + C + '" stroke-width="4"/>' + (o ? '<circle cx="92" cy="126" r="20" fill="' + N + '"/><circle cx="98" cy="119" r="5" fill="#fff"/>' : '<path d="M52 146l-8 12M92 154v14M132 146l8 12" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/>') + chrono(262, 104, 38, lim(f / .6), Math.min(5, Math.floor(lim(f / .6) * 5.01)) + ' s', V) + op((f - .62) * 6, cote(176, ['ancora', 'al centro?'], 1)));
    },
    function (u) { /* tenue */
      if (u < 2) return duo(u, BON, FUIT, 'ritorna', 'se ne va', { a: -.6, b: 1, k: 2.6, g: 3 });
      var f = u - 2; return exo('Chiamare prima di guardare', '<path d="M26 56H176Q188 56 188 68V116Q188 128 176 128H84L62 148L66 128H26Q14 128 14 116V68Q14 56 26 56Z" fill="' + P + '" stroke="' + C + '" stroke-width="2"/>' + T(101, 100, '«9, in basso»', MID + GR + 'style="font-size:20px"', N) + op((f - .5) * 5, cadre({ x: 204, y: 52, w: 124, h: 124, k: 2.4, plus: function (cx, cy, k) { return '<circle cx="' + (cx - 2 * k) + '" cy="' + (cy + 10 * k) + '" r="6" fill="#ffd21f" stroke="' + N + '" stroke-width="1.5"/>'; } }) + T(266, 202, 'e confrontare', MID + GR)) + T(101, 180, '30 colpi', MID + GR + 'style="font-size:20px"'));
    },
    function (u) { /* durée */
      var f = u - Math.floor(u);
      if (u < 1) return cadre({ t: BON, a: -3, b: -3 + 3 * lim(f * 1.3), k: 3 }) + chrono(281, 90, 38, .7 * lim(f * 1.3), Math.round(8 * lim(f * 1.3)) + ' s', V) + cote(160, ['zona stretta'], 1) + ok(281, 192, (f - .7) * 6);
      if (u < 2) return cadre({ t: LONG, a: -3, b: -3 + 3 * lim(f * 1.3), k: 3 }) + chrono(281, 90, 38, lim(f * 1.3), Math.round(8 + 5 * lim(f * 1.3)) + ' s', R) + cote(160, ['si allarga'], 1) + non(281, 192, (f - .7) * 6);
      return exo('10 secondi, poi si riposa', tireur(90, 22, f < .6) + '<path d="M50 206H190" stroke="' + C + '" stroke-width="2"/>' + chrono(268, 110, 42, lim(f / .55), Math.round(10 * lim(f / .55)) + ' s', f < .55 ? V : R) + op((f - .6) * 6, T(262, 190, 'si riposa', MID + GR)));
    },
    function (u) { /* courbe de coordination */
      var f = u - Math.floor(u);
      if (u < 1) return coord(0, [[plat, V]]) + op((u - .2) * 4, T(170, 218, 'distanza dal centro, prima del colpo', MID + GR));
      if (u < 2) return coord(lim(f * 1.5), f < .45 ? [[plat, V]] : [[plat, V], [descend, B]], '') + (f > .8 ? ok(82, 44, 1) : '') + op((f - .6) * 5, T(170, 218, 'resta bassa, o scende', MID + GR));
      if (u < 3) return coord(lim(f * 1.5), [[remonte, R]], 'risale appena prima del colpo') + non(82, 44, (f - .7) * 6);
      var h = 118 * lim(f * 1.4) * .86; return exo('Lo scatto senza partenza', '<rect x="60" y="62" width="46" height="136" rx="8" fill="none" stroke="' + C + '" stroke-width="2"/><rect x="63" y="' + (195 - h) + '" width="40" height="' + h + '" rx="5" fill="' + A + '"/><path d="M50 84H190" stroke="' + R + '" stroke-width="3" stroke-dasharray="6 4"/>' + T(118, 76, 'partenza', GR) + T(83, 216, 'pressione', MID) + cote(124, ['ci si ferma', 'appena prima'], 1) + cote(180, ['l’arma', 'resta ferma']));
    },
    function (u) { /* bâtir sa séance */
      var L = [['1', '10 colpi', 'per misurare'], ['2', '1 esercizio', 'uno solo'], ['3', '10 colpi', 'per confrontare']], n = u < 1 ? 1 + u * 3 : 3;
      if (u < 1) return L.map(function (l, i) { var y = 22 + i * 68; return op(n - i - .2, '<rect x="30" y="' + y + '" width="280" height="54" rx="12" fill="' + A + '" fill-opacity=".14" stroke="' + C + '" stroke-width="2"/><circle cx="62" cy="' + (y + 27) + '" r="17" fill="' + V + '"/>' + T(62, y + 33, l[0], MID + GR + 'style="font-size:18px"', '#fff') + T(90, y + 33, l[1], GR + 'style="font-size:16px"') + T(300, y + 33, l[2], 'text-anchor="end"')); }).join('');
      return cadre({ x: 6, w: 150, h: 170, k: 2.6, t: LARGE, a: -1, b: 0 }) + op((u - 1.3) * 5, '<path d="M160 90H178m-7 -7l8 7l-8 7" fill="none" stroke="' + C + '" stroke-width="3" stroke-linecap="round"/>' + cadre({ x: 184, w: 150, h: 170, k: 2.6, t: { e: 6, r: 9 }, a: -1, b: 0 })) + op((u - 1.5) * 5, T(170, 208, 'la zona si riduce: migliori', MID + GR));
    }
  ];
  var exemples = {
    titre: "Bene o meno bene? Tracce ed esercizi, con la voce",
    note: tuto.note,
    dessins: X,
    scenes: [
      ["Prima la sicurezza", ["Per gli esercizi in bianco, scarica l’arma e controlla che la camera sia vuota.", "A ogni passo: la traccia buona, quella meno buona, poi l’esercizio che aiuta a correggere."]],
      ["L’arrivo", ["Bene: la mira scende e rallenta arrivando al centro.", "Meno bene: arriva troppo veloce, poi cerca il centro.", "L’esercizio: mira a una banda orizzontale. Entra dall’alto, e fermati nella banda. Poi prendi una banda più sottile."]],
      ["La stabilità", ["Bene: l’ultimo secondo sta in una piccola zona di tenuta.", "Meno bene: la zona si allarga. È la tenuta che devi allenare.", "Primo esercizio: mira a lungo a piedi uniti, senza sparare. L’arma si muove di più, e impari a controllarla.", "Secondo esercizio: fai dieci alzate da dieci secondi, con una pausa tra una e l’altra."]],
      ["Lo scatto", ["Bene: la linea blu è corta e resta nella zona di tenuta.", "Meno bene: è lunga e dritta, e l’impatto esce dalla zona.", "Primo esercizio: in bianco, metti una moneta sulla canna. Non deve cadere allo scatto.", "Secondo esercizio: spara su un bersaglio tutto bianco. Senza barilotto nero, pensi solo alla pressione del dito."]],
      ["La centratura", ["Bene: la zona è stretta, e al centro.", "Meno bene: è stretta, ma spostata. La causa è la calibrazione, la regolazione o la posizione.", "L’esercizio: in bianco, mira, chiudi gli occhi per cinque secondi, poi riaprili. Se la mira si è spostata, correggi la posizione dei piedi."]],
      ["La tenuta dopo il colpo", ["Bene: il rosso si muove un poco, poi ritorna verso la zona.", "Meno bene: il rosso se ne va. Il tiratore ha mollato troppo presto.", "L’esercizio: resta in mira, chiama il tuo colpo, e solo dopo guarda l’impatto. Fallo per trenta colpi."]],
      ["La durata", ["Bene: il colpo parte in otto o dieci secondi, mentre la zona è stretta.", "Meno bene: dopo dodici secondi, l’attenzione si stanca e la zona si allarga.", "L’esercizio: datti dieci secondi. Se il colpo non è partito, abbassa l’arma e ricomincia."]],
      ["La curva di coordinazione", ["Quest’altra curva mostra la distanza dal centro durante l’ultimo secondo. In basso, sei al centro.", "Bene: la curva resta bassa, o scende verso il centro.", "Meno bene: risale appena prima del colpo. L’arma lascia il centro mentre premi.", "L’esercizio: premi quasi fino alla fine, senza far partire il colpo. L’arma deve restare ferma."]],
      ["La tua seduta", ["Tira dieci colpi per misurare, fai un solo esercizio, poi tira dieci colpi per confrontare.", "Confronta sedute simili. Se la zona si riduce in tre sedute, stai migliorando."]]
    ]
  };
  if (box2) { window.MTS_TUTO(box2, exemples); box2.tuto = exemples; }
})();
