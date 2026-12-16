/* Ras le Cut : historique par épreuve et carte multicritère (données extraites des fichiers de D. Guillot et P. Pietrantoni) */
(function () {
  var R = window.RLC_DATA; if (!R || !window.Chart) return;
  var YRS = [2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026];
  var COVE = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  var SHAPES = ['circle', 'rect', 'triangle', 'rectRot', 'crossRot', 'star', 'rectRounded', 'cross'];
  var main = document.getElementById('ras-le-cut');
  var dark = function () { return document.documentElement.classList.contains('dark') || document.documentElement.dataset.theme === 'dark' || (matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme !== 'light'); };
  var col = function () {
    var cs = getComputedStyle(main), d = dark();
    return { acc: (cs.getPropertyValue('--acc') || '#8a5f00').trim(), txt: cs.color, grid: d ? '#303030' : '#e7e7e7', gray: d ? '#5e5e5e' : '#c2c2c2', surf: d ? '#191919' : '#ffffff' };
  };
  var CATL = window.RLC_CATL || {}, QP = new URLSearchParams(location.search);
  function setQ(o, h) { var q = new URLSearchParams(location.search); Object.keys(o).forEach(function (k) { if (o[k] == null || o[k] === '') q.delete(k); else q.set(k, o[k]); }); history.replaceState(null, '', '?' + q + (h ? '#' + h : location.hash)); }
  function copyLink(btn) { btn.onclick = function () { var u = location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { btn.textContent = 'Lien copié ✓'; setTimeout(function () { btn.textContent = 'Copier le lien de cette vue'; }, 2000); }, function () { prompt('Lien de cette vue :', u); }); }; }
  function trend(vals) {
    var v = vals.slice(-5); if (v.length < 3) return null;
    var n = v.length, mx = (n - 1) / 2, my = v.reduce(function (a, b) { return a + b; }, 0) / n, num = 0, den = 0;
    v.forEach(function (y, i) { num += (i - mx) * (y - my); den += (i - mx) * (i - mx); });
    var sl = num / den, c = my + sl * (n - mx), res = Math.sqrt(v.reduce(function (a, y, i) { var e = y - (my + sl * (i - mx)); return a + e * e; }, 0) / n);
    var w = Math.max(res, Math.abs(sl), 1); return [c - w, c + w];
  }
  var MET = { 3: 'Ras le Cut', 1: 'Nombre de tireurs aux régionaux', 4: '% de qualifiés' };
  var fmt = function (v, m) { if (v == null) return '–'; if (m === 4) return v.toFixed(1).replace('.', ',') + ' %'; return String(Math.round(v * 10) / 10).replace('.', ','); };
  var opt = function (sel, list, val) { sel.innerHTML = ''; list.forEach(function (x) { var o = new Option(x, x); if (x === val) o.selected = true; sel.add(o); }); };
  var hexA = function (h, a) { var n = parseInt(h.replace('#', ''), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };

  function eps(d) { return Object.keys(R[d]).sort(function (a, b) { return Object.keys(R[d][b]).length - Object.keys(R[d][a]).length || a.localeCompare(b); }); }
  if (document.getElementById('rlcA-d')) (function () {
  /* ---------- A : historique ---------- */
  var LIEUX = window.RLC_LIEUX || {};
  var dA = document.getElementById('rlcA-d'), eA = document.getElementById('rlcA-e'), mA = document.getElementById('rlcA-m'),
    p0 = document.getElementById('rlcA-p0'), p1 = document.getElementById('rlcA-p1'), sA = document.getElementById('rlcA-s'),
    kA = document.getElementById('rlcA-k'), cats = document.getElementById('rlcA-c'), lg1 = document.getElementById('rlcA-lg'), hm = document.getElementById('rlcA-t'), sc = document.getElementById('rlcA-sc'), c1, hi = null;
  opt(dA, Object.keys(R), R[QP.get('d')] ? QP.get('d') : '10 m / 18 m');
  opt(p0, YRS.map(String), QP.get('p0') || String(YRS[0])); opt(p1, YRS.map(String), QP.get('p1') || String(YRS[YRS.length - 1]));
  if (QP.get('m')) mA.value = QP.get('m'); if (QP.get('s')) { sA.add(new Option(QP.get('s'), QP.get('s'))); sA.value = QP.get('s'); }
  var PREF = ['Pistolet 10M', 'Pistolet 25M', 'Pistolet 50M', 'Pistolet 10M Ecoles de Tir'];
  function fillE() { var L = eps(dA.value), p = PREF.filter(function (x) { return L.indexOf(x) >= 0; })[0]; opt(eA, L, p || L[0]); hi = null; }
  function per() { var a = +p0.value, b = +p1.value; if (a > b) { var t = a; a = b; b = t; } return YRS.filter(function (y) { return y >= a && y <= b; }); }
  function row(rows, y) { return rows.filter(function (r) { return r[0] === y; })[0]; }
  function series(rows, m, Y) {
    var prev = null;
    return Y.map(function (y) { var r = row(rows, y); if (!r) return null;
      if (m === 'd') { if (r[7] || r[3] == null) return { v: null, f: r[7] }; var d = prev == null ? null : Math.round((r[3] - prev) * 10) / 10; prev = r[3]; return { v: d, f: 0, first: d == null }; }
      return { v: r[m], f: r[7] }; });
  }
  function years(E) { var s = {}; Object.keys(E).forEach(function (c) { E[c].forEach(function (r) { s[r[0]] = 1; }); }); return YRS.filter(function (y) { return s[y]; }); }
  var sgn = function (v) { return v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v)); };
  function drawA() {
    var C = col(), E = R[dA.value][eA.value], mv = mA.value, m = mv === 'd' ? 'd' : +mv, K = Object.keys(E), Y = per(), AY = years(E);
    var cur = +sA.value; opt(sA, AY.slice().reverse().map(String), String(AY.indexOf(cur) >= 0 ? cur : AY[AY.length - 1])); var S = +sA.value;
    if (K.indexOf(hi) < 0) hi = K.indexOf('S1') >= 0 ? 'S1' : K[0];
    var kv = kA.value; kA.innerHTML = '<option value="">Aucune</option>' + K.filter(function (c) { return c !== hi; }).map(function (c) { return '<option value="' + c + '">' + c + (CATL[c] ? ' · ' + CATL[c] : '') + '</option>'; }).join(''); kA.value = K.indexOf(kv) >= 0 && kv !== hi ? kv : ''; var ko = kA.value;
    setQ({ d: dA.value, e: eA.value, c: hi, k: ko, m: mv, s: S, p0: p0.value, p1: p1.value });
    cats.innerHTML = '';
    K.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'rlc-chip'; b.textContent = c; if (CATL[c]) b.title = CATL[c]; b.setAttribute('aria-pressed', c === hi); b.onclick = function () { hi = c; drawA(); }; cats.appendChild(b); });
    var val = function (x) { return x && !x.f ? x.v : null; }, ds = [], si = Y.indexOf(S);
    var mark = { id: 'mk', afterDatasetsDraw: function (ch) { if (si < 0) return; var x = ch.scales.x.getPixelForValue(si), a = ch.chartArea, g = ch.ctx; g.save(); g.strokeStyle = C.acc; g.setLineDash([6, 4]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, a.top); g.lineTo(x, a.bottom); g.stroke(); g.restore(); } };
    if (m === 'd') {
      var dv = series(E[hi], 'd', Y).map(val);
      ds.push({ type: 'bar', label: hi, data: dv, backgroundColor: dv.map(function (v) { return v == null ? 'transparent' : v >= 0 ? '#b3261e' : '#1a6fb3'; }), borderRadius: 4, maxBarThickness: 28 });
      lg1.innerHTML = '<span><i style="background:#b3261e"></i>Ras le Cut en hausse (' + hi + ')</span><span><i style="background:#1a6fb3"></i>en baisse</span>';
    } else {
      if (m === 3) {
        var rows = E[hi], ext = function (k) { return Y.map(function (y) { var r = row(rows, y); return r && !r[7] && r[k] ? r[k] : null; }); };
        ds.push({ label: 'CDF maxi', data: ext(5), borderColor: 'transparent', pointRadius: 0, fill: '+1', backgroundColor: hexA(C.acc, .14), spanGaps: true, order: 5 });
        ds.push({ label: 'CDF mini', data: ext(6), borderColor: 'transparent', pointRadius: 0, fill: false, spanGaps: true, order: 5 });
      }
      K.filter(function (c) { return c !== hi && c !== ko; }).forEach(function (c) { ds.push({ label: c, data: series(E[c], m, Y).map(val), borderColor: C.gray, borderWidth: 1.5, pointRadius: 0, spanGaps: true, order: 3 }); });
      if (ko) ds.push({ label: ko, data: series(E[ko], m, Y).map(val), borderColor: '#257de0', borderWidth: 2.5, borderDash: [10, 4], pointRadius: 4, pointStyle: 'rect', pointBackgroundColor: '#257de0', pointBorderColor: C.surf, pointBorderWidth: 2, spanGaps: true, order: 2 });
      ds.push({ label: hi, data: series(E[hi], m, Y).map(val), borderColor: C.acc, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: C.acc, pointBorderColor: C.surf, pointBorderWidth: 2, spanGaps: true, order: 1 });
      lg1.innerHTML = '<span><i style="background:' + C.acc + '"></i>' + hi + '</span>' + (ko ? '<span><i style="background:#257de0"></i>' + ko + ' (pointillés)</span>' : '') + '<span><i style="background:' + C.gray + ';height:3px"></i>autres catégories</span>' +
        (m === 3 ? '<span><i style="background:' + hexA(C.acc, .3) + '"></i>score mini – maxi aux championnats de France (' + hi + ')</span>' : '');
    }
    if (c1) c1.destroy();
    c1 = new Chart(document.getElementById('rlcA-g'), { type: m === 'd' ? 'bar' : 'line', data: { labels: Y.map(String), datasets: ds }, plugins: [mark],
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { itemSort: function (a, b) { return (b.raw || 0) - (a.raw || 0); }, callbacks: { label: function (i) { return i.dataset.label + ' : ' + (m === 'd' ? sgn(i.raw) + ' pt' : fmt(i.raw, m)); } } } },
        scales: { x: { grid: { display: false }, ticks: { color: C.txt } }, y: { grid: { color: C.grid }, ticks: { color: C.txt, callback: function (v) { return m === 4 ? v + ' %' : m === 'd' ? (v > 0 ? '+' : '') + v : v; } } } } } });
    /* tableau */
    var h = '<thead><tr><th scope="col">Cat.</th>' + Y.map(function (y) { return '<th scope="col"' + (y === S ? ' class="sel"' : '') + '>' + y + '</th>'; }).join('') + '</tr></thead><tbody>', note = false;
    K.forEach(function (c) {
      var v = series(E[c], m, Y), ok = v.filter(function (x) { return x && x.v != null && !x.f; }).map(function (x) { return x.v; }),
        lo = Math.min.apply(null, ok), up = Math.max.apply(null, ok), am = Math.max.apply(null, ok.map(Math.abs).concat([1]));
      h += '<tr' + (c === hi ? ' class="on"' : '') + '><th scope="row">' + c + '</th>' + v.map(function (x, i) {
        var sel = Y[i] === S ? ' sel' : '';
        if (!x || x.v == null) { if (x && x.f) note = true; return '<td class="nd' + sel + '">' + (x && x.f ? '*' : '–') + '</td>'; }
        if (x.f) { note = true; return '<td class="fm' + sel + '" title="Format de match différent cette année-là">' + fmt(x.v, m).replace(' %', '') + '*</td>'; }
        if (m === 'd') { var a = (.08 + Math.abs(x.v) / am * .5).toFixed(2); return '<td class="' + sel + '" style="background:' + (x.v >= 0 ? 'rgba(179,38,30,' : 'rgba(26,111,179,') + a + ')">' + sgn(x.v) + '</td>'; }
        var t = up > lo ? (x.v - lo) / (up - lo) : .5;
        return '<td class="' + sel + '" style="background:' + hexA(C.acc, (.06 + t * .42).toFixed(2)) + '">' + fmt(x.v, m).replace(' %', '') + '</td>';
      }).join('') + '</tr>';
    });
    hm.innerHTML = h + '</tbody>';
    document.getElementById('rlcA-n').hidden = !note;
    /* fiche de la saison */
    var lieu = (LIEUX[dA.value] || {})[S], prevY = AY[AY.indexOf(S) - 1];
    var t = '<h3>Saison ' + S + (lieu ? ' · ' + lieu : '') + ' · ' + eA.value + '</h3><div class="rlc-tw" style="margin:0"><table class="rlc-t"><thead><tr><th scope="col">Cat.</th><th scope="col">Quota CDF</th><th scope="col">Tireurs</th><th scope="col">% qualifiés</th><th scope="col">Ras le Cut</th><th scope="col">Écart ' + (prevY || 'saison préc.') + '</th><th scope="col">Écart moyenne ' + Y[0] + '–' + Y[Y.length - 1] + '</th>' + (ko ? '<th scope="col">Écart avec ' + ko + '</th>' : '') + (S === AY[AY.length - 1] ? '<th scope="col">Tendance ' + (S + 1) + '</th>' : '') + '</tr></thead><tbody>';
    var rk = ko ? row(E[ko], S) : null, last = S === AY[AY.length - 1];
    K.forEach(function (c) {
      var r = row(E[c], S); if (!r) return; var pr = prevY ? row(E[c], prevY) : null;
      var ok = Y.map(function (y) { return row(E[c], y); }).filter(function (x) { return x && !x[7] && x[3] != null; }).map(function (x) { return x[3]; });
      var avg = ok.length ? ok.reduce(function (a, b) { return a + b; }, 0) / ok.length : null;
      var d1 = r[7] || !pr || pr[7] || pr[3] == null || r[3] == null ? null : r[3] - pr[3], d2 = r[7] || avg == null || r[3] == null ? null : r[3] - avg;
      var cl = function (d) { return d == null ? '' : d > 0 ? ' class="up"' : d < 0 ? ' class="dn"' : ''; };
      var dq = pr && pr[2] !== r[2] ? ' <small>(' + (pr[2] < r[2] ? '+' : '−') + Math.abs(r[2] - pr[2]) + ')</small>' : '';
      t += '<tr' + (c === hi ? ' class="on"' : '') + '><th scope="row" title="' + (CATL[c] || c) + '">' + c + '</th><td>' + r[2] + dq + '</td><td>' + r[1] + '</td><td>' + fmt(r[4], 4) + '</td><td><b>' + fmt(r[3]) + (r[7] ? '*' : '') + '</b></td><td' + cl(d1) + '>' + sgn(d1 == null ? null : Math.round(d1 * 10) / 10) + '</td><td' + cl(d2) + '>' + sgn(d2 == null ? null : Math.round(d2 * 10) / 10) + '</td>' + (ko ? '<td>' + (rk && !rk[7] && !r[7] && rk[3] != null && r[3] != null ? sgn(Math.round((r[3] - rk[3]) * 10) / 10) : '–') + '</td>' : '') + (last ? '<td>' + (function () { var tv = trend(E[c].filter(function (x) { return !x[7] && x[3] != null; }).map(function (x) { return x[3]; })); return tv ? fmt(Math.round(tv[0])) + ' – ' + fmt(Math.round(tv[1])) : '–'; })() + '</td>' : '') + '</tr>';
    });
    sc.innerHTML = t + '</tbody></table></div><p class="rlc-note">Écart en points de Ras le Cut ; en rouge le score à atteindre a monté, en bleu il a baissé. Entre parenthèses, la variation du quota.' + (ko ? ' « Écart avec ' + ko + ' » : points de Ras le Cut en plus (ou en moins) par rapport à ' + ko + ', utile pour préparer un changement de catégorie.' : '') + (last ? ' La tendance donne une fourchette tirée des 5 dernières saisons : tendance, pas une prévision.' : '') + '</p>';
  }
  dA.onchange = function () { fillE(); drawA(); }; eA.onchange = function () { hi = null; drawA(); };
  mA.onchange = drawA; p0.onchange = drawA; p1.onchange = drawA; sA.onchange = drawA; kA.onchange = drawA;
  fillE(); if (QP.get('e') && eps(dA.value).indexOf(QP.get('e')) >= 0) eA.value = QP.get('e'); if (QP.get('c')) hi = QP.get('c');
  if (QP.get('k')) { kA.innerHTML = '<option value="' + QP.get('k') + '"></option>'; kA.value = QP.get('k'); }
  drawA(); var lk = document.getElementById('rlcA-link'); if (lk) copyLink(lk);

  })();
  if (document.getElementById('rlcB-d')) (function () {
  /* ---------- B : carte multicritère ---------- */
  var dB = document.getElementById('rlcB-d'), yB = document.getElementById('rlcB-y'), box = document.getElementById('rlcB-e'),
    lg2 = document.getElementById('rlcB-lg'), c2, on = null;
  opt(dB, Object.keys(R), R[QP.get('bd')] ? QP.get('bd') : '10 m / 18 m');
  opt(yB, YRS.slice().reverse().map(String), QP.get('by') || '2026');
  if (QP.get('be')) on = QP.get('be').split('|');
  function epsB() { return eps(dB.value).slice(0, 8); }
  function drawB() {
    var C = col(), d = dB.value, y = +yB.value, L = epsB();
    if (!on) on = L.slice(0, 3);
    on = on.filter(function (x) { return L.indexOf(x) >= 0; });
    setQ({ bd: dB.value, by: yB.value, be: on.join('|') });
    box.innerHTML = '';
    L.forEach(function (e) { var b = document.createElement('button'); b.type = 'button'; b.className = 'rlc-chip'; b.textContent = e; b.setAttribute('aria-pressed', on.indexOf(e) >= 0);
      b.onclick = function () { var i = on.indexOf(e); if (i >= 0) on.splice(i, 1); else on.push(e); drawB(); }; box.appendChild(b); });
    var ds = [], n = 0;
    L.forEach(function (e, i) {
      if (on.indexOf(e) < 0) return; var pts = [];
      Object.keys(R[d][e]).forEach(function (c) {
        var r = R[d][e][c].filter(function (r) { return r[0] === y; })[0];
        if (!r || !r[5] || !r[3] || r[7]) return;
        pts.push({ x: r[4], y: Math.round(r[3] / r[5] * 1000) / 10, r: Math.max(4, Math.sqrt(r[1]) * .9), c: c, t: r[1], q: r[2], rlc: r[3], mx: r[5] });
      });
      n += pts.length;
      ds.push({ label: e, data: pts, pointStyle: SHAPES[i], backgroundColor: hexA(COVE[i], .55), borderColor: COVE[i], borderWidth: 1 });
    });
    lg2.innerHTML = L.map(function (e, i) { return on.indexOf(e) >= 0 ? '<span><i style="background:' + COVE[i] + '"></i>' + e + '</span>' : ''; }).join('');
    document.getElementById('rlcB-0').hidden = n > 0;
    if (c2) c2.destroy();
    c2 = new Chart(document.getElementById('rlcB-g'), { type: 'bubble', data: { datasets: ds },
      options: { responsive: true, maintainAspectRatio: false, layout: { padding: 14 },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (i) { var p = i.raw;
          return [i.dataset.label + ' · ' + p.c, 'Ras le Cut ' + fmt(p.rlc) + ' (meilleur score aux CDF ' + fmt(p.mx) + ')', fmt(p.x, 4) + ' de qualifiés · ' + p.t + ' tireurs · quota ' + p.q]; } } } },
        scales: { x: { min: 0, max: 100, title: { display: true, text: 'Part de qualifiés aux régionaux', color: C.txt }, grid: { color: C.grid }, ticks: { color: C.txt, callback: function (v) { return v + ' %'; } } },
          y: { title: { display: true, text: 'Ras le Cut / meilleur score aux CDF', color: C.txt }, grid: { color: C.grid }, ticks: { color: C.txt, callback: function (v) { return v + ' %'; } } } } } });
  }
  dB.onchange = function () { on = null; drawB(); }; yB.onchange = drawB;
  drawB(); var lkb = document.getElementById('rlcB-link'); if (lkb) copyLink(lkb);
  })();
})();
