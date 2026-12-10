/* Activité des sites MonTirSportif : lit data/activite.json (mis à jour chaque nuit
   par une tâche GitHub depuis Google Analytics) et l'affiche dans #activite-sites. */
(function () {
  var box = document.getElementById('activite-sites');
  if (!box || !window.fetch) return;
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: ['Activité des sites', 'Visiteurs et pages vues sur les 30 derniers jours.', 'visiteurs', 'pages vues', 'Mis à jour le', 'par rapport aux 30 jours précédents', 'fr-FR'],
    en: ['Site activity', 'Visitors and page views over the last 30 days.', 'visitors', 'page views', 'Updated on', 'compared with the previous 30 days', 'en-GB'],
    de: ['Aktivität der Websites', 'Besucher und Seitenaufrufe der letzten 30 Tage.', 'Besucher', 'Seitenaufrufe', 'Aktualisiert am', 'gegenüber den 30 Tagen davor', 'de-DE'],
    es: ['Actividad de los sitios', 'Visitantes y páginas vistas en los últimos 30 días.', 'visitantes', 'páginas vistas', 'Actualizado el', 'respecto a los 30 días anteriores', 'es-ES'],
    it: ['Attività dei siti', 'Visitatori e pagine viste negli ultimi 30 giorni.', 'visitatori', 'pagine viste', 'Aggiornato il', 'rispetto ai 30 giorni precedenti', 'it-IT'],
    pt: ['Atividade dos sites', 'Visitantes e páginas vistas nos últimos 30 dias.', 'visitantes', 'páginas vistas', 'Atualizado em', 'em relação aos 30 dias anteriores', 'pt-PT']
  }[lang] || null;
  var t = T || ['Activité des sites', 'Visiteurs et pages vues sur les 30 derniers jours.', 'visiteurs', 'pages vues', 'Mis à jour le', 'par rapport aux 30 jours précédents', 'fr-FR'];
  var N = {
    pistol: ['Pistolet', 'Pistol', 'Pistole', 'Pistola', 'Pistola', 'Pistola'],
    prep: ['Préparation', 'Preparation', 'Vorbereitung', 'Preparación', 'Preparazione', 'Preparação'],
    sq: ['SQ Air', 'SQ Air', 'SQ Air', 'SQ Air', 'SQ Air', 'SQ Air'],
    rifle: ['Carabine', 'Rifle', 'Gewehr', 'Carabina', 'Carabina', 'Carabina'],
    edt: ['École de tir', 'Shooting school', 'Schießschule', 'Escuela de tiro', 'Scuola di tiro', 'Escola de tiro'],
    tar: ['TAR', 'TAR', 'TAR', 'TAR', 'TAR', 'TAR'],
    actu: ['Actu', 'News', 'News', 'Noticias', 'Notizie', 'Notícias'],
    thot: ['Thot', 'Thot', 'Thot', 'Thot', 'Thot', 'Thot'],
    club: ['Club', 'Club', 'Verein', 'Club', 'Club', 'Clube'],
    handi: ['Handi', 'Para shooting', 'Para-Schießen', 'Para-tiro', 'Para-tiro', 'Para-tiro']
  };
  var li = ['fr', 'en', 'de', 'es', 'it', 'pt'].indexOf(lang); if (li < 0) li = 0;
  var fmt = function (n) { return n == null ? '–' : n.toLocaleString(t[6]); };
  var jour = new Date().toISOString().slice(0, 10);
  fetch('/data/activite.json?d=' + jour, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var sites = (d.sites || []).filter(function (s) { return s.vues > 0; }).sort(function (a, b) { return b.vues - a.vues; });
    if (!sites.length) return;
    var max = sites[0].vues;
    var h = '<h3>' + t[0] + '</h3><p class="act-sub">' + t[1] + '</p><ul class="act-list">';
    sites.forEach(function (s) {
      var nom = (N[s.site] || [s.site])[li] || s.site;
      var pc = Math.max(3, Math.round(100 * Math.sqrt(s.vues / max)));
      var tr = '';
      if (s.vues_prec) {
        var e = Math.round(100 * (s.vues - s.vues_prec) / s.vues_prec);
        tr = '<span class="act-tr ' + (e >= 0 ? 'up' : 'down') + '" title="' + t[5] + '">' + (e >= 0 ? '▲ +' : '▼ ') + e + ' %</span>';
      }
      h += '<li><a href="' + s.adresse + '" target="_blank" rel="noopener">' + nom + '</a>' +
        '<span class="act-bar"><i style="width:' + pc + '%"></i></span>' +
        '<span class="act-n">' + (s.visiteurs != null ? '<b>' + fmt(s.visiteurs) + '</b> ' + t[2] + ' · ' : '') + fmt(s.vues) + ' ' + t[3] + ' ' + tr + '</span></li>';
    });
    var dm = new Date(d.maj + 'T12:00:00');
    h += '</ul><p class="act-maj">' + t[4] + ' ' + dm.toLocaleDateString(t[6], { day: 'numeric', month: 'long', year: 'numeric' }) + ' · Google Analytics</p>';
    box.innerHTML = h; box.hidden = false;
  }).catch(function () {});
  var st = document.createElement('style');
  st.textContent = '#activite-sites{margin-top:1.2rem;background:var(--card,#fff);border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem 1.1rem}' +
    '#activite-sites h3{margin:0 0 .2rem}.act-sub,.act-maj{color:var(--mut,#5a6676);font-size:.85rem;margin:.2rem 0 .6rem}' +
    '.act-list{list-style:none;margin:0;padding:0}.act-list li{display:grid;grid-template-columns:8.5rem 1fr;gap:.15rem .7rem;align-items:center;padding:.45rem 0;border-top:1px solid var(--line,#d3d9e1)}' +
    '.act-list a{font-weight:600;text-decoration:none}.act-bar{height:.55rem;background:var(--bg2,#f4f6f8);border-radius:99px;overflow:hidden}.act-bar i{display:block;height:100%;background:var(--acc,#e0601f);border-radius:99px}' +
    '.act-n{grid-column:2;font-size:.82rem;color:var(--mut,#5a6676)}.act-tr{font-weight:600;margin-left:.3rem}.act-tr.up{color:#3d8f2a}.act-tr.down{color:#b23a2a}' +
    '@media(max-width:480px){.act-list li{grid-template-columns:6.5rem 1fr}}';
  document.head.appendChild(st);
})();
