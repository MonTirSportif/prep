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
  var MET = { 3: 'Ras le Cut', 1: 'Nombre de tireurs aux régionaux', 4: '% de qualifiés' };
  var fmt = function (v, m) { if (v == null) return '–'; if (m === 4) return v.toFixed(1).replace('.', ',') + ' %'; return String(Math.round(v * 10) / 10).replace('.', ','); };
  var opt = function (sel, list, val) { sel.innerHTML = ''; list.forEach(function (x) { var o = new Option(x, x); if (x === val) o.selected = true; sel.add(o); }); };
  var hexA = function (h, a) { var n = parseInt(h.replace('#', ''), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };

  /* ---------- A : historique ---------- */
  var dA = document.getElementById('rlcA-d'), eA = document.getElementById('rlcA-e'), mA = document.getElementById('rlcA-m'),
    cats = document.getElementById('rlcA-c'), lg1 = document.getElementById('rlcA-lg'), hm = document.getElementById('rlcA-t'), c1, hi = null;
  opt(dA, Object.keys(R), '10 m / 18 m');
  function eps(d) { return Object.keys(R[d]).sort(function (a, b) { return Object.keys(R[d][b]).length - Object.keys(R[d][a]).length || a.localeCompare(b); }); }
  function fillE() { var L = eps(dA.value); opt(eA, L, L.indexOf('Pistolet 10M') >= 0 ? 'Pistolet 10M' : L[0]); hi = null; }
  function cells(rows, m) { return YRS.map(function (y) { var r = rows.filter(function (r) { return r[0] === y; })[0]; return r ? { v: r[m], f: r[7] } : null; }); }
  function drawA() {
    var C = col(), E = R[dA.value][eA.value], m = +mA.value, K = Object.keys(E);
    if (K.indexOf(hi) < 0) hi = K.indexOf('S1') >= 0 ? 'S1' : K[0];
    cats.innerHTML = '';
    K.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'rlc-chip'; b.textContent = c; b.setAttribute('aria-pressed', c === hi); b.onclick = function () { hi = c; drawA(); }; cats.appendChild(b); });
    var val = function (x) { return x && !x.f ? x.v : null; }, ds = [];
    if (m === 3) {
      var rows = E[hi];
      ds.push({ label: 'CDF maxi', data: cells(rows, 5).map(val), borderColor: 'transparent', pointRadius: 0, fill: '+1', backgroundColor: hexA(C.acc, .14), spanGaps: true, order: 5 });
      ds.push({ label: 'CDF mini', data: cells(rows, 6).map(val), borderColor: 'transparent', pointRadius: 0, fill: false, spanGaps: true, order: 5 });
    }
    K.filter(function (c) { return c !== hi; }).forEach(function (c) { ds.push({ label: c, data: cells(E[c], m).map(val), borderColor: C.gray, borderWidth: 1.5, pointRadius: 0, spanGaps: true, order: 3 }); });
    ds.push({ label: hi, data: cells(E[hi], m).map(val), borderColor: C.acc, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: C.acc, pointBorderColor: C.surf, pointBorderWidth: 2, spanGaps: true, order: 1 });
    lg1.innerHTML = '<span><i style="background:' + C.acc + '"></i>' + hi + '</span><span><i style="background:' + C.gray + ';height:3px"></i>autres catégories</span>' +
      (m === 3 ? '<span><i style="background:' + hexA(C.acc, .3) + '"></i>score mini – maxi aux championnats de France (' + hi + ')</span>' : '');
    if (c1) c1.destroy();
    c1 = new Chart(document.getElementById('rlcA-g'), { type: 'line', data: { labels: YRS.map(String), datasets: ds },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { itemSort: function (a, b) { return (b.raw || 0) - (a.raw || 0); }, callbacks: { label: function (i) { return i.dataset.label + ' : ' + fmt(i.raw, m); } } } },
        scales: { x: { grid: { display: false }, ticks: { color: C.txt } }, y: { grid: { color: C.grid }, ticks: { color: C.txt, callback: function (v) { return m === 4 ? v + ' %' : v; } } } } } });
    var h = '<thead><tr><th scope="col">Cat.</th>' + YRS.map(function (y) { return '<th scope="col">' + y + '</th>'; }).join('') + '</tr></thead><tbody>', note = false;
    K.forEach(function (c) {
      var v = cells(E[c], m), ok = v.filter(function (x) { return x && x.v != null && !x.f; }).map(function (x) { return x.v; }),
        lo = Math.min.apply(null, ok), up = Math.max.apply(null, ok);
      h += '<tr' + (c === hi ? ' class="on"' : '') + '><th scope="row">' + c + '</th>' + v.map(function (x) {
        if (!x || x.v == null) return '<td class="nd">–</td>';
        if (x.f) { note = true; return '<td class="fm" title="Format de match différent cette année-là">' + fmt(x.v, m).replace(' %', '') + '*</td>'; }
        var t = up > lo ? (x.v - lo) / (up - lo) : .5;
        return '<td style="background:' + hexA(C.acc, (.06 + t * .42).toFixed(2)) + '">' + fmt(x.v, m).replace(' %', '') + '</td>';
      }).join('') + '</tr>';
    });
    hm.innerHTML = h + '</tbody>';
    document.getElementById('rlcA-n').hidden = !note;
  }
  dA.onchange = function () { fillE(); drawA(); }; eA.onchange = function () { hi = null; drawA(); }; mA.onchange = drawA;
  fillE(); drawA();

  /* ---------- B : carte multicritère ---------- */
  var dB = document.getElementById('rlcB-d'), yB = document.getElementById('rlcB-y'), box = document.getElementById('rlcB-e'),
    lg2 = document.getElementById('rlcB-lg'), c2, on = null;
  opt(dB, Object.keys(R), '10 m / 18 m');
  opt(yB, YRS.slice().reverse().map(String), '2026');
  function epsB() { return eps(dB.value).slice(0, 8); }
  function drawB() {
    var C = col(), d = dB.value, y = +yB.value, L = epsB();
    if (!on) on = L.slice(0, 3);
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
  drawB();
})();
