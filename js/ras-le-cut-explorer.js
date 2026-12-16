/* Ras le Cut : recherche multicritère dans les fichiers et les tableaux */
(function () {
  var R = window.RLC_DATA, LI = window.RLC_LIEUX || {}, FI = window.RLC_FICHIERS || {};
  var box = document.getElementById('rlcX'); if (!R || !box) return;
  var $ = function (id) { return document.getElementById(id); };
  var fD = $('rlcX-d'), fY = $('rlcX-y'), fE = $('rlcX-e'), fC = $('rlcX-c'), fQ = $('rlcX-q'), fMin = $('rlcX-min'), fMax = $('rlcX-max'), fF = $('rlcX-f'),
    out = $('rlcX-n'), files = $('rlcX-files'), tab = $('rlcX-t'), more = $('rlcX-more'), reset = $('rlcX-r'), go = $('rlcX-go'), launched = false;
  var CATL = { CG: 'Cadets garçons', CF: 'Cadettes', JG: 'Juniors garçons', JF: 'Juniors filles', S1: 'Seniors 1', D1: 'Dames 1', S2: 'Seniors 2', D2: 'Dames 2', S3: 'Seniors 3', D3: 'Dames 3',
    VA: 'Vétérans', VAS: 'VA seniors', VAD: 'VA dames', MG: 'Minimes garçons', MF: 'Minimes filles', BG: 'Benjamins garçons', BF: 'Benjamines', PG: 'Poussins garçons', PF: 'Poussines' };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var num = function (v, d) { return v == null ? '–' : String(Math.round(v * (d ? 10 : 10)) / 10).replace('.', ','); };
  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  /* table à plat */
  var ROWS = [];
  Object.keys(R).forEach(function (d) { Object.keys(R[d]).forEach(function (e) { Object.keys(R[d][e]).forEach(function (c) { R[d][e][c].forEach(function (r) {
    ROWS.push({ d: d, e: e, c: c, y: r[0], t: r[1], q: r[2], rlc: r[3], pq: r[4], mx: r[5], mn: r[6], f: r[7], pM: r[8], pm: r[9], rep: r[10], n: r[11], l: (LI[d] || {})[r[0]] || '' });
  }); }); }); });
  var yrs = []; ROWS.forEach(function (r) { if (yrs.indexOf(r.y) < 0) yrs.push(r.y); }); yrs.sort().reverse();
  var fill = function (sel, list, all) { var v = sel.value; sel.innerHTML = '<option value="">' + all + '</option>' + list.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join(''); if (list.indexOf(v) >= 0 || list.map(String).indexOf(v) >= 0) sel.value = v; };
  fill(fD, Object.keys(R), 'Toutes'); fill(fY, yrs, 'Toutes');
  function dep() {
    var rs = ROWS.filter(function (r) { return (!fD.value || r.d === fD.value) && (!fY.value || r.y === +fY.value); });
    var E = {}, C = {}; rs.forEach(function (r) { E[r.e] = 1; }); fill(fE, Object.keys(E).sort(function (a, b) { return a.localeCompare(b, 'fr'); }), 'Toutes');
    rs.filter(function (r) { return !fE.value || r.e === fE.value; }).forEach(function (r) { C[r.c] = 1; });
    var order = Object.keys(CATL); fill(fC, Object.keys(C).sort(function (a, b) { var i = order.indexOf(a), j = order.indexOf(b); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j) || a.localeCompare(b); }), 'Toutes');
  }
  var sortK = 'y', sortD = -1, lim = 60;
  var COLS = [['y', 'Saison'], ['l', 'Lieu'], ['e', 'Épreuve'], ['c', 'Cat.'], ['q', 'Quota'], ['t', 'Tireurs'], ['pM', 'Pts maxi'], ['pm', 'Pts mini'], ['rlc', 'Ras le Cut'], ['pq', '% qualif.'], ['rep', 'Repêchés'], ['n', 'Tireurs CDF'], ['mx', 'Maxi CDF'], ['mn', 'Mini CDF']];
  function run() {
    var q = norm(fQ.value.trim()), a = parseFloat(String(fMin.value).replace(',', '.')), b = parseFloat(String(fMax.value).replace(',', '.')), sel = fF.value;
    if (!launched || (!fD.value && !fY.value && !fE.value && !fC.value && !q && isNaN(a) && isNaN(b) && !sel)) {
      out.textContent = launched ? 'Choisissez au moins un critère, puis lancez la recherche.' : 'Choisissez vos critères, puis cliquez sur Rechercher.';
      files.innerHTML = ''; tab.innerHTML = ''; more.hidden = true; return;
    }
    var rs = ROWS.filter(function (r) {
      if (fD.value && r.d !== fD.value) return false; if (fY.value && r.y !== +fY.value) return false;
      if (fE.value && r.e !== fE.value) return false; if (fC.value && r.c !== fC.value) return false;
      if (q && norm(r.e + ' ' + r.l + ' ' + r.c + ' ' + (CATL[r.c] || '') + ' ' + r.d).indexOf(q) < 0) return false;
      if (!isNaN(a) && !(r.rlc >= a)) return false; if (!isNaN(b) && !(r.rlc <= b)) return false;
      if (sel === 'sel' && !(r.pq < 25)) return false; if (sel === 'ouv' && !(r.pq >= 75)) return false; if (sel === 'rep' && !(r.rep > 0)) return false;
      return true;
    });
    rs.sort(function (x, y) { var u = x[sortK], v = y[sortK]; if (u == null) return 1; if (v == null) return -1; return (typeof u === 'string' ? u.localeCompare(v, 'fr') : u - v) * sortD || y.y - x.y; });
    /* fichiers correspondants */
    var seen = {}, fl = [];
    rs.forEach(function (r) { var k = r.d + '|' + r.y; if (seen[k]) return; seen[k] = 1; var f = (FI[r.d] || {})[r.y]; if (f) fl.push({ d: r.d, y: r.y, f: f }); });
    fl.sort(function (a, b) { return b.y - a.y || a.d.localeCompare(b.d); });
    out.textContent = rs.length + ' ligne' + (rs.length > 1 ? 's' : '') + ' dans ' + fl.length + ' fichier' + (fl.length > 1 ? 's' : '');
    files.innerHTML = fl.slice(0, 24).map(function (x) { return '<a href="' + esc(x.f.u) + '" target="_blank" rel="noopener" data-file="1"><b>' + x.y + ' · ' + esc(x.d) + '</b><small>' + esc(x.f.t) + '.pdf</small></a>'; }).join('');
    var h = '<thead><tr>' + COLS.map(function (c) { return '<th scope="col"><button type="button" data-k="' + c[0] + '" aria-sort="' + (sortK === c[0] ? (sortD > 0 ? 'ascending' : 'descending') : 'none') + '">' + c[1] + (sortK === c[0] ? (sortD > 0 ? ' ▲' : ' ▼') : '') + '</button></th>'; }).join('') + '</tr></thead><tbody>';
    h += rs.slice(0, lim).map(function (r) {
      return '<tr' + (r.f ? ' class="fm" title="Format de match différent cette année-là"' : '') + '><td>' + r.y + '</td><td>' + esc(r.l) + '</td><td class="ep">' + esc(r.e) + '</td><td title="' + esc(CATL[r.c] || r.c) + '">' + r.c + '</td><td>' + r.q + '</td><td>' + r.t + '</td><td>' + num(r.pM) + '</td><td>' + num(r.pm) +
        '</td><td><b>' + num(r.rlc) + (r.f ? '*' : '') + '</b></td><td>' + (r.pq == null ? '–' : num(r.pq) + ' %') + '</td><td>' + (r.rep == null ? '–' : r.rep) + '</td><td>' + (r.n == null ? '–' : r.n) + '</td><td>' + num(r.mx) + '</td><td>' + num(r.mn) + '</td></tr>';
    }).join('');
    tab.innerHTML = h + '</tbody>';
    more.hidden = rs.length <= lim; more.textContent = 'Afficher ' + Math.min(rs.length - lim, 200) + ' lignes de plus (' + (rs.length - lim) + ' restantes)';
  }
  tab.addEventListener('click', function (ev) { var b = ev.target.closest('button[data-k]'); if (!b) return; var k = b.getAttribute('data-k'); if (sortK === k) sortD = -sortD; else { sortK = k; sortD = (k === 'l' || k === 'e' || k === 'c') ? 1 : -1; } run(); });
  more.onclick = function () { lim += 200; run(); };
  [fD, fY, fE].forEach(function (s) { s.onchange = function () { dep(); }; });
  go.onclick = function () { launched = true; lim = 60; run(); };
  [fQ, fMin, fMax].forEach(function (s) { s.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go.onclick(); } }; });
  reset.onclick = function () { [fD, fY, fE, fC, fF].forEach(function (s) { s.value = ''; }); fQ.value = fMin.value = fMax.value = ''; lim = 60; sortK = 'y'; sortD = -1; launched = false; dep(); run(); };
  dep(); run();
})();
