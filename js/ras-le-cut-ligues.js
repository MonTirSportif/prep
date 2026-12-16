/* Ras le Cut : « Ma ligue » (inscriptions aux championnats de France après les régionaux, défections, repêchages) */
(function () {
  var G = window.RLC_LIGUES, box = document.getElementById('rlcL'); if (!G || !box) return;
  var $ = function (id) { return document.getElementById(id); };
  var fL = $('rlcL-l'), fD = $('rlcL-d'), fY = $('rlcL-y'), out = $('rlcL-out');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pc = function (a, b) { return b ? (Math.round(a / b * 1000) / 10).toString().replace('.', ',') + ' %' : '–'; };
  var nice = function (l) { return l.toLowerCase().replace(/(^|[\s\-\/'])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/\bDe\b/g, 'de').replace(/\bLa\b(?!\s)/g, 'La'); };
  var years = []; G.r.forEach(function (r) { if (years.indexOf(r[0]) < 0) years.push(r[0]); }); years.sort().reverse();
  var QP = new URLSearchParams(location.search);
  fL.innerHTML = '<option value="">Choisissez votre ligue</option>' + G.l.map(function (l, i) { return '<option value="' + i + '">' + esc(nice(l)) + '</option>'; }).join('');
  fD.innerHTML = '<option value="">Toutes</option>' + G.d.map(function (d, i) { return G.r.some(function (r) { return r[1] === i; }) ? '<option value="' + i + '">' + esc(d) + '</option>' : ''; }).join('');
  fY.innerHTML = years.map(function (y) { return '<option>' + y + '</option>'; }).join('');
  if (QP.get('lg') != null && G.l[+QP.get('lg')]) fL.value = QP.get('lg'); if (QP.get('ld')) fD.value = QP.get('ld'); if (QP.get('ly')) fY.value = QP.get('ly');
  function tot(rows) { var t = [0, 0, 0]; rows.forEach(function (r) { t[0] += r[4]; t[1] += r[5]; t[2] += r[6]; }); return t; }
  function draw() {
    var q = new URLSearchParams(location.search); ['lg', 'ld', 'ly'].forEach(function (k) { q.delete(k); });
    if (fL.value === '') { out.innerHTML = '<p class="rlc-count">Choisissez votre ligue pour voir ses chiffres.</p>'; history.replaceState(null, '', (q.toString() ? '?' + q : location.pathname) + location.hash); return; }
    q.set('lg', fL.value); if (fD.value) q.set('ld', fD.value); q.set('ly', fY.value); history.replaceState(null, '', '?' + q + '#rlc-ma-ligue');
    var L = +fL.value, D = fD.value === '' ? null : +fD.value, Y = +fY.value;
    var inD = function (r) { return D == null || r[1] === D; };
    var mine = G.r.filter(function (r) { return r[2] === L && r[0] === Y && inD(r); });
    /* rang parmi les ligues */
    var byL = {}; G.r.forEach(function (r) { if (r[0] === Y && inD(r)) byL[r[2]] = (byL[r[2]] || 0) + r[4]; });
    var rank = Object.keys(byL).sort(function (a, b) { return byL[b] - byL[a]; }), pos = rank.indexOf(String(L)) + 1, all = 0; Object.keys(byL).forEach(function (k) { all += byL[k]; });
    var t = tot(mine);
    var h = '<div class="rlc-kpi"><div><b>' + t[0] + '</b><span>inscrits aux championnats de France après les régionaux</span></div><div><b>' + (pos || '–') + '<small>/' + rank.length + '</small></b><span>rang parmi les ligues (' + pc(t[0], all) + ' des inscrits)</span></div>' +
      '<div><b>' + t[1] + '</b><span>défections après les régionaux (' + pc(t[1], t[0] + t[1]) + ')</span></div><div><b>' + t[2] + '</b><span>repêchages</span></div></div>';
    /* évolution */
    h += '<h3>Évolution · ' + esc(nice(G.l[L])) + (D == null ? '' : ' · ' + esc(G.d[D])) + '</h3><div class="rlc-tw"><table class="rlc-t"><thead><tr><th scope="col">Saison</th><th scope="col">Inscrits</th><th scope="col">Défections</th><th scope="col">Repêchages</th><th scope="col">Part des inscrits nationaux</th></tr></thead><tbody>';
    years.slice().reverse().forEach(function (y) {
      var rs = G.r.filter(function (r) { return r[2] === L && r[0] === y && inD(r); }), tt = tot(rs), al = 0; G.r.forEach(function (r) { if (r[0] === y && inD(r)) al += r[4]; });
      h += '<tr' + (y === Y ? ' class="on"' : '') + '><th scope="row">' + y + '</th><td>' + tt[0] + '</td><td>' + tt[1] + '</td><td>' + tt[2] + '</td><td>' + pc(tt[0], al) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    /* par épreuve */
    var ep = {}; mine.forEach(function (r) { var k = G.d[r[1]] + ' · ' + G.e[r[3]]; ep[k] = ep[k] || [0, 0, 0]; ep[k][0] += r[4]; ep[k][1] += r[5]; ep[k][2] += r[6]; });
    var ks = Object.keys(ep).sort(function (a, b) { return ep[b][0] - ep[a][0]; }), mx = ks.length ? ep[ks[0]][0] || 1 : 1;
    h += '<h3>Par épreuve · saison ' + Y + '</h3>';
    if (!ks.length) h += '<p>Aucun inscrit de cette ligue pour ce choix.</p>';
    else {
      h += '<div class="rlc-tw"><table class="rlc-t rlc-lt"><thead><tr><th scope="col">Épreuve</th><th scope="col">Inscrits</th><th scope="col">Défections</th><th scope="col">Repêchages</th></tr></thead><tbody>';
      var full = box.getAttribute('data-all') === '1';
      ks.slice(0, full ? ks.length : 15).forEach(function (k) { var v = ep[k]; h += '<tr><th scope="row">' + esc(D == null ? k : k.split(' · ').slice(1).join(' · ')) + '</th><td><span class="bar" style="width:' + Math.max(2, Math.round(v[0] / mx * 100)) + '%"></span>' + v[0] + '</td><td>' + v[1] + '</td><td>' + v[2] + '</td></tr>'; });
      h += '</tbody></table></div>' + (ks.length > 15 ? '<button type="button" class="rlc-chip" id="rlcL-all">' + (full ? 'Ne montrer que les 15 premières épreuves' : 'Afficher les ' + ks.length + ' épreuves') + '</button>' : '');
    }
    out.innerHTML = h + '<p class="rlc-note">Source : fichiers « Statistiques participation par ligue » de Daniel Guillot et Pascal Pietrantoni, saisons ' + years[years.length - 1] + ' à ' + years[0] + '.</p>';
  }
  out.addEventListener('click', function (ev) { if (ev.target.id === 'rlcL-all') { box.setAttribute('data-all', box.getAttribute('data-all') === '1' ? '0' : '1'); draw(); } });
  fL.onchange = fD.onchange = fY.onchange = function () { box.setAttribute('data-all', '0'); draw(); };
  draw();
})();
