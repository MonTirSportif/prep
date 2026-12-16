/* Ras le Cut : « Mon objectif de qualification » */
(function () {
  var R = window.RLC_DATA, box = document.getElementById('rlcO'); if (!R || !box) return;
  var $ = function (id) { return document.getElementById(id); };
  var fD = $('rlcO-d'), fE = $('rlcO-e'), fC = $('rlcO-c'), fS = $('rlcO-s'), go = $('rlcO-go'), out = $('rlcO-out'), err = $('rlcO-err');
  var CATL = window.RLC_CATL || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (v) { return v == null ? '–' : String(Math.round(v * 10) / 10).replace('.', ','); };
  var sgn = function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v)); };
  var opt = function (sel, list, val, lab) { sel.innerHTML = ''; list.forEach(function (x) { var o = new Option(lab ? lab(x) : x, x); if (x === val) o.selected = true; sel.add(o); }); };
  var P = new URLSearchParams(location.search);
  var eps = function (d) { return Object.keys(R[d]).sort(function (a, b) { return a.localeCompare(b, 'fr'); }); };
  var PREF = ['Pistolet 10M', 'Carabine 10M', 'Pistolet 25M'];
  function fillE(v) { var L = eps(fD.value); opt(fE, L, v && L.indexOf(v) >= 0 ? v : (PREF.filter(function (x) { return L.indexOf(x) >= 0; })[0] || L[0])); fillC(); }
  function fillC(v) { var K = Object.keys(R[fD.value][fE.value]); opt(fC, K, v && K.indexOf(v) >= 0 ? v : (K.indexOf('S1') >= 0 ? 'S1' : K[0]), function (c) { return c + (CATL[c] ? ' · ' + CATL[c] : ''); }); }
  opt(fD, Object.keys(R), R[P.get('od')] ? P.get('od') : '10 m / 18 m');
  fillE(P.get('oe')); if (P.get('oc')) fillC(P.get('oc'));
  if (P.get('os')) fS.value = P.get('os');
  fD.onchange = function () { fillE(); }; fE.onchange = function () { fillC(); };
  function trend(vals) {
    var v = vals.slice(-5); if (v.length < 3) return null;
    var n = v.length, mx = (n - 1) / 2, my = v.reduce(function (a, b) { return a + b; }, 0) / n, num = 0, den = 0;
    v.forEach(function (y, i) { num += (i - mx) * (y - my); den += (i - mx) * (i - mx); });
    var sl = num / den, c = my + sl * (n - mx), res = Math.sqrt(v.reduce(function (a, y, i) { var e = y - (my + sl * (i - mx)); return a + e * e; }, 0) / n);
    var w = Math.max(res, Math.abs(sl), 1); return [c - w, c + w];
  }
  window.RLC_TREND = trend;
  go.onclick = function () {
    var s = parseFloat(String(fS.value).replace(',', '.'));
    if (isNaN(s) || s <= 0) { err.textContent = 'Entrez votre moyenne en match, par exemple 548 ou 598,5.'; err.hidden = false; fS.focus(); return; }
    err.hidden = true;
    var rows = R[fD.value][fE.value][fC.value].filter(function (r) { return !r[7] && r[3] != null; });
    if (!rows.length) { out.innerHTML = '<p>Pas de Ras le Cut connu pour ce choix.</p>'; return; }
    var ok = rows.filter(function (r) { return s >= r[3]; }).length, last = rows[rows.length - 1], tr = trend(rows.map(function (r) { return r[3]; }));
    var h = '<p class="rlc-big">Avec <b>' + fmt(s) + '</b> en ' + esc(fC.value) + ' · ' + esc(fE.value) + ', vous auriez été qualifié <b>' + ok + ' saison' + (ok > 1 ? 's' : '') + ' sur ' + rows.length + '</b>.</p><ul class="check">';
    var d1 = s - last[3];
    h += '<li>Ras le Cut ' + last[0] + ' : ' + fmt(last[3]) + ', soit <b class="' + (d1 >= 0 ? 'ok' : 'ko') + '">' + sgn(d1) + ' point' + (Math.abs(d1) >= 2 ? 's' : '') + '</b> ' + (d1 >= 0 ? 'd’avance' : 'à gagner') + '.</li>';
    if (last[12] != null) { var d2 = s - last[12]; h += '<li>Score du dernier repêché en ' + last[0] + ' : ' + fmt(last[12]) + ' (' + sgn(d2) + '). Les repêchages peuvent ouvrir quelques places de plus, sans garantie.</li>'; }
    if (last[6] != null) h += '<li>Aux championnats de France ' + last[0] + ', les scores allaient de ' + fmt(last[6]) + ' à ' + fmt(last[5]) + '.</li>';
    if (tr) h += '<li>Tendance pour la saison suivante : un Ras le Cut entre <b>' + fmt(Math.round(tr[0])) + '</b> et <b>' + fmt(Math.round(tr[1])) + '</b> (d’après les ' + Math.min(5, rows.length) + ' dernières saisons ; tendance, pas une prévision).</li>';
    h += '</ul><div class="rlc-tw"><table class="rlc-t"><thead><tr><th scope="col">Saison</th><th scope="col">Quota</th><th scope="col">Tireurs</th><th scope="col">Ras le Cut</th><th scope="col">Votre écart</th><th scope="col">Qualifié ?</th></tr></thead><tbody>';
    rows.slice().reverse().forEach(function (r) { var d = s - r[3]; h += '<tr><th scope="row">' + r[0] + '</th><td>' + r[2] + '</td><td>' + r[1] + '</td><td>' + fmt(r[3]) + '</td><td class="' + (d >= 0 ? 'ok' : 'ko') + '">' + sgn(d) + '</td><td>' + (d >= 0 ? '✓ oui' : '✗ non') + '</td></tr>'; });
    h += '</tbody></table></div><p class="rlc-note">Calcul fait d’après les Ras le Cut 2018-2026 ; les saisons au format différent (moins de plombs) sont écartées. <a href="ras-le-cut-historique.html?d=' + encodeURIComponent(fD.value) + '&e=' + encodeURIComponent(fE.value) + '&c=' + encodeURIComponent(fC.value) + '">Voir l’historique de cette catégorie</a>.</p>';
    out.innerHTML = h;
    var q = new URLSearchParams({ od: fD.value, oe: fE.value, oc: fC.value, os: fS.value }); history.replaceState(null, '', '?' + q + '#rlc-objectif');
  };
  fS.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go.onclick(); } };
  fS.oninput = function () { err.hidden = true; };
  if (P.get('os')) go.onclick();
})();
