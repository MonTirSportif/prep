/* Page de/scatt.html, partie #scatt-couleurs : version traduite de js/scatt-tuto.js (mêmes dessins, mêmes étapes). Toute correction de dessin se fait dans les six fichiers. */
(function () {
  'use strict';
  var box = document.getElementById('scatt-anim'); if (!box || !window.MTS_TUTO) return;
  var C = 'currentColor', A = 'var(--acc,#e0601f)', R = '#c0271d', V = '#1f7a44', N = '#1b2430', B = '#1f5fb8', P = '#f7f5ee', num = 0;
  var PH = [[-8, -1, '#3fbf5a', 'Grün'], [-1, -.2, '#ffd21f', 'Gelb'], [-.2, 0, '#5aa2ff', 'Blau'], [0, 1, '#ff5a4d', 'Rot']];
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
    var D = ['bis −1 s', 'letzte Sek.', '0,2 s', 'danach'];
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
      if (u < 1) return '<g transform="translate(0 -4)">' + pistolet() + '</g>' + op((u - .25) * 4, T(170, 40, 'trocken: Waffe leer', MID + GR)) + ok(200, 170, (u - .5) * 4);
      return '<g transform="translate(0 -4)">' + pistolet() + '</g><path d="M314 54V170" stroke="' + C + '" stroke-width="6"/>' + op((u - 1) * 4, '<path d="M234 106H' + (238 + 54 * doux((u - 1) * 1.6)) + '" stroke="' + V + '" stroke-width="3"/><path d="M304 106l-14 -8v16z" fill="' + V + '"/>') + T(300, 40, 'Scheiben', MID + GR) + ok(200, 170, (u - 1.6) * 4);
    },
    function (u) { /* ce que montre la trace */
      if (u < 1) {
        var p = pos(-3 + 2.5 * u, { e: 8 }), y = 107 + p[1] * .9, an = Math.atan2(y - 107, 90) * 180 / Math.PI;
        return '<g transform="rotate(' + (an * .6).toFixed(2) + ' 60 130) translate(0 14) scale(.86)">' + pistolet() + '<rect x="160" y="118" width="42" height="17" rx="4" fill="' + B + '" stroke="' + C + '" stroke-width="2"/></g>' +
          '<path d="M181 138V176" stroke="' + C + '" stroke-width="1.5" opacity="' + lim((u - .2) * 5) + '"/>' + op((u - .2) * 5, T(170, 194, 'der Sensor', MID + GR)) + '<path d="M200 ' + (107 + (y - 107) * .45) + 'L306 ' + y + '" stroke="' + B + '" stroke-width="2" stroke-dasharray="5 5"/>' +
          '<rect x="302" y="40" width="9" height="134" fill="' + P + '" stroke="' + C + '" stroke-width="1.5"/><rect x="302" y="78" width="9" height="58" fill="' + N + '"/><circle cx="306" cy="' + y + '" r="6" fill="#ffd21f" stroke="' + N + '" stroke-width="1.5"/>' + T(300, 28, 'Scheibe', MID + GR);
      }
      if (u < 2) return cadre({ t: BON, b: -8 + 9 * lim((u - 1) * 1.15) }) + cote(96, ['der Weg', 'deines', 'Zielens'], 1);
      return cadre({ t: BON, b: 1 }) + '<circle cx="281" cy="70" r="11" fill="none" stroke="' + C + '" stroke-width="2.5"/>' + cote(104, ['der Treffer'], 1) + op((u - 2.4) * 5, cote(140, ['der Zielpunkt', 'beim', 'Schussbruch']));
    },
    function (u) { /* quatre couleurs */
      var i = Math.min(3, Math.floor(u)), f = u - i, p = PH[i];
      if (u >= 4) return cadre({ t: BON, b: 1, k: 3 }) + legende(9);
      return cadre({ t: BON, b: p[0] + (p[1] - p[0]) * lim(f * 1.3), k: i ? 3 : 2.15, g: i }) + legende(i + 1, i);
    },
    function (u) { /* approche */
      if (u < 1) return cadre({ t: BON, b: -8 + 5 * lim(u * 1.2) }) + op((u - .3) * 5, cote(70, ['von oben'], 1)) + op((u - .6) * 5, cote(100, ['immer', 'langsamer'], 1)) + ok(281, 176, (u - .75) * 6);
      return cadre({ t: RUSH, b: -8 + 3 * lim((u - 1) * 2.2) }) + op((u - 1.3) * 5, cote(80, ['zu schnell'], 1) + cote(108, ['wenig Zeit für', 'die Schuss-', 'abgabe'])) + non(281, 184, (u - 1.6) * 5);
    },
    function (u) { /* stabilisation : surface et vitesse */
      var f = u - Math.floor(u);
      if (u < 1) return cadre({ t: BON, a: -3, b: -.2, k: 4, g: 1, fixe: 1, plus: rond({ r: 6.4 }, '#fff', (u - .3) * 5) }) + op((u - .4) * 5, cote(100, ['die Haltezone'], 1));
      if (u < 2) return cadre({ t: LARGE, a: -1, b: -1 + .8 * lim(f * 1.7), w: 160, k: 3, fixe: 1, plus: rond({ r: 14 }, '#fff', (f - .4) * 5) }) + cadre({ t: BON, a: -1, b: -1 + .8 * lim(f * 1.7), x: 174, w: 160, k: 3, fixe: 1, plus: rond({ r: 6.4 }, '#fff', (f - .4) * 5) }) + et(86, 214, 'groß', R, (f - .5) * 5) + et(254, 214, 'klein', V, (f - .5) * 5);
      return cadre({ t: VIF, a: -1, b: -1 + .8 * lim(f * 1.7), w: 160, k: 5, fixe: 1 }) + cadre({ t: { e: 4, v: .75 }, a: -1, b: -1 + .8 * lim(f * 1.7), x: 174, w: 160, k: 5, fixe: 1 }) + et(86, 214, 'unruhig', R, (f - .5) * 5) + et(254, 214, 'ruhig', V, (f - .5) * 5);
    },
    function (u) { /* lâcher */
      if (u < 1) return cadre({ t: BON, a: -1, b: -.2 + .2 * lim(u * 1.4), k: 5, g: 2, fixe: u > .7 }) + op((u - .55) * 5, cote(70, ['Blau bleibt', 'in der', 'Haltezone'], 1)) + ok(281, 150, (u - .7) * 6);
      return cadre({ t: DOIGT, a: -1, b: -.2 + .2 * lim((u - 1) * 1.8), k: 5, cy: -30, g: 2, fixe: u > 1.6 }) + op((u - 1.35) * 5, cote(60, ['gerade Linie'], 1) + cote(88, ['Treffer außer-', 'halb der Zone'])) + op((u - 1.6) * 5, cote(140, ['Abreißen'], 1)) + non(281, 192, (u - 1.7) * 6);
    },
    function (u) { /* après le coup */
      var f = u - Math.floor(u);
      if (u < 1) return cadre({ t: BON, a: -1, b: lim(f * 1.2), k: 4, g: 3, fixe: 1 }) + op((u - .35) * 5, cote(66, ['Waffe zuckt,', 'dann zurück'], 1)) + ok(281, 140, (u - .7) * 6);
      return cadre({ t: FUIT, a: -1, b: lim(f * 1.2), k: 3, g: 3, fixe: 1 }) + op((u - 1.4) * 5, cote(66, ['die Waffe', 'wandert weg'], 1) + cote(120, ['Nachhalten', 'abgebrochen'])) + non(281, 176, (u - 1.7) * 6);
    },
    function (u) { return quiz(DOIGT, u, function (f) { return rond({ r: 6.6 }, '#fff', f * 5); }, [['Abreißen'], ['enge Zone,', 'Treffer außen']]); },
    function (u) { return quiz(LARGE, u, function (f) { return rond({ r: 15 }, '#fff', f * 5); }, [['Halten', 'verbessern'], ['große Zone,', 'Treffer innen']]); },
    function (u) { return quiz(DECALE, u, function (f) { return rond({ x: 15, y: -9, r: 6.6 }, '#fff', f * 5); }, [['Zielen oder', 'Visier'], ['enge Zone,', 'aber daneben']]); },
    function (u) { /* à retenir */
      if (u < 1) return cadre({ t: BON, b: 1, k: 3 }) + legende(1 + u * 5);
      if (u < 2) { var s = '', i, o, f = u - 1; for (i = 0; i < 10; i++) { o = { e: 3.6, r: 6 }; if (i % 3 === 1 || i === 6 || i === 8) { o.dx = -17; o.dy = 15 + i; } s += op(f * 14 - i, '<g>' + cadre({ x: 8 + (i % 5) * 65.5, y: 24 + Math.floor(i / 5) * 84, w: 60, h: 76, k: 1.15, t: o, a: -1, b: .02, fixe: 1, sans: 1 }) + '</g>'); } return s + op((f - .7) * 5, T(170, 214, 'der Fehler, der wiederkehrt', MID + GR)); }
      return '<rect x="52" y="34" width="236" height="150" rx="14" fill="' + A + '" fill-opacity=".14" stroke="' + C + '" stroke-width="2"/>' + T(170, 72, 'Nächstes Training', MID + GR + 'style="font-size:20px"') + T(84, 118, 'Nur 1 Ziel', GR + 'style="font-size:20px"') + T(84, 154, 'dann vergleichen', 'style="font-size:20px"') + ok(256, 114, (u - 2.4) * 5);
    }
  ];
  var tuto = {
    titre: "Eine SCATT-Kurve lesen, mit Stimme",
    note: "Die Kurven sind zur Erklärung gezeichnet, keine echten Aufzeichnungen. Die Farben können je nach Einstellung der Software anders sein.",
    dessins: D,
    scenes: [
      ["Sicherheit zuerst", ["Für das Trockentraining: Entlade die Waffe und prüfe, dass das Patronenlager leer ist.", "Der Lauf zeigt immer in Richtung der Scheiben."]],
      ["Was die Kurve zeigt", ["Ein Sensor an der Waffe folgt dem Punkt, auf den du zielst.", "Die Linie ist nicht der Weg des Geschosses: Sie ist der Weg deines Zielens auf der Scheibe.", "Der weiße Kreis ist der Treffer: Dorthin hast du beim Schussbruch gezielt."]],
      ["Vier Farben, vier Momente", ["Grün: die Annäherung, bis eine Sekunde vor dem Schuss.", "Gelb: die letzte Sekunde des Zielens. Hier beurteilst du die Stabilität.", "Blau: die letzten zwei Zehntelsekunden. Das ist die Schussabgabe.", "Rot: was die Waffe nach dem Schuss macht.", "Achtung: Diese Farben lassen sich ändern. Prüfe die Legende deiner Software."]],
      ["Grün: Wie kommst du an?", ["Eine gute Annäherung geht von oben zur Mitte und wird allmählich langsamer.", "Kommst du zu schnell an, bleibt wenig Zeit, die Schussabgabe vorzubereiten."]],
      ["Gelb: Bist du ruhig?", ["Die gelbe Linie zeichnet eine kleine Haltezone. Schau zuerst auf ihre Größe, dann auf ihre Geschwindigkeit.", "Je kleiner die Haltezone, desto besser hältst du.", "Bei gleicher Größe macht langsames, ruhiges Zielen die Schussabgabe leichter."]],
      ["Blau: Stört die Schussabgabe die Waffe?", ["Bleibt die blaue Linie in der Haltezone, hat die Schussabgabe die Waffe nicht gestört.", "Eine lange, gerade blaue Linie, die aus der Haltezone herausführt, ist das Zeichen für das Abreißen."]],
      ["Rot: Hältst du nach?", ["Beim scharfen Schuss reagiert die Waffe. Danach soll sie zur Haltezone zurückkommen.", "Entfernt sich die rote Linie und kommt nicht zurück, hast du das Nachhalten zu früh abgebrochen."]],
      ["Du bist dran: erste Kurve", ["Schau auf die Haltezone, dann auf den Treffer. Was ist passiert?", "Die Haltezone ist eng, aber der Treffer liegt außerhalb: Das ist ein Abreißen. Übe die Schussabgabe trocken."]],
      ["Du bist dran: zweite Kurve", ["Und diese hier? Schau auf die Größe der Haltezone.", "Die Haltezone ist groß, und der Treffer liegt darin: Die Schussabgabe ist nicht schuld. Überprüfe deine Stellung und deinen Stand."]],
      ["Du bist dran: dritte Kurve", ["Und bei der letzten Kurve: Wo liegt die Haltezone?", "Sie ist eng, aber weit von der Mitte entfernt. Prüfe die Kalibrierung deines SCATT, dann die Einstellung des Visiers und dein Zielen."]],
      ["Merke dir", ["Lies immer in derselben Reihenfolge: die Annäherung, die Haltezone, die Schussabgabe, dann das Nachhalten.", "Urteile nie nach einem einzigen Schuss. Such bei zehn Schüssen den Fehler, der wiederkehrt.", "Nimm dir für das nächste Training nur ein Ziel vor."]]
    ]
  };
  window.MTS_TUTO(box, tuto); box.tuto = tuto;
})();
