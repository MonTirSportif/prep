/* Activité des sites MonTirSportif : tableau des pages vues par site (lignes) et par langue (colonnes).
   Données : https://prep.montirsportif.com/data/activite.json, mises à jour chaque nuit par une tâche
   GitHub depuis Google Analytics. S'affiche dans #activite-sites et dans tout élément [data-mts-activite]
   (le pied de page commun de tous les sites en contient un).
   Attributs facultatifs de l'élément :
   - data-historiques : montre aussi les sites historiques (montirsportif.fr, montirsportif.com,
     entrainement.montirsportif.fr : "groupe": "historique"), en tête du tableau sous leur intertitre ;
   - data-complet : version détaillée (choix de la période, mini-courbe des 12 derniers mois,
     évolution par rapport à la période précédente, sous-totaux, pages les plus lues) ;
   - data-sans-titre : sans le titre h3. */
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
  /* Version détaillée (data-complet) */
  var C = {
    fr: { per: ['30 jours', '120 jours', '12 mois'], perT: 'Période', evol: 'Évol.', evolT: 'Évolution par rapport aux {j} jours précédents', nouv: 'pas de période précédente comparable', sous: 'Sous-total', fro: 'français uniquement', m12: '12 mois', top: 'Pages les plus lues', tous: 'Tous les sites', vues: 'vues' },
    en: { per: ['30 days', '120 days', '12 months'], perT: 'Period', evol: 'Change', evolT: 'Change vs the previous {j} days', nouv: 'no comparable previous period', sous: 'Subtotal', fro: 'French only', m12: '12 months', top: 'Most read pages', tous: 'All sites', vues: 'views' },
    de: { per: ['30 Tage', '120 Tage', '12 Monate'], perT: 'Zeitraum', evol: 'Änd.', evolT: 'Veränderung gegenüber den {j} Tagen davor', nouv: 'kein vergleichbarer Vorzeitraum', sous: 'Zwischensumme', fro: 'nur Französisch', m12: '12 Monate', top: 'Meistgelesene Seiten', tous: 'Alle Websites', vues: 'Aufrufe' },
    es: { per: ['30 días', '120 días', '12 meses'], perT: 'Periodo', evol: 'Evol.', evolT: 'Evolución respecto a los {j} días anteriores', nouv: 'sin periodo anterior comparable', sous: 'Subtotal', fro: 'solo en francés', m12: '12 meses', top: 'Páginas más leídas', tous: 'Todos los sitios', vues: 'vistas' },
    it: { per: ['30 giorni', '120 giorni', '12 mesi'], perT: 'Periodo', evol: 'Var.', evolT: 'Variazione rispetto ai {j} giorni precedenti', nouv: 'nessun periodo precedente confrontabile', sous: 'Subtotale', fro: 'solo in francese', m12: '12 mesi', top: 'Pagine più lette', tous: 'Tutti i siti', vues: 'visualizzazioni' },
    pt: { per: ['30 dias', '120 dias', '12 meses'], perT: 'Período', evol: 'Evol.', evolT: 'Evolução face aos {j} dias anteriores', nouv: 'sem período anterior comparável', sous: 'Subtotal', fro: 'só em francês', m12: '12 meses', top: 'Páginas mais lidas', tous: 'Todos os sites', vues: 'visualizações' }
  };
  var t = T[lang] || T.fr, c = C[lang] || C.fr;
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
    guide: ['Guide', 'Guide', 'Wegweiser', 'Guía', 'Guida', 'Guia']
  };
  var NOMS_FIXES = { mtsfr: 'MonTirSportif.fr', mtscom: 'MonTirSportif.com', mtsentr: 'Entrainement.MonTirSportif.fr' };
  var LANGS = ['fr', 'en', 'de', 'es', 'it', 'pt'];
  var fmt = function (n) { return n == null ? '–' : (n === 0 ? '·' : n.toLocaleString(t[6])); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); };
  var nomDe = function (s) { return NOMS_FIXES[s.site] || (N[s.site] || [s.site])[li] || s.site; };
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
      '.mts-act tr.act-sous td{font-weight:600;color:var(--mut,#5a6676);font-size:.8rem}' +
      '.mts-act td.fro{text-align:center;color:var(--mut,#5a6676);font-style:italic;font-size:.78rem}' +
      '.mts-act td.evo{font-size:.8rem;color:var(--mut,#5a6676)}.mts-act td.evo.up{color:#1f8a4c}.mts-act td.evo.dn{color:#c0392b}' +
      '.mts-act td.spk{text-align:left;padding-left:.2rem;padding-right:.2rem}.mts-act td.spk svg{display:block}' +
      '.mts-act tfoot td{border-top:2px solid var(--line,#d3d9e1);font-weight:700}' +
      '.mts-act td a{font-weight:600;text-decoration:none;color:var(--acc,#e0601f)}' +
      '.mts-act td i{display:block;height:3px;margin-top:3px;background:var(--acc,#e0601f);border-radius:9px;opacity:.55}' +
      '.mts-act .act-per{display:flex;flex-wrap:wrap;gap:.35rem;margin:.1rem 0 .7rem}' +
      '.mts-act .act-per button{font:inherit;font-size:.8rem;padding:.25rem .7rem;border-radius:999px;border:1px solid var(--line,#d3d9e1);background:transparent;color:var(--txt,#1b2430);cursor:pointer}' +
      '.mts-act .act-per button[aria-pressed="true"]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f);color:#fff}' +
      '.mts-act .act-top{margin-top:1rem;border-top:1px solid var(--line,#d3d9e1);padding-top:.8rem}' +
      '.mts-act .act-top-t{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;margin-bottom:.4rem}' +
      '.mts-act .act-top h4{margin:0;font-size:1rem}.mts-act .act-top select{font:inherit;font-size:.82rem;padding:.2rem .4rem;border-radius:8px;border:1px solid var(--line,#d3d9e1);background:var(--card,#fff);color:var(--txt,#1b2430)}' +
      '.mts-act .act-top ol{margin:0;padding-left:1.4rem;font-size:.86rem}.mts-act .act-top li{margin:.25rem 0}' +
      '.mts-act .act-top li a{color:var(--acc,#e0601f);text-decoration:none;font-weight:600;overflow-wrap:anywhere}.mts-act .act-top li small{color:var(--mut,#5a6676);margin-left:.35rem;white-space:nowrap}';
    document.head.appendChild(st);
  }

  /* Valeurs d'un site pour la période choisie (champs à plat si l'ancien format ou la version simple). */
  function val(s, per) { return per && s.periodes && s.periodes[per] ? s.periodes[per] : s; }
  function francaisSeul(v) { return v.langues && LANGS.slice(1).every(function (l) { return !v.langues[l]; }); }
  function evolution(vues, prec, j) {
    if (!prec) return '<td class="evo" title="' + esc(c.nouv) + '">–</td>';
    var p = Math.round(100 * (vues - prec) / prec);
    return '<td class="evo ' + (p > 0 ? 'up' : p < 0 ? 'dn' : '') + '" title="' + esc(c.evolT.replace('{j}', j)) + '">' + (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p).toLocaleString(t[6]) + ' %</td>';
  }
  function courbe(mois, libelles) {
    if (!mois || !mois.length) return '<td class="spk"></td>';
    var max = Math.max.apply(null, mois); if (!max) return '<td class="spk"></td>';
    var w = 64, h = 18, n = mois.length;
    var pts = mois.map(function (v, i) { return (n > 1 ? i * w / (n - 1) : 0).toFixed(1) + ',' + (h - 2 - (h - 4) * v / max).toFixed(1); }).join(' ');
    var titre = mois.map(function (v, i) {
      var m = (libelles || [])[i] || '', d = m ? new Date(+m.slice(0, 4), +m.slice(5, 7) - 1, 1) : null;
      return (d ? d.toLocaleDateString(t[6], { month: 'short', year: 'numeric' }) : '') + ' : ' + fmt(v);
    }).join('\n');
    return '<td class="spk"><svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(c.m12) + '"><title>' + esc(titre) + '</title>' +
      '<polyline points="' + pts + '" fill="none" stroke="var(--acc,#e0601f)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg></td>';
  }

  function html(d, o) {
    var complet = o.complet && d.periodes, per = complet ? String(o.per) : null, j = complet ? +per : (d.jours || 30);
    var tri = function (a, b) { return val(b, per).vues - val(a, per).vues; };
    var tous = (d.sites || []).filter(function (s) { return val(s, per).vues > 0; });
    var sites = tous.filter(function (s) { return s.groupe !== 'historique'; }).sort(tri);
    var anciens = o.hist ? tous.filter(function (s) { return s.groupe === 'historique'; }).sort(tri) : [];
    var lignes = anciens.concat(sites);
    if (!lignes.length) return '';
    var max = Math.max.apply(null, lignes.map(function (s) { return val(s, per).vues; }));
    var aLangues = lignes.some(function (s) { return val(s, per).langues; });
    var ncol = 3 + (aLangues ? LANGS.length : 0) + (complet ? 2 : 0);
    var somme = function () { var x = { vues: 0, prec: 0, tousPrec: true }; LANGS.forEach(function (l) { x[l] = 0; }); return x; };
    var tot = somme();
    var h = '<h3>' + t[0] + '</h3><p class="act-sub">' + t[1].replace('{j}', j) + '</p>';
    if (complet) {
      h += '<div class="act-per" role="group" aria-label="' + esc(c.perT) + '">' + d.periodes.map(function (p, i) {
        return '<button type="button" data-per="' + p + '" aria-pressed="' + (String(p) === per) + '">' + esc(c.per[i] || p) + '</button>';
      }).join('') + '</div>';
    }
    h += '<div class="act-wrap"><table><thead><tr><th>' + t[2] + '</th>' + (complet ? '<th>' + c.m12 + '</th>' : '') + '<th>' + t[3] + '</th>';
    if (aLangues) LANGS.forEach(function (l) { h += '<th>' + l.toUpperCase() + '</th>'; });
    h += '<th class="tot">' + t[4] + '</th>' + (complet ? '<th title="' + esc(c.evolT.replace('{j}', j)) + '">' + c.evol + '</th>' : '') + '</tr></thead><tbody>';
    var ligne = function (s, acc) {
      var v = val(s, per);
      h += '<tr><td><a href="' + esc(s.adresse) + '" target="_blank" rel="noopener">' + esc(nomDe(s)) + '</a><i style="width:' + Math.max(4, Math.round(100 * Math.sqrt(v.vues / max))) + '%"></i></td>' +
        (complet ? courbe(s.mois, d.mois) : '') + '<td class="vis">' + fmt(v.visiteurs) + '</td>';
      if (aLangues) {
        if (complet && s.groupe === 'historique' && francaisSeul(v)) h += '<td class="fro" colspan="' + LANGS.length + '">' + esc(c.fro) + '</td>';
        else LANGS.forEach(function (l) { h += '<td>' + fmt(v.langues ? v.langues[l] : null) + '</td>'; });
      }
      h += '<td class="tot">' + fmt(v.vues) + '</td>' + (complet ? evolution(v.vues, v.vues_prec, j) : '') + '</tr>';
      [acc, tot].forEach(function (x) {
        if (!x) return;
        x.vues += v.vues; x.prec += v.vues_prec || 0; if (!v.vues_prec) x.tousPrec = false;
        LANGS.forEach(function (l) { if (v.langues && v.langues[l]) x[l] += v.langues[l]; });
      });
    };
    var cellules = function (x) {
      var r = (complet ? '<td></td>' : '') + '<td class="vis"></td>';
      if (aLangues) LANGS.forEach(function (l) { r += '<td>' + fmt(x[l]) + '</td>'; });
      return r + '<td class="tot">' + fmt(x.vues) + '</td>' + (complet ? evolution(x.vues, x.tousPrec ? x.prec : 0, j) : '');
    };
    var grp = function (txt) { h += '<tr class="act-grp"><th colspan="' + ncol + '">' + txt + '</th></tr>'; };
    var groupe = function (liste, titre) {
      var deux = anciens.length && sites.length, acc = somme();
      if (anciens.length) grp(titre);
      liste.forEach(function (s) { ligne(s, acc); });
      if (deux && complet) h += '<tr class="act-sous"><td>' + c.sous + '</td>' + cellules(acc) + '</tr>';
    };
    if (anciens.length) groupe(anciens, t[8]);  /* sites historiques en premier, puis les sites actuels */
    if (sites.length) groupe(sites, t[9]);
    h += '</tbody><tfoot><tr><td>' + t[7] + '</td>' + cellules(tot) + '</tr></tfoot></table></div>';
    if (complet) h += pagesLues(lignes, per, o.topSite);
    var dm = new Date(d.maj + 'T12:00:00');
    h += '<p class="act-maj">' + t[5] + ' ' + dm.toLocaleDateString(t[6], { day: 'numeric', month: 'long', year: 'numeric' }) + ' · Google Analytics</p>';
    return h;
  }

  /* Pages les plus lues sur la période, tous sites confondus ou pour un site. */
  function pagesLues(lignes, per, topSite) {
    var choix = lignes.filter(function (s) { return !topSite || s.site === topSite; });
    var pages = [];
    choix.forEach(function (s) { (val(s, per).top || []).forEach(function (p) { pages.push({ s: s, p: p }); }); });
    pages.sort(function (a, b) { return b.p.v - a.p.v; });
    pages = pages.slice(0, 10);
    if (!pages.length && !topSite) return '';
    var opts = '<option value="">' + esc(c.tous) + '</option>' + lignes.map(function (s) {
      return '<option value="' + esc(s.site) + '"' + (s.site === topSite ? ' selected' : '') + '>' + esc(nomDe(s)) + '</option>';
    }).join('');
    return '<div class="act-top"><div class="act-top-t"><h4>' + esc(c.top) + '</h4><select aria-label="' + esc(c.top) + '">' + opts + '</select></div><ol>' +
      pages.map(function (x) {
        var brut = (x.p.t || '').trim();
        var titre = brut.replace(/\s*[–—|-]\s*Mon ?Tir ?Sportif\s*$/i, '').replace(/^(Mon ?Tir ?Sportif|MTS Entrainement)\s*[–—|:-]\s*/i, '') || brut || x.p.p;
        return '<li><a href="https://' + esc(x.p.h + x.p.p) + '" target="_blank" rel="noopener">' + esc(titre) + '</a><small>' +
          (topSite ? '' : esc(nomDe(x.s)) + ' · ') + fmt(x.p.v) + ' ' + esc(c.vues) + '</small></li>';
      }).join('') + '</ol></div>';
  }

  function dessiner(el, d) {
    var etat = el.mtsAct || (el.mtsAct = { per: d.jours || 120, topSite: '' });
    if (d.periodes && d.periodes.map(String).indexOf(String(etat.per)) < 0) etat.per = d.periodes[0];
    var h = html(d, { hist: el.hasAttribute('data-historiques'), complet: el.hasAttribute('data-complet'), per: etat.per, topSite: etat.topSite });
    if (!h) return;
    el.classList.add('mts-act');
    el.innerHTML = el.hasAttribute('data-sans-titre') ? h.replace(/^<h3>.*?<\/h3>/, '') : h;
    el.hidden = false;
    if (!etat.ecoute && el.hasAttribute('data-complet')) {
      etat.ecoute = true;
      el.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('button[data-per]'); if (!b || !data) return;
        etat.per = b.getAttribute('data-per'); dessiner(el, data);
        var nb = el.querySelector('button[data-per="' + etat.per + '"]'); if (nb) nb.focus();
      });
      el.addEventListener('change', function (e) {
        if (!e.target.matches || !e.target.matches('.act-top select') || !data) return;
        etat.topSite = e.target.value; dessiner(el, data);
        var sel = el.querySelector('.act-top select'); if (sel) sel.focus();
      });
    }
  }

  function rendre() {
    var cibles = document.querySelectorAll('#activite-sites,[data-mts-activite]');
    if (!cibles.length || !window.fetch) return;
    style();
    var go = function (d) { Array.prototype.forEach.call(cibles, function (el) { dessiner(el, d); }); };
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
