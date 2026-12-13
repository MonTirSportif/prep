/* Activité des sites MonTirSportif : tableau des pages vues par site (lignes) et par langue (colonnes).
   Données : https://prep.montirsportif.com/data/activite.json, mises à jour chaque nuit par une tâche
   GitHub depuis Google Analytics. S'affiche dans #activite-sites et dans tout élément [data-mts-activite]
   (le pied de page commun de tous les sites en contient un).
   Les sites historiques (montirsportif.fr, montirsportif.com, entrainement.montirsportif.fr : "groupe": "historique") ne s'affichent
   que dans les éléments portant l'attribut data-historiques : en tête du tableau, sous leur propre intertitre. */
(function () {
  var URL_DATA = 'https://prep.montirsportif.com/data/activite.json';
  var lang = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
  var T = {
    fr: ['Activité des sites', 'Pages vues sur les {j} derniers jours, par site et par langue des pages.', 'Site', 'Visiteurs', 'Total', 'Mis à jour le', 'fr-FR', 'Ensemble', 'Sites historiques', 'Sites actuels'],
    en: ['Site activity', 'Page views over the last {j} days, by site and page language.', 'Site', 'Visitors', 'Total', 'Updated on', 'en-GB', 'All sites', 'Original sites', 'Current sites'],
    de: ['Aktivität der Websites', 'Seitenaufrufe der letzten {j} Tage, nach Website und Sprache der Seiten.', 'Website', 'Besucher', 'Gesamt', 'Aktualisiert am', 'de-DE', 'Alle', 'Ursprüngliche Websites', 'Aktuelle Websites'],
    es: ['Actividad de los sitios', 'Páginas vistas en los últimos {j} días, por sitio e idioma de las páginas.', 'Sitio', 'Visitantes', 'Total', 'Actualizado el', 'es-ES', 'Todos', 'Sitios originales', 'Sitios actuales'],
    it: ['Attività dei siti', 'Pagine viste negli ultimi {j} giorni, per sito e lingua delle pagine.', 'Sito', 'Visitatori', 'Totale', 'Aggiornato il', 'it-IT', 'Tutti', 'Siti originali', 'Siti attuali'],
    pt: ['Atividade dos sites', 'Páginas vistas nos últimos {j} dias, por site e idioma das páginas.', 'Site', 'Visitantes', 'Total', 'Atualizado em', 'pt-PT', 'Todos', 'Sites originais', 'Sites atuais']
  };
  var t = T[lang] || T.fr;
  var li = ['fr', 'en', 'de', 'es', 'it', 'pt'].indexOf(lang); if (li < 0) li = 0;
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
    handi: ['Handi', 'Para shooting', 'Para-Schießen', 'Para-tiro', 'Para-tiro', 'Para-tiro'],
    guide: ['Guide', 'Guide', 'Wegweiser', 'Guía', 'Guida', 'Guia'],
    mtsfr: ['MonTirSportif.fr', 'MonTirSportif.fr', 'MonTirSportif.fr', 'MonTirSportif.fr', 'MonTirSportif.fr', 'MonTirSportif.fr'],
    mtscom: ['MonTirSportif.com', 'MonTirSportif.com', 'MonTirSportif.com', 'MonTirSportif.com', 'MonTirSportif.com', 'MonTirSportif.com'],
    mtsentr: ['Entrainement.MonTirSportif.fr', 'Entrainement.MonTirSportif.fr', 'Entrainement.MonTirSportif.fr', 'Entrainement.MonTirSportif.fr', 'Entrainement.MonTirSportif.fr', 'Entrainement.MonTirSportif.fr']
  };
  var LANGS = ['fr', 'en', 'de', 'es', 'it', 'pt'];
  var fmt = function (n) { return n == null ? '–' : (n === 0 ? '·' : n.toLocaleString(t[6])); };
  var data = null, chargement = null;

  function style() {
    if (document.getElementById('mts-act-css')) return;
    var st = document.createElement('style'); st.id = 'mts-act-css';
    st.textContent =
      '.mts-act{margin-top:1.2rem;background:var(--card,#fff);border:1px solid var(--line,#d3d9e1);border-radius:14px;padding:1rem 1.1rem;text-align:left;color:var(--txt,#1b2430)}' +
      '.mts-act h3{margin:0 0 .2rem;font-size:1.15rem}.mts-act .act-sub,.mts-act .act-maj{color:var(--mut,#5a6676);font-size:.82rem;margin:.2rem 0 .6rem}' +
      '.mts-act .act-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
      '.mts-act table{border-collapse:collapse;width:100%;font-size:.85rem;font-variant-numeric:tabular-nums}' +
      '.mts-act th,.mts-act td{padding:.35rem .45rem;text-align:right;border-top:1px solid var(--line,#d3d9e1);white-space:nowrap}' +
      '.mts-act th:first-child,.mts-act td:first-child{text-align:left;position:sticky;left:0;background:var(--card,#fff)}' +
      '.mts-act thead th{border-top:0;color:var(--mut,#5a6676);font-weight:600;font-size:.78rem}' +
      '.mts-act td.tot,.mts-act th.tot{font-weight:700}.mts-act td.vis{color:var(--mut,#5a6676)}' +
      '.mts-act tbody tr.act-grp:first-child th{border-top:0;padding-top:.35rem}.mts-act tr.act-grp th{text-align:left;border-top:2px solid var(--line,#d3d9e1);padding-top:.6rem;color:var(--mut,#5a6676);font-weight:600;font-size:.78rem}' +
      '.mts-act tfoot td{border-top:2px solid var(--line,#d3d9e1);font-weight:700}' +
      '.mts-act td a{font-weight:600;text-decoration:none;color:var(--acc,#e0601f)}' +
      '.mts-act td i{display:block;height:3px;margin-top:3px;background:var(--acc,#e0601f);border-radius:9px;opacity:.55}';
    document.head.appendChild(st);
  }

  function html(d, hist) {
    var tri = function (a, b) { return b.vues - a.vues; };
    var tous = (d.sites || []).filter(function (s) { return s.vues > 0; });
    var sites = tous.filter(function (s) { return s.groupe !== 'historique'; }).sort(tri);
    var anciens = hist ? tous.filter(function (s) { return s.groupe === 'historique'; }).sort(tri) : [];
    var lignes = sites.concat(anciens);
    if (!lignes.length) return '';
    var max = Math.max.apply(null, lignes.map(function (s) { return s.vues; })), tot = { vis: 0, vues: 0 }, aLangues = lignes.some(function (s) { return s.langues; });
    LANGS.forEach(function (l) { tot[l] = 0; });
    var h = '<h3>' + t[0] + '</h3><p class="act-sub">' + t[1].replace('{j}', d.jours || 30) + '</p><div class="act-wrap"><table><thead><tr><th>' + t[2] + '</th><th>' + t[3] + '</th>';
    if (aLangues) LANGS.forEach(function (l) { h += '<th>' + l.toUpperCase() + '</th>'; });
    h += '<th class="tot">' + t[4] + '</th></tr></thead><tbody>';
    var ligne = function (s) {
      var nom = (N[s.site] || [s.site])[li] || s.site;
      h += '<tr><td><a href="' + s.adresse + '" target="_blank" rel="noopener">' + nom + '</a><i style="width:' + Math.max(4, Math.round(100 * Math.sqrt(s.vues / max))) + '%"></i></td>' +
        '<td class="vis">' + fmt(s.visiteurs) + '</td>';
      if (aLangues) LANGS.forEach(function (l) { var v = s.langues ? s.langues[l] : null; h += '<td>' + fmt(v) + '</td>'; if (v) tot[l] += v; });
      h += '<td class="tot">' + fmt(s.vues) + '</td></tr>';
      tot.vues += s.vues; if (s.visiteurs) tot.vis += s.visiteurs;
    };
    var grp = function (txt) { h += '<tr class="act-grp"><th colspan="' + (3 + (aLangues ? LANGS.length : 0)) + '">' + txt + '</th></tr>'; };
    if (anciens.length) {  /* sites historiques en premier, puis les sites actuels */
      grp(t[8]); anciens.forEach(ligne);
      if (sites.length) grp(t[9]);
    }
    sites.forEach(ligne);
    h += '</tbody><tfoot><tr><td>' + t[7] + '</td><td class="vis"></td>';
    if (aLangues) LANGS.forEach(function (l) { h += '<td>' + fmt(tot[l]) + '</td>'; });
    h += '<td class="tot">' + fmt(tot.vues) + '</td></tr></tfoot></table></div>';
    var dm = new Date(d.maj + 'T12:00:00');
    h += '<p class="act-maj">' + t[5] + ' ' + dm.toLocaleDateString(t[6], { day: 'numeric', month: 'long', year: 'numeric' }) + ' · Google Analytics</p>';
    return h;
  }

  function rendre() {
    var cibles = document.querySelectorAll('#activite-sites,[data-mts-activite]');
    if (!cibles.length || !window.fetch) return;
    style();
    var go = function (d) {
      Array.prototype.forEach.call(cibles, function (c) {
        var h = html(d, c.hasAttribute('data-historiques')); if (!h) return;
        c.classList.add('mts-act'); c.innerHTML = c.hasAttribute('data-sans-titre') ? h.replace(/^<h3>.*?<\/h3>/, '') : h; c.hidden = false; });
    };
    if (data) return go(data);
    if (!chargement) {
      chargement = fetch(URL_DATA + '?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
        .then(function (r) { return r.json(); }).then(function (d) { data = d; return d; });
    }
    chargement.then(go).catch(function () {});
  }
  window.mtsActivite = rendre;
  rendre();
})();
