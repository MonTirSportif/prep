/* Ras le Cut : sélection multicritère des fichiers de statistiques */
(function () {
  var S = window.RLC_STATS, box = document.getElementById('rlcS'); if (!S || !box) return;
  var $ = function (id) { return document.getElementById(id); };
  var fY = $('rlcS-y'), fD = $('rlcS-d'), fT = $('rlcS-t'), fQ = $('rlcS-q'), go = $('rlcS-go'), reset = $('rlcS-r'), out = $('rlcS-n'), list = $('rlcS-l'), launched = false;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var uniq = function (i) { var o = []; S.forEach(function (r) { if (o.indexOf(r[i]) < 0) o.push(r[i]); }); return o; };
  var fill = function (sel, vals) { sel.innerHTML = '<option value="">Toutes</option>' + vals.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join(''); };
  fill(fY, uniq(0).sort().reverse()); fill(fD, uniq(1)); fill(fT, uniq(2).sort(function (a, b) { return a.localeCompare(b, 'fr'); }));
  function run() {
    var q = norm(fQ.value.trim());
    if (!launched || (!fY.value && !fD.value && !fT.value && !q)) {
      out.textContent = launched ? 'Choisissez au moins un critère, puis lancez la recherche.' : 'Choisissez vos critères, puis cliquez sur Rechercher.';
      list.innerHTML = ''; if (!launched) { var q0 = new URLSearchParams(location.search); ['sy', 'sd', 'st', 'sq'].forEach(function (k) { q0.delete(k); }); history.replaceState(null, '', (q0.toString() ? '?' + q0 : location.pathname) + location.hash); } return;
    }
    var rs = S.filter(function (r) {
      return (!fY.value || r[0] === +fY.value) && (!fD.value || r[1] === fD.value) && (!fT.value || r[2] === fT.value) && (!q || norm(r[3] + ' ' + r[1] + ' ' + r[2]).indexOf(q) >= 0);
    }).sort(function (a, b) { return b[0] - a[0] || a[1].localeCompare(b[1], 'fr') || a[2].localeCompare(b[2], 'fr') || a[3].localeCompare(b[3], 'fr'); });
    var qq = new URLSearchParams(location.search); [['sy', fY], ['sd', fD], ['st', fT], ['sq', fQ]].forEach(function (p) { if (p[1].value) qq.set(p[0], p[1].value); else qq.delete(p[0]); }); history.replaceState(null, '', '?' + qq + '#rlc-stats-recherche');
    out.textContent = rs.length ? rs.length + ' fichier' + (rs.length > 1 ? 's' : '') : 'Aucun fichier ne répond à ces critères.';
    var h = '', g = '';
    rs.forEach(function (r) {
      var k = r[0] + ' · ' + r[1];
      if (k !== g) { h += (g ? '</ul>' : '') + '<h3>' + esc(k) + '</h3><ul class="rlc-l">'; g = k; }
      h += '<li><a href="' + esc(r[4]) + '" target="_blank" rel="noopener" data-file="1">' + esc(r[3]) + '</a> <small>' + esc(r[2]) + '</small></li>';
    });
    list.innerHTML = h + (g ? '</ul>' : '');
  }
  [fY, fD, fT].forEach(function (s) { s.onchange = function () {}; });
  go.onclick = function () { launched = true; run(); };
  fQ.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); go.onclick(); } };
  reset.onclick = function () { fY.value = fD.value = fT.value = ''; fQ.value = ''; launched = false; run(); };
  var QP = new URLSearchParams(location.search);
  [['sy', fY], ['sd', fD], ['st', fT], ['sq', fQ]].forEach(function (p) { if (QP.get(p[0])) { p[1].value = QP.get(p[0]); launched = true; } });
  run();
})();
